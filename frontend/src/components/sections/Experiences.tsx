"use client";

import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

// editorial rhythm of tile sizes (24 cells in a 4-col grid)
const SPAN: Record<number, string> = {
  0: "col-span-2 row-span-2",
  5: "col-span-2",
  7: "col-span-2",
  10: "col-span-2 row-span-2",
  12: "col-span-2",
  13: "col-span-2",
};

export default function Experiences() {
  return (
    <section id="experiences" className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8">
            <Reveal><Eyebrow>Experiences · अनुभव</Eyebrow></Reveal>
            <LineReveal lines={["चौदा गोष्टी,", "ज्या फोटोत मावत नाहीत."]} className="font-mr mt-5 text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1.28]" />
          </div>
          <Reveal className="lg:col-span-4" delay={0.2}>
            <p className="text-soil/70 max-w-sm lg:ml-auto">प्रत्येक अनुभवावर बोट ठेवा (किंवा तिथे थांबा) — आणि कोकण थोडंसं बोलायला लागेल.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[170px] sm:auto-rows-[210px] lg:auto-rows-[230px] gap-2.5 md:gap-3.5 [grid-auto-flow:dense]">
          {EXPERIENCES.map((x, i) => (
            <motion.article
              key={x.mr}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-[3px] bg-soil cursor-pointer ${SPAN[i] ?? ""}`}
              tabIndex={0}
            >
              <img
                src={x.img}
                alt={x.en}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 group-focus:scale-110"
                style={{ objectPosition: x.pos }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soil-deep/90 via-soil-deep/25 to-transparent transition-opacity duration-500 group-hover:from-soil-deep/95" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 text-cream">
                <p className="text-2xl md:text-3xl leading-none mb-1.5 transition-transform duration-500 group-hover:-translate-y-1">{x.e}</p>
                <h3 className="font-mr text-[1.15rem] md:text-[1.5rem] leading-tight">{x.mr}</h3>
                <p className="text-[0.68rem] tracking-[0.2em] uppercase text-gold/90">{x.en}</p>
                <p className="font-hand text-[0.98rem] md:text-lg leading-snug text-sand mt-2 max-h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus:max-h-24 group-focus:opacity-100">
                  “{x.line}”
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
