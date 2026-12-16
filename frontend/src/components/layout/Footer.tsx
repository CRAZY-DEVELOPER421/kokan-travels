"use client";

import { waLink } from "@/data/data";
import { useStore } from "@/context/store";
import { ADMIN_URL } from "@/lib/api";
import { Logo } from "@/components/ui/ui";

const LINKS = [
  ["Explore", "#explore"], ["Experiences", "#experiences"], ["Packages", "#packages"],
  ["Trip Planner", "#planner"], ["Book", "#book"], ["Contact", "#contact"],
];

export default function Footer() {
  const { openBooking } = useStore();
  return (
    <footer id="contact" className="bg-soil-deep text-cream pt-16 pb-8">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Logo light />
          <p className="font-mr text-xl text-sand mt-5 leading-[1.6]">कोकणची चव… आता तुमच्या घरापर्यंत.</p>
          <p className="mt-4 text-sm text-cream/60 flex items-center gap-2">📍 Konkan, Maharashtra</p>
        </div>
        <nav className="md:col-span-4 grid grid-cols-2 gap-x-6 gap-y-2.5 content-start">
          {LINKS.map(([l, h]) =>
            l === "Book" ? (
              <button key={l} onClick={() => openBooking()} className="text-left text-cream/80 hover:text-gold transition cursor-pointer">{l}</button>
            ) : (
              <a key={l} href={h} className="text-cream/80 hover:text-gold transition">{l}</a>
            )
          )}
        </nav>
        <div className="md:col-span-3">
          <p className="text-xs tracking-[0.3em] text-gold mb-3">FOLLOW & TALK</p>
          <div className="flex flex-col gap-2.5">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-cream/80 hover:text-gold transition">Instagram</a>
            <a href={waLink("नमस्कार KokanGhar!")} target="_blank" rel="noreferrer" className="text-cream/80 hover:text-gold transition">WhatsApp</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-cream/80 hover:text-gold transition">YouTube</a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10 mt-14 pt-6 border-t border-cream/10 flex flex-wrap justify-between gap-3 text-sm text-cream/50">
        <p>© KokanGhar</p>
        <p className="font-mr">कोकण आपलंच आहे. ❤️</p>
        <a href={ADMIN_URL} className="hover:text-cream">Host / admin login</a>
      </div>
    </footer>
  );
}
