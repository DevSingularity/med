import { motion } from "framer-motion";
import { Stethoscope, HeartHandshake, Microscope, ShieldCheck } from "lucide-react";

const items = [
  { icon: Stethoscope, label: "Experienced Eye Surgeon" },
  { icon: HeartHandshake, label: "Patient-Centered Care" },
  { icon: Microscope, label: "Advanced Diagnostics" },
  { icon: ShieldCheck, label: "Safe Surgical Care" },
];

export default function TrustStrip() {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex items-center gap-3"
              data-testid={`trust-item-${i}`}
            >
              <div className="w-12 h-12 rounded-xl bg-vc-teal/10 flex items-center justify-center">
                <it.icon className="w-5 h-5 text-vc-teal" strokeWidth={1.75} />
              </div>
              <span className="font-heading font-semibold text-vc-navy text-sm md:text-base">
                {it.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
