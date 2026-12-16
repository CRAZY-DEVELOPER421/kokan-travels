"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { DAYS } from "@/data/data";
import { useStore } from "@/context/store";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const THEMES = [
  { bg: "linear-gradient(180deg,#f7f0e3 0%,#f1d9a8 40%,#e9a867 80%,#d4783e 100%)", dark: true, accent: "#b4482b", line: "rgba(58,34,22,.25)" },
  { bg: "linear-gradient(180deg,#2f4b34 0%,#3d6a4f 16%,#4c7488 40%,#7a8aa0 55%,#d47a3c 74%,#3a2540 90%,#161828 100%)", dark: false, accent: "#f2c58a", line: "rgba(247,240,227,.3)" },
  { bg: "linear-gradient(180deg,#161828 0%,#7c5a5a 8%,#f2b97a 22%,#f6dfb5 50%,#f7f0e3 100%)", dark: true, accent: "#8f3520", line: "rgba(58,34,22,.25)" },
];

function DayBlock({ i }: { i: number }) {
  const d = DAYS[i];
  const t = THEMES[i];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);
  const textCol = t.dark ? "text-soil" : "text-cream";

  return (
    <div id={`day-${d.n}`} ref={ref} className={`relative ${textCol} py-24 md:py-32 ${i === 2 ? "pb-12" : ""}`} style={{ background: t.bg }}>
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* sticky story */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="flex items-end gap-4">
                <span className="font-serif italic text-[7rem] sm:text-[9rem] leading-[0.8]" style={{ color: t.accent }}>{d.n}</span>
                <span className="pb-3 text-xs tracking-[0.35em] font-semibold uppercase opacity-80">Day</span>
              </div>
            </Reveal>
            <LineReveal lines={[d.mr]} className="font-mr mt-6 text-[clamp(2.3rem,5vw,4rem)] leading-[1.3]" />
            <Reveal delay={0.2}>
              <p className="font-serif italic text-2xl opacity-80 mt-1">{d.en}</p>
              <p className="mt-4 inline-block rounded-full border px-4 py-1.5 text-xs tracking-wider" style={{ borderColor: t.line }}>
                {d.theme}
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8 relative hidden sm:block">
              <div className="aspect-[4/3] overflow-hidden rounded-sm shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)]">
                <motion.img src={d.img} alt={d.en} loading="lazy" className="h-[115%] w-full object-cover" style={{ y: imgY }} />
              </div>
              <div className="absolute -bottom-6 -right-4 w-[42%] aspect-square overflow-hidden border-[6px] border-paper shadow-xl rotate-3">
                <img src={d.img2} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>

        {/* timeline */}
        <div className="lg:col-span-7 relative lg:pt-12">
          <div className="absolute left-[22px] top-0 bottom-0 w-px" style={{ background: t.line }} />
          <motion.div className="absolute left-[22px] top-0 w-px" style={{ height: lineH, background: t.accent }} />
          <ul className="space-y-1">
            {d.items.map((it, k) => (
              <motion.li
                key={k}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center gap-5 py-3 pl-0"
              >
                <span
                  className="relative z-10 grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full text-xl shadow-md"
                  style={{ background: t.dark ? "#fbf6ec" : "#1d3022", border: `1.5px solid ${t.accent}` }}
                >
                  {it.e}
                </span>
                <div>
                  <p className="font-mr text-[1.25rem] sm:text-[1.45rem] leading-tight">{it.mr}</p>
                  {it.en && <p className="text-sm opacity-70 tracking-wide">{it.en}</p>}
                </div>
                <span className="ml-auto font-serif italic text-sm opacity-40 hidden sm:block">{String(k + 1).padStart(2, "0")}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Days() {
  const { openBooking } = useStore();
  return (
    <section id="days" className="relative">
      <div className="bg-cream pt-24 md:pt-32 pb-14">
        <div className="mx-auto max-w-[1300px] px-6 lg:px-10 text-center">
          <Reveal className="flex justify-center"><Eyebrow>Your 3 days in Konkan</Eyebrow></Reveal>
          <LineReveal lines={["तुमचे कोकणातले", "तीन दिवस"]} className="font-mr mt-5 text-[clamp(2.4rem,6.4vw,5.4rem)] leading-[1.25]" />
          <Reveal delay={0.25}>
            <p className="mt-5 text-soil/70 max-w-xl mx-auto">घड्याळ नाही, यादी नाही. फक्त तीन दिवस — घरात, गावात आणि समुद्रात.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {DAYS.map((d) => (
                <a key={d.n} href={`#day-${d.n}`} className="rounded-full border border-soil/25 px-5 py-2 text-sm hover:bg-soil hover:text-cream transition">
                  <span className="font-serif italic text-laterite mr-2">Day {d.n}</span>
                  <span className="font-mr">{d.mr}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {DAYS.map((_, i) => (
        <DayBlock key={i} i={i} />
      ))}

      {/* final thought */}
      <div className="relative bg-soil-deep text-cream py-24 md:py-32 text-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_50%_0%,#b4482b,transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto">
          <LineReveal
            as="p"
            lines={["“तुम्ही कोकण पाहून जात नाही…", <span key="x" className="text-[#f2c58a]">थोडंसं कोकण घेऊन जाता.”</span>]}
            className="font-mr text-[clamp(1.9rem,5vw,3.9rem)] leading-[1.45]"
          />
          <Reveal delay={0.3} className="mt-10 flex flex-wrap justify-center gap-3">
            <Btn onClick={() => openBooking()}>Book a 3-Day Experience</Btn>
            <Btn variant="ghost" href="#planner">Plan My Konkan</Btn>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
