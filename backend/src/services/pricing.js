import { db } from "./db.js";
import { DEFAULT_PRICING } from "./pricingDefaults.js";


const isMoney = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 1_000_000;

/** Returns an error message, or "" when the pricing document is valid. */
export function validatePricing(p) {
  if (!p || typeof p !== "object" || Array.isArray(p)) return "Pricing must be an object.";
  if (!p.packages || typeof p.packages !== "object" || Array.isArray(p.packages)) return "Missing package prices.";
  for (const [id, r] of Object.entries(p.packages)) {
    if (!r || !isMoney(r.adult) || !isMoney(r.senior) || !isMoney(r.child)) return `Invalid prices for "${id}".`;
  }
  if (!Array.isArray(p.groups)) return "Groups must be a list.";
  if (p.groups.length > 50) return "Too many group packages.";
  const seen = new Set();
  for (const g of p.groups) {
    if (!g || typeof g.id !== "string" || !g.id || seen.has(g.id)) return "Each group needs a unique id.";
    seen.add(g.id);
    if (typeof g.pkg !== "string" || !(g.pkg in p.packages)) return `Group "${g.name}" points to an unknown package.`;
    if (typeof g.name !== "string" || !g.name.trim() || g.name.length > 60) return "Each group needs a name (max 60 characters).";
    if (!Number.isInteger(g.size) || g.size < 2 || g.size > 60) return `Group "${g.name}": size must be between 2 and 60.`;
    if (!isMoney(g.price)) return `Group "${g.name}": invalid price.`;
    if (typeof g.childrenFree !== "boolean") return `Group "${g.name}": childrenFree must be true or false.`;
  }
  return "";
}

/** Stored pricing merged over the defaults, so a missing package never breaks the site. */
export async function getPricing() {
  const stored = (await db.get("pricing")) || {};
  return {
    packages: { ...DEFAULT_PRICING.packages, ...(stored.packages || {}) },
    groups: Array.isArray(stored.groups) ? stored.groups : DEFAULT_PRICING.groups,
  };
}
