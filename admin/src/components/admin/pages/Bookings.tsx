"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/store";
import { PACKAGES } from "@/data/data";
import { downloadCSV, fmtDate, todayISO } from "@/lib/utils";
import { quote } from "@/lib/pricing";
import { balanceOf, guestsOf, inr, type Booking, type BookingStatus, type PaymentStatus } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle, statusTone, Table, Tabs } from "@/components/admin/kit";

const PAY: PaymentStatus[] = ["Pending", "Deposit paid", "Paid in full", "Refunded"];
const STAT: BookingStatus[] = ["Confirmed", "Completed", "Cancelled"];
type Filter = "all" | "upcoming" | "past" | "Cancelled";

const blank = () => ({ name: "", phone: "", email: "", date: "", pkg: "family", adults: 2, seniors: 0, children: 0, notes: "" });

export default function Bookings() {
  const { data, save, toast } = useAdmin();
  const { bookings, settings, pricing } = data;
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<Booking | null>(null);
  const [adding, setAdding] = useState(false);
  const [nb, setNb] = useState(blank());
  const today = todayISO();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return bookings.filter((b) => {
      if (filter === "upcoming" && !(b.date >= today && b.status !== "Cancelled")) return false;
      if (filter === "past" && !(b.date < today && b.status !== "Cancelled")) return false;
      if (filter === "Cancelled" && b.status !== "Cancelled") return false;
      return !s || [b.id, b.name, b.phone, b.email].some((v) => v?.toLowerCase().includes(s));
    });
  }, [bookings, q, filter, today]);

  const update = (id: string, patch: Partial<Booking>, what: string) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, ...patch } : b));
    save("bookings", next, { action: "Booking updated", detail: `${id}: ${what}` }).then((ok) => ok && toast("Saved"));
    setSel((cur) => (cur && cur.id === id ? { ...cur, ...patch } : cur));
  };

  const dayCount = (date: string) => bookings.filter((b) => b.date === date && b.status !== "Cancelled").reduce((s, b) => s + guestsOf(b), 0);

  const addManual = async () => {
    const pkg = PACKAGES.find((p) => p.id === nb.pkg)!;
    const guests = nb.adults + nb.seniors + nb.children;
    if (!nb.name.trim() || nb.phone.trim().length < 7 || !nb.date) return toast("Name, phone and date are required", "err");
    if (guests < 1) return toast("Add at least one guest", "err");
    if (data.blocked.includes(nb.date)) return toast("That date is blocked", "err");
    const left = settings.maxGuestsPerDay - dayCount(nb.date);
    if (guests > left) return toast(`Only ${left} spots left on that date`, "err");
    const total = quote(pkg.id, { adults: nb.adults, seniors: nb.seniors, children: nb.children }, pricing).total;
    const b: Booking = {
      id: "KG-" + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString(),
      pkg: pkg.id, pkgName: pkg.name, date: nb.date, adults: nb.adults, seniors: nb.seniors, children: nb.children,
      name: nb.name.trim(), phone: nb.phone.trim(), email: nb.email.trim(), food: "-", allergies: "", pickup: "self",
      pickupDetail: "Added by admin", content: "none", extras: [], total, paid: 0, payMethod: "Offline",
      paymentStatus: "Pending", status: "Confirmed", notes: nb.notes,
    };
    if (await save("bookings", [b, ...bookings], { action: "Booking added", detail: `${b.id} · ${b.name} · ${b.date}` })) {
      toast("Booking added");
      setAdding(false);
      setNb(blank());
    }
  };

  const exportCSV = () =>
    downloadCSV(`bookings-${today}.csv`, [
      ["ID", "Name", "Phone", "Email", "Start date", "Package", "Adults", "Seniors", "Children", "Total", "Paid", "Payment", "Status", "Notes"],
      ...rows.map((b) => [b.id, b.name, b.phone, b.email, b.date, b.pkgName, b.adults, b.seniors ?? 0, b.children, b.total, b.paid, b.paymentStatus, b.status, b.notes ?? ""]),
    ]);

  return (
    <>
      <PageTitle title="Bookings" sub="Every booking from the website, plus phone and walk-in bookings you add yourself."
        actions={<><Button variant="secondary" onClick={exportCSV} disabled={!rows.length}>Export CSV</Button><Button onClick={() => setAdding(true)}>Add booking</Button></>} />

      <Card pad={false}>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-line">
          <Tabs<Filter> value={filter} onChange={setFilter} items={[
            { id: "all", label: "All", count: bookings.length },
            { id: "upcoming", label: "Upcoming" }, { id: "past", label: "Past" }, { id: "Cancelled", label: "Cancelled" },
          ]} />
          <input className="field !w-full sm:!w-72" placeholder="Search name, phone, ID…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search bookings" />
        </div>
        {rows.length === 0 ? (
          <Empty title={bookings.length ? "No bookings match" : "No bookings yet"} text={bookings.length ? "Try a different filter or search." : "Bookings from the website will appear here. You can also add one by phone."} />
        ) : (
          <Table head={["ID", "Guest", "Start date", "Package", "Guests", "Total", "Payment", "Status"]} min={900}>
            {rows.map((b) => (
              <tr key={b.id} onClick={() => setSel(b)} className="cursor-pointer hover:bg-stone-50">
                <td className="font-semibold whitespace-nowrap">{b.id}</td>
                <td>{b.name}<div className="text-xs text-muted">{b.phone}</div></td>
                <td className="whitespace-nowrap">{fmtDate(b.date)}</td>
                <td>{b.pkgName}</td><td>{guestsOf(b)}</td>
                <td>{inr(b.total)}{balanceOf(b) > 0 && <div className="text-xs text-laterite">{inr(balanceOf(b))} due</div>}</td>
                <td><Badge tone={statusTone(b.paymentStatus)}>{b.paymentStatus}</Badge></td>
                <td><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel ? `Booking ${sel.id}` : ""} wide>
        {sel && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <p><span className="text-muted">Guest:</span> <b>{sel.name}</b></p>
              <p><span className="text-muted">Phone:</span> <a className="underline" href={`tel:${sel.phone}`}>{sel.phone}</a></p>
              <p><span className="text-muted">Email:</span> {sel.email || "-"}</p>
              <p><span className="text-muted">Start date:</span> {fmtDate(sel.date)}</p>
              <p><span className="text-muted">Package:</span> {sel.pkgName}</p>
              <p><span className="text-muted">Guests:</span> {sel.adults} adults{sel.seniors ? `, ${sel.seniors} seniors` : ""}, {sel.children} children</p>
              <p><span className="text-muted">Food:</span> {sel.food}{sel.allergies ? ` (${sel.allergies})` : ""}</p>
              <p><span className="text-muted">Pickup:</span> {sel.pickupDetail || sel.pickup}</p>
              <p><span className="text-muted">Host:</span> {sel.host ?? "-"}</p>
              <p><span className="text-muted">Booked on:</span> {sel.createdAt ? fmtDate(sel.createdAt) : "-"}</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Booking status">
                <select className="field" value={sel.status} onChange={(e) => update(sel.id, { status: e.target.value as BookingStatus }, `status → ${e.target.value}`)}>
                  {STAT.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Payment status">
                <select className="field" value={sel.paymentStatus} onChange={(e) => {
                  const v = e.target.value as PaymentStatus;
                  update(sel.id, { paymentStatus: v, ...(v === "Paid in full" ? { paid: sel.total } : v === "Pending" ? { paid: 0 } : {}) }, `payment → ${v}`);
                }}>
                  {PAY.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Amount paid (₹)" hint={`Total ${inr(sel.total)}`}>
                <input type="number" min={0} max={sel.total} className="field" defaultValue={sel.paid}
                  onBlur={(e) => { const v = Math.min(sel.total, Math.max(0, +e.target.value || 0)); if (v !== sel.paid) update(sel.id, { paid: v, paymentStatus: v >= sel.total ? "Paid in full" : v > 0 ? "Deposit paid" : "Pending" }, `paid → ${inr(v)}`); }} />
              </Field>
            </div>
            <Field label="Internal notes" hint="Only you can see this. Saved when you click outside.">
              <textarea className="field" defaultValue={sel.notes ?? ""} onBlur={(e) => e.target.value !== (sel.notes ?? "") && update(sel.id, { notes: e.target.value }, "notes edited")} />
            </Field>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button variant="secondary" small onClick={() => window.open(`https://wa.me/${sel.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}`, "_blank")}>WhatsApp guest</Button>
              {sel.status !== "Cancelled" && <Button variant="danger" small onClick={() => confirm(`Cancel booking ${sel.id}? The date will be freed.`) && update(sel.id, { status: "Cancelled" }, "cancelled")}>Cancel booking</Button>}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add a booking">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Guest name"><input className="field" value={nb.name} onChange={(e) => setNb({ ...nb, name: e.target.value })} /></Field>
          <Field label="Phone"><input className="field" inputMode="tel" value={nb.phone} onChange={(e) => setNb({ ...nb, phone: e.target.value })} /></Field>
          <Field label="Email (optional)" className="sm:col-span-2"><input className="field" type="email" value={nb.email} onChange={(e) => setNb({ ...nb, email: e.target.value })} /></Field>
          <Field label="Start date"><input className="field" type="date" min={today} value={nb.date} onChange={(e) => setNb({ ...nb, date: e.target.value })}
            /></Field>
          <Field label="Package">
            <select className="field" value={nb.pkg} onChange={(e) => setNb({ ...nb, pkg: e.target.value })}>
              {PACKAGES.map((p) => <option key={p.id} value={p.id}>{p.name} · from {inr(pricing.packages[p.id]?.adult ?? p.price)}</option>)}
            </select>
          </Field>
          <Field label="Adults (14 to 60)"><input className="field" type="number" min={1} value={nb.adults} onChange={(e) => setNb({ ...nb, adults: Math.max(0, +e.target.value) })} /></Field>
          <Field label="Seniors (above 60)"><input className="field" type="number" min={0} value={nb.seniors} onChange={(e) => setNb({ ...nb, seniors: Math.max(0, +e.target.value) })} /></Field>
          <Field label="Children (below 14)"><input className="field" type="number" min={0} value={nb.children} onChange={(e) => setNb({ ...nb, children: Math.max(0, +e.target.value) })} /></Field>
          <Field label="Notes" className="sm:col-span-2"><textarea className="field" value={nb.notes} onChange={(e) => setNb({ ...nb, notes: e.target.value })} /></Field>
        </div>
        <p className="text-sm mt-3">Price: <b>{inr(quote(nb.pkg, { adults: nb.adults, seniors: nb.seniors, children: nb.children }, pricing).total)}</b>{quote(nb.pkg, { adults: nb.adults, seniors: nb.seniors, children: nb.children }, pricing).group ? " (group package applied)" : ""}</p>
        {nb.date && <p className="text-sm text-muted mt-1">{settings.maxGuestsPerDay - dayCount(nb.date)} spots left on {fmtDate(nb.date)}.</p>}
        <div className="flex justify-end gap-2 mt-5"><Button variant="secondary" onClick={() => setAdding(false)}>Cancel</Button><Button onClick={addManual}>Add booking</Button></div>
      </Modal>
    </>
  );
}
