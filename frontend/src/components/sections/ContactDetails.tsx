"use client";

import type { ReactNode } from "react";
import { useStore } from "@/context/store";
import { waLink } from "@/data/data";

const I = (d: string) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
const ICONS = {
  chat: I("M4 5h16v11H8l-4 4V5z"),
  phone: I("M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z"),
  mail: I("M3 6h18v12H3V6zm0 0l9 7 9-7"),
  pin: I("M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"),
};

function Row({ icon, label, value, href, external }: { icon: ReactNode; label: string; value: string; href?: string; external?: boolean }) {
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-laterite/10 text-laterite">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-[0.14em] text-soil/55">{label}</span>
        <span className="block font-semibold text-[1.02rem] break-words">{value}</span>
      </span>
    </>
  );
  const cls = "flex items-center gap-4 rounded-md border border-soil/12 bg-white p-4";
  return href ? (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={`${cls} hover:border-laterite/60 transition-colors`}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function ContactDetails() {
  const { contact } = useStore();
  return (
    <div>
      <p className="text-[0.78rem] uppercase tracking-[0.2em] font-semibold text-laterite">Reach us directly</p>
      <h2 className="font-mr mt-3 text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.35]">थेट संपर्क</h2>
      <p className="mt-3 text-soil/70 leading-relaxed max-w-md">WhatsApp is the quickest way to reach us. We reply within a few hours, every day.</p>

      <div className="mt-7 space-y-3">
        <Row icon={ICONS.chat} label="WhatsApp" value="Chat with us" href={waLink("नमस्कार KokanGhar!")} external />
        {contact.phone && <Row icon={ICONS.phone} label="Phone" value={contact.phone} href={`tel:${contact.phone}`} />}
        {contact.email && <Row icon={ICONS.mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />}
        <Row icon={ICONS.pin} label="Location" value={contact.address || "Konkan, Maharashtra"} />
      </div>

      <div className="mt-8 rounded-md bg-soil-deep text-cream p-6">
        <p className="font-semibold">Before you write</p>
        <ul className="mt-3 space-y-2 text-sm text-cream/80">
          <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Have your preferred dates and the number of guests ready.</li>
          <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />Mention food choices and any allergies.</li>
          <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />For an existing booking, keep your booking ID handy.</li>
        </ul>
      </div>
    </div>
  );
}
