const avatarSource = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%20fill%3D%22none%22%20shape-rendering%3D%22auto%22%3E%3Cmetadata%20xmlns%3Ardf%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2F02%2F22-rdf-syntax-ns%23%22%20xmlns%3Axsi%3D%22http%3A%2F%2Fwww.w3.org%2F2001%2FXMLSchema-instance%22%20xmlns%3Adc%3D%22http%3A%2F%2Fpurl.org%2Fdc%2Felements%2F1.1%2F%22%20xmlns%3Adcterms%3D%22http%3A%2F%2Fpurl.org%2Fdc%2Fterms%2F%22%3E%3Crdf%3ARDF%3E%3Crdf%3ADescription%3E%3Cdc%3Atitle%3EThumbs%3C%2Fdc%3Atitle%3E%3Cdc%3Acreator%3EDiceBear%3C%2Fdc%3Acreator%3E%3Cdc%3Asource%20xsi%3Atype%3D%22dcterms%3AURI%22%3Ehttps%3A%2F%2Fwww.dicebear.com%3C%2Fdc%3Asource%3E%3Cdcterms%3Alicense%20xsi%3Atype%3D%22dcterms%3AURI%22%3Ehttps%3A%2F%2Fcreativecommons.org%2Fpublicdomain%2Fzero%2F1.0%2F%3C%2Fdcterms%3Alicense%3E%3Cdc%3Arights%3E%E2%80%9EThumbs%E2%80%9D%20(https%3A%2F%2Fwww.dicebear.com)%20by%20%E2%80%9EDiceBear%E2%80%9D%2C%20licensed%20under%20%E2%80%9ECC0%201.0%E2%80%9D%20(https%3A%2F%2Fcreativecommons.org%2Fpublicdomain%2Fzero%2F1.0%2F)%3C%2Fdc%3Arights%3E%3C%2Frdf%3ADescription%3E%3C%2Frdf%3ARDF%3E%3C%2Fmetadata%3E%3Cmask%20id%3D%22viewboxMask%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20rx%3D%2250%22%20ry%3D%2250%22%20x%3D%220%22%20y%3D%220%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fmask%3E%3Cg%20mask%3D%22url(%23viewboxMask)%22%3E%3Crect%20fill%3D%22%231c799f%22%20width%3D%22100%22%20height%3D%22100%22%20x%3D%220%22%20y%3D%220%22%2F%3E%3Cg%20transform%3D%22translate(-5%2C%20-3)%20rotate(-18%2050%2070)%22%3E%3Cpath%20d%3D%22M95%2053.33C95%2029.4%2074.85%2010%2050%2010S5%2029.4%205%2053.33V140h90V53.33Z%22%20fill%3D%22%230a5b83%22%2F%3E%3Cg%20transform%3D%22translate(29%2033)%22%3E%3Cg%20transform%3D%22translate(-2%2C%2010)%20rotate(20%2021%2021)%22%3E%3Cg%20transform%3D%22translate(0%203)%22%3E%3Cpath%20d%3D%22M16%208c0%201.66-1.12%203-2.5%203S11%209.66%2011%208s1.12-3%202.5-3S16%206.34%2016%208ZM31%208c0%201.66-1.12%203-2.5%203S26%209.66%2026%208s1.12-3%202.5-3S31%206.34%2031%208Z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(6%2025)%22%3E%3Cpath%20d%3D%22M15%2014C1.9%2014-.72%201.29.15.23%201.03-.83%206.27%202.11%2015%202.11S28.97-.83%2029.85.23C30.72%201.3%2028.1%2014%2015%2014Z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E";

