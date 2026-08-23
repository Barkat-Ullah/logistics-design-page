'use client';

import HeroPage from "./pages/HeroPage";
import ServiceSection from "./pages/ServiceSection";
import Transport from "./pages/Transport";
import RecognitionStat from "./pages/RecognitionStat";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";

const HomeSection = () => {
    return (
        <>
            {/* has image */}
            <HeroPage />
            <ServiceSection />
            {/* has image */}
            <Transport />
            {/* has image */}
            <RecognitionStat />
            <Faq />
            {/* has image */}
            <Contact />
        </>
    );
};

export default HomeSection;