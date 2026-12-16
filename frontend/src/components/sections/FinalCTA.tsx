"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IMG } from "@/data/data";
import { Btn, LineReveal, Reveal } from "@/components/ui/ui";

const embers = Array.from({ length: 22 }, (_, i) => ({ l: 20 + ((i * 37) % 60), d: -((i * 1.3) % 12), t: 8 + ((i * 5) % 9), s: 2 + (i % 4) }));

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-soil-deep text-cream text-center">
      <motion.img src={IMG.night} alt="Konkan courtyard at night with a bonfire" loading="lazy" className="absolute inset-0 -top-[10%] h-[120%] w-full object-cover" style={{ y }} />
      <div className="absolute inset-0 bg-gradient-to-b from-soil-deep/85 via-soil-deep/45 to-soil-deep/90" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {embers.map((e, i) => (
          <span key={i} className="absolute bottom-0 rounded-full bg-[#ffb35c]" style={{ left: `${e.l}%`, width: e.s, height: e.s, boxShadow: "0 0 8px 2px rgba(255,160,70,.8)", animation: `ember ${e.t}s ease-out ${e.d}s infinite` }} />
        ))}
      </div>

      <div className="relative z-10 px-6 py-28 max-w-5xl">
        <Reveal>
          <p className="font-mr text-[clamp(1.2rem,2.6vw,1.9rem)] text-sand">“किती दिवसांपासून फक्त सुट्टीची वाट पाहताय?”</p>
        </Reveal>
        <LineReveal
          delay={0.2}
          lines={["या वेळी सुट्टी घेऊ नका.", <span key="k" className="text-[#f2c58a]">कोकणात या.</span>]}
          className="font-mr mt-8 text-[clamp(2.6rem,8vw,6.8rem)] leading-[1.28]"
        />
        <Reveal delay={0.4}>
          <p className="font-mr mt-8 text-[clamp(1.1rem,2.2vw,1.6rem)] leading-[1.7] text-cream/90">कोकण बघायला नाही…<br />जगायला या.</p>
          <div className="mt-10"><Btn href="#planner" className="!text-lg !px-10 !py-4">Plan My Konkan →</Btn></div>
          <p className="mt-14 font-serif text-3xl tracking-wide">Kokan<span className="italic text-laterite">Ghar</span></p>
          <p className="font-mr text-sand mt-1">“कोकण आपलंच आहे.” ❤️</p>
        </Reveal>
      </div>
    </section>
  );
}
