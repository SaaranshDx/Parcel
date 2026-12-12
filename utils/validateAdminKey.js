require('dotenv').config();

async function validateAdminKey(inputKey) {
  const isValid = inputKey === process.env.ADMINKEY;
  console.log(isValid);
  return isValid
}

module.exports = validateAdminKey;
