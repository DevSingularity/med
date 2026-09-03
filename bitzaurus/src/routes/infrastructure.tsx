import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  KeyRound,
  Lock,
  Radio,
  Scale,
  Server,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: [
      { title: "Infrastructure — BitZaurus for Brokers" },
      {
        name: "description",
        content:
          "Tenant-owned custody, signed webhooks, continuous pricing, and auditable settlement — the Cascade stack brokers run on.",
      },
      { property: "og:title", content: "Infrastructure — BitZaurus" },
      { property: "og:url", content: "/infrastructure" },
    ],
    links: [{ rel: "canonical", href: "/infrastructure" }],
  }),
  component: Infrastructure,
});

const PILLARS = [
  {
    icon: Lock,
    title: "Tenant-owned custody",
    body: "End users deposit with you. You keep wallets, ledgers, and payouts. BitZaurus never holds customer funds.",
  },
  {
    icon: Radio,
    title: "Continuous pricing",
    body: "Cascade generates markets from event definitions and prices them continuously against BitZaurus omnibus accounts.",
  },
  {
    icon: Webhook,
    title: "Signed HMAC webhooks",
    body: "trade.filled, event.resolved, float.low — every callback is signed so your stack can verify authenticity.",
  },
  {
    icon: ShieldCheck,
    title: "Scoped API keys",
    body: "Per-tenant keys with least-privilege scopes. Rotate, revoke, and audit from the partner console.",
  },
];

const LAYERS = [
  {
    n: "01",
    title: "Event definition",
    body: "You POST an event — question, outcomes, resolve time. Cascade stands up the market.",
  },
  {
    n: "02",
    title: "Market & NAV engine",
    body: "Continuous pricing, order routing, and NAV on BitZaurus-operated omnibus positions.",
  },
  {
    n: "03",
    title: "Execution & float",
    body: "Trades clear against your prepaid float or pay-per-trade rail. Idempotent buy/sell APIs.",
  },
  {
    n: "04",
    title: "Resolution & settle",
    body: "Events resolve on schedule. Webhooks fire; you reconcile your ledger and pay users.",
  },
];

const MONEY = [
  { n: "01", t: "User pays tenant", d: "End user deposits with you. You keep custody." },
  { n: "02", t: "Tenant funds float", d: "You pre-fund a BitZaurus float — or pay per trade." },
  { n: "03", t: "Cascade executes", d: "We run the market on the omnibus, priced continuously." },
  { n: "04", t: "Webhook fires", d: "trade.filled, event.resolved, float.low — signed HMAC." },
  { n: "05", t: "Tenant pays user", d: "You reconcile against your ledger and pay out." },
];

const TENANT = [
  "End-user identity, KYC/AML",
  "Deposits & withdrawals (fiat/crypto)",
  "Wallet / account custody",
  "User-facing ledger & payouts",
  "Your regulator, your license",
];

const BZ = [
  "Cascade market creation & pricing",
  "Omnibus broker accounts",
  "Trade execution & NAV",
  "Event resolution & settlement",
  "Signed webhooks & API SLAs",
];

const ASSURANCES = [
  {
    icon: Server,
    title: "Always-on markets",
    body: "Pricing and execution stay up through the news cycle. Check live uptime on Status.",
  },
  {
    icon: KeyRound,
    title: "Least-privilege access",
    body: "API keys scoped per environment. Secrets never leave your vault into our UI.",
  },
  {
    icon: Scale,
    title: "Auditable ledger",
    body: "Every fill and resolution maps to a signed event you can replay and reconcile.",
  },
];

