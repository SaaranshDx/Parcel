const fs = require('node:fs/promises');

async function saveMeta(fileId, metaData) {
  try {
    const required = [
      "fileId",
      "originalName",
      "size",
      "mimeType",
      "storagePath"
    ];
// check if we have all the shit aquired
    const missing = required.filter(
      field => !Object.hasOwn(meta, field)
    );

    if (missing.length > 0) {
      return false;
    }
    const metaStr = JSON.stringify(metaData);
    const metaPath = path.join(__dirname, "..", "upload", metaData.fileId, "meta.json");
    await fs.writeFile(metaPath, metaStr, 'utf8');
    return true;
  } catch (error) {
    console.log(error);
    return false
  }
}
