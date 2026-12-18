const path = require("node:path");
const fs = require("node:fs/promises");
const crypto = require("node:crypto");
const getNameFromPrivateKey = require("./getNameFromPrivateKey");

async function saveFile(file, privateKey, dir = "") {
  let destination = null;
  try {
    const userId = await getNameFromPrivateKey(privateKey);
    if (!userId) {
      return { success: false, message: "we couldnt validate your credential u borked buddy" };
    }

    const userRoot = path.resolve(__dirname, "..", "upload", userId);
    const normalizedDir = String(dir || "").replace(/\\/g, "/").replace(/^\\/+|\\/+$/g, "");
    if (normalizedDir.split("/").some(part => part === "." || part === "..") ||
        /[<>:"|?*\u0000-\u001f]/.test(normalizedDir)) {
      return { success: false, message: "invalid destination directory" };
    }

    const destinationDir = path.resolve(userRoot, normalizedDir);
    const relativeDir = path.relative(userRoot, destinationDir);
    if (relativeDir.startsWith("..") || path.isAbsolute(relativeDir)) {
      return { success: false, message: "invalid destination directory" };
    }

    const originalName = path.basename(String(file.originalname || "").replace(/\\/g, "/"));
    if (!originalName || originalName === "." || originalName === "..") {
      return { success: false, message: "invalid file name" };
    }

    await fs.mkdir(destinationDir, { recursive: true });

    let fileName = originalName;
    destination = path.join(destinationDir, fileName);
    let counter = 1;
    while (true) {
      try {
        await fs.access(destination);
        const ext = path.extname(originalName);
        const base = path.basename(originalName, ext);
        fileName = `${base} (${counter++})${ext}`;
        destination = path.join(destinationDir, fileName);
      } catch (error) {
        if (error.code === "ENOENT") break;
        throw error;
      }
    }

    const source = path.resolve(__dirname, "..", "temp", file.filename);
    try {
      await fs.rename(source, destination);
    } catch (error) {
      if (error.code !== "EXDEV") throw error;
      await fs.copyFile(source, destination);
      await fs.unlink(source);
    }

    const fileId = crypto.randomBytes(8).toString("hex");
    const indexPath = path.resolve(__dirname, "..", "upload", "index.json");
    let index;
    try {
      index = JSON.parse(await fs.readFile(indexPath, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      index = { uploads: [] };
    }
    if (!index || typeof index !== "object" || Array.isArray(index)) {
      throw new Error("upload index must be a JSON object");
    }
    if (!Array.isArray(index.uploads)) index.uploads = [];

    index.uploads.push({
      fileId,
      owner: userId,
      originalName: fileName,
      size: file.size,
      mimeType: file.mimetype,
      storagePath: destination,
      uploadedAt: new Date().toISOString()
    });

    await fs.mkdir(path.dirname(indexPath), { recursive: true });
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");

    return {
      success: true,
      message: "file has been saved ahahah",
      fileId,
      fileName,
      path: path.relative(userRoot, destination).split(path.sep).join("/")
    };
  } catch (error) {
    if (destination) {
      try { await fs.unlink(destination); } catch {}
    }
    console.error(error);
    return {
      success: false,
      message: "an error occured while saving the file"
    };
  }
}

module.exports = saveFile;
