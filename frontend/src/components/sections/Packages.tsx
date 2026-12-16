"use client";

import { useState } from "react";
import { inr, useStore, usePackages } from "@/context/store";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

export default function Packages() {
  const pkgs = usePackages();
  const [act, setAct] = useState(0);
  const { openBooking } = useStore();

  return (
    <section id="packages" className="relative bg-soil-deep text-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal><Eyebrow light>Packages · पद्धती</Eyebrow></Reveal>
          <LineReveal lines={["“तुमचा कोकण.", "तुमची पद्धत.”"]} className="font-mr mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[1.28]" />
          <Reveal delay={0.2}>
            <p className="mt-4 text-sand/80 max-w-lg">चार वेगळ्या प्रकारचे प्रवासी. एकच घर. प्रत्येकासाठी थोडा वेगळा वेग.</p>
          </Reveal>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 lg:h-[680px]">
          {pkgs.map((p, i) => {
            const on = act === i;
            return (
              <article
                key={p.id}
                onMouseEnter={() => setAct(i)}
                onFocus={() => setAct(i)}
                tabIndex={0}
                className={`group relative overflow-hidden rounded-[3px] transition-[flex] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] min-h-[470px] lg:min-h-0 ${on ? "lg:flex-[3.4]" : "lg:flex-[1]"} flex-1`}
              >
                <img src={p.img} alt={p.name} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ${on ? "scale-105" : "scale-100"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
                <div className="absolute inset-0 mix-blend-multiply opacity-40" style={{ background: p.accent }} />

                {/* collapsed label (desktop) */}
                <div className={`hidden lg:flex absolute inset-0 flex-col items-center justify-end pb-8 transition-opacity duration-500 ${on ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
                  <span className="font-mr text-3xl [writing-mode:vertical-rl] rotate-180 tracking-wider">{p.tag}</span>
                  <span className="mt-4 text-xs tracking-[0.35em] [writing-mode:vertical-rl] rotate-180 text-gold">{p.name}</span>
                </div>

                <div className={`absolute inset-x-0 bottom-0 p-6 md:p-9 transition-all duration-700 ${on ? "lg:opacity-100 lg:translate-y-0" : "lg:opacity-0 lg:translate-y-6 lg:pointer-events-none"}`}>
                  <div className="lg:w-[min(560px,90%)]">
                    <p className="text-gold tracking-[0.4em] text-xs font-semibold">{p.name}</p>
                    <h3 className="font-mr text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.4] mt-2">{p.mr}</h3>
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sand">
                      {p.includes.map((t) => (
                        <li key={t} className="flex items-center gap-2 text-[0.98rem]"><span className="text-gold">✦</span>{t}</li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Btn onClick={() => openBooking({ pkg: p.id })}>{p.cta} →</Btn>
                      <p className="text-sm text-cream/80"><span className="font-serif text-2xl text-cream">{inr(p.price)}</span> <span className="opacity-70">/ person · 3 days, 2 nights</span></p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-xs text-sand/50">Prices are indicative and managed from the admin panel. Children under 12 pay 50%.</p>
      </div>
    </section>
  );
}
