
const path = require('node:path');
const fs = require('node:fs').promises;

async function getFolderSize(directory) {
  let totalBytes = 0;

  const entries = await fs.readdir(directory, {
    withFileTypes: true
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      totalBytes += await getFolderSize(fullPath);
    } else if (entry.isFile()) {
      const stats = await fs.stat(fullPath);
      totalBytes += stats.size;
    }
  }

  return totalBytes;
}

async function getStorageUsage(userId) {
  const uploadPath = path.join(
    __dirname,
    '..',
    'upload',
    userId
  );

  try {
    return await getFolderSize(uploadPath);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return 0;
    }

    console.error('Storage usage calculation failed:', error);
    throw error;
  }
}

module.exports = getStorageUsage;
