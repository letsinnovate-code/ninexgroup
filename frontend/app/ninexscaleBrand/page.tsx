import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import WorkWithUsSection from "@/components/sections/ninexfoldSections/WorkWithUsSection";
import NinexScaleBrand from "@/components/sections/ninexScaleBrand";
import FAQSection from "@/components/sections/ninexfoldSections/FAQSection";


export default function NinexScaleBrandPage() {
  return (
    <div>
      <Navigation />
      <NinexScaleBrand />
      <WorkWithUsSection />
      <FAQSection />
      <Footer />
    </div>
  );
} 