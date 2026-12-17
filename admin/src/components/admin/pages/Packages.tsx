"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { PACKAGES } from "@/data/data";
import { inr, type GroupPkg, type Pricing, type Rates } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle } from "@/components/admin/kit";

const blankGroup = (pkg: string): GroupPkg => ({ id: "", pkg, name: "", size: 4, price: 0, childrenFree: true });
const KEYS: { k: keyof Rates; label: string; hint: string }[] = [
  { k: "adult", label: "Adult", hint: "14 to 60 years" },
  { k: "senior", label: "Senior", hint: "above 60 years" },
  { k: "child", label: "Child", hint: "below 14 years" },
];

export default function Packages() {
  const { data, save, toast } = useAdmin();
  const [draft, setDraft] = useState<Pricing>(() => structuredClone(data.pricing));
  const [grp, setGrp] = useState<GroupPkg | null>(null);
  const dirty = JSON.stringify(draft) !== JSON.stringify(data.pricing);

  const rate = (id: string, k: keyof Rates) => draft.packages[id]?.[k] ?? 0;
  const setRate = (id: string, k: keyof Rates, v: number) =>
    setDraft((d) => ({ ...d, packages: { ...d.packages, [id]: { ...(d.packages[id] ?? { adult: 0, senior: 0, child: 0 }), [k]: Math.max(0, v) } } }));

  const submit = async () => {
    const changes: string[] = [];
    for (const p of PACKAGES) for (const { k } of KEYS) {
      const a = data.pricing.packages[p.id]?.[k] ?? 0, b = rate(p.id, k);
      if (a !== b) changes.push(`${p.name} ${k} ${inr(a)} to ${inr(b)}`);
    }
    if (draft.groups.length !== data.pricing.groups.length || JSON.stringify(draft.groups) !== JSON.stringify(data.pricing.groups)) changes.push("group packages");
    if (await save("pricing", draft, { action: "Prices updated", detail: changes.join(", ").slice(0, 280) })) toast("Prices saved and live on the website");
  };

  const commitGroup = () => {
    if (!grp) return;
    const name = grp.name.trim();
    if (!name) return toast("Give the group a name", "err");
    if (!(grp.size >= 2 && grp.size <= 60)) return toast("Group size must be between 2 and 60", "err");
    if (!(grp.price > 0)) return toast("Enter the group price", "err");
    const g = { ...grp, name, price: Math.round(grp.price), id: grp.id || "g" + Date.now() };
    setDraft((d) => ({ ...d, groups: grp.id ? d.groups.map((x) => (x.id === g.id ? g : x)) : [...d.groups, g] }));
    setGrp(null);
  };

  return (
    <>
      <PageTitle title="Packages & Prices" sub="Every guest is priced by age. Group packages are a fixed price for a family or group and can include children for free. Click Save to publish; the website picks it up on its next page load."
        actions={<><Button variant="secondary" disabled={!dirty} onClick={() => setDraft(structuredClone(data.pricing))}>Discard</Button><Button disabled={!dirty} onClick={submit}>Save changes</Button></>} />

      <h2 className="font-semibold text-lg mb-3">Price per person (3 days, 2 nights)</h2>
      <div className="grid xl:grid-cols-2 gap-4">
        {PACKAGES.map((p) => (
          <Card key={p.id}>
            <div className="flex gap-4">
              <img src={p.img.startsWith("/") ? (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000") + p.img : p.img} alt="" className="h-20 w-20 rounded-md object-cover shrink-0" />
              <div className="min-w-0">
                <div className="flex items-baseline gap-2"><h3 className="font-semibold">{p.name}</h3><span className="font-mr text-sm text-muted">{p.tag}</span></div>
                <p className="text-sm text-muted line-clamp-2">{p.includes.join(", ")}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {KEYS.map(({ k, label, hint }) => (
                <Field key={k} label={label} hint={hint}>
                  <input type="number" min={0} className="field" value={rate(p.id, k)} aria-label={`${p.name} ${label} price`} onChange={(e) => setRate(p.id, k, +e.target.value)} />
                </Field>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="flex items-end justify-between gap-3 mt-10 mb-3">
        <div>
          <h2 className="font-semibold text-lg">Group packages</h2>
          <p className="text-sm text-muted">One fixed price for up to a set number of adults and seniors. The website uses a group package automatically when it is cheaper than per-person pricing.</p>
        </div>
        <Button onClick={() => setGrp(blankGroup("family"))}>Add group package</Button>
      </div>
      {draft.groups.length === 0 ? (
        <Card><Empty title="No group packages" text="Add one, for example Family of 4 with children free." action={<Button onClick={() => setGrp(blankGroup("family"))}>Add group package</Button>} /></Card>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {draft.groups.map((g) => {
            const r = draft.packages[g.pkg];
            const single = r ? r.adult * g.size : 0;
            return (
              <Card key={g.id}>
                <div className="flex items-start justify-between gap-2">
                  <div><h3 className="font-semibold">{g.name}</h3><p className="text-sm text-muted capitalize">{g.pkg} package, up to {g.size} guests</p></div>
                  <Badge tone={g.childrenFree ? "green" : "gray"}>{g.childrenFree ? "Children free" : "Children extra"}</Badge>
                </div>
                <p className="text-2xl font-semibold mt-3">{inr(g.price)}</p>
                {single > 0 && <p className="text-xs text-muted">{g.price < single ? `${inr(single - g.price)} less than ${g.size} adults paid individually` : "Not cheaper than individual prices, so it will not be used"}</p>}
                <div className="mt-4 flex gap-2">
                  <Button small variant="secondary" onClick={() => setGrp(g)}>Edit</Button>
                  <Button small variant="ghost" onClick={() => setDraft((d) => ({ ...d, groups: d.groups.filter((x) => x.id !== g.id) }))}>Remove</Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
      <p className="text-xs text-muted mt-3">Changes above are not live until you click Save changes.</p>

      <Modal open={!!grp} onClose={() => setGrp(null)} title={grp?.id ? "Edit group package" : "Add group package"}>
        {grp && (
          <div className="space-y-4">
            <Field label="Name"><input className="field" placeholder="Family of 4" value={grp.name} onChange={(e) => setGrp({ ...grp, name: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Package">
                <select className="field" value={grp.pkg} onChange={(e) => setGrp({ ...grp, pkg: e.target.value })}>{PACKAGES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
              </Field>
              <Field label="Adults and seniors covered" hint="Children are counted separately"><input type="number" min={2} max={60} className="field" value={grp.size} onChange={(e) => setGrp({ ...grp, size: +e.target.value })} /></Field>
            </div>
            <Field label="Fixed price (₹)"><input type="number" min={1} className="field" value={grp.price} onChange={(e) => setGrp({ ...grp, price: +e.target.value })} /></Field>
            <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={grp.childrenFree} onChange={(e) => setGrp({ ...grp, childrenFree: e.target.checked })} /><span><b>Children below 14 are free</b><br /><span className="text-muted">If off, children are charged their normal child price on top.</span></span></label>
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setGrp(null)}>Cancel</Button><Button onClick={commitGroup}>Done</Button></div>
          </div>
        )}
      </Modal>
    </>
  );
}
