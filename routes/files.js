const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "this is a message from the files route this XIIV"})
});

const upload = require("../middleware/upload")

router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({success: false, message: "why are you burining my bandwidth if u dont want upload yourfiles go hit cloudflare they got plenty of it"})
  }
  // return the file rn blewh
  res.json({
      success: true,
      file: req.file
  });
})

module.exports = router;
