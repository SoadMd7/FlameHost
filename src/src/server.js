
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const path = require("path");
const db = require("./database");

if (!process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 32) {
  throw new Error("Set a secure JWT_SECRET in .env");
}

const app = express();

app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/auth", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20
}));

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Login required"
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (
      typeof username !== "string" ||
      !/^[a-zA-Z0-9_]{3,20}$/.test(username) ||
      typeof password !== "string" ||
      password.length < 10 ||
      password.length > 128
    ) {
      return res.status(400).json({
        error: "Invalid username or password"
      });
    }

    const hash = await bcrypt.hash(password, 12);

    const result = db.prepare(`
      INSERT INTO users (username, password)
      VALUES (?, ?)
    `).run(username, hash);

    res.json({
      success: true,
      userId: result.lastInsertRowid
    });
  } catch {
    res.status(400).json({
      error: "Username already exists or registration failed"
    });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body;

  if (
    typeof username !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      error: "Invalid login details"
    });
  }

  const user = db.prepare(
    "SELECT * FROM users WHERE username = ?"
  ).get(username);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({
      error: "Wrong username or password"
    });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "12h" }
  );

  res.json({
    success: true,
    token,
    username: user.username,
    role: user.role
  });
});

// Dashboard
app.get("/api/dashboard", auth, (req, res) => {
  const bots = db.prepare(`
    SELECT id, name, host, port, status
    FROM bots WHERE user_id = ?
  `).all(req.user.id);

  res.json({
    username: db.prepare(
      "SELECT username FROM users WHERE id = ?"
    ).get(req.user.id).username,
    bots
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "online", name: "FlameHost" });
});

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`FlameHost running on port ${PORT}`);
});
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
