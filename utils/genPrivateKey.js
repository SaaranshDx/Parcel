const crypto = require('crypto');

const str = Math.random().toString(36).substring(4, 16);

function genToken() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

module.exports = genToken;
