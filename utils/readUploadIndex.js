const path = require("node:path");
const fs = require("node:fs/promises");

async function readUploadIndex() {
  try {
    const indexPath = path.join(__dirname, "..", "upload", "index.json");
    const historyRaw = await fs.readFile(indexPath, 'utf-8');
    const historyObj = JSON.parse(historyRaw);
    return {success: true, message: "we read ur hiswyy", history: historyObj}
  } catch (error) {
    console.log(error);
    return {success: false, message: "we failed to read da hiswry", history: undefined}
  }
}

module.exports = readUploadIndex;
