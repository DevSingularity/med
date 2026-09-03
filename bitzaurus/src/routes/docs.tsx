import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";
import { DOCS, DOC_SECTIONS } from "../lib/docs";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — BitZaurus" },
      { name: "description", content: "Cascade API docs: quickstart, auth, webhooks, and more." },
      { property: "og:title", content: "BitZaurus Documentation" },
      { property: "og:url", content: "/docs" },
    ],
    links: [{ rel: "canonical", href: "/docs" }],
  }),
  component: DocsLayout,
});

function DocsLayout() {
  const loc = useLocation();
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <div className="page-shell flex gap-[clamp(1.5rem,4vw,2.5rem)] py-[clamp(2rem,5dvh,3rem)]">
        <aside className="sticky top-[calc(var(--header-h)+1rem)] hidden h-[calc(100dvh-var(--header-h)-2rem)] w-[clamp(12rem,18vw,15rem)] shrink-0 overflow-y-auto md:block">
          <nav className="space-y-6">
            {DOC_SECTIONS.map((section) => (
              <div key={section}>
                <h4 className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {section}
                </h4>
                <ul className="space-y-1">
                  {DOCS.filter((d) => d.section === section).map((d) => {
                    const href = `/docs/${d.slug}`;
                    const active = loc.pathname === href;
                    return (
                      <li key={d.slug}>
                        <Link
                          to="/docs/$slug"
                          params={{ slug: d.slug }}
                          className={`block rounded-md px-2 py-1.5 text-sm transition-colors ${
                            active
                              ? "bg-brand-soft text-brand"
                              : "text-foreground/80 hover:bg-surface"
                          }`}
                        >
                          {d.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
