import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";
import { BrandLogo } from "../components/site/BrandLogo";

export const Route = createFileRoute("/signin")({
  head: () => ({
    meta: [
      { title: "Sign in — BitZaurus" },
      { name: "description", content: "Sign in to your BitZaurus tenant console." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const { signIn, session, hydrated } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hydrated && session) nav({ to: "/app" });
  }, [hydrated, session, nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn(email, password);
    setLoading(false);
    if (res.ok) {
      toast.success("Signed in");
      nav({ to: "/app" });
    } else {
      toast.error(res.error ?? "Sign in failed");
    }
  };

  return (
    <div className="hero-bg grain flex min-h-dvh items-center justify-center page-gutter">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-10 inline-flex" aria-label="Bitzaurus home">
          <BrandLogo />
        </Link>
        <div className="rounded-2xl border border-border/60 bg-surface/60 p-8 backdrop-blur">
          <h1 className="font-display text-3xl">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to the tenant console. Try{" "}
            <span className="font-mono text-brand">demo@bitzaurus.com</span> /{" "}
            <span className="font-mono text-brand">demo1234</span>.
          </p>

          <form className="mt-8 space-y-4" onSubmit={submit}>
            <Field label="Email">
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
              />
            </Field>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-brand py-2.5 text-sm font-medium text-brand-foreground disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/register" className="text-brand hover:underline">
              Apply to become a tenant
            </Link>
          </p>
        </div>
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
