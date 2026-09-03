import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "./app.keys";
import { DOCS, DOC_SECTIONS } from "../lib/docs";
import { useAuth } from "../lib/auth";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/app/docs")({
  component: AppDocs,
});

function AppDocs() {
  const { session } = useAuth();
  return (
    <div className="space-y-8">
      <Header title="Documentation" subtitle="Everything you need to integrate Cascade." />

      <div className="flex items-center gap-3 rounded-xl border border-brand/40 bg-brand-soft px-5 py-3 text-sm text-brand">
        <CheckCircle2 className="h-4 w-4" />
        You are signed in as {session!.user.email} — code samples will show your tenant scopes.
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {DOC_SECTIONS.map((s) => (
          <div key={s} className="rounded-xl border border-border/60 bg-surface p-6">
            <h3 className="font-display text-xl">{s}</h3>
            <ul className="mt-4 space-y-2">
              {DOCS.filter((d) => d.section === s).map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/docs/$slug"
                    params={{ slug: d.slug }}
                    className="group flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-surface-2"
                  >
                    <span>{d.title}</span>
                    <ArrowUpRight className="h-3 w-3 text-muted-foreground group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
