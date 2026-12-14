const path = require("node:path");
const fs = require("node:fs/promises");

const genPrivateKey = require("./genPrivateKey");
const hashPrivateKey = require("./hashPrivateKeys");
const { readUsers, writeUsers } = require("./users");

const uploadPath = path.join(__dirname, "..", "upload");

async function updateUserMetadata(userId, privateKeyHash) {
  const metadataPath = path.join(uploadPath, userId, "meta.json");

  try {
    const metadata = JSON.parse(await fs.readFile(metadataPath, "utf8"));
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
      throw new Error("User metadata must contain a JSON object");
    }

    metadata.privateKey = privateKeyHash;
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
}

async function rotatePrivateKey(userId) {
  if (typeof userId !== "string" || !userId.trim()) return null;

  const normalizedUserId = userId.trim();
  const index = await readUsers();
  const user = index.users.find(entry => entry?.id === normalizedUserId);

  if (!user) return null;

  const privateKey = genPrivateKey();
  const privateKeyHash = await hashPrivateKey(privateKey);
  const previousPrivateKey = user.privateKey;

  user.privateKey = privateKeyHash;

  try {
    await writeUsers(index);
    await updateUserMetadata(user.id, privateKeyHash);
  } catch (error) {
    user.privateKey = previousPrivateKey;
    try {
      await writeUsers(index);
    } catch (rollbackError) {
      console.error("Failed to roll back private-key rotation:", rollbackError);
    }
    throw error;
  }

  return {
    user,
    privateKey
  };
}

module.exports = rotatePrivateKey;
