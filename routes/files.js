const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");
const mime = require("mime-types");
const moveFileOrDir = require("../utils/moveFileOrDir");
const router = express.Router();
const saveFile = require("../utils/saveFile");
const loadFileMeta = require("../utils/loadFileMeta")


router.get("/", (req, res) => {
  res.status(200).json({success: true, message: "this is a message from the files route this XIIV"})
});

const upload = require("../middleware/upload");
const {getHistoryFromKey, getPlatformWideHistory} = require("../utils/getHistoryFromKey");
const deleteFile = require("../utils/deleteFile");
const canUpload = require("../utils/canUpload");
const { getUserByPrivateKey } = require("../utils/users");

router.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({success: false, message: "why are you burining my bandwidth if u dont want upload yourfiles go hit cloudflare they got plenty of it"})
  }
  const privateKey = req.query.privateKey;
  const dir = req.query.dir || "";
  if (!privateKey) {
    return res.status(400).json({success: false, message: "uhh u forgot ur keys sir!"})
  }
  const fileSize = req.file.size;

  try {
    const user = await getUserByPrivateKey(privateKey);
    const userId = user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "ur creds (privateKey) is cooked packit up bruh"
      });
    }

    const canUploadRes = await canUpload(userId, fileSize)
    if (!canUploadRes) {
      return res.status(413).json({
        success: false,
        reachedQuota: true,
        message: "you have reached your storage limit, its over gng packup",
      })
    }
    const result = await saveFile(req.file, privateKey, dir);
    if (!result.success) {
      return res.status(400).json(result);
    }
    return res.status(201).json(result);
  } catch (error) {
    console.log(error);
    return res.status(500).json({success: false, message: "an error occured while tryna save ur file"})
  }
})

router.patch("/move", async (req, res) => {
  try {
    const { privateKey, path: requestedPath, destination } = req.query;
    if (
      typeof privateKey !== "string" ||
      typeof requestedPath !== "string" ||
      typeof destination !== "string" ||
      !requestedPath ||
      !destination
    ) {
      return res.status(400).json({
        success: false,
        message: "privateKey, path, and destination are required"
      });
    }
    const user = await getUserByPrivateKey(privateKey);
    const userId = user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "ur creds (privateKey) is cooked packit up bruh"
      });
    }
    const userUploadPath = path.resolve(__dirname, "..", "upload", userId);
    try {
      const { src, dest } = await moveFileOrDir(userUploadPath, requestedPath, destination);
      // Optionally update metadata/index if moving a fileId root
      return res.status(200).json({ success: true, from: path.relative(userUploadPath, src), to: path.relative(userUploadPath, dest) });
    } catch (error) {
      if (error.code === "ENOENT") {
        return res.status(404).json({ success: false, message: "the file or folder was not found" });
      }
      if (error.code === "EINVAL") {
        return res.status(400).json({ success: false, message: "invalid path" });
      }
      console.error(error);
      return res.status(500).json({ success: false, message: "failed to move file or folder" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "failed to move file or folder" });
  }
});

router.patch("/cut", async (req, res) => {
  try {
    const { privateKey, path: requestedPath, destination } = req.query;
    if (
      typeof privateKey !== "string" ||
      typeof requestedPath !== "string" ||
      typeof destination !== "string" ||
      !requestedPath ||
      !destination
    ) {
      return res.status(400).json({
        success: false,
        message: "privateKey, path, and destination are required"
      });
    }
    const user = await getUserByPrivateKey(privateKey);
    const userId = user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "ur creds (privateKey) is cooked packit up bruh"
      });
    }
    const userUploadPath = path.resolve(__dirname, "..", "upload", userId);
    try {
      const { src, dest } = await moveFileOrDir(userUploadPath, requestedPath, destination);
      // Optionally update metadata/index if moving a fileId root
      // For cut, move is sufficient (delete is implicit)
      return res.status(200).json({ success: true, from: path.relative(userUploadPath, src), to: path.relative(userUploadPath, dest) });
    } catch (error) {
      if (error.code === "ENOENT") {
        return res.status(404).json({ success: false, message: "the file or folder was not found" });
      }
      if (error.code === "EINVAL") {
        return res.status(400).json({ success: false, message: "invalid path" });
      }
      console.error(error);
      return res.status(500).json({ success: false, message: "failed to cut file or folder" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "failed to cut file or folder" });
  }
});

