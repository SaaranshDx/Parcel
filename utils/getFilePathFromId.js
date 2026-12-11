const path = require('node:path');
const loadFileMeta = require('./loadFileMeta');

async function getFilePathFromId(fileId) {
  try {
    const fileMeta = await loadFileMeta(fileId);

    if (!fileMeta?.success || !fileMeta.meta?.fileName || !fileMeta.meta?.owner) {
      return null;
    }

    return path.join(
      __dirname,
      '..',
      'upload',
      fileMeta.meta.owner,
      fileId,
      fileMeta.meta.fileName
    );
  } catch (error) {
    console.error(error);
    return null;
  }
}

module.exports = getFilePathFromId;
