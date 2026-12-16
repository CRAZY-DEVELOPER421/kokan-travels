import Faq from "@/components/sections/Faq";
import FinalCTA from "@/components/sections/FinalCTA";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import HowItWorks from "@/components/sections/HowItWorks";
import Overview from "@/components/sections/Overview";
import Packages from "@/components/sections/Packages";
import Testimonials from "@/components/sections/Testimonials";
import Trust from "@/components/sections/Trust";
import WhatIs from "@/components/sections/WhatIs";

export default function Page() {
  return (
    <>
      <Hero />
      <Overview />
      <WhatIs />
      <HowItWorks />
      <Packages />
      <Highlights />
      <Testimonials />
      <Trust />
      <Faq />
      <FinalCTA />
    </>
  );
}
