function getHeaderValue(headers, names) {
  for (const name of names) {
    const value = headers?.[name];
    if (Array.isArray(value)) {
      const firstValue = value.find(item => typeof item === "string" && item.trim());
      if (firstValue) return firstValue.trim();
    }

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

function getRegistrationInfo(req) {
  const headers = req?.headers || {};
  const forwardedIp = getHeaderValue(headers, [
    "cf-connecting-ip",
    "x-real-ip",
    "x-forwarded-for"
  ]);

  return {
    ipAddress: forwardedIp?.split(",")[0].trim() || req?.ip || req?.socket?.remoteAddress || null,
    region: getHeaderValue(headers, [
      "cf-ipcountry",
      "x-vercel-ip-country",
      "x-country-code",
      "x-country",
      "x-region"
    ])
  };
}

module.exports = getRegistrationInfo;
