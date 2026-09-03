import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "../lib/auth";
import {
  LayoutDashboard,
  Key,
  Webhook,
  Wallet,
  LineChart,
  BookOpen,
  Settings,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "../components/site/BrandLogo";
import { ThemeToggle } from "../components/site/ThemeToggle";

export const Route = createFileRoute("/app")({
  ssr: false,
  component: AppLayout,
});

const NAV = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/keys", label: "API keys", icon: Key },
  { to: "/app/webhooks", label: "Webhooks", icon: Webhook },
  { to: "/app/float", label: "Float", icon: Wallet },
  { to: "/app/markets", label: "Markets", icon: LineChart },
  { to: "/app/docs", label: "Documentation", icon: BookOpen },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

function AppLayout() {
  const { session, hydrated, signOut } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    if (hydrated && !session) nav({ to: "/signin" });
  }, [hydrated, session, nav]);

  if (!hydrated || !session) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="hidden w-64 shrink-0 border-r border-border/60 bg-surface/40 md:flex md:flex-col">
        <Link to="/" className="flex items-center gap-3 border-b border-border/60 px-6 py-5">
          <BrandLogo imgClassName="h-3.5 md:h-3.5" />
          <span className="ml-auto text-[10px] uppercase tracking-widest text-muted-foreground">
            Tenant
          </span>
        </Link>
        <nav className="flex-1 space-y-1 p-4">
          {NAV.map((n) => {
            const active = n.exact ? loc.pathname === n.to : loc.pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-foreground/80 hover:bg-surface"
                }`}
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border/60 p-4">
          <div className="mb-3 rounded-lg bg-background p-3">
            <div className="text-xs text-muted-foreground">Signed in as</div>
            <div className="truncate text-sm font-medium">{session.user.email}</div>
            <div className="truncate text-xs text-muted-foreground">{session.user.orgName}</div>
          </div>
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <span className="text-xs text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <button
            onClick={() => {
              signOut();
              nav({ to: "/" });
            }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 overflow-x-hidden">
        <div className="page-shell py-8 md:py-12">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
