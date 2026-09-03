import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "./app.keys";
import { CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/webhooks")({
  component: Webhooks,
});

const DELIVERIES = [
  { id: "wh_9a", evt: "trade.filled", status: 200, ts: "2m ago" },
  { id: "wh_9b", evt: "event.resolved", status: 200, ts: "1h ago" },
  { id: "wh_9c", evt: "trade.filled", status: 200, ts: "3h ago" },
  { id: "wh_9d", evt: "float.low", status: 500, ts: "1d ago" },
  { id: "wh_9e", evt: "trade.filled", status: 200, ts: "2d ago" },
];

function Webhooks() {
  const [url, setUrl] = useState("https://api.yourbroker.com/bitzaurus/webhook");
  const [secret, setSecret] = useState("whsec_bz_" + Math.random().toString(36).slice(2, 20));

  return (
    <div className="space-y-8">
      <Header title="Webhooks" subtitle="Where we send signed events for your tenancy." />

      <div className="rounded-xl border border-border/60 bg-surface p-6">
        <h3 className="font-display text-xl">Endpoint</h3>
        <div className="mt-4 grid gap-4">
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
              URL
            </span>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-mono"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
              Signing secret
              <button
                onClick={() => {
                  setSecret("whsec_bz_" + Math.random().toString(36).slice(2, 20));
                  toast("Secret rotated");
                }}
                className="inline-flex items-center gap-1 normal-case text-brand"
              >
                <RefreshCw className="h-3 w-3" /> Rotate
              </button>
            </span>
            <input
              value={secret}
              readOnly
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-mono"
            />
          </label>
          <div className="flex justify-end">
            <button
              onClick={() => toast.success("Webhook saved")}
              className="rounded-md bg-brand px-5 py-2 text-sm font-medium text-brand-foreground"
            >
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
        <div className="border-b border-border/60 px-6 py-4">
          <h3 className="font-display text-xl">Recent deliveries</h3>
        </div>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-6 py-2 text-left">ID</th>
              <th className="px-6 py-2 text-left">Event</th>
              <th className="px-6 py-2 text-left">Status</th>
              <th className="px-6 py-2 text-right">When</th>
            </tr>
          </thead>
          <tbody>
            {DELIVERIES.map((d) => (
              <tr key={d.id} className="border-t border-border/40">
                <td className="px-6 py-3 font-mono text-xs">{d.id}</td>
                <td className="px-6 py-3 font-mono text-xs">{d.evt}</td>
                <td className="px-6 py-3">
                  {d.status === 200 ? (
                    <span className="inline-flex items-center gap-1 text-brand">
                      <CheckCircle2 className="h-3 w-3" /> 200 OK
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <AlertCircle className="h-3 w-3" /> 500 Retrying
                    </span>
                  )}
                </td>
                <td className="px-6 py-3 text-right text-xs text-muted-foreground">{d.ts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
