
const Database = require("better-sqlite3");
require("dotenv").config();

const db = new Database(
  process.env.DATABASE_PATH || "./flamehost.db"
);

db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  host TEXT NOT NULL,
  port INTEGER DEFAULT 25565,
  status TEXT DEFAULT 'stopped',
  FOREIGN KEY(user_id) REFERENCES users(id)
);
`);

module.exports = db;
