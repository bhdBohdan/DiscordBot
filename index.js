const fs = require("node:fs");
const path = require("node:path");
const eventHandler = require("./handlers/eventHandler");
const commandHandler = require("./handlers/commandHandler");
const { PresenceUpdateStatus } = require("discord.js");

const {
  Client,
  Collection,
  Events,
  GatewayIntentBits,
  MessageFlags,
} = require("discord.js");

const env = require("dotenv");

env.config();

const token = process.env.DISCORD_TOKEN;

// Create a new client instance
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});
client.commands = new Collection();
client.cooldowns = new Collection();

commandHandler(client);

eventHandler(client);

// Log in to Discord with your client's token
client.login(token);
