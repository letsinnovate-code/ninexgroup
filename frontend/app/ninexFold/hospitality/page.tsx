import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HospitalityHero from "@/components/sections/HospitalityHero";
import ServiceCards from "@/components/sections/ServiceCards";
import QuickLinks from "@/components/sections/QuickLinks";

export default function HospitalityPage() {
  return (
    <main className="bg-white w-full">
      <Navigation />
      <HospitalityHero />
      <ServiceCards />
      <QuickLinks />
      <Footer />
    </main>
  );
}

