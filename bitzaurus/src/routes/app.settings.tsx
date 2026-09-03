import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "../lib/auth";
import { Header } from "./app.keys";
import { toast } from "sonner";

export const Route = createFileRoute("/app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { session } = useAuth();
  const u = session!.user;
  const [org, setOrg] = useState(u.orgName);
  const [contact, setContact] = useState(u.contactName);
  const [funding, setFunding] = useState<"float" | "transfer">("float");
  const [broker, setBroker] = useState<"ic" | "rwa" | "undecided">("undecided");

  return (
    <div className="space-y-8">
      <Header title="Settings" subtitle="Org profile, funding mode, and broker preference." />

      <Card title="Organization">
        <Field label="Organization name">
          <Input value={org} onChange={setOrg} />
        </Field>
        <Field label="Primary contact">
          <Input value={contact} onChange={setContact} />
        </Field>
        <Field label="Email">
          <Input value={u.email} onChange={() => {}} disabled />
        </Field>
      </Card>

      <Card title="Funding mode">
        <div className="grid gap-3 md:grid-cols-2">
          <Radio
            active={funding === "float"}
            onClick={() => setFunding("float")}
            title="Float (prepaid)"
            desc="Wire funds ahead. Trades draw down instantly."
          />
          <Radio
            active={funding === "transfer"}
            onClick={() => setFunding("transfer")}
            title="Transfer (crypto rail)"
            desc="Per-trade USDC transfer. No prepaid balance."
          />
        </div>
      </Card>

      <Card title="Preferred broker type">
        <div className="grid gap-3 md:grid-cols-3">
          {(
            [
              ["ic", "IC (retail)"],
              ["rwa", "RWA / institutional"],
              ["undecided", "Undecided"],
            ] as const
          ).map(([k, l]) => (
            <Radio
              key={k}
              active={broker === k}
              onClick={() => setBroker(k)}
              title={l}
              desc=""
            />
          ))}
        </div>
      </Card>

      <div className="flex justify-end">
        <button
          onClick={() => toast.success("Settings saved (mock)")}
          className="rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-brand-foreground"
        >
          Save changes
        </button>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-surface p-6">
      <h3 className="font-display text-xl">{title}</h3>
      <div className="mt-4 grid gap-4">{children}</div>
    </div>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
function Input({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <input
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm disabled:opacity-60"
    />
  );
}
function Radio({
  active,
  onClick,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border p-4 text-left transition-colors ${
        active ? "border-brand bg-brand-soft" : "border-border bg-background hover:border-foreground/40"
      }`}
    >
      <div className="font-medium">{title}</div>
      {desc && <div className="mt-1 text-xs text-muted-foreground">{desc}</div>}
    </button>
  );
}
