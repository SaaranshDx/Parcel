const path = require("node:path");
const fs = require("node:fs/promises");
const mime = require("mime-types");

const getNameFromPrivateKey = require("./getNameFromPrivateKey");
const readUploadIndex = require("./readUploadIndex");

async function getHistoryFromKey(privateKey, DataPath = "") {
  try {
    const userId = await getNameFromPrivateKey(privateKey);
    if (!userId) return { success: false, message: "invalid token" };

    const userRoot = path.resolve(__dirname, "..", "upload", userId);
    const virtualPath = String(DataPath || "").replace(/\\\\/g, "/");
    const requestedPath = path.resolve(userRoot, virtualPath);
    const relative = path.relative(userRoot, requestedPath);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      return { success: false, message: "invalid path" };
    }

    const entries = await fs.readdir(requestedPath);
    const result = [];
    for (const entry of entries) {
      if (entry === "meta.json") continue;
      const fullPath = path.join(requestedPath, entry);
      const stats = await fs.lstat(fullPath);
      if (stats.isSymbolicLink()) continue;
      if (!stats.isFile() && !stats.isDirectory()) continue;
      result.push({
        name: entry,
        path: path.posix.join(relative.split(path.sep).join("/"), entry),
        type: stats.isDirectory() ? "dir" : "file",
        ...(stats.isFile() ? { size: stats.size, mimeType: mime.lookup(entry) || "application/octet-stream" } : {}),
        modifiedAt: stats.mtime.toISOString()
      });
    }
    return { success: true, message: "there you go ur data", entries: result };
  } catch (error) {
    console.log(error);
    return { success: false, message: error.code === "ENOENT" ? "folder not found" : "uhh somethin is fucked" };
  }
}

async function getPlatformWideHistory(adminKey) {
  try {
    return await readUploadIndex();
  } catch (error) {
    console.log(error);
    return { success: false, message: "some issue occued tryna read ur hiswy", history: undefined };
  }
}

module.exports = { getHistoryFromKey, getPlatformWideHistory };
