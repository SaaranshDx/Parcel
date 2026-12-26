const path = require('node:path')
const fs = require('node:fs/promises')

async function removeUserFromIndex(userId) {
  if (!userId) {
    throw new Error('userId is required')
  }
  const USER_INDEX_PATH = path.join(__dirname, '..', 'upload', 'users.json');
  try {
    const data = await fs.readFile(USER_INDEX_PATH, 'utf8')
    const index = JSON.parse(data)

    if (!Array.isArray(index.users)) {
      throw new Error('Invalid user index schema')
    }

    const initialLength = index.users.length

    index.users = index.users.filter(user => user.id !== userId)

    if (index.users.length === initialLength) {
      return false
    }

    await fs.writeFile(
      USER_INDEX_PATH,
      JSON.stringify(index, null, 2),
      'utf8'
    )

    return true
  } catch (error) {
    throw new Error(`Failed to remove user from index: ${error.message}`)
  }
}

module.exports = removeUserFromIndex;
