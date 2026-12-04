# Propello TanStack Start app starter

A TanStack Start app for Cloudflare Workers with React, Tailwind CSS, shadcn/ui, and email and password sign-in with Better Auth. A signed-in dashboard demonstrates storing private notes in D1 with Drizzle ORM.

## Run locally

Use Node.js 22.23.5 or newer and pnpm 12.26.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The dev command applies the migrations to a local D1 database and creates an `AUTH_SECRET` in `.dev.vars` if needed. Open the local URL printed by the dev server, create an account, and add a note from the dashboard. Local development requires no Cloudflare account or credentials.

## Customize the app

- Edit routes in `src/routes/`, app metadata in `src/data/site.ts`, and theme styles in `src/styles.css`.
- Edit the database schema in `src/db/schema.ts`. Run `pnpm db:generate` to generate a migration and `pnpm db:migrate:local` to apply it locally.
- Use `cloudflare.config.ts` for local Worker bindings and `propello.json` for Propello integrations and release steps.

## Verify changes

```sh
pnpm typecheck
pnpm test
pnpm build
```

## License

This starter is available under the [MIT License](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the shadcn/ui components.
