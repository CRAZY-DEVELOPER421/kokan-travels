import { db } from "./db.js";
import { MAX_GUESTS_PER_DAY } from "../config/env.js";

export async function getSettings() {
  const s = (await db.get("settings")) || {};
  return { ...s, maxGuestsPerDay: Number(s.maxGuestsPerDay) || MAX_GUESTS_PER_DAY };
}
