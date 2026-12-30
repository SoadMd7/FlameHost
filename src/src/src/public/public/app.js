
let token = null;

const message = document.getElementById("message");

async function api(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response.json();
}

function credentials() {
  return {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };
}

async function register() {
  const result = await api(
    "/api/auth/register",
    credentials()
  );

  message.textContent = result.success
    ? "Account created! Please login."
    : result.error;
}

async function login() {
  const result = await api(
    "/api/auth/login",
    credentials()
  );

  if (!result.success) {
    message.textContent = result.error;
    return;
  }

  token = result.token;

  document.getElementById("dashboard").hidden = false;
  document.getElementById("welcome").textContent =
    "Welcome, " + result.username;

  await loadDashboard();
}

async function loadDashboard() {
  const response = await fetch("/api/dashboard", {
    headers: {
      Authorization: "Bearer " + token
    }
  });

  const result = await response.json();

  if (!response.ok) {
    logout();
    return;
  }

  document.getElementById("bots").textContent =
    result.bots.length + " bots created";
}

function logout() {
  token = null;
  document.getElementById("dashboard").hidden = true;
  message.textContent = "Logged out";
}
FlameHost/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── server.js
│   ├── database.js
│   ├── bot-manager.js
│   ├── server-manager.js
│   ├── auth.js
│   └── admin.js
├── bots/
├── package.json
├── .env.example
└── .gitignore
