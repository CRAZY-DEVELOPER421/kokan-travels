"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/lib/store";
import { IMG } from "@/data/data";
import { SITE_URL } from "@/lib/api";
import { Badge, Button, Card, Field, Modal, PageTitle } from "@/components/admin/kit";

// Where each photo slot appears on the website.
const SLOTS: Record<string, { label: string; where: string }> = {
  hero: { label: "Home page hero", where: "Home (top banner), Contact header, Gallery photo" },
  night: { label: "Courtyard at night", where: "Gallery header, final call-to-action, Friends package" },
  veranda: { label: "Veranda", where: "Stay & Food header, Stay section, Itinerary day 1" },
  chulha: { label: "Chulha kitchen", where: "About cards, Experiences, Food, Day video" },
  aaji: { label: "Aaji", where: "Experiences, Reels, Gallery" },
  fisherman: { label: "Fisherman", where: "About cards, People, Map (Vengurla)" },
  solkadhi: { label: "Solkadhi thali", where: "Food tile, Day video" },
  temple: { label: "Temple", where: "Experiences, Map (Redi), Day video" },
  village: { label: "Village from above", where: "Itinerary header, Highlights card, Winter season, Journey" },
  sea: { label: "Sea & boat", where: "Plan header, Experiences, Map, Journey" },
  tiledHouse: { label: "Tiled-roof house", where: "About card, Stay, Journey, Experiences" },
  palms: { label: "Coconut palms", where: "Experiences, Gallery" },
  palmsRiver: { label: "Palms by the river", where: "Solo package" },
  palmGrove: { label: "Palm grove", where: "Experiences, Food, Stay, Map" },
  paddyRain: { label: "Paddy in the rain", where: "Monsoon season, Itinerary day 2, Gallery" },
  paddyFarmer: { label: "Farmer in the paddy", where: "Experiences header, Highlights card, Journey" },
  paddyWoman: { label: "Woman planting paddy", where: "About card, Family package" },
  oxen: { label: "Bullock pair", where: "Experiences, Map (Kudal)" },
  bullockCart: { label: "Bullock cart", where: "Gallery" },
  fishingSunset: { label: "Fishing at sunset", where: "Couple package, Experiences, Map" },
  boatsPalm: { label: "Boats by the palms", where: "Experiences, Map, Day video" },
  mango: { label: "Mango (Hapus)", where: "Summer season, Itinerary day 3" },
  mangoCart: { label: "Mango cart", where: "Spare" },
  cookOutdoor: { label: "Cooking outdoors", where: "Itinerary day 1" },
  cookHut: { label: "Cooking in the hut", where: "Food, Map (Sawantwadi)" },
  cookStove: { label: "Stove cooking", where: "Gallery" },
  cookParatha: { label: "Hot bhakri on the tava", where: "Food tile, Gallery" },
};

const abs = (u: string) => (u.startsWith("/") ? SITE_URL + u : u);

export default function SiteImages() {
  const { data, save, toast } = useAdmin();
  const [edit, setEdit] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [q, setQ] = useState("");

  const slots = useMemo(() => {
    const s = q.trim().toLowerCase();
    return Object.keys(IMG).filter((k) => !s || (SLOTS[k]?.label ?? k).toLowerCase().includes(s) || (SLOTS[k]?.where ?? "").toLowerCase().includes(s));
  }, [q]);

  const open = (k: string) => { setEdit(k); setUrl(data.images[k] ?? ""); };
  const fallback = edit ? (IMG as Record<string, string>)[edit] : "";

  const commit = async () => {
    if (!edit) return;
    const v = url.trim();
    if (v && !/^(https?:\/\/|\/)/.test(v)) return toast("Enter a valid image link (https://… or /images/…)", "err");
    const next = { ...data.images };
    if (v && v !== fallback) next[edit] = v; else delete next[edit];
    if (await save("images", next, { action: v ? "Site image changed" : "Site image reset", detail: SLOTS[edit]?.label ?? edit })) {
      toast(v ? "Saved. Refresh the website to see it." : "Reset to the original photo");
      setEdit(null);
    }
  };

  return (
    <>
      <PageTitle title="Site images" sub="Every photo used on the website sections (hero, experiences, itinerary, packages, map…). Paste a new image link to replace one; the website picks it up on its next page load."
        actions={<input className="field !w-64" placeholder="Search photos…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search photos" />} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {slots.map((k) => {
          const custom = data.images[k];
          return (
            <Card key={k} pad={false} className="overflow-hidden">
              <div className="aspect-[4/3] bg-stone-200"><img src={abs(custom || (IMG as Record<string, string>)[k])} alt={SLOTS[k]?.label ?? k} loading="lazy" className="h-full w-full object-cover" /></div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2"><p className="font-semibold truncate">{SLOTS[k]?.label ?? k}</p>{custom ? <Badge tone="blue">Custom</Badge> : <Badge>Original</Badge>}</div>
                <p className="text-xs text-muted mt-1 line-clamp-2 min-h-8">{SLOTS[k]?.where}</p>
                <Button small variant="secondary" className="mt-3" onClick={() => open(k)}>Change photo</Button>
              </div>
            </Card>
          );
        })}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit ? `Change: ${SLOTS[edit]?.label ?? edit}` : ""}>
        {edit && (
          <div className="space-y-4">
            <p className="text-sm text-muted">{SLOTS[edit]?.where}</p>
            <Field label="New image link" hint="Leave empty to go back to the original photo. Use a wide, high-quality photo (at least 1200px).">
              <input className="field" placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)} />
            </Field>
            <img src={abs(url.trim() || fallback)} alt="Preview" className="w-full max-h-56 object-cover rounded-md bg-stone-100" />
            <div className="flex justify-between gap-2">
              <Button variant="ghost" onClick={() => setUrl("")}>Use original</Button>
              <div className="flex gap-2"><Button variant="secondary" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={commit}>Save</Button></div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
