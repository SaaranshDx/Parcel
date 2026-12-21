const { ZipArchive } = require('archiver');
const path = require('node:path');

module.exports = async (res, userId) => {
    const archive = new ZipArchive('zip', {
        zlib: { level: 1 }
    });

    archive.on('error', err => {
        console.error(err);
        if (!res.headersSent) res.status(500).end();
        else res.destroy(err);
    });

    res.attachment('parcel-data-export.zip');

    archive.pipe(res);

    const userDataPath = path.join(__dirname, '..', 'upload', userId);

    archive.directory(userDataPath, false);

    await archive.finalize();
};
