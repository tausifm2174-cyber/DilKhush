# Testing checkout

Use a separate test database. In Razorpay Test Mode generate a test key pair. Put its ID in NEXT_PUBLIC_RAZORPAY_KEY_ID and its secret in RAZORPAY_KEY_SECRET in .env.local. Set PRICE_PAISE in integer paise and NEXT_PUBLIC_PRICE_DISPLAY to the same rupee amount. Restart Next after changes.

Run npm run dev. With an existing HTTPS tunnel such as ngrok, run `ngrok http 3000`. Expose only a test instance with fictional data. In Razorpay Test Mode open Account & Settings → Webhooks → Add New Webhook. Use the tunnel HTTPS address followed by /api/razorpay/webhook. Select payment.captured and order.paid. Set a separate private signing secret in the dashboard and put that same value in RAZORPAY_WEBHOOK_SECRET. Never use the API secret for this field. Update the URL if the tunnel changes.

Create a card, copy the preview ID, and check /s/ID in another browser before paying. Complete a test checkout and check webhook delivery returns 200. The preview should show sharing controls, and the second browser should now play the card. Retry the event and confirm paid_at stays unchanged. Stop the tunnel after testing.

[Checkout guide](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) · [Webhook signatures](https://razorpay.com/docs/webhooks/validate-test/)
