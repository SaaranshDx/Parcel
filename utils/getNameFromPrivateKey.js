const { getUserByPrivateKey } = require("./users");

async function getNameFromPrivateKey(privateKey) {
  try {
    if (typeof privateKey !== "string" || !privateKey) return null;

    const user = await getUserByPrivateKey(privateKey);
    return user?.id ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

module.exports = getNameFromPrivateKey;
