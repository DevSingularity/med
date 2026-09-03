import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type TenantUser = {
  email: string;
  orgName: string;
  contactName: string;
  productInterest: "index-api" | "hosted" | "both";
  apiKey: string;
  floatBalance: number; // in USD
  createdAt: string;
};

type Session = {
  user: TenantUser;
  token: string;
};

type AuthContextValue = {
  session: Session | null;
  hydrated: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: Omit<TenantUser, "apiKey" | "floatBalance" | "createdAt">) => Promise<void>;
  signOut: () => void;
};

const STORAGE_KEY = "bitzaurus.session.v1";

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USER: TenantUser = {
  email: "demo@bitzaurus.com",
  orgName: "Demo Capital",
  contactName: "Alex Demo",
  productInterest: "both",
  apiKey: "sk_live_bz_demo_9f4c2e1a7d3b5c8e",
  floatBalance: 24500,
  createdAt: new Date("2025-01-15").toISOString(),
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSession(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: Session | null) => {
    setSession(next);
    if (typeof window === "undefined") return;
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const signIn = useCallback<AuthContextValue["signIn"]>(
    async (email, password) => {
      await new Promise((r) => setTimeout(r, 400));
      if (email.trim().toLowerCase() === DEMO_USER.email && password === "demo1234") {
        persist({ user: DEMO_USER, token: "demo-token" });
        return { ok: true };
      }
      // Also allow any previously registered user (stored under registrations)
      try {
        const raw = localStorage.getItem("bitzaurus.registrations.v1");
        const list: TenantUser[] = raw ? JSON.parse(raw) : [];
        const match = list.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
        if (match && password.length >= 6) {
          persist({ user: match, token: "mock-token" });
          return { ok: true };
        }
      } catch {
        /* ignore */
      }
      return { ok: false, error: "Invalid credentials. Try demo@bitzaurus.com / demo1234" };
    },
    [persist],
  );

  const register = useCallback<AuthContextValue["register"]>(
    async (payload) => {
      await new Promise((r) => setTimeout(r, 500));
      const user: TenantUser = {
        ...payload,
        apiKey: "sk_test_bz_" + Math.random().toString(36).slice(2, 18),
        floatBalance: 0,
        createdAt: new Date().toISOString(),
      };
      try {
        const raw = localStorage.getItem("bitzaurus.registrations.v1");
        const list: TenantUser[] = raw ? JSON.parse(raw) : [];
        list.push(user);
        localStorage.setItem("bitzaurus.registrations.v1", JSON.stringify(list));
      } catch {
        /* ignore */
      }
      persist({ user, token: "mock-token" });
    },
    [persist],
  );

  const signOut = useCallback(() => persist(null), [persist]);

  const value = useMemo<AuthContextValue>(
    () => ({ session, hydrated, signIn, register, signOut }),
    [session, hydrated, signIn, register, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
