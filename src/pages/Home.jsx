import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import TrustStrip from "@/components/site/TrustStrip";
import AboutDoctor from "@/components/site/AboutDoctor";
import Services from "@/components/site/Services";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Education from "@/components/site/Education";
import Testimonials from "@/components/site/Testimonials";
import BookingSection from "@/components/site/BookingSection";
import ClinicInfo from "@/components/site/ClinicInfo";
import FAQ from "@/components/site/FAQ";
import FinalCTA from "@/components/site/FinalCTA";
import Footer from "@/components/site/Footer";

export default function Home() {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <AboutDoctor />
        <Services />
        <WhyChooseUs />
        <Education />
        <Testimonials />
        <BookingSection />
        <ClinicInfo />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      {showSticky && (
        <a
          href="#book"
          className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vc-teal text-white font-semibold shadow-2xl shadow-vc-teal/40 hover:bg-vc-tealDark transition-all"
          data-testid="sticky-book-btn"
        >
          <CalendarCheck className="w-4 h-4" /> Book Appointment
        </a>
      )}
    </div>
  );
}
