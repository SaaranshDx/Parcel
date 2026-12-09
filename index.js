const express = require('express');
require('dotenv').config()
const app = express();
const port = process.env.HELLO || 8000

// routes :3
const filesRoutes = require('./routes/files');

app.use('/files', filesRoutes);

app.get('/', (req, res) => {
res.status(200).json({message: "huh u seem to be investigating our api", success: true})
});

app.listen(port, () => {
  console.log("serber stawrted")
});
