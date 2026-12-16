"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { fmtDate } from "@/lib/utils";
import type { Review } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle } from "@/components/admin/kit";

const blank: Review = { id: "", name: "", place: "", rating: 5, text: "", approved: true, at: "" };
const Stars = ({ n }: { n: number }) => <span className="text-gold tracking-wider" aria-label={`${n} out of 5`}>{"★".repeat(n)}<span className="text-stone-300">{"★".repeat(5 - n)}</span></span>;

export default function Reviews() {
  const { data, save, toast } = useAdmin();
  const { reviews } = data;
  const [edit, setEdit] = useState<Review | null>(null);
  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "—";

  const commit = async () => {
    if (!edit) return;
    if (!edit.name.trim() || edit.text.trim().length < 5) return toast("Name and review text are required", "err");
    const r = { ...edit, name: edit.name.trim(), place: edit.place.trim(), text: edit.text.trim(), rating: Math.min(5, Math.max(1, edit.rating)) };
    const isNew = !r.id;
    const next = isNew ? [{ ...r, id: "r" + Date.now(), at: new Date().toISOString() }, ...reviews] : reviews.map((x) => (x.id === r.id ? r : x));
    if (await save("reviews", next, { action: isNew ? "Review added" : "Review updated", detail: r.name })) { toast("Saved"); setEdit(null); }
  };
  const approve = async (r: Review) => { if (await save("reviews", reviews.map((x) => (x.id === r.id ? { ...x, approved: !x.approved } : x)), { action: r.approved ? "Review unpublished" : "Review approved", detail: r.name })) toast(r.approved ? "Unpublished" : "Published"); };
  const del = async (r: Review) => { if (confirm("Delete this review?") && await save("reviews", reviews.filter((x) => x.id !== r.id), { action: "Review deleted", detail: r.name })) toast("Deleted"); };

  return (
    <>
      <PageTitle title="Reviews" sub="Guest reviews shown on the website. Only approved reviews are public. Add reviews you received on WhatsApp or Google."
        actions={<Button onClick={() => setEdit({ ...blank })}>Add review</Button>} />
      <div className="grid grid-cols-3 gap-4 mb-4">
        <Card><p className="text-xs uppercase tracking-wider text-muted">Average rating</p><p className="text-2xl font-semibold">{avg}</p></Card>
        <Card><p className="text-xs uppercase tracking-wider text-muted">Published</p><p className="text-2xl font-semibold">{reviews.filter((r) => r.approved).length}</p></Card>
        <Card><p className="text-xs uppercase tracking-wider text-muted">Awaiting approval</p><p className="text-2xl font-semibold">{reviews.filter((r) => !r.approved).length}</p></Card>
      </div>
      {reviews.length === 0 ? <Card><Empty title="No reviews yet" text="Add your first guest review." action={<Button onClick={() => setEdit({ ...blank })}>Add review</Button>} /></Card> : (
        <div className="grid lg:grid-cols-2 gap-4">
          {reviews.map((r) => (
            <Card key={r.id}>
              <div className="flex items-start justify-between gap-2">
                <div><p className="font-semibold">{r.name}{r.place && <span className="font-normal text-muted"> · {r.place}</span>}</p><Stars n={r.rating} /></div>
                <Badge tone={r.approved ? "green" : "amber"}>{r.approved ? "Published" : "Pending"}</Badge>
              </div>
              <p className="mt-3 whitespace-pre-wrap">{r.text}</p>
              {r.at && <p className="text-xs text-muted mt-2">{fmtDate(r.at)}</p>}
              <div className="mt-4 flex gap-2 flex-wrap">
                <Button small onClick={() => approve(r)} variant={r.approved ? "secondary" : "primary"}>{r.approved ? "Unpublish" : "Publish"}</Button>
                <Button small variant="secondary" onClick={() => setEdit(r)}>Edit</Button>
                <Button small variant="ghost" onClick={() => del(r)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Edit review" : "Add review"}>
        {edit && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Guest name"><input className="field" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field>
              <Field label="From (city)"><input className="field" value={edit.place} onChange={(e) => setEdit({ ...edit, place: e.target.value })} /></Field>
            </div>
            <Field label="Rating"><select className="field" value={edit.rating} onChange={(e) => setEdit({ ...edit, rating: +e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>)}</select></Field>
            <Field label="Review"><textarea className="field" value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} /></Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.approved} onChange={(e) => setEdit({ ...edit, approved: e.target.checked })} /> Publish on website</label>
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={commit}>Save review</Button></div>
          </div>
        )}
      </Modal>
    </>
  );
}
