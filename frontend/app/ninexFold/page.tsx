import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import FAQSection from "@/components/sections/ninexfoldSections/FAQSection";
import FutureReadySection from "@/components/sections/ninexfoldSections/FutureReadySection";
import HeroSection from "@/components/sections/ninexfoldSections/HeroSection";
import PerformanceDrivenSection from "@/components/sections/ninexfoldSections/PerformanceDrivenSection";
import WhatWeDoSection from "@/components/sections/ninexfoldSections/WhatWeDoSection";
import WhoWeAreSection from "@/components/sections/ninexfoldSections/WhoWeAreSection";
import WorkWithUsSection from "@/components/sections/ninexfoldSections/WorkWithUsSection";


 
 
 export default function NinexFoldPage() {
    return (
        <div>
            <Navigation /> 
            <HeroSection />
            <WhatWeDoSection />
            <WhoWeAreSection />
            <PerformanceDrivenSection />
            <FutureReadySection /> 
            <WorkWithUsSection />
            <FAQSection />
            <Footer />
        </div>
    );
 }
 
 
 
 
