"use client";

import { motion } from "framer-motion";
import { IMG } from "@/data/data";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const ROWS = [
  { no: "हॉटेलमध्ये राहण्यासाठी नाही.", yes: "गावात राहण्यासाठी या.", img: IMG.tiledHouse, cap: "आपलं घर", rot: -3, pos: "center" },
  { no: "फक्त समुद्र पाहण्यासाठी नाही.", yes: "समुद्राशी जोडलेली माणसं भेटण्यासाठी या.", img: IMG.fisherman, cap: "काका, तीन पिढ्यांचे मच्छीमार", rot: 2.5, pos: "center 30%" },
  { no: "फक्त जेवायला नाही.", yes: "चुलीवरचं जेवण बनताना पाहण्यासाठी या.", img: IMG.chulha, cap: "चुलीवरची भाकरी", rot: -2, pos: "center" },
  { no: "फक्त फोटो काढायला नाही.", yes: "मातीला हात लावण्यासाठी या.", img: IMG.paddyWoman, cap: "पहिली लावणी", rot: 3, pos: "center" },
];

export default function WhatIs() {
  return (
    <section id="explore" className="relative paper py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal><Eyebrow>About us · आमच्याबद्दल</Eyebrow></Reveal>
          <LineReveal lines={["KokanGhar म्हणजे काय?"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.25]" />
          <Reveal delay={0.2}>
            <p className="mt-5 font-hand text-xl text-soil/70">ही सहल नाही. हे घरी येणं आहे.</p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 space-y-16 md:space-y-24">
          {ROWS.map((r, i) => (
            <div key={i} className={`grid md:grid-cols-12 gap-8 md:gap-14 items-center`}>
              <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <Reveal>
                  <p className="font-mr text-[clamp(1.1rem,2.2vw,1.6rem)] text-soil/45 line-through decoration-laterite/50 decoration-1">{r.no}</p>
                </Reveal>
                <LineReveal
                  as="p"
                  delay={0.15}
                  lines={[r.yes]}
                  className="font-mr mt-2 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.4] text-laterite"
                />
              </div>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""} flex ${i % 2 ? "md:justify-start" : "md:justify-end"}`}>
                <motion.figure
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[420px]"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-md">
                    <img src={r.img} alt={r.cap} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: r.pos }} />
                  </div>
                  <figcaption className="mt-2 text-sm text-soil/70">{r.cap}</figcaption>
                </motion.figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
