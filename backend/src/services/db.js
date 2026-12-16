import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(__dirname, "../data/db.json");

// Initial data = exactly what the original site started with.
const SEED = {
  bookings: [],
  blocked: [],
  prices: {},
  hosts: [
    { id: "h1", name: "सावंत कुटुंब", place: "Tulas", rooms: 3, phone: "+91 98XXXXXX01", active: true },
    { id: "h2", name: "परब कुटुंब", place: "Vengurla", rooms: 2, phone: "+91 98XXXXXX02", active: true },
    { id: "h3", name: "गावकर कुटुंब", place: "Redi", rooms: 2, phone: "+91 98XXXXXX03", active: false },
  ],
};

function load() {
  try {
    return { ...SEED, ...JSON.parse(fs.readFileSync(FILE, "utf8")) };
  } catch {
    return structuredClone(SEED);
  }
}

function save(db) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, FILE);
}

export const db = {
  get: (key) => load()[key],
  set: (key, value) => {
    const all = load();
    all[key] = value;
    save(all);
    return value;
  },
};
