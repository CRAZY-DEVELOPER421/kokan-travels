"use client";

import { useState } from "react";
import { useAdmin } from "@/lib/store";
import { fmtDateTime } from "@/lib/utils";
import { Card, Empty, PageTitle, Table } from "@/components/admin/kit";

export default function ActivityPage() {
  const { data } = useAdmin();
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const rows = data.activity.filter((a) => !s || (a.action + " " + a.detail).toLowerCase().includes(s));
  return (
    <>
      <PageTitle title="Activity log" sub="A record of every change made from this admin panel. The server writes entries, so they cannot be edited. Showing the latest 500." />
      <Card pad={false}>
        <div className="p-4 border-b border-line"><input className="field sm:!w-80" placeholder="Search activity…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search activity" /></div>
        {rows.length === 0 ? <Empty title="No activity yet" text="Changes you make will be listed here." /> : (
          <Table head={["When", "Action", "Details"]} min={560}>
            {rows.map((a) => (
              <tr key={a.id}><td className="whitespace-nowrap text-muted">{fmtDateTime(a.at)}</td><td className="font-semibold whitespace-nowrap">{a.action}</td><td>{a.detail}</td></tr>
            ))}
          </Table>
        )}
      </Card>
    </>
  );
}
