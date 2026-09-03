import { Link } from "@tanstack/react-router";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border/60 bg-background">
      <div className="page-shell section-pad grid gap-[clamp(1.5rem,4vw,2.5rem)] md:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex" aria-label="Bitzaurus home">
            <BrandLogo />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            News-driven prediction markets, built for brokers and platforms.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            { label: "Index / API License", href: "/#product" },
            { label: "Hosted Platform", href: "/#product" },
            { label: "Infrastructure", href: "/infrastructure" },
            { label: "Pricing", href: "/pricing" },
            { label: "Status", href: "/status" },
          ]}
        />
        <FooterCol
          title="Developers"
          links={[
            { label: "Documentation", href: "/docs" },
            { label: "Quickstart", href: "/docs/quickstart" },
            { label: "Webhooks", href: "/docs/webhooks" },
            { label: "API reference", href: "/docs/events-markets" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { label: "Sign in", href: "/signin" },
            { label: "Register as tenant", href: "/register" },
            { label: "Contact", href: "mailto:partners@bitzaurus.com" },
            { label: "Legal", href: "/docs/overview" },
          ]}
        />
      </div>
      <div className="border-t border-border/60">
        <div className="page-shell flex flex-col items-start justify-between gap-2 py-[clamp(1rem,2.5dvh,1.5rem)] text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} BitZaurus, Inc. All rights reserved.</p>
          <p>Built for regulated brokers. Not investment advice.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            {l.href.startsWith("http") || l.href.startsWith("mailto:") ? (
              <a href={l.href} className="text-foreground/80 hover:text-brand">
                {l.label}
              </a>
            ) : (
              <Link to={l.href} className="text-foreground/80 hover:text-brand">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
