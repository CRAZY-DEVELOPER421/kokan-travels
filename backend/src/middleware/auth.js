import { verifyToken } from "../utils/token.js";

export function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!verifyToken(token)) return res.status(401).json({ error: "Unauthorized" });
  next();
}
