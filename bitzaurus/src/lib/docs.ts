export type DocArticle = {
  slug: string;
  title: string;
  section: string;
  summary: string;
  body: string; // simple markdown-ish
};

export const DOC_SECTIONS = [
  "Get started",
  "API",
  "Money & ops",
  "Reference",
];

export const DOCS: DocArticle[] = [
  {
    slug: "overview",
    section: "Get started",
    title: "Overview",
    summary: "What Cascade is and how brokers use it.",
    body: `# Overview

BitZaurus **Cascade** is a prediction-market engine that turns any news event into a priced, executable index. Brokers and platforms integrate Cascade to offer their users markets on elections, macro prints, earnings, sports, or any resolvable question — without operating market-making, event resolution, or settlement themselves.

## Who this is for
- Established brokers who want to add prediction markets to an existing trading UI (**Index / API License**).
- Platforms that want a full white-labelled experience powered by BitZaurus (**Hosted Platform**).

## Core model
- **Tenants** own the end-user relationship: identity, custody, deposits, withdrawals, payouts.
- **BitZaurus** operates the omnibus broker accounts, executes trades, computes NAV, and resolves events.
- Money flows through a **float** (prepaid balance) or **transfer mode** (pay per trade on crypto rails).

BitZaurus is itself tenant #1 — the reference implementation runs on the same APIs you'll use.`,
  },
  {
    slug: "quickstart",
    section: "Get started",
    title: "Quickstart",
    summary: "Register, get an API key, create your first event in ten minutes.",
    body: `# Quickstart

## 1. Register
Apply at [/register](/register). We issue a sandbox key immediately and a production key after review.

## 2. Set your API key
\`\`\`bash
export BZ_API_KEY="sk_test_bz_..."
\`\`\`

## 3. Create your first event
\`\`\`bash
curl https://api.bitzaurus.com/v1/events \\
  -H "Authorization: Bearer $BZ_API_KEY" \\
  -H "Idempotency-Key: evt_demo_1" \\
  -d '{
    "slug": "sample-event",
    "question": "Will BTC close above $80k on Dec 31?",
    "resolves_at": "2025-12-31T23:59:00Z",
    "outcomes": ["yes", "no"]
  }'
\`\`\`

## 4. Buy a position
\`\`\`bash
curl https://api.bitzaurus.com/v1/buy \\
  -H "Authorization: Bearer $BZ_API_KEY" \\
  -H "Idempotency-Key: buy_demo_1" \\
  -d '{ "event": "sample-event", "outcome": "yes", "usd": 100 }'
\`\`\`

## 5. Listen for webhooks
Configure a webhook URL in the console — we'll POST signed \`trade.filled\` and \`event.resolved\` events.`,
  },
  {
    slug: "authentication",
    section: "API",
    title: "Authentication",
    summary: "Tenant API keys, scopes, and rotation.",
    body: `# Authentication

All requests use a bearer token in the \`Authorization\` header.

\`\`\`http
Authorization: Bearer sk_live_bz_...
\`\`\`

## Scopes
| Scope | Grants |
| --- | --- |
| \`read\` | List events, markets, trades, float balance |
| \`trade\` | Create buy/sell orders, preview quotes |
| \`admin\` | Rotate keys, manage webhooks, close events |

Create scoped keys from the [console](/app/keys). Never expose \`admin\` keys client-side.`,
  },
  {
    slug: "events-markets",
    section: "API",
    title: "Events & markets",
    summary: "Create events, list markets, fetch NAV.",
    body: `# Events & markets

## Create an event
\`POST /v1/events\` — see [Quickstart](/docs/quickstart).

## List markets
\`\`\`bash
curl https://api.bitzaurus.com/v1/markets?event=sample-event \\
  -H "Authorization: Bearer $BZ_API_KEY"
\`\`\`

Response includes bid/ask, last, and 24h volume per outcome.

## Fetch NAV
\`\`\`bash
curl https://api.bitzaurus.com/v1/nav?event=sample-event \\
  -H "Authorization: Bearer $BZ_API_KEY"
\`\`\``,
  },
  {
    slug: "trading",
    section: "API",
    title: "Trading",
    summary: "Buy, sell, preview, and idempotency.",
    body: `# Trading

## Preview a trade (no execution)
\`\`\`bash
curl https://api.bitzaurus.com/v1/preview \\
  -H "Authorization: Bearer $BZ_API_KEY" \\
  -d '{ "event": "sample-event", "outcome": "yes", "usd": 500 }'
\`\`\`

## Buy
\`\`\`bash
curl https://api.bitzaurus.com/v1/buy \\
  -H "Authorization: Bearer $BZ_API_KEY" \\
  -H "Idempotency-Key: uniq_1" \\
  -d '{ "event": "sample-event", "outcome": "yes", "usd": 500 }'
\`\`\`

## Idempotency
Always send a unique \`Idempotency-Key\` header. Retried requests with the same key return the original result — safe under network failure.`,
  },
  {
    slug: "webhooks",
    section: "API",
    title: "Webhooks",
    summary: "HMAC-signed delivery for trade.filled, event.resolved, float.low.",
    body: `# Webhooks

Configure a URL in [console → webhooks](/app/webhooks). We POST JSON with header:

\`\`\`
X-BitZaurus-Signature: t=1699999999,v1=hex(hmac_sha256(secret, t + "." + body))
\`\`\`

## Events
- \`trade.filled\` — order matched, includes fill price + fees
- \`event.resolved\` — outcome finalized, payouts computed
- \`float.low\` — your prepaid balance below threshold
- \`market.paused\` — pricing halted (news blackout)

## Verify
\`\`\`ts
import { createHmac, timingSafeEqual } from "crypto";
const [t, v1] = header.split(",").map(p => p.split("=")[1]);
const expected = createHmac("sha256", secret).update(\`\${t}.\${rawBody}\`).digest("hex");
if (!timingSafeEqual(Buffer.from(v1), Buffer.from(expected))) throw new Error("bad sig");
\`\`\``,
  },
  {
    slug: "float-funding",
    section: "Money & ops",
    title: "Float & funding",
    summary: "Prepaid float vs pay-per-trade transfer mode.",
    body: `# Float & funding

## Float mode (default)
You wire a prepaid balance to BitZaurus. Trades draw down the float; \`float.low\` fires below your threshold. Reconcile daily against the ledger.

## Transfer mode (crypto rails)
Every trade transfers stablecoin on-chain to the omnibus. Higher per-trade overhead, no prepaid balance held. Suitable for low-volume or trust-minimized setups.

Switch modes in [console → settings](/app/settings).`,
  },
  {
    slug: "money-model",
    section: "Money & ops",
    title: "Money model & responsibilities",
    summary: "Who holds what, who pays whom, when.",
    body: `# Money model

\`\`\`
User → Tenant (deposit)
Tenant → BitZaurus (float top-up)
BitZaurus → Omnibus (executes trade)
BitZaurus → Tenant (webhook + ledger entry)
Tenant → User (payout on resolution)
\`\`\`

## Responsibilities
| You (Tenant) | BitZaurus |
| --- | --- |
| KYC/AML, user identity | Market creation & pricing |
| Deposits & withdrawals | Omnibus account operations |
| End-user custody | Trade execution & NAV |
| User payouts | Event resolution |
| Your regulator, your license | Signed webhooks, SLAs |`,
  },
  {
    slug: "close-resolve",
    section: "Money & ops",
    title: "Close & resolve",
    summary: "How events resolve and payouts flow back.",
    body: `# Close & resolve

At \`resolves_at\` the event enters a **pending** window. Our resolution operators post an outcome; the market is finalized and \`event.resolved\` fires. Payouts are credited to your float balance instantly; you're responsible for crediting end users on your ledger.

Disputes: any tenant can flag a resolution within 24h — see [Error codes](/docs/errors).`,
  },
  {
    slug: "errors",
    section: "Reference",
    title: "Error codes & rate limits",
    summary: "HTTP status codes, error body shape, and per-scope rate limits.",
    body: `# Errors & rate limits

## Error body
\`\`\`json
{ "error": { "code": "float_insufficient", "message": "Float balance is below required amount" } }
\`\`\`

## Common codes
| HTTP | code | meaning |
| --- | --- | --- |
| 400 | \`invalid_request\` | Malformed body |
| 401 | \`invalid_key\` | Bad or missing API key |
| 402 | \`float_insufficient\` | Top up your float |
| 409 | \`idempotency_conflict\` | Same key, different body |
| 429 | \`rate_limited\` | Back off |
| 503 | \`market_paused\` | Pricing halted |

## Rate limits
- \`read\`: 300 req/min
- \`trade\`: 60 req/min
- \`admin\`: 30 req/min

Contact partnerships for higher limits.`,
  },
];

export function getDoc(slug: string) {
  return DOCS.find((d) => d.slug === slug);
}
