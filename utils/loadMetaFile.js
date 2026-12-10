const path = require('node:path');
const fs = require('node:fs/promises');

async function loadMetaFile(fileId) {
  try {
      const fileMetaPATH = path.join(__dirname, '..', 'upload', fileId, 'meta.json');
      const metaDataUnsafe = await fs.readFile(fileMetaPATH, 'utf8');
      const metaDataUnsafeObj = JSON.parse(metaDataUnsafe); // Changed from metaDataSafe
      const metaDataSafe = {
          fileId: metaDataUnsafeObj.fileId,
          fileName: metaDataUnsafeObj.originalName,
          fileSize: metaDataUnsafeObj.size,
          mimeType: metaDataUnsafeObj.mimeType
      };
      return { success: true, meta: metaDataSafe };
  } catch (error) {
      console.log(error);
      return { success: false, meta: undefined };
  }

}

module.exports = loadMetaFile;
