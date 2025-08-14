import { Message } from "discord.js";
import { MessageCommand } from "../../types/commands";

const cmd: MessageCommand = {
  name: "ping",
  description: "Replies with pong (message command)",
  async execute(message: Message) {
    await message.reply("Pong!");
  },
};

export default cmd;
