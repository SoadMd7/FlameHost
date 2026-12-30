
const BASE = process.env.PTERODACTYL_URL;
const API_KEY = process.env.PTERODACTYL_CLIENT_KEY;

async function powerServer(identifier, signal) {
  if (!BASE || !API_KEY) {
    throw new Error("Pterodactyl is not configured");
  }

  if (!/^[a-zA-Z0-9]+$/.test(identifier)) {
    throw new Error("Invalid server identifier");
  }

  if (!["start", "stop", "restart"].includes(signal)) {
    throw new Error("Invalid power action");
  }

  const response = await fetch(
    `${BASE}/api/client/servers/${identifier}/power`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "Accept": "Application/vnd.pterodactyl.v1+json"
      },
      body: JSON.stringify({ signal })
    }
  );

  if (!response.ok) {
    throw new Error(`Panel returned ${response.status}`);
  }

  return { success: true, signal };
}

async function getServer(identifier) {
  const response = await fetch(
    `${BASE}/api/client/servers/${identifier}`,
    {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Accept": "Application/vnd.pterodactyl.v1+json"
      }
    }
  );

  if (!response.ok) {
    throw new Error("Could not retrieve server");
  }

  return response.json();
}

module.exports = { powerServer, getServer };
