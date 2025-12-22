# Workspace map

## Top-level

- apps/ - deployable apps and tooling entrypoints
- packages/ - shared domain packages used across apps
- docs/ - Geistdocs template app (not in pnpm workspace)
- package.json, pnpm-workspace.yaml, turbo.json - root scripts and task graph

## Root scripts (package.json)

- pnpm dev - turbo dev
- pnpm build - turbo build
- pnpm test - turbo test
- pnpm check - ultracite check
- pnpm fix - ultracite fix
- pnpm migrate - prisma format/generate/db push in packages/database
- pnpm analyze, pnpm translate, pnpm boundaries - repo-wide tasks

## Apps

| App | Path | Dev command | Port | Notes |
| --- | --- | --- | --- | --- |
| app | apps/app | pnpm -C apps/app dev | 3000 | Next.js on Cloudflare Workers (OpenNext) |
| web | apps/web | pnpm -C apps/web dev | 3001 | Marketing site; Next.js on Cloudflare Workers |
| api | apps/api | pnpm -C apps/api dev | 3002 | Next.js API app; Next.js on Cloudflare Workers |
| email | apps/email | pnpm -C apps/email dev | 3003 | React Email preview server |
| docs | apps/docs | pnpm -C apps/docs dev | 3004 | Mintlify docs content (.mdx) |
| studio | apps/studio | pnpm -C apps/studio dev | 3005 | Prisma Studio for D1/SQLite schema |
| storybook | apps/storybook | pnpm -C apps/storybook dev | 6006 | Storybook for design-system components |

## Shared config and infra hints

- Typed env: most apps/packages have env.ts and env.d.ts next to .env.example
- Cloudflare/OpenNext: apps/app, apps/web, and apps/api use `opennextjs-cloudflare` and `wrangler.jsonc`
- Database schema: packages/database/prisma/schema.prisma (D1 adapter)
- Auth: packages/auth uses `better-auth`
