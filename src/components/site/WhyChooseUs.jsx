import { motion } from "framer-motion";
import { UserCheck, FlaskConical, Smile, Navigation, FileCheck2, ThumbsUp } from "lucide-react";
import { IMAGES } from "@/lib/constants";
import { SectionLabel } from "@/components/site/Shared";

const benefits = [
  { icon: UserCheck, title: "Personalized Treatment Plans", desc: "Care designed around your specific vision needs and lifestyle." },
  { icon: FlaskConical, title: "Modern Diagnostic Approach", desc: "Up-to-date instruments and protocols for precise diagnosis." },
  { icon: Smile, title: "Compassionate Care", desc: "Warm, unhurried consultations that put you at ease." },
  { icon: Navigation, title: "Convenient Accessibility", desc: "Minutes from Chakala Metro Station in Andheri East." },
  { icon: FileCheck2, title: "Transparent Consultations", desc: "Clear explanations, honest options, no jargon." },
  { icon: ThumbsUp, title: "Trusted by Patients", desc: "Consistent 4.9\u2605 ratings from families across Mumbai." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-20 md:py-28 overflow-hidden bg-vc-navy text-white">
      <div className="absolute inset-0 -z-0 opacity-30">
        <img src={IMAGES.waitingRoom} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-vc-navy via-vc-navy/95 to-vc-navy/85" />
      </div>
      <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
           style={{ background: "radial-gradient(circle, rgba(94,230,230,0.6) 0%, rgba(0,166,166,0) 60%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-6">
            <SectionLabel className="!text-vc-cyan">Why choose us</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold tracking-tight text-white" data-testid="why-us-heading">
              The kind of eye care<br/>you&apos;d recommend to <span className="text-vc-cyan">family.</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-white/75 text-base md:text-lg leading-relaxed">
              We blend clinical precision with a personal touch &mdash; modern diagnostics, careful surgical
              expertise, and consultations that always feel unhurried.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55 }}
              className="glass-dark rounded-2xl p-6 hover:border-vc-cyan/40 transition-all lift"
              data-testid={`why-card-${i}`}
            >
              <div className="w-11 h-11 rounded-xl bg-vc-cyan/15 flex items-center justify-center">
                <b.icon className="w-5 h-5 text-vc-cyan" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-heading font-semibold text-white text-lg">{b.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
