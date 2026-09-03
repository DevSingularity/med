import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Calendar,
  Check,
  CircleHelp,
  TrendingUp,
} from "lucide-react";
import { SiteHeader } from "../components/site/SiteHeader";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — BitZaurus for Brokers" },
      {
        name: "description",
        content:
          "Choose the right integration model: Index API license or Platform. Compare options and fee structures.",
      },
      { property: "og:title", content: "Pricing — BitZaurus" },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: Pricing,
});

type View = "overview" | "compare";

const OVERVIEW_OPTIONS = [
  {
    option: "Option A",
    name: "Index API License",
    description:
      "Integrate Cascade Indices using our APIs while keeping full control of your infrastructure.",
    icon: TrendingUp,
    features: [
      {
        title: "Built for existing brokers",
        body: "Designed for brokers with established trading systems.",
      },
      {
        title: "Full control",
        body: "You keep ownership of execution, risk, and settlement.",
      },
      {
        title: "Lower risk / faster integration",
        body: "Plug into your current stack without rebuilding markets.",
      },
      {
        title: "Lower revenue share",
        body: "License Cascade and keep a larger share of trading revenue.",
      },
      {
        title: "90-day free trial",
        body: "Prove demand with full feature access before you commit.",
      },
    ],
  },
  {
    option: "Option B",
    name: "Platform",
    description:
      "Launch and grow with BitZaurus' complete trading platform and operational support.",
    icon: Boxes,
    features: [
      {
        title: "Launch without infrastructure",
        body: "Go live without building your own trading UI or market engine.",
      },
      {
        title: "No upfront investment",
        body: "No setup fee, monthly minimum, or development cost to start.",
      },
      {
        title: "BitZaurus handles everything",
        body: "We operate the front-end, markets, and user acquisition surface.",
      },
      {
        title: "Focus on growth",
        body: "You own rails and accounts — we run the product experience.",
      },
      {
        title: "Revenue share model",
        body: "Pay only when net trading revenue is generated.",
      },
    ],
  },
] as const;

const COMPARE_OPTIONS = [
  {
    option: "Option A",
    name: "Index API License",
    benefits: [
      "Low-risk initial integration",
      "90-day free trial with full feature access",
      "No need to launch new instruments",
      "Repackage existing assets as Cascade Indexes",
      "Use existing APIs, accounts, and execution infrastructure",
      "Broker keeps control of execution, settlement, and risk",
      "Move to full deployment only after results are proven",
    ],
    fees: [
      { label: "90-Day Free Use", value: "Free", accent: true },
      { label: "Setup Fee", value: "$50,000–$75,000", accent: false },
      { label: "Monthly License Minimum", value: "From $25,000", accent: false },
      { label: "Net Trading Revenue Share", value: "10–15%", accent: false },
    ],
  },
  {
    option: "Option B",
    name: "Platform",
    benefits: [
      "No setup fee",
      "No monthly minimum",
      "No upfront development cost",
      "Bitzaurus handles UI and user acquisition",
      "Broker handles execution, settlement, and accounts",
      "Capture new trading flow with no additional build cost",
      "Revenue share only when trading revenue is generated",
    ],
    fees: [
      { label: "Setup Fee", value: "None", accent: true },
      { label: "Monthly License Minimum", value: "None", accent: true },
      { label: "Net Trading Revenue Share", value: "25–35%", accent: true },
    ],
  },
] as const;

