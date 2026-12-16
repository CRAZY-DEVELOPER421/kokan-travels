import { img } from "@/data/data";
import type { ReactNode } from "react";

/** Compact title block at the top of every inner page. */
export default function PageHeader({
  eyebrow, title, intro, image,
}: { eyebrow: string; title: ReactNode; intro?: string; image: string }) {
  return (
    <header className="relative isolate bg-soil-deep text-cream pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <img src={img(image)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-soil-deep/70" />
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <p className="text-[0.78rem] uppercase tracking-[0.22em] font-semibold text-gold">{eyebrow}</p>
        <h1 className="font-mr mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.3] max-w-3xl">{title}</h1>
        {intro && <p className="mt-4 text-cream/80 max-w-xl text-[1.05rem]">{intro}</p>}
      </div>
    </header>
  );
}
