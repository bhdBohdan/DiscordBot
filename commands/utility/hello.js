const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  cooldown: 3,

  data: new SlashCommandBuilder()
    .setName("hi")
    .setDescription("Replies with hi!"),
  async execute(interaction) {
    await interaction.reply(`HElooooooooooooooooo! ${interaction.user}`);
    interaction.channel.send("My message to react to.").then((sentMessage) => {
      // Unicode emoji
      sentMessage.react("👍");

      // Custom emoji
      sentMessage.react("123456789012345678");
      sentMessage.react("<emoji:123456789012345678>");
      sentMessage.react("<a:emoji:123456789012345678>");
      sentMessage.react("emoji:123456789012345678");
      sentMessage.react("a:emoji:123456789012345678");
    });
  },
};
