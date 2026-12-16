"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SEASONS } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const drops = Array.from({ length: 46 }, (_, i) => ({ l: (i * 23) % 100, d: -((i * 0.37) % 2), s: 0.8 + ((i * 7) % 6) / 10, o: 0.2 + ((i * 3) % 5) / 12 }));

export default function Seasons() {
  const [k, setK] = useState(0);
  const S = SEASONS[k];
  return (
    <motion.section id="seasons" animate={{ backgroundColor: S.bg }} transition={{ duration: 1.2 }} className="relative py-24 md:py-32 overflow-hidden" style={{ color: S.fg }}>
      {/* atmosphere */}
      <AnimatePresence>
        {S.id === "monsoon" && (
          <motion.div key="rain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 pointer-events-none">
            {drops.map((d, i) => (
              <span key={i} className="absolute top-0 w-px h-16 bg-gradient-to-b from-transparent to-white" style={{ left: `${d.l}%`, opacity: d.o, animation: `rain ${d.s}s linear ${d.d}s infinite` }} />
            ))}
          </motion.div>
        )}
        {S.id === "summer" && (
          <motion.div key="sun" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute -top-40 -right-40 h-[620px] w-[620px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(255,210,120,.55), transparent 65%)" }} />
        )}
        {S.id === "winter" && (
          <motion.div key="fog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(255,255,255,.2), transparent)" }} />
        )}
      </AnimatePresence>

      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-3xl">
          <Reveal><Eyebrow light>Konkan by season · ऋतू</Eyebrow></Reveal>
          <LineReveal lines={["वर्षभर", "एकच कोकण नाही."]} className="font-mr mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[1.28]" />
          <Reveal delay={0.2}><p className="mt-4 opacity-80 max-w-lg">प्रत्येक ऋतूत गाव वेगळं बोलतं. तुमची सहल तुमच्या ऋतूसारखी.</p></Reveal>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {SEASONS.map((x, i) => (
            <button key={x.id} onClick={() => setK(i)} className={`rounded-full px-5 py-2.5 font-semibold text-sm border transition cursor-pointer ${k === i ? "bg-cream text-soil border-cream" : "border-current/40 hover:border-current opacity-80"}`}>
              <span className="mr-1.5">{x.e}</span>{x.name} <span className="font-mr font-normal opacity-70">· {x.mr}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-7 relative aspect-[4/3] overflow-hidden rounded-[3px] shadow-2xl">
            <AnimatePresence mode="sync">
              <motion.img key={S.id} src={S.img} alt={S.name} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }} className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <p className="absolute bottom-4 left-5 font-serif italic text-3xl text-cream">{S.e} {S.name}</p>
          </div>
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div key={S.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6 }}>
                <p className="font-mr text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.6]">{S.line}</p>
                <ul className="mt-6 space-y-2.5">
                  {S.pts.map((p, i) => (
                    <motion.li key={p} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-3 border-b border-current/20 pb-2.5 text-lg">
                      <span className="opacity-60 font-serif italic w-6">{i + 1}</span>{p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
