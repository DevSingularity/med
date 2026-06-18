import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { CLINIC } from "@/lib/constants";
import { Logo } from "@/components/site/Shared";

export default function Footer() {
  return (
    <footer className="bg-[#0A1B2E] text-white pt-16 pb-8" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Logo light />
            <p className="mt-4 text-sm text-white/60 leading-relaxed">
              Trusted expert eye care with personalized attention by {CLINIC.doctor}.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/5 text-vc-cyan text-xs font-semibold">4.9\u2605 Patient Rated</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-vc-cyan font-semibold">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a href="#services" className="hover:text-vc-cyan">Comprehensive Eye Checkups</a></li>
              <li><a href="#services" className="hover:text-vc-cyan">Vision Assessment</a></li>
              <li><a href="#services" className="hover:text-vc-cyan">Cataract Surgery</a></li>
              <li><a href="#services" className="hover:text-vc-cyan">Eye Disease Diagnosis</a></li>
              <li><a href="#services" className="hover:text-vc-cyan">Preventive Eye Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-vc-cyan font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a href="#about" className="hover:text-vc-cyan">About the Doctor</a></li>
              <li><a href="#why-us" className="hover:text-vc-cyan">Why Choose Us</a></li>
              <li><a href="#education" className="hover:text-vc-cyan">Eye Health Resources</a></li>
              <li><a href="#testimonials" className="hover:text-vc-cyan">Patient Reviews</a></li>
              <li><a href="#book" className="hover:text-vc-cyan">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.22em] text-vc-cyan font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-vc-cyan shrink-0 mt-0.5" /><span>{CLINIC.address}</span></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-vc-cyan" /><a href={`tel:${CLINIC.phoneRaw}`} className="hover:text-vc-cyan">{CLINIC.phone}</a></li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-vc-cyan" /><a href={`mailto:${CLINIC.email}`} className="hover:text-vc-cyan break-all">{CLINIC.email}</a></li>
              <li className="flex items-start gap-2"><Clock className="w-4 h-4 text-vc-cyan shrink-0 mt-0.5" /><span>{CLINIC.hours.weekdays}<br/>{CLINIC.hours.sunday}</span></li>
              <li><a href={CLINIC.mapsLink} target="_blank" rel="noreferrer" className="text-vc-cyan hover:underline">Open in Google Maps &rarr;</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/50">&copy; {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <p className="text-xs text-white/50">Designed for clear vision and confident care.</p>
        </div>
      </div>
    </footer>
  );
}
