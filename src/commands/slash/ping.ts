import { SlashCommandBuilder } from "discord.js";
import { SlashCommand } from "../../types/commands";

const cmd: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with pong"),
  async execute(interaction) {
    await interaction.reply({ content: "Pong!" });
  },
};

export default cmd;
