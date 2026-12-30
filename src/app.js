
const $ = id => document.getElementById(id);

const STORE = "flamehost_demo_v1";
const SESSION = "flamehost_demo_user";

function readData() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || {
      users: [],
      bots: [],
      servers: []
    };
  } catch {
    return { users: [], bots: [], servers: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORE, JSON.stringify(data));
}

function currentUser() {
  return localStorage.getItem(SESSION);
}

function showMessage(text) {
  $("message").textContent = text;
}

function register() {
  const username = $("username").value.trim();
  const password = $("password").value;

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return showMessage("Username must be 3-20 characters.");
  }

  if (password.length < 10) {
    return showMessage("Password must be at least 10 characters.");
  }

  const data = readData();

  if (data.users.some(u => u.username === username)) {
    return showMessage("Username already exists.");
  }

  // Demo only: password is not stored.
  data.users.push({ username });
  saveData(data);

  showMessage("Demo account created. Login now.");
}

function login() {
  const username = $("username").value.trim();
  const password = $("password").value;
  const data = readData();

  if (password.length < 10) {
    return showMessage("Enter a valid demo password.");
  }

  const user = data.users.find(u => u.username === username);

  if (!user) {
    return showMessage("Demo account not found. Register first.");
  }

  localStorage.setItem(SESSION, username);
  openDashboard();
}

function openDashboard() {
  const username = currentUser();

  if (!username) return;

  $("loginPage").hidden = true;
  $("dashboard").hidden = false;
  $("logoutBtn").hidden = false;
  $("welcome").textContent = "Welcome, " + username;

  $("adminPanel").hidden =
    username !== FLAMEHOST_CONFIG.adminUsername;

  refresh();
}

function logout() {
  localStorage.removeItem(SESSION);
  $("loginPage").hidden = false;
  $("dashboard").hidden = true;
  $("logoutBtn").hidden = true;
  $("password").value = "";
}

function createBot() {
  const username = currentUser();
  const data = readData();

  const userBots = data.bots.filter(
    b => b.owner === username
  );

  if (userBots.length >= FLAMEHOST_CONFIG.botLimit) {
    alert("Free plan bot limit reached.");
    return;
  }

  const name = $("botName").value.trim();
  const host = $("botHost").value.trim();
  const port = Number($("botPort").value);
  const botUsername = $("botUsername").value.trim();

  if (!/^[a-zA-Z0-9_-]{3,20}$/.test(name)) {
    alert("Invalid bot name.");
    return;
  }

  if (!/^[a-zA-Z0-9.-]+$/.test(host)) {
    alert("Invalid server address.");
    return;
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    alert("Invalid port.");
    return;
  }

  if (!/^[a-zA-Z0-9_-]{3,16}$/.test(botUsername)) {
    alert("Invalid Minecraft username.");
    return;
  }

  data.bots.push({
    id: Date.now(),
    owner: username,
    name,
    host,
    port,
    botUsername,
    status: "Configuration only"
  });

  saveData(data);
  $("botName").value = "";
  refresh();
}

function createServer() {
  const username = currentUser();
  const data = readData();

  const userServers = data.servers.filter(
    s => s.owner === username
  );

  if (userServers.length >= FLAMEHOST_CONFIG.serverLimit) {
    alert("Server hosting is not enabled on this demo plan.");
    return;
  }

  data.servers.push({
    id: Date.now(),
    owner: username,
    name: $("serverName").value.trim(),
    version: $("serverVersion").value,
    status: "Pending demo request"
  });

  saveData(data);
  refresh();
}

function refresh() {
  const username = currentUser();
  const data = readData();

  const bots = data.bots.filter(b => b.owner === username);
  const servers = data.servers.filter(s => s.owner === username);

  $("botList").innerHTML = "";
  $("serverList").innerHTML = "";

  bots.forEach(bot => {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent =
      bot.name + " | " + bot.host + ":" + bot.port +
      " | " + bot.status;
    $("botList").appendChild(item);
  });

  servers.forEach(server => {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent =
      server.name + " | " + server.version +
      " | " + server.status;
    $("serverList").appendChild(item);
  });

  if (username === FLAMEHOST_CONFIG.adminUsername) {
    $("adminStats").textContent =
      "Demo users: " + data.users.length +
      " | Bot configurations: " + data.bots.length +
      " | Server requests: " + data.servers.length;

    $("adminUsers").textContent =
      "Demo accounts: " +
      data.users.map(u => u.username).join(", ");
  }
}

$("registerBtn").addEventListener("click", register);
$("loginBtn").addEventListener("click", login);
$("logoutBtn").addEventListener("click", logout);
$("createBot").addEventListener("click", createBot);
$("createServer").addEventListener("click", createServer);

if (currentUser()) {
  openDashboard();
}
