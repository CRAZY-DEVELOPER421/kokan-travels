"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { PACKAGES } from "@/data/data";
import { inr } from "@/types";
import { Button, Card, PageTitle } from "@/components/admin/kit";

export default function Packages() {
  const { data, save, toast } = useAdmin();
  const [draft, setDraft] = useState<Record<string, number>>({});
  const current = (id: string, base: number) => data.prices[id] ?? base;
  const val = (id: string, base: number) => draft[id] ?? current(id, base);
  const dirty = PACKAGES.some((p) => val(p.id, p.price) !== current(p.id, p.price));

  const submit = async () => {
    const next = { ...data.prices };
    for (const p of PACKAGES) {
      const v = Math.round(val(p.id, p.price));
      if (!(v > 0)) return toast(`Enter a valid price for ${p.name}`, "err");
      next[p.id] = v;
    }
    const changes = PACKAGES.filter((p) => next[p.id] !== current(p.id, p.price)).map((p) => `${p.name} ${inr(current(p.id, p.price))} → ${inr(next[p.id])}`).join(", ");
    if (await save("prices", next, { action: "Prices updated", detail: changes })) { toast("Prices saved and live on the website"); setDraft({}); }
  };

  return (
    <>
      <PageTitle title="Packages & Prices" sub="Price per adult for 3 days / 2 nights. Children under 12 pay 50%. Changes go live on the website immediately; existing bookings keep their old price."
        actions={<><Button variant="secondary" disabled={!Object.keys(draft).length} onClick={() => setDraft({})}>Discard</Button><Button disabled={!dirty} onClick={submit}>Save prices</Button></>} />
      <div className="grid md:grid-cols-2 gap-4">
        {PACKAGES.map((p) => {
          const v = val(p.id, p.price);
          return (
            <Card key={p.id} className="flex gap-4">
              <img src={p.img} alt="" className="h-24 w-24 rounded-md object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2"><h2 className="font-semibold">{p.name}</h2><span className="font-mr text-sm text-muted">{p.tag}</span></div>
                <p className="text-sm text-muted line-clamp-2">{p.includes.join(" · ")}</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-sm text-muted">₹ per adult</span>
                  <input type="number" min={1} className="field !w-32" value={v} aria-label={`${p.name} price`} onChange={(e) => setDraft({ ...draft, [p.id]: +e.target.value })} />
                </div>
                <p className="text-xs text-muted mt-1.5">Child {inr(v / 2)} · couple (2 adults) {inr(v * 2)}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
