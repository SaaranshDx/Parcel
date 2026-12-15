let adminKey = null;
let currentHistory = [];

const adminContent = document.querySelector("#admin-content");
const authStatus = document.querySelector("#auth-status");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const historyStatus = document.querySelector("#history-status");
const usersList = document.querySelector("#users-list");
const usersEmpty = document.querySelector("#users-empty");
const usersStatus = document.querySelector("#users-status");
const userDetail = document.querySelector("#user-detail");
const userDetailContent = document.querySelector("#user-detail-content");
const notificationForm = document.querySelector("#notification-form");
const notificationTitle = document.querySelector("#notification-title");
const notificationBody = document.querySelector("#notification-body");
const notificationsList = document.querySelector("#notifications-list");
const notificationsEmpty = document.querySelector("#notifications-empty");
const notificationsStatus = document.querySelector("#notifications-status");
const metadataDialog = document.querySelector("#metadata-dialog");
const metadataContent = document.querySelector("#metadata-content");
const privateKeyDialog = document.querySelector("#private-key-dialog");
const privateKeyContent = document.querySelector("#private-key-content");
const copyPrivateKeyButton = document.querySelector("#copy-private-key");
let revealedPrivateKey = "";

function setStatus(element, message) {
  element.textContent = message || "";
}

function apiUrl(path) {
  const url = new URL(path, window.location.origin);
  url.searchParams.set("adminKey", adminKey);
  return url;
}

async function apiFetch(path, options = {}) {
  if (!adminKey) throw new Error("enter an admin key first");

  const response = await fetch(apiUrl(path), options);

  let result;
  try {
    result = await response.json();
  } catch {
    result = { success: false, message: "the server returned an invalid response" };
  }

  if (!response.ok || result.success === false) {
    throw new Error(result.message || `request failed (${response.status})`);
  }

  return result;
}

function formatBytes(bytes) {
  if (!Number.isFinite(Number(bytes)) || Number(bytes) < 1) return "0 bytes";

  const units = ["bytes", "KB", "MB", "GB"];
  let value = Number(bytes);
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }

  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function formatDate(value) {
  if (!value) return "unknown";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function makeButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function makeActionCell() {
  const cell = document.createElement("td");
  cell.className = "actions";
  return cell;
}

function getUploadsFromHistoryResponse(result) {
  const possibleUploads = [
    result.uploads,
    result.history?.uploads,
    result.history?.history?.uploads
  ];
  return possibleUploads.find(Array.isArray) || [];
}

function renderHistory() {
  historyList.replaceChildren();
  historyEmpty.hidden = currentHistory.length > 0;

  for (const upload of currentHistory) {
    const row = document.createElement("tr");

    const fileCell = document.createElement("td");
    fileCell.textContent = `${upload.originalName || upload.fileId || "unknown file"} (${upload.fileId || "no id"})`;

    const ownerCell = document.createElement("td");
    const owner = upload.owner || "unknown user";
    ownerCell.textContent = owner;

    const dateCell = document.createElement("td");
    dateCell.textContent = formatDate(upload.uploadedAt);

    const actions = makeActionCell();
    actions.append(
      makeButton("metadata", () => showMetadata(upload.fileId)),
      makeButton("ban user", () => updateBanStatus(owner, true)),
      makeButton("delete file", () => deleteFile(upload.fileId))
    );

    if (!upload.fileId) {
      actions.querySelectorAll("button").forEach(button => {
        button.disabled = true;
      });
    }
    if (!upload.owner) {
      actions.querySelector("button:nth-child(2)").disabled = true;
    }

    row.append(fileCell, ownerCell, dateCell, actions);
    historyList.append(row);
  }
}

function renderUsers(users) {
  usersList.replaceChildren();
  usersEmpty.hidden = users.length > 0;

  for (const user of users) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.textContent = user.id;

    const statusCell = document.createElement("td");
    statusCell.textContent = user.banned ? "banned" : "active";
    if (user.banned) statusCell.className = "status-banned";

    const regionCell = document.createElement("td");
    regionCell.textContent = user.region || "unknown";

    const actions = makeActionCell();
    actions.append(
      makeButton("view", () => showUser(user.id)),
      makeButton("rotate private key", () => rotateUserKey(user.id)),
      makeButton(
        user.banned ? "unban" : "ban",
        () => updateBanStatus(user.id, !user.banned)
      )
    );

    row.append(nameCell, statusCell, regionCell, actions);
    usersList.append(row);
  }
}

