"use client";

import { motion } from "framer-motion";
import { IMG } from "@/data/data";
import { Eyebrow, FloatingLeaves, LineReveal, Reveal } from "@/components/ui/ui";

const ROWS = [
  { no: "हॉटेलमध्ये राहण्यासाठी नाही.", yes: "गावात राहण्यासाठी या.", img: IMG.tiledHouse, cap: "आपलं घर", rot: -3, pos: "center" },
  { no: "फक्त समुद्र पाहण्यासाठी नाही.", yes: "समुद्राशी जोडलेली माणसं भेटण्यासाठी या.", img: IMG.fisherman, cap: "काका, तीन पिढ्यांचे मच्छीमार", rot: 2.5, pos: "center 30%" },
  { no: "फक्त जेवायला नाही.", yes: "चुलीवरचं जेवण बनताना पाहण्यासाठी या.", img: IMG.chulha, cap: "चुलीवरची भाकरी", rot: -2, pos: "center" },
  { no: "फक्त फोटो काढायला नाही.", yes: "मातीला हात लावण्यासाठी या.", img: IMG.paddyWoman, cap: "पहिली लावणी", rot: 3, pos: "center" },
];

export default function WhatIs() {
  return (
    <section id="explore" className="relative paper py-24 md:py-36 overflow-hidden">
      <FloatingLeaves count={6} />
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal><Eyebrow>About us · आमच्याबद्दल</Eyebrow></Reveal>
          <LineReveal lines={["KokanGhar म्हणजे काय?"]} className="font-mr mt-5 text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.25]" />
          <Reveal delay={0.2}>
            <p className="mt-5 font-hand text-xl text-soil/70">ही सहल नाही. हे घरी येणं आहे.</p>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-24 space-y-20 md:space-y-32">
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
                  className="font-mr mt-2 text-[clamp(1.9rem,4.4vw,3.5rem)] leading-[1.4] text-laterite"
                />
              </div>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""} flex ${i % 2 ? "md:justify-start" : "md:justify-end"}`}>
                <motion.figure
                  initial={{ opacity: 0, y: 50, rotate: r.rot * 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: r.rot }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  className="bg-white p-3 pb-5 shadow-[0_24px_50px_-20px_rgba(58,34,22,.55)] w-full max-w-[380px]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={r.img} alt={r.cap} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: r.pos }} />
                  </div>
                  <figcaption className="mt-3 font-hand text-lg text-soil/80 text-center">{r.cap}</figcaption>
                </motion.figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
