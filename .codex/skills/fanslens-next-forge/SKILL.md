---
name: fanslens-next-forge
description: Guide for working in the fanslens-app monorepo (next-forge-based Turborepo with multiple Next.js apps on Cloudflare Workers and shared packages). Use when you need to navigate apps/* or packages/*, add features to app/web/api/docs/email/storybook/studio, update shared integrations (Better Auth, Stripe, analytics, etc.), or run repo-wide scripts (dev/build/test/check/fix).
---

# Fanslens Next Forge

## Overview

Orient quickly in this repo, pick the right app/package for the task, and apply the standard dev workflow. The repo is optimized for Cloudflare Workers using OpenNext. Auth is handled by Better Auth.

## Quick workflow

1) Identify scope: app-specific change vs shared package change.  
2) Locate the target area:
   - UI/routes: `apps/<app>/app`.
   - Shared logic: `packages/<package>`.
3) Check env requirements:
   - Start from the nearest `.env.example` and `env.ts`.
4) Run the minimal command:
   - Root: `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm check`, `pnpm fix`.
   - App: `pnpm -C apps/<app> dev` (runs `wrangler dev` via OpenNext).
5) Validate:
   - Run the relevant app or targeted tests before widening scope.

## Decision cues

- Marketing content -> `apps/web`  
- Product UI and authenticated app -> `apps/app`  
- API routes, webhooks, payments -> `apps/api` + `packages/payments` or `packages/webhooks`  
- Email templates or previews -> `packages/email` + `apps/email`  
- Docs content -> `apps/docs`  
- Shared UI/config -> `packages/design-system`, `packages/next-config`, `packages/typescript-config`  
- Vendor-specific features -> use `references/integrations.md`

## References

- `references/workspace-map.md` - repo layout, Cloudflare setup, and common scripts.  
- `references/integrations.md` - Better Auth, Stripe, D1, and Cloudflare mapping.
