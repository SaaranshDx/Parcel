const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "huh what are you doing here"})
});

module.exports = router;
