import { defineConfig } from "drizzle-kit";

// `pnpm db:generate` turns changes to src/db/schema.ts into the next file in migrations/. Never
// edit a migration that has been released (see AGENTS.md: migrations only move forward).
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./migrations",
});
