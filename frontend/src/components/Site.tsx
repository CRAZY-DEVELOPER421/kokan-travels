"use client";

import Booking from "@/components/booking/Booking";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import DayVideo from "@/components/sections/DayVideo";
import Days from "@/components/sections/Days";
import Experiences from "@/components/sections/Experiences";
import FinalCTA from "@/components/sections/FinalCTA";
import Food from "@/components/sections/Food";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import KonkanMap from "@/components/sections/KonkanMap";
import Packages from "@/components/sections/Packages";
import People from "@/components/sections/People";
import Planner from "@/components/sections/Planner";
import Reels from "@/components/sections/Reels";
import Seasons from "@/components/sections/Seasons";
import Stay from "@/components/sections/Stay";
import Trust from "@/components/sections/Trust";
import WhatIs from "@/components/sections/WhatIs";
import { Intro, SoundToggle } from "@/components/ui/ui";
import { StoreProvider } from "@/context/store";

// Same section order as the original single-page site.
export default function Site() {
  return (
    <StoreProvider>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <WhatIs />
        <Days />
        <Experiences />
        <KonkanMap />
        <Packages />
        <Planner />
        <Stay />
        <Food />
        <People />
        <Reels />
        <DayVideo />
        <Gallery />
        <Seasons />
        <Trust />
        <FinalCTA />
      </main>
      <Footer />
      <SoundToggle />
      <Booking />
    </StoreProvider>
  );
}
