import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient } from "mongodb";
import { env } from "../config/env.js";
import { DEFAULT_PRICING } from "./pricingDefaults.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(__dirname, "../data/db.json");
const GALLERY_SEED = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../data/gallerySeed.json"), "utf8"));

// Initial data = exactly what the original site started with.
export const SEED = {
  bookings: [],
  blocked: [],
  prices: {},
  gallery: GALLERY_SEED,
  images: {},
  pricing: DEFAULT_PRICING,
  reviews: [],
  messages: [],
  activity: [],
  settings: { businessName: "KokanGhar", phone: "", whatsapp: "", email: "", address: "Konkan, Maharashtra", maxGuestsPerDay: 14, depositPercent: 30, bookingsOpen: true },
  hosts: [
    { id: "h1", name: "सावंत कुटुंब", place: "Tulas", rooms: 3, phone: "+91 98XXXXXX01", active: true },
    { id: "h2", name: "परब कुटुंब", place: "Vengurla", rooms: 2, phone: "+91 98XXXXXX02", active: true },
    { id: "h3", name: "गावकर कुटुंब", place: "Redi", rooms: 2, phone: "+91 98XXXXXX03", active: false },
  ],
};

/* ---------- JSON file driver (used when MONGODB_URI is not set) ---------- */
function fileDriver() {
  const load = () => {
    try {
      return { ...structuredClone(SEED), ...JSON.parse(fs.readFileSync(FILE, "utf8")) };
    } catch {
      return structuredClone(SEED);
    }
  };
  return {
    name: "json-file",
    get: async (key) => load()[key],
    set: async (key, value) => {
      const all = load();
      all[key] = value;
      fs.mkdirSync(path.dirname(FILE), { recursive: true });
      const tmp = FILE + ".tmp";
      fs.writeFileSync(tmp, JSON.stringify(all, null, 2));
      fs.renameSync(tmp, FILE);
      return value;
    },
  };
}

/* ---------- MongoDB driver: one document per key in the "store" collection ---------- */
function mongoDriver(uri) {
  let colPromise;
  const col = () =>
    (colPromise ??= (async () => {
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
      await client.connect();
      const c = client.db(env.mongoDbName).collection("store");
      // seed missing keys once
      for (const [k, v] of Object.entries(SEED)) {
        await c.updateOne({ _id: k }, { $setOnInsert: { value: v } }, { upsert: true });
      }
      console.log("MongoDB connected");
      return c;
    })());
  return {
    name: "mongodb",
    get: async (key) => (await (await col()).findOne({ _id: key }))?.value ?? structuredClone(SEED[key]),
    set: async (key, value) => {
      await (await col()).updateOne({ _id: key }, { $set: { value } }, { upsert: true });
      return value;
    },
  };
}

export const db = env.mongoUri ? mongoDriver(env.mongoUri) : fileDriver();
