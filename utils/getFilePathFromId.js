const path = require('node:path');
const loadFileMeta = require('./loadFileMeta');

async function getFilePathFromId(fileId) {
  try {
    const fileMeta = await loadFileMeta(fileId);

    if (!fileMeta?.success || !fileMeta.meta?.originalName) {
      return null;
    }

    return path.join(
      __dirname,
      '..',
      'upload',
      fileId,
      fileMeta.meta.originalName
    );
  } catch (error) {
    console.error('Failed to resolve file path:', error);
    return null;
  }
}

module.exports = getFilePathFromId;
