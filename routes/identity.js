const express = require("express");
const registerNewUser = require("../utils/newId");

const getRegistrationInfo = require("../utils/getRegistrationInfo");
const { getUserByPrivateKey } = require("../utils/users");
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
    console.log(publicName);
    if (!publicName) {
      return res.status(401).json({
        success: false,
        valid: false,
        message: "invalid privateKey bwi bwi :3"
      });
    }

    return res.status(200).json({
      success: true,
      valid: true,
      publicName,
      banned: user.banned === true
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

router.get("/new", async (req, res) => {
  try {
    const f = await registerNewUser(getRegistrationInfo(req));
    console.log(f);
    return res.status(201).json(f);
  } catch (error) {
    return res.status(500).json({success: false, message: "failed to register the account >:("})
  }
});

module.exports = router;
