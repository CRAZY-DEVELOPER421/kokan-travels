"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { SITE_URL } from "@/lib/api";
import { GALLERY_CATEGORIES, type GalleryItem } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle } from "@/components/admin/kit";

const blank: GalleryItem = { id: "", url: "", caption: "", category: "Home", visible: true };

export default function Gallery() {
  const { data, save, toast } = useAdmin();
  const { gallery } = data;
  const [edit, setEdit] = useState<GalleryItem | null>(null);

  const commit = async () => {
    if (!edit) return;
    const url = edit.url.trim();
    if (!/^(https?:\/\/|\/)/.test(url)) return toast("Enter a valid image link (https://… or /images/…)", "err");
    const item = { ...edit, url, caption: edit.caption.trim() };
    const isNew = !item.id;
    const next = isNew ? [{ ...item, id: "g" + Date.now() }, ...gallery] : gallery.map((g) => (g.id === item.id ? item : g));
    if (await save("gallery", next, { action: isNew ? "Photo added" : "Photo updated", detail: item.caption || item.url })) { toast("Saved"); setEdit(null); }
  };
  const flip = async (g: GalleryItem) => { if (await save("gallery", gallery.map((x) => (x.id === g.id ? { ...x, visible: !x.visible } : x)), { action: g.visible ? "Photo hidden" : "Photo shown", detail: g.caption })) toast(g.visible ? "Hidden from website" : "Visible on website"); };
  const remove = async (g: GalleryItem) => { if (confirm("Delete this photo from the gallery?") && await save("gallery", gallery.filter((x) => x.id !== g.id), { action: "Photo deleted", detail: g.caption })) toast("Deleted"); };

  return (
    <>
      <PageTitle title="Gallery" sub="Photos for the website gallery. Paste an image link (for example from Google Photos, Cloudinary or your own hosting). Only visible photos are shown to guests."
        actions={<Button onClick={() => setEdit({ ...blank })}>Add photo</Button>} />
      {gallery.length === 0 ? <Card><Empty title="No photos yet" text="Add your first photo with an image link and a short caption." action={<Button onClick={() => setEdit({ ...blank })}>Add photo</Button>} /></Card> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {gallery.map((g) => (
            <Card key={g.id} pad={false} className="overflow-hidden">
              <div className="aspect-[4/3] bg-stone-200"><img src={g.url.startsWith("/") ? SITE_URL + g.url : g.url} alt={g.caption} className={`h-full w-full object-cover ${g.visible ? "" : "opacity-40"}`} /></div>
              <div className="p-3">
                <p className="font-semibold truncate font-mr">{g.caption || "Untitled"}</p>
                <div className="mt-1 flex gap-1.5"><Badge>{g.category}</Badge>{!g.visible && <Badge tone="amber">Hidden</Badge>}</div>
                <div className="mt-3 flex gap-1.5 flex-wrap">
                  <Button small variant="secondary" onClick={() => setEdit(g)}>Edit</Button>
                  <Button small variant="secondary" onClick={() => flip(g)}>{g.visible ? "Hide" : "Show"}</Button>
                  <Button small variant="ghost" onClick={() => remove(g)}>Delete</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Edit photo" : "Add photo"}>
        {edit && (
          <div className="space-y-4">
            <Field label="Image link"><input className="field" placeholder="https://…" value={edit.url} onChange={(e) => setEdit({ ...edit, url: e.target.value })} /></Field>
            {edit.url && <img src={edit.url.startsWith("/") ? SITE_URL + edit.url : edit.url} alt="Preview" className="max-h-48 rounded-md object-cover w-full bg-stone-100" onError={(e) => ((e.target as HTMLImageElement).style.display = "none")} onLoad={(e) => ((e.target as HTMLImageElement).style.display = "")} />}
            <Field label="Caption"><input className="field font-mr" value={edit.caption} onChange={(e) => setEdit({ ...edit, caption: e.target.value })} /></Field>
            <Field label="Category"><select className="field" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.visible} onChange={(e) => setEdit({ ...edit, visible: e.target.checked })} /> Visible on website</label>
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={commit}>Save photo</Button></div>
          </div>
        )}
      </Modal>
    </>
  );
}
