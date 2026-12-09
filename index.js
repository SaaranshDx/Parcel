const express = require('express');
require('dotenv').config();
const fs = require("node:fs/promises");

const port = process.env.HELLO || 8000

const app = express();

// routes :3
const filesRoutes = require('./routes/files');

app.use('/files', filesRoutes);

app.get('/', (req, res) => {
  return res.status(200).json({message: "huh u seem to be investigating our api", success: true})
});

async function clearTemp() {
  try {
    await fs.rm(`./temp`, { recursive: true, force: true });
    await fs.mkdir(`temp`);
    console.log("temp files cleared UwU")
  } catch (error) {
    console.error("something is fuckd")
  }
}

app.listen(port, () => {
  console.log("serber stawrted")
  clearTemp();
});
