import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import FAQSection from "@/components/sections/ninexfoldSections/FAQSection";
import NinexdevopsBrand from "@/components/sections/ninexdevopsBrand";
import WorkWithUsSection from "@/components/sections/ninexfoldSections/WorkWithUsSection";


export default function NinexDevOpsPage() {
  return (
    <div>
        <Navigation />
     <NinexdevopsBrand />
      <WorkWithUsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}