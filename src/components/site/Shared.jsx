import { motion } from "framer-motion";
import { Eye } from "lucide-react";

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export const stagger = {
  initial: {},
  whileInView: {},
  viewport: { once: true, margin: "-80px" },
  transition: { staggerChildren: 0.08 },
};

export function SectionLabel({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-vc-teal font-semibold ${className}`}
    >
      <span className="inline-block w-6 h-px bg-vc-teal" />
      {children}
    </span>
  );
}

export function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2" data-testid="brand-logo">
      <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-vc-navy to-vc-teal flex items-center justify-center shadow-md">
        <Eye className="w-5 h-5 text-white" strokeWidth={2} />
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-vc-cyan border-2 border-white" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-heading font-bold text-base ${light ? "text-white" : "text-vc-navy"}`}>
          Vision Care
        </span>
        <span className={`text-[10px] tracking-[0.22em] uppercase ${light ? "text-vc-cyan" : "text-vc-teal"}`}>
          n Cure Clinic
        </span>
      </div>
    </div>
  );
}

export const MotionDiv = motion.div;
