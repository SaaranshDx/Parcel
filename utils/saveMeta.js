const fs = require('node:fs/promises');
const path = require('node:path');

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

    if (missing.length > 0) {
      return false;
    }

    const metaStr = JSON.stringify({
      fileId,
      ...metaData
    });

    const metaPath = path.join(
      __dirname,
      "..",
      "upload",
      fileId,
      "meta.json"
    );

    await fs.mkdir(path.dirname(metaPath), { recursive: true });
    await fs.writeFile(metaPath, metaStr, 'utf8');

    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

module.exports = saveMeta;
