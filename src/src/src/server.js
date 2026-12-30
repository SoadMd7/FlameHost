
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlameHost - Minecraft Hosting</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h2>🔥 FlameHost</h2>
    <span>Minecraft Hosting</span>
  </header>

  <main>
    <section class="hero">
      <h1>Welcome to FlameHost</h1>
      <p>Your Minecraft Bot & Server Hosting Platform</p>
    </section>

    <section class="panel">
      <h2>Account</h2>

      <input id="username" placeholder="Username">
      <input id="password" type="password" placeholder="Password">

      <button onclick="register()">Create Account</button>
      <button onclick="login()">Login</button>

      <p id="message"></p>
    </section>

    <section class="panel" id="dashboard" hidden>
      <h2>Dashboard</h2>
      <p id="welcome"></p>
      <button onclick="loadDashboard()">Refresh</button>
      <button onclick="logout()">Logout</button>

      <h3>My Minecraft Bots</h3>
      <div id="bots"></div>

      <h3>Hosting Services</h3>
      <p>Bot Hosting: Available soon</p>
      <p>Server Hosting: Available soon</p>
    </section>
  </main>

  <footer>
    FlameHost © 2026
  </footer>

  <script src="app.js"></script>
</body>
</html>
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
