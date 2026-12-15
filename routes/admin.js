const express = require("express");
const router = express.Router();

const {getHistoryFromKey, getPlatformWideHistory} = require("../utils/getHistoryFromKey");
const validateAdminKey = require("../utils/validateAdminKey");
const rotatePrivateKey = require("../utils/rotatePrivateKey");
const {
  getCredential,
  getUserById,
  readUsers,
  setUserBanned
} = require("../utils/users");
const loadFileMeta = require("../utils/loadFileMeta");
const readUploadIndex = require("../utils/readUploadIndex");
const {
  getNotifications,
  addNotification,
  removeNotification
} = require("../utils/notifications");

async function requireAdmin(req, res) {
  const adminKey = getCredential(req, "adminKey");

  if (!adminKey) {
    res.status(400).json({
      success: false,
      message: "admin key is required"
    });
    return null;
  }

  if (!await validateAdminKey(adminKey)) {
    res.status(401).json({
      success: false,
      message: "invalid admin key"
    });
    return null;
  }

  return adminKey;
}

function serializeUser(user) {
  return {
    id: user.id,
    banned: user.banned === true,
    bannedAt: user.bannedAt || null,
    ipAddress: user.ipAddress || null,
    region: user.region || null
  };
}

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
    const adminKey = await requireAdmin(req, res);
    if (!adminKey) return;

    const history = await getPlatformWideHistory(adminKey);
    return res.status(200).json(history);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "failed to read platform history"
    });
  }
});

router.get("/users", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const index = await readUsers();
    return res.status(200).json({
      success: true,
      users: index.users.map(serializeUser)
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to read users"
    });
  }
});

router.get("/users/:username", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const user = await getUserById(req.params.username);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "that user does not exist"
      });
    }

    const history = await readUploadIndex();
    const uploads = history.success && history.history?.uploads
      ? history.history.uploads.filter(upload => upload.owner === user.id)
      : [];

    return res.status(200).json({
      success: true,
      user: serializeUser(user),
      uploads
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to read user details"
    });
  }
});

router.post("/users/:username/rotate-key", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const result = await rotatePrivateKey(req.params.username);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "that user does not exist"
      });
    }

    return res.status(200).json({
      success: true,
      message: "private key rotated; save this key because it will not be shown again",
      username: result.user.id,
      privateKey: result.privateKey
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to rotate the user's private key"
    });
  }
});

router.get("/notifications", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    return res.status(200).json({
      success: true,
      notifications: getNotifications()
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to read notifications"
    });
  }
});

router.post("/notifications", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    const body = typeof req.body?.body === "string" ? req.body.body.trim() : "";

    if (!title || !body) {
      return res.status(400).json({
        success: false,
        message: "notification title and body are required"
      });
    }

    if (title.length > 200 || body.length > 5000) {
      return res.status(400).json({
        success: false,
        message: "notification title or body is too long"
      });
    }

    return res.status(201).json({
      success: true,
      notification: addNotification(title, body)
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to add notification"
    });
  }
});

router.delete("/notifications/:id", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const removed = removeNotification(req.params.id);
    if (!removed) {
      return res.status(404).json({
        success: false,
        message: "notification was not found"
      });
    }

    return res.status(200).json({
      success: true,
      notification: removed
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to remove notification"
    });
  }
});

router.get("/files/:fileId", async (req, res) => {
  try {
    if (!await requireAdmin(req, res)) return;

    const result = await loadFileMeta(req.params.fileId);
    if (!result.success) {
      return res.status(404).json({
        success: false,
        message: "file metadata was not found"
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to read file metadata"
    });
  }
});

module.exports = router;
