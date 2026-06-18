import { motion } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { CLINIC } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-vc-navy">
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-20 w-[400px] h-[400px] rounded-full blur-3xl opacity-50"
             style={{ background: "radial-gradient(circle, rgba(94,230,230,0.4) 0%, rgba(0,166,166,0) 60%)" }} />
        <div className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
             style={{ background: "radial-gradient(circle, rgba(0,166,166,0.5) 0%, rgba(0,166,166,0) 60%)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-vc-cyan text-xs font-semibold tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-vc-cyan pulse-glow" />
          Same-week appointments available
        </span>
        <h2 className="mt-6 font-heading text-4xl md:text-6xl font-bold text-white tracking-tight" data-testid="final-cta-heading">
          Clear vision <span className="text-vc-cyan">starts here.</span>
        </h2>
        <p className="mt-5 text-white/75 text-base md:text-lg max-w-2xl mx-auto">
          Schedule your consultation and receive expert eye care tailored to your needs by {CLINIC.doctor}.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#book"
             className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-vc-teal text-white font-semibold shadow-lg shadow-vc-teal/40 hover:bg-vc-tealDark transition-all lift"
             data-testid="final-cta-book">
            <CalendarCheck className="w-5 h-5" /> Book Appointment
          </a>
          <a href={`tel:${CLINIC.phoneRaw}`}
             className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white border border-white/20 font-semibold hover:bg-white/15 transition-all backdrop-blur"
             data-testid="final-cta-call">
            <Phone className="w-5 h-5" /> {CLINIC.phone}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
