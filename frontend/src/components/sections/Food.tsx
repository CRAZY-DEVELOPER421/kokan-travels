"use client";

import { img } from "@/data/data";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IMG, SEASONS } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

function Kokum() {
  return (
    <svg viewBox="0 0 120 120" className="w-28 md:w-36 animate-float" aria-hidden>
      <circle cx="60" cy="64" r="38" fill="#4a1220" />
      <circle cx="60" cy="64" r="38" fill="url(#kg)" />
      <defs>
        <radialGradient id="kg" cx=".35" cy=".3">
          <stop offset="0" stopColor="#b34a63" />
          <stop offset="1" stopColor="#4a1220" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M60 26 q-4 -12 8 -16 M54 28 l12 0" stroke="#3b5a35" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="46" cy="50" rx="8" ry="5" fill="#fff" opacity=".25" transform="rotate(-30 46 50)" />
    </svg>
  );
}

type Tile = { mr: string; en: string; cls: string; img?: string; pos?: string; bg?: string; emoji?: string; kokum?: boolean };
const TILES: Tile[] = [
  { mr: "सोलकढी", en: "Solkadhi", cls: "col-span-2 row-span-2", img: IMG.solkadhi },
  { mr: "घावन", en: "Ghavan", cls: "", img: IMG.cookParatha },
  { mr: "कोकम", en: "Kokum", cls: "", bg: "#6b1f2d", kokum: true },
  { mr: "भाकरी", en: "Bhakri", cls: "col-span-2", img: IMG.cookHut },
  { mr: "चूल", en: "Chulha", cls: "col-span-2 row-span-2", img: IMG.chulha },
  { mr: "ताजी मासळी", en: "Fish", cls: "", bg: "#274454", emoji: "🐟" },
  { mr: "नारळ", en: "Coconut", cls: "", img: IMG.palmGrove },
  { mr: "रानभाज्या", en: "Local vegetables", cls: "", bg: "#2f4b34", emoji: "🥬" },
  { mr: "मसाले", en: "Local spices", cls: "", bg: "#b4482b", emoji: "🌶️" },
];

const month = new Date().getMonth();
const nowSeason = month >= 5 && month <= 8 ? 0 : month >= 9 || month <= 1 ? 1 : 2;

export default function Food() {
  const [s, setS] = useState(nowSeason);
  const S = SEASONS[s];
  return (
    <section id="food" className="relative bg-[#2a1a10] text-cream py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-4xl">
          <Reveal><Eyebrow light>Food · चव</Eyebrow></Reveal>
          <LineReveal lines={["“कोकणाची चव,", "घरच्या अंगणातून.”"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.28]" />
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] gap-2.5 [grid-auto-flow:dense]">
          {TILES.map((t, i) => (
            <motion.div
              key={t.en}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.07 }}
              className={`group relative overflow-hidden rounded-md ${t.cls}`}
              style={{ background: t.bg }}
            >
              {t.img && <img src={img(t.img)} alt={t.en} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" style={{ objectPosition: t.pos }} />}
              {t.img && <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />}
              {!t.img && (
                <div className="absolute inset-0 grid place-items-center transition-transform duration-700 group-hover:scale-110">
                  {t.kokum ? <Kokum /> : null}
                </div>
              )}
              <div className="absolute left-4 bottom-3">
                <p className="font-mr text-xl md:text-2xl leading-tight">{t.mr}</p>
                <p className="text-[0.68rem] tracking-[0.22em] uppercase text-gold/90">{t.en}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* what's cooking */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Reveal><Eyebrow light>Seasonal kitchen</Eyebrow></Reveal>
            <LineReveal lines={["आज काय शिजतंय?"]} className="font-mr mt-4 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.3]" />
            <Reveal delay={0.2}>
              <p className="mt-4 text-sand/80 max-w-md">मेनू कार्ड नाही. ऋतू ठरवतो. माई बाजारात नाही, परसात आणि समुद्रात जाते.</p>
              <div className="mt-7 flex gap-2">
                {SEASONS.map((x, k) => (
                  <button key={x.id} onClick={() => setS(k)} className={`rounded-full px-4 py-2 text-sm font-semibold border transition cursor-pointer ${s === k ? "bg-gold text-soil-deep border-gold" : "border-cream/30 hover:border-cream"}`}>
                    <span className="font-mr font-normal">{x.mr}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-md border-[10px] border-[#6b4a2e] bg-[#1e2a24] p-7 md:p-10 shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)]">
              <div className="absolute right-8 top-6 flex gap-2 opacity-60">
                {[0, 1, 2].map((k) => <span key={k} className="block h-8 w-1.5 rounded-full bg-white/50 blur-[2px] animate-smoke" style={{ animationDelay: `${k * 1.2}s`, animationDuration: "5s" }} />)}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={S.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}>
                  <p className="font-hand text-gold text-lg">आजचा बेत · {S.name.toLowerCase()}</p>
                  <ul className="mt-4 space-y-2.5">
                    {S.food.map((f) => (
                      <li key={f} className="font-hand text-[1.45rem] md:text-[1.75rem] leading-snug text-cream/95 flex gap-3 border-b border-dashed border-cream/20 pb-2">
                        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{f}
                      </li>
                    ))}
                  </ul>
                  <p className="font-hand text-sand/70 mt-5">माईच्या चुलीवरून, ताजं आणि गरम.</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
