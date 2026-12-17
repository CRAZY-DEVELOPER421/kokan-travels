import crypto from "node:crypto";
import { db } from "../services/db.js";
import { validatePricing } from "../services/pricing.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

// Collections the admin panel may read / replace as a whole.
const SHAPES = {
  gallery: Array.isArray,
  pricing: (v) => validatePricing(v) === "",
  images: (v) => v && typeof v === "object" && !Array.isArray(v) && Object.values(v).every((x) => typeof x === "string"),
  reviews: Array.isArray,
  messages: Array.isArray,
  settings: (v) => v && typeof v === "object" && !Array.isArray(v),
};
const key = (req) => {
  if (!(req.params.key in SHAPES)) throw fail(404, "Unknown collection.");
  return req.params.key;
};

export const getData = async (req, res) => res.json(await db.get(key(req)));
export async function putData(req, res) {
  const k = key(req);
  if (!SHAPES[k](req.body)) throw fail(400, k === "pricing" ? validatePricing(req.body) : "Invalid data for " + k + ".");
  res.json(await db.set(k, req.body));
}

// Activity log: the server appends, so entries cannot be rewritten from the browser.
export const listActivity = async (_req, res) => res.json(await db.get("activity"));
export async function addActivity(req, res) {
  const { action, detail } = req.body || {};
  if (!action || typeof action !== "string") throw fail(400, "Missing action.");
  const entry = { id: crypto.randomUUID(), at: new Date().toISOString(), action: action.slice(0, 80), detail: String(detail ?? "").slice(0, 300) };
  const list = await db.get("activity");
  await db.set("activity", [entry, ...list].slice(0, 500));
  res.status(201).json(entry);
}

// Public: contact / enquiry form on the website.
export async function createInquiry(req, res) {
  const { name, phone, message } = req.body || {};
  const clean = (v, n) => String(v ?? "").trim().slice(0, n);
  const m = { id: crypto.randomUUID(), at: new Date().toISOString(), name: clean(name, 80), phone: clean(phone, 20), message: clean(message, 1000), status: "New" };
  if (!m.name || m.phone.length < 7 || !m.message) throw fail(400, "Please fill name, phone and message.");
  const list = await db.get("messages");
  await db.set("messages", [m, ...list].slice(0, 1000));
  res.status(201).json({ ok: true });
}

// Public: approved reviews only.
export async function publicReviews(_req, res) {
  res.json((await db.get("reviews")).filter((r) => r.approved));
}

// Public: gallery photos marked visible.
export async function publicGallery(_req, res) {
  res.json((await db.get("gallery")).filter((g) => g.visible !== false));
}

// Public: site image overrides (slot -> url). Empty object means "use the built-in defaults".
export async function publicImages(_req, res) {
  res.json((await db.get("images")) ?? {});
}
