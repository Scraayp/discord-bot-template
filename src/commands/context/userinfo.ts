import { ContextMenuCommandBuilder, ApplicationCommandType } from "discord.js";
import { ContextCommand } from "../../types/commands";

const cmd: ContextCommand = {
  data: new ContextMenuCommandBuilder()
    .setName("User Info")
    .setType(ApplicationCommandType.User),
  async execute(interaction) {
    if (!interaction.isUserContextMenuCommand()) return;
    const user = interaction.targetUser;
    await interaction.reply({
      content: `User: ${user.tag}\nID: ${user.id}`,
      flags: 64,
    });
  },
};

export default cmd;
