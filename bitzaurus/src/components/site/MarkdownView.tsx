import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function MarkdownView({ body }: { body: string }) {
  // Minimal markdown-ish renderer: headings, code fences, tables, links, lists.
  const blocks = parse(body);
  return (
    <div className="prose-custom space-y-6">
      {blocks.map((b, i) => renderBlock(b, i))}
    </div>
  );
}

type Block =
  | { type: "h1" | "h2" | "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

function parse(src: string): Block[] {
  const lines = src.split("\n");
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```")) {
      const lang = l.slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push({ type: "code", lang, code: buf.join("\n") });
      continue;
    }
    if (l.startsWith("# ")) {
      out.push({ type: "h1", text: l.slice(2) });
      i++;
      continue;
    }
    if (l.startsWith("## ")) {
      out.push({ type: "h2", text: l.slice(3) });
      i++;
      continue;
    }
    if (l.startsWith("### ")) {
      out.push({ type: "h3", text: l.slice(4) });
      i++;
      continue;
    }
    if (l.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      out.push({ type: "ul", items });
      continue;
    }
    if (l.startsWith("| ")) {
      const head = l
        .split("|")
        .slice(1, -1)
        .map((s) => s.trim());
      i += 2; // skip separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("| ")) {
        rows.push(
          lines[i]
            .split("|")
            .slice(1, -1)
            .map((s) => s.trim()),
        );
        i++;
      }
      out.push({ type: "table", head, rows });
      continue;
    }
    if (l.trim() === "") {
      i++;
      continue;
    }
    // gather paragraph
    const buf: string[] = [l];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("| ")
    ) {
      buf.push(lines[i]);
      i++;
    }
    out.push({ type: "p", text: buf.join(" ") });
  }
  return out;
}

function renderBlock(b: Block, k: number): React.ReactNode {
  switch (b.type) {
    case "h1":
      return (
        <h1 key={k} className="font-display text-5xl">
          {b.text}
        </h1>
      );
    case "h2":
      return (
        <h2 key={k} className="mt-10 font-display text-3xl">
          {b.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={k} className="mt-6 font-display text-2xl">
          {b.text}
        </h3>
      );
    case "p":
      return (
        <p key={k} className="text-foreground/90 leading-relaxed">
          {inline(b.text)}
        </p>
      );
    case "ul":
      return (
        <ul key={k} className="list-disc space-y-1 pl-6 text-foreground/90">
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      );
    case "code":
      return <CodeBlock key={k} code={b.code} lang={b.lang} />;
    case "table":
      return (
        <div key={k} className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-surface-2/60">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-4 py-2 text-left font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-t border-border">
                  {r.map((c, ci) => (
                    <td key={ci} className="px-4 py-2 align-top">
                      {inline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function inline(text: string): React.ReactNode {
  // handle `code`, [link](href), **bold**
  const nodes: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("`"))
      nodes.push(
        <code
          key={i++}
          className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.9em] text-brand"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    else if (tok.startsWith("**"))
      nodes.push(
        <strong key={i++} className="text-foreground">
          {tok.slice(2, -2)}
        </strong>,
      );
    else {
      const lm = /\[([^\]]+)\]\(([^)]+)\)/.exec(tok)!;
      nodes.push(
        <a key={i++} href={lm[2]} className="text-brand underline underline-offset-2">
          {lm[1]}
        </a>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-[oklch(0.14_0.015_200)]">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-2 text-xs text-muted-foreground">
        <span className="font-mono">{lang || "sh"}</span>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs hover:bg-surface"
        >
          {copied ? <Check className="h-3 w-3 text-brand" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm text-foreground/90">{code}</pre>
    </div>
  );
}
