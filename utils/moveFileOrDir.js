const fs = require("node:fs/promises");
const path = require("node:path");

async function moveFileOrDir(userUploadPath, oldRelPath, newRelPath) {
  const src = path.resolve(userUploadPath, oldRelPath);
  const dest = path.resolve(userUploadPath, newRelPath);

  // Prevent traversal
  const relSrc = path.relative(userUploadPath, src);
  const relDest = path.relative(userUploadPath, dest);
  if (
    !relSrc || relSrc.startsWith(`..${path.sep}`) || path.isAbsolute(relSrc) ||
    !relDest || relDest.startsWith(`..${path.sep}`) || path.isAbsolute(relDest)
  ) {
    throw Object.assign(new Error("invalid path"), { code: "EINVAL" });
  }

  // Ensure destination directory exists
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.rename(src, dest);
  return { src, dest };
}

module.exports = moveFileOrDir;
