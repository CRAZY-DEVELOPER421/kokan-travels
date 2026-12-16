import crypto from "node:crypto";
import { env } from "../config/env.js";

const sign = (payload) => crypto.createHmac("sha256", env.tokenSecret).update(payload).digest("hex");

export function createToken(hours = 12) {
  const exp = String(Date.now() + hours * 3600 * 1000);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token = "") {
  const [exp, sig] = token.split(".");
  if (!exp || !sig) return false;
  const good = sign(exp);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return false;
  return Number(exp) > Date.now();
}
