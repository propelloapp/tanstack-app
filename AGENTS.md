# tanstack-app

TanStack Start web app on Cloudflare Workers with React 19, Tailwind CSS, shadcn/ui, D1 through Drizzle ORM, and email-and-password sign-in via Better Auth. Ships with a starter notes feature to replace.

## Scripts

- `pnpm dev` — apply local D1 migrations, ensure a local dev secret, and run `cf dev`
- `pnpm typecheck` — regenerate Worker `Env` types (`cf workers types`, `scripts/env-types.ts`) and run `tsc -p .`
- `pnpm test` — run Vitest (`vitest run`)
- `pnpm build` — build for Cloudflare with `cf build`
- `pnpm db:generate` — generate a Drizzle SQL migration into `migrations/`
- `pnpm db:migrate:local` — apply `migrations/` to the local D1 database

Run `pnpm typecheck` after editing `propello.json` or `cloudflare.config.ts` to refresh `Env` types. Keys in `env.optional` can be `undefined`.

## Layout

- `src/routes/` — file routes; signed-in pages under `src/routes/_app/` (guarded by `_app.tsx`), admin pages under `src/routes/_admin/`, Better Auth handler under `src/routes/api/auth/`.
- `src/lib/` — server functions (`createServerFn`), Better Auth (`auth.server.ts`, `auth.ts`, `auth-client.ts`), and starter `notes.ts`.
- `src/db/schema.ts` and `migrations/` — Drizzle schema and SQL migrations (accounts, sessions, starter notes).
- `src/components/ui/` and `src/styles.css` — shadcn/ui components and theme styles.
- `src/data/site.ts` — app name and metadata.
- `cloudflare.config.ts` — local Worker bindings for `cf dev` and `cf build`. Automatically binds every key in `propello.json` `env.required` and `env.optional` from `.dev.vars` (keep `.dev.vars` out of Git).
- `propello.json` — declared integrations, env vars, and release steps.
