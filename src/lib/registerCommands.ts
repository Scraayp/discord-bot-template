import fs from "fs";
import path from "path";
import { REST } from "@discordjs/rest";
import { Routes } from "discord-api-types/v10";
import { BotClient } from "./Client";
import { SlashCommand, ContextCommand } from "../types/commands";

export async function registerCommands(client: BotClient) {
  const slashCommandsPath = path.join(__dirname, "..", "commands", "slash");
  const contextCommandsPath = path.join(__dirname, "..", "commands", "context");

  const commands: any[] = [];

  // Load slash commands
  if (fs.existsSync(slashCommandsPath)) {
    for (const file of fs
      .readdirSync(slashCommandsPath)
      .filter((f) => f.endsWith(".js") || f.endsWith(".ts"))) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const cmd = require(path.join(slashCommandsPath, file))
        .default as SlashCommand;
      if (!cmd || !cmd.data || !cmd.execute) continue;
      const slashName = cmd.data.toJSON().name as string;
      client.slashCommands.set(slashName, cmd);
      commands.push(cmd.data.toJSON());
    }
  }

  // Load context commands
  if (fs.existsSync(contextCommandsPath)) {
    for (const file of fs
      .readdirSync(contextCommandsPath)
      .filter((f) => f.endsWith(".js") || f.endsWith(".ts"))) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const cmd = require(path.join(contextCommandsPath, file))
        .default as ContextCommand;
      if (!cmd || !cmd.data || !cmd.execute) continue;
      const contextName = cmd.data.toJSON().name as string;
      client.contextCommands.set(contextName, cmd);
      commands.push(cmd.data.toJSON());
    }
  }

  const token = process.env.DISCORD_TOKEN;
  const clientId = process.env.CLIENT_ID;
  const guildId = process.env.GUILD_ID;
  if (!token || !clientId) return;

  const rest = new REST({ version: "10" }).setToken(token);

  try {
    if (guildId) {
      await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
        body: commands,
      });
      console.log("Registered commands for guild", guildId);
    } else {
      await rest.put(Routes.applicationCommands(clientId), { body: commands });
      console.log("Registered global commands");
    }
  } catch (err) {
    console.error("Failed to register commands", err);
  }
}
