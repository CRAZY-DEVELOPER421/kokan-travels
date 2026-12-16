import { Router } from "express";
import { requireAdmin } from "../middleware/auth.js";
import { login } from "../controllers/authController.js";
import { getAvailability } from "../controllers/availabilityController.js";
import { createBooking, listBookings, replaceBookings } from "../controllers/bookingController.js";
import { addActivity, createInquiry, getData, listActivity, publicGallery, publicImages, publicReviews, putData } from "../controllers/adminDataController.js";
import { blocked, hosts, prices } from "../controllers/settingsController.js";

const r = Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

r.get("/health", (_req, res) => res.json({ ok: true }));

// public (website)
r.get("/availability", wrap(getAvailability));
r.post("/bookings", wrap(createBooking));
r.post("/inquiries", wrap(createInquiry));
r.get("/reviews", wrap(publicReviews));
r.get("/gallery", wrap(publicGallery));
r.get("/images", wrap(publicImages));

// admin panel
r.post("/admin/login", login);
r.get("/admin/bookings", requireAdmin, wrap(listBookings));
r.put("/admin/bookings", requireAdmin, wrap(replaceBookings));
r.get("/admin/blocked", requireAdmin, wrap(blocked.get));
r.put("/admin/blocked", requireAdmin, wrap(blocked.put));
r.get("/admin/prices", requireAdmin, wrap(prices.get));
r.put("/admin/prices", requireAdmin, wrap(prices.put));
r.get("/admin/hosts", requireAdmin, wrap(hosts.get));
r.put("/admin/hosts", requireAdmin, wrap(hosts.put));
r.get("/admin/activity", requireAdmin, wrap(listActivity));
r.post("/admin/activity", requireAdmin, wrap(addActivity));
r.get("/admin/data/:key", requireAdmin, wrap(getData));
r.put("/admin/data/:key", requireAdmin, wrap(putData));

export default r;
