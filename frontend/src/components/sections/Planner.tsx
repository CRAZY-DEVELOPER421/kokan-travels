"use client";

import { useMemo, useState, type ReactNode } from "react";
import { waLink } from "@/data/data";
import { inr, useStore, usePackages } from "@/context/store";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const WHO = [
  { id: "family", l: "Family", e: "👨‍👩‍👧" },
  { id: "couple", l: "Couple", e: "💑" },
  { id: "friends", l: "Friends", e: "🧑‍🤝‍🧑" },
  { id: "solo", l: "Solo", e: "🧍" },
];
const INTERESTS = ["Farm", "Food", "Sea", "Fishing", "Village", "Culture", "Nature", "Spiritual"];
const FOODS = ["Vegetarian", "Non-vegetarian", "Seafood"];
const TRAVEL = [
  { id: "own", l: "Own vehicle" },
  { id: "train", l: "Train" },
  { id: "pickup", l: "Pickup required" },
];
const BUDGETS = [
  { id: "a", l: "Simple · up to ₹6,000 pp", max: 6000 },
  { id: "b", l: "Comfortable · ₹6,000–9,000 pp", max: 9000 },
  { id: "c", l: "Generous · ₹9,000+ pp", max: 99999 },
];

const LINES: Record<string, [number, string]> = {
  Farm: [2, "सकाळी शेतात — हंगामानुसार लावणी, काढणी किंवा बागेतलं काम"],
  Food: [1, "चुलीवरचं जेवण बनताना पाहा आणि स्वतः भाकरी थापा"],
  Sea: [2, "संध्याकाळी किनाऱ्यावर — लाटा, वाळू आणि सूर्यास्त"],
  Fishing: [2, "मासेमारी गावात — जाळं, होडी आणि ताजी मासळी"],
  Village: [1, "गावात फेरफटका — विहीर, शाळा, बाजार, आणि ओळखी"],
  Culture: [2, "रात्री भजन किंवा दशावताराची गोष्ट — अंगणात किंवा मंदिरात"],
  Nature: [2, "रानभेरी — झाडं, पक्षी आणि वनस्पतींच्या गोष्टी"],
  Spiritual: [1, "संध्याकाळची आरती, मंदिरातली शांतता, घंटेचा आवाज"],
};
const WHO_LINE: Record<string, string> = {
  family: "मुलांसाठी सुरक्षित गोठा-भेट आणि मोकळ्या अंगणात खेळ",
  couple: "खाजगी सूर्यास्त बिंदू आणि कंदिलाच्या उजेडातलं रात्रीचं जेवण",
  friends: "BBQ, शेकोटी आणि गाण्यांची रात्र",
  solo: "ओसरीवर पुस्तक, कुणी नसताना चहा, आणि आजीशी निवांत गप्पा",
};

