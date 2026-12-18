const path = require("node:path");
const fs = require("node:fs/promises");
const mime = require('mime-types');

const getNameFromPrivateKey = require("./getNameFromPrivateKey");
const readUploadIndex = require("./readUploadIndex");

async function getHistoryFromKey(privateKey, DataPath) {
  try {
    const userName = await getNameFromPrivateKey(privateKey);

    if (!userName) {
      return {
        success: false,
        message: "inwalidh tokwen"
      };
    }
  const UserDataPath = path.join(__dirname, "..", "upload", userName, DataPath ?? "");
  const responseDataPath = path.join(DataPath ?? "");
  const userDataEntries = await fs.readdir(UserDataPath);

  const result = [];

  for (const entry of userDataEntries) {
    const userDataEntryPath = path.join(UserDataPath, entry);
    const s = await fs.lstat(userDataEntryPath);
    result.push({
      name: entry,
      path: path.join(responseDataPath, entry),
      type: s.isDirectory() ? "dir" : "file",
      mimeType: mime.lookup(entry),
      modifiedAt: s.mtime.toISOString()
    })
  }
  return { success: true, message: "there you go ur data", entries: result }
  } catch (error) {
    console.log(error);
    return {success: false, message: "uhh somethin is fucked"};
  }

}

async function getPlatformWideHistory(adminKey) {
  try {
    // just dump the fucking index of uploads
    const h = await readUploadIndex();
    return h
  } catch (error) {
    console.log(error)
    return {success: false, message: "some issue occued tryna read ur hiswy", history: undefined}
  }
}

module.exports = {getHistoryFromKey, getPlatformWideHistory}
