"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CONTENT_ADDONS, DAYS, EMERGENCY, EXTRA_ADDONS, IMG, PICKUPS, waLink } from "@/data/data";
import {
  addBooking, dayBookedCount, getBlocked, getHosts, inr, maxGuests, useStore, usePackages, usePricing, type Booking as BookingT,
} from "@/context/store";
import { AGE, nextGroup, quote } from "@/lib/pricing";
import { Btn, Logo } from "@/components/ui/ui";

type Draft = {
  pkg: string; date: string; adults: number; seniors: number; children: number;
  name: string; phone: string; email: string; notes: string;
  food: string; allergies: string;
  pickup: string; station: string; arrival: string; address: string;
  content: string; extras: string[];
  payOpt: "deposit" | "full"; method: string;
};

const STEPS = ["Package", "Date", "Guests", "Details", "Food", "Pickup", "Add-ons", "Summary", "Payment", "Confirmed"];
const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const fmt = (s: string, add = 0) => {
  const d = new Date(s + "T00:00:00");
  d.setDate(d.getDate() + add);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
};

function Opt({ on, onClick, title, sub, right }: { on: boolean; onClick: () => void; title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-md border p-4 flex items-center gap-4 transition cursor-pointer ${on ? "border-laterite bg-laterite/10" : "border-soil/20 bg-white/50 hover:border-soil/60"}`}
    >
      <span className={`h-5 w-5 rounded-full border-2 shrink-0 grid place-items-center ${on ? "border-laterite" : "border-soil/40"}`}>
        {on && <span className="h-2.5 w-2.5 rounded-full bg-laterite" />}
      </span>
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        {sub && <span className="block text-sm text-soil/65 mt-0.5">{sub}</span>}
      </span>
      {right && <span className="font-semibold text-sm whitespace-nowrap">{right}</span>}
    </button>
  );
}
const Stepper = ({ v, set, min, max }: { v: number; set: (n: number) => void; min: number; max: number }) => (
  <div className="flex items-center gap-4">
    <button type="button" className="h-11 w-11 rounded-full border border-soil/30 text-xl cursor-pointer hover:bg-soil hover:text-cream" onClick={() => set(Math.max(min, v - 1))}>−</button>
    <span className="font-serif text-4xl w-10 text-center">{v}</span>
    <button type="button" className="h-11 w-11 rounded-full border border-soil/30 text-xl cursor-pointer hover:bg-soil hover:text-cream" onClick={() => set(Math.min(max, v + 1))}>+</button>
  </div>
);

function Wizard() {
  const { closeBooking, bookingInit } = useStore();
  const pkgs = usePackages();
  const pricing = usePricing();
  const [step, setStep] = useState(1);
  const [err, setErr] = useState("");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<BookingT | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [d, setD] = useState<Draft>({
    pkg: bookingInit?.pkg ?? "family", date: "", adults: bookingInit?.adults ?? 2, seniors: bookingInit?.seniors ?? 0, children: bookingInit?.children ?? 0,
    name: "", phone: "", email: "", notes: "",
    food: bookingInit?.food ?? "veg", allergies: "",
    pickup: "self", station: "Kudal", arrival: "", address: "",
    content: bookingInit?.content ?? "none", extras: [],
    payOpt: "deposit", method: "upi",
  });
  const up = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));

  const pkg = pkgs.find((p) => p.id === d.pkg) ?? pkgs[0];
  const guests = d.adults + d.seniors + d.children;
  const q = useMemo(() => quote(d.pkg, { adults: d.adults, seniors: d.seniors, children: d.children }, pricing), [d.pkg, d.adults, d.seniors, d.children, pricing]);
  const calc = useMemo(() => {
    const lines: [string, number][] = [];
    if (q.group) {
      lines.push([`${q.group.name} group package (${pkg.name})`, q.group.price]);
      if (!q.group.childrenFree && d.children) lines.push([`${d.children} child${d.children > 1 ? "ren" : ""}`, q.total - q.group.price]);
    } else {
      q.lines.forEach((l) => lines.push([`${pkg.name}: ${l.n} ${l.n > 1 || l.key === "adult" ? l.label.toLowerCase() : l.label.toLowerCase().replace(/s$/, "")} at ${inr(l.rate)}`, l.amount]));
    }
    const pk = PICKUPS.find((p) => p.id === d.pickup)!;
    const veh = Math.ceil(guests / 4);
    if (pk.price) lines.push([`${pk.name} × ${veh} vehicle${veh > 1 ? "s" : ""}`, pk.price * veh]);
    const c = CONTENT_ADDONS.find((c) => c.id === d.content)!;
    if (c.price) lines.push([c.name, c.price]);
    d.extras.forEach((id) => {
      const e = EXTRA_ADDONS.find((x) => x.id === id)!;
      lines.push([e.name + (e.pp ? ` × ${guests}` : ""), e.pp ? e.price * guests : e.price]);
    });
    const total = lines.reduce((s, l) => s + l[1], 0);
    const deposit = Math.round((total * 0.3) / 10) * 10;
    return { lines, total, deposit };
  }, [d, pkg, guests, q]);
  const payNow = d.payOpt === "full" ? calc.total : calc.deposit;

  const blocked = d.date ? getBlocked().includes(d.date) : false;
  const left = d.date ? maxGuests() - dayBookedCount(d.date) : maxGuests();

  const suggestions = useMemo(() => {
    const out: { date: string; left: number }[] = [];
    const t = new Date();
    t.setDate(t.getDate() + 4);
    const bl = getBlocked();
    for (let i = 0; i < 70 && out.length < 8; i++) {
      const x = new Date(t);
      x.setDate(t.getDate() + i);
      if (x.getDay() === 5 || x.getDay() === 6) {
        const s = iso(x);
        if (!bl.includes(s)) out.push({ date: s, left: maxGuests() - dayBookedCount(s) });
      }
    }
    return out;
  }, []);

  const tomorrow = iso(new Date(Date.now() + 86400000));

  const validate = (): string => {
    if (step === 2) {
      if (!d.date) return "कृपया तारीख निवडा. (Please choose a start date.)";
      if (d.date < tomorrow) return "Please choose a future date.";
      if (blocked) return "This date is fully booked. Please pick another.";
    }
    if (step === 3 && guests > left) return `Only ${left} spots left on this date. Please reduce guests or change the date.`;
    if (step === 4) {
      if (d.name.trim().length < 2) return "Please enter the lead guest's name.";
      if (!/^[6-9]\d{9}$/.test(d.phone.replace(/\D/g, "").slice(-10))) return "Please enter a valid 10-digit mobile number.";
      if (!/^\S+@\S+\.\S+$/.test(d.email)) return "Please enter a valid email for your confirmation.";
    }
    if (step === 6) {
      if (d.pickup === "station" && !d.arrival) return "Please add your approximate arrival time at the station.";
      if (d.pickup === "mumbai" && d.address.trim().length < 5) return "Please add your Mumbai pickup address.";
    }
    return "";
  };

  const next = () => {
    const e = validate();
    setErr(e);
    if (e) return;
    setStep((s) => s + 1);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    setErr("");
    setStep((s) => Math.max(1, s - 1));
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pay = () => {
    setPaying(true);
    setTimeout(async () => {
      const host = getHosts().find((h) => h.active);
      const now = new Date();
      const id = `KG-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      const b: BookingT = {
        id, createdAt: now.toISOString(), pkg: pkg.id, pkgName: pkg.name, date: d.date,
        adults: d.adults, seniors: d.seniors, children: d.children, name: d.name, phone: d.phone, email: d.email,
        food: d.food, allergies: d.allergies, pickup: d.pickup,
        pickupDetail: d.pickup === "station" ? `${d.station} station · ${d.arrival}` : d.pickup === "mumbai" ? d.address : "Own vehicle",
        content: d.content, extras: d.extras, total: calc.total, paid: payNow, payMethod: d.method,
        paymentStatus: d.payOpt === "full" ? "Paid in full" : "Deposit paid", status: "Confirmed",
        host: host ? `${host.name} · ${host.place}` : "KokanGhar host family",
      };
      try {
        await addBooking(b);
      } catch (e) {
        setErr(e instanceof Error ? e.message : "Booking failed. Please try again.");
        setPaying(false);
        return;
      }
      setDone(b);
      setPaying(false);
      setStep(10);
      scroller.current?.scrollTo({ top: 0 });
    }, 1900);
  };

  const showAside = step > 1 && step < 10;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[90] bg-cream flex flex-col"
    >
      {/* top */}
      <div className="flex items-center justify-between px-5 lg:px-10 py-3.5 bg-soil text-cream">
        <Logo light />
        <p className="hidden sm:block text-sm text-sand">Step {step} of 10 · <span className="text-cream font-semibold">{STEPS[step - 1]}</span></p>
        <button onClick={closeBooking} className="text-sm underline underline-offset-4 cursor-pointer hover:text-gold" aria-label="Close booking">✕ Close</button>
      </div>
      <div className="h-1 bg-soil/15"><motion.div className="h-full bg-laterite" animate={{ width: `${step * 10}%` }} transition={{ duration: 0.6 }} /></div>

      <div ref={scroller} className="flex-1 overflow-y-auto paper">
        <div className={`mx-auto max-w-[1150px] px-5 lg:px-10 py-10 md:py-14 grid gap-12 ${showAside ? "lg:grid-cols-[1fr_340px]" : ""}`}>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className={step === 10 ? "max-w-3xl mx-auto w-full" : "w-full max-w-2xl"}>
              {step === 1 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">तुमचा कोकण निवडा</h2>
                  <p className="text-soil/65 mb-6">Select a package</p>
                  <div className="space-y-3">
                    {pkgs.map((p) => (
                      <Opt key={p.id} on={d.pkg === p.id} onClick={() => up("pkg", p.id)} title={<span>{p.name} <span className="font-mr font-normal text-soil/70">· {p.tag}</span></span>} sub={<span className="font-mr">{p.mr}</span>} right={`${inr(p.price)} / person`} />
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">कधी येताय?</h2>
                  <p className="text-soil/65 mb-6">Your 3-day experience begins on…</p>
                  <input type="date" min={tomorrow} value={d.date} onChange={(e) => up("date", e.target.value)} className="field max-w-xs" />
                  {d.date && !blocked && (
                    <p className="mt-3 text-sm text-forest font-medium">✓ {fmt(d.date)} → {fmt(d.date, 2)} · {left} spots available</p>
                  )}
                  {d.date && blocked && <p className="mt-3 text-sm text-laterite font-medium">This date is fully booked.</p>}
                  <p className="mt-8 mb-3 text-sm font-semibold">Popular start days</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button key={s.date} onClick={() => up("date", s.date)} className={`rounded-full border px-4 py-2 text-sm cursor-pointer transition ${d.date === s.date ? "bg-soil text-cream border-soil" : "border-soil/25 bg-white/50 hover:border-soil"}`}>
                        {fmt(s.date).replace(/, \d{4}$/, "")} <span className="opacity-60">· {s.left} left</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">किती जण?</h2>
                  <p className="text-soil/65 mb-8">Everyone is priced by age, so please add each guest to the right group.</p>
                  <div className="space-y-5">
                    {(["adult", "senior", "child"] as const).map((k) => {
                      const field = k === "adult" ? "adults" : k === "senior" ? "seniors" : "children";
                      const rate = pricing.packages[d.pkg]?.[k] ?? 0;
                      return (
                        <div key={k} className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-soil/15 bg-white/60 p-4">
                          <div>
                            <p className="font-semibold">{AGE[k].label} <span className="font-normal text-soil/60">({AGE[k].range})</span></p>
                            <p className="text-sm text-soil/65">{inr(rate)} per person</p>
                          </div>
                          <Stepper v={d[field]} set={(n) => up(field, n)} min={k === "adult" ? 1 : 0} max={k === "adult" ? 14 : 10} />
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 rounded-md bg-soil-deep text-cream p-5 text-sm">
                    <p className="flex justify-between text-base"><span>{guests} guest{guests > 1 ? "s" : ""}</span><b>{inr(q.total)}</b></p>
                    {q.group ? (
                      <p className="mt-2 text-sand">{q.group.name} group package applied. {q.group.childrenFree ? "Children below 14 are free. " : ""}You save {inr(q.saved)}.</p>
                    ) : (
                      (() => {
                        const g = nextGroup(d.pkg, d.adults + d.seniors, pricing);
                        return g ? <p className="mt-2 text-sand">Tip: the {g.name} group package is {inr(g.price)} for up to {g.size} guests{g.childrenFree ? ", with children below 14 free" : ""}.</p> : null;
                      })()
                    )}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">तुमची ओळख</h2>
                  <p className="text-soil/65 mb-6">Lead guest details</p>
                  <div className="space-y-4">
                    <label className="block text-sm font-medium">Full name<input className="field mt-1.5" value={d.name} onChange={(e) => up("name", e.target.value)} autoComplete="name" /></label>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <label className="block text-sm font-medium">Mobile (WhatsApp)<input className="field mt-1.5" inputMode="tel" value={d.phone} onChange={(e) => up("phone", e.target.value)} placeholder="98XXXXXXXX" autoComplete="tel" /></label>
                      <label className="block text-sm font-medium">Email<input className="field mt-1.5" type="email" value={d.email} onChange={(e) => up("email", e.target.value)} autoComplete="email" /></label>
                    </div>
                    <label className="block text-sm font-medium">Anything we should know? <span className="font-normal text-soil/60">(elders, kids, health, celebrations)</span>
                      <textarea className="field mt-1.5" rows={3} value={d.notes} onChange={(e) => up("notes", e.target.value)} />
                    </label>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">काय खाणार?</h2>
                  <p className="text-soil/65 mb-6">Food preferences</p>
                  <div className="space-y-3">
                    <Opt on={d.food === "veg"} onClick={() => up("food", "veg")} title="Vegetarian" sub="Bhakri, usal, amti, ghavan, solkadhi, modak" />
                    <Opt on={d.food === "nonveg"} onClick={() => up("food", "nonveg")} title="Non-vegetarian" sub="Chulha chicken, vade-sagoti, eggs + veg dishes" />
                    <Opt on={d.food === "seafood"} onClick={() => up("food", "seafood")} title="Seafood" sub="Fresh catch: surmai, pomfret, prawns, kolambi" />
                  </div>
                  <label className="block text-sm font-medium mt-6">Allergies or things to avoid<input className="field mt-1.5" value={d.allergies} onChange={(e) => up("allergies", e.target.value)} placeholder="e.g. no peanuts, Jain food" /></label>
                </div>
              )}

              {step === 6 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">येणं आणि जाणं</h2>
                  <p className="text-soil/65 mb-6">Pickup / drop</p>
                  <div className="space-y-3">
                    {PICKUPS.map((p) => (
                      <Opt key={p.id} on={d.pickup === p.id} onClick={() => up("pickup", p.id)} title={p.name} sub={p.note} right={p.price ? `${inr(p.price)} / vehicle` : "Free"} />
                    ))}
                  </div>
                  {d.pickup === "station" && (
                    <div className="grid sm:grid-cols-2 gap-4 mt-5">
                      <label className="block text-sm font-medium">Station
                        <select className="field mt-1.5" value={d.station} onChange={(e) => up("station", e.target.value)}>
                          <option>Kudal</option><option>Sindhudurg</option><option>Sawantwadi Road</option>
                        </select>
                      </label>
                      <label className="block text-sm font-medium">Arrival time<input type="time" className="field mt-1.5" value={d.arrival} onChange={(e) => up("arrival", e.target.value)} /></label>
                    </div>
                  )}
                  {d.pickup === "mumbai" && (
                    <label className="block text-sm font-medium mt-5">Mumbai pickup address<textarea rows={2} className="field mt-1.5" value={d.address} onChange={(e) => up("address", e.target.value)} /></label>
                  )}
                </div>
              )}

              {step === 7 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">थोडं आणखी?</h2>
                  <p className="text-soil/65 mb-6">Add-ons (all optional)</p>
                  <p className="text-sm font-semibold mb-2">Your Kokan content</p>
                  <div className="space-y-3">
                    {CONTENT_ADDONS.map((c) => <Opt key={c.id} on={d.content === c.id} onClick={() => up("content", c.id)} title={c.name} sub={<span className="font-mr">{c.mr}</span>} right={c.price ? inr(c.price) : "-"} />)}
                  </div>
                  <p className="text-sm font-semibold mt-7 mb-2">Extras</p>
                  <div className="space-y-3">
                    {EXTRA_ADDONS.map((e) => {
                      const on = d.extras.includes(e.id);
                      return <Opt key={e.id} on={on} onClick={() => up("extras", on ? d.extras.filter((x) => x !== e.id) : [...d.extras, e.id])} title={e.name} right={`${inr(e.price)}${e.pp ? " / person" : ""}`} />;
                    })}
                  </div>
                </div>
              )}

              {step === 8 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">तुमचा हिशोब</h2>
                  <p className="text-soil/65 mb-6">Price summary</p>
                  <div className="bg-white/60 border border-soil/15 rounded-md p-6">
                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm mb-5">
                      <dt className="text-soil/55">Dates</dt><dd>{fmt(d.date)} → {fmt(d.date, 2)}</dd>
                      <dt className="text-soil/55">Guests</dt><dd>{d.adults} adults{d.seniors ? `, ${d.seniors} seniors` : ""}{d.children ? `, ${d.children} children` : ""}</dd>
                      <dt className="text-soil/55">Lead guest</dt><dd>{d.name} · {d.phone}</dd>
                      <dt className="text-soil/55">Food</dt><dd className="capitalize">{d.food === "nonveg" ? "Non-vegetarian" : d.food}{d.allergies ? ` · ${d.allergies}` : ""}</dd>
                      <dt className="text-soil/55">Pickup</dt><dd>{PICKUPS.find((p) => p.id === d.pickup)?.name}</dd>
                    </dl>
                    {calc.lines.map(([l, v], i) => (
                      <div key={i} className="flex justify-between py-2 border-t border-soil/10 text-[0.95rem]"><span>{l}</span><span>{inr(v)}</span></div>
                    ))}
                    <div className="flex justify-between pt-4 mt-1 border-t-2 border-soil/30 font-serif text-3xl"><span>Total</span><span>{inr(calc.total)}</span></div>
                    <p className="text-xs text-soil/55 mt-1">All taxes included. Free cancellation up to 7 days before arrival.</p>
                  </div>
                </div>
              )}

              {step === 9 && (
                <div>
                  <h2 className="font-mr text-[clamp(1.9rem,4vw,2.8rem)]">बुकिंग पक्कं करा</h2>
                  <p className="text-soil/65 mb-6">Payment / deposit</p>
                  <div className="space-y-3">
                    <Opt on={d.payOpt === "deposit"} onClick={() => up("payOpt", "deposit")} title="Pay 30% deposit now" sub="Rest at the house on arrival" right={inr(calc.deposit)} />
                    <Opt on={d.payOpt === "full"} onClick={() => up("payOpt", "full")} title="Pay in full" sub="Nothing left to think about" right={inr(calc.total)} />
                  </div>
                  <p className="text-sm font-semibold mt-7 mb-2">Method</p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[["upi", "UPI"], ["card", "Card"], ["netbanking", "Net banking"]].map(([id, l]) => (
                      <button key={id} onClick={() => up("method", id)} className={`rounded-md border py-3 font-semibold text-sm cursor-pointer transition ${d.method === id ? "border-laterite bg-laterite/10" : "border-soil/20 bg-white/50"}`}>{l}</button>
                    ))}
                  </div>
                  <p className="mt-5 text-xs text-soil/60 bg-gold/15 border border-gold/40 rounded p-3">Demo checkout: this build simulates payment, so no money is charged. Connect Razorpay / Stripe in the booking API to go live.</p>
                </div>
              )}

              {step === 10 && done && <Confirmation b={done} />}

              {err && <p className="mt-6 rounded bg-laterite/10 border border-laterite/40 text-laterite-dark px-4 py-3 text-sm font-medium">{err}</p>}

              {step < 10 && (
                <div className="mt-10 flex items-center gap-3">
                  {step > 1 && <Btn variant="outline" onClick={back} disabled={paying}>Back</Btn>}
                  {step < 9 && <Btn onClick={next}>Continue</Btn>}
                  {step === 9 && <Btn onClick={pay} disabled={paying}>{paying ? "Processing…" : `Pay ${inr(payNow)} securely`}</Btn>}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {showAside && (
            <aside className="hidden lg:block">
              <div className="sticky top-4 rounded-md overflow-hidden bg-soil-deep text-cream">
                <img src={pkg.img} alt="" className="h-40 w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs tracking-[0.3em] text-gold">{pkg.name}</p>
                  <p className="font-mr text-lg mt-1">{pkg.mr}</p>
                  <div className="mt-4 space-y-1 text-sm text-sand">
                    <p>{d.date ? fmt(d.date).replace(/, \d{4}$/, "") : "Date: not chosen"}</p>
                    <p>{guests} guest{guests > 1 ? "s" : ""}</p>
                  </div>
                  <p className="mt-5 text-xs text-sand/60">Total so far</p>
                  <p className="font-serif text-4xl">{inr(calc.total)}</p>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Confirmation({ b }: { b: BookingT }) {
  const pk = PICKUPS.find((p) => p.id === b.pickup);
  return (
    <div className="text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.2 }} className="text-6xl">🌴</motion.div>
      <h2 className="font-mr text-[clamp(2rem,5vw,3.4rem)] mt-3">तुमचं कोकण तयार आहे. 🌴</h2>
      <p className="text-soil/70 mt-2">धन्यवाद {b.name.split(" ")[0]}! A confirmation has been sent to <b>{b.email}</b>.</p>

      <div className="mt-8 bg-soil-deep text-cream rounded-md p-6 text-left">
        <div className="flex flex-wrap justify-between gap-4 border-b border-cream/15 pb-5">
          <div><p className="text-xs tracking-[0.3em] text-gold">BOOKING ID</p><p className="font-serif text-3xl">{b.id}</p></div>
          <div className="text-right"><p className="text-xs tracking-[0.3em] text-gold">PAYMENT</p><p className="font-semibold">{b.paymentStatus} · {inr(b.paid)}</p><p className="text-xs text-sand/70">Balance {inr(b.total - b.paid)} at the house</p></div>
        </div>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-5 text-sm">
          <div><dt className="text-sand/60">Date</dt><dd className="font-semibold">{fmt(b.date)} → {fmt(b.date, 2)}</dd></div>
          <div><dt className="text-sand/60">Guests</dt><dd className="font-semibold">{b.adults} adults{b.seniors ? `, ${b.seniors} seniors` : ""}{b.children ? `, ${b.children} children` : ""} · {b.pkgName}</dd></div>
          <div><dt className="text-sand/60">Your stay</dt><dd className="font-semibold">{b.host}, a tiled-roof family home</dd></div>
          <div><dt className="text-sand/60">Pickup details</dt><dd className="font-semibold">{pk?.name} · {b.pickupDetail}</dd></div>
          <div><dt className="text-sand/60">Emergency contact</dt><dd className="font-semibold">{EMERGENCY}</dd></div>
          <div><dt className="text-sand/60">Food</dt><dd className="font-semibold capitalize">{b.food === "nonveg" ? "Non-vegetarian" : b.food}</dd></div>
        </dl>
      </div>

      <div className="mt-6 text-left grid sm:grid-cols-3 gap-3">
        {DAYS.map((x) => (
          <div key={x.n} className="rounded-md border border-soil/15 bg-white/60 p-4">
            <p className="font-serif italic text-laterite text-lg">Day {x.n}</p>
            <p className="font-mr text-lg leading-snug">{x.mr}</p>
            <p className="text-xs text-soil/60 mt-1">{x.items.slice(0, 3).map((i) => i.en ?? i.mr).join(" · ")}…</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Btn href={waLink(`नमस्कार KokanGhar! माझा Booking ID ${b.id} आहे.`)}>WhatsApp support</Btn>
        <Btn variant="outline" onClick={() => window.print()}>Print / save</Btn>
      </div>
      <img src={IMG.night} alt="" className="mt-10 rounded-md h-44 w-full object-cover" />
      <p className="font-mr text-xl mt-5 text-soil/80">कोकण आपलंच आहे.</p>
    </div>
  );
}

export default function Booking() {
  const { bookingOpen, closeBooking } = useStore();
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && bookingOpen && closeBooking();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [bookingOpen, closeBooking]);
  return <AnimatePresence>{bookingOpen && <Wizard key="wizard" />}</AnimatePresence>;
}
