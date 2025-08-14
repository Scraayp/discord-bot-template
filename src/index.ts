import "dotenv/config";
import { registerCommands } from "./lib/registerCommands";
import { BotClient } from "./lib/Client";

async function main() {
  const client = new BotClient();
  await registerCommands(client);
  await client.start();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
