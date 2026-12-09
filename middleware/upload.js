const multer = require("multer");
const path = require('node:path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // using /temp cuz idk the name felt cool
    cb(null, 'temp/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 } //100 mb limit what u wnt to upload your fucking node_modules to a fucking cdn
});

module.exports = upload;
