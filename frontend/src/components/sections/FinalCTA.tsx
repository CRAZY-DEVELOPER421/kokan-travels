"use client";

import { img } from "@/data/data";

import { IMG } from "@/data/data";
import { useStore } from "@/context/store";
import { Btn } from "@/components/ui/ui";
import Link from "next/link";

export default function FinalCTA() {
  const { openBooking } = useStore();
  return (
    <section className="relative isolate overflow-hidden bg-soil-deep text-cream text-center">
      <img src={img(IMG.night)} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-soil-deep/75" />
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <p className="font-mr text-sand text-lg">“किती दिवसांपासून फक्त सुट्टीची वाट पाहताय?”</p>
        <h2 className="font-mr mt-4 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.3]">
          या वेळी सुट्टी घेऊ नका. <span className="text-[#f2c58a]">कोकणात या.</span>
        </h2>
        <p className="mt-4 text-cream/80 max-w-xl mx-auto">Tell us when you want to come and who is coming. We will suggest the right trip and confirm the date with the host family.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn onClick={() => openBooking()} className="!px-8 !py-3.5">Book a 3-Day Experience</Btn>
          <Link href="/plan" className="inline-flex items-center justify-center rounded-md border border-cream/60 px-8 py-3.5 font-semibold hover:bg-cream/15 transition-colors">Plan My Konkan</Link>
        </div>
      </div>
    </section>
  );
}
