const fs = require("node:fs/promises");
const path = require("node:path");

const getNameFromPrivateKey = require("./getNameFromPrivateKey");
const validateAdminKey = require("./validateAdminKey");

async function getAdminFilePaths(uploadPath, fileId, indexedFiles) {
  const owners = new Set(
    indexedFiles
      .map(upload => upload.owner)
      .filter(owner => typeof owner === "string" && /^[a-zA-Z0-9_-]+$/.test(owner))
  );

  const entries = await fs.readdir(uploadPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && /^[a-zA-Z0-9_-]+$/.test(entry.name)) {
      owners.add(entry.name);
    }
  }

  return [...owners].map(owner => path.join(uploadPath, owner, fileId));
}

async function deleteFile(fileId, privateKey, adminKey) {
  if (typeof fileId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return { success: false, reason: "invalid-id" };
  }

  const hasAdminKey = typeof adminKey === "string" && adminKey.length > 0;
  const isAdminKeyValid = hasAdminKey && await validateAdminKey(adminKey);

  let userName = null;
  if (!isAdminKeyValid) {
    if (!privateKey && hasAdminKey) {
      return { success: false, reason: "invalid-admin-key" };
    }

    userName = await getNameFromPrivateKey(privateKey);
    if (!userName) {
      return { success: false, reason: "invalid-private-key" };
    }
  }

  const uploadPath = path.join(__dirname, "..", "upload");
  const indexPath = path.join(uploadPath, "index.json");

  let index;
  try {
    index = JSON.parse(await fs.readFile(indexPath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    index = { uploads: [] };
  }

  if (!index || typeof index !== "object" || Array.isArray(index)) {
    throw new Error("the upload index is NOT h̶u̶m̶a̶n̶ JSON");
  }
  if (index.uploads !== undefined && !Array.isArray(index.uploads)) {
    throw new Error("the index is NOT an array AHAHA");
  }

  const uploads = Array.isArray(index.uploads) ? index.uploads : [];
  const indexedFiles = uploads.filter(upload => upload.fileId === fileId);
  const indexedFile = indexedFiles.find(upload => upload.owner === userName);

  if (!isAdminKeyValid && indexedFiles.some(upload => upload.owner !== userName)) {
    return { success: false, reason: "not-owner" };
  }

  const filePaths = isAdminKeyValid
    ? await getAdminFilePaths(uploadPath, fileId, indexedFiles)
    : [path.join(uploadPath, userName, fileId)];
  const existingFilePaths = [];

  for (const filePath of filePaths) {
    try {
      const stats = await fs.lstat(filePath);
      if (!stats.isDirectory()) {
        throw new Error("upd path aint a directory");
      }
      existingFilePaths.push(filePath);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }

  const fileExists = existingFilePaths.length > 0;
  const hasIndexedFile = isAdminKeyValid ? indexedFiles.length > 0 : Boolean(indexedFile);
  if (!fileExists && !hasIndexedFile) {
    return { success: false, reason: "not-found" };
  }

  for (const filePath of existingFilePaths) {
    await fs.rm(filePath, { recursive: true, force: true });
  }

  if (indexedFiles.length > 0) {
    index.uploads = uploads.filter(upload => upload.fileId !== fileId);
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
  }

  return { success: true, fileId };
}

module.exports = deleteFile;
