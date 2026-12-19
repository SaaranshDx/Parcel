const path = require("node:path");
const fs = require("node:fs/promises");

const getNameFromPrivateKey = require("./getNameFromPrivateKey");
const readUploadIndex = require("./readUploadIndex");

async function getHistoryFromKey(privateKey) {
  try {
    const userName = await getNameFromPrivateKey(privateKey);

    if (!userName) {
      return {
        success: false,
        message: "inwalidh tokwen"
      };
    }

    const fileIndexPATH = path.join(
      __dirname, "..", "upload", "index.json"
    );

    let rawIndexData;

    try {
      rawIndexData = await fs.readFile(fileIndexPATH, "utf-8");
    } catch (error) {
      if (error.code === "ENOENT") {
        return { success: true, uploads: [] };
      }
      throw error;
    }

    const indexDataObj = JSON.parse(rawIndexData);

    if (!Array.isArray(indexDataObj.uploads)) {
      throw new Error("i think the index file is a little bit fucked");
    }

    const userUploads = indexDataObj.uploads.filter(
      upload => upload.owner === userName
    );

    return {
      success: true,
      uploads: userUploads
    };

  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Failed to retrieve upload history."
    };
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
