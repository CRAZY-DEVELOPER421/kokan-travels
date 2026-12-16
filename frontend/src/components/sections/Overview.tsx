import { Eyebrow } from "@/components/ui/ui";

const STATS = [
  ["3 दिवस", "2 रात्री, एका कुटुंबाच्या घरात"],
  ["14", "पाहुणे प्रतिदिन — गर्दी नाही"],
  ["100%", "स्थानिक यजमान, स्थानिक जेवण"],
  ["4", "सहलीचे प्रकार: कुटुंब, जोडी, मित्र, एकटं"],
];

export default function Overview() {
  return (
    <section className="bg-paper border-b border-soil/10">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16 md:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <Eyebrow>Welcome · स्वागत</Eyebrow>
          <h2 className="font-mr mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.35]">हॉटेल नाही. रिसॉर्ट नाही. कोकणातलं खरं घर.</h2>
        </div>
        <div className="lg:col-span-6 space-y-4 text-soil/80 text-[1.05rem] leading-[1.8]">
          <p>
            KokanGhar is a small homestay experience in Sindhudurg, run with local families rather than a hotel staff. You live in a
            tiled-roof village house, eat what the household eats, and spend three days doing what the village actually does.
          </p>
          <p>
            Mornings start with chai in the courtyard and a walk through the farm. Afternoons belong to the fishing village and the sea.
            Evenings end around a shekoti fire, with aaji telling stories until the night gets quiet. Nothing is staged and there is no
            fixed schedule to rush through.
          </p>
        </div>
      </div>
      <dl className="mx-auto max-w-[1200px] px-6 lg:px-10 pb-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(([n, t]) => (
          <div key={t} className="rounded-md border border-soil/12 bg-white/60 p-5">
            <dt className="font-mr text-3xl text-laterite leading-none">{n}</dt>
            <dd className="mt-2 text-sm text-soil/70 leading-snug">{t}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
