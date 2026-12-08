# BLACKNET

A responsive, terminal-inspired marketplace **front-end preview** for the BLACKNET concept. The repository started as an empty shell; this implementation is a dependency-free browser app that can be served locally or deployed as a static site.

> **Important — not a production commerce system.** This build does not have a backend, database, secure authentication, admin authorization, Razorpay integration, payment webhooks, recurring billing, email delivery, private product delivery, or real support transmission. It does not take payments or create subscriptions. The local account, support form, and operator catalogue controls are for interface preview only and use browser `localStorage`. Do not put real customer information in them or use this build to sell products.

## Run locally

Any static file server works. For example, with Python 3:

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`. There is no build step and no package installation. Use `Ctrl+C` to stop the server.

The initialization sequence is shown once per browser tab (`sessionStorage`). Use **SKIP INTRO** to bypass it. The top-right effects control disables the decorative animation; `prefers-reduced-motion` is honored by the stylesheet. Catalogue edits and support tickets persist only in that browser. To reset the preview, clear site storage in browser devtools.

## Editing panel defaults

Edit [`panel-config.js`](./panel-config.js) to change the five default panel IDs, names, descriptions, INR purchase prices, availability, and companion-tool checklist copy. The `price` field is the one-time purchase price; do not add a separate renewal price—the app derives the monthly renewal as exactly 50% of `price`.

The local operator preview can also change catalogue values in the browser. Those saved values in `localStorage` take precedence over `panel-config.js` for that browser. To view changed code defaults after saving local edits, clear this site's browser storage or use a fresh browser profile. The config file defines defaults only; it is not a secure production admin system.

## Preview features

- Five seeded Free Fire companion products: `HEADSHOT_LAB`, `SURVIVAL_PROTOCOL`, `BOT_MATCH_PLANNER`, `FAIR_PLAY_GUARD`, and `LOADOUT_INTEL`, with demonstration prices of ₹1,000–₹5,000.
- Free in-browser practice checklists and private session notes for each companion tool. Progress is saved locally and does not connect to Free Fire.
- The products are fair-play guides only: no aim assistance, invulnerability, automated matchmaking, game modification, or report/enforcement evasion.
- Monthly renewal prices are derived from the purchase price at exactly 50%, both in the UI and local catalogue editor. The renewal input is read-only.
- Responsive home, catalogue, product detail, membership terms, account terminal, support channel, and local operator preview.
- Checkout deliberately stops at an explanatory setup-required message. There is no fake payment success state.
- Support requests and preview identity are local-only. The account terminal never claims to have actual purchases or subscriptions.
- Keyboard-accessible navigation, input constraints, a reduced-effects toggle, and decorative matrix canvas.

## Before a real launch

A static preview cannot safely meet the authentication, payment, recurring billing, privacy, or authorization requirements in the project brief. The following work is required before accepting customers:

1. Add a server-rendered application/API and PostgreSQL database (for example, Next.js + Prisma). Add schema migrations and seed the five product rows. Treat client values as untrusted; validate every request on the server.
2. Integrate a maintained identity provider or implement secure server sessions, password hashing, email verification, password reset, CSRF protections, rate limiting, and role checks. Admin authorization must be enforced server-side; never use a hidden route or browser flag as access control.
3. Configure Razorpay using its current documented subscription/recurring workflow and supported payment methods. Keep all secret keys in server-only environment variables. Create payment orders/subscriptions on the server, verify signatures, validate webhook signatures, persist idempotency/event records, and grant access only after trusted server-side verification. Never store card or UPI credentials.
4. Enforce the renewal formula on the server (`renewal = purchase price × 0.50`) and persist the amount/currency used for each authorized subscription. Obtain explicit customer consent, communicate the amount/frequency, implement reminders/retry/cancellation/expiry, and test the full lifecycle in Razorpay test mode before enabling live mode.
5. Add transactional orders, payment records, entitlements, audit logs, private delivery, email notifications, support-ticket persistence, backup/restore, monitoring, and a reviewed refund/cancellation policy. Revoke or suspend entitlement based on verified subscription state.
6. Add `.env.example` with no secrets, CI tests for pricing and webhook idempotency, database migration/deployment instructions, and production security review. Document each provider credential and webhook URL using the provider's current official docs.

### Configuration

There are intentionally **no payment or database environment variables** in this front-end preview, because no such integration is implemented. It must not be described as connected to Razorpay, PostgreSQL, Vercel, or a live authentication service. Static hosting is sufficient to view the preview, but static hosting is not sufficient to operate the requested production marketplace.
