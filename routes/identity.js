const express = require("express");
const registerNewUser = require("../utils/newId");

const getRegistrationInfo = require("../utils/getRegistrationInfo");
const { getUserByPrivateKey } = require("../utils/users");
const rotatePrivateKey = require("../utils/rotatePrivateKey");
const setProfilePicture = require("../utils/setProfilePicture");
const getStorageUsage = require("../utils/getUserStorageUsageById");
const getNameFromPrivateKey = require("../utils/getNameFromPrivateKey");
const exportUserDataFromName = require('../utils/exportUserDataFromName');
const obliterateUserData = require("../utils/obliterateUserData");

const router = express.Router();

router.get("/me", async (req, res) => {
  const { privateKey } = req.query;

  if (typeof privateKey !== "string" || !privateKey) {
    return res.status(400).json({
      success: false,
      valid: false,
      message: "privateKey is not there gng"
    });
  }

  try {
    const user = await getUserByPrivateKey(privateKey);
    const publicName = user?.id;
    if (!publicName) {
      return res.status(401).json({
        success: false,
        valid: false,
        message: "invalid privateKey bwi bwi :3"
      });
    }
    // dis is bytes i need to warn myself everywhere cuz im GONNA fuck this sometime up
    const StorageUsed = await getStorageUsage(publicName);
    const STORAGE_LIMIT = 2 * 1024 * 1024 * 1024;
    const reachedQuota = StorageUsed >= STORAGE_LIMIT
    return res.status(200).json({
      success: true,
      valid: true,
      publicName,
      pfpId: user.pfpId || null,
      banned: user.banned === true,
      storageUsed: StorageUsed,
      reachedQuota: reachedQuota
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      valid: false,
      message: "FUCK I HAD ONE PURPOSE TO VALIDATE THE DAMN PUBLIC KEY"
    });
  }
});

router.post("/pfp", async (req, res) => {
  const privateKey = req.query.privateKey;
  const pfpId = typeof req.query.pfpId === "string"
    ? req.query.pfpId.trim()
    : typeof req.query.pfp === "string"
      ? req.query.pfp.trim()
      : "";

  const isPresetId = /^[a-zA-Z0-9_-]+$/.test(pfpId);
  let isImageUrl = false;
  if (pfpId.length <= 2048) {
    try {
      const parsedUrl = new URL(pfpId);
      isImageUrl = ["http:", "https:"].includes(parsedUrl.protocol)
        && !parsedUrl.username
        && !parsedUrl.password
        && /^https?:\/\//i.test(pfpId);
    } catch {
      isImageUrl = false;
    }
  }

  if (
    typeof privateKey !== "string" || !privateKey ||
    (!isPresetId && !isImageUrl) ||
    pfpId.length > 2048
  ) {
    return res.status(400).json({
      success: false,
      valid: false,
      message: "a valid privateKey and pfpId are required"
    });
  }

  try {
    const user = await getUserByPrivateKey(privateKey);
    if (!user?.id) {
      return res.status(401).json({
        success: false,
        valid: false,
        message: "the private key is invalid brodii"
      });
    }

    const updatedUser = await setProfilePicture(user.id, pfpId);
    if (!updatedUser) {
      throw new Error("profile picture update did not find the user");
    }

    return res.status(200).json({
      success: true,
      valid: true,
      id: updatedUser.id,
      pfpId: updatedUser.pfpId,
      message: "profile picture updated successfully"
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      valid: false,
      message: "uhh something seems to be fucked right here"
    });
  }
});

router.post("/new", async (req, res) => {
  try {
    const username = req.body?.username?.trim();
    const f = await registerNewUser(getRegistrationInfo(req), username || undefined);
    if (f === false) {
      return res.status(409).json({success: false, message: "this username is alrdy taken :("})
    }
    return res.status(201).json(f);
  } catch (error) {
    return res.status(500).json({success: false, message: "failed to register the account >:("})
  }
});

router.get("/new", async (req, res) => {
  try {
    const f = await registerNewUser(getRegistrationInfo(req), req.query.userId);
    if (f === false) {
      return res.status(409).json({success: false, message: "this username is alrdy taken :("})
    }
    console.log(f);
    return res.status(201).json(f);
  } catch (error) {
    return res.status(500).json({success: false, message: "failed to register the account >:("})
  }
});

router.delete("/delete", async (req, res) => {
  const privateKey = req.query.privateKey;
  if (typeof privateKey !== "string" || !privateKey) {
    return res.status(400).json({ success: false, message: "privateKey is required" });
  }
  try {
    const user = await getUserByPrivateKey(privateKey);
    if (!user?.id) {
      return res.status(401).json({ success: false, message: "invalid privateKey" });
    }
    await obliterateUserData(res, user.id);
    // obliterateUserData handles the response
    return;
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "failed to delete user data" });
  }
});

router.post("/rotate", async (req, res) => {
  const privateKey = req.query.privateKey;
  const invalidKeyMessage = "who the hell are you even trying to rotate?? the key is invalid brodii";

  if (typeof privateKey !== "string" || !privateKey) {
    return res.status(401).json({
      success: false,
      valid: false,
      message: invalidKeyMessage
    });
  }

  try {
    const user = await getUserByPrivateKey(privateKey);
    if (!user?.id) {
      return res.status(401).json({
        success: false,
        valid: false,
        message: invalidKeyMessage
      });
    }

    const result = await rotatePrivateKey(user.id);
    if (!result?.user?.id || !result.privateKey) {
      throw new Error("private-key rotation did not return a key");
    }

    return res.json({
      success: true,
      valid: true,
      id: result.user.id,
      privateKey: result.privateKey,
      banned: result.user.banned,
      ipAddress: result.user.ipAddress,
      region: result.user.region,
      message: "your key rotated succesfully Yayyayayayayyayy"
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      valid: false,
      message: "uhh something seems to be fucked right here"
    });
  }
});

router.get('/export', async (req, res) => {
    const userId = await getNameFromPrivateKey(req.query.privateKey);
    if (userId === null) {
      return res.status(401).json({success: false, message: "invalid privateKey brodi"})
    }
    await exportUserDataFromName(res, userId);
});

router.delete('/delete', async (req, res) => {
  const userId = await getNameFromPrivateKey(req.query.privateKey);
  if (!userId || userId === null) {
    return res.status(401).json({success: false, message: "uhh bro you dont have the damn keys"})
  }
  await obliterateUserData(res, userId);
});

module.exports = router;
