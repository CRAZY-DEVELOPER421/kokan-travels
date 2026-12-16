"use client";

import { img } from "@/data/data";

import { motion } from "framer-motion";
import { CONTENT_ADDONS, IMG } from "@/data/data";
import { inr, useStore } from "@/context/store";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const REELS = [
  { img: IMG.aaji, cap: "आजीची गोष्ट", t: "0:24", pos: "center 20%", off: 0 },
  { img: IMG.sea, cap: "होडी, संध्याकाळ", t: "0:18", pos: "40% center", off: 50 },
  { img: IMG.chulha, cap: "चूल पेटते तेव्हा", t: "0:31", pos: "center", off: 10 },
  { img: IMG.night, cap: "शेकोटी रात्र", t: "0:27", pos: "60% center", off: 60 },
];

export default function Reels() {
  const { openBooking } = useStore();
  return (
    <section id="reels" className="relative bg-soil-deep text-cream py-24 md:py-32 overflow-hidden">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-laterite/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <Reveal><Eyebrow light>Guest content · रील</Eyebrow></Reveal>
          <LineReveal lines={["“तुम्ही आठवणी घेऊन या.", "कथा आम्ही शूट करू.”"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.4]" />
          <Reveal delay={0.2}>
            <p className="mt-5 text-sand/80 max-w-md">तुम्ही जगा, आम्ही टिपू. तुमच्या तीन दिवसांची एक सुंदर रील, निवडक फोटो — हवं असेल तर. नको असेल तर फोन खिशातच.</p>
            <ul className="mt-6 space-y-2">
              {CONTENT_ADDONS.filter((c) => c.price).map((c) => (
                <li key={c.id} className="flex items-center justify-between border-b border-cream/15 pb-2">
                  <span><span className="font-semibold">{c.name}</span> <span className="font-mr text-sand/70 text-sm">· {c.mr}</span></span>
                  <span className="font-serif text-xl text-gold">{inr(c.price)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8"><Btn onClick={() => openBooking({ content: "reel" })}>Get Your Kokan Reel</Btn></div>
            <p className="mt-3 text-xs text-sand/50">Added during booking · delivered within 7 days.</p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="flex gap-3 sm:gap-5 justify-center">
            {REELS.map((r, i) => (
              <motion.div
                key={r.cap}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: r.off * (typeof window !== "undefined" && window.innerWidth < 640 ? 0.4 : 1) }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative w-1/4 max-w-[190px] aspect-[9/16] rounded-[20px] overflow-hidden border-[3px] border-cream/20 bg-black shadow-2xl"
              >
                <img src={img(r.img)} alt={r.cap} loading="lazy" className="absolute inset-0 h-full w-full object-cover animate-kenburns group-hover:[animation-duration:10s]" style={{ objectPosition: r.pos }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                <span className="absolute top-2.5 right-2.5 text-[0.6rem] bg-black/50 rounded-full px-2 py-0.5">{r.t}</span>
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-9 w-9 sm:h-12 sm:w-12 place-items-center rounded-full bg-cream/25 backdrop-blur-sm group-hover:scale-110 transition">
                    <span className="ml-0.5 border-y-[7px] border-y-transparent border-l-[12px] border-l-cream" />
                  </span>
                </div>
                <div className="absolute bottom-2 sm:bottom-3 inset-x-2 sm:inset-x-3">
                  <p className="font-mr text-[0.7rem] sm:text-sm leading-tight">{r.cap}</p>
                  <p className="text-[0.55rem] sm:text-[0.65rem] text-gold">@kokanghar</p>
                  <div className="mt-1.5 h-[2px] bg-cream/30"><div className="h-full w-1/3 bg-cream" /></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
