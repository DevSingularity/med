import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { Logo } from "@/components/site/Shared";
import { CLINIC } from "@/lib/constants";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#why-us", label: "Why Us" },
  { href: "#education", label: "Resources" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-sm"
          : "bg-transparent"
      }`}
      data-testid="site-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 md:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="shrink-0"><Logo /></a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm font-medium text-vc-text hover:text-vc-teal transition-colors"
                data-testid={`nav-link-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${CLINIC.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-vc-navy hover:text-vc-teal transition-colors"
              data-testid="nav-call-btn"
            >
              <Phone className="w-4 h-4" /> {CLINIC.phone}
            </a>
            <a
              href="#book"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-vc-teal hover:bg-vc-tealDark shadow-md hover:shadow-lg transition-all lift"
              data-testid="nav-book-btn"
            >
              <CalendarCheck className="w-4 h-4" /> Book Appointment
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg text-vc-navy hover:bg-slate-100"
              data-testid="nav-menu-toggle"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden py-4 border-t border-slate-100"
          >
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-vc-text hover:bg-slate-50 rounded-lg"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${CLINIC.phoneRaw}`}
                className="px-3 py-2.5 text-sm font-medium text-vc-teal"
              >
                Call {CLINIC.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
