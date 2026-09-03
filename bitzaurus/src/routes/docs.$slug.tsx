import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DOCS, getDoc } from "../lib/docs";
import { MarkdownView } from "../components/site/MarkdownView";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const doc = getDoc(params.slug);
    if (!doc) throw notFound();
    return { doc };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.doc.title} — BitZaurus Docs` },
          { name: "description", content: loaderData.doc.summary },
          { property: "og:title", content: `${loaderData.doc.title} — BitZaurus` },
          { property: "og:url", content: `/docs/${loaderData.doc.slug}` },
        ]
      : [{ title: "Not found" }, { name: "robots", content: "noindex" }],
    links: loaderData ? [{ rel: "canonical", href: `/docs/${loaderData.doc.slug}` }] : [],
  }),
  component: DocPage,
  notFoundComponent: DocNotFound,
});

function DocPage() {
  const { doc } = Route.useLoaderData();
  const idx = DOCS.findIndex((d) => d.slug === doc.slug);
  const prev = DOCS[idx - 1];
  const next = DOCS[idx + 1];
  return (
    <article>
      <p className="text-xs uppercase tracking-[0.3em] text-brand">{doc.section}</p>
      <MarkdownView body={doc.body} />
      <div className="mt-16 grid gap-4 border-t border-border/60 pt-8 md:grid-cols-2">
        {prev ? (
          <Link
            to="/docs/$slug"
            params={{ slug: prev.slug }}
            className="rounded-lg border border-border p-4 hover:bg-surface"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ArrowLeft className="h-3 w-3" /> Previous
            </div>
            <div className="mt-1 font-display text-lg">{prev.title}</div>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            to="/docs/$slug"
            params={{ slug: next.slug }}
            className="rounded-lg border border-border p-4 text-right hover:bg-surface"
          >
            <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
              Next <ArrowRight className="h-3 w-3" />
            </div>
            <div className="mt-1 font-display text-lg">{next.title}</div>
          </Link>
        )}
      </div>
    </article>
  );
}

function DocNotFound() {
  return (
    <div>
      <h1 className="font-display text-4xl">Article not found</h1>
      <p className="mt-2 text-muted-foreground">
        This doc doesn't exist. <Link to="/docs" className="text-brand">Back to docs</Link>.
      </p>
    </div>
  );
}
