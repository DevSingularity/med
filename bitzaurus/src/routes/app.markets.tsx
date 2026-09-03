import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "./app.keys";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/markets")({
  component: Markets,
});

type Market = {
  slug: string;
  question: string;
  status: "live" | "pending" | "resolved";
  yes: number;
  no: number;
  volume: number;
  resolvesAt: string;
};

const SEED: Market[] = [
  {
    slug: "us-cpi-oct-2025",
    question: "Will US CPI print above 2.6% YoY in October 2025?",
    status: "live",
    yes: 0.42,
    no: 0.58,
    volume: 128400,
    resolvesAt: "Nov 13",
  },
  {
    slug: "fed-nov-decision",
    question: "Will the Fed cut rates by 25bps in November?",
    status: "live",
    yes: 0.71,
    no: 0.29,
    volume: 214800,
    resolvesAt: "Nov 7",
  },
  {
    slug: "nfp-oct-yes",
    question: "October NFP above 150k?",
    status: "resolved",
    yes: 1,
    no: 0,
    volume: 96200,
    resolvesAt: "Nov 1",
  },
];

function Markets() {
  const [markets, setMarkets] = useState<Market[]>(SEED);
  const [creating, setCreating] = useState(false);
  const [q, setQ] = useState("");

  const create = () => {
    if (!q) return;
    setMarkets((m) => [
      {
        slug: q.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40),
        question: q,
        status: "pending",
        yes: 0.5,
        no: 0.5,
        volume: 0,
        resolvesAt: "TBD",
      },
      ...m,
    ]);
    setQ("");
    setCreating(false);
    toast.success("Event created (mock)");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <Header title="Markets" subtitle="Events you've created via Cascade." />
        <button
          onClick={() => setCreating((v) => !v)}
          className="inline-flex items-center gap-1 rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
        >
          {creating ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {creating ? "Cancel" : "New event"}
        </button>
      </div>

      {creating && (
        <div className="rounded-xl border border-brand/50 bg-brand-soft p-6">
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
              Event question
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Will X happen by Y?"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          </label>
          <div className="mt-4 flex justify-end">
            <button
              onClick={create}
              className="rounded-md bg-brand px-5 py-2 text-sm font-medium text-brand-foreground"
            >
              Create event
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left">Question</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Yes</th>
              <th className="px-4 py-3 text-right">No</th>
              <th className="px-4 py-3 text-right">Volume</th>
              <th className="px-4 py-3 text-right">Resolves</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((m) => (
              <tr key={m.slug} className="border-t border-border/40">
                <td className="px-4 py-3">
                  <div className="font-medium">{m.question}</div>
                  <div className="font-mono text-xs text-muted-foreground">{m.slug}</div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={m.status} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-brand">
                  {(m.yes * 100).toFixed(0)}¢
                </td>
                <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                  {(m.no * 100).toFixed(0)}¢
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs">
                  ${m.volume.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-xs text-muted-foreground">
                  {m.resolvesAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Market["status"] }) {
  const styles = {
    live: "bg-brand-soft text-brand",
    pending: "bg-amber-500/10 text-amber-400",
    resolved: "bg-surface-2 text-muted-foreground",
  }[status];
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs uppercase tracking-widest ${styles}`}>
      {status}
    </span>
  );
}
