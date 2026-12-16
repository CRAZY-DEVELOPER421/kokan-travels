"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import type { Host } from "@/types";
import { Badge, Button, Card, Empty, Field, Modal, PageTitle } from "@/components/admin/kit";

const blank: Host = { id: "", name: "", place: "", rooms: 1, phone: "", active: true };

export default function Hosts() {
  const { data, save, toast } = useAdmin();
  const { hosts } = data;
  const [edit, setEdit] = useState<Host | null>(null);

  const commit = async () => {
    if (!edit) return;
    if (!edit.name.trim() || !edit.place.trim()) return toast("Name and village are required", "err");
    const h = { ...edit, name: edit.name.trim(), place: edit.place.trim(), rooms: Math.max(1, edit.rooms) };
    const isNew = !h.id;
    const next = isNew ? [...hosts, { ...h, id: "h" + Date.now() }] : hosts.map((x) => (x.id === h.id ? h : x));
    if (await save("hosts", next, { action: isNew ? "Host added" : "Host updated", detail: `${h.name} · ${h.place}` })) { toast("Host saved"); setEdit(null); }
  };
  const toggle = async (h: Host) => {
    const next = hosts.map((x) => (x.id === h.id ? { ...x, active: !x.active } : x));
    if (await save("hosts", next, { action: h.active ? "Host paused" : "Host activated", detail: h.name })) toast(h.active ? "Host paused" : "Host activated");
  };
  const remove = async (h: Host) => {
    if (!confirm(`Remove ${h.name}? Past bookings keep their host name.`)) return;
    if (await save("hosts", hosts.filter((x) => x.id !== h.id), { action: "Host removed", detail: h.name })) toast("Host removed");
  };
  const activeHost = hosts.find((h) => h.active);

  return (
    <>
      <PageTitle title="Hosts" sub="Partner families who host guests. The first active host is shown to guests on their booking confirmation."
        actions={<Button onClick={() => setEdit({ ...blank })}>Add host</Button>} />
      {hosts.length === 0 ? <Card><Empty title="No hosts yet" text="Add the family who will host your guests." action={<Button onClick={() => setEdit({ ...blank })}>Add host</Button>} /></Card> : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {hosts.map((h) => (
            <Card key={h.id}>
              <div className="flex items-start justify-between gap-2">
                <div><h2 className="font-semibold font-mr text-lg leading-tight">{h.name}</h2><p className="text-muted text-sm">{h.place}</p></div>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  {activeHost?.id === h.id && <Badge tone="blue">Shown to guests</Badge>}
                  <Badge tone={h.active ? "green" : "gray"}>{h.active ? "Active" : "Paused"}</Badge>
                </div>
              </div>
              <dl className="mt-4 text-sm grid grid-cols-2 gap-y-1">
                <dt className="text-muted">Rooms</dt><dd>{h.rooms}</dd>
                <dt className="text-muted">Phone</dt><dd>{h.phone || "-"}</dd>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button small variant="secondary" onClick={() => setEdit(h)}>Edit</Button>
                <Button small variant="secondary" onClick={() => toggle(h)}>{h.active ? "Pause" : "Activate"}</Button>
                <Button small variant="ghost" onClick={() => remove(h)}>Remove</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Edit host" : "Add host"}>
        {edit && (
          <div className="space-y-4">
            <Field label="Family / host name"><input className="field font-mr" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field>
            <Field label="Village"><input className="field" value={edit.place} onChange={(e) => setEdit({ ...edit, place: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Rooms"><input type="number" min={1} className="field" value={edit.rooms} onChange={(e) => setEdit({ ...edit, rooms: +e.target.value })} /></Field>
              <Field label="Phone"><input className="field" inputMode="tel" value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} /></Field>
            </div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} /> Active (accepting guests)</label>
            <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={commit}>Save host</Button></div>
          </div>
        )}
      </Modal>
    </>
  );
}
