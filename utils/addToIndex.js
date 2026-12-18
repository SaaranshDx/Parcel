const path = require("node:path");
const fs = require("node:fs/promises");
const loadFileMeta = require("./loadFileMeta");

async function addFileToIndex(fileId, userName) {
  try {
    const indexPath = path.join(__dirname, "..", "upload", "index.json");
    if (!fileId || !userName) return false;

    const result = await loadFileMeta(fileId, userName);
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

    const existingFile = index.uploads.find(file => file.fileId === fileId);
    if (existingFile) {
      let changed = false;
      if (!existingFile.owner) {
        existingFile.owner = userName;
        changed = true;
      }
      if (existingFile.storagePath !== fileMetadata.storagePath) {
        existingFile.storagePath = fileMetadata.storagePath;
        changed = true;
      }
      if (changed) {
        await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
      }
      return true;
    }

    index.uploads.push({
      fileId: fileMetadata.fileId,
      owner: userName,
      originalName: fileMetadata.fileName,
      size: fileMetadata.fileSize,
      mimeType: fileMetadata.mimeType,
      storagePath: fileMetadata.storagePath,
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

async function addUserToIndex(userId, privateKey, metadata = {}) {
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

    const userMetadata = {
      ipAddress: metadata.ipAddress ?? null,
      region: metadata.region ?? null,
      pfpId: metadata.pfpId ?? "default"
    };
    const existingUser = index.users.find(user => user.id === userId);
    if (existingUser) {
      existingUser.privateKey = privateKey;
      Object.assign(existingUser, userMetadata);
    } else {
      index.users.push({ id: userId, privateKey, banned: false, ...userMetadata });
    }

    await fs.mkdir(path.dirname(indexPath), { recursive: true });
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

async function userExistsInIndex(userId) {
  try {
    const indexPath = path.join(__dirname, "..", "upload", "users.json");
    const index = JSON.parse(await fs.readFile(indexPath, "utf8"));

    return Array.isArray(index.users) &&
      index.users.some(user => user.id === userId);
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

module.exports = addFileToIndex;
module.exports.addUserToIndex = addUserToIndex;
module.exports.userExistsInIndex = userExistsInIndex;
