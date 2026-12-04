import { bindings, defineConfig } from "cf/config";
import propello from "./propello.json" with { type: "json" };

// Bind declared secrets so `cf dev` loads them from `.dev.vars`. `scripts/env-types.ts` adds
// their names and optionality to `Env` during typecheck.
const declaredEnv = [...propello.env.required, ...propello.env.optional] as { name: string }[];
const declaredSecrets = Object.fromEntries(declaredEnv.map(({ name }) => [name, bindings.secret()]));

export default defineConfig({
  worker: {
    name: "app",
    entrypoint: "@tanstack/react-start/server-entry",
    compatibilityDate: "2026-11-17",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      ...declaredSecrets,
      DB: bindings.d1({ name: "app", id: "00000000-0000-4000-8000-000000000001" }),
      AUTH_SECRET: bindings.secret(),
    },
  },
});
