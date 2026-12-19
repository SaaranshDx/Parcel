function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function (c) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
}

function getDomain(url) {
  try {
    return new URL(url).hostname;
  } catch (e) {
    return url;
  }
}

function safeHttpUrl(value) {
  try {
    var url = new URL(value, location.origin);
    return ["http:", "https:"].indexOf(url.protocol) !== -1 ? url : null;
  } catch (e) {
    return null;
  }
}

var card = document.getElementById("oauth-card");
var appIconDiv = document.getElementById("oauth-app-icon");
var heading = document.getElementById("oauth-heading");
var errorDiv = document.getElementById("oauth-error");
var authSection = document.getElementById("auth-section");
var proceedBtn = document.getElementById("oauth-proceed");
var bottomDiv = document.getElementById("oauth-bottom");
var tosDiv = document.getElementById("oauth-tos");

var params = new URLSearchParams(window.location.search);

var callbackRaw = params.get("callback") || params.get("uri") || "";
var tosRaw = params.get("tos") || "";
var privacyRaw = params.get("privacy") || params.get("privacyPolicy") || "";
var iconRaw = params.get("icon") || "";
var appNameRaw = params.get("appName") || "";

function blockOAuthPage() {
    document.title = "Bwoken oauth url";
    document.body.innerHTML = `
        <main style="
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #0d0d0f;
            color: #fff;
            font-family: sans-serif;
            text-align: center;
            padding: 24px;
            box-sizing: border-box;
        ">
            <div>
                <h1>Bwoken oauth url</h1>
                <p style="color: #999;">
                    The oauth url is malformed or broken some how fixit bruh
                </p>
            </div>
        </main>
    `;
}

