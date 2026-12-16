"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/store";
import { downloadCSV, fmtDate, todayISO } from "@/lib/utils";
import { balanceOf, inr, type Booking, type PaymentStatus } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle, Stat, statusTone, Table, Tabs } from "@/components/admin/kit";

type F = "due" | "all" | "paid" | "Refunded";

export default function Payments() {
  const { data, save, toast } = useAdmin();
  const { bookings } = data;
  const [f, setF] = useState<F>("due");
  const [rec, setRec] = useState<Booking | null>(null);
  const [amt, setAmt] = useState(0);
  const [method, setMethod] = useState("UPI");

  const live = bookings.filter((b) => b.status !== "Cancelled");
  const sums = useMemo(() => ({
    collected: live.reduce((s, b) => s + b.paid, 0),
    due: live.reduce((s, b) => s + balanceOf(b), 0),
    value: live.reduce((s, b) => s + b.total, 0),
    refunded: bookings.filter((b) => b.paymentStatus === "Refunded").reduce((s, b) => s + b.paid, 0),
  }), [bookings, live]);

  const rows = bookings.filter((b) =>
    f === "all" ? true : f === "due" ? balanceOf(b) > 0 && b.paymentStatus !== "Refunded" : f === "paid" ? b.paymentStatus === "Paid in full" : b.paymentStatus === "Refunded");

  const apply = async (b: Booking, patch: Partial<Booking>, what: string) => {
    const ok = await save("bookings", bookings.map((x) => (x.id === b.id ? { ...x, ...patch } : x)), { action: "Payment", detail: `${b.id}: ${what}` });
    if (ok) toast("Payment saved");
    return ok;
  };

  const record = async () => {
    if (!rec) return;
    const add = Math.max(0, Math.round(amt));
    if (!add) return toast("Enter an amount", "err");
    const paid = Math.min(rec.total, rec.paid + add);
    const status: PaymentStatus = paid >= rec.total ? "Paid in full" : "Deposit paid";
    if (await apply(rec, { paid, paymentStatus: status, payMethod: method }, `received ${inr(add)} via ${method}`)) setRec(null);
  };

  return (
    <>
      <PageTitle title="Payments" sub="Track what has been collected and what is still due. Record cash, UPI or bank payments received offline."
        actions={<Button variant="secondary" disabled={!rows.length} onClick={() => downloadCSV(`payments-${todayISO()}.csv`, [["ID", "Guest", "Phone", "Total", "Paid", "Balance", "Method", "Status"], ...rows.map((b) => [b.id, b.name, b.phone, b.total, b.paid, balanceOf(b), b.payMethod, b.paymentStatus])])}>Export CSV</Button>} />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        <Stat label="Booking value" value={inr(sums.value)} hint="Excluding cancelled" />
        <Stat label="Collected" value={inr(sums.collected)} tone="good" />
        <Stat label="Balance due" value={inr(sums.due)} tone={sums.due ? "warn" : undefined} />
        <Stat label="Refunded" value={inr(sums.refunded)} />
      </div>
      <Card pad={false}>
        <div className="p-4 border-b border-line">
          <Tabs<F> value={f} onChange={setF} items={[{ id: "due", label: "Balance due" }, { id: "paid", label: "Paid in full" }, { id: "Refunded", label: "Refunded" }, { id: "all", label: "All" }]} />
        </div>
        {rows.length === 0 ? <Empty title="Nothing here" text="No bookings match this view." /> : (
          <Table head={["Booking", "Guest", "Start date", "Total", "Paid", "Balance", "Status", ""]} min={880}>
            {rows.map((b) => (
              <tr key={b.id}>
                <td className="font-semibold">{b.id}</td>
                <td>{b.name}<div className="text-xs text-muted">{b.payMethod}</div></td>
                <td className="whitespace-nowrap">{fmtDate(b.date)}</td>
                <td>{inr(b.total)}</td><td>{inr(b.paid)}</td>
                <td className={balanceOf(b) ? "text-laterite font-semibold" : ""}>{inr(balanceOf(b))}</td>
                <td><Badge tone={statusTone(b.paymentStatus)}>{b.paymentStatus}</Badge></td>
                <td className="text-right whitespace-nowrap">
                  {b.status !== "Cancelled" && balanceOf(b) > 0 && b.paymentStatus !== "Refunded" && <Button small variant="secondary" onClick={() => { setRec(b); setAmt(balanceOf(b)); }}>Record payment</Button>}
                  {b.paid > 0 && b.paymentStatus !== "Refunded" && b.status === "Cancelled" && <Button small variant="danger" className="ml-2" onClick={() => confirm(`Mark ${inr(b.paid)} as refunded to ${b.name}?`) && apply(b, { paymentStatus: "Refunded" }, `refunded ${inr(b.paid)}`)}>Mark refunded</Button>}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      <Modal open={!!rec} onClose={() => setRec(null)} title="Record a payment">
        {rec && (
          <div className="space-y-4">
            <p className="text-sm"><b>{rec.name}</b> · {rec.id}<br /><span className="text-muted">Total {inr(rec.total)} · paid {inr(rec.paid)} · balance {inr(balanceOf(rec))}</span></p>
            <Field label="Amount received (₹)"><input type="number" className="field" min={1} max={balanceOf(rec)} value={amt} onChange={(e) => setAmt(+e.target.value)} /></Field>
            <Field label="Method"><select className="field" value={method} onChange={(e) => setMethod(e.target.value)}>{["UPI", "Cash", "Bank transfer", "Card"].map((m) => <option key={m}>{m}</option>)}</select></Field>
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setRec(null)}>Cancel</Button><Button onClick={record}>Save payment</Button></div>
          </div>
        )}
      </Modal>
    </>
  );
}
