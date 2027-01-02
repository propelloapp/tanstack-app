# tanstack-app

TanStack Start web app on Cloudflare Workers with React 19, Tailwind CSS, shadcn/ui, D1 through Drizzle ORM, and email-and-password sign-in via Better Auth. Ships with a starter notes feature to replace.

## Scripts

- `pnpm dev` — apply local D1 migrations, ensure a local dev secret, and run `cf dev`
- `pnpm typecheck` — regenerate Worker `Env` types (`cf workers types`, `scripts/env-types.ts`) and run `tsc -p .`
- `pnpm test` — run Vitest (`vitest run`) on `test/`, with a fresh local D1 built from `migrations/` and placeholder values for required env vars and secrets. Add other bindings a test needs, such as R2 or a rate limit, in `vitest.config.ts`
- `pnpm build` — build for Cloudflare with `cf build`
- `pnpm db:generate` — generate a Drizzle SQL migration into `migrations/`
- `pnpm db:migrate:local` — apply `migrations/` to the local D1 database

Run `pnpm typecheck` after editing `propello.json` or `cloudflare.config.ts` to refresh `Env` types. Keys in `env.optional` can be `undefined`.

## Preview origin and sign-in

- Open the private URL from `get_preview_url` to test sign-in, session cookies, and redirects. The sandbox's localhost port is for direct development and health checks.
- Keep browser API calls and in-app redirects relative. For absolute URLs, use the server's request origin. `src/server.ts` restores the browser-facing URL before TanStack Start handles the request, so Better Auth, server functions, and page metadata use the same origin.
- Register exact OAuth callback URLs for the preview and published domains with the provider. For preview, use `new URL(preview.url).origin` plus the callback path. The preview link's `?pt=` grants access to the preview, so keep it out of callback URLs and app configuration. Open the private preview link in the browser before starting OAuth.
- Keep the preview adapter development-only. Propello's proxy sets `x-propello-preview-origin` and marks matching browser origins that it translates with `x-propello-original-origin`. Published Workers use the Cloudflare request URL. Leave Better Auth's origin checks enabled.

## Layout

- `src/routes/` — file routes; signed-in pages under `src/routes/_app/` (guarded by `_app.tsx`), admin pages under `src/routes/_admin/`, Better Auth handler under `src/routes/api/auth/`.
- `src/lib/` — server functions (`createServerFn`), Better Auth (`auth.server.ts`, `auth.ts`, `auth-client.ts`), and the note service (`notes.ts`, `note-store.server.ts`).
- `src/db/schema.ts` and `migrations/` — Drizzle schema and SQL migrations (accounts, sessions, starter notes).
- `src/components/ui/` and `src/styles.css` — shadcn/ui components and theme styles.
- `src/data/site.ts` — app identity, and operator details. Replace the sample branding here and in `public/favicon.svg` and `public/jotbook.webp` when adapting the starter. Review Privacy and Terms for the actual app.
- `src/components/auth-form.tsx` — shared email/password form for sign-up and sign-in. Accounts belong to this app alone.
- `cloudflare.config.ts` — local Worker bindings for `cf dev` and `cf build`. Automatically binds every key in `propello.json` `env.required` and `env.optional` from `.dev.vars` (keep `.dev.vars` out of Git).
- `propello.json` — declared integrations, env vars, and release steps.

## Conventions

- Start every server function or server route that touches someone's data with `const userId = await currentUserId()` (from `@/lib/auth`), then filter by `userId`. The `_app.tsx` guard protects the page only; anyone can call a server function by URL.
- Validate server function input with `.validator(…)`, as in `src/lib/notes.ts`.
- Extend Better Auth in `src/lib/auth.server.ts` (its plugins add OAuth, magic links, and organizations) instead of building sign-in, sessions, or password storage.
- Read secrets from `env` (`cloudflare:workers`) in server functions, server routes, and `.server.ts` files only. Components and `VITE_` variables end up in the browser.
- To change the database: edit `src/db/schema.ts`, run `pnpm db:generate`, read the new SQL in `migrations/`, and commit both with the code that uses them. `pnpm dev` applies migrations locally.
- Give every column with `.references()` an index: `index("…").on(table.column)`. A unique index or primary key also counts.
- Every release runs `pnpm test` first, and stops if a test fails or there are none. Fix the cause: don't delete or skip the test. Change a test only when you changed what it covers on purpose, such as replacing the starter notes (`test/db.test.ts`).
- Add a test in `test/` for important new behavior, such as who can see or change someone's data. Tests can't import files that use `createServerFn`: put the logic in a function that takes `userId`, in its own file, and test that.
