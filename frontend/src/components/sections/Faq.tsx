import { Eyebrow } from "@/components/ui/ui";

const FAQ = [
  ["Who is this trip for?", "Families, couples, friends and solo travellers who want a slow, real village stay. Children and elders are welcome; the activities are gentle and can be skipped."],
  ["What is included in the price?", "Two nights’ stay, all meals, farm and village activities, the sea and boat visit, the evening fire and a local guide. Pickup, content packs and extras are optional add-ons."],
  ["Is it safe, and is the food hygienic?", "Yes. We know every host family personally. Bedding is washed fresh, drinking water is filtered, life jackets are provided at sea, and there is an emergency number and a clinic nearby."],
  ["Can I choose vegetarian food?", "Of course. Tell us during booking whether you eat vegetarian, non-vegetarian or seafood, and mention any allergies."],
  ["What happens if it rains?", "We plan each day around the weather. In the monsoon you get paddy fields, rain on the tiled roof and hot bhajji, and the plan changes to suit."],
  ["How do I pay and what if I need to cancel?", "You confirm with a deposit and pay the balance on arrival. Write to us on WhatsApp if your plans change and we will help you reschedule."],
];

export default function Faq() {
  return (
    <section className="bg-paper py-16 md:py-24 border-t border-soil/10">
      <div className="mx-auto max-w-[900px] px-6 lg:px-10">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="font-mr mt-4 text-[clamp(1.8rem,3.8vw,2.8rem)] leading-[1.3]">तुमचे प्रश्न</h2>
        <div className="mt-8 divide-y divide-soil/15 border-y border-soil/15">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[1.05rem]">
                {q}
                <span className="text-laterite text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-soil/75 leading-relaxed pr-8">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
