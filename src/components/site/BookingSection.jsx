import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, Mail, MapPin, CalendarCheck, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { CLINIC } from "@/lib/constants";
import { SectionLabel } from "@/components/site/Shared";

const MAIL_API_URL = import.meta.env.VITE_MAIL_API_URL;

const serviceOptions = [
  "Comprehensive Eye Checkup",
  "Vision Assessment",
  "Refraction / Spectacles",
  "Cataract Evaluation",
  "Cataract Surgery Consultation",
  "Eye Disease Diagnosis",
  "Preventive Eye Care",
  "Follow-up Consultation",
];

export default function BookingSection() {
  const formRef = useRef(null);
  const [service, setService] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch(MAIL_API_URL, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        setStatus("SUCCESS");
        setService("");
        form.reset();
        toast.success("Appointment request sent! We\u2019ll reach out shortly.");
      } else {
        setStatus("ERROR");
        toast.error("Something went wrong. Please try again or call us.");
      }
    } catch (err) {
      console.error(err);
      setStatus("ERROR");
      toast.error("Could not submit. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="book" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <SectionLabel>Book a visit</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-vc-navy tracking-tight" data-testid="booking-heading">
              Take the first step toward <span className="text-gradient">better vision</span>
            </h2>
            <p className="mt-5 text-vc-muted text-base md:text-lg">
              Share a few details and our team will confirm your appointment within one working day.
              Prefer to talk? Call us &mdash; we&apos;re happy to help.
            </p>

            <div className="mt-8 space-y-4">
              <a href={`tel:${CLINIC.phoneRaw}`} className="flex items-center gap-4 p-4 rounded-2xl bg-vc-bgAlt hover:bg-vc-cyan/15 transition-colors group" data-testid="booking-phone">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted">Call us</div>
                  <div className="font-semibold text-vc-navy">{CLINIC.phone}</div>
                </div>
              </a>
              <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-4 p-4 rounded-2xl bg-vc-bgAlt hover:bg-vc-cyan/15 transition-colors" data-testid="booking-email">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted">Email</div>
                  <div className="font-semibold text-vc-navy break-all">{CLINIC.email}</div>
                </div>
              </a>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-vc-bgAlt">
                <div className="w-11 h-11 rounded-xl bg-vc-teal/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-vc-teal" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-vc-muted">Clinic</div>
                  <div className="font-semibold text-vc-navy text-sm leading-relaxed">{CLINIC.address}</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative bg-gradient-to-br from-vc-navy to-[#1a3a5c] rounded-3xl p-1 shadow-2xl shadow-vc-navy/20">
              <div className="bg-white rounded-[1.4rem] p-7 md:p-10" data-testid="booking-form">
                {status === "SUCCESS" ? (
                  <div className="text-center py-10" data-testid="booking-success">
                    <div className="mx-auto w-16 h-16 rounded-full bg-vc-teal/10 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-vc-teal" />
                    </div>
                    <h3 className="mt-5 font-heading text-2xl font-bold text-vc-navy">Request received</h3>
                    <p className="mt-3 text-vc-muted max-w-sm mx-auto">
                      Thank you! We&apos;ve received your appointment request. Our team will reach out shortly to confirm.
                    </p>
                    <button type="button" onClick={() => setStatus(null)}
                            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vc-navy text-white text-sm font-semibold hover:bg-vc-navy/90 transition-colors">
                      Book another
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} action={MAIL_API_URL} method="POST" onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CalendarCheck className="w-5 h-5 text-vc-teal" />
                      <span className="font-heading font-semibold text-vc-navy">Appointment details</span>
                    </div>

                    {status === "ERROR" && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        Something went wrong. Please try again or call us directly.
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-vc-navy">Full name *</Label>
                        <Input id="name" name="name" required
                               placeholder="Your full name" className="mt-1.5 rounded-xl h-11" data-testid="booking-name-input" />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-vc-navy">Phone *</Label>
                        <Input id="phone" name="phone" required
                               placeholder="+91 ..." className="mt-1.5 rounded-xl h-11" data-testid="booking-phone-input" />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="email" className="text-vc-navy">Email *</Label>
                        <Input id="email" name="email" type="email" required
                               placeholder="you@email.com" className="mt-1.5 rounded-xl h-11" data-testid="booking-email-input" />
                      </div>
                      <div>
                        <Label htmlFor="preferred_date" className="text-vc-navy">Preferred date</Label>
                        <Input id="preferred_date" name="preferred_date" type="date"
                               className="mt-1.5 rounded-xl h-11" data-testid="booking-date-input" />
                      </div>
                      <div>
                        <Label className="text-vc-navy">Service</Label>
                        <input type="hidden" name="service" value={service} />
                        <Select value={service} onValueChange={setService}>
                          <SelectTrigger className="mt-1.5 rounded-xl h-11" data-testid="booking-service-select">
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {serviceOptions.map((s) => (
                              <SelectItem key={s} value={s} data-testid={`service-option-${s.toLowerCase().replace(/\s/g, "-")}`}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="message" className="text-vc-navy">Additional notes</Label>
                        <Textarea id="message" name="message" rows={4}
                                  placeholder="Briefly describe your concern..." className="mt-1.5 rounded-xl" data-testid="booking-message-input" />
                      </div>
                    </div>

                    <button type="submit" disabled={loading}
                            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-vc-teal text-white font-semibold shadow-lg shadow-vc-teal/25 hover:bg-vc-tealDark disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                            data-testid="booking-submit-btn">
                      {loading ? (<><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>) : (<>Book your consultation</>)}
                    </button>
                    <p className="mt-3 text-xs text-vc-muted text-center">
                      Quick response within one working day. Your details are kept confidential.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
