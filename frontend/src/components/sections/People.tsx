"use client";

import { img } from "@/data/data";

import { useRef } from "react";
import { PEOPLE } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

export default function People() {
  const row = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  return (
    <section id="people" className="relative bg-cream py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal><Eyebrow>The people · माणसं</Eyebrow></Reveal>
            <LineReveal lines={["“हीच आमची", "खरी लक्झरी.”"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.28]" />
            <Reveal delay={0.2}><p className="font-hand text-2xl text-laterite mt-3">इथली माणसं.</p></Reveal>
          </div>
          <div className="hidden md:flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous" className="h-12 w-12 rounded-full border border-soil/30 hover:bg-soil hover:text-cream transition cursor-pointer">←</button>
            <button onClick={() => scroll(1)} aria-label="Next" className="h-12 w-12 rounded-full border border-soil/30 hover:bg-soil hover:text-cream transition cursor-pointer">→</button>
          </div>
        </div>
      </div>

      <div ref={row} className="no-scrollbar mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory px-5 lg:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] pb-4">
        {PEOPLE.map((p, i) => (
          <article key={p.id} className="group snap-start shrink-0 w-[78vw] sm:w-[320px]" style={{ marginTop: i % 2 ? 40 : 0 }}>
            <div className="aspect-[4/5] overflow-hidden rounded-md relative bg-soil">
              <img src={img(p.img)} alt={`${p.role}, ${p.en}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" style={{ objectPosition: p.pos }} />
              <div className="absolute inset-0 bg-gradient-to-t from-soil-deep/70 to-transparent" />
              <span className="absolute top-4 left-4 text-[0.68rem] tracking-[0.25em] uppercase text-cream/90 bg-soil/60 px-2.5 py-1 rounded-full">{p.en}</span>
              <h3 className="absolute bottom-4 left-5 font-mr text-4xl text-cream">{p.role}</h3>
            </div>
            <p className="font-mr text-[1.22rem] leading-[1.6] mt-4 text-soil">{p.line}</p>
            <p className="text-sm text-soil/65 mt-1.5 leading-relaxed font-mr">{p.sub}</p>
          </article>
        ))}
        <div className="shrink-0 w-4" />
      </div>
      <p className="mx-auto max-w-[1400px] px-5 lg:px-10 mt-6 text-xs text-soil/45">Swipe or use the arrows</p>
    </section>
  );
}
