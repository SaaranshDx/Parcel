const path = require('node:path');
const fs = require('node:fs/promises');
const saveMeta = require('./saveMeta');
const getNameFromPrivateKey = require('./getNameFromPrivateKey');

async function saveFile(file, privateKey, dir = "") {
  try {
    console.log(file);

    const fileId = Math.random().toString(36).substring(2, 14);
    const source = path.join(__dirname, '..', 'temp', file.filename);
    const userName = await getNameFromPrivateKey(privateKey)
    if (userName === null) {
      return {
        success: false,
        message: "we couldnt validate your credential u borked buddy"
      }
    }
    let safeDir = dir.replace(/^[\\/]+|[\\/]+$/g, "");
    if (safeDir && /[<>:"|?*\u0000-\u001f]/.test(safeDir)) {
      return { success: false, message: "invalid directory name" };
    }
    const baseDir = path.join(__dirname, '..', 'upload', userName, safeDir, fileId);
    let destName = file.originalname;
    let destination = path.join(baseDir, destName);

    let counter = 1;
    while (true) {
      try {
        await fs.access(destination);
        const ext = path.extname(file.originalname);
        const base = path.basename(file.originalname, ext);
        destName = `${base} (${counter})${ext}`;
        destination = path.join(baseDir, destName);
        counter++;
      } catch (e) {
        if (e.code === "ENOENT") break;
        throw e;
      }
    }

    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(source, destination);

    const metaData = {
      originalName: destName,
      size: file.size,
      mimeType: file.mimetype,
      storagePath: destination
    };

    const metaSaved = await saveMeta(fileId, metaData, privateKey);

    if (!metaSaved) {
      return { success: false, message: "metadata save failed" };
    }

    return {
      success: true,
      message: "file has been saved ahahah",
      fileId,
      fileName: destName
    };

  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "a- an error occured while saving the file it- it-s its not like i want to sercer your files or something STOP WHAT ARE YOU LOOKING AT BAKA!"
    };
  }
}

module.exports = saveFile;
