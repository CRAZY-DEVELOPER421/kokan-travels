"use client";

import { useMemo, useState, type ReactNode } from "react";
import { waLink } from "@/data/data";
import { inr, useStore, usePackages, usePricing } from "@/context/store";
import { AGE, nextGroup, quote } from "@/lib/pricing";
import { Btn } from "@/components/ui/ui";

/* ---------- options ---------- */
const WHO = [
  { id: "family", l: "Family", d: "Children and elders, a safe and slow pace" },
  { id: "couple", l: "Couple", d: "Quiet evenings, sunsets and privacy" },
  { id: "friends", l: "Friends", d: "Fire, food, music and the sea" },
  { id: "solo", l: "Solo", d: "Time to yourself, with company if you want it" },
];
const INTERESTS: { id: string; d: string }[] = [
  { id: "Farm", d: "Paddy, orchards and cattle" },
  { id: "Food", d: "Cooking on the chulha" },
  { id: "Sea", d: "Beach and boat rides" },
  { id: "Fishing", d: "Nets and the fishing village" },
  { id: "Village", d: "Walks, wells, the market" },
  { id: "Culture", d: "Bhajan and Dashavatar" },
  { id: "Nature", d: "Forest walks and birds" },
  { id: "Spiritual", d: "Temples and evening aarti" },
];
const FOODS = [
  { id: "Vegetarian", d: "Fully vegetarian kitchen" },
  { id: "Non-vegetarian", d: "Chicken and mutton curries" },
  { id: "Seafood", d: "Fresh catch, the Konkan way" },
];
const TRAVEL = [
  { id: "own", l: "Own vehicle", d: "We share the live location" },
  { id: "train", l: "Train", d: "Station pickup from Kudal or Sawantwadi" },
  { id: "pickup", l: "Pickup required", d: "Private vehicle, door to door" },
];
const BUDGETS = [
  { id: "a", l: "Simple", d: "Up to ₹6,000 per person", max: 6000 },
  { id: "b", l: "Comfortable", d: "₹6,000 to ₹9,000 per person", max: 9000 },
  { id: "c", l: "Generous", d: "Above ₹9,000 per person", max: 99999 },
];
const STEPS = ["Travellers", "Experiences", "Food and travel", "Dates and budget"];

const LINES: Record<string, [number, string]> = {
  Farm: [2, "सकाळी शेतात, हंगामानुसार लावणी, काढणी किंवा बागेतलं काम"],
  Food: [1, "चुलीवरचं जेवण बनताना पाहा आणि स्वतः भाकरी थापा"],
  Sea: [2, "संध्याकाळी किनाऱ्यावर, लाटा, वाळू आणि सूर्यास्त"],
  Fishing: [2, "मासेमारी गावात, जाळं, होडी आणि ताजी मासळी"],
  Village: [1, "गावात फेरफटका, विहीर, शाळा, बाजार, आणि ओळखी"],
  Culture: [2, "रात्री भजन किंवा दशावताराची गोष्ट, अंगणात किंवा मंदिरात"],
  Nature: [2, "रानभेरी, झाडं, पक्षी आणि वनस्पतींच्या गोष्टी"],
  Spiritual: [1, "संध्याकाळची आरती, मंदिरातली शांतता, घंटेचा आवाज"],
};
const WHO_LINE: Record<string, string> = {
  family: "मुलांसाठी सुरक्षित गोठा-भेट आणि मोकळ्या अंगणात खेळ",
  couple: "खाजगी सूर्यास्त बिंदू आणि कंदिलाच्या उजेडातलं रात्रीचं जेवण",
  friends: "BBQ, शेकोटी आणि गाण्यांची रात्र",
  solo: "ओसरीवर पुस्तक, कुणी नसताना चहा, आणि आजीशी निवांत गप्पा",
};

/* ---------- small building blocks ---------- */
const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

