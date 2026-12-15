const express = require("express");
const router = express.Router();

const { getNotifications } = require("../utils/notifications");

router.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    notifications: getNotifications()
  });
});

module.exports = router;
