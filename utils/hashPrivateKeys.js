const bcrypt = require('bcrypt');

async function hashPrivateKey(privateKey) {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(privateKey, saltRounds);
  return hashedPassword;
}

module.exports = hashPrivateKey;
