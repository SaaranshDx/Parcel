const geoip = require("geoip-lite");

function getRegistrationInfo(req) {
  const ipAddress = typeof req?.ip === "string" && req.ip.trim()
    ? req.ip.trim()
    : null;
  const lookupIp = ipAddress?.replace(/^::ffff:/i, "") || null;
  const location = lookupIp ? geoip.lookup(lookupIp) : null;

  return {
    ipAddress,
    region: location?.country || null
  };
}

module.exports = getRegistrationInfo;
