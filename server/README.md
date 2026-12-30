# INVAXIOM PayPal Business Verification & Fulfillment Server

This lightweight zero-dependency Python 3 server handles **server-side PayPal Business Orders v2 payment creation, capture verification, webhook validation, receipt issuance, SHA-256 frozen artifact delivery, and privacy-conscious conversion analytics** for `bradcoreos.com/beta/`.

Because GitHub Pages (`bradcoreos.com`) hosts static files only, live PayPal Business payment verification and private release downloads must run on a secured backend host (for example Cloud Run, Fly.io, Render, or a private VPS behind TLS).

## Required Environment Variables (Founder Authorization)

Never commit credentials into Git or frontend HTML/JS. Set these environment variables on your fulfillment host:

```bash
export PAYPAL_ENV="live"                      # or "sandbox" while testing
export PAYPAL_CLIENT_ID="<PayPal Business App Client ID>"
export PAYPAL_CLIENT_SECRET="<PayPal Business App Secret>"
export PAYPAL_WEBHOOK_ID="<PayPal Webhook ID for PAYMENT.CAPTURE.*>"
export FULFILLMENT_SIGNING_KEY="<32+ char random secret for download tokens>"
export RELEASE_MANIFEST_PATH="/srv/invaxiom/release_manifest.json"
export INVAXIOM_ORDERS_DB="/srv/invaxiom/orders.sqlite3"
export INVAXIOM_CORS_ORIGIN="https://bradcoreos.com"
```

## Activation Checklist

1. Create a REST App in your **PayPal Business Developer Dashboard** and configure a webhook pointing to `https://<your-fulfillment-host>/api/paypal/webhook` for `PAYMENT.CAPTURE.COMPLETED`, `PAYMENT.CAPTURE.REFUNDED`, and `PAYMENT.CAPTURE.REVERSED`.
2. Copy `release_manifest.example.json` to a private server path, place your frozen, approved release ZIPs outside the public web root, and fill in each file's exact `sha256` hash (`sha256sum <file>`).
3. Start `python3 server/paypal_fulfillment_server.py` behind HTTPS.
4. Set `<meta name="invaxiom-api-base" content="https://<your-fulfillment-host>">` in `beta/index.html` and `beta/onboarding.html` (and update the CSP `connect-src` directive to include that exact HTTPS origin).

## Running Automated Security & Verification Tests

```bash
python3 -m unittest server/test_paypal_fulfillment.py -v
```
