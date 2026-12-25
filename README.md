# Dilkhush

Build a birthday card at /create/birthday, try the fictional sample at /demo, or open / for the landing page. The six steps produce JSON. The same Player runs previews and unlocked cards. The recipient does not need an account.

## Local setup

Use Node 24 and PowerShell outside synced folders. Run the following from the repository root. Keep AGENTS.md intact. This checkout uses Next.js 16.5.1. Check node_modules/next/dist/docs before changing routes.

```powershell
Set-Location C:\dev\dilkhush
npm install
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Open http://localhost:3000. The demo and wizard work without credentials up to saving. For a fresh Supabase project run [schema.sql](supabase/schema.sql) once in its SQL Editor. It sets up the private photos bucket, surprises, and rate limits. The connected Mumbai project already has both migrations. Do not add public RLS policies. Put the project URL and server credential in the local file. Never commit this file or put secret values in chat. Restart after changes.

Run `npm run lint` and `npm run build`, then `npm start` for a production check. The build downloads fonts. For local payment tests follow [the checkout guide](docs/payments.md). See [deployment](docs/deployment.md) and [security review](docs/security-review.md).

## Configuration

Use .env.local locally and Netlify project environment variables when deployed. Public variables are compiled at build time. Rebuild after changing them. Keep runtime values accessible to Functions. Restrict live secrets to the production context.

| Name | Exposure | Purpose |
| --- | --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Public | Project API URL |
| SUPABASE_URL | Server, optional | Runtime URL override for isolated tests. Leave empty normally |
| SUPABASE_SERVICE_ROLE_KEY | Secret | Server-only Supabase secret or service-role key |
| NEXT_PUBLIC_RAZORPAY_KEY_ID | Public | Checkout key ID for the selected mode |
| RAZORPAY_KEY_SECRET | Secret | Server key for orders and callback verification |
| RAZORPAY_WEBHOOK_SECRET | Secret | Separate signing secret configured for this endpoint |
| PRICE_PAISE | Server | Integer INR subunits, at least 100 |
| NEXT_PUBLIC_PRICE_DISPLAY | Public | Matching price with ₹ prefix, no grouping commas, at most two decimals |
| NEXT_PUBLIC_SUPPORT_EMAIL | Public | Working support and abuse mailbox |
| NEXT_PUBLIC_SITE_URL | Public | Canonical HTTPS origin for sitemap and robots |
| TRUST_NETLIFY_IP | Server | Set to true only behind Netlify, leave unset locally |

No anonymous Supabase key is needed. The server reads the owner cookie and signs authorized photo URLs for one hour. Buyers can edit an unpaid card and only update photos after payment. Recipient paths use /s/ followed by the card ID. Owner previews use /preview/ followed by that ID.

## Add a template

1. Add the template name to the Zod discriminator in lib/types.ts. Extend the data schema and draft validation if the occasion needs new fields. Retain old schemas for saved cards.
2. Define a list beside lib/templates/birthday-candles.ts. Each entry supplies an id, Component and optional shouldShow(data). Scenes receive data and onNext. The last scene calls onNext to restart. Register the list in components/player/Player.tsx.
3. Add the occasion wizard under app/create, reuse the save helper and register an original sample. Test optional scenes, keyboard navigation, reduced motion, long names, photo edits and mobile layouts. Update occasion-specific sharing copy and metadata.
4. Optional original art goes in public/images as cake-chocolate.png, cake-vanilla.png, cake-strawberry.png and bear.png. Supply licensed audio only in public/audio/bg.mp3 and pop.mp3. Missing files use CSS, SVG and silence.

## Limits and recovery

- The owner cookie lasts up to a year. Clearing it or using a different browser removes editing access. Save the paid link separately. No email recovery is configured. Anyone with the recipient link can view and forward it.
- Drafts live on this device. Large photos may exceed localStorage capacity. A warning means the latest draft may be lost on reload. Server edits load from the saved version and are not autosaved.
- Each image starts at up to 8 MiB, is resized to 1200px width at most and must fit in 2 MiB. At five photos, save a removal before adding a replacement. Interrupted uploads can leave unused files. Review the bucket before removing any orphan.
- Database counters use fixed windows per network address. Creation allows 12 per hour, upload 30 per 10 minutes, order 8 per 10 minutes, status 90 per minute, edits 30 and verification 15 per 10 minutes. Missing trusted address means one shared bucket. Expired rows are pruned on later requests. Shared networks can reach a limit together.
- No automatic expiry for saved cards. Handle deletion requests manually, including storage objects. Signed URLs can remain usable until expiry. Revisit retention before accepting real data.
- Preview pricing and the server price must agree. Avoid changing prices or keys while orders are pending. Only verified captured payments unlock links. Keep test records separate from production.
