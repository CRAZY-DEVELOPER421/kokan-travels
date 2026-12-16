"use client";

import Link from "next/link";
import { NAV, waLink } from "@/data/data";
import { useStore } from "@/context/store";
import { ADMIN_URL } from "@/lib/api";
import { Logo } from "@/components/ui/ui";

export default function Footer() {
  const { openBooking } = useStore();
  const link = "text-cream/75 hover:text-white transition-colors";
  return (
    <footer id="contact" className="bg-soil-deep text-cream pt-16 pb-8">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Logo light />
          <p className="font-mr text-lg text-sand mt-5 leading-[1.6]">कोकणची चव… आता तुमच्या घरापर्यंत.</p>
          <p className="mt-4 text-sm text-cream/60">Konkan, Maharashtra</p>
        </div>
        <nav className="md:col-span-4" aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
            <li><button onClick={() => openBooking()} className={`${link} cursor-pointer`}>Book Now</button></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Contact</p>
          <ul className="flex flex-col gap-2.5">
            <li><a href={waLink("नमस्कार KokanGhar!")} target="_blank" rel="noreferrer" className={link}>WhatsApp</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className={link}>Instagram</a></li>
            <li><a href="https://youtube.com" target="_blank" rel="noreferrer" className={link}>YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 mt-12 pt-6 border-t border-cream/10 flex flex-wrap justify-between gap-3 text-sm text-cream/50">
        <p>© {new Date().getFullYear()} KokanGhar</p>
        <a href={ADMIN_URL} className="hover:text-cream">Host / admin login</a>
      </div>
    </footer>
  );
}
