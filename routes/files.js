const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "this is a message from the files route this XIIV"})
});

module.exports = router;
