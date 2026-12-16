import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";
import { login } from "../controllers/authController.js";
import { getAvailability } from "../controllers/availabilityController.js";
import { createBooking, listBookings, replaceBookings } from "../controllers/bookingController.js";
import { blocked, hosts, prices } from "../controllers/settingsController.js";

const r = Router();

r.get("/health", (_req, res) => res.json({ ok: true }));

// public (website)
r.get("/availability", getAvailability);
r.post("/bookings", createBooking);

// admin panel
r.post("/admin/login", login);
r.get("/admin/bookings", requireAdmin, listBookings);
r.put("/admin/bookings", requireAdmin, replaceBookings);
r.get("/admin/blocked", requireAdmin, blocked.get);
r.put("/admin/blocked", requireAdmin, blocked.put);
r.get("/admin/prices", requireAdmin, prices.get);
r.put("/admin/prices", requireAdmin, prices.put);
r.get("/admin/hosts", requireAdmin, hosts.get);
r.put("/admin/hosts", requireAdmin, hosts.put);

export default r;
