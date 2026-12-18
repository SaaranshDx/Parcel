const fs = require("node:fs/promises");
const path = require("node:path");
const getNameFromPrivateKey = require("./getNameFromPrivateKey");
const validateAdminKey = require("./validateAdminKey");

async function deleteFile(fileId, privateKey, adminKey) {
  if (typeof fileId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return { success: false, reason: "invalid-id" };
  }

  const hasAdminKey = typeof adminKey === "string" && adminKey.length > 0;
  const isAdmin = hasAdminKey && await validateAdminKey(adminKey);
  let owner = null;
  if (!isAdmin) {
    if (!privateKey && hasAdminKey) return { success: false, reason: "invalid-admin-key" };
    owner = await getNameFromPrivateKey(privateKey);
    if (!owner) return { success: false, reason: "invalid-private-key" };
  }

  const uploadRoot = path.resolve(__dirname, "..", "upload");
  const indexPath = path.join(uploadRoot, "index.json");
  let index;
  try {
    index = JSON.parse(await fs.readFile(indexPath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    index = { uploads: [] };
  }
  if (!index || typeof index !== "object" || Array.isArray(index)) throw new Error("invalid upload index");
  if (!Array.isArray(index.uploads)) index.uploads = [];

  const matching = index.uploads.filter(entry => entry.fileId === fileId);
  const owned = matching.find(entry => entry.owner === owner);
  if (!isAdmin && matching.some(entry => entry.owner !== owner)) {
    return { success: false, reason: "not-owner" };
  }

  const targets = isAdmin ? matching : (owned ? [owned] : []);
  if (!isAdmin && !owned) {
    // Legacy compatibility: older uploads may exist even if their index entry is missing.
    const legacyPath = path.join(uploadRoot, owner, fileId);
    try {
      await fs.rm(legacyPath, { recursive: true, force: false });
      return { success: true, fileId };
    } catch (error) {
      if (error.code === "ENOENT") return { success: false, reason: "not-found" };
      throw error;
    }
  }

  for (const entry of targets) {
    const entryOwner = entry.owner;
    if (typeof entryOwner !== "string" || !/^[a-zA-Z0-9_-]+$/.test(entryOwner)) continue;
    const userRoot = path.resolve(uploadRoot, entryOwner);
    const storedPath = typeof entry.storagePath === "string"
      ? path.resolve(entry.storagePath)
      : path.join(userRoot, fileId);
    const relative = path.relative(userRoot, storedPath);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
      throw new Error("indexed storage path is outside its owner directory");
    }
    await fs.rm(storedPath, { recursive: true, force: true });
    // Remove the legacy ID directory too, when this is an older upload.
    if (storedPath !== path.join(userRoot, fileId)) {
      await fs.rm(path.join(userRoot, fileId), { recursive: true, force: true });
    }
  }

  index.uploads = index.uploads.filter(entry => entry.fileId !== fileId);
  await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
  return { success: true, fileId };
}

module.exports = deleteFile;
