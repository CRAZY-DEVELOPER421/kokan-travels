import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

// One shared .env at the project root (kokanghar-travels/.env)
const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(here, "../../../.env") });

export const env = {
  port: Number(process.env.PORT) || 5000,
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:3001")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  mongoUri: process.env.MONGODB_URI || "",
  mongoDbName: process.env.MONGODB_DB || "kokanghar",
  adminPassword: process.env.ADMIN_PASSWORD || "kokan2026",
  tokenSecret: process.env.TOKEN_SECRET || "change-me-kokanghar-secret",
};

// Same capacity rule as the original site: max guests per start date.
export const MAX_GUESTS_PER_DAY = 14;
