const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  cooldown: 3,

  data: new SlashCommandBuilder()
    .setName("hi")
    .setDescription("Replies with hi!"),
  async execute(interaction) {
    await interaction.reply(`HElooooooooooooooooo! ${interaction.user}`);
    interaction.channel.send("Like this plz").then((sentMessage) => {
      // Unicode emoji
      sentMessage.react("👍");
    });
  },
};
