"use client";

import { useCallback, useEffect, useState } from "react";
import { PACKAGES } from "@/data/data";
import { inr, MAX_GUESTS_PER_DAY, type Booking, type Host } from "@/types";
import { api, clearToken, getToken, setToken, SITE_URL } from "@/lib/api";
import { Btn, Logo } from "@/components/ui/ui";

const PASS = "kokan2026"; // demo credential shown on the login card (real check happens on the backend)

const TABS = ["Bookings", "Guests", "Availability", "Packages", "Hosts"] as const;
type Tab = (typeof TABS)[number];

export default function Admin() {
  const [auth, setAuth] = useState(false);
  const [ready, setReady] = useState(false);
  const [pw, setPw] = useState("");
  const [bad, setBad] = useState(false);
  const [tab, setTab] = useState<Tab>("Bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [hosts, setHosts] = useState<Host[]>([]);
  const [newDate, setNewDate] = useState("");
  const [nh, setNh] = useState({ name: "", place: "", rooms: 1, phone: "" });

  const signOut = useCallback(() => { clearToken(); setAuth(false); }, []);
  const put = (path: string, body: unknown) =>
    api(path, { method: "PUT", body: JSON.stringify(body) }).catch((e: Error & { status?: number }) => {
      if (e.status === 401) signOut(); else alert(e.message);
    });
  const saveBookings = (n: Booking[]) => put("/admin/bookings", n);
  const saveBlocked = (n: string[]) => put("/admin/blocked", n);
  const savePrices = (n: Record<string, number>) => put("/admin/prices", n);
  const saveHosts = (n: Host[]) => put("/admin/hosts", n);
  const dayBookedCount = (date: string) =>
    bookings.filter((b) => b.date === date && b.status !== "Cancelled").reduce((s, b) => s + b.adults + b.children, 0);

  const loadAll = useCallback(async () => {
    try {
      const [b, bl, pr, h] = await Promise.all([
        api<Booking[]>("/admin/bookings"), api<string[]>("/admin/blocked"),
        api<Record<string, number>>("/admin/prices"), api<Host[]>("/admin/hosts"),
      ]);
      setBookings(b); setBlocked(bl); setPrices(pr); setHosts(h); setAuth(true);
    } catch {
      clearToken(); setAuth(false);
    }
  }, []);

  useEffect(() => {
    if (getToken()) loadAll().finally(() => setReady(true)); else setReady(true);
  }, [loadAll]);

  if (!ready) return <div className="min-h-screen bg-soil-deep" />;

  if (!auth)
    return (
      <div className="min-h-screen grid place-items-center bg-soil-deep px-5">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const r = await api<{ token: string }>("/admin/login", { method: "POST", body: JSON.stringify({ password: pw }) });
              setToken(r.token);
              await loadAll();
            } catch { setBad(true); }
          }}
          className="w-full max-w-sm bg-cream rounded-md p-8"
        >
          <Logo />
          <p className="mt-6 font-semibold">Admin sign in</p>
          <input type="password" className="field mt-3" placeholder="Password" value={pw} onChange={(e) => { setPw(e.target.value); setBad(false); }} />
          {bad && <p className="text-laterite text-sm mt-2">Incorrect password.</p>}
          <Btn type="submit" className="w-full mt-5">Enter</Btn>
          <p className="text-xs text-soil/55 mt-4">Demo build — password: <code>{PASS}</code>. Use real server-side authentication in production.</p>
          <a href={SITE_URL} className="block text-sm underline mt-4">← Back to site</a>
        </form>
      </div>
    );

  const updateB = (id: string, patch: Partial<Booking>) => {
    const n = bookings.map((b) => (b.id === id ? { ...b, ...patch } : b));
    setBookings(n); saveBookings(n);
  };
  const live = bookings.filter((b) => b.status !== "Cancelled");
  const revenue = live.reduce((s, b) => s + b.paid, 0);
  const due = live.reduce((s, b) => s + (b.total - b.paid), 0);
  const guestsN = live.reduce((s, b) => s + b.adults + b.children, 0);

  const addBlock = () => {
    if (!newDate || blocked.includes(newDate)) return;
    const n = [...blocked, newDate].sort();
    setBlocked(n); saveBlocked(n); setNewDate("");
  };

  return (
    <div className="min-h-screen bg-paper text-soil">
      <header className="bg-soil text-cream px-5 lg:px-10 py-3.5 flex items-center justify-between">
        <Logo light />
        <div className="flex items-center gap-5 text-sm">
          <span className="text-sand hidden sm:block">Admin dashboard</span>
          <button className="underline cursor-pointer" onClick={() => { window.location.href = SITE_URL; }}>View site</button>
          <button className="underline cursor-pointer" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <main className="mx-auto max-w-[1300px] px-5 lg:px-10 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[["Bookings", String(live.length)], ["Guests", String(guestsN)], ["Collected", inr(revenue)], ["Balance due", inr(due)]].map(([l, v]) => (
            <div key={l} className="bg-white/70 border border-soil/10 rounded-md p-4">
              <p className="text-xs uppercase tracking-widest text-soil/55">{l}</p>
              <p className="font-serif text-3xl">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-soil/15 pb-3">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold cursor-pointer ${tab === t ? "bg-soil text-cream" : "hover:bg-soil/10"}`}>{t}</button>
          ))}
        </div>

        {tab === "Bookings" && (
          <div className="mt-6 overflow-x-auto">
            {bookings.length === 0 ? (
              <p className="text-soil/60 py-10">No bookings yet. Complete a booking on the site and it will appear here.</p>
            ) : (
              <table className="w-full text-sm min-w-[900px]">
                <thead className="text-left text-xs uppercase tracking-wider text-soil/55">
                  <tr><th className="py-2">ID</th><th>Guest</th><th>Date</th><th>Package</th><th>Guests</th><th>Total</th><th>Paid</th><th>Payment</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-t border-soil/10 align-top">
                      <td className="py-3 font-semibold">{b.id}</td>
                      <td>{b.name}<br /><span className="text-soil/55">{b.phone}</span></td>
                      <td>{b.date}</td><td>{b.pkgName}</td><td>{b.adults + b.children}</td>
                      <td>{inr(b.total)}</td><td>{inr(b.paid)}</td>
                      <td>
                        <select className="field !py-1 !px-2 !text-sm" value={b.paymentStatus} onChange={(e) => updateB(b.id, { paymentStatus: e.target.value as Booking["paymentStatus"], paid: e.target.value === "Paid in full" ? b.total : b.paid })}>
                          {["Pending", "Deposit paid", "Paid in full", "Refunded"].map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td>
                        <select className="field !py-1 !px-2 !text-sm" value={b.status} onChange={(e) => updateB(b.id, { status: e.target.value as Booking["status"] })}>
                          {["Confirmed", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "Guests" && (
          <div className="mt-6 grid md:grid-cols-2 gap-3">
            {bookings.length === 0 && <p className="text-soil/60 py-10">No guests yet.</p>}
            {bookings.map((b) => (
              <div key={b.id} className="bg-white/70 border border-soil/10 rounded-md p-4 text-sm">
                <p className="font-semibold text-base">{b.name} <span className="text-soil/50 font-normal">· {b.id}</span></p>
                <p>{b.phone} · {b.email}</p>
                <p className="text-soil/70 mt-1">Food: {b.food}{b.allergies ? ` (${b.allergies})` : ""} · Pickup: {b.pickupDetail}</p>
                <p className="text-soil/70">Host: {b.host} · Content: {b.content}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "Availability" && (
          <div className="mt-6 max-w-xl">
            <p className="text-sm text-soil/65 mb-3">Block dates (festivals, weather, host unavailable). Capacity is {MAX_GUESTS_PER_DAY} guests per start date.</p>
            <div className="flex gap-3">
              <input type="date" className="field max-w-[220px]" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
              <Btn onClick={addBlock}>Block date</Btn>
            </div>
            <ul className="mt-5 space-y-2">
              {blocked.length === 0 && <li className="text-soil/55 text-sm">No blocked dates.</li>}
              {blocked.map((d) => (
                <li key={d} className="flex items-center justify-between bg-white/70 border border-soil/10 rounded px-4 py-2 text-sm">
                  <span>{d} · {dayBookedCount(d)} booked</span>
                  <button className="text-laterite underline cursor-pointer" onClick={() => { const n = blocked.filter((x) => x !== d); setBlocked(n); saveBlocked(n); }}>Unblock</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === "Packages" && (
          <div className="mt-6 max-w-xl space-y-3">
            {PACKAGES.map((p) => (
              <div key={p.id} className="flex items-center gap-4 bg-white/70 border border-soil/10 rounded-md p-4">
                <div className="flex-1"><p className="font-semibold">{p.name}</p><p className="font-mr text-sm text-soil/60">{p.mr}</p></div>
                <span className="text-sm text-soil/55">₹ / person</span>
                <input type="number" className="field !w-28" value={prices[p.id] ?? p.price} onChange={(e) => setPrices({ ...prices, [p.id]: +e.target.value })} />
              </div>
            ))}
            <Btn onClick={() => { savePrices(prices); }}>Save prices</Btn>
          </div>
        )}

        {tab === "Hosts" && (
          <div className="mt-6 grid lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              {hosts.map((h) => (
                <div key={h.id} className="flex items-center gap-4 bg-white/70 border border-soil/10 rounded-md p-4">
                  <div className="flex-1"><p className="font-semibold font-mr">{h.name}</p><p className="text-sm text-soil/60">{h.place} · {h.rooms} rooms · {h.phone}</p></div>
                  <button className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${h.active ? "bg-forest text-cream" : "bg-soil/15"}`} onClick={() => { const n = hosts.map((x) => (x.id === h.id ? { ...x, active: !x.active } : x)); setHosts(n); saveHosts(n); }}>
                    {h.active ? "Active" : "Paused"}
                  </button>
                </div>
              ))}
            </div>
            <div className="bg-white/70 border border-soil/10 rounded-md p-5 space-y-3 h-fit">
              <p className="font-semibold">Add partner / host</p>
              <input className="field" placeholder="Family / host name" value={nh.name} onChange={(e) => setNh({ ...nh, name: e.target.value })} />
              <input className="field" placeholder="Village" value={nh.place} onChange={(e) => setNh({ ...nh, place: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input className="field" type="number" min={1} placeholder="Rooms" value={nh.rooms} onChange={(e) => setNh({ ...nh, rooms: +e.target.value })} />
                <input className="field" placeholder="Phone" value={nh.phone} onChange={(e) => setNh({ ...nh, phone: e.target.value })} />
              </div>
              <Btn onClick={() => { if (!nh.name) return; const n = [...hosts, { ...nh, id: "h" + Date.now(), active: true }]; setHosts(n); saveHosts(n); setNh({ name: "", place: "", rooms: 1, phone: "" }); }}>Add host</Btn>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
