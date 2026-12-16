"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/store";
import { downloadCSV, fmtDate, todayISO } from "@/lib/utils";
import { inr } from "@/types";
import { Badge, Button, Card, Empty, PageTitle, Table } from "@/components/admin/kit";

export default function Guests() {
  const { data } = useAdmin();
  const [q, setQ] = useState("");

  const guests = useMemo(() => {
    const m = new Map<string, { name: string; phone: string; email: string; trips: number; spent: number; last: string; food: string; allergies: string }>();
    for (const b of data.bookings.filter((x) => x.status !== "Cancelled")) {
      const key = b.phone.replace(/\D/g, "").slice(-10) || b.email.toLowerCase();
      const g = m.get(key) ?? { name: b.name, phone: b.phone, email: b.email, trips: 0, spent: 0, last: "", food: b.food, allergies: "" };
      g.trips += 1; g.spent += b.paid;
      if (b.date > g.last) { g.last = b.date; g.name = b.name; g.food = b.food; }
      if (b.allergies) g.allergies = b.allergies;
      m.set(key, g);
    }
    return [...m.values()].sort((a, b) => b.last.localeCompare(a.last));
  }, [data.bookings]);

  const s = q.trim().toLowerCase();
  const rows = guests.filter((g) => !s || [g.name, g.phone, g.email].some((v) => v.toLowerCase().includes(s)));

  return (
    <>
      <PageTitle title="Guests" sub="Everyone who has booked, grouped by phone number. Use this for repeat guests, food notes and follow-ups."
        actions={<Button variant="secondary" disabled={!rows.length} onClick={() => downloadCSV(`guests-${todayISO()}.csv`, [["Name", "Phone", "Email", "Trips", "Total paid", "Last visit", "Food", "Allergies"], ...rows.map((g) => [g.name, g.phone, g.email, g.trips, g.spent, g.last, g.food, g.allergies])])}>Export CSV</Button>} />
      <div className="grid grid-cols-3 gap-4 mb-4">
        <Card><p className="text-xs uppercase tracking-wider text-muted">Total guests</p><p className="text-2xl font-semibold">{guests.length}</p></Card>
        <Card><p className="text-xs uppercase tracking-wider text-muted">Repeat guests</p><p className="text-2xl font-semibold">{guests.filter((g) => g.trips > 1).length}</p></Card>
        <Card><p className="text-xs uppercase tracking-wider text-muted">With allergies</p><p className="text-2xl font-semibold">{guests.filter((g) => g.allergies).length}</p></Card>
      </div>
      <Card pad={false}>
        <div className="p-4 border-b border-line"><input className="field sm:!w-80" placeholder="Search name, phone, email…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search guests" /></div>
        {rows.length === 0 ? <Empty title="No guests yet" text="Guests appear here after their first booking." /> : (
          <Table head={["Guest", "Contact", "Trips", "Total paid", "Last visit", "Food / allergies"]} min={820}>
            {rows.map((g) => (
              <tr key={g.phone + g.email}>
                <td className="font-semibold">{g.name} {g.trips > 1 && <Badge tone="green">Repeat</Badge>}</td>
                <td><a className="hover:underline" href={`tel:${g.phone}`}>{g.phone}</a><div className="text-xs text-muted">{g.email}</div></td>
                <td>{g.trips}</td><td>{inr(g.spent)}</td><td>{fmtDate(g.last)}</td>
                <td>{g.food}{g.allergies && <div className="text-xs text-laterite">Allergy: {g.allergies}</div>}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
