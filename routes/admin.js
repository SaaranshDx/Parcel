const express = require("express");
const router = express.Router();

const {getHistoryFromKey, getPlatformWideHistory} = require("../utils/getHistoryFromKey");
const validateAdminKey = require("../utils/validateAdminKey");

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "huh what are you doing here"})
});

router.get("/history", async (req, res) => {
  try {
    const adminKey = req.query.adminKey;
    if (!adminKey) {
      return res.status(400).json({success: false, message: "uhh u forgot ur keys lil http client"});
    }
    const isAdminKeyValid = await validateAdminKey(adminKey);
    if (!isAdminKeyValid) {
      return res.status(401).json({success:false, message: "uhh we couldnt validate your credentials", history: undefined});
    }
    const h = await getPlatformWideHistory(adminKey);
    return res.status(200).json(h);
  } catch (error) {
    console.log(error)
    return res.status(500).json({success: false, message: "yeah we fucked up reading the DAMN HISTORY", history: undefined})
  }
});

module.exports = router;
