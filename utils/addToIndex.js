const path = require("node:path");
const fs = require("node:fs/promises");
const loadFileMeta = require("./loadFileMeta");

async function addFileToIndex(fileId) {
  try {
    const indexPath = path.join(__dirname, "..", "upload", "index.json");
    if (!fileId) return false;

    const result = await loadFileMeta(fileId);
    const fileMetadata = result && result.success && result.meta;
    if (!fileMetadata || !fileMetadata.fileId) return false;

    let index;
    try {
      index = JSON.parse(await fs.readFile(indexPath, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      index = {};
    }

    if (!index || typeof index !== "object" || Array.isArray(index)) {
      throw new Error("Upload index must contain a JSON object");
    }
    if (!Array.isArray(index.uploads)) index.uploads = [];

    if (index.uploads.some(file => file.fileId === fileId)) return true;

    index.uploads.push({
      fileId: fileMetadata.fileId,
      originalName: fileMetadata.fileName,
      size: fileMetadata.fileSize,
      mimeType: fileMetadata.mimeType,
      uploadedAt: new Date().toISOString()
    });

    await fs.mkdir(path.dirname(indexPath), { recursive: true });
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

async function addUserToIndex(userId, privateKey) {
  try {
    const indexPath = path.join(__dirname, "..", "upload", "users.json");
    if (!userId || !privateKey) return false;

    let index;
    try {
      index = JSON.parse(await fs.readFile(indexPath, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      index = {};
    }

    if (!index || typeof index !== "object" || Array.isArray(index)) {
      throw new Error("User index must contain a JSON object");
    }
    if (!Array.isArray(index.users)) index.users = [];

    const existingUser = index.users.find(user => user.id === userId);
    if (existingUser) {
      if (existingUser.privateKey === privateKey) return true;
      existingUser.privateKey = privateKey;
    } else {
      index.users.push({ id: userId, privateKey });
    }

    await fs.mkdir(path.dirname(indexPath), { recursive: true });
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

module.exports = addFileToIndex;
module.exports.addUserToIndex = addUserToIndex;