function Option({ on, onClick, title, desc, multi }: { on: boolean; onClick: () => void; title: string; desc?: string; multi?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role={multi ? "checkbox" : "radio"}
      aria-checked={on}
      className={`group relative w-full text-left rounded-lg border p-4 transition-colors cursor-pointer ${
        on ? "border-laterite bg-laterite/[0.06] ring-1 ring-laterite" : "border-soil/15 bg-white hover:border-soil/40"
      }`}
    >
      <span className={`absolute right-3 top-3 grid h-5 w-5 place-items-center border ${multi ? "rounded" : "rounded-full"} transition-colors ${on ? "bg-laterite border-laterite text-white" : "border-soil/25 text-transparent"}`}>
        <Tick />
      </span>
      <span className="block font-semibold pr-7">{title}</span>
      {desc && <span className="block text-sm text-soil/60 mt-0.5 leading-snug pr-4">{desc}</span>}
    </button>
  );
}

function Heading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-5">
      <h3 className="font-mr text-[1.5rem] leading-[1.35]">{title}</h3>
      {hint && <p className="text-soil/60 text-sm mt-1">{hint}</p>}
    </div>
  );
}

export default function Planner() {
  const pkgs = usePackages();
  const pricing = usePricing();
  const { openBooking } = useStore();
  const [step, setStep] = useState(0);
  const [who, setWho] = useState("family");
  const [adults, setAdults] = useState(2);
  const [seniors, setSeniors] = useState(0);
  const [kids, setKids] = useState(2);
  const [couples, setCouples] = useState(1);
  const isCouple = who === "couple";
  const isFriends = who === "friends";
  const [men, setMen] = useState(2);
  const [women, setWomen] = useState(2);
  // In couple mode the guest mix is derived from the number of couples (2 adults each).
  const eA = isCouple ? couples * 2 : isFriends ? men + women : adults;
  const eS = isCouple || isFriends ? 0 : seniors;
  const eK = isCouple || isFriends ? 0 : kids;
  const people = adults + seniors + kids;
  const [ints, setInts] = useState<string[]>(["Farm", "Food", "Sea"]);
  const [food, setFood] = useState("Seafood");
  const [travel, setTravel] = useState("train");
  const [date, setDate] = useState("");
  const [nights, setNights] = useState(2);
  const [budget, setBudget] = useState("b");

  const res = useMemo(() => {
    const pkg = pkgs.find((p) => p.id === who) ?? pkgs[0];
    const factor = 1 + (nights - 2) * 0.45;
    const vehicles = Math.ceil(people / 4);
    const q = quote(pkg.id, { adults: eA, seniors: eS, children: eK }, pricing);
    let t = q.total * factor;
    t += Math.max(0, ints.length - 3) * 250 * people;
    t += food === "Seafood" ? 300 * people : food === "Non-vegetarian" ? 150 * people : 0;
    t += travel === "train" ? 1200 * vehicles : travel === "pickup" ? 3500 * vehicles : 0;
    const pp = t / people;
    const b = BUDGETS.find((x) => x.id === budget)!;
    const fits = pp <= b.max;
    const days: string[][] = [[], [], []];
    days[0].push("आगमन, आरती, कोकम सरबत, गावरान जेवण, चुलीवरचं रात्रीचं जेवण");
    days[1].push("सकाळचा चहा, घावन नाश्ता, अंगणात आजीच्या गोष्टी, शेकोटी");
    days[2].push("सूर्योदय, चहा, विहिरीचा अनुभव, निरोप आणि थोडं कोकण सोबत");
    ints.forEach((i) => days[LINES[i][0] - 1].push(LINES[i][1]));
    days[who === "friends" || who === "couple" ? 1 : 0].push(WHO_LINE[who]);
    return { pkg, total: t, pp, fits, days, q };
  }, [pkgs, pricing, who, eA, eS, eK, people, ints, food, travel, nights, budget]);

  const toggle = (i: string) => setInts((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  const wa = waLink(
    `नमस्कार KokanGhar! मला कोकण प्लॅन करायचंय.\n` +
      `• With: ${who} (${isFriends ? `${men} men, ${women} women` : isCouple ? `${couples} couple${couples > 1 ? "s" : ""}` : `${adults} adults, ${seniors} seniors, ${kids} children`})\n• Experiences: ${ints.join(", ") || "-"}\n• Food: ${food}\n• Travel: ${TRAVEL.find((t) => t.id === travel)?.l}\n` +
      `• Date: ${date || "flexible"}, ${nights} nights\n• Budget: ${BUDGETS.find((b) => b.id === budget)?.l}\n• Estimate: ${inr(res.total)}`
  );
  const today = new Date().toISOString().slice(0, 10);
  const last = step === STEPS.length - 1;

  const steps: ReactNode[] = [
    <div key="0">
      <Heading title="तुम्ही कोणासोबत येताय?" hint="Who is travelling with you?" />
      <div className="grid sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Who is travelling">
        {WHO.map((w) => <Option key={w.id} on={who === w.id} onClick={() => setWho(w.id)} title={w.l} desc={w.d} />)}
      </div>
      {isFriends ? (() => {
        const rate = pricing.packages.friends?.adult ?? 0;
        return (
          <div className="mt-7">
            <p className="font-semibold">How many friends?</p>
            <p className="text-sm text-soil/60 mb-3">Tell us how many men and women are coming so we can plan rooms. Up to 14 guests per start date.</p>
            <div className="space-y-3">
              {([["Men", men, setMen, 0], ["Women", women, setWomen, 0]] as const).map(([l, v, set, min]) => (
                <div key={l} className="flex items-center justify-between gap-4 rounded-lg border border-soil/15 bg-white p-4">
                  <div>
                    <p className="font-semibold">{l}</p>
                    <p className="text-sm text-soil/60">{inr(rate)} per person</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button aria-label={`Fewer ${l.toLowerCase()}`} className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => set(Math.max(min, v - 1))}>−</button>
                    <span className="w-10 text-center font-serif text-3xl" aria-live="polite">{v}</span>
                    <button aria-label={`More ${l.toLowerCase()}`} className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => set(Math.min(14 - (men + women - v), v + 1))}>+</button>
                  </div>
                </div>
              ))}
            </div>
            {men + women < 1 && <p className="mt-2 text-sm text-red-700">Add at least one person.</p>}
          </div>
        );
      })() : isCouple ? (() => {
        const one = pricing.groups.find((g) => g.pkg === "couple" && g.size === 2);
        const per = one ? one.price : 2 * (pricing.packages.couple?.adult ?? 0);
        const cap = Math.floor(14 / 2);
        return (
          <div className="mt-7">
            <p className="font-semibold">How many couples?</p>
            <p className="text-sm text-soil/60 mb-3">Priced per couple. Children below 14 are not part of the couple price. Up to {cap} couples per start date.</p>
            <div className="flex items-center justify-between gap-4 rounded-lg border border-soil/15 bg-white p-4">
              <div>
                <p className="font-semibold">Couples <span className="font-normal text-soil/55">({couples * 2} guests)</span></p>
                <p className="text-sm text-soil/60">{inr(per)} for 1 couple</p>
              </div>
              <div className="flex items-center gap-3">
                <button aria-label="Fewer couples" className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => setCouples(Math.max(1, couples - 1))}>−</button>
                <span className="w-10 text-center font-serif text-3xl" aria-live="polite">{couples}</span>
                <button aria-label="More couples" className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => setCouples(Math.min(cap, couples + 1))}>+</button>
              </div>
            </div>
          </div>
        );
      })() : (
      <div className="mt-7">
        <p className="font-semibold">Who is coming?</p>
        <p className="text-sm text-soil/60 mb-3">Each age group has its own price, so add everyone. Up to 14 guests per start date.</p>
        <div className="space-y-3">
          {([["adult", adults, setAdults, 1], ["senior", seniors, setSeniors, 0], ["child", kids, setKids, 0]] as const).map(([k, v, set, min]) => (
            <div key={k} className="flex items-center justify-between gap-4 rounded-lg border border-soil/15 bg-white p-4">
              <div>
                <p className="font-semibold">{AGE[k].label} <span className="font-normal text-soil/55">({AGE[k].range})</span></p>
                <p className="text-sm text-soil/60">{inr(pricing.packages[res.pkg.id]?.[k] ?? 0)} per person</p>
              </div>
              <div className="flex items-center gap-3">
                <button aria-label={`Fewer ${AGE[k].label.toLowerCase()}`} className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => set(Math.max(min, v - 1))}>−</button>
                <span className="w-10 text-center font-serif text-3xl" aria-live="polite">{v}</span>
                <button aria-label={`More ${AGE[k].label.toLowerCase()}`} className="h-10 w-10 rounded-md border border-soil/25 text-xl cursor-pointer hover:bg-soil hover:text-cream transition-colors" onClick={() => set(Math.min(14 - (people - v), v + 1))}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}
    </div>,

    <div key="1">
      <Heading title="काय अनुभवायचं आहे?" hint="Pick as many as you like. You can change this later." />
      <div className="grid sm:grid-cols-2 gap-3">
        {INTERESTS.map((i) => <Option key={i.id} multi on={ints.includes(i.id)} onClick={() => toggle(i.id)} title={i.id} desc={i.d} />)}
      </div>
    </div>,

    <div key="2" className="space-y-8">
      <div>
        <Heading title="जेवण कसं आवडतं?" />
        <div className="grid sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Food preference">
          {FOODS.map((f) => <Option key={f.id} on={food === f.id} onClick={() => setFood(f.id)} title={f.id} desc={f.d} />)}
        </div>
      </div>
      <div>
        <Heading title="येणार कसे?" />
        <div className="grid sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Travel mode">
          {TRAVEL.map((t) => <Option key={t.id} on={travel === t.id} onClick={() => setTravel(t.id)} title={t.l} desc={t.d} />)}
        </div>
      </div>
    </div>,

    <div key="3" className="space-y-8">
      <div>
        <Heading title="कधी येणार?" hint="Not sure yet? Leave the date empty." />
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block text-sm font-semibold">Arrival date
            <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field mt-1.5 font-normal" />
          </label>
          <label className="block text-sm font-semibold">Nights
            <select value={nights} onChange={(e) => setNights(+e.target.value)} className="field mt-1.5 font-normal">
              {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} nights{n === 2 ? " (the classic 3 days)" : ""}</option>)}
            </select>
          </label>
        </div>
      </div>
      <div>
        <Heading title="बजेट किती?" />
        <div className="grid sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Budget">
          {BUDGETS.map((b) => <Option key={b.id} on={budget === b.id} onClick={() => setBudget(b.id)} title={b.l} desc={b.d} />)}
        </div>
      </div>
    </div>,
  ];

  return (
    <section id="planner" className="bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* guided form */}
        <div className="lg:col-span-7 rounded-lg bg-white border border-soil/12 shadow-[0_20px_50px_-32px_rgba(58,34,22,.4)] overflow-hidden">
          <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-soil/10">
            <div className="flex items-center justify-between text-sm">
              <p className="font-semibold">Step {step + 1} of {STEPS.length}</p>
              <p className="text-soil/55">{STEPS[step]}</p>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Planner steps">
              {STEPS.map((s, i) => (
                <button key={s} role="tab" aria-selected={i === step} aria-label={`Go to ${s}`} onClick={() => setStep(i)}
                  className={`h-1.5 rounded-full cursor-pointer transition-colors ${i <= step ? "bg-laterite" : "bg-soil/15 hover:bg-soil/30"}`} />
              ))}
            </div>
          </div>
          <div className="px-6 sm:px-8 py-7 min-h-[360px]">{steps[step]}</div>
          <div className="px-6 sm:px-8 py-5 border-t border-soil/10 bg-paper/60 flex items-center justify-between gap-3">
            <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
              className="text-sm font-semibold px-3 py-2 rounded-md hover:bg-soil/8 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer">Back</button>
            {last ? (
              <Btn onClick={() => openBooking({ pkg: res.pkg.id, adults: eA, seniors: eS, children: eK, food: food === "Vegetarian" ? "veg" : food === "Seafood" ? "seafood" : "nonveg" })}>Book this trip</Btn>
            ) : (
              <Btn onClick={() => { if (eA + eS < 1) { setStep(0); return; } setStep(step + 1); }}>Continue</Btn>
            )}
          </div>
        </div>

        {/* live summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24" aria-label="Your trip summary">
          <div className="rounded-lg bg-soil-deep text-cream p-7 md:p-8">
            <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold font-semibold">Your trip so far</p>

            <div className="mt-4">
              <p className="text-sm text-sand/70">Recommended package</p>
              <p className="font-serif text-4xl leading-tight">{res.pkg.name} <span className="font-mr text-xl text-sand">{res.pkg.tag}</span></p>
              <p className="font-mr text-sand/90 mt-1">{res.pkg.mr}</p>
            </div>

            <div className="mt-6 border-y border-cream/15 py-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-sand/70">Estimated price</p>
                <p className="font-serif text-5xl leading-none">{inr(res.total)}</p>
                <p className="text-xs text-sand/60 mt-2">{inr(res.pp)} per person, {people} guests, {nights} nights</p>
              </div>
              <span className={`text-xs rounded-md px-2.5 py-1 font-semibold whitespace-nowrap ${res.fits ? "bg-forest text-cream" : "bg-gold text-soil"}`}>
                {res.fits ? "Within budget" : "Above budget"}
              </span>
            </div>

            <div className="mt-5 rounded-md bg-cream/[0.06] p-4 text-sm">
              <p className="text-sand/70 mb-2">Price for {nights === 2 ? "3 days, 2 nights" : `${nights + 1} days, ${nights} nights`}</p>
              {res.q.group ? (
                <>
                  <p className="flex justify-between gap-3"><span>{res.q.group.name} group package</span><span>{inr(res.q.group.price)}</span></p>
                  <p className="mt-1 text-sand/70">{res.q.group.childrenFree && eK > 0 ? `Children below 14 are free (${eK}). ` : ""}You save {inr(res.q.saved)} compared with per-person prices.</p>
                </>
              ) : (
                <>
                  {res.q.lines.map((l) => (
                    <p key={l.key} className="flex justify-between gap-3"><span>{l.n} {l.label.toLowerCase()} × {inr(l.rate)}</span><span>{inr(l.amount)}</span></p>
                  ))}
                  {(() => { const g = nextGroup(res.pkg.id, eA + eS, pricing); return g ? <p className="mt-2 text-sand/70">A group package is available: {g.name}, {inr(g.price)} for up to {g.size} guests{g.childrenFree ? ", children below 14 free" : ""}.</p> : null; })()}
                </>
              )}
            </div>

            <div className="mt-5">
              <p className="text-sm text-sand/70 mb-3">Suggested itinerary</p>
              <ol className="space-y-4">
                {res.days.map((d, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 grid h-8 w-8 place-items-center rounded-full border border-gold/60 text-gold text-sm font-semibold">{i + 1}</span>
                    <ul className="font-mr text-[0.96rem] leading-[1.65] text-cream/90 space-y-1">
                      {d.map((l, k) => <li key={k}>{l}</li>)}
                    </ul>
                  </li>
                ))}
                {nights > 2 && (
                  <li className="flex gap-4">
                    <span className="shrink-0 grid h-8 w-8 place-items-center rounded-full border border-gold/60 text-gold text-xs font-semibold">+{nights - 2}</span>
                    <p className="font-mr text-[0.96rem] text-cream/90">आणखी {nights - 2} संथ दिवस. काय करायचं ते तुम्ही ठरवा, किंवा काहीच नाही.</p>
                  </li>
                )}
              </ol>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Btn onClick={() => openBooking({ pkg: res.pkg.id, adults: eA, seniors: eS, children: eK, food: food === "Vegetarian" ? "veg" : food === "Seafood" ? "seafood" : "nonveg" })}>Book this trip</Btn>
              <Btn variant="ghost" href={wa}>Ask on WhatsApp</Btn>
            </div>
            <p className="mt-4 text-[0.72rem] text-sand/55">Estimate only. The final price is confirmed at booking. No hidden charges.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
