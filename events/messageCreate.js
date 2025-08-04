const { BaseInteraction } = require("discord.js");
const {
  Events,
  MessageFlags,
  Collection,
  EmbedBuilder,
} = require("discord.js");

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;

    // Check if bot is mentioned
    if (message.mentions.has(message.client.user)) {
      await message.reply("You mentioned me?");
    }

    // Check for a specific keyword
    if (message.content.toLowerCase().includes("magicword")) {
      await message.reply("Magic word detected!");
    }

    if (message.content.toLowerCase().includes("goon")) {
      const embed = new EmbedBuilder()
        // .setTitle('Here is your image!')
        .setImage(
          "https://i.pinimg.com/736x/b5/aa/a7/b5aaa701a248e10090a89d90c6de24fc.jpg"
        );
      await message.reply({ embeds: [embed] });
    }
  },
};
