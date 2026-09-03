import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "API Status — BitZaurus" },
      { name: "description", content: "Live status of BitZaurus Cascade API surfaces." },
    ],
    links: [{ rel: "canonical", href: "/status" }],
  }),
  component: Status,
});

const SYSTEMS = [
  { name: "Cascade REST API", status: "operational" },
  { name: "Webhook delivery", status: "operational" },
  { name: "Market pricing", status: "operational" },
  { name: "Event resolution", status: "operational" },
  { name: "Float settlement", status: "operational" },
];

function Status() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="page-shell section-pad md:section-pad-lg">
        <p className="text-xs uppercase tracking-[0.3em] text-brand">System status</p>
        <h1 className="mt-[clamp(0.75rem,2dvh,1rem)] font-display text-display-lg">
          All systems operational.
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated {new Date().toLocaleString()}
        </p>
        <div className="mt-10 divide-y divide-border/60 rounded-xl border border-border/60 bg-surface">
          {SYSTEMS.map((s) => (
            <div key={s.name} className="flex items-center justify-between px-6 py-4">
              <span>{s.name}</span>
              <span className="inline-flex items-center gap-2 text-sm text-brand">
                <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_10px_var(--brand)]" />
                Operational
              </span>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
