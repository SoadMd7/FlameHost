
const express = require("express");
const db = require("./database");

const router = express.Router();

function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      error: "Admin access required"
    });
  }
  next();
}

router.get("/stats", adminOnly, (req, res) => {
  const users = db.prepare(
    "SELECT COUNT(*) AS total FROM users"
  ).get().total;

  const bots = db.prepare(
    "SELECT COUNT(*) AS total FROM bots"
  ).get().total;

  res.json({ users, bots });
});

router.get("/users", adminOnly, (req, res) => {
  const users = db.prepare(`
    SELECT id, username, role, created_at
    FROM users
    ORDER BY id DESC
  `).all();

  res.json(users);
});

module.exports = router;
