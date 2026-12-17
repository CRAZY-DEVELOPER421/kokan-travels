import { db } from "../services/db.js";
import { getSettings } from "../services/settings.js";
import { guestCount } from "../services/guests.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

// Public: create a booking from the website wizard.
export async function createBooking(req, res) {
  const b = req.body || {};
  if (!b.id || !b.name || !b.phone || !b.email || !b.date) throw fail(400, "Missing booking details.");
  for (const k of ["adults", "children", "seniors"]) {
    if (b[k] !== undefined && !(Number.isInteger(b[k]) && b[k] >= 0 && b[k] <= 60)) throw fail(400, "Invalid guest numbers.");
  }
  const guests = guestCount(b);
  if (guests < 1) throw fail(400, "At least one guest is required.");

  const settings = await getSettings();
  if (settings.bookingsOpen === false) throw fail(503, "Bookings are paused right now. Please contact us on WhatsApp.");
  const bookings = await db.get("bookings");
  if (bookings.some((x) => x.id === b.id)) throw fail(409, "Duplicate booking id.");
  if ((await db.get("blocked")).includes(b.date)) throw fail(409, "This date is fully booked. Please pick another.");
  const booked = bookings
    .filter((x) => x.date === b.date && x.status !== "Cancelled")
    .reduce((s, x) => s + guestCount(x), 0);
  const left = settings.maxGuestsPerDay - booked;
  if (guests > left) throw fail(409, `Only ${left} spots left on this date. Please reduce guests or change the date.`);

  await db.set("bookings", [b, ...bookings]);
  res.status(201).json(b);
}

// Admin
export const listBookings = async (_req, res) => res.json(await db.get("bookings"));
export async function replaceBookings(req, res) {
  if (!Array.isArray(req.body)) throw fail(400, "Expected an array.");
  res.json(await db.set("bookings", req.body));
}
