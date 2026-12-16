"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAdmin } from "@/lib/store";
import { addDays, fmtDate, todayISO } from "@/lib/utils";
import { balanceOf, guestsOf, inr } from "@/types";
import { Badge, Card, Empty, PageTitle, Stat, statusTone, Table } from "@/components/admin/kit";

export default function Dashboard() {
  const { data } = useAdmin();
  const { bookings, messages, reviews, settings, blocked } = data;
  const today = todayISO();

  const m = useMemo(() => {
    const live = bookings.filter((b) => b.status !== "Cancelled");
    const upcoming = live.filter((b) => b.date >= today).sort((a, b) => a.date.localeCompare(b.date));
    const next30 = Array.from({ length: 30 }, (_, i) => addDays(today, i));
    const used = next30.reduce((s, d) => s + live.filter((b) => b.date === d).reduce((x, b) => x + guestsOf(b), 0), 0);
    const monthKey = today.slice(0, 7);
    // last 6 months, bookings created per start month
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(today + "T00:00:00");
      d.setMonth(d.getMonth() - 5 + i, 1);
      return d.toLocaleDateString("en-CA").slice(0, 7);
    });
    return {
      live,
      upcoming,
      collected: live.reduce((s, b) => s + b.paid, 0),
      due: live.reduce((s, b) => s + balanceOf(b), 0),
      monthRev: live.filter((b) => b.createdAt?.slice(0, 7) === monthKey).reduce((s, b) => s + b.total, 0),
      occupancy: Math.round((used / (30 * settings.maxGuestsPerDay)) * 100),
      series: months.map((k) => ({ k, n: live.filter((b) => b.date.slice(0, 7) === k).length })),
      arrivals: live.filter((b) => b.date >= today && b.date <= addDays(today, 7)).sort((a, b) => a.date.localeCompare(b.date)),
      unpaid: live.filter((b) => balanceOf(b) > 0).length,
    };
  }, [bookings, today, settings.maxGuestsPerDay]);

  const newMsgs = messages.filter((x) => x.status === "New").length;
  const pendingRev = reviews.filter((r) => !r.approved).length;
  const max = Math.max(1, ...m.series.map((s) => s.n));

  return (
    <>
      <PageTitle title="Dashboard" sub={`Today is ${fmtDate(today, { weekday: "long", day: "numeric", month: "long" })}. Here is what needs your attention.`} />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <Stat label="Active bookings" value={String(m.live.length)} hint={`${m.upcoming.length} upcoming`} />
        <Stat label="Collected" value={inr(m.collected)} tone="good" hint={`${inr(m.monthRev)} booked this month`} />
        <Stat label="Balance due" value={inr(m.due)} tone={m.due > 0 ? "warn" : undefined} hint={`${m.unpaid} bookings with balance`} />
        <Stat label="Next 30 days" value={`${m.occupancy}%`} hint={`of ${settings.maxGuestsPerDay} guests/day capacity`} />
      </div>

      {(newMsgs > 0 || pendingRev > 0 || !settings.bookingsOpen) && (
        <Card className="mt-4 !border-amber-300 bg-amber-50/60">
          <p className="font-semibold">Needs attention</p>
          <ul className="mt-1.5 text-sm space-y-1">
            {!settings.bookingsOpen && <li>Online bookings are <b>paused</b>. <Link href="/settings" className="underline">Open settings</Link></li>}
            {newMsgs > 0 && <li><b>{newMsgs}</b> new message{newMsgs > 1 ? "s" : ""} from the website. <Link href="/messages" className="underline">Reply</Link></li>}
            {pendingRev > 0 && <li><b>{pendingRev}</b> review{pendingRev > 1 ? "s" : ""} waiting for approval. <Link href="/reviews" className="underline">Review</Link></li>}
          </ul>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <Card className="lg:col-span-2" pad={false}>
          <div className="flex items-center justify-between px-5 pt-5">
            <h2 className="font-semibold">Arrivals in the next 7 days</h2>
            <Link href="/calendar" className="text-sm text-laterite underline">Open calendar</Link>
          </div>
          {m.arrivals.length === 0 ? (
            <Empty title="No arrivals this week" text="New bookings with a start date in the next 7 days will show here." />
          ) : (
            <Table head={["Date", "Guest", "Package", "Guests", "Balance", "Status"]} min={640}>
              {m.arrivals.map((b) => (
                <tr key={b.id}>
                  <td className="whitespace-nowrap">{fmtDate(b.date, { day: "numeric", month: "short" })}</td>
                  <td><Link href="/bookings" className="font-semibold hover:underline">{b.name}</Link><div className="text-xs text-muted">{b.phone}</div></td>
                  <td>{b.pkgName}</td>
                  <td>{guestsOf(b)}</td>
                  <td>{balanceOf(b) ? inr(balanceOf(b)) : <span className="text-muted">Settled</span>}</td>
                  <td><Badge tone={statusTone(b.status)}>{b.status}</Badge></td>
                </tr>
              ))}
            </Table>
          )}
        </Card>

        <Card>
          <h2 className="font-semibold">Bookings by start month</h2>
          <div className="mt-5 flex items-end gap-3 h-40" role="img" aria-label="Bar chart of bookings per month">
            {m.series.map((s) => (
              <div key={s.k} className="flex-1 flex flex-col items-center justify-end h-full">
                <span className="text-xs text-muted mb-1">{s.n}</span>
                <div className="w-full rounded-t bg-laterite/80" style={{ height: `${Math.max(4, (s.n / max) * 100)}%` }} />
                <span className="text-[0.7rem] text-muted mt-1.5">{new Date(s.k + "-01").toLocaleDateString("en-IN", { month: "short" })}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">{blocked.length} date{blocked.length === 1 ? "" : "s"} currently blocked.</p>
        </Card>
      </div>

      <Card className="mt-4" pad={false}>
        <div className="flex items-center justify-between px-5 pt-5">
          <h2 className="font-semibold">Latest bookings</h2>
          <Link href="/bookings" className="text-sm text-laterite underline">All bookings</Link>
        </div>
        {bookings.length === 0 ? (
          <Empty title="No bookings yet" text="When a guest completes the booking form on the website, it appears here instantly." />
        ) : (
          <Table head={["ID", "Guest", "Start date", "Package", "Total", "Payment"]} min={700}>
            {bookings.slice(0, 6).map((b) => (
              <tr key={b.id}>
                <td className="font-semibold">{b.id}</td><td>{b.name}</td><td>{fmtDate(b.date)}</td><td>{b.pkgName}</td>
                <td>{inr(b.total)}</td><td><Badge tone={statusTone(b.paymentStatus)}>{b.paymentStatus}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
