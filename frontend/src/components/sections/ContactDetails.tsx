"use client";

import { useStore } from "@/context/store";
import { waLink } from "@/data/data";

export default function ContactDetails() {
  const { contact } = useStore();
  const row = "flex gap-4 py-3 border-b border-soil/10";
  return (
    <div>
      <h2 className="font-mr text-2xl mb-5">थेट संपर्क</h2>
      <div>
        <p className={row}><span className="w-24 text-soil/55">WhatsApp</span><a className="font-semibold underline" href={waLink("नमस्कार KokanGhar!")} target="_blank" rel="noreferrer">Chat with us</a></p>
        {contact.phone && <p className={row}><span className="w-24 text-soil/55">Phone</span><a className="font-semibold" href={`tel:${contact.phone}`}>{contact.phone}</a></p>}
        {contact.email && <p className={row}><span className="w-24 text-soil/55">Email</span><a className="font-semibold" href={`mailto:${contact.email}`}>{contact.email}</a></p>}
        <p className={row}><span className="w-24 text-soil/55">Place</span><span>{contact.address || "Konkan, Maharashtra"}</span></p>
      </div>
      <p className="mt-6 text-soil/70 leading-relaxed">We usually reply within a few hours. For bookings already made, please keep your booking ID handy.</p>
    </div>
  );
}
