
const mineflayer = require("mineflayer");

const bots = new Map();

function createBot(config) {
  const {
    id, host, port, username
  } = config;

  if (bots.has(id)) {
    throw new Error("Bot already exists");
  }

  const bot = mineflayer.createBot({
    host,
    port: Number(port),
    username,
    auth: "offline",
    version: false
  });

  bots.set(id, bot);

  bot.on("login", () => {
    console.log(`Bot ${id} connected`);
  });

  bot.on("kicked", reason => {
    console.log(`Bot ${id} kicked`, reason);
  });

  bot.on("error", error => {
    console.error(`Bot ${id}:`, error.message);
  });

  bot.on("end", () => {
    bots.delete(id);
    console.log(`Bot ${id} disconnected`);
  });

  return bot;
}

function stopBot(id) {
  const bot = bots.get(id);

  if (!bot) {
    throw new Error("Bot not running");
  }

  bot.quit();
  bots.delete(id);
}

function getBotStatus(id) {
  const bot = bots.get(id);
  return bot ? "online" : "offline";
}

module.exports = {
  createBot,
  stopBot,
  getBotStatus
};
