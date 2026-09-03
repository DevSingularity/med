import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "../lib/auth";
import { Copy, Trash2, Plus, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/keys")({
  component: Keys,
});

type ApiKey = {
  id: string;
  label: string;
  scope: "read" | "trade" | "admin";
  key: string;
  createdAt: string;
};

function Keys() {
  const { session } = useAuth();
  const [keys, setKeys] = useState<ApiKey[]>([
    {
      id: "k1",
      label: "Production · trade",
      scope: "trade",
      key: session!.user.apiKey,
      createdAt: session!.user.createdAt,
    },
    {
      id: "k2",
      label: "Sandbox · read",
      scope: "read",
      key: "sk_test_bz_read_" + Math.random().toString(36).slice(2, 12),
      createdAt: new Date().toISOString(),
    },
  ]);
  const [label, setLabel] = useState("");
  const [scope, setScope] = useState<"read" | "trade" | "admin">("read");

  const create = () => {
    if (!label) return;
    const k: ApiKey = {
      id: Math.random().toString(36).slice(2, 8),
      label,
      scope,
      key: "sk_live_bz_" + Math.random().toString(36).slice(2, 18),
      createdAt: new Date().toISOString(),
    };
    setKeys((k2) => [k, ...k2]);
    setLabel("");
    toast.success("API key created");
  };

  return (
    <div className="space-y-8">
      <Header title="API keys" subtitle="Create scoped tenant keys. Never expose admin keys client-side." />

      <div className="rounded-xl border border-border/60 bg-surface p-6">
        <h3 className="font-display text-xl">Create key</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Label — e.g. Production · trade"
            className="rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as ApiKey["scope"])}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="read">read</option>
            <option value="trade">trade</option>
            <option value="admin">admin</option>
          </select>
          <button
            onClick={create}
            className="inline-flex items-center gap-1 rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <Plus className="h-4 w-4" /> Create
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border/60 text-xs uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left">Label</th>
              <th className="px-4 py-3 text-left">Scope</th>
              <th className="px-4 py-3 text-left">Key</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <KeyRow
                key={k.id}
                k={k}
                onRevoke={() => {
                  setKeys((all) => all.filter((x) => x.id !== k.id));
                  toast("Key revoked");
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KeyRow({ k, onRevoke }: { k: ApiKey; onRevoke: () => void }) {
  const [copied, setCopied] = useState(false);
  const [reveal, setReveal] = useState(false);
  const masked = k.key.slice(0, 12) + "…" + k.key.slice(-4);
  return (
    <tr className="border-b border-border/40 last:border-0">
      <td className="px-4 py-3">{k.label}</td>
      <td className="px-4 py-3">
        <span className="rounded-full bg-brand-soft px-2 py-0.5 font-mono text-xs text-brand">
          {k.scope}
        </span>
      </td>
      <td className="px-4 py-3">
        <button
          onClick={() => setReveal((r) => !r)}
          className="font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          {reveal ? k.key : masked}
        </button>
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground">
        {new Date(k.createdAt).toLocaleDateString()}
      </td>
      <td className="px-4 py-3 text-right">
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(k.key);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="mr-2 inline-flex items-center gap-1 rounded px-2 py-1 text-xs hover:bg-surface-2"
        >
          {copied ? <Check className="h-3 w-3 text-brand" /> : <Copy className="h-3 w-3" />}
        </button>
        <button
          onClick={onRevoke}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </td>
    </tr>
  );
}

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h1 className="font-display text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
