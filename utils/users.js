const path = require("node:path");
const fs = require("node:fs/promises");
const bcrypt = require('bcrypt');

const hashPrivateKey = require("./hashPrivateKeys");

const usersPath = path.join(__dirname, "..", "upload", "users.json");

function normalizeIp(ipAddress) {
  if (typeof ipAddress !== "string") return null;

  const ip = ipAddress.trim().replace(/^::ffff:/i, "");
  return ip || null;
}

async function readUsers() {
  try {
    const data = JSON.parse(await fs.readFile(usersPath, "utf8"));
    if (!data || typeof data !== "object" || !Array.isArray(data.users)) {
      throw new Error("User index must contain a users array");
    }
    return data;
  } catch (error) {
    if (error.code === "ENOENT") return { users: [] };
    throw error;
  }
}

async function writeUsers(index) {
  await fs.mkdir(path.dirname(usersPath), { recursive: true });
  await fs.writeFile(usersPath, JSON.stringify(index, null, 2), "utf8");
}

async function getUserByPrivateKey(privateKeyPlain) {
  try {
    const index = await readUsers();

    for (const user of index.users) {
      const storedKey = user?.privateKey;

      if (typeof storedKey !== "string") continue;

      if (storedKey.startsWith("$2")) {
        if (await bcrypt.compare(privateKeyPlain, storedKey)) {
          return user;
        }
      }

      // so we dont kill the old users
      else if (storedKey === privateKeyPlain) {
        return user;
      }
    }

    return null;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function getUserById(userId) {
  if (typeof userId !== "string" || !userId) return null;

  const index = await readUsers();
  return index.users.find(user => user?.id === userId) || null;
}

async function setUserBanned(userId, banned) {
  const index = await readUsers();
  const user = index.users.find(entry => entry?.id === userId);

  if (!user) return null;

  user.banned = banned;
  if (banned) {
    user.bannedAt = new Date().toISOString();
    user.bannedIp = normalizeIp(user.ipAddress);
  } else {
    delete user.bannedAt;
    delete user.bannedIp;
  }

  await writeUsers(index);
  return user;
}

function getRequestIp(req) {
  return normalizeIp(req?.ip || req?.socket?.remoteAddress);
}

function getCredential(req, name) {
  const queryValue = req?.query?.[name];
  const bodyValue = req?.body?.[name];
  const headerName = name === "privateKey" ? "x-private-key" : "x-admin-key";
  const headerValue = req?.get?.(headerName);

  for (const value of [queryValue, bodyValue, headerValue]) {
    if (typeof value === "string" && value) return value;
  }

  return null;
}

module.exports = {
  normalizeIp,
  readUsers,
  writeUsers,
  getUserByPrivateKey,
  getUserById,
  setUserBanned,
  getRequestIp,
  getCredential
};
