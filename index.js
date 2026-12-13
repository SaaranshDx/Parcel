const express = require('express');
const path = require('node:path');
require('dotenv').config();
const Pigeon = require("./pigeon");
const clearTemp = require('./utils/clearTemp');

const port = process.env.PORT || 8000

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(require('./middleware/requestGuard'));
app.set('trust proxy', 2);

// routes :3
const filesRoutes = require('./routes/files');
const identityRoutes = require('./routes/identity');
const adminRoutes = require('./routes/admin');

app.use('/files', filesRoutes);
app.use('/identity', identityRoutes);
app.use("/admin", adminRoutes);

app.get('/', (req, res) => {
  return res.status(200).json({message: "huh u seem to be investigating our api", success: true})
});

app.listen(port, async () => {
  const tunnel = await Pigeon({
      target: `http://localhost:${port}`,
      silent: true
  });
  const connection = await tunnel.connect();
  console.log(connection.url);
  console.log("server started");
  clearTemp();
});
