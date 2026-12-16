"use client";

import { TRUST } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

export default function Trust() {
  return (
    <section id="trust" className="relative bg-cream py-16 md:py-24 border-t border-soil/10">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal className="flex justify-center"><Eyebrow>Trust & safety</Eyebrow></Reveal>
          <LineReveal lines={["“खरं कोकण.", "योग्य काळजीसोबत.”"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.35]" />
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {TRUST.map((t, i) => (
            <Reveal key={t.t} delay={(i % 4) * 0.08}>
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#2f4b34" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="15" cy="15" r="12.5" />
                <path d="M9.5 15.5 l4 4 l7.5 -8.5" />
              </svg>
              <h3 className="font-semibold mt-3 text-lg">{t.t}</h3>
              <p className="font-mr text-soil/70 leading-[1.7]">{t.mr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
