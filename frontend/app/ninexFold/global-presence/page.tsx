import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import GlobalPresence from "@/components/sections/ninexfoldGlobal/GlobalPresence";
import Stats from "@/components/sections/ninexfoldGlobal/Stats";
import WorkWithUs from "@/components/sections/ninexfoldGlobal/WorkWithUs";

export default function GlobalPresencePage() {
  return (
    <main className="bg-white w-full">
      <Navigation />
      <GlobalPresence />
      <Stats />
      <WorkWithUs />
      <Footer />
    </main>
  );
}

