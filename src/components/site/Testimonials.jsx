import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionLabel } from "@/components/site/Shared";

const testimonials = [
  { name: "Priya M.", role: "Cataract patient", initials: "PM",
    text: "Dr. Bhuiyan explained every step of my cataract evaluation clearly. The surgery went smoothly and my vision is better than I expected. Highly recommend." },
  { name: "Rohan S.", role: "Working professional", initials: "RS",
    text: "Finally a clinic that respects your time. The diagnosis was spot on for my dry eye issue and the treatment worked within a week." },
  { name: "Anita K.", role: "Parent", initials: "AK",
    text: "Took my mother for a comprehensive checkup. Calm, modern setup and a doctor who actually listens. The whole experience felt premium yet warm." },
  { name: "Vivek J.", role: "Regular checkup", initials: "VJ",
    text: "Excellent eye examination. Got a precise prescription update and useful guidance on digital eye strain. Top-class clinic in Andheri East." },
  { name: "Sneha R.", role: "Contact lens user", initials: "SR",
    text: "The refraction was thorough and my new lenses feel perfect. Loved the friendly approach and clear advice." },
  { name: "Mahesh P.", role: "Senior citizen", initials: "MP",
    text: "Compassionate care, modern equipment, and patient explanations. Very thankful to Dr. Bhuiyan for the careful approach." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-vc-bgAlt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>Patient stories</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="testimonials-heading">
              Trusted by patients across Mumbai
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 border border-slate-100 shadow-sm" data-testid="testimonials-rating">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div>
              <div className="font-bold text-vc-navy leading-none">Rated 4.9/5</div>
              <div className="text-xs text-vc-muted">by our patients</div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:shadow-vc-navy/5 hover:border-vc-teal/30 transition-all"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="w-7 h-7 text-vc-teal/30" />
              <p className="mt-3 text-vc-text text-sm leading-relaxed">{t.text}</p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vc-teal to-vc-cyan flex items-center justify-center text-white font-bold text-sm">
                  {t.initials}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-vc-navy text-sm">{t.name}</div>
                  <div className="text-xs text-vc-muted">{t.role}</div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
