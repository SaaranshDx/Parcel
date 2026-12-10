const fs = require('node:fs/promises');
const path = require('node:path');
const mime = require("mime-types");
const addFileToIndex = require('./addToIndex');

async function saveMeta(fileId, metaData) {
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

    const metaPath = path.join(
      __dirname,
      "..",
      "upload",
      fileId,
      "meta.json"
    );

    await fs.mkdir(path.dirname(metaPath), { recursive: true });

    await fs.writeFile(
      metaPath,
      JSON.stringify(finalMeta, null, 2),
      "utf8"
    );
    const indexed = await addFileToIndex(fileId);
    if (!indexed) return false;

    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

module.exports = saveMeta;
