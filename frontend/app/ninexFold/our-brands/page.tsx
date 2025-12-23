import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import NinexFoldHero from "@/components/sections/ninexfoldBrand/NinexFoldHero";
import BrandValue from "@/components/sections/BrandValue";
import NinexFoldCapabilities from "@/components/sections/ninexfoldBrand/NinexFoldCapabilities";
import NinexFoldImpact from "@/components/sections/ninexfoldBrand/NinexFoldImpact";
import InnovationCTA from "@/components/sections/ninexfoldBrand/InnovationCTA";
import FAQSection from "@/components/sections/ninexfoldSections/FAQSection";
import WorkWithUsSection from "@/components/sections/ninexfoldSections/WorkWithUsSection";

export default function OurBrandsPage() {
  return (
    <main className="bg-white w-full">
      <Navigation />
      <NinexFoldHero />
     
      <WorkWithUsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

