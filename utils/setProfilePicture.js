const path = require("node:path");
const fs = require("node:fs/promises");

const { readUsers, writeUsers } = require("./users");

const uploadPath = path.join(__dirname, "..", "upload");

async function updateUserMetadata(userId, pfpId) {
  const metadataPath = path.join(uploadPath, userId, "meta.json");

  try {
    const metadata = JSON.parse(await fs.readFile(metadataPath, "utf8"));
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
      throw new Error("User metadata must contain a JSON object");
    }

    metadata.pfpId = pfpId;
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
}

async function setProfilePicture(userId, pfpId) {
  if (
    typeof userId !== "string" || !userId.trim() ||
    typeof pfpId !== "string" || !pfpId.trim()
  ) {
    return null;
  }

  const normalizedUserId = userId.trim();
  const normalizedPfpId = pfpId.trim();
  const index = await readUsers();
  const user = index.users.find(entry => entry?.id === normalizedUserId);

  if (!user) return null;

  const previousPfpId = user.pfpId;
  user.pfpId = normalizedPfpId;

  try {
    await writeUsers(index);
    await updateUserMetadata(user.id, normalizedPfpId);
  } catch (error) {
    user.pfpId = previousPfpId;
    try {
      await writeUsers(index);
    } catch (rollbackError) {
      console.error("Failed to roll back profile-picture update:", rollbackError);
    }
    throw error;
  }

  return user;
}

module.exports = setProfilePicture;
