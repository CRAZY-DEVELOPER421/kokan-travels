import { Eyebrow } from "@/components/ui/ui";

const STATS = [
  ["3 दिवस", "2 रात्री, एका कुटुंबाच्या घरात"],
  ["14", "पाहुणे प्रतिदिन, गर्दी नाही"],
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
            KokanGhar is a homestay in a Sindhudurg village. You stay in a family's tiled-roof house and eat the same food they eat.
            The three days follow the village's own routine.
          </p>
          <p>
            Mornings begin with chai in the courtyard and a walk to the farm. After lunch you go to the fishing village and the sea.
            In the evening there is a fire in the courtyard and aaji tells stories. There is no fixed schedule, so you can slow down
            or skip anything.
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