const profilePictures = [
  { id: "default", url: avatarSource },
  { id: "purple-thumb", url: "https://api.dicebear.com/9.x/thumbs/svg?seed=parcel-purple" },
  { id: "keyboard-cat", url: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif" },
  { id: "im-so-in-love-with-you", url: "https://cdn.betterlyrics.org/avatars/im-so-in-love-with-you.webp"},
  {id: "cat-trauma", url: "https://cdn.betterlyrics.org/avatars/traumatic-cat.webp"},
  { id: "oia-uia-cat", url: "https://cdn.betterlyrics.org/avatars/oia-uia-cat.webp"},
  { id: "cat-mugshot", url: "https://cdn.betterlyrics.org/avatars/cat-mugshot.webp"},
  { id: "lockedin", url: "https://parcel.ghostdrop.qzz.io/files/myhcztpqdlq/contents" },
  { id: "fade-away", url: "https://cdn.betterlyrics.org/avatars/fades-away-oooooo.webp"},
  {id: "nayan-cat", url: "https://cdn.betterlyrics.org/avatars/nyan-cat.webp"},
  { id: "judelow", url: "https://parcel.ghostdrop.qzz.io/files/zm8czfzgt7m/contents"},
  { id: "angry-granny", url: "https://parcel.ghostdrop.qzz.io/files/fdjn5umj53d/contents"}
];

const accountButton = document.querySelector("#account-button");
const accountPopover = document.querySelector("#account-popover");
const notificationButton = document.querySelector("#notification-button");
const notificationPopover = document.querySelector("#notification-popover");
const notificationList = document.querySelector("#notification-list");
const notificationEmpty = document.querySelector("#notification-empty");
const notificationCount = document.querySelector("#notification-count");
const closeNotificationsButton = document.querySelector("#close-notifications");
const accountName = document.querySelector("#account-name");
const themeButton = document.querySelector("#theme-button");
const themeIcon = document.querySelector("#theme-icon");
const drawerThemeButton = document.querySelector("#drawer-theme-button");
const drawerThemeIcon = document.querySelector("#drawer-theme-icon");
const logoutButton = document.querySelector("#logout-button");
const changePfpButton = document.querySelector("#change-pfp-button");
const rotateKeyButton = document.querySelector("#rotate-key-button");
const exportDataButton = document.querySelector("#data-export-button");
const deleteDataButton = document.querySelector("#delete-data-button");
const deleteModal = document.getElementById('delete-modal');
const cancelDeleteButton = document.getElementById('cancel-delete-button');
const confirmDeleteButton = document.getElementById('confirm-delete-button');

if (deleteDataButton) {
  deleteDataButton.addEventListener('click', async () => {
    const confirmed = await requestConfirmation(
      "delete account",
      "Are you sure you want to delete your account and all associated data? This action cannot be undone if you leave something important you are doomed",
      "delete"
    );
    if (!confirmed) return;
    try {
      await readJson(await fetch(`/identity/delete?privateKey=${encodeURIComponent(privateKey)}`, { method: "DELETE" }));
      showPopup("acc deleted bi bi :((", 4000, "fa-solid fa-user-slash");
/*       setTimeout(() => {
        localStorage.removeItem("parcelPrivateKey");
        window.location.reload();
        }, 2000);*/
    } catch (error) {
      showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
    }
  });
}
const pfpPicker = document.querySelector("#pfp-picker");
const closePfpPickerButton = document.querySelector("#close-pfp-picker");
const pfpGrid = document.querySelector("#pfp-grid");
const pfpUrlForm = document.querySelector("#pfp-url-form");
const pfpUrlInput = document.querySelector("#pfp-url-input");
const pfpUrlPreview = document.querySelector("#pfp-url-preview");
const pfpUrlStatus = document.querySelector("#pfp-url-status");
const pfpUrlSubmit = document.querySelector("#pfp-url-submit");
const popupRegion = document.querySelector("#popup-region");
const privateKeyValue = document.querySelector("#private-key");
const authSheet = document.querySelector("#auth-sheet");
const loginForm = document.querySelector("#login-form");
const privateKeyInput = document.querySelector("#private-key-input");
const createAccountButton = document.querySelector("#create-account-button");
const authStatus = document.querySelector("#auth-status");
const backupSheet = document.querySelector("#backup-sheet");
const usernameSheet = document.querySelector("#username-sheet");
const usernameForm = document.querySelector("#username-form");
const usernameInput = document.querySelector("#username-input");
const usernameCancel = document.querySelector("#username-cancel");
const usernameStatus = document.querySelector("#username-status");
const backupTitle = document.querySelector("#backup-title");
const backupMessage = document.querySelector("#backup-message");
const backupKey = document.querySelector("#backup-key");
const copyBackupKeyButton = document.querySelector("#copy-backup-key");
const backupCancelButton = document.querySelector("#backup-cancel");
const backupConfirmButton = document.querySelector("#backup-confirm");
const deleteConfirmation = document.querySelector("#delete-confirmation");
const confirmTitle = document.querySelector("#confirm-title");
const confirmMessage = document.querySelector("#confirm-message");
const confirmClose = document.querySelector("#confirm-close");
const confirmCancel = document.querySelector("#confirm-cancel");
const confirmAction = document.querySelector("#confirm-action");
const keyReveal = document.querySelector("#key-reveal");
const copyKeyButton = document.querySelector("#copy-key");
const fileInput = document.querySelector("#file-input");
const folderInput = document.querySelector("#folder-input");
const dropArea = document.querySelector("#drop-area");
const dropOverlay = document.querySelector("#drop-overlay");
const fileList = document.querySelector("#file-list");
const uploadButton = document.querySelector("#upload-submit");
const uploadStatus = document.querySelector("#upload-status");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const storageUsedValue = document.querySelector("#storage-used");
const storageTrack = document.querySelector("#storage-track");
const storageFill = document.querySelector("#storage-fill");
const uploadPanel = document.querySelector("#upload-panel");
const historyPanel = document.querySelector("#history-panel");
const mobileUploadButton = document.querySelector("#mobile-upload-button");
const closeUploadButton = document.querySelector("#close-upload");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const mobileViewport = window.matchMedia("(max-width: 600px)");

const MAX_UPLOAD_SIZE = 500 * 1024 * 1024;
const STORAGE_LIMIT = 2 * 1024 * 1024 * 1024;
let privateKey = "";
let selectedFiles = [];
let selectedFolder = false;
let authenticationResolve = null;
let authenticationPromise = null;
let backupResolve = null;
let confirmationResolve = null;
let bannedBackdrop = null;
let notifications = [];

const notificationReadStorageKey = "parcelReadNotifications";
let readNotificationIds = new Set();
try {
  const savedReadIds = JSON.parse(localStorage.getItem(notificationReadStorageKey) || "[]");
  if (Array.isArray(savedReadIds)) readNotificationIds = new Set(savedReadIds);
} catch {
  readNotificationIds = new Set();
}

const avatar = document.querySelector("#avatar");
let selectedPfpId = localStorage.getItem("parcelProfilePicture");

function setProfilePicture(profilePicture, persist = true) {
  const selected = profilePicture?.url ? profilePicture : profilePictures[0];
  selectedPfpId = selected.id;
  avatar.onerror = null;
  avatar.src = selected.url;
  avatar.alt = `${selected.id} profile picture`;
  if (persist) localStorage.setItem("parcelProfilePicture", selected.id);
}

function decodeCustomPfpUrl(pfpId) {
  if (typeof pfpId !== "string" || !/^https?:\/\//i.test(pfpId)) return null;

  try {
    const url = new URL(pfpId);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function setProfilePictureById(pfpId, persist = true) {
  const customUrl = decodeCustomPfpUrl(pfpId);
  if (customUrl) {
    selectedPfpId = pfpId;
    avatar.src = customUrl;
    avatar.alt = "custom profile picture";
    avatar.onerror = () => {
      avatar.onerror = null;
      avatar.src = avatarSource;
    };
    if (persist) localStorage.setItem("parcelProfilePicture", pfpId);
    return;
  }

  setProfilePicture(
    profilePictures.find(profilePicture => profilePicture.id === pfpId),
    persist
  );
}

setProfilePicture(profilePictures.find(profilePicture => profilePicture.id === selectedPfpId));

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeIcon.classList.toggle("fa-sun", !isDark);
  themeIcon.classList.toggle("fa-moon", isDark);
  drawerThemeIcon.classList.toggle("fa-sun", !isDark);
  drawerThemeIcon.classList.toggle("fa-moon", isDark);
  const label = isDark ? "switch to light mode" : "switch to dark mode";
  themeButton.setAttribute("aria-label", label);
  themeButton.setAttribute("title", label);
  drawerThemeButton.setAttribute("aria-label", label);
  drawerThemeButton.setAttribute("title", label);
  drawerThemeButton.querySelector("span").textContent = isDark ? "switch to light mode" : "switch to dark mode";
}

const savedTheme = localStorage.getItem("parcelTheme");
applyTheme(savedTheme ? savedTheme === "dark" : true);
function toggleTheme() {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("parcelTheme", isDark ? "dark" : "light");
}

themeButton.addEventListener("click", toggleTheme);
drawerThemeButton.addEventListener("click", toggleTheme);

function setAccountName(name) {
  accountName.textContent = name;
}

function setStorageUsage(bytes) {
  const numericBytes = Number(bytes);
  const usedBytes = Number.isFinite(numericBytes) ? Math.max(0, numericBytes) : 0;
  const percentage = Math.min((usedBytes / STORAGE_LIMIT) * 100, 100);
  const formattedUsage = formatBytes(usedBytes);
  const quotaText = `${formattedUsage} / 2 gb`;
  const usageLabel = `${formattedUsage} of 2 gb used`;

  storageUsedValue.textContent = formattedUsage;
  storageUsedValue.dataset.quota = quotaText;
  storageUsedValue.setAttribute("aria-label", usageLabel);
  storageTrack.setAttribute("aria-valuenow", String(Math.min(usedBytes, STORAGE_LIMIT)));
  storageTrack.setAttribute("aria-valuetext", usageLabel);
  storageFill.style.width = `${percentage}%`;
  storageFill.className = "storage-fill";

  if (percentage >= 90) {
    storageFill.classList.add("is-critical");
  } else if (percentage >= 80) {
    storageFill.classList.add("is-high");
  } else if (percentage >= 70) {
    storageFill.classList.add("is-warning");
  }
}

async function refreshStorageUsage() {
  if (!privateKey) {
    setStorageUsage(0);
    return;
  }

  try {
    const result = await readJson(await fetch(`/identity/me?privateKey=${encodeURIComponent(privateKey)}`));
    setStorageUsage(result.storageUsed);
  } catch (error) {
    console.error("failed to refresh storage usage", error);
  }
}

function setPrivateKey(key, blurred = true) {
  privateKey = key;
  privateKeyValue.textContent = key || "loading";
  privateKeyValue.classList.toggle("is-blurred", blurred || !key);
}

function finishAuthentication() {
  authSheet.hidden = true;
  const resolve = authenticationResolve;
  authenticationResolve = null;
  authenticationPromise = null;
  resolve?.();
  if (privateKey && isMobileViewport()) loadHistory();
}

function requestAuthentication() {
  if (authenticationPromise) return authenticationPromise;

  authenticationPromise = new Promise((resolve) => {
    authenticationResolve = resolve;
    authStatus.textContent = "";
    privateKeyInput.value = "";
    authSheet.hidden = false;
    window.requestAnimationFrame(() => privateKeyInput.focus());
  });
  return authenticationPromise;
}

async function ensureAuthentication() {
  if (privateKey) return true;
  await requestAuthentication();
  return Boolean(privateKey);
}

function requestBackupConfirmation(
  key,
  title = "back up your key",
  message = "save this private key now. if you lose it, your files cannot be recovered.",
  action = "i backed it up",
  cancellable = false
) {
  return new Promise((resolve) => {
    backupResolve = resolve;
    backupTitle.textContent = title;
    backupMessage.textContent = message;
    backupConfirmButton.textContent = action;
    backupCancelButton.hidden = !cancellable;
    backupKey.textContent = key;
    backupSheet.hidden = false;
  });
}

async function readJson(response) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || `request failed: ${response.status}`);
  }
  return result;
}

