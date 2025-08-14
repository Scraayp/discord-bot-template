import { Client, Collection, GatewayIntentBits, Partials } from "discord.js";
import { SlashCommand } from "../types/commands";
import { ContextCommand } from "../types/commands";
import { MessageCommand } from "../types/commands";

export class BotClient extends Client {
  public slashCommands: Collection<string, SlashCommand> = new Collection();
  public contextCommands: Collection<string, ContextCommand> = new Collection();
  public messageCommands: Collection<string, MessageCommand> = new Collection();

  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
      ],
      partials: [Partials.Channel],
    });

    this.registerEventHandlers();
  }

  private registerEventHandlers() {
    // Load event handlers dynamically
    const events = require("fs")
      .readdirSync(`${__dirname}/../events`)
      .filter((f: string) => f.endsWith(".ts") || f.endsWith(".js"));

    for (const file of events) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const event = require(`${__dirname}/../events/${file}`);
      const handler = event.default;
      if (!handler) continue;
      if (handler.once)
        this.once(handler.name, (...args: any[]) =>
          handler.execute(this, ...args)
        );
      else
        this.on(handler.name, (...args: any[]) =>
          handler.execute(this, ...args)
        );
    }
  }

  public async start() {
    const token = process.env.DISCORD_TOKEN;
    if (!token) throw new Error("DISCORD_TOKEN is not set in .env");
    return this.login(token);
  }
}
