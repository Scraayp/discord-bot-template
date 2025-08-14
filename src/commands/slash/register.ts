import { SlashCommandBuilder } from "discord.js";
import { SlashCommand } from "../../types/commands";

const cmd: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName("register")
    .setDescription("Registers you in the database"),
  async execute(interaction) {
    const { prisma } = await import("../../prisma/client");
    if (!interaction.isChatInputCommand()) return;
    const discordId = interaction.user.id;
    const existing = await prisma.user.findUnique({ where: { discordId } });
    if (existing) {
      await interaction.reply({
        content: "You are already registered.",
        flags: 64,
      });
      return;
    }
    await prisma.user.create({
      data: { discordId, username: interaction.user.tag },
    });
    await interaction.reply({
      content: "Registered you in the database.",
      flags: 64,
    });
  },
};

export default cmd;
