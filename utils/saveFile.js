const path = require('node:path');
const fs = require('node:fs/promises');

async function saveFile(file) {
  try {
    console.log(file)
    const fileId = Math.random().toString(36).substring(2, 14);
    const source =  path.join(__dirname, "..", "temp", file.filename);
    const destination = path.join(__dirname, "..", "upload", fileId, file.originalname);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(source, destination);
    return {success: true, message: "file has been saved ahahah", Id: fileId, fileName: file.orignalname }
  } catch (error) {
    console.error(error);
    return {success: false, message: "a- an error occured while saving the file it- it-s its not like i want to sercer your files or something STOP WHAT ARE YOU LOOKING AT BAKA!"}
  }
 }

module.exports = saveFile;
