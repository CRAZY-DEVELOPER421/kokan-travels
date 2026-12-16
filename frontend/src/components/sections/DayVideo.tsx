"use client";

import { img } from "@/data/data";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IMG } from "@/data/data";

const SCENES = [
  { t: "06:30", mr: "सकाळचा चहा", img: IMG.hero, pos: "center" },
  { t: "07:15", mr: "आरती", img: IMG.temple, pos: "center" },
  { t: "08:00", mr: "घर", img: IMG.tiledHouse, pos: "center" },
  { t: "09:30", mr: "शेत", img: IMG.paddyFarmer, pos: "center" },
  { t: "13:00", mr: "जेवण", img: IMG.chulha, pos: "center" },
  { t: "15:00", mr: "गाव", img: IMG.village, pos: "center" },
  { t: "16:30", mr: "मासेमारी", img: IMG.fishingSunset, pos: "center" },
  { t: "17:30", mr: "समुद्र", img: IMG.sea, pos: "center" },
  { t: "18:45", mr: "सूर्यास्त", img: IMG.boatsPalm, pos: "center" },
  { t: "20:00", mr: "रात्रीचं जेवण", img: IMG.solkadhi, pos: "center" },
  { t: "21:00", mr: "शेकोटी", img: IMG.night, pos: "center" },
  { t: "22:00", mr: "आजीची गोष्ट", img: IMG.aaji, pos: "center 25%" },
  { t: "23:00", mr: "झोप", img: IMG.veranda, pos: "center" },
];

export default function DayVideo() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!inView || !playing) return;
    const t = setInterval(() => setI((x) => (x + 1) % SCENES.length), 3200);
    return () => clearInterval(t);
  }, [inView, playing]);

  const s = SCENES[i];
  const night = i / (SCENES.length - 1);

  return (
    <section ref={ref} id="day-in-kokanghar" className="relative h-[92svh] min-h-[560px] bg-black overflow-hidden text-cream">
      <AnimatePresence>
        <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6 }}>
          <img src={img(s.img)} alt={s.mr} className="h-full w-full object-cover animate-kenburns" style={{ objectPosition: s.pos, animationDuration: "9s" }} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 transition-all duration-[2000ms]" style={{ background: `linear-gradient(180deg, rgba(20,14,40,${0.1 + night * 0.45}), rgba(10,6,4,${0.35 + night * 0.35}))` }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,.6))]" />
      {/* letterbox bars for the film feel */}
      <div className="absolute inset-x-0 top-0 h-[6%] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[6%] bg-black" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-xs tracking-[0.5em] text-gold font-semibold">A DAY IN KOKANGHAR</p>
        <h2 className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.35] max-w-5xl drop-shadow-[0_4px_30px_rgba(0,0,0,.7)]">
          “एका दिवसात किती कोकण जगता येतं?”
        </h2>
      </div>

      <div className="absolute z-10 left-6 sm:left-12 bottom-[10%] flex items-end gap-4">
        <span className="font-serif text-5xl sm:text-6xl tabular-nums leading-none">{s.t}</span>
        <AnimatePresence mode="wait">
          <motion.span key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-mr text-xl sm:text-2xl text-sand pb-0.5">{s.mr}</motion.span>
        </AnimatePresence>
      </div>

      <div className="absolute z-10 right-6 sm:right-12 bottom-[10%] flex items-center gap-4">
        <div className="hidden md:flex gap-1.5">
          {SCENES.map((_, k) => (
            <button key={k} aria-label={`Scene ${k + 1}`} onClick={() => setI(k)} className={`h-1 rounded-full transition-all cursor-pointer ${k === i ? "w-8 bg-gold" : "w-3 bg-cream/40 hover:bg-cream/70"}`} />
          ))}
        </div>
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"} className="grid h-11 w-11 place-items-center rounded-full border border-cream/50 hover:bg-cream/15 cursor-pointer">
          {playing ? <span className="flex gap-1"><i className="block h-4 w-1 bg-cream" /><i className="block h-4 w-1 bg-cream" /></span> : <span className="ml-0.5 border-y-[7px] border-y-transparent border-l-[11px] border-l-cream" />}
        </button>
      </div>
    </section>
  );
}
