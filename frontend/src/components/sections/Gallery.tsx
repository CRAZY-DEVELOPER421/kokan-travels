"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { GALLERY_FILTERS } from "@/data/data";
import { useStore } from "@/context/store";
import { Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const RATIOS = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[3/2]", "aspect-[4/5]", "aspect-[3/2]", "aspect-[4/3]"];

export default function Gallery() {
  const { galleryFilter: f, setGalleryFilter, gallery } = useStore();
  const [lb, setLb] = useState<number | null>(null);
  const items = useMemo(
    () => (gallery ?? []).filter((g) => f === "All" || g.category === f).map((g, i) => ({ src: g.url, cap: g.caption, ratio: g.ratio ?? RATIOS[i % RATIOS.length] })),
    [gallery, f]
  );

  useEffect(() => {
    if (lb === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") setLb((x) => (x === null ? x : (x + 1) % items.length));
      if (e.key === "ArrowLeft") setLb((x) => (x === null ? x : (x - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [lb, items.length]);

  return (
    <section id="gallery" className="relative paper py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="max-w-3xl">
          <Reveal><Eyebrow>Gallery · छायाचित्रं</Eyebrow></Reveal>
          <LineReveal lines={["कोकणाचे क्षण"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.3]" />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((x) => (
            <button
              key={x}
              onClick={() => setGalleryFilter(x)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition cursor-pointer ${f === x ? "bg-soil text-cream border-soil" : "border-soil/25 hover:border-soil"}`}
            >
              {x}
            </button>
          ))}
        </div>

        <motion.div key={f} initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.06 } } }} className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4">
          {gallery === null && <p className="text-soil/60">Loading photos…</p>}
          {gallery !== null && items.length === 0 && <p className="text-soil/60">No photos in this category yet.</p>}
          {items.map((g, i) => (
            <motion.figure
              key={g.src + i}
              variants={{ h: { opacity: 0, y: 30 }, s: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
              onClick={() => setLb(i)}
              className="group relative mb-3 md:mb-4 break-inside-avoid overflow-hidden rounded-md cursor-zoom-in bg-sand"
            >
              <div className={g.ratio}>
                <img src={g.src} alt={g.cap} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-black/70 to-transparent text-cream font-mr text-[0.98rem] translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                {g.cap}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lb !== null && items[lb] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[95] bg-black/95 flex items-center justify-center p-4" onClick={() => setLb(null)}>
            <button className="absolute top-5 right-6 text-cream text-3xl cursor-pointer" aria-label="Close">×</button>
            <button className="absolute left-3 md:left-8 text-cream text-4xl cursor-pointer p-3" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + items.length) % items.length); }}>‹</button>
            <button className="absolute right-3 md:right-8 text-cream text-4xl cursor-pointer p-3" aria-label="Next" onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % items.length); }}>›</button>
            <motion.figure key={lb} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={items[lb].src} alt={items[lb].cap} className="max-h-[80vh] w-auto mx-auto rounded-sm" />
              <figcaption className="mt-3 text-center font-mr text-sand text-xl">{items[lb].cap}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
