"use client";

import { img } from "@/data/data";

import { IMG } from "@/data/data";
import { Eyebrow, Reveal } from "@/components/ui/ui";

const ROWS = [
  { no: "हॉटेलमध्ये राहण्यासाठी नाही.", yes: "गावात राहण्यासाठी या.", img: IMG.tiledHouse, cap: "आपलं घर", text: "A century-old tiled-roof house with a courtyard, a swing on the veranda and a host family that treats you as their own guest." },
  { no: "फक्त समुद्र पाहण्यासाठी नाही.", yes: "समुद्राशी जोडलेली माणसं भेटण्यासाठी या.", img: IMG.fisherman, cap: "काका, तीन पिढ्यांचे मच्छीमार", text: "Go out with a fishing family, watch the net being mended and understand why the sea decides the day here." },
  { no: "फक्त जेवायला नाही.", yes: "चुलीवरचं जेवण बनताना पाहण्यासाठी या.", img: IMG.chulha, cap: "चुलीवरची भाकरी", text: "Sit in the kitchen while bhakri is made on the chulha, then eat it hot with fresh solkadhi and fish curry." },
  { no: "फक्त फोटो काढायला नाही.", yes: "मातीला हात लावण्यासाठी या.", img: IMG.paddyWoman, cap: "पहिली लावणी", text: "Plant paddy, feed the cattle, pick the season’s fruit. Farm work here is a shared morning, not a performance." },
];

export default function WhatIs() {
  return (
    <section id="explore" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <Reveal><Eyebrow>About us · आमच्याबद्दल</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="font-mr mt-4 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.3]">KokanGhar म्हणजे काय?</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-3 text-soil/70 text-lg">ही सहल नाही. हे घरी येणं आहे. चार गोष्टी ज्या आमचा अनुभव वेगळा करतात.</p></Reveal>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-5 lg:gap-6">
          {ROWS.map((r, i) => (
            <Reveal key={r.cap} delay={(i % 2) * 0.08}>
              <article className="h-full flex flex-col overflow-hidden rounded-md bg-white border border-soil/10">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={img(r.img)} alt={r.cap} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="font-mr text-soil/45 line-through decoration-laterite/50 text-[0.95rem]">{r.no}</p>
                  <h3 className="font-mr mt-1 text-[1.45rem] leading-[1.4] text-laterite">{r.yes}</h3>
                  <p className="mt-3 text-soil/75 leading-relaxed">{r.text}</p>
                  <p className="mt-auto pt-4 text-xs uppercase tracking-[0.18em] text-soil/50">{r.cap}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
