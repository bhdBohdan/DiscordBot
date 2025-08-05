const eventHandler = require("./handlers/eventHandler");
const commandHandler = require("./handlers/commandHandler");
require("discord.js");

const { Client, Collection, GatewayIntentBits } = require("discord.js");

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
