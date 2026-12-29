import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";
import propello from "./propello.json" with { type: "json" };

// Tests never see real keys: every required env var and secret in `propello.json` gets a placeholder.
const integrations = propello.integrations as { type: string; name?: string }[];
const secrets = [...propello.env.required, ...integrations.filter(({ type }) => type === "secret")] as { name: string }[];
const placeholders = Object.fromEntries(secrets.map(({ name }) => [name, `test-only-placeholder-value-for-${name}`]));

export default defineConfig(async () => {
  const migrations = await readD1Migrations(new URL("./migrations", import.meta.url).pathname);
  return {
    resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
    plugins: [
      cloudflareTest({
        miniflare: {
          compatibilityDate: "2026-11-17",
          compatibilityFlags: ["nodejs_compat"],
          d1Databases: ["DB"],
          bindings: { ...placeholders, TEST_MIGRATIONS: migrations },
        },
      }),
    ],
    test: { setupFiles: ["./test/setup.ts"] },
  };
});