async function createAccount(username) {
  let url = "/identity/new";
  let options = {};
  if (username) {
    url = "/identity/new";
    options = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username })
    };
  }
  const result = await readJson(await fetch(url, options));
  setPrivateKey(result.privateKey);
  localStorage.setItem("parcelPrivateKey", privateKey);
  setAccountName(result.publicName);
  setProfilePictureById(result.pfpId);
  setStorageUsage(result.storageUsed);
  return result;
}

async function loadAccount() {
  const savedKey = localStorage.getItem("parcelPrivateKey");

  if (savedKey) {
    const response = await fetch(`/identity/me?privateKey=${encodeURIComponent(savedKey)}`);
    if (response.ok) {
      const result = await response.json();
      setPrivateKey(savedKey);
      setAccountName(result.publicName);
      setProfilePictureById(result.pfpId);
      setStorageUsage(result.storageUsed);
      if (result.banned === true) showBannedPopup();
      return;
    }
    localStorage.removeItem("parcelPrivateKey");
  }

  setPrivateKey("");
  setAccountName("login");
  setProfilePictureById("default");
  setStorageUsage(0);
}

function openAccount() {
  closeNotifications();
  accountPopover.hidden = false;
  accountButton.setAttribute("aria-expanded", "true");
  updateDrawerBackdrop();
  refreshStorageUsage();
}

function closeAccount() {
  accountPopover.hidden = true;
  accountButton.setAttribute("aria-expanded", "false");
  updateDrawerBackdrop();
}

function isMobileViewport() {
  return mobileViewport.matches;
}

function updateDrawerBackdrop() {
  const drawerOpen = isMobileViewport() && (!accountPopover.hidden || !notificationPopover.hidden);
  drawerBackdrop.hidden = !drawerOpen;
  document.body.classList.toggle("drawer-open", drawerOpen);
}

function openUploadDrawer() {
  if (!isMobileViewport()) {
    document.querySelector('.tab[data-tab="upload"]')?.click();
    return;
  }

  closeAccount();
  closeNotifications();
  uploadPanel.hidden = false;
  uploadPanel.classList.add("mobile-drawer-open");
}

function closeUploadDrawer() {
  uploadPanel.classList.remove("mobile-drawer-open");
  if (isMobileViewport()) uploadPanel.hidden = true;
}

function syncResponsiveLayout() {
  if (isMobileViewport()) {
    historyPanel.hidden = false;
    if (!uploadPanel.classList.contains("mobile-drawer-open")) uploadPanel.hidden = true;
    updateDrawerBackdrop();
    return;
  }

  closeUploadDrawer();
  uploadPanel.hidden = document.querySelector('.tab[data-tab="upload"]')?.classList.contains("is-active") !== true;
  historyPanel.hidden = document.querySelector('.tab[data-tab="history"]')?.classList.contains("is-active") !== true;
  updateDrawerBackdrop();
}

function enableDrawerSwipe(handle, closeDrawer) {
  const drawer = handle.parentElement;
  let pointerId = null;
  let startY = 0;

  handle.addEventListener("pointerdown", (event) => {
    if (!isMobileViewport()) return;

    pointerId = event.pointerId;
    startY = event.clientY;
    drawer.classList.add("drawer-swipe-target");
    drawer.style.transition = "none";
    handle.setPointerCapture?.(pointerId);
    event.preventDefault();
  });

  handle.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointerId) return;

    const offset = Math.max(0, event.clientY - startY);
    drawer.style.transform = `translateY(${offset}px)`;
    if (offset > 0) event.preventDefault();
  });

  const finishSwipe = (event) => {
    if (event.pointerId !== pointerId) return;

    const offset = Math.max(0, event.clientY - startY);
    pointerId = null;
    handle.releasePointerCapture?.(event.pointerId);

    if (offset > Math.min(120, drawer.offsetHeight * 0.2)) {
      drawer.style.transition = "transform 160ms ease";
      drawer.style.transform = `translateY(${drawer.offsetHeight}px)`;
      window.setTimeout(() => {
        closeDrawer();
        drawer.style.transition = "";
        drawer.style.transform = "";
        drawer.classList.remove("drawer-swipe-target");
      }, 160);
      return;
    }

    drawer.style.transition = "transform 180ms ease";
    drawer.style.transform = "translateY(0)";
    window.setTimeout(() => {
      drawer.style.transition = "";
      drawer.style.transform = "";
      drawer.classList.remove("drawer-swipe-target");
    }, 180);
  };

  handle.addEventListener("pointerup", finishSwipe);
  handle.addEventListener("pointercancel", finishSwipe);
}

