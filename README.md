# Discord.js TypeScript Bot Template (Prisma)

An advanced, well-typed Discord bot starter built with TypeScript, discord.js v14, and Prisma (SQLite example). The template includes:

- Slash commands in `src/commands/slash`
- Context menu commands in `src/commands/context`
- Message/user commands in `src/commands/user`
- Event handlers in `src/events`
- Prisma client wiring in `src/prisma/client.ts`
- Command & event loaders in `src/lib`

This README covers setup, development workflow, deployment notes, recommended patterns, and troubleshooting tips.

## Quick start

1. Copy `.env.example` to `.env` and fill the values:

```
DISCORD_TOKEN=your_token_here
CLIENT_ID=your_application_client_id
GUILD_ID=optional_guild_id_for_dev
DATABASE_URL="file:./dev.db"
```

2. Install dependencies:

```bash
npm install
```

3. Generate Prisma client and apply migrations (SQLite by default):

```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. Run in development (hot-reloads via `ts-node-dev`):

```bash
npm run dev
```

Notes

- If `GUILD_ID` is set the template registers commands to that guild (fast). Without it, commands are registered globally (can take up to an hour to propagate).

## Project layout

Top-level

- `src/` - TypeScript source
  - `commands/` - each command type in its own folder
    - `slash/` - Chat input (slash) commands
    - `context/` - Context menu commands (user/message)
    - `user/` - message-based commands or simple prefix commands
  - `events/` - event handlers (one module per event)
  - `lib/` - runtime helpers (client subclass, command registrar)
  - `prisma/` - Prisma schema and generated client import wrapper
- `prisma/schema.prisma` - example schema (SQLite)

## How commands and events work

- Commands are modules that export a typed shape (`src/types/commands.ts`). Slash commands use `SlashCommandBuilder` and are registered on startup by `src/lib/registerCommands.ts` using the Discord REST API.
- Events are plain modules in `src/events` that export an object with `name`, `once?: boolean`, and `execute(client, ...args)`.
- The custom `BotClient` (in `src/lib/Client.ts`) extends `discord.js`'s `Client` and holds three collections for slash/context/message commands. Event handlers are loaded on construction.

## Adding commands and events

- Slash command example: create a file in `src/commands/slash/yourcmd.ts` that exports default `{ data: new SlashCommandBuilder()... , execute(interaction) { ... } }`.
- Context command example: same shape but use `ContextMenuCommandBuilder`.
- Message command example: place a module in `src/commands/user/` that exports `{ name: 'ping', execute(message, args) { ... } }` and trigger them using the prefix `!` (configurable in `src/events/messageCreate.ts`).
- Events: add `src/events/<event>.ts` exporting `{ name: 'ready', once: true, execute(client) { ... } }`.

## Prisma

The template ships with a minimal `User` model in `prisma/schema.prisma` and a thin wrapper `src/prisma/client.ts` that exports a `PrismaClient` instance.

Common commands:

```bash
npx prisma migrate dev --name <migration>
npx prisma generate
npx prisma studio  # inspect the DB (SQLite) in your browser
```

Tip: If you change the datasource to Postgres or MySQL, update `DATABASE_URL` in `.env` and run `npx prisma db push` / migrations accordingly.

## Response flags (ephemeral)

The discord.js v14 API deprecated `ephemeral: true/false` in favor of `flags`. This template already uses `flags: 64` to create ephemeral responses; keep that pattern when you want a reply to be visible only to the invoking user.

## Environment variables

- `DISCORD_TOKEN` (required) — bot token
- `CLIENT_ID` (required to register commands)
- `GUILD_ID` (optional for fast, guild-limited registration)
- `DATABASE_URL` (Prisma database url)

## Deployment

- Build step: `npm run build` (generates `dist/`)
- Start: `npm start` (runs built `dist/index.js`)

Notes for deploy:

- Provide environment variables via your host (VPS, Docker secrets, or host env settings).
- For production, prefer a managed database (Postgres) and update `DATABASE_URL` accordingly.

## Troubleshooting

- Command not appearing: If you registered globally expect up to an hour propagation delay; for instant testing set `GUILD_ID`.
- `DISCORD_TOKEN is not set` — ensure `.env` exists and `DISCORD_TOKEN` is set; `dotenv` is loaded at app start.
- Deprecation warnings for `ephemeral` — make sure all commands use `flags: 64` for ephemeral responses (this template has been updated to use flags).

## Recommended improvements

- Add ESLint + Prettier and a GitHub action for CI.
- Add proper typing for event handlers (narrow argument types per event).
- Add a command permission layer and command metadata (ownerOnly, requiredPermissions, cooldowns).
- Add tests for command loader and a smoke test that asserts commands are registered.

## Contributing

- This template is intended for you to adapt. Open a PR or issue with improvements.

## License

MIT
