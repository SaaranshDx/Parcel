const express = require('express');
require('dotenv').config();
const clearTemp = require('./utils/clearTemp');

const port = process.env.HELLO || 8000

const app = express();

// routes :3
const filesRoutes = require('./routes/files');

app.use('/files', filesRoutes);

app.get('/', (req, res) => {
  return res.status(200).json({message: "huh u seem to be investigating our api", success: true})
});

app.listen(port, () => {
  console.log("serber stawrted")
  //clearTemp();
});
