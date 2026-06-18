import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { SectionLabel } from "@/components/site/Shared";

const articles = [
  { tag: "Common Symptoms", title: "Causes of Red Eyes", time: "4 min read",
    img: "https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?auto=format&fit=crop&w=900&q=70" },
  { tag: "Seasonal Care", title: "Common Summer Eye Diseases", time: "5 min read",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=70" },
  { tag: "Habits", title: "Daily Eye Care Habits That Matter", time: "3 min read",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=70" },
  { tag: "Digital Wellness", title: "Preventing Digital Eye Strain", time: "6 min read",
    img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=70" },
  { tag: "Awareness", title: "Cataracts: What You Should Know", time: "5 min read",
    img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=70" },
  { tag: "Lifestyle", title: "Vision Protection Tips for Everyday Life", time: "4 min read",
    img: "https://images.unsplash.com/photo-1606729117273-aa4dc20b95dc?auto=format&fit=crop&w=900&q=70" },
];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>Eye health, simplified</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="education-heading">
              Resources to keep your <span className="text-gradient">vision sharp</span>
            </h2>
            <p className="mt-5 text-vc-muted text-base md:text-lg">
              Practical, easy-to-read guides written for patients &mdash; not specialists.
            </p>
          </div>
          <a href="#book"
             className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vc-navy text-white font-semibold hover:bg-vc-navy/90 transition-all lift"
             data-testid="education-cta">
            Schedule an Eye Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-vc-navy/5 transition-all"
              data-testid={`article-card-${i}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={a.img} alt={a.title} loading="lazy"
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold uppercase tracking-wider text-vc-teal">
                  {a.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-vc-navy text-lg leading-snug group-hover:text-vc-teal transition-colors">
                  {a.title}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-vc-muted">
                    <Clock className="w-3.5 h-3.5" /> {a.time}
                  </span>
                  <ArrowRight className="w-4 h-4 text-vc-teal" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
