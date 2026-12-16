"use client";

import { Agentation } from "agentation";

/** UI annotation toolbar, development only. Never rendered in production builds. */
export default function DevTools() {
  if (process.env.NODE_ENV !== "development") return null;
  return <Agentation />;
}
