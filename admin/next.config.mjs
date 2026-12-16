import path from "node:path";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";

// Load the single shared .env from the project root
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
nextEnv.loadEnvConfig(root);

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
};
export default nextConfig;