function validateOAuthUrl(value) {
    if (!value || !value.trim()) return null;

    var url = safeHttpUrl(value.trim());

    if (!url || !/^https?:$/.test(url.protocol)) return null;

    if (!/^https?:\/\//i.test(value.trim())) return null;

    return url;
}

var callback = validateOAuthUrl(callbackRaw);
var tos = validateOAuthUrl(tosRaw);
var privacy = validateOAuthUrl(privacyRaw);
var icon = validateOAuthUrl(iconRaw);
var appName = appNameRaw.trim();

if (
    !callback ||
    !tos ||
    !privacy ||
    !icon ||
    !appName ||
    appName.length > 100
) {
    blockOAuthPage();
    throw new Error("oauth url is bwroken");
}

var callbackDomain = callback.hostname;
appName = escapeHtml(appName);
var callback = safeHttpUrl(callbackRaw);
var callbackDomain = new URL(callback).hostname;
var tos = safeHttpUrl(tosRaw);
var privacy = safeHttpUrl(privacyRaw);
var icon = safeHttpUrl(iconRaw);
var appName = escapeHtml(appNameRaw);

function showError(msg) {
  errorDiv.textContent = msg;
  errorDiv.style.display = "block";
  heading.style.display = "none";
  appIconDiv.style.display = "none";
  authSection.style.display = "none";
  proceedBtn.style.display = "none";
  bottomDiv.style.display = "none";
  tosDiv.style.display = "none";
}

if (!callback || !tos || !privacy) {
  showError("Malformed OAuth URL. Required parameters missing.");
  document.title = "Malformed OAuth URL";
  throw new Error("Malformed OAuth URL");
}

if (icon) {
  var img = document.createElement("img");
  img.src = icon.href;
  img.alt = "App icon";
  img.referrerPolicy = "no-referrer";
  img.onerror = function () { appIconDiv.style.display = "none"; };
  appIconDiv.appendChild(img);
  appIconDiv.style.display = "flex";
} else {
  appIconDiv.style.display = "none";
}

heading.textContent = "Authenticate to " + callbackDomain;
heading.style.display = "block";

var callbackDomain = getDomain(callback.href);
bottomDiv.innerHTML = 'Parcel would sign-in you to this service with servce (you using your privateKey) just make sure you trust <a href="' + callback.origin + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(callbackDomain) + '</a>';
bottomDiv.style.display = "block";

tosDiv.innerHTML = 'You need to agree to their <a href="' + tos.href + '" target="_blank" rel="noopener noreferrer">terms of service</a> and <a href="' + privacy.href + '" target="_blank" rel="noopener noreferrer">privacy policy</a>. (if your privateKey gets compromised rotate it IMIDIATELY)';
tosDiv.style.display = "block";

var LOCAL_KEY = "parcelPrivateKey";
function getPrivateKey() {
  return localStorage.getItem(LOCAL_KEY) || "";
}

function injectAuthUI() {
  authSection.innerHTML =
    '<section class="action-sheet auth-sheet" id="auth-sheet">' +
      '<div class="action-sheet-header"><span>login</span></div>' +
      '<p>enter your private key to log in, or create a new account.</p>' +
      '<form id="login-form">' +
        '<label for="private-key-input">private key</label>' +
        '<div class="auth-input-row">' +
          '<input id="private-key-input" type="password" autocomplete="off" spellcheck="false" required>' +
          '<button class="icon-button" type="submit" aria-label="log in" title="log in">' +
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</form>' +
      '<button class="link-button" id="create-account-button" type="button">no key? just create an account</button>' +
      '<p class="status" id="auth-status" role="status"></p>' +
    '</section>' +
    '<section class="action-sheet username-sheet" id="username-sheet" hidden>' +
      '<div class="action-sheet-header"><span>create account</span></div>' +
      '<p>optionally pick a username, or leave blank for a random one.</p>' +
      '<form id="username-form">' +
        '<label for="username-input">username</label>' +
        '<div class="auth-input-row">' +
          '<input id="username-input" type="text" autocomplete="off" spellcheck="false" maxlength="32" placeholder="optional">' +
          '<button class="icon-button" type="submit" aria-label="create account" title="create account">' +
            '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</form>' +
      '<button class="link-button" id="username-cancel" type="button">cancel</button>' +
      '<p class="status" id="username-status" role="status"></p>' +
    '</section>';
}

function showProceed() {
  proceedBtn.style.display = "block";
}

function hideProceed() {
  proceedBtn.style.display = "none";
}

function fetchProfile(privateKey) {
  return fetch('/identity/me?privateKey=' + encodeURIComponent(privateKey))
    .then(function(res) {
      if (!res.ok) throw new Error("failed u get ur data brodi :((");
      return res.json();
    });
}

function setAuthStatus(msg, type) {
  var el = document.getElementById("auth-status");
  if (el) {
    el.textContent = msg;
    el.style.color = type === "error" ? "#f08b8b" : "";
  }
}

function setUsernameStatus(msg, type) {
  var el = document.getElementById("username-status");
  if (el) {
    el.textContent = msg;
    el.style.color = type === "error" ? "#f08b8b" : "";
  }
}

function showAuthUI() {
  injectAuthUI();
  var authSheet = document.getElementById("auth-sheet");
  var loginForm = document.getElementById("login-form");
  var privateKeyInput = document.getElementById("private-key-input");
  var createAccountButton = document.getElementById("create-account-button");
  var usernameSheet = document.getElementById("username-sheet");
  var usernameForm = document.getElementById("username-form");
  var usernameInput = document.getElementById("username-input");
  var usernameCancel = document.getElementById("username-cancel");

  authSheet.hidden = false;
  usernameSheet.hidden = true;
  hideProceed();

  loginForm.onsubmit = function(e) {
    e.preventDefault();
    setAuthStatus("");
    var key = privateKeyInput.value.trim();
    if (!key) return setAuthStatus("Enter your private key", "error");
    fetchProfile(key)
      .then(function(profile) {
        if (profile.banned) throw new Error("nice try using a banned acc");
        localStorage.setItem(LOCAL_KEY, key);
        setAuthStatus("yay u logged in");
        authSheet.hidden = true;
        showProceed();
      })
      .catch(function() {
        setAuthStatus("either your key is cooked or this acc dosent even exist", "error");
      });
  };

  createAccountButton.onclick = function() {
    authSheet.hidden = true;
    usernameSheet.hidden = false;
    setUsernameStatus("");
    usernameInput.value = "";
    usernameInput.focus();
  };

  usernameForm.onsubmit = function(e) {
    e.preventDefault();
    setUsernameStatus("");
    var username = usernameInput.value.trim();
    var options = username ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username })
    } : {};
    fetch("/identity/new", options)
      .then(function(res) { return res.json(); })
      .then(function(result) {
        if (!result.privateKey) throw new Error("no key returned the server is angry");
        localStorage.setItem(LOCAL_KEY, result.privateKey);
        setUsernameStatus("Account created yayyyayaya");
        usernameSheet.hidden = true;
        showProceed();
      })
      .catch(function() {
        setUsernameStatus("bruh acc creation is cooked", "error");
      });
  };

  usernameCancel.onclick = function() {
    usernameSheet.hidden = true;
    authSheet.hidden = false;
  };
}

var privateKey = getPrivateKey();
if (!privateKey) {
  showAuthUI();
} else {
  showProceed();
}

proceedBtn.onclick = function() {
  proceedBtn.disabled = true;
  proceedBtn.textContent = "Loading…";
  var key = getPrivateKey();
  fetchProfile(key)
    .then(function(profile) {
      var url = new URL(callback.href);
      url.searchParams.set("privateKey", key);
      if (profile.id) url.searchParams.set("id", profile.id);
      if (profile.pfpId) url.searchParams.set("pfp", profile.pfpId);
      window.location.href = url.toString();
    })
    .catch(function(err) {
      proceedBtn.disabled = false;
      proceedBtn.textContent = "Proceed";
      alert("failed to fetch the fuckin redirect DO SOMETHING BRO " + (err.message || err));
    });
};
