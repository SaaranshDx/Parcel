const fs = require("node:fs/promises");
const path = require("node:path");

const getNameFromPrivateKey = require("./getNameFromPrivateKey");

async function deleteFile(fileId, privateKey) {
  if (typeof fileId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return { success: false, reason: "invalid-id" };
  }

  const userName = await getNameFromPrivateKey(privateKey);
  if (!userName) {
    return { success: false, reason: "invalid-private-key" };
  }

  const uploadPath = path.join(__dirname, "..", "upload");
  const userUploadPath = path.join(uploadPath, userName);
  const filePath = path.join(userUploadPath, fileId);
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

  if (indexedFiles.some(upload => upload.owner !== userName)) {
    return { success: false, reason: "not-owner" };
  }

  let fileExists = false;
  try {
    const stats = await fs.lstat(filePath);
    if (!stats.isDirectory()) {
      throw new Error("upd path aint a directory");
    }
    fileExists = true;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  if (!fileExists && !indexedFile) {
    return { success: false, reason: "not-found" };
  }

  if (fileExists) {
    await fs.rm(filePath, { recursive: true, force: true });
  }

  if (indexedFiles.length > 0) {
    index.uploads = uploads.filter(upload => upload.fileId !== fileId);
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
  }

  return { success: true, fileId };
}

module.exports = deleteFile;
