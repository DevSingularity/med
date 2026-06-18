import { motion } from "framer-motion";
import { Eye, Glasses, ScanEye, Sparkles, Activity, ShieldPlus, RefreshCcw, ClipboardCheck, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/site/Shared";

const services = [
  { icon: Eye, title: "Comprehensive Eye Checkups", desc: "Full evaluation \u2014 vision, pressure, retina, and overall eye health." },
  { icon: ScanEye, title: "Vision Assessment", desc: "Precise testing for clarity, focus, and visual performance." },
  { icon: Glasses, title: "Refraction Error Correction", desc: "Custom prescriptions for spectacles and contact lenses." },
  { icon: ClipboardCheck, title: "Cataract Evaluation", desc: "Detailed assessment to plan safe, effective treatment." },
  { icon: Sparkles, title: "Cataract Surgery", desc: "Modern surgical care with clear, lasting visual outcomes." },
  { icon: Activity, title: "Eye Disease Diagnosis", desc: "Early detection of glaucoma, dry eye, retinal & other conditions." },
  { icon: ShieldPlus, title: "Preventive Eye Care", desc: "Personalized guidance to protect long-term vision health." },
  { icon: RefreshCcw, title: "Follow-up Consultations", desc: "Ongoing care to track progress and adjust treatment plans." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-vc-bgAlt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionLabel>What we offer</SectionLabel>
          <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="services-heading">
            Eye care services, <span className="text-gradient">end to end</span>
          </h2>
          <p className="mt-5 text-vc-muted text-base md:text-lg">
            From routine checkups to cataract surgery &mdash; accurate diagnosis, modern treatment, and personalized attention at every step.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group relative bg-white rounded-2xl border border-slate-100 p-6 hover:border-vc-teal/40 hover:shadow-xl hover:shadow-vc-navy/5 transition-all overflow-hidden"
              data-testid={`service-card-${i}`}
            >
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-vc-cyan/0 group-hover:bg-vc-cyan/20 transition-all duration-500" />
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-vc-teal/15 to-vc-cyan/25 flex items-center justify-center">
                <s.icon className="w-5 h-5 text-vc-teal" strokeWidth={1.75} />
              </div>
              <h3 className="relative mt-5 font-heading font-semibold text-vc-navy text-lg leading-snug">
                {s.title}
              </h3>
              <p className="relative mt-2 text-sm text-vc-muted leading-relaxed">{s.desc}</p>
              <a href="#book" className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold text-vc-teal hover:text-vc-tealDark">
                Learn more <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
