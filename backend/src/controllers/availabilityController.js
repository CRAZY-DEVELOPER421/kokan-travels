import { db } from "../services/db.js";
import { MAX_GUESTS_PER_DAY } from "../config/env.js";

// Public data the website needs: blocked dates, guests already booked per date,
// admin-set prices and the currently active host.
export function getAvailability(_req, res) {
  const counts = {};
  for (const b of db.get("bookings")) {
    if (b.status === "Cancelled") continue;
    counts[b.date] = (counts[b.date] || 0) + b.adults + b.children;
  }
  const host = db.get("hosts").find((h) => h.active) || null;
  res.json({ blocked: db.get("blocked"), counts, prices: db.get("prices"), host, maxGuestsPerDay: MAX_GUESTS_PER_DAY });
}
