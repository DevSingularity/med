import { createFileRoute, Link } from "@tanstack/react-router";
import { DOCS, DOC_SECTIONS } from "../lib/docs";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/docs/")({
  component: DocsIndex,
});

function DocsIndex() {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-brand">Documentation</p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">Build on Cascade.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Everything you need to integrate BitZaurus as a broker or platform tenant. Start with the
        Quickstart, then wire up webhooks and float.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Link
          to="/docs/$slug"
          params={{ slug: "quickstart" }}
          className="group rounded-xl border border-brand/40 bg-brand-soft p-6 transition-colors hover:border-brand"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-brand">Start here</span>
            <ArrowUpRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <h3 className="mt-4 font-display text-2xl">Quickstart</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Register, get an API key, create your first event in ten minutes.
          </p>
        </Link>
        <Link
          to="/docs/$slug"
          params={{ slug: "webhooks" }}
          className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-foreground/40"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Most integrated
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <h3 className="mt-4 font-display text-2xl">Webhooks</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            HMAC-signed delivery for trade.filled, event.resolved, float.low.
          </p>
        </Link>
      </div>

      <div className="mt-12 space-y-10">
        {DOC_SECTIONS.map((s) => (
          <div key={s}>
            <h2 className="font-display text-2xl">{s}</h2>
            <div className="mt-4 divide-y divide-border/60 rounded-xl border border-border/60 bg-surface">
              {DOCS.filter((d) => d.section === s).map((d) => (
                <Link
                  key={d.slug}
                  to="/docs/$slug"
                  params={{ slug: d.slug }}
                  className="flex items-center justify-between px-5 py-4 hover:bg-surface-2"
                >
                  <div>
                    <div className="font-medium">{d.title}</div>
                    <div className="text-sm text-muted-foreground">{d.summary}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
