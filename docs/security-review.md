# Security and quality review

Line numbers refer to 2e7ef84. This is a code and local test review. A live merchant transaction and production host checks remain required.

## Critical

No critical findings. Only app/api/razorpay/webhook/route.ts:35 writes paid. It checks the raw body, HMAC, INR, amount, captured status, matching stored order and unpaid state. lib/payment.ts:19–25 rejects malformed signatures before constant-time comparison. A callback signature never authorizes access.

## High

1. components/wizard/save.ts:17 and app/api/surprises/[id]/route.ts:19 removed saved photos before replacements finished. A network error could lose an existing memory. Upload additions first. At the five-file cap require an explicit removal save before adding more.
2. app/api/surprises/route.ts:7, [id]/photos/route.ts:12, [id]/order/route.ts:6 and [id]/status/route.ts:3 under app/api/surprises lacked throttling. Public creation can consume storage and order traffic can consume merchant capacity. Apply database counters in 4.14 before launch.

## Medium

- app/api/razorpay/webhook/route.ts:20–21 trusted Content-Length for the memory limit. Bound the stream before decoding, including chunked requests.
- app/preview/[id]/page.tsx:20 and lib/payment.ts:9 read independent prices. Reject checkout on a display mismatch. Keep the price stable while orders are outstanding.
- components/wizard/Wizard.tsx:49 can hit localStorage quotas with large files. Warn on failure. A stale draft can remain on a shared device. Clear site data only after saving any paid links.
- app/api/surprises/[id]/photos/route.ts:24–29 uses separate storage and database calls. A failure during cleanup can leave an orphan. Reconcile the private bucket against uploads during maintenance. Signature bytes check type, not full image integrity.

## Low

- components/player/scenes/finale.css:3 layers both bear images. Select the SVG only on failure.
- components/player/scenes/BalloonsScene.tsx:19 leaves blank space after every note opens. Keep notes accessible without scrolling past a blank grid.
- components/player/Player.tsx:22 indicates progress but keyboard focus can leave the active scene. Focus the incoming scene for keyboard and screen reader users.

## Evidence

- No service key, webhook secret or Razorpay secret identifiers matched compiled browser JS. Only .env.example is tracked. lib/supabase-server.ts:8–9 and lib/payment.ts:14–15 are server-only. Repeat the bundle check on the configured deployment.
- app/s/[id]/page.tsx checks paid before loading content. The second query also filters paid. Owner routes query by ID and 32-character random cookie. Public IDs are 10 nanoid characters. Locked and unauthorized HTML tests used a unique fictional name.
- API bodies, IDs and file types use Zod. Create rejects photo paths. PATCH checks the owner’s uploaded paths. Uploads cap at five with revision checks, 2 MiB and JPEG, PNG or WebP magic bytes. RLS and private bucket settings were verified on the connected project.
- Reviewed async handlers, playback failures, animation cleanup, keyboard focus, form labels and reduced motion. Tested browser widths 360, 390 and 768. White on #b02e52 exceeds 4.5:1. Repeat on physical devices with screen readers before launch.
