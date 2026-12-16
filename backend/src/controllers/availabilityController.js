import { db } from "../services/db.js";
import { getSettings } from "../services/settings.js";

// Public data the website needs: blocked dates, guests already booked per date,
// admin-set prices and the currently active host.
export async function getAvailability(_req, res) {
  const st = await getSettings();
  const counts = {};
  for (const b of await db.get("bookings")) {
    if (b.status === "Cancelled") continue;
    counts[b.date] = (counts[b.date] || 0) + b.adults + b.children;
  }
  const host = (await db.get("hosts")).find((h) => h.active) || null;
  res.json({ blocked: await db.get("blocked"), counts, prices: await db.get("prices"), host, maxGuestsPerDay: st.maxGuestsPerDay, bookingsOpen: st.bookingsOpen !== false,
    contact: { businessName: st.businessName, phone: st.phone, whatsapp: st.whatsapp, email: st.email, address: st.address } });
}
