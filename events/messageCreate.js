require("discord.js");
const { Events, EmbedBuilder } = require("discord.js");
const { OpenAI } = require("openai");
const env = require("dotenv");
env.config();

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENAI_API_KEY,
  defaultHeaders: {},
});

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;

    // Check if bot is mentioned
    if (message.mentions.has(message.client.user)) {
      try {
        const completion = await openai.chat.completions.create({
          model: process.env.OPEN_AI_MODEL,
          messages: [
            {
              role: "system",
              content:
                "Answer as an emo teenager. Answer no more than 10 words.",
            },
            {
              role: "user",
              content: message.content,
            },
          ],
        });

        const reply = completion.choices[0]?.message?.content;
        await message.reply(reply || "🤖 Empty response.");
      } catch (err) {
        console.error("AI error:", err);
        await message.reply("⚠️ Failed to get a response from AI.");
      }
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
