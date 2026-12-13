# AGENTS.md

## PRODUCT
Dilkhush is a website where people create personalised, interactive surprise cards (birthday first, more occasions later) and share them through a private link. The buyer completes a guided wizard, previews the result for free, pays once, and then receives a shareable link. The recipient opens the link on their phone and watches an animated, scene-by-scene experience inside a phone-shaped frame.

## BRAND
- **Name:** Dilkhush (always spelled exactly "Dilkhush", capital D, no other spelling variants anywhere in the code or copy).
- **Tone:** Warm, friendly, heartfelt, simple English. Occasional Hindi-flavoured words are fine, but all instructions and labels must stay easy to understand for everyone.
- **Working tagline:** `"Surprises that make hearts happy"` (may change later; keep it in one single constant so it is easy to update).
- **Centralized constants:** Keep brand name, tagline, and support email in one file (`lib/brand.ts`) and import them everywhere instead of hard-coding them.

## STACK
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- canvas-confetti
- Supabase (Postgres + Storage)
- Razorpay
- zod
- nanoid

## ARCHITECTURE RULES
1. **Template + data:** Every surprise is a JSON object (template name + data). One Player component renders any surprise from its JSON. Adding a new occasion means adding a new scene list, not a new app.
2. **Mobile first:** Design at 360px width first, then scale up. Most recipients open links on phones.
3. **Server-only secrets:** Secrets (Supabase service-role key, Razorpay key secret, webhook secret) are used only in server code and read from environment variables. Never import them in client components, never log them, never hard-code them.
4. **Server-verified payments:** A surprise is unlocked only when the server has verified a Razorpay webhook. The browser can never mark a surprise as paid.
5. **Input validation:** Never trust client input: validate every API input with `zod` on the server.
6. **Originality:** Do not copy text, images, layouts, or branding from any existing website.

## WORKFLOW RULES
- Work on one task at a time. Keep files small and focused.
- After each task, list the files changed and tell the user how to test it.
- Ask before installing any package not listed above.
- Never create or print real secret values; use placeholder names in a `.env.example` file.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
