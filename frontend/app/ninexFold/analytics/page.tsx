import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import AnalyticsHero from "@/components/sections/AnalyticsHero";
import DataValue from "@/components/sections/ninexfoldBrand/DataValue";
import Capabilities from "@/components/sections/Capabilities";
import Impact from "@/components/sections/Impact";
import Recognitions from "@/components/sections/Recognitions";
import AnalyticsContact from "@/components/sections/AnalyticsContact";

export default function AnalyticsPage() {
  return (
    <main className="bg-white w-full">
      <Navigation />
      <AnalyticsHero />
      <DataValue />
      <Capabilities />
      <Impact />
      <Recognitions />
      <AnalyticsContact />
      <Footer />
    </main>
  );
}