function Infrastructure() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Pillars />
        <Stack />
        <MoneyFlow />
        <Responsibility />
        <Assurances />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="page-shell section-pad md:section-pad-lg">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-brand">Infrastructure</p>
        <h1 className="mt-5 font-sans text-[clamp(2.25rem,4vw+1rem,3.5rem)] font-semibold tracking-tight">
          The engine behind{" "}
          <span className="font-display text-[1.05em] italic text-brand">tradable indexes</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          Cascade is the market, pricing, and settlement stack brokers plug into. You keep users
          and custody — we run execution, omnibus liquidity, and signed delivery into your systems.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/register"
            className="inline-flex items-center bg-[#0a0a0a] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#222] dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            Start building
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center border border-foreground/25 bg-background px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wide transition-colors hover:border-foreground/40"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="border-y border-border/50 bg-surface/30">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          What you get
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          Built for brokers who cannot outsource trust.
        </h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border/60 bg-border/60 sm:grid-cols-2">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <article key={p.title} className="bg-surface p-8 md:p-10">
                <Icon className="h-6 w-6 text-brand" strokeWidth={1.75} />
                <h3 className="mt-5 font-display text-display-md">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="w-full">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          How the stack works
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          From news event to settled trade — four layers.
        </h2>
        <ol className="grid gap-[clamp(1.25rem,3vw,2rem)] md:grid-cols-4">
          {LAYERS.map((l, i) => (
            <li key={l.n} className="relative">
              <div className="font-mono text-xs text-brand">{l.n}</div>
              <h3 className="mt-3 font-display text-display-md">{l.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{l.body}</p>
              {i < LAYERS.length - 1 && (
                <span className="absolute right-0 top-8 hidden text-brand/40 md:block">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MoneyFlow() {
  return (
    <section className="w-full border-y border-border/50">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          How money moves
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          A simple, auditable ledger between you and us.
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-5">
          {MONEY.map((s) => (
            <li key={s.n} className="bg-surface p-6">
              <div className="font-mono text-xs text-brand">{s.n}</div>
              <div className="mt-4 font-display text-display-md">{s.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Responsibility() {
  return (
    <section className="w-full bg-surface/30">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          Split of responsibilities
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          Clear lines — your license, our markets.
        </h2>
        <div className="grid gap-10 md:grid-cols-2 md:gap-4">
          <ResponsibilityCol title="You manage" items={TENANT} />
          <ResponsibilityCol title="BitZaurus manages" items={BZ} accent />
        </div>
      </div>
    </section>
  );
}

function ResponsibilityCol({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-8 md:p-10 ${
        accent ? "border-brand/40 bg-brand-soft" : "border-border bg-surface"
      }`}
    >
      <h3 className="font-display text-display-md">{title}</h3>
      <ul className="mt-6 divide-y divide-border/60">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-3 py-3 text-sm">
            <span
              className={`h-1.5 w-1.5 rounded-full ${accent ? "bg-brand" : "bg-foreground/40"}`}
            />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Assurances() {
  return (
    <section className="w-full border-t border-border/50">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          Operational guarantees
        </p>
        <div className="grid items-end gap-[clamp(1.5rem,4vw,2.5rem)] md:grid-cols-2">
          <h2 className="font-display text-display-lg">
            Reliability and controls your risk team will ask about.
          </h2>
          <p className="text-body-lg text-muted-foreground">
            Scoped keys, signed delivery, and a public status page — so compliance and engineering
            share the same source of truth.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {ASSURANCES.map((a) => {
            const Icon = a.icon;
            return (
              <article
                key={a.title}
                className="rounded-2xl border border-border/60 bg-surface p-6 md:p-8"
              >
                <Icon className="h-5 w-5 text-brand" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-display-md">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.body}</p>
              </article>
            );
          })}
        </div>
        <Link
          to="/status"
          className="mt-8 inline-flex items-center gap-2 text-sm text-brand hover:underline"
        >
          View system status <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative w-full overflow-hidden border-t border-border/60 bg-background">
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-[clamp(0.4rem,1vw,0.75rem)] bg-surface-2"
      />
      <div className="page-shell relative flex flex-col items-start justify-center py-[clamp(4rem,10dvh,7rem)]">
        <h2 className="font-sans text-[clamp(2rem,3.5vw+1.5dvh,3.5rem)] font-bold leading-[0.95] tracking-tight">
          <span className="brand-chip">Plug in</span>
          <br />
          <span className="brand-chip mt-2">the engine.</span>
        </h2>
        <p className="mt-[clamp(1.25rem,3dvh,2rem)] max-w-[min(36rem,92vw)] text-base text-muted-foreground">
          Register as a tenant. We issue keys, walk you through float setup, and pair you with a
          solutions engineer.
        </p>
        <div className="mt-[clamp(1.5rem,3.5dvh,2.5rem)] flex flex-wrap gap-3">
          <Link
            to="/register"
            className="rounded bg-brand px-[clamp(1.25rem,3vw,2rem)] py-[clamp(0.7rem,1.4dvh,0.9rem)] text-sm font-medium text-brand-foreground"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            Register as tenant
          </Link>
          <Link
            to="/docs/quickstart"
            className="rounded border border-foreground/20 bg-background/60 px-[clamp(1.25rem,3vw,2rem)] py-[clamp(0.7rem,1.4dvh,0.9rem)] text-sm font-medium text-foreground hover:border-foreground/40 hover:bg-surface"
          >
            Quickstart guide
          </Link>
        </div>
      </div>
    </section>
  );
}
