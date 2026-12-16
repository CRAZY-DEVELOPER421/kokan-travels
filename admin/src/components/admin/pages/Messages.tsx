"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { fmtDateTime } from "@/lib/utils";
import type { Message } from "@/types";
import { Badge, Button, Card, Empty, PageTitle, statusTone, Tabs } from "@/components/admin/kit";

type F = "New" | "Replied" | "Closed" | "all";

export default function Messages() {
  const { data, save, toast } = useAdmin();
  const { messages } = data;
  const [f, setF] = useState<F>("New");
  const rows = messages.filter((m) => f === "all" || m.status === f);

  const set = async (m: Message, status: Message["status"]) => {
    if (await save("messages", messages.map((x) => (x.id === m.id ? { ...x, status } : x)), { action: "Message " + status.toLowerCase(), detail: m.name })) toast("Updated");
  };
  const del = async (m: Message) => { if (confirm("Delete this message permanently?") && await save("messages", messages.filter((x) => x.id !== m.id), { action: "Message deleted", detail: m.name })) toast("Deleted"); };
  const wa = (m: Message) => `https://wa.me/${m.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}?text=${encodeURIComponent(`नमस्कार ${m.name}, KokanGhar कडून. `)}`;
  const count = (s: Message["status"]) => messages.filter((m) => m.status === s).length;

  return (
    <>
      <PageTitle title="Messages" sub="Enquiries sent from the website contact form. Reply on WhatsApp or by phone, then mark them replied." />
      <div className="mb-4"><Tabs<F> value={f} onChange={setF} items={[{ id: "New", label: "New", count: count("New") }, { id: "Replied", label: "Replied", count: count("Replied") }, { id: "Closed", label: "Closed", count: count("Closed") }, { id: "all", label: "All", count: messages.length }]} /></div>
      {rows.length === 0 ? <Card><Empty title={f === "New" ? "No new messages" : "Nothing here"} text="Enquiries from the website will show up here." /></Card> : (
        <div className="space-y-3">
          {rows.map((m) => (
            <Card key={m.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="font-semibold">{m.name} <span className="font-normal text-muted">· {m.phone}</span></p><p className="text-xs text-muted">{fmtDateTime(m.at)}</p></div>
                <Badge tone={statusTone(m.status)}>{m.status}</Badge>
              </div>
              <p className="mt-3 whitespace-pre-wrap">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button small onClick={() => { window.open(wa(m), "_blank"); if (m.status === "New") set(m, "Replied"); }}>Reply on WhatsApp</Button>
                <a href={`tel:${m.phone}`} className="inline-flex items-center rounded-md border border-[#d9d3c8] px-3 py-1.5 text-sm font-semibold hover:bg-stone-50">Call</a>
                {m.status !== "Replied" && <Button small variant="secondary" onClick={() => set(m, "Replied")}>Mark replied</Button>}
                {m.status !== "Closed" && <Button small variant="secondary" onClick={() => set(m, "Closed")}>Close</Button>}
                <Button small variant="ghost" onClick={() => del(m)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