function Q({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="py-6 border-b border-soil/10 last:border-0">
      <p className="text-sm font-semibold tracking-wide mb-3"><span className="font-serif italic text-laterite text-xl mr-2">{n}.</span>{title}</p>
      {children}
    </div>
  );
}
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[0.92rem] font-medium transition cursor-pointer ${on ? "bg-soil text-cream border-soil" : "border-soil/25 bg-white/40 hover:border-soil"}`}
    >
      {children}
    </button>
  );
}

export default function Planner() {
  const pkgs = usePackages();
  const { openBooking } = useStore();
  const [who, setWho] = useState("family");
  const [people, setPeople] = useState(4);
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
    let t = pkg.price * people * factor;
    t += Math.max(0, ints.length - 3) * 250 * people;
    t += food === "Seafood" ? 300 * people : food === "Non-vegetarian" ? 150 * people : 0;
    t += travel === "train" ? 1200 * vehicles : travel === "pickup" ? 3500 * vehicles : 0;
    const pp = t / people;
    const b = BUDGETS.find((x) => x.id === budget)!;
    const fits = pp <= b.max;
    const days: string[][] = [[], [], []];
    days[0].push("आगमन · आरती · कोकम सरबत · गावरान जेवण · चुलीवरचं रात्रीचं जेवण");
    days[1].push("सकाळचा चहा · घावन नाश्ता · अंगणात आजीच्या गोष्टी · शेकोटी");
    days[2].push("सूर्योदय · चहा · विहिरीचा अनुभव · निरोप आणि थोडं कोकण सोबत");
    ints.forEach((i) => days[LINES[i][0] - 1].push(LINES[i][1]));
    days[who === "friends" || who === "couple" ? 1 : 0].push(WHO_LINE[who]);
    return { pkg, total: t, pp, fits, days, factor };
  }, [pkgs, who, people, ints, food, travel, nights, budget]);

  const toggle = (i: string) => setInts((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  const wa = waLink(
    `नमस्कार KokanGhar! मला कोकण प्लॅन करायचंय.\n` +
      `• With: ${who} (${people} people)\n• Experiences: ${ints.join(", ") || "-"}\n• Food: ${food}\n• Travel: ${TRAVEL.find((t) => t.id === travel)?.l}\n` +
      `• Date: ${date || "flexible"} · ${nights} nights\n• Budget: ${BUDGETS.find((b) => b.id === budget)?.l}\n• Estimate: ${inr(res.total)}`
  );

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section id="planner" className="relative paper py-24 md:py-32">
      <div className="mx-auto max-w-[1300px] px-5 lg:px-10">
        <div className="max-w-3xl">
          <Reveal><Eyebrow>Trip Planner · प्लॅनर</Eyebrow></Reveal>
          <LineReveal lines={["“तुमचं कोकण,", "आम्ही प्लॅन करतो.”"]} className="font-mr mt-5 text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1.28]" />
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <Q n={1} title="Who are you travelling with?">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {WHO.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWho(w.id)}
                    className={`rounded-md border p-4 text-center transition cursor-pointer ${who === w.id ? "border-laterite bg-laterite/10 shadow-inner" : "border-soil/20 bg-white/40 hover:border-soil/60"}`}
                  >
                    <span className="block text-3xl">{w.e}</span>
                    <span className="block mt-1 font-semibold text-sm">{w.l}</span>
                  </button>
                ))}
              </div>
            </Q>
            <Q n={2} title="How many people?">
              <div className="flex items-center gap-4">
                <button className="h-11 w-11 rounded-full border border-soil/30 text-xl cursor-pointer hover:bg-soil hover:text-cream" onClick={() => setPeople(Math.max(1, people - 1))}>−</button>
                <span className="font-serif text-4xl w-12 text-center">{people}</span>
                <button className="h-11 w-11 rounded-full border border-soil/30 text-xl cursor-pointer hover:bg-soil hover:text-cream" onClick={() => setPeople(Math.min(14, people + 1))}>+</button>
              </div>
            </Q>
            <Q n={3} title="Which experiences do you want?  (pick as many as you like)">
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => <Chip key={i} on={ints.includes(i)} onClick={() => toggle(i)}>{i}</Chip>)}
              </div>
            </Q>
            <Q n={4} title="Food preference">
              <div className="flex flex-wrap gap-2">{FOODS.map((f) => <Chip key={f} on={food === f} onClick={() => setFood(f)}>{f}</Chip>)}</div>
            </Q>
            <Q n={5} title="Travel mode">
              <div className="flex flex-wrap gap-2">{TRAVEL.map((t) => <Chip key={t.id} on={travel === t.id} onClick={() => setTravel(t.id)}>{t.l}</Chip>)}</div>
            </Q>
            <Q n={6} title="Dates & number of nights">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block text-sm">Arrival date
                  <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field mt-1.5" />
                </label>
                <label className="block text-sm">Nights
                  <select value={nights} onChange={(e) => setNights(+e.target.value)} className="field mt-1.5">
                    {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} nights {n === 2 ? "(the classic 3 days)" : ""}</option>)}
                  </select>
                </label>
              </div>
            </Q>
            <Q n={7} title="Budget range (per person)">
              <div className="flex flex-wrap gap-2">{BUDGETS.map((b) => <Chip key={b.id} on={budget === b.id} onClick={() => setBudget(b.id)}>{b.l}</Chip>)}</div>
            </Q>
          </div>

          {/* RESULT */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-soil-deep text-cream p-7 md:p-9 rounded-sm shadow-[0_30px_60px_-25px_rgba(36,20,12,.8)] relative overflow-hidden">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-laterite/30 blur-3xl" />
              <p className="relative text-xs tracking-[0.35em] text-gold font-semibold">YOUR KOKANGHAR EXPERIENCE</p>

              <div className="relative mt-5">
                <p className="text-sm text-sand/70">Recommended package</p>
                <p className="font-serif text-4xl">{res.pkg.name} <span className="font-mr text-2xl text-sand">· {res.pkg.tag}</span></p>
                <p className="font-mr text-sand/90 mt-1">{res.pkg.mr}</p>
              </div>

              <div className="relative mt-6 flex items-end justify-between gap-4 border-y border-cream/15 py-5">
                <div>
                  <p className="text-sm text-sand/70">Estimated price</p>
                  <p className="font-serif text-5xl leading-none">{inr(res.total)}</p>
                  <p className="text-xs text-sand/60 mt-2">{inr(res.pp)} per person · {people} guests · {nights} nights</p>
                </div>
                <span className={`text-xs rounded-full px-3 py-1 font-semibold ${res.fits ? "bg-forest text-cream" : "bg-gold/90 text-soil"}`}>
                  {res.fits ? "✓ In your budget" : "A little above budget"}
                </span>
              </div>

              <div className="relative mt-5">
                <p className="text-sm text-sand/70 mb-3">Suggested itinerary</p>
                <div className="space-y-4">
                  {res.days.map((d, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="font-serif italic text-gold text-xl w-14 shrink-0">Day {i + 1}</span>
                      <ul className="font-mr text-[0.98rem] leading-[1.7] text-cream/90 space-y-0.5">
                        {d.map((l, k) => <li key={k}>· {l}</li>)}
                      </ul>
                    </div>
                  ))}
                  {nights > 2 && (
                    <div className="flex gap-3">
                      <span className="font-serif italic text-gold text-xl w-14 shrink-0">+{nights - 2}</span>
                      <p className="font-mr text-[0.98rem] text-cream/90">आणखी {nights - 2} संथ दिवस — तुम्ही ठरवा काय करायचं. किंवा काहीच नाही.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="relative mt-7 flex flex-wrap gap-3">
                <Btn onClick={() => openBooking({ pkg: res.pkg.id, adults: people, food: food === "Vegetarian" ? "veg" : food === "Seafood" ? "seafood" : "nonveg" })}>Plan My Trip</Btn>
                <Btn variant="ghost" href={wa}>💬 Talk to KokanGhar</Btn>
              </div>
              <p className="relative mt-4 text-[0.72rem] text-sand/50">Estimate only — final price is confirmed at booking. No hidden charges.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
