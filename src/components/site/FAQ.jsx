import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionLabel } from "@/components/site/Shared";

const faqs = [
  { q: "When should I get an eye examination?",
    a: "Adults should have a comprehensive eye exam every 1\u20132 years, or sooner if you notice changes in vision, eye strain, headaches, or for any new symptoms. Children, diabetics, and anyone over 40 may benefit from annual checkups." },
  { q: "What are the symptoms of cataracts?",
    a: "Cloudy or blurred vision, glare from lights, fading colors, frequent prescription changes, and difficulty seeing at night are common signs. A proper evaluation can confirm if cataract treatment is needed." },
  { q: "How often should adults get eye checkups?",
    a: "Most adults benefit from a checkup every 1\u20132 years. Over 40 or with chronic conditions like diabetes, annual checkups are recommended for early detection of eye conditions." },
  { q: "What causes red eyes?",
    a: "Causes include allergies, dry eye, infection, digital strain, or contact lens issues. Persistent redness with pain, discharge, or vision changes should be evaluated promptly." },
  { q: "Do you provide cataract surgery consultations?",
    a: "Yes. Dr. Anyatama Bhuiyan provides full cataract evaluation, surgical planning, and post-operative care with personalized attention throughout your treatment." },
  { q: "What should I bring to my appointment?",
    a: "Bring your current glasses or contact lenses, a list of medications, prior medical reports if available, and any previous eye prescriptions." },
];

export default function FAQ() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <SectionLabel className="mx-auto">Common questions</SectionLabel>
          <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="faq-heading">
            Answers, before you ask
          </h2>
          <p className="mt-5 text-vc-muted text-base md:text-lg">
            Clear answers to the questions patients ask most.
          </p>
        </motion.div>

        <div className="mt-12">
          <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}
                              className="border border-slate-200 rounded-2xl px-5 bg-vc-bgAlt/50 hover:bg-vc-bgAlt transition-colors"
                              data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="text-left font-heading font-semibold text-vc-navy hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-vc-muted leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