router.patch("/rename", async (req, res) => {
  try {
    const { privateKey, path: requestedPath, newName } = req.query;

    if (
      typeof privateKey !== "string" ||
      typeof requestedPath !== "string" ||
      typeof newName !== "string" ||
      !requestedPath ||
      !newName ||
      newName === "." ||
      newName === ".." ||
      /[<>:"/\\|?*\u0000-\u001f]/.test(newName)
    ) {
      return res.status(400).json({
        success: false,
        message: "privateKey path and a valid new name is needed bruh "
      });
    }

    const user = await getUserByPrivateKey(privateKey);
    const userId = user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "ur creds is coked packit up bruh"
      });
    }

    const userUploadPath = path.resolve(__dirname, "..", "upload", userId);
    const pathParts = requestedPath.split(/[\\/]+/).filter(Boolean);
    const fileId = pathParts[0];
    let sourcePath = path.resolve(userUploadPath, requestedPath);

    if (pathParts.length === 1) {
      const fileMeta = await loadFileMeta(fileId, userId);
      if (fileMeta.success && fileMeta.meta?.fileName) {
        sourcePath = path.resolve(userUploadPath, fileId, fileMeta.meta.fileName);
      }
    }

    const relativeSourcePath = path.relative(userUploadPath, sourcePath);
    if (
      !relativeSourcePath ||
      relativeSourcePath.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativeSourcePath)
    ) {
      return res.status(400).json({
        success: false,
        message: "the file path is invalid"
      });
    }

    const destinationPath = path.resolve(path.dirname(sourcePath), newName);
    const relativeDestinationPath = path.relative(userUploadPath, destinationPath);
    if (
      !relativeDestinationPath ||
      relativeDestinationPath.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativeDestinationPath)
    ) {
      return res.status(400).json({
        success: false,
        message: "the new file path is invalid"
      });
    }

    if (sourcePath === destinationPath) {
      return res.status(200).json({
        success: true,
        path: relativeSourcePath,
        fileName: newName
      });
    }

    try {
      await fs.access(destinationPath);
      return res.status(409).json({
        success: false,
        message: "a file with that name already exists"
      });
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    await fs.rename(sourcePath, destinationPath);

    const metadataPath = path.join(userUploadPath, fileId, "meta.json");
    try {
      const metadata = JSON.parse(await fs.readFile(metadataPath, "utf8"));
      metadata.originalName = newName;
      metadata.storagePath = destinationPath;
      metadata.mimeType = mime.lookup(newName) || metadata.mimeType;
      await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), "utf8");
    } catch (error) {
      console.error(error);
    }

    const indexPath = path.resolve(__dirname, "..", "upload", "index.json");
    try {
      const index = JSON.parse(await fs.readFile(indexPath, "utf8"));
      const indexedFile = Array.isArray(index.uploads)
        ? index.uploads.find(entry => entry.fileId === fileId && entry.owner === userId)
        : null;
      if (indexedFile) {
        indexedFile.originalName = newName;
        indexedFile.storagePath = destinationPath;
        indexedFile.mimeType = mime.lookup(newName) || indexedFile.mimeType;
        await fs.writeFile(indexPath, JSON.stringify(index, null, 2), "utf8");
      }
    } catch (error) {
      console.error(error);
    }

    return res.status(200).json({
      success: true,
      path: path.relative(userUploadPath, destinationPath),
      fileName: newName
    });
  } catch (error) {
    if (error.code === "ENOENT") {
      return res.status(404).json({
        success: false,
        message: "the file was not found"
      });
    }

    console.error(error);
    return res.status(500).json({
      success: false,
      message: "failed to rename the file"
    });
  }
});

