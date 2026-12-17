import { db } from "../services/db.js";
import { getSettings } from "../services/settings.js";
import { getPricing } from "../services/pricing.js";
import { guestCount } from "../services/guests.js";

// Public data the website needs: blocked dates, guests already booked per date,
// admin-set prices and the currently active host.
export async function getAvailability(_req, res) {
  const st = await getSettings();
  const counts = {};
  for (const b of await db.get("bookings")) {
    if (b.status === "Cancelled") continue;
    counts[b.date] = (counts[b.date] || 0) + guestCount(b);
  }
  const pricing = await getPricing();
  const host = (await db.get("hosts")).find((h) => h.active) || null;
  res.json({ blocked: await db.get("blocked"), counts, prices: Object.fromEntries(Object.entries(pricing.packages).map(([id, r]) => [id, r.adult])), pricing, host, maxGuestsPerDay: st.maxGuestsPerDay, bookingsOpen: st.bookingsOpen !== false,
    contact: { businessName: st.businessName, phone: st.phone, whatsapp: st.whatsapp, email: st.email, address: st.address } });
}
