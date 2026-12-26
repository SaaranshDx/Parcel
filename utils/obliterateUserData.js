const path = require('node:path');
const fs = require('node:fs/promises');
const removeUserFromIndex = require('./removeFromIndex');

module.exports = async (res, userId) => {
  const userDataPath = path.join(__dirname, '..', 'upload', userId)
  try {
     await fs.rm(userDataPath, { recursive: true, force: true })
     await removeUserFromIndex(userId)
  } catch (error) {
    res.status(500).json({success: false, message: "failed to remove user data"})
  }
  res.status(200).json({success: true, message: "deleted userdata successfully"})
}
