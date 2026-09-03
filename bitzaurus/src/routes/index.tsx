import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bitzaurus for Brokers — Turn news into tradable indexes" },
      {
        name: "description",
        content:
          "License the Cascade index API or run our full hosted prediction platform. Brokers keep their users; BitZaurus runs the markets.",
      },
      { property: "og:title", content: "Bitzaurus for Brokers" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <SiteHeader />
      <Hero />
      <Marquee />
      <Problem />
      <Solution />
      <ProductSplit />
      <MoneyFlow />
      <Responsibility />
      <IntegrationPath />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-qna qn-hero relative min-h-[calc(100dvh-var(--header-h))] w-full overflow-hidden">
      <HeroFloatLeft />
      <HeroFloatRight />

      <div className="page-shell relative z-10 flex min-h-[calc(100dvh-var(--header-h))] flex-col items-center justify-center px-4 py-[clamp(4rem,9dvh,7rem)] text-center">
        <div className="rise-in qn-hero-copy w-full max-w-5xl">
          <h1 className="qn-heading text-[clamp(1.9rem,3vw+0.6rem,3.15rem)]">
            Turn the news into
            <br />
            <span className="brand-chip box-decoration-clone">tradable indexes</span>
            <br />
            <span className="brand-chip box-decoration-clone">for your platform.</span>
          </h1>
          <p className="mx-auto mt-[clamp(1.25rem,3dvh,2rem)] max-w-2xl text-[clamp(1rem,0.35vw+0.95rem,1.125rem)] leading-relaxed text-muted-foreground">
            The enterprise-grade prediction-market engine for brokers that demand fast
            settlement, signed webhooks, and tenant-owned custody — without running the
            markets yourself.
          </p>
          <div className="mt-[clamp(1.5rem,3.5dvh,2.5rem)] flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 bg-[#0a0a0a] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#222]"
            >
              Start building for free
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center border border-foreground/25 bg-background px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wide transition-colors hover:border-foreground/40"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroFloatLeft() {
  return (
    <div
      aria-hidden
      className="hero-float-left pointer-events-none absolute left-0 top-[clamp(3rem,10dvh,5rem)] z-[1] hidden w-[min(29rem,32vw)] -translate-x-[2.4rem] xl:block"
    >
      <div className="qn-activity-card border border-foreground/90 bg-background py-6 pl-14 pr-8 shadow-[7px_7px_0_0_#0a0a0a]">
        <p className="font-mono text-[clamp(0.86rem,0.56vw+0.66rem,1.08rem)] leading-snug text-foreground">
          WALLET 0XC852...4762 TRANSFERRED
          <br />
          26.4 DAI TO 0XEDF2...E4D4
        </p>
      </div>
    </div>
  );
}
function HeroFloatRight() {
  return (
    <div
      aria-hidden
      className="hero-float-right pointer-events-none absolute right-0 top-[clamp(8.5rem,27dvh,13rem)] z-[1] hidden w-[min(17rem,20vw)] translate-x-[2.1rem] xl:block"
    >
      <div className="coin-orbit coin-orbit-a" />
      <div className="coin-orbit coin-orbit-b" />
      <div className="coin-orbit coin-orbit-c" />
      <div className="qn-transfer-card transfer-panel border border-foreground/90 bg-background p-3 shadow-[7px_7px_0_0_#0a0a0a]">
        <div className="mb-2 border-b border-border/70 pb-2 font-mono text-[clamp(0.7rem,0.36vw+0.58rem,0.86rem)] uppercase tracking-[0.14em] text-foreground">
          Transferring...
        </div>
        <div className="qn-progress-grid grid grid-cols-8 gap-1">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className={`h-8 ${i < 10 ? "bg-brand" : "bg-foreground/10"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
function Marquee() {
  const items = [
    "News → Tradable indexes",
    "You keep the users",
    "We run the markets",
    "Tenant-owned custody",
    "Float or pay-per-trade",
  ];
  return (
    <div className="border-y border-border/50 bg-surface/40 py-[clamp(0.75rem,1.8dvh,1.1rem)]">
      <div className="page-shell flex flex-wrap items-center justify-center gap-x-[clamp(1rem,3.2vw,2.25rem)] gap-y-2 text-[clamp(0.62rem,0.12vw+0.58rem,0.72rem)] uppercase tracking-[0.22em] text-muted-foreground">
        {items.map((i) => (
          <span key={i} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <span className="h-1 w-1 rounded-full bg-brand" />
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

function Problem() {
  const burdens = [
    { label: "Market-making desk", cost: "18–36 mo" },
    { label: "Event resolution ops", cost: "Ongoing" },
    { label: "Settlement stack", cost: "12–24 mo" },
  ];

  return (
    <section className="ps-problem relative w-full overflow-hidden">
      <div className="page-shell section-pad md:section-pad-lg">
        <div className="grid items-end gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <p className="mb-[clamp(0.75rem,2dvh,1.25rem)] text-xs uppercase tracking-[0.3em] text-brand">
              01 · The problem
            </p>
            <h2 className="max-w-[18ch] font-display text-display-lg">
              Your users want to trade the news.{" "}
              <span className="text-muted-foreground">
                Building the engine to serve them takes years.
              </span>
            </h2>
            <p className="mt-[clamp(1.25rem,3dvh,2rem)] max-w-md text-body-lg text-muted-foreground">
              Every broker hears the same ask — elections, macro prints, earnings, sports. Nobody
              wants to stand up the desk just to say yes.
            </p>
          </div>

          <div className="ps-friction" aria-label="What you would otherwise build">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Build it yourself
            </p>
            <ul className="ps-friction-list">
              {burdens.map((b, i) => (
                <li
                  key={b.label}
                  className="ps-friction-item"
                  style={{ animationDelay: `${120 + i * 90}ms` }}
                >
                  <span className="ps-friction-index font-mono text-[10px] text-muted-foreground/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.25rem,2vw,1.65rem)] leading-tight">
                    {b.label}
                  </span>
                  <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {b.cost}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-foreground/80">
              You keep the customer relationship.{" "}
              <span className="text-muted-foreground">Let someone else run the mechanics.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const stages = [
    { n: "01", t: "Event in", d: "Define the news" },
    { n: "02", t: "Markets", d: "Generated live" },
    { n: "03", t: "Pricing", d: "Continuous NAV" },
    { n: "04", t: "Execute", d: "Omnibus accounts" },
    { n: "05", t: "Webhooks", d: "Signed HMAC" },
  ];

  return (
    <section className="ps-solution relative w-full overflow-hidden border-y border-border/50">
      <div className="page-shell section-pad md:section-pad-lg">
        <div className="flex flex-col gap-[clamp(2rem,5dvh,3.5rem)]">
          <div className="grid gap-[clamp(1.5rem,4vw,4rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="mb-[clamp(0.75rem,2dvh,1.25rem)] text-xs uppercase tracking-[0.3em] text-brand">
                02 · The solution
              </p>
              <h2 className="max-w-[20ch] font-display text-display-lg">
                Cascade turns any news event into a priced, executable index —{" "}
                <em className="not-italic text-brand">via one API.</em>
              </h2>
            </div>
            <p className="max-w-md text-body-lg text-muted-foreground lg:justify-self-end">
              Feed Cascade an event definition. It generates markets, prices them continuously,
              executes against BitZaurus-operated omnibus accounts, and streams signed webhooks
              back to your stack.
            </p>
          </div>

          <div className="ps-pipeline" aria-label="Cascade flow">
            <div className="ps-pipeline-track" aria-hidden />
            <ol className="ps-pipeline-stages">
              {stages.map((s, i) => (
                <li
                  key={s.n}
                  className="ps-pipeline-stage"
                  style={{ animationDelay: `${160 + i * 100}ms` }}
                >
                  <span className="ps-pipeline-dot" aria-hidden />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
                    {s.n}
                  </span>
                  <span className="mt-2 font-display text-[clamp(1.15rem,1.8vw,1.5rem)] leading-none">
                    {s.t}
                  </span>
                  <span className="mt-1.5 text-xs text-muted-foreground">{s.d}</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="ps-punchline max-w-2xl font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug">
            You ship prediction markets in weeks{" "}
            <span className="text-muted-foreground">— not two years.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function ProductSplit() {
  return (
    <section id="product" className="ps-paths relative w-full scroll-mt-[var(--header-h)] overflow-hidden">
      <div className="page-shell section-pad md:section-pad-lg">
        <div className="ps-paths-intro">
          <p className="mb-[clamp(0.75rem,2dvh,1.25rem)] text-xs uppercase tracking-[0.3em] text-brand">
            03 · Two ways to partner
          </p>
          <h2 className="max-w-[16ch] font-display text-display-lg">
            Keep your UI, or launch on{" "}
            <em className="not-italic text-brand">ours.</em>
          </h2>
          <p className="mt-[clamp(1rem,2.5dvh,1.5rem)] max-w-lg text-body-lg text-muted-foreground">
            Same Cascade engine either way. Choose how much surface you want us to run.
          </p>
        </div>

        <div className="ps-paths-fork" role="list">
          <PartnerPath
            index="A"
            title="Index / API License"
            tagline="You keep everything. We power the markets."
            bullets={[
              "Your UI, your accounts, your execution & settlement",
              "Integrate Cascade for markets, NAV, and index data",
              "Signed REST + webhooks — plug into your stack",
              "Ideal for established brokers with a trading UI",
            ]}
            stack={[
              { label: "Your trading UI", tone: "you" },
              { label: "Cascade API", tone: "us" },
              { label: "BitZaurus markets", tone: "us" },
            ]}
          />
          <PartnerPath
            index="B"
            title="Hosted Platform"
            tagline="BitZaurus-powered journey, your brand and rails."
            bullets={[
              "End-to-end prediction market experience, white-labelled",
              "Bring your trading APIs and account preferences",
              "We operate the front-end + Cascade behind it",
              "Ideal for platforms without an existing trading UI",
            ]}
            stack={[
              { label: "Your brand & rails", tone: "you" },
              { label: "Hosted front-end", tone: "us" },
              { label: "Cascade + markets", tone: "us" },
            ]}
            badge="Full stack"
          />
        </div>
      </div>
    </section>
  );
}

function PartnerPath({
  index,
  title,
  tagline,
  bullets,
  stack,
  badge,
}: {
  index: string;
  title: string;
  tagline: string;
  bullets: string[];
  stack: { label: string; tone: "you" | "us" }[];
  badge?: string;
}) {
  return (
    <article className="ps-path" role="listitem" data-path={index}>
      <header className="ps-path-head">
        <span className="ps-path-letter font-display" aria-hidden>
          {index}
        </span>
        {badge && <span className="ps-path-badge">{badge}</span>}
      </header>

      <div className="ps-path-copy">
        <h3 className="font-display text-[clamp(1.65rem,2.4vw,2.35rem)] leading-tight">{title}</h3>
        <p className="mt-2 text-[clamp(0.95rem,0.3vw+0.85rem,1.05rem)] text-muted-foreground">
          {tagline}
        </p>
      </div>

      <ol className="ps-path-stack" aria-label={`${title} architecture`}>
        {stack.map((layer, i) => (
          <li key={layer.label} className="ps-path-layer" data-tone={layer.tone}>
            <span className="ps-path-layer-n font-mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="ps-path-layer-label">{layer.label}</span>
            <span className={`ps-path-layer-who ${layer.tone === "us" ? "text-brand" : ""}`}>
              {layer.tone === "you" ? "You" : "Us"}
            </span>
          </li>
        ))}
      </ol>

      <ul className="ps-path-bullets">
        {bullets.map((b) => (
          <li key={b}>
            <span className="ps-path-bullet" aria-hidden />
            {b}
          </li>
        ))}
      </ul>

      <Link to="/register" className="ps-path-cta group/cta">
        Start with this path
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
      </Link>
    </article>
  );
}

function MoneyFlow() {
  const steps = [
    { n: "01", t: "User pays tenant", d: "End user deposits with you. You keep custody." },
    { n: "02", t: "Tenant funds float", d: "You pre-fund a BitZaurus float — or pay per trade." },
    { n: "03", t: "Cascade executes", d: "We run the market on the omnibus, priced continuously." },
    { n: "04", t: "Webhook fires", d: "trade.filled, event.resolved, float.low — signed HMAC." },
    { n: "05", t: "Tenant pays user", d: "You reconcile against your ledger and pay out." },
  ];
  return (
    <section id="how" className="w-full scroll-mt-[var(--header-h)] border-y border-border/50">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          04 · How money moves
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          A simple, auditable ledger between you and us.
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 md:grid-cols-5">
          {steps.map((s) => (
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
  const tenant = [
    { k: "Identity", v: "End-user KYC / AML" },
    { k: "Rails", v: "Deposits & withdrawals" },
    { k: "Custody", v: "Wallet / account holding" },
    { k: "Ledger", v: "User-facing books & payouts" },
    { k: "License", v: "Your regulator, your license" },
  ];
  const bz = [
    { k: "Markets", v: "Cascade creation & pricing" },
    { k: "Omnibus", v: "Broker accounts we operate" },
    { k: "Execution", v: "Trade fill & continuous NAV" },
    { k: "Settlement", v: "Event resolution & close" },
    { k: "Delivery", v: "Signed webhooks & API SLAs" },
  ];

  return (
    <section className="ps-split relative w-full overflow-hidden border-y border-border/50">
      <div className="page-shell section-pad md:section-pad-lg">
        <div className="ps-split-intro">
          <p className="mb-[clamp(0.75rem,2dvh,1.25rem)] text-xs uppercase tracking-[0.3em] text-brand">
            05 · Split of responsibilities
          </p>
          <h2 className="max-w-[18ch] font-display text-display-lg">
            A hard line between{" "}
            <em className="not-italic text-brand">custody</em> and markets.
          </h2>
          <p className="mt-[clamp(1rem,2.5dvh,1.5rem)] max-w-lg text-body-lg text-muted-foreground">
            You own the customer and the regulated surface. BitZaurus owns everything after the
            trade request hits Cascade.
          </p>
        </div>

        <div className="ps-split-board" aria-label="Responsibility split">
          <ResponsibilitySide
            mark="YOU"
            title="Tenant surface"
            caption="Stays on your books"
            items={tenant}
            tone="you"
          />
          <div className="ps-split-seam" aria-hidden>
            <span className="ps-split-seam-dot" />
          </div>
          <ResponsibilitySide
            mark="US"
            title="BitZaurus markets"
            caption="Runs on Cascade"
            items={bz}
            tone="us"
          />
        </div>

        <p className="ps-split-punchline max-w-2xl font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug">
          One clean cut.{" "}
          <span className="text-muted-foreground">
            No shared custody. No ambiguous ops.
          </span>
        </p>
      </div>
    </section>
  );
}

function ResponsibilitySide({
  mark,
  title,
  caption,
  items,
  tone,
}: {
  mark: string;
  title: string;
  caption: string;
  items: { k: string; v: string }[];
  tone: "you" | "us";
}) {
  return (
    <div className="ps-split-side" data-tone={tone}>
      <header className="ps-split-head">
        <span className="ps-split-mark font-display" aria-hidden>
          {mark}
        </span>
        <div>
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">
            {title}
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {caption}
          </p>
        </div>
      </header>

      <ol className="ps-split-list">
        {items.map((item, i) => (
          <li
            key={item.k}
            className="ps-split-row"
            style={{ animationDelay: `${140 + i * 70}ms` }}
          >
            <span className="ps-split-n font-mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="ps-split-k">{item.k}</span>
            <span className="ps-split-v">{item.v}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function IntegrationPath() {
  const steps = [
    { n: "1", t: "Get keys", d: "Register → we issue tenant API keys with scopes." },
    { n: "2", t: "Top up float", d: "Wire prepaid balance or connect crypto rail." },
    { n: "3", t: "Create event", d: "POST /events with your definition." },
    { n: "4", t: "Buy / sell", d: "POST /buy or /sell with idempotency keys." },
    { n: "5", t: "Webhooks", d: "Consume trade.filled, event.resolved." },
  ];
  return (
    <section className="w-full border-y border-border/50 bg-surface/30">
      <div className="page-shell section-pad md:section-pad-lg">
        <p className="mb-[clamp(0.75rem,2dvh,1.5rem)] text-xs uppercase tracking-[0.3em] text-brand">
          06 · Integration path
        </p>
        <h2 className="mb-[clamp(2rem,5dvh,3.5rem)] max-w-3xl font-display text-display-lg">
          Five steps from signature to first trade.
        </h2>
        <div className="grid gap-[clamp(1.25rem,3vw,2rem)] md:grid-cols-5">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[clamp(2rem,4vw,3rem)] text-brand">{s.n}</span>
                <span className="font-display text-display-md">{s.t}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              {i < steps.length - 1 && (
                <span className="absolute right-0 top-6 hidden text-brand/40 md:block">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

