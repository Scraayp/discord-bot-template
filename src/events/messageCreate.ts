import { Message } from "discord.js";
import path from "path";

export default {
  name: "messageCreate",
  once: false,
  async execute(client: any, message: Message) {
    if (message.author.bot) return;
    const prefix = "!";
    if (!message.content.startsWith(prefix)) return;
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const cmdName = args.shift()!.toLowerCase();

    const cmd = client.messageCommands.get(cmdName) || null;
    if (!cmd) return;
    try {
      await cmd.execute(message, args);
    } catch (err) {
      console.error(err);
      await message.reply("There was an error while executing that command.");
    }
  },
};