function saveReadNotificationIds() {
  localStorage.setItem(notificationReadStorageKey, JSON.stringify([...readNotificationIds]));
}

function updateNotificationCount() {
  const unreadCount = notifications.filter(notification => !readNotificationIds.has(notification.id)).length;
  notificationCount.textContent = String(unreadCount);
  notificationCount.hidden = unreadCount === 0;
  notificationCount.setAttribute("aria-label", `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`);
  notificationButton.setAttribute(
    "aria-label",
    unreadCount > 0 ? `open notifications, ${unreadCount} unread` : "open notifications"
  );
}

function formatNotificationAge(value) {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return "unknown time";

  const elapsed = Math.max(0, Date.now() - timestamp);
  const hours = Math.floor(elapsed / (60 * 60 * 1000));
  if (hours < 1) return "less than an hour ago";
  return `${hours} hour${hours === 1 ? "" : "s"} ago`;
}

function renderNotifications() {
  notificationList.replaceChildren();
  notificationEmpty.hidden = notifications.length > 0;

  for (const notification of notifications) {
    const item = document.createElement("article");
    const unread = !readNotificationIds.has(notification.id);
    item.className = `notification-item${unread ? " is-unread" : ""}`;

    const content = document.createElement("div");
    content.className = "notification-item-content";

    const header = document.createElement("div");
    header.className = "notification-item-header";

    const titleRow = document.createElement("div");
    titleRow.className = "notification-title-row";

    const title = document.createElement("h3");
    title.textContent = notification.title;

    const timestamp = document.createElement("time");
    timestamp.dateTime = notification.timestamp;
    timestamp.textContent = formatNotificationAge(notification.timestamp);
    titleRow.append(title, timestamp);
    header.append(titleRow);

    const body = document.createElement("p");
    body.textContent = notification.body;
    content.append(header, body);

    if (unread) {
      const acknowledge = document.createElement("button");
      acknowledge.type = "button";
      acknowledge.className = "notification-acknowledge";
      acknowledge.setAttribute("aria-label", "acknowledge notification");
      acknowledge.setAttribute("title", "acknowledge notification");
      acknowledge.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
      acknowledge.addEventListener("click", () => {
        readNotificationIds.add(notification.id);
        saveReadNotificationIds();
        renderNotifications();
      });
      item.append(content, acknowledge);
    } else {
      item.append(content);
    }
    notificationList.append(item);
  }

  updateNotificationCount();
}

async function loadNotifications() {
  try {
    const result = await readJson(await fetch("/notifications"));
    notifications = Array.isArray(result.notifications) ? result.notifications : [];
    notificationEmpty.textContent = "no notifications yet.";
    const notificationIds = new Set(notifications.map(notification => notification.id));
    let changed = false;
    for (const readId of readNotificationIds) {
      if (!notificationIds.has(readId)) {
        readNotificationIds.delete(readId);
        changed = true;
      }
    }
    if (changed) saveReadNotificationIds();
    renderNotifications();
  } catch (error) {
    notifications = [];
    notificationEmpty.textContent = error.message;
    renderNotifications();
  }
}

function openNotifications() {
  closeAccount();
  notificationPopover.hidden = false;
  notificationButton.setAttribute("aria-expanded", "true");
  updateDrawerBackdrop();
}

function closeNotifications() {
  notificationPopover.hidden = true;
  notificationButton.setAttribute("aria-expanded", "false");
  updateDrawerBackdrop();
}

function renderPfpPicker() {
  pfpGrid.replaceChildren();

  for (const profilePicture of profilePictures) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "pfp-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-label", `use ${profilePicture.id} profile picture`);
    option.setAttribute("aria-selected", String(profilePicture.id === selectedPfpId));
    if (profilePicture.id === selectedPfpId) option.classList.add("is-selected");

    const image = document.createElement("img");
    image.src = profilePicture.url;
    image.alt = `${profilePicture.id} profile picture`;
    image.loading = "lazy";
    option.append(image);
    option.addEventListener("click", async () => {
      option.disabled = true;

      try {
        const result = await readJson(await fetch(
          `/identity/pfp?privateKey=${encodeURIComponent(privateKey)}&pfpId=${encodeURIComponent(profilePicture.id)}`,
          { method: "POST" }
        ));

        setProfilePictureById(result.pfpId);
        closePfpPicker();
        showPopup("profile picture updated", 1800, "fa-solid fa-image");
      } catch (error) {
        showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
      } finally {
        option.disabled = false;
      }
    });
    pfpGrid.append(option);
  }
}

function openPfpPicker() {
  closeAccount();
  renderPfpPicker();
  pfpUrlInput.value = "";
  pfpUrlPreview.hidden = true;
  pfpUrlStatus.textContent = "";
  pfpPicker.hidden = false;
}

