const getStorageUsage = require("./getUserStorageUsageById");

// checks for the user's storage useage
// file size should ONLY BE BYTES ONLY FUCKING BYTES

// not env based rn i would def make it that someday later trust trust
const STORAGE_LIMIT = 2 * 1024 * 1024 * 1024;

async function canUpload(userId, fileSize) {
  try {
    // the res of this is in bytes
    const storageUsed = await getStorageUsage(userId);
    if (storageUsed + fileSize >= STORAGE_LIMIT) {
      return false
    }
    return true
  } catch (error) {
    console.log(error)
    return null
  }
}

module.exports = canUpload;
