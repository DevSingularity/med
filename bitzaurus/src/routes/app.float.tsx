import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "../lib/auth";
import { Header } from "./app.keys";
import { toast } from "sonner";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/app/float")({
  component: Float,
});

type LedgerEntry = {
  id: string;
  kind: "topup" | "trade" | "resolve" | "fee";
  amount: number;
  ts: string;
  memo: string;
};

const SEED: LedgerEntry[] = [
  { id: "l1", kind: "topup", amount: 25000, ts: "3d ago", memo: "Wire · Silvergate" },
  { id: "l2", kind: "trade", amount: -420, ts: "2d ago", memo: "buy · us-cpi-oct-2025" },
  { id: "l3", kind: "trade", amount: -180, ts: "2d ago", memo: "buy · fed-nov-decision" },
  { id: "l4", kind: "resolve", amount: 640, ts: "1d ago", memo: "resolve · nfp-oct-yes" },
  { id: "l5", kind: "fee", amount: -12, ts: "1d ago", memo: "0.25% take-rate" },
];

function Float() {
  const { session } = useAuth();
  const [balance, setBalance] = useState(session!.user.floatBalance);
  const [ledger, setLedger] = useState<LedgerEntry[]>(SEED);
  const [amount, setAmount] = useState("5000");

  const topup = () => {
    const n = Number(amount);
    if (!n || n <= 0) return;
    setBalance((b) => b + n);
    setLedger((l) => [
      {
        id: "l" + Math.random().toString(36).slice(2, 6),
        kind: "topup",
        amount: n,
        ts: "just now",
        memo: "Wire · mock",
      },
      ...l,
    ]);
    toast.success(`Topped up $${n.toLocaleString()}`);
  };

  return (
    <div className="space-y-8">
      <Header title="Float" subtitle="Prepaid trading balance. Trades draw down; resolutions credit back." />

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-border/60 bg-surface p-6 md:col-span-2">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Balance</div>
          <div className="mt-2 font-display text-6xl">${balance.toLocaleString()}</div>
          <div className="mt-1 text-sm text-muted-foreground">
            Threshold for <code className="font-mono text-brand">float.low</code>: $5,000
          </div>
        </div>
        <div className="rounded-xl border border-border/60 bg-surface p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Top up</div>
          <div className="mt-3 flex gap-2">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
            <button
              onClick={topup}
              className="inline-flex items-center gap-1 rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Mock top-up. Production supports wire and USDC rails.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
        <div className="border-b border-border/60 px-6 py-4">
          <h3 className="font-display text-xl">Ledger</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-6 py-2 text-left">Kind</th>
              <th className="px-6 py-2 text-left">Memo</th>
              <th className="px-6 py-2 text-right">Amount</th>
              <th className="px-6 py-2 text-right">When</th>
            </tr>
          </thead>
          <tbody>
            {ledger.map((e) => (
              <tr key={e.id} className="border-t border-border/40">
                <td className="px-6 py-3">
                  <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-xs">
                    {e.kind}
                  </span>
                </td>
                <td className="px-6 py-3 text-foreground/90">{e.memo}</td>
                <td
                  className={`px-6 py-3 text-right font-mono text-sm ${
                    e.amount >= 0 ? "text-brand" : "text-foreground/80"
                  }`}
                >
                  {e.amount >= 0 ? "+" : "−"}${Math.abs(e.amount).toLocaleString()}
                </td>
                <td className="px-6 py-3 text-right text-xs text-muted-foreground">{e.ts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// touch unused Minus import (kept for future outflow indicator)
void Minus;