function renderNotifications(notifications) {
  notificationsList.replaceChildren();
  notificationsEmpty.hidden = notifications.length > 0;

  for (const notification of notifications) {
    const item = document.createElement("article");
    item.className = "notification-admin-item";

    const heading = document.createElement("h3");
    heading.textContent = notification.title;

    const body = document.createElement("p");
    body.textContent = notification.body;

    const timestamp = document.createElement("time");
    timestamp.dateTime = notification.timestamp;
    timestamp.textContent = formatDate(notification.timestamp);

    const remove = makeButton("remove", () => removeNotification(notification.id));
    item.append(heading, body, timestamp, remove);
    notificationsList.append(item);
  }
}

async function loadNotifications() {
  setStatus(notificationsStatus, "loading...");
  try {
    const result = await apiFetch("/admin/notifications");
    const notifications = Array.isArray(result.notifications) ? result.notifications : [];
    renderNotifications(notifications);
    setStatus(notificationsStatus, `${notifications.length} notification(s)`);
  } catch (error) {
    renderNotifications([]);
    setStatus(notificationsStatus, error.message);
  }
}

async function removeNotification(notificationId) {
  if (!notificationId || !window.confirm("Remove this notification?")) return;

  try {
    await apiFetch(`/admin/notifications/${encodeURIComponent(notificationId)}`, {
      method: "DELETE"
    });
    await loadNotifications();
  } catch (error) {
    setStatus(notificationsStatus, error.message);
  }
}

async function addNotification(event) {
  event.preventDefault();
  const title = notificationTitle.value.trim();
  const body = notificationBody.value.trim();
  if (!title || !body) return;

  const submitButton = notificationForm.querySelector("button[type=submit]");
  submitButton.disabled = true;
  setStatus(notificationsStatus, "adding...");

  try {
    await apiFetch("/admin/notifications", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title, body })
    });
    notificationForm.reset();
    await loadNotifications();
  } catch (error) {
    setStatus(notificationsStatus, error.message);
  } finally {
    submitButton.disabled = false;
  }
}

function addDetailField(list, label, value) {
  const term = document.createElement("dt");
  term.textContent = label;
  const description = document.createElement("dd");
  description.textContent = value || "unknown";
  list.append(term, description);
}

function renderUserDetail(result) {
  const user = result.user;
  userDetailContent.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = user.id;
  userDetailContent.append(heading);

  const fields = document.createElement("dl");
  addDetailField(fields, "status", user.banned ? "banned" : "active");
  addDetailField(fields, "IP address", user.ipAddress);
  addDetailField(fields, "region", user.region);
  addDetailField(fields, "banned at", user.bannedAt && formatDate(user.bannedAt));
  userDetailContent.append(fields);

  userDetailContent.append(
    makeButton("rotate private key", () => rotateUserKey(user.id)),
    makeButton(
      user.banned ? "unban user" : "ban user",
      () => updateBanStatus(user.id, !user.banned)
    )
  );

  const uploadsHeading = document.createElement("h3");
  uploadsHeading.textContent = "User uploads";
  userDetailContent.append(uploadsHeading);

  const uploads = Array.isArray(result.uploads) ? result.uploads : [];
  if (uploads.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "this user has no uploads";
    userDetailContent.append(empty);
    return;
  }

  const uploadList = document.createElement("ul");
  for (const upload of uploads) {
    const item = document.createElement("li");
    item.append(
      document.createTextNode(`${upload.originalName || upload.fileId} (${formatBytes(upload.size)}) `),
      makeButton("metadata", () => showMetadata(upload.fileId)),
      document.createTextNode(" "),
      makeButton("delete file", () => deleteFile(upload.fileId))
    );
    uploadList.append(item);
  }
  userDetailContent.append(uploadList);
}

async function loadHistory() {
  setStatus(historyStatus, "loading...");
  try {
    const result = await apiFetch("/admin/history");
    currentHistory = getUploadsFromHistoryResponse(result);
    renderHistory();
    setStatus(historyStatus, `${currentHistory.length} upload(s)`);
  } catch (error) {
    currentHistory = [];
    renderHistory();
    setStatus(historyStatus, error.message);
  }
}

async function loadUsers() {
  setStatus(usersStatus, "loading...");
  try {
    const result = await apiFetch("/admin/users");
    const users = Array.isArray(result.users) ? result.users : [];
    renderUsers(users);
    renderHistory();
    setStatus(usersStatus, `${users.length} user(s)`);
  } catch (error) {
    renderUsers([]);
    setStatus(usersStatus, error.message);
  }
}

