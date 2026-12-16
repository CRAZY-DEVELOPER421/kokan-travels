"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { Button, Card, Field, PageTitle } from "@/components/admin/kit";

export default function SettingsPage() {
  const { data, save, toast } = useAdmin();
  const [s, setS] = useState(data.settings);
  const dirty = JSON.stringify(s) !== JSON.stringify(data.settings);

  const submit = async () => {
    if (!(s.maxGuestsPerDay >= 1 && s.maxGuestsPerDay <= 200)) return toast("Capacity must be between 1 and 200", "err");
    if (!(s.depositPercent >= 0 && s.depositPercent <= 100)) return toast("Deposit must be between 0 and 100", "err");
    if (s.email && !/^\S+@\S+\.\S+$/.test(s.email)) return toast("Enter a valid email", "err");
    if (await save("settings", s, { action: "Settings updated", detail: s.bookingsOpen ? "bookings open" : "bookings paused" })) toast("Settings saved");
  };
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS({ ...s, [k]: v });

  return (
    <>
      <PageTitle title="Settings" sub="Business details and booking rules. Capacity and the pause switch apply to the website immediately."
        actions={<><Button variant="secondary" disabled={!dirty} onClick={() => setS(data.settings)}>Discard</Button><Button disabled={!dirty} onClick={submit}>Save settings</Button></>} />
      <div className="grid xl:grid-cols-2 gap-4 max-w-5xl">
        <Card>
          <h2 className="font-semibold mb-4">Booking rules</h2>
          <div className="space-y-4">
            <label className="flex items-start gap-3 rounded-md border border-line p-3 cursor-pointer">
              <input type="checkbox" className="mt-1" checked={s.bookingsOpen} onChange={(e) => set("bookingsOpen", e.target.checked)} />
              <span><b className="block">Accept online bookings</b><span className="text-sm text-muted">Turn off to pause the booking form (for example during monsoon closure). Guests are asked to contact you instead.</span></span>
            </label>
            <Field label="Guests per start date" hint="Maximum guests that can start on one date."><input type="number" min={1} className="field" value={s.maxGuestsPerDay} onChange={(e) => set("maxGuestsPerDay", +e.target.value)} /></Field>
            <Field label="Deposit (%)" hint="Share of the total collected to confirm a booking."><input type="number" min={0} max={100} className="field" value={s.depositPercent} onChange={(e) => set("depositPercent", +e.target.value)} /></Field>
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold mb-4">Business details</h2>
          <div className="space-y-4">
            <Field label="Business name"><input className="field" value={s.businessName} onChange={(e) => set("businessName", e.target.value)} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone"><input className="field" inputMode="tel" value={s.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
              <Field label="WhatsApp number" hint="With country code, e.g. 919876543210"><input className="field" inputMode="tel" value={s.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} /></Field>
            </div>
            <Field label="Email"><input className="field" type="email" value={s.email} onChange={(e) => set("email", e.target.value)} /></Field>
            <Field label="Address"><textarea className="field" value={s.address} onChange={(e) => set("address", e.target.value)} /></Field>
          </div>
        </Card>
        <Card className="xl:col-span-2">
          <h2 className="font-semibold">Security</h2>
          <p className="text-sm text-muted mt-1">The admin password is set on the server in the <code>.env</code> file (<code>ADMIN_PASSWORD</code>), not here, so it cannot be changed or leaked from the browser. Change it there and restart the backend.</p>
        </Card>
      </div>
    </>
  );
}
