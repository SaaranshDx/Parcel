const fs = require("node:fs/promises");
const path = require("node:path");

async function clearTemp() {
  const tempPath = path.join(__dirname, "..", "temp");

  try {
    await fs.rm(tempPath, { recursive: true, force: true });
    await fs.mkdir(tempPath, { recursive: true });

    console.log("temp files cleared UwU");
  } catch (error) {
    console.error("something is fuckd", error);
  }
}

module.exports = clearTemp;
