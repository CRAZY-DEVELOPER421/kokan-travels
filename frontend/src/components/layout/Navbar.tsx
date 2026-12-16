"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/data";
import { useStore } from "@/context/store";
import { Logo } from "@/components/ui/ui";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openBooking } = useStore();
  const pathname = usePathname();
  const solid = scrolled || open;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solid ? "bg-soil-deep/95 backdrop-blur border-b border-cream/10" : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8 h-[68px] flex items-center justify-between gap-6">
        <Link href="/" aria-label="KokanGhar home">
          <Logo light />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`text-[0.92rem] font-medium py-1 border-b-2 transition-colors ${
                active(n.href) ? "text-white border-gold" : "text-cream/80 border-transparent hover:text-white"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => openBooking()}
          className="hidden lg:inline-flex items-center rounded-md bg-laterite px-5 py-2.5 text-[0.92rem] font-semibold text-cream hover:bg-laterite-dark transition-colors cursor-pointer"
        >
          Book Now
        </button>

        <button
          className="lg:hidden text-cream p-2 -mr-2 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l16 16M22 6L6 22" /> : <path d="M4 8h20M4 14h20M4 20h20" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-soil-deep text-cream overflow-y-auto px-6 pb-8">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`py-4 text-xl border-b border-cream/10 ${active(n.href) ? "text-gold" : ""}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            onClick={() => { setOpen(false); openBooking(); }}
            className="mt-8 w-full rounded-md bg-laterite py-3.5 font-semibold cursor-pointer"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
