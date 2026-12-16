import { db } from "../services/db.js";

const fail = (status, message) => Object.assign(new Error(message), { status });

// Admin: blocked dates, prices and hosts are simple "get / replace" resources,
// mirroring the original saveBlocked / savePrices / saveHosts helpers.
const resource = (key, isValid, msg) => ({
  get: async (_req, res) => res.json(await db.get(key)),
  put: async (req, res) => {
    if (!isValid(req.body)) throw fail(400, msg);
    res.json(await db.set(key, req.body));
  },
});

export const blocked = resource("blocked", Array.isArray, "Expected an array of dates.");
export const prices = resource("prices", (v) => v && typeof v === "object" && !Array.isArray(v), "Expected an object.");
export const hosts = resource("hosts", Array.isArray, "Expected an array of hosts.");
