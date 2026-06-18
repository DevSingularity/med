import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, Train } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { SectionLabel } from "@/components/site/Shared";

export default function ClinicInfo() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-vc-bgAlt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <SectionLabel>Visit us</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="clinic-info-heading">
              Easy to reach, easy to recommend
            </h2>
            <p className="mt-5 text-vc-muted text-base md:text-lg">
              Located minutes from Chakala Metro Station, our clinic is built for comfort, calm, and great care.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted font-semibold">Address</div>
                  <div className="mt-1 text-vc-navy leading-relaxed text-sm">{CLINIC.address}</div>
                  <a href={CLINIC.mapsLink} target="_blank" rel="noreferrer"
                     className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-vc-teal hover:text-vc-tealDark"
                     data-testid="clinic-directions-link">
                    Get directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted font-semibold">Phone</div>
                  <a href={`tel:${CLINIC.phoneRaw}`} className="mt-1 block font-semibold text-vc-navy hover:text-vc-teal">{CLINIC.phone}</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted font-semibold">Working hours</div>
                  <div className="mt-1 text-vc-navy text-sm">{CLINIC.hours.weekdays}</div>
                  <div className="text-vc-muted text-sm">{CLINIC.hours.sunday}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center shrink-0">
                  <Train className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted font-semibold">Metro access</div>
                  <div className="mt-1 text-vc-navy text-sm">Walking distance from Chakala Metro Station</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[4/3] md:aspect-[16/12]">
              <iframe
                title="Vision Care n Cure Clinic location"
                src={CLINIC.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="clinic-map-iframe"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
