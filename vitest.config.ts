import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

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
          bindings: { TEST_MIGRATIONS: migrations, AUTH_SECRET: "test-secret-test-secret-test-secret-test-secret" },
        },
      }),
    ],
    test: { setupFiles: ["./test/setup.ts"] },
  };
});
