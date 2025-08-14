import { Interaction } from "discord.js";

export default {
  name: "interactionCreate",
  once: false,
  async execute(client: any, interaction: Interaction) {
    if (interaction.isChatInputCommand()) {
      const cmd = client.slashCommands.get(interaction.commandName);
      if (!cmd) return;
      try {
        await cmd.execute(interaction);
      } catch (err) {
        console.error(err);
        if (interaction.replied || interaction.deferred)
          await interaction.followUp({
            content: "There was an error.",
            flags: 64,
          });
        else
          await interaction.reply({
            content: "There was an error.",
            flags: 64,
          });
      }
    } else if (
      interaction.isUserContextMenuCommand() ||
      interaction.isMessageContextMenuCommand()
    ) {
      const cmd = client.contextCommands.get(interaction.commandName);
      if (!cmd) return;
      try {
        await cmd.execute(interaction);
      } catch (err) {
        console.error(err);
        if (interaction.replied || interaction.deferred)
          await interaction.followUp({
            content: "There was an error.",
            flags: 64,
          });
        else
          await interaction.reply({
            content: "There was an error.",
            flags: 64,
          });
      }
    }
  },
};
