const path = require("node:path");
const fs = require("node:fs/promises");

async function findFileOwner(fileId) {
  const indexPath = path.join(__dirname, "..", "upload", "index.json");
  try {
    const index = JSON.parse(await fs.readFile(indexPath, "utf8"));
    const file = index.uploads?.find(entry => entry.fileId === fileId);
    return file?.owner || null;
  } catch (error) {
    if (error.code !== "ENOENT") console.error(error);
    return null;
  }
}

async function loadFileMeta(fileId, owner) {
  try {
    if (!fileId) return { success: false, meta: undefined };
    const fileOwner = owner || await findFileOwner(fileId);
    if (!fileOwner) return { success: false, meta: undefined };

    // Legacy uploads keep metadata in upload/<user>/<fileId>/meta.json.
    const legacyMetaPath = path.join(__dirname, "..", "upload", fileOwner, fileId, "meta.json");
    try {
      const legacy = JSON.parse(await fs.readFile(legacyMetaPath, "utf8"));
      return {
        success: true,
        meta: {
          fileId: legacy.fileId,
          fileName: legacy.originalName,
          fileSize: legacy.size,
          mimeType: legacy.mimeType,
          storagePath: legacy.storagePath,
          owner: fileOwner
        }
      };
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    // New path-based uploads keep their metadata in the shared upload index.
    const indexPath = path.join(__dirname, "..", "upload", "index.json");
    const index = JSON.parse(await fs.readFile(indexPath, "utf8"));
    const entry = index.uploads?.find(item => item.fileId === fileId && item.owner === fileOwner);
    if (!entry) return { success: false, meta: undefined };

    return {
      success: true,
      meta: {
        fileId: entry.fileId,
        fileName: entry.originalName,
        fileSize: entry.size,
        mimeType: entry.mimeType,
        storagePath: entry.storagePath,
        owner: fileOwner
      }
    };
  } catch (error) {
    if (error.code !== "ENOENT") console.error(error);
    return { success: false, meta: undefined };
  }
}

module.exports = loadFileMeta;
