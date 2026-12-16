"use client";

import type { ReactNode } from "react";
import Booking from "@/components/booking/Booking";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { setImageOverrides } from "@/data/data";
import { StoreProvider } from "@/context/store";

/** Shared frame for every page: nav, footer and the booking dialog. */
export default function Shell({ children, images }: { children: ReactNode; images?: Record<string, string> }) {
  // set before children render so server HTML and client hydration use the same photos
  setImageOverrides(images);
  return (
    <StoreProvider>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Booking />
    </StoreProvider>
  );
}
