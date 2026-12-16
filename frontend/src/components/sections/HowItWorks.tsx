import Link from "next/link";
import { Eyebrow } from "@/components/ui/ui";

const STEPS = [
  ["1", "Choose your trip", "Pick Family, Couple, Friends or Solo and a start date. Prices are per person and shown upfront, with no hidden charges."],
  ["2", "We confirm with the host", "We check the date with the host family and confirm your booking on WhatsApp, usually the same day."],
  ["3", "Arrive and live", "Come by your own vehicle or ask for a station pickup. Your host family welcomes you with aarti and kokum sharbat."],
];

export default function HowItWorks() {
  return (
    <section className="bg-paper py-16 md:py-24 border-y border-soil/10">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-mr mt-4 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.3]">बुकिंग सोपी. अनुभव खास.</h2>
          </div>
          <Link href="/itinerary" className="text-sm font-semibold text-laterite underline underline-offset-4">See the full 3-day itinerary →</Link>
        </div>
        <ol className="mt-10 grid md:grid-cols-3 gap-5">
          {STEPS.map(([n, t, d]) => (
            <li key={n} className="rounded-md bg-white border border-soil/10 p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-soil text-cream font-semibold">{n}</span>
              <h3 className="mt-4 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-soil/70 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
