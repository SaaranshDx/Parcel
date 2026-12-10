const fs = require("node:fs/promises");
const path = require("node:path");

async function deleteFile(fileId) {
  if (typeof fileId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return { success: false, reason: "invalid-id" };
  }

  const uploadPath = path.join(__dirname, "..", "upload");
  const filePath = path.join(uploadPath, fileId);
  const indexPath = path.join(uploadPath, "index.json");

  let index;
  try {
    index = JSON.parse(await fs.readFile(indexPath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    index = null;
  }

  if (index && (typeof index !== "object" || Array.isArray(index))) {
    throw new Error("Upload index must contain a JSON object");
  }
  if (index && index.uploads !== undefined && !Array.isArray(index.uploads)) {
    throw new Error("Upload index uploads must be an array");
  }

  let fileExists = false;
  try {
    const stats = await fs.lstat(filePath);
    if (!stats.isDirectory()) {
      throw new Error("Upload path is not a directory");
    }
    fileExists = true;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const uploads = index && Array.isArray(index.uploads) ? index.uploads : [];
  const isIndexed = uploads.some(upload => upload.fileId === fileId);
  if (!fileExists && !isIndexed) {
    return { success: false, reason: "not-found" };
  }

  if (fileExists) {
    await fs.rm(filePath, { recursive: true });
  }

  if (isIndexed) {
    index.uploads = uploads.filter(upload => upload.fileId !== fileId);
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
  }

  return { success: true };
}

module.exports = deleteFile;
