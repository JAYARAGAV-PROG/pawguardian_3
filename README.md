# PawGuardian Web — Ready-to-run (VS Code)

**Stack**: Next.js (App Router, TypeScript), Tailwind, Framer Motion, NextAuth (Credentials, JWT), Prisma (SQLite), Stripe (optional), Leaflet + OpenStreetMap (free map).

## Run locally (no changes needed)
```bash
npm i
npm run prisma:migrate
npm run dev
# open http://localhost:3000
```

> Payments are disabled by default so you won't hit errors. To enable real payments:
1) Set `NEXT_PUBLIC_STRIPE_ENABLED=1` in `.env`
2) Fill `STRIPE_SECRET_KEY`, `STRIPE_PRICE_BASIC`, `STRIPE_WEBHOOK_SECRET`
3) Restart the dev server
4) Use Stripe test mode or live mode as needed

## Accounts
- Sign up at `/sign-up`
- Sign in at `/sign-in`

## Maps (free)
- Visit `/map` for the OpenStreetMap-based outbreak visualization.

## Notes
- DB uses local SQLite at `./prisma/dev.db` for zero setup.
- Cursor ripple & colorful transitions are enabled globally.
- TypeScript strict mode; Tailwind configured.
