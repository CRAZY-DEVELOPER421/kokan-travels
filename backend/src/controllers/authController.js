import { env } from "../config/env.js";
import { createToken } from "../utils/token.js";

export function login(req, res) {
  if (req.body?.password !== env.adminPassword) return res.status(401).json({ error: "Incorrect password." });
  res.json({ token: createToken() });
}
