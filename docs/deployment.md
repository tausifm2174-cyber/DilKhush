# Launch guide

## Host and build

Start with Netlify Free. Netlify explicitly allows [commercial projects](https://www.netlify.com/blog/introducing-netlify-free-plan/) and provides a managed [Next.js adapter](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/). Check [current quotas](https://www.netlify.com/pricing/) before launch. Exhausting the free allowance can pause all links. Monitor bandwidth, function use, build usage, Supabase storage, egress and project health. Keep automatic paid upgrades off. Do not promise continuous availability on free plans.

1. Sign in to Netlify and select Add new project → Import an existing project → GitHub. Authorize only the intended repository. Select tausifm2174-cyber/DilKhush and main. Use a test project first.
2. Leave base directory at repository root, build with `npm run build`, publish .next and use Node 24. The checked-in netlify.toml records those settings. Leave the framework adapter automatic. Do not enable static export.
3. Under Project configuration → Environment variables enter the [README variables](../README.md#configuration). Use the UI for secrets. Public values need Builds. Runtime values need Functions. Use all scopes where separate scopes are unavailable. Keep production credentials away from branch and preview builds. See [Netlify environment settings](https://docs.netlify.com/build/environment-variables/overview/).
4. Set TRUST_NETLIFY_IP to true only on Netlify. Confirm the platform supplies and overwrites x-nf-client-connection-ip. Compare counters on Wi-Fi and mobile data without recording raw addresses. If the header is absent the shared limit protects the database but may affect all customers. Never trust arbitrary forwarding headers.
5. Set NEXT_PUBLIC_SITE_URL to the HTTPS site origin and redeploy. Verify /demo, /create/birthday, /robots.txt, /sitemap.xml, a private preview and a locked link. Check response HTML for personal data and ensure previews are not shared through caches.
6. After purchasing and checking the name, use Domain management → Add a domain. Make www primary if using external DNS. Set the www CNAME to the assigned Netlify hostname. Use the dashboard-provided ALIAS, ANAME, flattened CNAME or A record for the apex. Preserve mail records. Verify HTTPS and canonical redirects. Update the site URL and webhook to the final origin. See [DNS instructions](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/).

## Payment release

Start with a separate test site, test Supabase project and Razorpay Test Mode. Follow [checkout testing](payments.md). Never mark real purchases paid in the database. For a controlled access test use a fictional row in a disposable test database only. A webhook test must use a fresh unpaid row.

Complete KYC and merchant approval. Keep staging on test credentials and provision a clean production database with the same SQL. In Live Mode create the live key pair and a separate webhook at https://YOUR-DOMAIN/api/razorpay/webhook for payment.captured and order.paid. Store its signing secret separately. Change the three Razorpay settings together in the production context. Confirm the INR display and paise, deploy and verify delivery. Keep unconfirmed orders and their endpoint available during any transition. Stop new checkouts if delivery fails. Reconcile captured orders in Razorpay and retry signed deliveries. Never unlock from a browser success message.

## Before accepting customers

- [ ] Confirm the domain, social handles and trademark availability with IP India. Fill the operator placeholder. Get qualified legal review of all three drafts, consent, minors, grievance procedures, deletion and refunds. Check GST and business registration with a CA.
- [ ] Configure a monitored support address. Test reporting, deletion requests, payment issues and recovery when a cookie is lost.
- [ ] Complete a full test purchase with photos. Confirm locked HTML lacks names and letters, an unrelated browser cannot preview, webhook retries are harmless and the paid link plays after reload. Check post-payment photo edits.
- [ ] Test on a real iPhone and Android phone with cellular data, touch, long letters, reduced motion and muted audio. Test one, four and six notes, absent and five photos, an interrupted upload, checkout dismissal and a delayed webhook.
- [ ] Check deployment logs for errors without logging secrets, payloads or private links. Confirm RLS, bucket privacy, 429 handling, price validation and HTTPS cookies.
- [ ] Keep encrypted off-site backups of Postgres and a separate private copy of photo objects. Schedule regular exports, restrict access, set a deletion schedule and rehearse restoration into an isolated database. Verify the current free plan backup options before relying on them.
- [ ] Recheck host quotas and test alerts. Verify production credentials and merchant details privately. Do not run a real charge without the founder’s authorization.
