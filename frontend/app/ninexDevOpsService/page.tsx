import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import {NinexdevopsService} from "@/components/sections/ninexdevopsService";

export default function NinexDevOpsServicePage() {
  return (
    <div>
        <Navigation /> 
      <NinexdevopsService />
      <Footer />
    </div>
  );
}