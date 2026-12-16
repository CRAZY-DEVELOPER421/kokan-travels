"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/store";
import { cx, fmtDate, todayISO } from "@/lib/utils";
import { guestsOf } from "@/types";
import { Badge, Button, Card, PageTitle, statusTone } from "@/components/admin/kit";

export default function CalendarPage() {
  const { data, save, toast } = useAdmin();
  const { bookings, blocked, settings } = data;
  const today = todayISO();
  const [cursor, setCursor] = useState(() => new Date(today + "T00:00:00"));
  const [selected, setSelected] = useState<string>(today);

  const y = cursor.getFullYear(), mo = cursor.getMonth();
  const first = new Date(y, mo, 1);
  const lead = (first.getDay() + 6) % 7; // week starts Monday
  const days = new Date(y, mo + 1, 0).getDate();
  const iso = (d: number) => new Date(y, mo, d).toLocaleDateString("en-CA");

  const byDate = useMemo(() => {
    const m: Record<string, { guests: number; list: typeof bookings }> = {};
    for (const b of bookings) {
      if (b.status === "Cancelled") continue;
      (m[b.date] ??= { guests: 0, list: [] }).guests += guestsOf(b);
      m[b.date].list.push(b);
    }
    return m;
  }, [bookings]);

  const cap = settings.maxGuestsPerDay;
  const sel = byDate[selected];
  const isBlocked = blocked.includes(selected);

  const toggle = async () => {
    const next = isBlocked ? blocked.filter((d) => d !== selected) : [...blocked, selected].sort();
    if (await save("blocked", next, { action: isBlocked ? "Date unblocked" : "Date blocked", detail: selected })) toast(isBlocked ? "Date opened for booking" : "Date blocked");
  };

  return (
    <>
      <PageTitle title="Calendar" sub={`Capacity is ${cap} guests per start date. Block dates for festivals, weather or when the host is unavailable.`} />
      <div className="grid xl:grid-cols-[1fr_340px] gap-4">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">{cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</h2>
            <div className="flex gap-2">
              <Button variant="secondary" small onClick={() => setCursor(new Date(y, mo - 1, 1))} >Previous</Button>
              <Button variant="secondary" small onClick={() => { setCursor(new Date(today + "T00:00:00")); setSelected(today); }}>Today</Button>
              <Button variant="secondary" small onClick={() => setCursor(new Date(y, mo + 1, 1))}>Next</Button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted mb-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: lead }).map((_, i) => <div key={"l" + i} />)}
            {Array.from({ length: days }, (_, i) => i + 1).map((d) => {
              const k = iso(d);
              const g = byDate[k]?.guests ?? 0;
              const bl = blocked.includes(k);
              const full = g >= cap;
              return (
                <button key={k} onClick={() => setSelected(k)} aria-label={`${fmtDate(k)}: ${g} guests${bl ? ", blocked" : ""}`} aria-pressed={selected === k}
                  className={cx("rounded-md border p-1.5 min-h-[68px] text-left cursor-pointer transition-colors",
                    selected === k ? "border-laterite ring-2 ring-laterite/25" : "border-line hover:border-stone-400",
                    bl ? "bg-stone-200" : full ? "bg-red-50" : "bg-white", k < today && "opacity-60")}>
                  <span className={cx("text-sm font-semibold", k === today && "text-laterite")}>{d}</span>
                  {bl ? <span className="block text-[0.68rem] text-stone-600 mt-1">Blocked</span> : g > 0 && (
                    <>
                      <span className="block text-[0.68rem] text-muted mt-1">{g}/{cap}</span>
                      <span className="block h-1 rounded bg-stone-200 mt-0.5"><span className={cx("block h-1 rounded", full ? "bg-red-500" : "bg-forest")} style={{ width: `${Math.min(100, (g / cap) * 100)}%` }} /></span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-4 mt-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-forest" /> Guests booked</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-red-500" /> Full</span>
            <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-stone-300" /> Blocked</span>
          </div>
        </Card>

        <Card className="h-fit">
          <p className="text-xs uppercase tracking-wider text-muted">Selected date</p>
          <h2 className="font-semibold text-lg">{fmtDate(selected, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</h2>
          <div className="flex items-center gap-2 mt-2">
            {isBlocked ? <Badge>Blocked</Badge> : <Badge tone="green">Open</Badge>}
            <span className="text-sm text-muted">{sel?.guests ?? 0} of {cap} guests</span>
          </div>
          <Button className="w-full mt-4" variant={isBlocked ? "secondary" : "danger"} onClick={toggle} disabled={selected < today && !isBlocked}>
            {isBlocked ? "Unblock this date" : "Block this date"}
          </Button>
          {!isBlocked && (sel?.list.length ?? 0) > 0 && <p className="text-xs text-muted mt-2">Blocking stops new bookings. Existing ones stay and must be handled manually.</p>}
          <h3 className="font-semibold mt-6 mb-2">Bookings starting this day</h3>
          {!sel?.list.length ? <p className="text-sm text-muted">None.</p> : (
            <ul className="space-y-2">
              {sel.list.map((b) => (
                <li key={b.id} className="rounded-md border border-line p-3 text-sm">
                  <div className="flex items-center justify-between gap-2"><b>{b.name}</b><Badge tone={statusTone(b.status)}>{b.status}</Badge></div>
                  <p className="text-muted">{b.pkgName} · {guestsOf(b)} guests</p>
                  <p className="text-muted">{b.phone}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
