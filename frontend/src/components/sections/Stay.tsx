"use client";

import { img } from "@/data/data";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IMG } from "@/data/data";
import { useStore } from "@/context/store";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const PARTS = [
  { k: "कौलारू छप्पर", en: "Tiled roof", img: IMG.tiledHouse, pos: "center", note: "पावसाचा आवाज थेट कौलांवर — आणि आत मात्र कोरडं, उबदार." },
  { k: "मातीच्या भिंती", en: "Mud walls", img: IMG.veranda, pos: "30% 50%", note: "उन्हाळ्यातही थंड राहणाऱ्या भिंती. निसर्गाचा खरा एसी." },
  { k: "अंगण", en: "Courtyard", img: IMG.hero, pos: "center", note: "तुळशी वृंदावन, सडा-रांगोळी आणि सकाळचा चहा." },
  { k: "लाकडी फर्निचर", en: "Wooden furniture", img: IMG.veranda, pos: "80% 60%", note: "जुने पाट, झोपाळा आणि लाकडी खांब — पिढ्यान्‌पिढ्या वापरलेले." },
  { k: "पारंपरिक स्वयंपाकघर", en: "Traditional kitchen", img: IMG.chulha, pos: "center", note: "चूल, पितळेची भांडी आणि माईचा हात." },
  { k: "स्वच्छ झोपण्याची जागा", en: "Clean sleeping area", img: IMG.veranda, pos: "60% 40%", note: "प्रत्येक पाहुण्यासाठी धुतलेल्या चादरी, मच्छरदाणी आणि पंखा." },
  { k: "स्नानगृह", en: "Bathroom", img: IMG.tiledHouse, pos: "20% 60%", note: "स्वच्छ, स्वतंत्र, गरम पाण्यासह. आतून आधुनिक, बाहेरून गावरान." },
  { k: "सभोवतालची हिरवाई", en: "Surrounding greenery", img: IMG.palmGrove, pos: "center", note: "माड, सुपारी, आंबा, फणस — खिडकी उघडली की बाग." },
];

const SAFE = [
  "Fresh washed linen for every guest", "Clean, private bathroom with hot water", "Mosquito nets, fans & power backup",
  "Filtered drinking water", "First-aid kit & torch in every room", "Safe for kids & elders · women-friendly hosts",
];

export default function Stay() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const { setGalleryFilter } = useStore();
  const p = PARTS[i];
  return (
    <section id="stay" className="relative paper py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-4xl">
          <Reveal><Eyebrow>Stay · निवास</Eyebrow></Reveal>
          <LineReveal lines={[<span key="a" className="text-soil/35 line-through decoration-laterite/60">“हॉटेल नाही.</span>, <span key="b" className="text-laterite">घर.”</span>]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.18]" />
          <Reveal delay={0.2}>
            <p className="mt-5 text-lg text-soil/75 max-w-2xl">
              पारंपरिक जगणं — पण आधुनिक सुरक्षा आणि स्वच्छतेसह. गैरसोयीचं नाही, मनापासून उबदार.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden rounded-md">
            <AnimatePresence mode="sync">
              <motion.img
                key={i}
                src={img(p.img)}
                alt={p.en}
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: p.pos }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-soil-deep/85 via-transparent to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-9 text-cream">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                  <p className="text-xs tracking-[0.3em] uppercase text-gold">{p.en}</p>
                  <p className="font-mr text-[clamp(1.5rem,3vw,2.3rem)]">{p.k}</p>
                  <p className="font-hand text-lg text-sand max-w-lg">{p.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <ul className="divide-y divide-soil/15 border-y border-soil/15">
              {PARTS.map((x, k) => (
                <li key={x.en}>
                  <button
                    onMouseEnter={() => setI(k)}
                    onClick={() => setI(k)}
                    className={`w-full flex items-center gap-4 py-3.5 text-left transition-all cursor-pointer ${i === k ? "pl-3 text-laterite" : "hover:pl-2"}`}
                  >
                    <span className="font-serif italic text-soil/40 w-7">{String(k + 1).padStart(2, "0")}</span>
                    <span className="font-mr text-[1.3rem] flex-1">{x.k}</span>
                    <span className="text-xs uppercase tracking-widest text-soil/50 hidden sm:block">{x.en}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 bg-forest text-cream p-6 rounded-md">
              <p className="font-serif text-2xl">Traditional outside. Safe & hygienic inside.</p>
              <ul className="mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-1.5 text-[0.93rem] text-cream/90">
                {SAFE.map((s) => <li key={s} className="flex gap-2"><span className="text-gold">✓</span>{s}</li>)}
              </ul>
            </div>
            <div className="mt-6">
              <Btn variant="dark" onClick={() => { setGalleryFilter("Home"); router.push("/gallery"); }}>
                घर पाहा →
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
