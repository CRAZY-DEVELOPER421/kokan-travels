"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV } from "@/data/data";
import { useStore } from "@/context/store";
import { Btn, Logo } from "@/components/ui/ui";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { openBooking } = useStore();

  useEffect(() => {
    const h = () => setSolid(window.scrollY > 50);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solid ? "bg-soil/95 backdrop-blur-md shadow-[0_6px_30px_-12px_rgba(0,0,0,.6)] py-2.5" : "bg-gradient-to-b from-black/45 to-transparent py-4"
        }`}
      >
        <div className="mx-auto max-w-[1500px] px-5 lg:px-8 flex items-center justify-between gap-4">
          <a href="#top" aria-label="KokanGhar home">
            <Logo light />
          </a>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="relative group text-cream/90 hover:text-white text-[0.88rem] font-medium tracking-wide whitespace-nowrap">
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => openBooking()}
              className="hidden 2xl:inline-flex text-cream/90 hover:text-white text-[0.88rem] font-medium underline underline-offset-4 decoration-gold/70 cursor-pointer"
            >
              Book a 3-Day Experience
            </button>
            <Btn href="#planner" className="!py-2.5 !px-5 !text-[0.88rem]">
              Plan My Konkan
            </Btn>
          </div>

          <button
            className="lg:hidden text-cream p-2 -mr-2 cursor-pointer"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 8h20M4 14h20M4 20h14" />
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[70] bg-soil-deep text-cream flex flex-col px-7 py-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 -mr-2 cursor-pointer">
                <svg width="28" height="28" viewBox="0 0 28 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l16 16M22 6L6 22" />
                </svg>
              </button>
            </div>
            <nav className="mt-10 flex flex-col">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                  className="font-serif text-4xl py-2.5 border-b border-cream/10 hover:text-gold transition-colors"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <Btn href="#planner" onClick={() => setOpen(false)}>Plan My Konkan</Btn>
              <Btn variant="ghost" onClick={() => { setOpen(false); openBooking(); }}>Book a 3-Day Experience</Btn>
            </div>
            <p className="mt-auto pt-10 font-mr text-sand text-lg">कोकण आपलंच आहे. ❤️</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
