const express = require("express");
const registerNewUser = require("../utils/newId");
const router = express.Router();

router.get("/new", async (req, res) => {
  try {
    const f = await registerNewUser();
    console.log(f);
    return res.status(201).json(f);
  } catch (error) {
    return res.status(500).json({success: false, message: "failed to register the account >:("})
  }
});

module.exports = router;
