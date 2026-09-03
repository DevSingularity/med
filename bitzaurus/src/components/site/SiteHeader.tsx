import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { useAuth } from "../../lib/auth";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { to: "/#product", label: "Product" },
  { to: "/infrastructure", label: "Infrastructure", match: "/infrastructure" },
  { to: "/pricing", label: "Pricing", match: "/pricing" },
  { to: "/docs", label: "Documentation", match: "/docs" },
] as const;

function NavLink({
  to,
  label,
  match,
  onClick,
}: {
  to: string;
  label: string;
  match?: string;
  onClick?: () => void;
}) {
  const { pathname } = useLocation();
  const active = match
    ? pathname === match || pathname.startsWith(`${match}/`)
    : false;

  const className = active
    ? "px-3 py-2.5 text-sm font-medium text-brand transition-colors"
    : "px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground";

  if (to.startsWith("/#")) {
    return (
      <a href={to} onClick={onClick} className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link to={to} onClick={onClick} className={className} aria-current={active ? "page" : undefined}>
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const { session, hydrated } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="page-shell flex h-[var(--header-nav-h)] items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center" aria-label="Bitzaurus home">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                label={n.label}
                match={"match" in n ? n.match : undefined}
              />
            ))}
          </nav>

          <div className="hidden items-stretch gap-2 xl:flex">
            <ThemeToggle className="h-auto border-border/70 bg-transparent px-3 text-muted-foreground hover:bg-surface hover:text-foreground" />
            {hydrated && session ? (
              <Link
                to="/app"
                className="inline-flex items-center bg-ink px-5 font-mono text-xs font-semibold uppercase tracking-wide text-paper transition-opacity hover:opacity-90"
              >
                Open console
              </Link>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="inline-flex items-center border border-border/70 bg-transparent px-5 font-mono text-xs font-semibold uppercase tracking-wide text-foreground transition-colors hover:bg-surface"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center bg-brand px-5 font-mono text-xs font-semibold uppercase tracking-wide text-brand-foreground transition-[filter] hover:brightness-105"
                >
                  Create account
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle className="border-border/70 text-muted-foreground hover:bg-surface hover:text-foreground" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center border border-border/70 text-foreground"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-[var(--header-h)] z-40 overflow-y-auto bg-background xl:hidden">
          <div className="page-shell flex flex-col gap-1 py-6">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                label={n.label}
                match={"match" in n ? n.match : undefined}
                onClick={() => setOpen(false)}
              />
            ))}
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center gap-0.5 font-mono text-xs font-semibold uppercase tracking-wide text-brand"
            >
              Start building
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <div className="mt-6 flex flex-col gap-2 border-t border-border/70 pt-6">
              {hydrated && session ? (
                <Link
                  to="/app"
                  onClick={() => setOpen(false)}
                  className="bg-ink px-4 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wide text-paper"
                >
                  Open console
                </Link>
              ) : (
                <>
                  <Link
                    to="/signin"
                    onClick={() => setOpen(false)}
                    className="border border-border/70 bg-transparent px-4 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wide text-foreground"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="bg-brand px-4 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wide text-brand-foreground"
                  >
                    Create account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
