"use client";

import Link from "next/link";
import { NAV, waLink } from "@/data/data";
import { useStore } from "@/context/store";
import { Logo } from "@/components/ui/ui";

const head = "text-[0.72rem] uppercase tracking-[0.2em] font-semibold text-gold mb-5";
const link = "text-cream/70 hover:text-white transition-colors";

export default function Footer() {
  const { openBooking, contact } = useStore();
  return (
    <footer id="contact" className="bg-soil-deep text-cream">
      {/* call to action band */}
      <div className="border-b border-cream/10">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-12 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-mr text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.35]">कोकण आपलंच आहे. या, घरी या.</h2>
            <p className="mt-2 text-cream/70">Three days with a village family in Sindhudurg. Pick a date and we will take care of the rest.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => openBooking()} className="rounded-md bg-laterite px-7 py-3.5 font-semibold hover:bg-laterite-dark transition-colors cursor-pointer">Book a 3-Day Experience</button>
            <a href={waLink("नमस्कार KokanGhar!")} target="_blank" rel="noreferrer" className="rounded-md border border-cream/40 px-7 py-3.5 font-semibold hover:bg-cream/10 transition-colors">Chat on WhatsApp</a>
          </div>
        </div>
      </div>

      {/* link columns */}
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm text-cream/70 leading-relaxed">
            A homestay in a Sindhudurg village. You stay with a local family, eat what they cook and spend three days the way the village does.
          </p>
          <p className="font-mr mt-5 text-sand">कोकणची चव, आता तुमच्या घरापर्यंत.</p>
        </div>

        <nav className="lg:col-span-3" aria-label="Footer">
          <p className={head}>Explore</p>
          <ul className="space-y-3">
            {NAV.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className={head}>Get in touch</p>
          <ul className="space-y-3 text-cream/70">
            <li><a href={waLink("नमस्कार KokanGhar!")} target="_blank" rel="noreferrer" className={link}>WhatsApp</a></li>
            {contact.phone && <li><a href={`tel:${contact.phone}`} className={link}>{contact.phone}</a></li>}
            {contact.email && <li><a href={`mailto:${contact.email}`} className={link}>{contact.email}</a></li>}
            <li>{contact.address || "Konkan, Maharashtra"}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs text-cream/60">
            {["Verified hosts", "Clean stay", "Safe transport"].map((t) => <li key={t} className="rounded-full border border-cream/20 px-3 py-1">{t}</li>)}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-sm text-cream/50">
          <p>© {new Date().getFullYear()} {contact.businessName || "KokanGhar"}. All rights reserved.</p>
          <p className="font-mr">कोकण आपलंच आहे.</p>
        </div>
      </div>
    </footer>
  );
}
