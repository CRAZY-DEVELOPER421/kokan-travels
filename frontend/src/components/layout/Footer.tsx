"use client";

import { ADMIN_URL } from "@/lib/api";

export default function Footer() {
  return (
    <footer id="contact" className="bg-soil-deep text-cream py-6">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10 flex flex-wrap justify-between gap-3 text-sm text-cream/50">
        <p>© {new Date().getFullYear()} KokanGhar</p>
        <a href={ADMIN_URL} className="hover:text-cream">Host / admin login</a>
      </div>
    </footer>
  );
}
