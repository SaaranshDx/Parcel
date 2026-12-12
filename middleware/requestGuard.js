const validateAdminKey = require("../utils/validateAdminKey");
const {
  readUsers,
  getRequestIp,
  getCredential,
  normalizeIp
} = require("../utils/users");

const BANNED_MESSAGE = "you have been banned something something ig";
const BANNED_IP_MESSAGE = "uhh ur using the thing from a banned acc if u think this is an issue email us at help@mizucode.qzz.io with ur account details";

function reject(res, message) {
  return res.status(403).json({
    success: false,
    message
  });
}

async function requestGuard(req, res, next) {
  try {
    const privateKey = getCredential(req, "privateKey");
    const adminKey = getCredential(req, "adminKey");
    const isAdmin = adminKey && await validateAdminKey(adminKey);

    if (isAdmin) return next();

    const index = await readUsers();
    const user = privateKey
      ? index.users.find(entry => entry?.privateKey === privateKey)
      : null;
    const requestIp = getRequestIp(req);
    const bannedIp = requestIp && index.users.some(entry => (
      entry?.banned === true && (
        normalizeIp(entry.bannedIp) === requestIp ||
        normalizeIp(entry.ipAddress) === requestIp
      )
    ));
    const bannedUser = user?.banned === true;

    const isIdentityMe = req.path === "/identity/me";
    if (isIdentityMe && bannedUser) return next();

    if (bannedUser) return reject(res, BANNED_MESSAGE);
    if (bannedIp) return reject(res, BANNED_IP_MESSAGE);

    return next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to verify account access AHAHA FUCK YOU I GUSSE"
    });
  }
}

module.exports = requestGuard;
module.exports.BANNED_MESSAGE = BANNED_MESSAGE;
module.exports.BANNED_IP_MESSAGE = BANNED_IP_MESSAGE;