function Pricing() {
  const [view, setView] = useState<View>("compare");

  return (
    <div className="pricing-neon min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="page-shell py-8 pb-12 md:py-10 md:pb-14">
        <header className="mx-auto w-full max-w-3xl text-center">
          <h1 className="font-sans text-[clamp(1.65rem,2.4vw+0.55rem,2.5rem)] font-semibold leading-tight tracking-tight text-white">
            Choose the Right <span className="text-brand">Integration Model</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-snug text-muted-foreground md:text-[0.95rem]">
            Two flexible ways to bring cascade indices to your platform — built for brokers,
            traders, and institutions.
          </p>

          <div
            role="tablist"
            aria-label="Pricing view"
            className="mx-auto mt-6 inline-flex rounded-full border border-white/20 p-1"
          >
            <ViewTab
              active={view === "compare"}
              onClick={() => setView("compare")}
              label="Compare Options"
            />
            <ViewTab
              active={view === "overview"}
              onClick={() => setView("overview")}
              label="Overview"
            />
          </div>
        </header>

        <div className="mx-auto mt-8 w-full max-w-5xl">
          {view === "overview" ? <OverviewView /> : <CompareView />}
        </div>
      </main>
    </div>
  );
}

function ViewTab({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-brand text-brand-foreground"
          : "text-white/80 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function HelpFooter() {
  return (
    <div className="flex items-center justify-center gap-2 pt-1 text-sm">
      <Calendar className="h-4 w-4 text-brand" strokeWidth={1.75} />
      <p className="text-white/80">
        Need help deciding? <span className="text-white/30">|</span>{" "}
        <Link
          to="/register"
          className="inline-flex items-center gap-1 font-medium text-brand transition-opacity hover:opacity-90"
        >
          Talk to our team
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </p>
    </div>
  );
}

function OverviewView() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 md:grid-cols-2">
        {OVERVIEW_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          return (
            <article
              key={opt.option}
              className="flex flex-col rounded-2xl border border-white/10 bg-card px-5 py-6 md:px-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-brand/50 bg-brand-soft">
                <Icon className="h-5 w-5 text-brand" strokeWidth={2} />
              </div>
              <p className="text-sm font-medium text-brand">{opt.option}</p>
              <h2 className="mt-0.5 font-sans text-xl font-semibold tracking-tight text-white">
                {opt.name}
              </h2>
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{opt.description}</p>

              <ul className="mt-5 space-y-3.5">
                {opt.features.map((f) => (
                  <li key={f.title} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug text-white">{f.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{f.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <aside className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-card px-5 py-4 sm:flex-row sm:items-center md:px-6">
        <div className="flex items-start gap-3">
          <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={2} />
          <div>
            <p className="text-sm font-semibold text-white">
              Not sure which option fits your business?
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              Our team can help you choose the right path.
            </p>
          </div>
        </div>
        <Link
          to="/register"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-brand px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/10"
        >
          Book a Demo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </aside>
    </div>
  );
}

function CompareView() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 md:grid-cols-2">
        {COMPARE_OPTIONS.map((opt) => (
          <article
            key={opt.option}
            className="relative flex flex-col rounded-2xl border border-white/10 bg-card px-5 py-6 md:px-6"
          >
            <ArrowUpRight
              className="absolute right-4 top-4 h-4 w-4 text-white/50"
              strokeWidth={1.75}
            />

            <div className="pr-6">
              <p className="font-sans text-[clamp(1.35rem,1.6vw+0.4rem,1.75rem)] font-semibold leading-none text-brand">
                {opt.option}
              </p>
              <h2 className="mt-2 font-sans text-[clamp(1.05rem,0.8vw+0.7rem,1.25rem)] font-semibold tracking-tight text-white">
                {opt.name}
              </h2>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-white">Broker Benefits</p>
              <div className="mt-2 border-t border-dashed border-white/15" aria-hidden />

              <ul className="mt-4 space-y-2.5">
                {opt.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/35">
                      <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-sm font-medium text-white">Fee</p>
                <div className="mt-2 border-t border-dashed border-white/15" aria-hidden />
                <dl className="mt-4 space-y-2.5">
                  {opt.fees.map((fee) => (
                    <div
                      key={fee.label}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-muted-foreground">{fee.label}</dt>
                      <dd
                        className={`shrink-0 font-medium ${
                          fee.accent ? "text-brand" : "text-white"
                        }`}
                      >
                        {fee.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
      <HelpFooter />
    </div>
  );
}
