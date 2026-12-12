const express = require("express");
const router = express.Router();

const {getHistoryFromKey, getPlatformWideHistory} = require("../utils/getHistoryFromKey");
const validateAdminKey = require("../utils/validateAdminKey");
const { getCredential, getUserById, setUserBanned } = require("../utils/users");

router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "huh what are you doing here"})
});

async function updateBanStatus(req, res, banned) {
  try {
    const adminKey = getCredential(req, "adminKey");
    const username = typeof req.query?.username === "string"
      ? req.query.username.trim()
      : typeof req.body?.username === "string"
        ? req.body.username.trim()
        : typeof req.params?.username === "string"
          ? req.params.username.trim()
          : "";

    if (!adminKey) {
      return res.status(400).json({
        success: false,
        message: "uhh u forgot ur keys lil http client"
      });
    }

    if (!username) {
      return res.status(400).json({
        success: false,
        message: "username is required"
      });
    }

    const isAdminKeyValid = await validateAdminKey(adminKey);
    if (!isAdminKeyValid) {
      return res.status(401).json({
        success: false,
        message: "uhh we couldnt validate your credentials"
      });
    }

    const existingUser = await getUserById(username);
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "that user does not exist"
      });
    }

    const user = await setUserBanned(username, banned);
    return res.status(200).json({
      success: true,
      message: banned ? "user banned" : "user unbanned",
      username: user.id,
      banned: user.banned === true
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to update the user's ban status"
    });
  }
}

router.post("/ban", (req, res) => updateBanStatus(req, res, true));
router.get("/ban", (req, res) => updateBanStatus(req, res, true));
router.post("/ban/:username", (req, res) => updateBanStatus(req, res, true));
router.get("/ban/:username", (req, res) => updateBanStatus(req, res, true));
router.post("/unban", (req, res) => updateBanStatus(req, res, false));
router.get("/unban", (req, res) => updateBanStatus(req, res, false));
router.post("/unban/:username", (req, res) => updateBanStatus(req, res, false));
router.get("/unban/:username", (req, res) => updateBanStatus(req, res, false));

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
