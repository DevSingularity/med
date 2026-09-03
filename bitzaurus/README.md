# BitZaurus for Brokers

Production-ready partner / tenant portal for BitZaurus — including marketing landing page, documentation hub, tenant registration, sign-in and a mock-authenticated tenant console.

## Stack

- Vite + React 19 + TypeScript
- TanStack Start (file-based routing)
- Tailwind CSS v4
- Zustand-free lightweight context (`src/lib/auth.tsx`) for mock session state
- All data is mocked in-memory + localStorage — ready to be swapped for real Cascade APIs.

## Run

```
bun install
bun run dev
```

Open http://localhost:8080.

## Demo credentials

```
email:    demo@bitzaurus.com
password: demo1234
```

You can also `/register` — the multi-step form will create a mock tenant and sign you in.

## Routes

Public:
- `/` marketing landing page (broker proposal)
- `/pricing` partner pricing (indicative)
- `/docs` documentation hub with 10 seeded articles
- `/docs/:slug` markdown-style articles with copyable code blocks
- `/signin` tenant sign-in
- `/register` 4-step tenant application
- `/status` API status placeholder
- `/sitemap.xml`, `/robots.txt`

Authenticated tenant console (protected — redirects to `/signin`):
- `/app` dashboard with float, usage and webhook health
- `/app/keys` API keys — create / reveal / revoke
- `/app/webhooks` endpoint URL, signing secret, delivery log
- `/app/float` balance, top-up, ledger
- `/app/markets` list + create events (mock)
- `/app/docs` docs deep-links with signed-in state
- `/app/settings` org profile, funding mode, broker preference

## Where to plug in a real backend

- Replace `src/lib/auth.tsx` with a real auth client (Supabase, Auth.js, etc.).
- Replace the mocked in-component state on `/app/*` pages with typed fetches to the Cascade tenant API.
- Webhook signing secret + delivery log page (`/app/webhooks`) already assumes an HMAC-signed shape.
