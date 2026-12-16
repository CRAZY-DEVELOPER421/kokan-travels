"use client";

import { useStore } from "@/context/store";
import { Eyebrow } from "@/components/ui/ui";

/** Guest reviews published from the admin panel. Hidden until at least one is approved. */
export default function Testimonials() {
  const { reviews } = useStore();
  if (reviews.length === 0) return null;
  return (
    <section className="bg-soil-deep text-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <Eyebrow light>Guest stories</Eyebrow>
        <h2 className="font-mr mt-4 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.3]">पाहुणे काय म्हणतात</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.slice(0, 6).map((r) => (
            <figure key={r.id} className="rounded-md border border-cream/15 bg-white/5 p-6 flex flex-col">
              <div className="text-gold tracking-wider" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-cream/20">{"★".repeat(5 - r.rating)}</span></div>
              <blockquote className="mt-3 text-cream/90 leading-relaxed flex-1">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-sand">{r.name}{r.place && <span className="text-cream/50"> · {r.place}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
