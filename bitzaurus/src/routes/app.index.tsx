import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "../lib/auth";
import { ArrowUpRight, Activity, AlertCircle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/app/")({
  component: Dashboard,
});

function Dashboard() {
  const { session } = useAuth();
  const user = session!.user;

  const usage = [
    { d: "Mon", v: 42 },
    { d: "Tue", v: 61 },
    { d: "Wed", v: 55 },
    { d: "Thu", v: 78 },
    { d: "Fri", v: 91 },
    { d: "Sat", v: 34 },
    { d: "Sun", v: 20 },
  ];
  const max = Math.max(...usage.map((u) => u.v));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand">Overview</p>
        <h1 className="mt-2 font-display text-4xl">Welcome back, {user.contactName.split(" ")[0] || "tenant"}.</h1>
        <p className="mt-2 text-muted-foreground">
          Snapshot of your BitZaurus tenancy. All numbers below are demo data.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Stat
          label="Float balance"
          value={`$${user.floatBalance.toLocaleString()}`}
          sub="Prepaid trading balance"
          cta={{ label: "Top up", to: "/app/float" }}
        />
        <Stat
          label="API requests (7d)"
          value="12,486"
          sub="↑ 18% vs prior week"
        />
        <Stat
          label="Webhook health"
          value="99.8%"
          sub="Delivery success (24h)"
          ok
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 rounded-xl border border-border/60 bg-surface p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                API usage
              </div>
              <div className="mt-1 font-display text-2xl">This week</div>
            </div>
            <Activity className="h-5 w-5 text-brand" />
          </div>
          <div className="mt-6 flex h-40 items-end gap-2">
            {usage.map((u) => (
              <div key={u.d} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-brand/70 transition-all"
                  style={{ height: `${(u.v / max) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{u.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border/60 bg-surface p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Recent webhooks
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { evt: "trade.filled", ok: true, t: "2m ago" },
              { evt: "event.resolved", ok: true, t: "1h ago" },
              { evt: "trade.filled", ok: true, t: "3h ago" },
              { evt: "float.low", ok: false, t: "1d ago" },
            ].map((w, i) => (
              <li key={i} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  {w.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-brand" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-400" />
                  )}
                  <span className="font-mono text-xs">{w.evt}</span>
                </span>
                <span className="text-xs text-muted-foreground">{w.t}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/app/webhooks"
            className="mt-4 inline-flex items-center gap-1 text-xs text-brand hover:underline"
          >
            View all <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  cta,
  ok,
}: {
  label: string;
  value: string;
  sub: string;
  cta?: { label: string; to: string };
  ok?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-surface p-6">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`mt-2 font-display text-4xl ${ok ? "text-brand" : ""}`}>{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{sub}</div>
      {cta && (
        <Link
          to={cta.to}
          className="mt-4 inline-flex items-center gap-1 text-sm text-brand hover:underline"
        >
          {cta.label} <ArrowUpRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}