function validatePfpUrl(value) {
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

pfpUrlInput.addEventListener("input", () => {
  const url = validatePfpUrl(pfpUrlInput.value);
  pfpUrlPreview.hidden = !url;
  pfpUrlStatus.textContent = pfpUrlInput.value.trim() && !url
    ? "enter a valid http(s) image URL"
    : "";

  if (url) {
    pfpUrlPreview.src = url;
    pfpUrlPreview.onerror = () => {
      pfpUrlPreview.hidden = true;
      pfpUrlStatus.textContent = "could not load that image";
    };
  }
});

pfpUrlForm.addEventListener("submit", async event => {
  event.preventDefault();
  const url = validatePfpUrl(pfpUrlInput.value);
  if (!url) {
    pfpUrlStatus.textContent = "enter a valid http(s) image URL";
    return;
  }

  const encodedPfpId = url;
  pfpUrlSubmit.disabled = true;
  pfpUrlStatus.textContent = "saving profile picture...";

  try {
    const result = await readJson(await fetch(
      `/identity/pfp?privateKey=${encodeURIComponent(privateKey)}&pfpId=${encodeURIComponent(encodedPfpId)}`,
      { method: "POST" }
    ));

    setProfilePictureById(result.pfpId);
    closePfpPicker();
    showPopup("profile picture updated", 1800, "fa-solid fa-image");
  } catch (error) {
    pfpUrlStatus.textContent = error.message;
  } finally {
    pfpUrlSubmit.disabled = false;
  }
});

function closePfpPicker() {
  pfpPicker.hidden = true;
}

function showPopup(message, duration = 3000, iconClasses = "fa-solid fa-circle-info") {
  const popup = document.createElement("div");
  popup.className = "popup";

  const icon = document.createElement("i");
  icon.className = iconClasses;
  icon.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  text.textContent = message;

  const close = document.createElement("button");
  close.className = "popup-close";
  close.type = "button";
  close.setAttribute("aria-label", "close notification");
  close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';

  let timeoutId;
  const dismiss = () => {
    window.clearTimeout(timeoutId);
    popup.classList.add("is-closing");
    popup.addEventListener("animationend", () => popup.remove(), { once: true });
  };

  close.addEventListener("click", dismiss);
  popup.append(icon, text, close);
  popupRegion.append(popup);
  window.requestAnimationFrame(() => popup.classList.add("is-visible"));
  timeoutId = window.setTimeout(dismiss, duration);
  return dismiss;
}

function clearBannedPopup() {
  bannedBackdrop?.remove();
  bannedBackdrop = null;
  popupRegion.classList.remove("banned-active");
}

function showBannedPopup() {
  clearBannedPopup();
  const backdrop = document.createElement("div");
  backdrop.className = "banned-backdrop";
  bannedBackdrop = backdrop;
  document.body.append(backdrop);
  popupRegion.classList.add("banned-active");

  const popup = document.createElement("section");
  popup.className = "banned-popup";
  popup.setAttribute("role", "alertdialog");
  popup.setAttribute("aria-modal", "true");

  const icon = document.createElement("i");
  icon.className = "banned-icon fa-solid fa-triangle-exclamation";
  icon.setAttribute("aria-hidden", "true");

  const message = document.createElement("p");
  message.textContent = "you have been banned";

  const contact = document.createElement("p");
  contact.textContent = "if you think this is a mistake, ";
  const email = document.createElement("a");
  email.href = "mailto:sillycat@mizucode.qzz.io";
  email.textContent = "email me at sillycat@mizucode.qzz.io";
  contact.append(email);

  popup.append(icon, message, contact);
  popupRegion.replaceChildren(popup);
}

function showFilePopup(fileId, fileName, duration = 10000) {
  const fileUrl = new URL(`/files/${encodeURIComponent(fileId)}/contents`, window.location.origin).href;
  const popup = document.createElement("section");
  popup.className = "file-popup";

  const header = document.createElement("div");
  header.className = "file-popup-header";
  const title = document.createElement("span");
  title.textContent = fileName;
  const close = document.createElement("button");
  close.className = "popup-close";
  close.type = "button";
  close.setAttribute("aria-label", "close file popup");
  close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
  header.append(title, close);

  const qr = document.createElement("img");
  qr.className = "qr-code";
  qr.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=0&data=${encodeURIComponent(fileUrl)}`;
  qr.alt = `qr code for ${fileName}`;

  const urlRow = document.createElement("div");
  urlRow.className = "file-url-row";
  const url = document.createElement("span");
  url.className = "file-url";
  url.textContent = fileUrl;
  const copy = document.createElement("button");
  copy.className = "file-url-copy";
  copy.type = "button";
  copy.setAttribute("aria-label", "copy file url");
  copy.setAttribute("title", "copy file url");
  copy.innerHTML = '<i class="fa-solid fa-copy" aria-hidden="true"></i>';
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(fileUrl);
      copy.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
      copy.setAttribute("aria-label", "copied");
      copy.setAttribute("title", "copied");
      window.setTimeout(() => {
        copy.innerHTML = '<i class="fa-solid fa-copy" aria-hidden="true"></i>';
        copy.setAttribute("aria-label", "copy file url");
        copy.setAttribute("title", "copy file url");
      }, 1400);
    } catch (error) {
      showPopup("could not copy url", 3000, "fa-solid fa-triangle-exclamation");
    }
  });

  const share = document.createElement("button");
  share.className = "file-url-copy";
  share.type = "button";
  share.setAttribute("aria-label", "share file url");
  share.setAttribute("title", "share file url");
  share.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i>';
  share.addEventListener("click", async () => {
    if (typeof navigator.share !== "function") {
      showPopup("sharing is not supported in this browser", 3000, "fa-solid fa-triangle-exclamation");
      return;
    }

    try {
      await navigator.share({
        title: fileName,
        url: fileUrl
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        showPopup("could not share file url", 3000, "fa-solid fa-triangle-exclamation");
      }
    }
  });

  urlRow.append(url, copy, share);

  let timeoutId;
  const dismiss = () => {
    window.clearTimeout(timeoutId);
    popup.classList.add("is-closing");
    popup.addEventListener("animationend", () => popup.remove(), { once: true });
  };

  close.addEventListener("click", dismiss);
  popup.append(header, qr, urlRow);
  popupRegion.replaceChildren(popup);
  window.requestAnimationFrame(() => popup.classList.add("is-visible"));
  timeoutId = window.setTimeout(dismiss, duration);
  return dismiss;
}

document.querySelectorAll("[data-drawer-handle]").forEach((handle) => {
  const drawer = handle.parentElement;
  const closeDrawer = drawer === accountPopover
    ? closeAccount
    : drawer === notificationPopover
      ? closeNotifications
      : closeUploadDrawer;
  enableDrawerSwipe(handle, closeDrawer);
});

notificationButton.addEventListener("click", () => {
  if (notificationPopover.hidden) {
    openNotifications();
  } else {
    closeNotifications();
  }
});

closeNotificationsButton.addEventListener("click", closeNotifications);
mobileUploadButton.addEventListener("click", openUploadDrawer);
closeUploadButton.addEventListener("click", closeUploadDrawer);
uploadPanel.addEventListener("click", (event) => {
  if (event.target === uploadPanel) closeUploadDrawer();
});
drawerBackdrop.addEventListener("click", () => {
  closeAccount();
  closeNotifications();
});
mobileViewport.addEventListener("change", syncResponsiveLayout);

accountButton.addEventListener("click", () => {
  if (!privateKey) {
    requestAuthentication();
    return;
  }

  if (accountPopover.hidden) {
    openAccount();
  } else {
    closeAccount();
  }
});

document.querySelector("#close-account").addEventListener("click", closeAccount);
changePfpButton.addEventListener("click", () => {
  if (!privateKey) {
    closeAccount();
    requestAuthentication();
    return;
  }
  openPfpPicker();
});
avatar.addEventListener("click", (event) => {
  event.stopPropagation();
  if (!privateKey) {
    requestAuthentication();
    return;
  }
  openPfpPicker();
});
closePfpPickerButton.addEventListener("click", closePfpPicker);

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  closeAccount();
  closeNotifications();
  closeUploadDrawer();
  closePfpPicker();
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const key = privateKeyInput.value.trim();
  if (!key) return;

  authStatus.textContent = "checking key";
  try {
    const result = await readJson(await fetch(`/identity/me?privateKey=${encodeURIComponent(key)}`));
    setPrivateKey(key);
    localStorage.setItem("parcelPrivateKey", privateKey);
    setAccountName(result.publicName);
    setProfilePictureById(result.pfpId);
    setStorageUsage(result.storageUsed);
    if (result.banned === true) showBannedPopup();
    finishAuthentication();
  } catch (error) {
    authStatus.textContent = error.message;
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  }
});

createAccountButton.addEventListener("click", () => {
  // Show username popup instead of creating account directly
  authSheet.hidden = true;
  usernameInput.value = "";
  usernameStatus.textContent = "";
  usernameSheet.hidden = false;
  window.requestAnimationFrame(() => usernameInput.focus());
});

usernameCancel.addEventListener("click", () => {
  usernameSheet.hidden = true;
  authSheet.hidden = false;
});

usernameForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  usernameStatus.textContent = "creating account...";
  usernameForm.querySelector("button[type='submit']").disabled = true;
  const username = usernameInput.value.trim();
  try {
    const result = await createAccount(username);
    usernameSheet.hidden = true;
    await requestBackupConfirmation(result.privateKey);
    finishAuthentication();
  } catch (error) {
    usernameStatus.textContent = error.message;
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  } finally {
    usernameForm.querySelector("button[type='submit']").disabled = false;
  }
});

exportDataButton.addEventListener("click", async () => {
  if (!privateKey) {
    closeAccount();
    await requestAuthentication();
    return;
  }
  exportDataButton.disabled = true;
  closeAccount();
  try {
    window.location.href = `/identity/export?privateKey=${encodeURIComponent(privateKey)}`
  } catch (error) {
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  } finally {
    exportDataButton.disabled = false;
  }
})

rotateKeyButton.addEventListener("click", async () => {
  if (!privateKey) {
    closeAccount();
    await requestAuthentication();
    return;
  }

  rotateKeyButton.disabled = true;
  closeAccount();

  try {
    const result = await readJson(await fetch(
      `/identity/rotate?privateKey=${encodeURIComponent(privateKey)}`,
      { method: "POST" }
    ));

    setPrivateKey(result.privateKey);
    localStorage.setItem("parcelPrivateKey", privateKey);
    setAccountName(result.id);
    await requestBackupConfirmation(
      result.privateKey,
      "save your new private key",
      "your old private key no longer works. back up and save this new key now.",
      "i backed it up"
    );
  } catch (error) {
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  } finally {
    rotateKeyButton.disabled = false;
  }
});

copyBackupKeyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(backupKey.textContent);
    copyBackupKeyButton.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
    showPopup("copied", 1400, "fa-solid fa-copy");
    window.setTimeout(() => {
      copyBackupKeyButton.innerHTML = '<i class="fa-solid fa-copy" aria-hidden="true"></i>';
    }, 1400);
  } catch (error) {
    showPopup("could not copy key", 3000, "fa-solid fa-triangle-exclamation");
  }
});

function finishBackupConfirmation(confirmed) {
  backupSheet.hidden = true;
  const resolve = backupResolve;
  backupResolve = null;
  resolve?.(confirmed);
}

function requestConfirmation(title, message, action = "delete") {
  return new Promise((resolve) => {
    confirmationResolve = resolve;
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmAction.textContent = action;
    deleteConfirmation.hidden = false;
  });
}

function finishConfirmation(confirmed) {
  deleteConfirmation.hidden = true;
  const resolve = confirmationResolve;
  confirmationResolve = null;
  resolve?.(confirmed);
}

backupConfirmButton.addEventListener("click", () => finishBackupConfirmation(true));
backupCancelButton.addEventListener("click", () => finishBackupConfirmation(false));
confirmClose.addEventListener("click", () => finishConfirmation(false));
confirmCancel.addEventListener("click", () => finishConfirmation(false));
confirmAction.addEventListener("click", () => finishConfirmation(true));

function clearCookies() {
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });
}

logoutButton.addEventListener("click", async () => {
  closeAccount();
  const backedUp = await requestBackupConfirmation(
    privateKey,
    "before you log out",
    "back up your private key before logging out. if you lose it, your files cannot be recovered.",
    "i backed it up, log out",
    true
  );
  if (!backedUp) return;

  clearCookies();
  localStorage.removeItem("parcelPrivateKey");
  sessionStorage.removeItem("parcelPrivateKey");
  setPrivateKey("");
  setAccountName("login");
  setProfilePictureById("default");
  setStorageUsage(0);
});

keyReveal.addEventListener("click", () => {
  privateKeyValue.classList.remove("is-blurred");
});

copyKeyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(privateKey);
    showPopup("copied", 1400, "fa-solid fa-copy");
  } catch (error) {
    showPopup("could not copy key", 3000, "fa-solid fa-triangle-exclamation");
  }
  copyKeyButton.setAttribute("aria-label", "copied");
  copyKeyButton.setAttribute("title", "copied");
  window.setTimeout(() => {
    copyKeyButton.setAttribute("aria-label", "copy private key");
    copyKeyButton.setAttribute("title", "copy private key");
  }, 1400);
});

function formatBytes(bytes) {
  const value = Number(bytes);
  const megabyte = 1024 * 1024;
  const gigabyte = 1024 * megabyte;

  if (!Number.isFinite(value) || value <= 0) return "0 b";
  if (value < 1024) return `${Math.round(value)} b`;
  if (value < megabyte) return `${Math.round(value / 1024)} kb`;
  if (value < gigabyte) return `${(value / megabyte).toFixed(1)} mb`;
  return `${(value / gigabyte).toFixed(1)} gb`;
}

function getFileCategory(mimeType = "", fileName = "") {
  const mime = mimeType.toLowerCase();
  const extension = fileName.toLowerCase().split(".").pop();

  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  if (mime === "application/pdf" || extension === "pdf") return "pdf";
  if (mime.includes("zip") || mime.includes("compressed") || ["zip", "rar", "7z", "tar", "gz"].includes(extension)) return "archive";
  if (mime.includes("spreadsheet") || ["csv", "xls", "xlsx"].includes(extension)) return "spreadsheet";
  if (mime.includes("presentation") || ["ppt", "pptx"].includes(extension)) return "presentation";
  if (mime.includes("javascript") || mime.includes("json") || mime.includes("html") || mime.includes("css") || ["js", "ts", "jsx", "tsx", "json", "html", "css"].includes(extension)) return "code";
  if (mime.includes("text") || mime.includes("document") || ["txt", "doc", "docx", "md"].includes(extension)) return "document";
  return "file";
}

const fileIconClasses = {
  image: "fa-file-image",
  video: "fa-file-video",
  audio: "fa-file-audio",
  pdf: "fa-file-pdf",
  archive: "fa-file-zipper",
  spreadsheet: "fa-file-excel",
  presentation: "fa-file-powerpoint",
  code: "fa-file-code",
  document: "fa-file-lines",
  file: "fa-file"
};

function createFileIcon(mimeType, fileName) {
  const category = getFileCategory(mimeType, fileName);
  const icon = document.createElement("i");
  icon.className = `file-icon fa-solid ${fileIconClasses[category]}`;
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

function createFileAction(label, iconClass, onClick) {
  const button = document.createElement("button");
  button.className = "file-action";
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
  button.innerHTML = `<i class="fa-solid ${iconClass}" aria-hidden="true"></i>`;
  button.addEventListener("click", onClick);
  return button;
}

function renameSelectedFile(index) {
  const file = selectedFiles[index];
  if (!file) return;

  const nextName = window.prompt("rename file", file.name);
  if (nextName === null) return;

  const trimmedName = nextName.trim();
  if (!trimmedName || trimmedName === "." || trimmedName === ".." || /[\\\\/]/.test(trimmedName)) {
    showPopup("enter a valid file name", 3000, "fa-solid fa-triangle-exclamation");
    return;
  }

  try {
    selectedFiles[index] = new File([file], trimmedName, {
      type: file.type,
      lastModified: file.lastModified
    });
    renderSelectedFiles();
  } catch (error) {
    showPopup("could not rename file", 3000, "fa-solid fa-triangle-exclamation");
  }
}

function removeSelectedFile(index) {
  if (!selectedFiles[index]) return;

  selectedFiles.splice(index, 1);
  if (selectedFiles.length === 0) selectedFolder = false;
  fileInput.value = "";
  folderInput.value = "";
  renderSelectedFiles();
  uploadStatus.textContent = selectedFiles.length
    ? `${selectedFiles.length} file(s) ready${selectedFolder ? " · folder contents will upload separately" : ""}`
    : "";
}

function renderSelectedFiles() {
  fileList.replaceChildren();
  selectedFiles.forEach((file, index) => {
    const item = document.createElement("div");
    item.className = "file-item";
    const name = document.createElement("div");
    name.className = "file-name";
    name.append(createFileIcon(file.type, file.name));
    const label = document.createElement("span");
    label.textContent = file.name;
    name.append(label);
    const size = document.createElement("span");
    size.textContent = formatBytes(file.size);
    const actions = document.createElement("div");
    actions.className = "file-actions";
    actions.append(
      createFileAction("rename file", "fa-pen", () => renameSelectedFile(index)),
      createFileAction("remove file", "fa-trash", () => removeSelectedFile(index))
    );
    item.append(name, size, actions);
    fileList.append(item);
  });
  uploadButton.disabled = selectedFiles.length === 0;
}

function readDroppedDirectory(directory) {
  const reader = directory.createReader();
  const entries = [];

  return new Promise((resolve, reject) => {
    const readBatch = () => {
      reader.readEntries((batch) => {
        if (batch.length === 0) {
          resolve(entries);
          return;
        }

        entries.push(...batch);
        readBatch();
      }, reject);
    };

    readBatch();
  });
}

function readDroppedFile(fileEntry) {
  return new Promise((resolve, reject) => {
    fileEntry.file(resolve, reject);
  });
}

async function getDroppedFiles(dataTransfer) {
  const items = Array.from(dataTransfer.items || []);
  const entries = items
    .map(item => item.webkitGetAsEntry?.())
    .filter(Boolean);

  if (entries.length === 0) {
    const files = Array.from(dataTransfer.files || []);
    return {
      files,
      hasFolder: files.some(file => Boolean(file.webkitRelativePath))
    };
  }

  const files = [];
  let hasFolder = false;

  async function visit(entry) {
    if (entry.isFile) {
      files.push(await readDroppedFile(entry));
      return;
    }

    if (!entry.isDirectory) return;

    hasFolder = true;
    const children = await readDroppedDirectory(entry);
    for (const child of children) {
      await visit(child);
    }
  }

  for (const entry of entries) {
    await visit(entry);
  }

  return { files, hasFolder };
}

function handleFiles(files, folderSelected = false) {
  const incomingFiles = Array.from(files);
  const oversizedFiles = incomingFiles.filter((file) => file.size > MAX_UPLOAD_SIZE);
  selectedFolder = folderSelected || incomingFiles.some((file) => Boolean(file.webkitRelativePath));
  selectedFiles = incomingFiles.filter((file) => file.size <= MAX_UPLOAD_SIZE);
  renderSelectedFiles();
  uploadStatus.textContent = selectedFiles.length
    ? `${selectedFiles.length} file(s) ready${selectedFolder ? " · folder contents will upload separately" : ""}`
    : "";

  if (oversizedFiles.length) {
    const message = oversizedFiles.length === 1
      ? `${oversizedFiles[0].name} is too large (100 mb max)`
      : `${oversizedFiles.length} files are too large (100 mb max)`;
    showPopup(message, 4500, "fa-solid fa-triangle-exclamation");
  }
}

document.querySelector("#upload-btn").addEventListener("click", () => fileInput.click());
document.querySelector("#folder-btn").addEventListener("click", () => folderInput.click());
fileInput.addEventListener("change", () => {
  handleFiles(fileInput.files);
  fileInput.value = "";
});
folderInput.addEventListener("change", () => {
  handleFiles(folderInput.files);
  folderInput.value = "";
});

document.addEventListener("paste", (event) => {
  const items = Array.from(event.clipboardData?.items || []);
  const pastedFiles = items
    .filter(item => item.kind === "file")
    .map(item => item.getAsFile())
    .filter(Boolean);
  const files = pastedFiles.length
    ? pastedFiles
    : Array.from(event.clipboardData?.files || []);

  if (!files.length) return;

  event.preventDefault();
  handleFiles(files);
});

let dragDepth = 0;

function isFileDrag(event) {
  return Array.from(event.dataTransfer?.types || []).includes("Files");
}

function hideDropOverlay() {
  dragDepth = 0;
  dropOverlay.hidden = true;
  dropOverlay.setAttribute("aria-hidden", "true");
  dropArea.classList.remove("dragover");
}

document.addEventListener("dragenter", (event) => {
  if (!isFileDrag(event)) return;

  event.preventDefault();
  dragDepth += 1;
  dropOverlay.hidden = false;
  dropOverlay.setAttribute("aria-hidden", "false");
  dropArea.classList.add("dragover");
});

document.addEventListener("dragover", (event) => {
  if (!isFileDrag(event)) return;

  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
});

document.addEventListener("dragleave", (event) => {
  if (!isFileDrag(event)) return;

  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) hideDropOverlay();
});

document.addEventListener("drop", async (event) => {
  if (!isFileDrag(event)) return;

  event.preventDefault();
  hideDropOverlay();

  try {
    const dropped = await getDroppedFiles(event.dataTransfer);
    handleFiles(dropped.files, dropped.hasFolder);
  } catch (error) {
    console.error(error);
    showPopup("could not read the dropped folder", 4200, "fa-solid fa-triangle-exclamation");
  }
});

window.addEventListener("blur", hideDropOverlay);

async function zipFiles(files) {
  if (!window.JSZip) throw new Error("zip support is unavailable");

  const zip = new window.JSZip();
  const names = new Set();

  files.forEach((file) => {
    const baseName = file.webkitRelativePath || file.name;
    let name = baseName;
    let number = 2;
    while (names.has(name)) {
      const extensionIndex = baseName.lastIndexOf(".");
      const extension = extensionIndex > 0 ? baseName.slice(extensionIndex) : "";
      const stem = extensionIndex > 0 ? baseName.slice(0, extensionIndex) : baseName;
      name = `${stem} (${number})${extension}`;
      number += 1;
    }
    names.add(name);
    zip.file(name, file);
  });

  const blob = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 6 }
  });

  if (blob.size > MAX_UPLOAD_SIZE) {
    throw new Error("the zipped upload is too large (100 mb max)");
  }

  const folderPath = files.find(file => file.webkitRelativePath)?.webkitRelativePath;
  const folderName = folderPath?.split("/")[0];
  const zipName = folderName
    ? `${folderName}.zip`
    : `${files.map(file => file.name).join(",")}.zip`;

  return new File([blob], zipName, { type: "application/zip" });
}

async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file, file.name);
  const url = `/files/upload?privateKey=${encodeURIComponent(privateKey)}`;
  return readJson(await fetch(url, { method: "POST", body: formData }));
}

uploadButton.addEventListener("click", async () => {
  if (!selectedFiles.length) return;
  if (!await ensureAuthentication()) return;

  uploadButton.disabled = true;
  let uploaded = 0;
  let failed = 0;
  let preparationError = null;
  const uploadErrors = [];
  const uploadedFiles = [];
  let filesToUpload = selectedFiles;

  if (!selectedFolder && selectedFiles.length > 1) {
    uploadStatus.textContent = `zipping ${selectedFiles.length} files`;
    try {
      filesToUpload = [await zipFiles(selectedFiles)];
    } catch (error) {
      failed = 1;
      preparationError = error;
      uploadErrors.push(error.message);
      filesToUpload = [];
      console.error(error);
    }
  }

  for (const file of filesToUpload) {
    uploadStatus.textContent = `uploading ${file.name}`;
    try {
      const result = await uploadFile(file);
      uploadedFiles.push({ result, file });
      uploaded += 1;
    } catch (error) {
      failed += 1;
      uploadErrors.push(error.message);
      console.error(error);
    }
  }

  selectedFiles = [];
  selectedFolder = false;
  fileInput.value = "";
  folderInput.value = "";
  renderSelectedFiles();
  uploadStatus.textContent = failed ? `${uploaded} uploaded, ${failed} failed` : `${uploaded} uploaded`;
  if (uploadedFiles.length) {
    const latest = uploadedFiles[uploadedFiles.length - 1];
    showFilePopup(latest.result.fileId, latest.result.fileName || latest.file.name);
  }
  if (failed) {
    const errorMessage = uploadErrors.filter(Boolean).join(" · ") || preparationError?.message || uploadStatus.textContent;
    showPopup(errorMessage, 4200, "fa-solid fa-triangle-exclamation");
  }
  await refreshStorageUsage();
  await loadHistory();
  closeUploadDrawer();
});

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function renderHistory(uploads) {
  historyList.replaceChildren();
  historyEmpty.hidden = uploads.length > 0;

  uploads.forEach((upload) => {
    const item = document.createElement("article");
    item.className = "history-item";

    const details = document.createElement("div");
    const title = document.createElement("div");
    title.className = "history-title";
    const name = document.createElement("p");
    name.className = "history-name";
    name.textContent = upload.originalName || upload.fileId;
    title.append(createFileIcon(upload.mimeType, upload.originalName), name);
    const meta = document.createElement("p");
    meta.className = "history-meta";
    meta.textContent = `${formatBytes(upload.size || 0)}${upload.uploadedAt ? ` · ${formatDate(upload.uploadedAt)}` : ""}`;
    details.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "history-actions";
    const fileUrl = new URL(`/files/${encodeURIComponent(upload.fileId)}/contents`, window.location.origin).href;
    const view = document.createElement("a");
    view.href = fileUrl;
    view.className = "history-view";
    view.target = "_blank";
    view.rel = "noopener noreferrer";
    view.setAttribute("aria-label", "view file");
    view.setAttribute("title", "view file");
    view.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>';

    const download = document.createElement("a");
    download.href = fileUrl;
    download.className = "history-download";
    download.setAttribute("download", upload.originalName || "file");
    download.setAttribute("aria-label", "download file");
    download.setAttribute("title", "download file");
    download.innerHTML = '<i class="fa-solid fa-download" aria-hidden="true"></i>';
    const copy = document.createElement("button");
    copy.className = "history-copy";
    copy.type = "button";
    copy.setAttribute("aria-label", "copy file url");
    copy.setAttribute("title", "copy file url");
    copy.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>';
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(fileUrl);
        copy.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        copy.setAttribute("aria-label", "copied");
        copy.setAttribute("title", "copied");
        showPopup("copied", 1400, "fa-solid fa-copy");
        window.setTimeout(() => {
          copy.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>';
          copy.setAttribute("aria-label", "copy file url");
          copy.setAttribute("title", "copy file url");
        }, 1400);
      } catch (error) {
        showPopup("could not copy url", 3000, "fa-solid fa-triangle-exclamation");
      }
    });
    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.setAttribute("aria-label", "delete file");
    remove.setAttribute("title", "delete file");
    remove.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
    remove.addEventListener("click", () => deleteUpload(upload.fileId, upload.originalName || upload.fileId));
    actions.append(view, download, copy, remove);

    item.append(details, actions);
    historyList.append(item);
  });
}

async function loadHistory() {
  if (!await ensureAuthentication()) return;

  try {
    const result = await readJson(await fetch(`/files/history?privateKey=${encodeURIComponent(privateKey)}`));
    renderHistory(result.uploads || []);
  } catch (error) {
    historyList.replaceChildren();
    historyEmpty.hidden = false;
    historyEmpty.textContent = error.message;
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  }
}

async function deleteUpload(fileId, fileName) {
  const confirmed = await requestConfirmation(
    "delete file",
    `delete ${fileName}? this cannot be undone.`,
    "delete"
  );
  if (!confirmed) return;

  try {
    await readJson(await fetch(`/files/delete?privateKey=${encodeURIComponent(privateKey)}&fileId=${encodeURIComponent(fileId)}`, { method: "DELETE" }));
    showPopup("deleted", 2200, "fa-solid fa-trash");
    await loadHistory();
  } catch (error) {
    showPopup(error.message, 4200, "fa-solid fa-triangle-exclamation");
  }
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", async () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    document.querySelector("#upload-panel").hidden = tab.dataset.tab !== "upload";
    document.querySelector("#history-panel").hidden = tab.dataset.tab !== "history";
    if (tab.dataset.tab === "history") await loadHistory();
  });
});

document.querySelector("#refresh-history").addEventListener("click", loadHistory);

loadNotifications();
syncResponsiveLayout();

loadAccount()
  .then(() => {
    if (privateKey && isMobileViewport()) return loadHistory();
  })
  .catch((error) => {
    setAccountName("unavailable");
    uploadStatus.textContent = error.message;
  });