async function showUser(userId) {
  userDetail.hidden = false;
  userDetailContent.textContent = "loading...";

  try {
    const result = await apiFetch(`/admin/users/${encodeURIComponent(userId)}`);
    renderUserDetail(result);
    userDetail.scrollIntoView({ block: "start" });
  } catch (error) {
    userDetailContent.textContent = error.message;
  }
}

async function showMetadata(fileId) {
  if (!fileId) return;

  metadataContent.textContent = "loading...";
  if (typeof metadataDialog.showModal === "function") {
    metadataDialog.showModal();
  } else {
    metadataDialog.setAttribute("open", "");
  }

  try {
    const result = await apiFetch(`/admin/files/${encodeURIComponent(fileId)}`);
    metadataContent.textContent = JSON.stringify(result.meta, null, 2);
  } catch (error) {
    metadataContent.textContent = error.message;
  }
}

async function deleteFile(fileId) {
  if (!fileId || !window.confirm(`Delete ${fileId}? This cannot be undone.`)) return;

  try {
    await apiFetch(`/files/delete?fileId=${encodeURIComponent(fileId)}`, {
      method: "DELETE"
    });
    setStatus(historyStatus, "file deleted");
    await Promise.all([loadHistory(), loadUsers()]);
  } catch (error) {
    setStatus(historyStatus, error.message);
  }
}

async function updateBanStatus(userId, banned) {
  if (!userId || !window.confirm(`${banned ? "Ban" : "Unban"} ${userId}?`)) return;

  try {
    await apiFetch(`/admin/${banned ? "ban" : "unban"}?username=${encodeURIComponent(userId)}`, {
      method: "POST"
    });
    setStatus(usersStatus, banned ? "user banned" : "user unbanned");
    await Promise.all([loadUsers(), loadHistory()]);
    if (!userDetail.hidden) await showUser(userId);
  } catch (error) {
    setStatus(usersStatus, error.message);
  }
}

async function rotateUserKey(userId) {
  if (!userId || !window.confirm(`Rotate ${userId}'s private key? The current key will stop working.`)) return;

  try {
    const result = await apiFetch(`/admin/users/${encodeURIComponent(userId)}/rotate-key`, {
      method: "POST"
    });

    if (typeof result.privateKey !== "string" || !result.privateKey) {
      throw new Error("the server did not return the new private key");
    }

    revealedPrivateKey = result.privateKey;
    privateKeyContent.textContent = revealedPrivateKey;
    if (typeof privateKeyDialog.showModal === "function") {
      privateKeyDialog.showModal();
    } else {
      privateKeyDialog.setAttribute("open", "");
    }
    setStatus(usersStatus, "private key rotated");
    await loadUsers();
  } catch (error) {
    setStatus(usersStatus, error.message);
  }
}

async function authenticate() {
  adminKey = window.prompt("Enter the admin key:");
  if (!adminKey) {
    adminContent.hidden = true;
    setStatus(authStatus, "an admin key is required");
    return;
  }

  adminKey = adminKey.trim();
  if (!adminKey) {
    adminContent.hidden = true;
    setStatus(authStatus, "an admin key is required");
    return;
  }

  try {
    await apiFetch("/admin/history");
    adminContent.hidden = false;
    setStatus(authStatus, "authenticated");
    await Promise.all([loadHistory(), loadUsers(), loadNotifications()]);
  } catch (error) {
    adminKey = null;
    adminContent.hidden = true;
    setStatus(authStatus, error.message);
  }
}

document.querySelector("#refresh-history").addEventListener("click", loadHistory);
document.querySelector("#refresh-users").addEventListener("click", loadUsers);
document.querySelector("#refresh-notifications").addEventListener("click", loadNotifications);
notificationForm.addEventListener("submit", addNotification);
document.querySelector("#change-key").addEventListener("click", authenticate);
copyPrivateKeyButton.addEventListener("click", async () => {
  if (!revealedPrivateKey) return;

  try {
    await navigator.clipboard.writeText(revealedPrivateKey);
    setStatus(authStatus, "private key copied");
  } catch {
    setStatus(authStatus, "could not copy the private key");
  }
});
privateKeyDialog.addEventListener("close", () => {
  revealedPrivateKey = "";
  privateKeyContent.textContent = "";
});

authenticate();
