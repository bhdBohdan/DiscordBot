const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("hi")
    .setDescription("Replies with hi!"),
  async execute(interaction) {
    await interaction.reply(`HElooooooooooooooooo! ${interaction.user}`);
  },
};
