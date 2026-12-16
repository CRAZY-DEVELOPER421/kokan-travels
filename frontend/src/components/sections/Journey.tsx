"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { IMG } from "@/data/data";
import { Palm } from "@/components/ui/ui";

const STAGES = [
  { mr: "घर", en: "House", line: "उंबरठा ओलांडा.", img: IMG.tiledHouse, pos: "center 60%" },
  { mr: "अंगण", en: "Courtyard", line: "अंगणात पहिलं पाऊल.", img: IMG.veranda, pos: "center" },
  { mr: "शेत", en: "Farm", line: "मातीला हात लावा.", img: IMG.paddyFarmer, pos: "center" },
  { mr: "गाव", en: "Village", line: "गावाशी ओळख होते.", img: IMG.village, pos: "center" },
  { mr: "समुद्र", en: "Sea", line: "आणि शेवटी… समुद्र.", img: IMG.sea, pos: "center" },
];

function Layer({ i, p }: { i: number; p: MotionValue<number> }) {
  const c = i / 4;
  const w = 0.125;
  const opacity = useTransform(
    p,
    i === 0 ? [0, c + w * 0.6, c + w * 1.5] : i === 4 ? [c - w * 1.5, c - w * 0.6, 1] : [c - w * 1.5, c - w * 0.6, c + w * 0.6, c + w * 1.5],
    i === 0 ? [1, 1, 0] : i === 4 ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const scale = useTransform(p, [c - 0.25, c + 0.25], [1.02, 1.28]);
  const y = useTransform(p, [c - 0.25, c + 0.25], ["3%", "-3%"]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <motion.img src={STAGES[i].img} alt={STAGES[i].en} className="h-full w-full object-cover" style={{ scale, y, objectPosition: STAGES[i].pos }} />
    </motion.div>
  );
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(4, Math.round(v * 4))));

  const palmL = useTransform(p, [0, 1], ["0%", "-60%"]);
  const palmR = useTransform(p, [0, 1], ["0%", "60%"]);
  const fill = useTransform(p, [0, 1], ["0%", "100%"]);
  const fog = useTransform(p, [0, 0.5, 1], [0.25, 0.1, 0.35]);

  return (
    <section id="journey" ref={ref} className="relative h-[520vh] bg-soil-deep">
      <div className="sticky top-0 h-[100svh] overflow-hidden text-cream">
        {STAGES.map((_, i) => (
          <Layer key={i} i={i} p={p} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/40" />
        <motion.div className="absolute inset-0 bg-gradient-to-b from-white to-transparent mix-blend-soft-light" style={{ opacity: fog }} />

        <motion.div className="absolute -left-16 bottom-[-8%] w-[34vw] max-w-[380px] opacity-90" style={{ x: palmL }}>
          <Palm color="#0b1409" className="w-full" />
        </motion.div>
        <motion.div className="absolute -right-16 bottom-[-12%] w-[30vw] max-w-[340px] opacity-90" style={{ x: palmR }}>
          <Palm color="#0b1409" className="w-full" flip />
        </motion.div>

        {/* stage word */}
        <div className="absolute inset-x-0 top-[22%] px-6 text-center">
          <p className="font-sans text-xs tracking-[0.5em] text-gold font-semibold">घर → अंगण → शेत → गाव → समुद्र</p>
          <div className="relative mt-5 h-[clamp(5rem,16vw,11rem)]">
            {STAGES.map((s, i) => (
              <motion.h2
                key={s.mr}
                initial={false}
                animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : 30, filter: active === i ? "blur(0px)" : "blur(8px)" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-mr absolute inset-0 text-[clamp(4rem,14vw,9.5rem)] leading-[1.2] drop-shadow-[0_6px_30px_rgba(0,0,0,.5)]"
              >
                {s.mr}
              </motion.h2>
            ))}
          </div>
          <div className="relative h-8">
            {STAGES.map((s, i) => (
              <motion.p
                key={s.en}
                initial={false}
                animate={{ opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-x-0 font-hand text-xl sm:text-2xl text-sand"
              >
                {s.line}
              </motion.p>
            ))}
          </div>
        </div>

        {/* bottom note + progress */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:pb-10">
          <p className="text-center font-mr text-[clamp(1rem,2vw,1.4rem)] text-cream/95 mb-6">
            “इथे itinerary पेक्षा अनुभव महत्त्वाचा आहे.”
          </p>
          <div className="mx-auto max-w-3xl">
            <div className="relative h-px bg-cream/30">
              <motion.div className="absolute left-0 top-0 h-px bg-gold" style={{ width: fill }} />
              <div className="absolute inset-x-0 -top-[5px] flex justify-between">
                {STAGES.map((s, i) => (
                  <span key={s.en} className={`h-[11px] w-[11px] rounded-full border transition-colors duration-500 ${active >= i ? "bg-gold border-gold" : "bg-transparent border-cream/60"}`} />
                ))}
              </div>
            </div>
            <div className="mt-3 flex justify-between text-[0.7rem] sm:text-xs tracking-widest uppercase text-cream/70">
              {STAGES.map((s, i) => (
                <span key={s.en} className={active === i ? "text-gold" : ""}>{s.en}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
