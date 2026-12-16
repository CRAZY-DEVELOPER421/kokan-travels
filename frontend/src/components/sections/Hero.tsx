"use client";

import { img } from "@/data/data";

import Link from "next/link";
import { IMG } from "@/data/data";
import { useStore } from "@/context/store";
import { Btn } from "@/components/ui/ui";

const FACTS = [
  ["3 days", "2 nights in a village home"],
  ["Real hosts", "Local families, not staff"],
  ["Small groups", "Max 14 guests a day"],
];

export default function Hero() {
  const { openBooking } = useStore();
  return (
    <section id="top" className="relative isolate min-h-[min(100svh,860px)] flex flex-col bg-soil-deep text-cream">
      <img
        src={img(IMG.hero)}
        alt="Traditional Konkan tiled-roof house in the morning with tulsi vrindavan and chai"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-soil-deep/90 via-soil-deep/50 to-black/55" />

      <div className="flex-1 mx-auto w-full max-w-[1200px] px-6 lg:px-10 flex flex-col justify-center pt-28 pb-12">
        <p className="text-[0.8rem] uppercase tracking-[0.25em] text-gold font-semibold">KokanGhar · Sindhudurg, Konkan</p>
        <h1 className="font-mr mt-5 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.3] max-w-3xl">
          कोकण बघायला नाही…
          <br />
          <span className="text-[#f2c58a]">जगायला या.</span>
        </h1>
        <p className="mt-6 text-[1.1rem] leading-relaxed text-cream/90 max-w-xl">
          तीन दिवस. एक घर. एक गाव. You stay with a village family in Sindhudurg, eat what they cook on the chulha and spend your days on the farm and by the sea.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Btn onClick={() => openBooking()} className="!px-7 !py-3.5">Book a 3-Day Experience</Btn>
          <Link
            href="/itinerary"
            className="inline-flex items-center justify-center rounded-md border border-cream/60 px-7 py-3.5 font-semibold text-[0.95rem] hover:bg-cream/15 transition-colors"
          >
            See the itinerary
          </Link>
        </div>
      </div>

      <div className="border-t border-cream/15 bg-soil-deep/60 backdrop-blur-sm">
        <dl className="mx-auto max-w-[1200px] px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-cream/15">
          {FACTS.map(([t, d]) => (
            <div key={t} className="py-4 sm:px-6 first:sm:pl-0">
              <dt className="font-serif text-xl text-cream">{t}</dt>
              <dd className="text-sm text-cream/70">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
