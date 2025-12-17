# TODO: Cloudflare Workers Migration

## Cron Jobs (from apps/api/vercel.json)

The following cron job was previously configured in Vercel and needs to be migrated to Cloudflare Workers scheduled triggers:

### Keep-Alive Cron
- **Path**: `/cron/keep-alive`
- **Schedule**: `0 1 * * *` (Daily at 1:00 AM UTC)

### Migration Steps:
1. Add a `triggers` section to `wrangler.jsonc`:
   ```jsonc
   "triggers": {
     "crons": ["0 1 * * *"]
   }
   ```

2. Implement a `scheduled` handler in your worker code:
   ```typescript
   export default {
     async scheduled(event, env, ctx) {
       // Call your keep-alive endpoint logic
     }
   } satisfies ExportedHandler<CloudflareEnv>;
   ```

3. For OpenNext, you may need to configure this differently.
   See: https://opennext.js.org/cloudflare/cron

## Environment Variables

Configure your environment variables in `wrangler.jsonc`:

```jsonc
{
  "vars": {
    "NEXT_PUBLIC_APP_URL": "https://your-app.workers.dev",
    // Add other NEXT_PUBLIC_* variables here
  }
}
```

For secrets (API keys, tokens), use Wrangler CLI:
```bash
wrangler secret put CLERK_SECRET_KEY
wrangler secret put DATABASE_URL
# etc.
```

Refer to `.env.example` files in each app for the list of required environment variables.
