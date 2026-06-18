import { motion } from "framer-motion";
import { Star, ShieldCheck, MapPin, Stethoscope, Phone, CalendarCheck } from "lucide-react";
import { IMAGES, CLINIC } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-20 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-vc-bgAlt via-white to-white" />
      <div className="absolute -top-32 -right-24 -z-10 w-[520px] h-[520px] rounded-full blur-3xl opacity-50"
           style={{ background: "radial-gradient(circle, rgba(94,230,230,0.45) 0%, rgba(0,166,166,0) 60%)" }} />
      <div className="absolute -bottom-40 -left-24 -z-10 w-[480px] h-[480px] rounded-full blur-3xl opacity-40"
           style={{ background: "radial-gradient(circle, rgba(15,39,68,0.18) 0%, rgba(15,39,68,0) 60%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vc-teal/10 text-vc-teal text-xs font-semibold tracking-wide" data-testid="hero-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-vc-teal pulse-glow" />
            Now accepting new patients in Andheri East
          </span>

          <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-vc-navy" data-testid="hero-headline">
            Expert Eye Care for a{" "}
            <span className="text-gradient">Clearer Future</span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-vc-muted leading-relaxed max-w-xl" data-testid="hero-subheadline">
            Comprehensive eye examinations, advanced diagnostics, cataract surgery, and personalized
            treatment by <span className="font-semibold text-vc-navy">{CLINIC.doctor}</span> &mdash; your trusted ophthalmologist in Mumbai.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#book"
               className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-vc-teal text-white font-semibold shadow-lg shadow-vc-teal/25 hover:bg-vc-tealDark hover:shadow-xl transition-all lift"
               data-testid="hero-book-btn">
              <CalendarCheck className="w-5 h-5" /> Book Appointment
            </a>
            <a href={`tel:${CLINIC.phoneRaw}`}
               className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-vc-navy border border-vc-navy/15 font-semibold hover:bg-vc-bgAlt transition-all lift"
               data-testid="hero-call-btn">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
            {[
              { icon: Star, label: "4.9\u2605 Rating", sub: "Patient reviews" },
              { icon: Stethoscope, label: "Eye Surgeon", sub: "Experienced" },
              { icon: ShieldCheck, label: "Cataract", sub: "Surgery expert" },
              { icon: MapPin, label: "Andheri East", sub: "Near Chakala Metro" },
            ].map((t) => (
              <div key={t.label} className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-vc-cyan/20 flex items-center justify-center shrink-0">
                  <t.icon className="w-4 h-4 text-vc-teal" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-vc-navy">{t.label}</div>
                  <div className="text-xs text-vc-muted">{t.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-vc-navy/10">
            <img
              src={IMAGES.hero}
              alt="Patient receiving an eye examination"
              className="w-full h-full object-cover"
              loading="eager"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-vc-navy/40 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="absolute -bottom-8 -left-4 md:-left-12 glass rounded-2xl p-5 shadow-xl w-[260px] md:w-[300px] animate-float"
            data-testid="hero-floating-card"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-vc-teal to-vc-cyan flex items-center justify-center">
                <CalendarCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-vc-muted uppercase tracking-wider">Quick booking</div>
                <div className="text-sm font-semibold text-vc-navy">Same-week slots available</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-1.5">
              {["Mon", "Tue", "Wed"].map((d, i) => (
                <div key={d} className={`text-center py-2 rounded-lg text-xs font-semibold ${i === 1 ? "bg-vc-teal text-white" : "bg-white text-vc-navy border border-slate-200"}`}>
                  {d}
                </div>
              ))}
            </div>
            <a href="#book" className="mt-3 block text-center w-full py-2.5 rounded-lg bg-vc-navy text-white text-xs font-semibold hover:bg-vc-navy/90 transition-colors">
              Reserve a slot &rarr;
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -top-4 -right-2 md:-right-6 bg-white rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-2"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div>
              <div className="text-sm font-bold text-vc-navy leading-none">4.9/5</div>
              <div className="text-[10px] text-vc-muted">Patient rating</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