router.delete("/delete", async (req, res) => {
  const { privateKey, fileId, adminKey } = req.query;

  if (!fileId || (!privateKey && !adminKey)) {
    return res.status(400).json({
      success: false,
      message: "i think ur missing a key and the identification of the person u want to be sniped"
    });
  }

  try {
    const result = await deleteFile(fileId, privateKey, adminKey);

    if (result.reason === "invalid-id") {
      return res.status(400).json({
        success: false,
        message: "the file id is fucked"
      });
    }

    if (result.reason === "invalid-private-key") {
      return res.status(401).json({
        success: false,
        message: "ur creds (privateKey) is cooked packit up bruh"
      });
    }

    if (result.reason === "invalid-admin-key") {
      return res.status(401).json({
        success: false,
        message: "ur creds (adminKey) is cooked packit up bruh"
      });
    }

    if (result.reason === "not-owner" || result.reason === "not-found") {
      return res.status(404).json({
        success: false,
        message: "either you are trying to sabotage someone elese's upload or trying to deletea  thing which never existed"
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete file"
    });
  }
});

router.get("/history", async (req, res) => {
  try {
    const { privateKey, path } = req.query;
    if (!privateKey) {
      return res.status(400).json({success: false, message: "computah cant detect ur token"})
    }
    const result = await getHistoryFromKey(privateKey, path);

    if (!result.success) {
      return res.status(401).json(result);
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "failed to retrive histryyy yay something is on fire"
    });
  }
});

router.get("/contents", async (req, res) => {
  try {
    const { privateKey, path: requestedPath } = req.query;

    if (
      typeof privateKey !== "string" ||
      typeof requestedPath !== "string" ||
      !requestedPath
    ) {
      return res.status(400).json({
        success: false,
        message: "a private key and file path are required"
      });
    }

    const user = await getUserByPrivateKey(privateKey);
    const userId = user?.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "ur creds (privateKey) is cooked packit up bruh"
      });
    }

    const userUploadPath = path.resolve(__dirname, "..", "upload", userId);
    const filePathParts = requestedPath.split(/[\\/]+/).filter(Boolean);
    let filePath = path.resolve(userUploadPath, requestedPath);

    // A file ID points to a directory, so use its metadata to find the
    // original filename when the caller does not include it in the path.
    if (filePathParts.length === 1) {
      const fileMeta = await loadFileMeta(filePathParts[0], userId);
      if (fileMeta.success && fileMeta.meta?.fileName) {
        filePath = path.resolve(
          userUploadPath,
          filePathParts[0],
          fileMeta.meta.fileName
        );
      }
    }

    const relativePath = path.relative(userUploadPath, filePath);
    if (
      !relativePath ||
      relativePath.startsWith(`..${path.sep}`) ||
      path.isAbsolute(relativePath)
    ) {
      return res.status(400).json({
        success: false,
        message: "the file path is invalid"
      });
    }

    res.setHeader(
      "Content-Disposition",
      `inline; filename*=UTF-8''${encodeURIComponent(path.basename(filePath))}`
    );

    return res.status(200).sendFile(filePath, (error) => {
      if (error && !res.headersSent) {
        console.error(error);
        res.status(error.statusCode === 404 ? 404 : 500).json({
          success: false,
          message: error.statusCode === 404
            ? "the file ran away with the directory (failed to load the file)"
            : "the file ran away while its contents were loading"
        });
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "yeah something is fucked"
    });
  }
});
/*
router.get("/:id", async (req, res) => {
  try {
    const fileId = req.params.id;
    const result = await loadFileMeta(fileId);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({success: false, message: "yeah i think we broke something"});
  }
});
 */
// now files/history?path=1h7flu184zb does this cuh like it returns the stuff about the file
module.exports = router;
