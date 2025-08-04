const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const { EmbedBuilder } = require("discord.js");
const wait = require("node:timers/promises").setTimeout;

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName("wassupbeizing")
    .setDescription("imageg"),
  async execute(interaction) {
    const embed = new EmbedBuilder()
      // .setTitle('Here is your image!')
      .setImage(
        "https://i.pinimg.com/1200x/44/23/5a/44235aa22af3d59d3b9aa99f667e069a.jpg"
      );
    // await interaction.reply({ embeds: [embed] });
    await interaction.deferReply();
    await wait(2_000);
    await interaction.editReply({ embeds: [embed] });
    await wait(2_000);
    await interaction.editReply({
      content: "Yck",
      flags: MessageFlags.Ephemeral,
    });
    await interaction.followUp("yay!");
    await interaction.followUp({
      content: "Yuck",
      flags: MessageFlags.Ephemeral,
    });
    await interaction.deleteReply();
  },
};

// module.exports = {
//   cooldown: 3,
//   data: new SlashCommandBuilder()
//     .setName("goon")
//     .setDescription("Replies with Goon!"),
//   async execute(interaction) {
//     await interaction.reply({ files: ["./images/lol.jpg"] });
//   },
// };
