const path = require('node:path');
const fs = require('node:fs/promises');

async function findFileOwner(fileId) {
  const indexPath = path.join(__dirname, '..', 'upload', 'index.json');

  try {
    const index = JSON.parse(await fs.readFile(indexPath, 'utf8'));
    const file = index.uploads?.find(entry => entry.fileId === fileId);
    return file?.owner || null;
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
    return null;
  }
}

async function loadFileMeta(fileId, owner) {
  try {
    if (!fileId) return { success: false, meta: undefined };

    const fileOwner = owner || await findFileOwner(fileId);
    if (!fileOwner) return { success: false, meta: undefined };

    const fileMetaPath = path.join(
      __dirname,
      '..',
      'upload',
      fileOwner,
      fileId,
      'meta.json'
    );
    const metaDataUnsafe = await fs.readFile(fileMetaPath, 'utf8');
    const metaDataUnsafeObj = JSON.parse(metaDataUnsafe);
    const metaDataSafe = {
      fileId: metaDataUnsafeObj.fileId,
      fileName: metaDataUnsafeObj.originalName,
      fileSize: metaDataUnsafeObj.size,
      mimeType: metaDataUnsafeObj.mimeType,
      storagePath: metaDataUnsafeObj.storagePath,
      owner: fileOwner
    };

    return { success: true, meta: metaDataSafe };
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error);
    return { success: false, meta: undefined };
  }

}

module.exports = loadFileMeta;
