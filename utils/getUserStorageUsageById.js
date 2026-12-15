const path = require('node:path');
const { getFolderSizeBin } = require('go-get-folder-size');

async function getStorageUsage(userId) {
  try {
    const uploadPath = path.join(__dirname, '..', 'upload', userId);
    //jst return the bytesss
    const sizeBytes = await getFolderSizeBin(uploadPath, false, { loose: true });
    return sizeBytes
  } catch (error) {
    console.log(error)
    return 0
  }
}

module.exports = getStorageUsage
