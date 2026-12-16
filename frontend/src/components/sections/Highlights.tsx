import { img } from "@/data/data";
import Link from "next/link";
import { IMG } from "@/data/data";
import { Eyebrow } from "@/components/ui/ui";

const CARDS = [
  { href: "/experiences", img: IMG.paddyFarmer, t: "Experiences", mr: "१४ अनुभव", d: "Farming, fishing, chulha cooking, temples, bhajan and aaji’s stories." },
  { href: "/itinerary", img: IMG.village, t: "3-Day Itinerary", mr: "तीन दिवस", d: "A relaxed plan from arrival aarti to the farewell on day three." },
  { href: "/stay-food", img: IMG.veranda, t: "Stay & Food", mr: "घर आणि चव", d: "The house, the kitchen and the people who will look after you." },
];

export default function Highlights() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="max-w-xl">
          <Eyebrow>Explore</Eyebrow>
          <h2 className="font-mr mt-4 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.3]">आधी पाहा, मग ठरवा.</h2>
          <p className="mt-3 text-soil/70 text-lg">Everything about the trip is on its own page. Start with whatever you are most curious about.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {CARDS.map((c) => (
            <Link key={c.href} href={c.href} className="group block overflow-hidden rounded-md bg-white border border-soil/10 hover:border-soil/30 transition-colors">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={img(c.img)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="font-mr text-sm text-laterite">{c.mr}</p>
                <h3 className="text-xl font-semibold mt-0.5">{c.t}</h3>
                <p className="mt-2 text-soil/70 leading-relaxed">{c.d}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-laterite">Read more →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
