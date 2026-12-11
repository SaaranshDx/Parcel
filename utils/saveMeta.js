const fs = require('node:fs/promises');
const path = require('node:path');
const mime = require("mime-types");
const addFileToIndex = require('./addToIndex');
const getNameFromPrivateKey = require('./getNameFromPrivateKey.js')

async function saveMeta(fileId, metaData, privateKey) {
  try {
    const required = [
      "originalName",
      "size",
      "mimeType",
      "storagePath"
    ];

    const missing = required.filter(
      field => !Object.hasOwn(metaData, field)
    );

    if (missing.length > 0) return false;

    const detectedMime = mime.lookup(metaData.originalName);

    const finalMeta = {
      fileId,
      ...metaData,
      mimeType: detectedMime || metaData.mimeType
    };

    const userName = await getNameFromPrivateKey(privateKey)
    if (userName === null || !userName) {
      return {success: false, message: "we couldnt validate your credential u borked buddy"}
    }
    const metaPath = path.join(
      __dirname,
      "..",
      "upload",
      userName,
      fileId,
      "meta.json"
    );

    await fs.mkdir(path.dirname(metaPath), { recursive: true });

    await fs.writeFile(
      metaPath,
      JSON.stringify(finalMeta, null, 2),
      "utf8"
    );
    const indexed = await addFileToIndex(fileId, userName);
    if (!indexed) return false;

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

module.exports = saveMeta;
