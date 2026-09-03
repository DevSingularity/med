import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { BrandLogo } from "../components/site/BrandLogo";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Become a BitZaurus tenant" },
      {
        name: "description",
        content: "Apply to license the Cascade API or launch the hosted BitZaurus platform.",
      },
    ],
    links: [{ rel: "canonical", href: "/register" }],
  }),
  component: Register,
});

type Form = {
  orgName: string;
  website: string;
  country: string;
  contactName: string;
  email: string;
  productInterest: "index-api" | "hosted" | "both";
  volume: string;
  webhookUrl: string;
  brokerType: "ic" | "rwa" | "undecided";
};

const STEPS = ["Organization", "Product", "Technical", "Review"];

function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<Form>({
    orgName: "",
    website: "",
    country: "",
    contactName: "",
    email: "",
    productInterest: "both",
    volume: "",
    webhookUrl: "",
    brokerType: "undecided",
  });

  const update = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return form.orgName && form.country && form.contactName && form.email;
    if (step === 2) return !!form.volume;
    return true;
  };

  const submit = async () => {
    await register({
      email: form.email,
      orgName: form.orgName,
      contactName: form.contactName,
      productInterest: form.productInterest,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="hero-bg grain flex min-h-dvh items-center justify-center page-gutter">
        <div className="w-full max-w-lg rounded-2xl border border-brand/40 bg-surface/60 p-[clamp(1.5rem,4vw,2.5rem)] text-center backdrop-blur">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-brand-foreground">
            <Check className="h-6 w-6" />
          </div>
          <h1 className="mt-6 font-display text-display-md">Application received.</h1>
          <p className="mt-4 text-muted-foreground">
            We'll review and issue your tenant keys shortly. In the meantime, explore the console
            with your demo profile.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button
              onClick={() => nav({ to: "/app" })}
              className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground"
            >
              Open console
            </button>
            <Link
              to="/docs"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium"
            >
              Read the docs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-bg grain min-h-dvh page-gutter py-[clamp(2rem,5dvh,3rem)]">
      <div className="mx-auto w-full max-w-2xl">
        <Link to="/" className="mb-10 inline-flex" aria-label="Bitzaurus home">
          <BrandLogo />
        </Link>

        <div className="rounded-2xl border border-border/60 bg-surface/60 p-8 backdrop-blur md:p-10">
          <div className="mb-8 flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                    i <= step
                      ? "bg-brand text-brand-foreground"
                      : "border border-border text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`hidden text-xs uppercase tracking-widest md:inline ${
                    i === step ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="h-px flex-1 bg-border" />
                )}
              </div>
            ))}
          </div>

          <h1 className="font-display text-3xl">{STEPS[step]}</h1>

          {step === 0 && (
            <div className="mt-6 grid gap-4">
              <Field label="Company name">
                <Input value={form.orgName} onChange={(v) => update("orgName", v)} />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Website">
                  <Input
                    value={form.website}
                    placeholder="https://"
                    onChange={(v) => update("website", v)}
                  />
                </Field>
                <Field label="Country">
                  <Input value={form.country} onChange={(v) => update("country", v)} />
                </Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Contact name">
                  <Input value={form.contactName} onChange={(v) => update("contactName", v)} />
                </Field>
                <Field label="Contact email">
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(v) => update("email", v)}
                  />
                </Field>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="mt-6 grid gap-3">
              {(
                [
                  ["index-api", "Index / API License", "Keep my UI. License Cascade."],
                  ["hosted", "Hosted Platform", "White-label the full journey."],
                  ["both", "Both / undecided", "Talk me through the options."],
                ] as const
              ).map(([key, label, desc]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => update("productInterest", key)}
                  className={`rounded-xl border p-5 text-left transition-colors ${
                    form.productInterest === key
                      ? "border-brand bg-brand-soft"
                      : "border-border bg-background hover:border-foreground/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl">{label}</span>
                    {form.productInterest === key && <Check className="h-4 w-4 text-brand" />}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 grid gap-4">
              <Field label="Estimated monthly trade volume (USD)">
                <Input
                  value={form.volume}
                  placeholder="e.g. 500,000"
                  onChange={(v) => update("volume", v)}
                />
              </Field>
              <Field label="Webhook URL (optional)">
                <Input
                  value={form.webhookUrl}
                  placeholder="https://api.yourbroker.com/bitzaurus"
                  onChange={(v) => update("webhookUrl", v)}
                />
              </Field>
              <Field label="Preferred broker type">
                <div className="grid gap-2 md:grid-cols-3">
                  {(
                    [
                      ["ic", "IC (retail)"],
                      ["rwa", "RWA / institutional"],
                      ["undecided", "Undecided"],
                    ] as const
                  ).map(([k, l]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => update("brokerType", k)}
                      className={`rounded-md border px-3 py-2 text-sm ${
                        form.brokerType === k
                          ? "border-brand bg-brand-soft text-foreground"
                          : "border-border"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="mt-6 space-y-3 text-sm">
              {[
                ["Company", form.orgName],
                ["Website", form.website || "—"],
                ["Country", form.country],
                ["Contact", `${form.contactName} · ${form.email}`],
                ["Product interest", form.productInterest],
                ["Est. volume", form.volume || "—"],
                ["Webhook URL", form.webhookUrl || "—"],
                ["Broker type", form.brokerType],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border/60 py-2">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="text-foreground">{v}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                disabled={!canNext()}
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-1 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground disabled:opacity-60"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground"
              >
                Submit application
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have keys?{" "}
          <Link to="/signin" className="text-brand hover:underline">
            Sign in
          </Link>
        </p>
      </div>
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
  type = "text",
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
    />
  );
}
