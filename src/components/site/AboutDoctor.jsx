import { motion } from "framer-motion";
import { Award, GraduationCap, HeartHandshake, Sparkles } from "lucide-react";
import { IMAGES, CLINIC } from "@/lib/constants";
import { SectionLabel } from "@/components/site/Shared";

const credentials = [
  { icon: GraduationCap, title: "Qualified Ophthalmologist", desc: "Trained in comprehensive eye care and surgical ophthalmology." },
  { icon: Award, title: "Years of Surgical Expertise", desc: "Experienced cataract surgeon with hundreds of successful outcomes." },
  { icon: HeartHandshake, title: "Compassionate Approach", desc: "Listens carefully, explains clearly \u2014 care that respects your time." },
  { icon: Sparkles, title: "Modern Diagnostics", desc: "Precise refraction, slit-lamp evaluation, and tailored treatment plans." },
];

export default function AboutDoctor() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-vc-navy/10">
            <img src={IMAGES.doctor} alt={CLINIC.doctor} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-vc-navy/30 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-4 md:right-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-slate-100 max-w-[240px]">
            <div className="text-xs uppercase tracking-wider text-vc-teal font-semibold">Meet</div>
            <div className="text-lg font-heading font-bold text-vc-navy mt-1">{CLINIC.doctor}</div>
            <div className="text-xs text-vc-muted mt-0.5">Eye Surgeon & Ophthalmologist</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <SectionLabel>About the doctor</SectionLabel>
          <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="about-heading">
            Personalized eye care, <span className="text-gradient">guided by experience</span>
          </h2>
          <p className="mt-5 text-vc-muted text-base md:text-lg leading-relaxed">
            {CLINIC.doctor} is an experienced eye surgeon and ophthalmologist serving patients across Mumbai
            with a clear philosophy: listen carefully, diagnose accurately, and treat with compassion. From
            routine vision checks to cataract surgery, every plan is built around the patient &mdash; not the clock.
          </p>
          <p className="mt-4 text-vc-muted text-base md:text-lg leading-relaxed">
            At {CLINIC.name}, you&apos;ll find modern diagnostics, transparent consultations, and a calm environment
            designed to make eye care effortless &mdash; for working professionals and families alike.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {credentials.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="flex gap-3 p-4 rounded-2xl border border-slate-100 hover:border-vc-teal/30 hover:bg-vc-bgAlt transition-all lift"
                data-testid={`about-credential-${i}`}
              >
                <div className="w-10 h-10 rounded-lg bg-vc-cyan/20 flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-vc-teal" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="font-heading font-semibold text-vc-navy text-sm">{c.title}</div>
                  <div className="text-xs text-vc-muted mt-1 leading-relaxed">{c.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
