# Integrations map

Use this as a starting point, then open the package to confirm exact usage.

## Core services

- packages/auth - Better Auth UI and server helpers
- packages/payments - Stripe SDK and billing helpers
- packages/webhooks - Svix helpers for webhook verification
- packages/database - Prisma client with D1 adapter and wrangler workflows
- Infrastructure - Cloudflare Workers via OpenNext (opennextjs-cloudflare)

## Product features

- packages/analytics - Vercel Analytics (Next Third Parties), PostHog
- packages/observability - Sentry + Logtail (BetterStack)
- packages/security - Arcjet + Nosecone security headers
- packages/rate-limit - Upstash Redis + Ratelimit
- packages/collaboration - Liveblocks realtime collaboration
- packages/notifications - Knock in-app notifications
- packages/storage - Vercel Blob storage (or Cloudflare R2 if applicable)
- packages/cms - Basehub CMS
- packages/ai - AI SDK with OpenAI provider
- packages/internationalization - next-international + languine translate script
- packages/feature-flags - flags + Vercel toolbar integration
- packages/seo - schema-dts helpers

## Env starting points

- .env.example files:
  - apps/app, apps/web, apps/api, apps/docs, apps/email
  - packages/cms, packages/database, packages/internationalization
- env.ts and env.d.ts live next to app/package env files
