const express = require("express");
const router = express.Router();
const saveFile = require("../utils/saveFile");
const loadFileMeta = require("../utils/loadFileMeta")

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "this is a message from the files route this XIIV"})
});

const upload = require("../middleware/upload")

router.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({success: false, message: "why are you burining my bandwidth if u dont want upload yourfiles go hit cloudflare they got plenty of it"})
  }
  try {
    const result = await saveFile(req.file);
    return res.status(401).json(result);
  } catch (error) {
    console.log(error);
    return res.status(500).json({success: false, message: "an error occured while tryna save ur file"})
  }
})

router.get("/:id", async (req, res) => {
  try {
    const fileId = req.params.id;
    const result = await loadFileMeta(fileId);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({success: false, message: "yeah i think we broke something"});
  }
});

module.exports = router;
