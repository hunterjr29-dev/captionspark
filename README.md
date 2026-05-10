# CaptionSpark — MVP

A minimal AI micro‑SaaS for generating social captions & hashtags.

## Features
- Next.js + TypeScript + Tailwind
- Email magic link auth (NextAuth)
- OpenAI-based caption generator (server-side)
- Stripe Checkout for subscriptions
- Simple billing lookup via Stripe API
- Stripe webhook endpoint stub

## Local setup

1. Clone repo and install dependencies
   npm install

2. Copy env
   cp .env.example .env.local

3. Set environment variables in `.env.local`:
   - OPENAI_API_KEY: your OpenAI API key
   - STRIPE_SECRET_KEY: your Stripe secret key
   - STRIPE_WEBHOOK_SECRET: (for production webhook verification)
   - DEFAULT_PRICE_ID: optional, e.g., price_...
   - NEXTAUTH_URL: e.g., http://localhost:3000
   - NEXTAUTH_SECRET: random secret
   - SMTP_URL: SMTP connection string for sending magic links (e.g., smtp://user:pass@smtp.mailgun.org:587)
   - EMAIL_FROM: from address
   - PORT: optional

4. Run locally
   npm run dev
   Visit http://localhost:3000

## Stripe setup
- Create two Prices (Starter, Pro) in Stripe and set their price IDs in env or use the default placeholders used in the sample links.
- Configure a webhook in the Stripe dashboard pointing to `{YOUR_URL}/api/stripe/webhook` and set the webhook signing secret to STRIPE_WEBHOOK_SECRET.

## Deployment (Vercel)
- Create a Vercel project from this repo.
- Add the env vars to Vercel project settings.
- Deploy.

## Next steps / Improvements
- Store users and subscription status in a database (Prisma + Postgres) and sync via webhook.
- Add usage limits and enforcement.
- Add trials, invoices, proration handling, and cancellation UI.
- Improve UX and marketing copy.
