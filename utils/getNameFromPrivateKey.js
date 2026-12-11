const path = require("node:path");
const fs = require("node:fs/promises");

async function getNameFromPrivateKey(privateKey) {
  try {
    if (typeof privateKey !== "string" || !privateKey) return null;

    const indexPath = path.join(__dirname, "..", "upload", "users.json");
    const index = JSON.parse(await fs.readFile(indexPath, "utf8"));

    if (!index || typeof index !== "object" || !Array.isArray(index.users)) {
      return null;
    }

    const user = index.users.find(entry => entry?.privateKey === privateKey);
    return user?.id ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

module.exports = getNameFromPrivateKey;
