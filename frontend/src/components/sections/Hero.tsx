"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { IMG } from "@/data/data";
import { useStore } from "@/context/store";
import { Birds, Btn, FloatingLeaves, Palm } from "@/components/ui/ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { openBooking } = useStore();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textO = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const palmL = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const palmR = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".h-in", { y: 40, opacity: 0, duration: 1.6, ease: "power3.out", stagger: 0.22, delay: 1.9 });
      gsap.from(".h-line", { yPercent: 110, duration: 1.5, ease: "power4.out", stagger: 0.18, delay: 2.0 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-soil-deep text-cream">
      {/* photograph */}
      <motion.div className="absolute inset-0 -top-[6%] -bottom-[6%]" style={{ y: imgY }}>
        <img src={IMG.hero} alt="Traditional Konkan tiled-roof house in the morning with tulsi vrindavan and chai" className="h-full w-full object-cover animate-kenburns" />
      </motion.div>

      {/* light + atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-t from-soil-deep/90 via-soil-deep/20 to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />
      <div
        className="absolute -top-1/4 -left-1/4 w-[120%] h-[140%] mix-blend-screen opacity-40 pointer-events-none"
        style={{ background: "conic-gradient(from 120deg at 85% 0%, transparent 0deg, rgba(255,214,140,.5) 12deg, transparent 26deg, rgba(255,214,140,.3) 38deg, transparent 52deg)", animation: "floaty 12s ease-in-out infinite" }}
      />
      {/* chulha smoke / morning mist */}
      <div className="absolute left-[58%] top-[58%] pointer-events-none">
        {[0, 3, 6].map((d) => (
          <span key={d} className="absolute block h-16 w-16 rounded-full bg-white/40 blur-2xl animate-smoke" style={{ animationDelay: `${d}s` }} />
        ))}
      </div>
      <Birds />
      <FloatingLeaves count={8} tone="text-gold/70" />

      {/* swaying palms in the foreground */}
      <motion.div className="absolute -left-10 bottom-[-6%] w-[44vw] max-w-[520px] opacity-95 pointer-events-none" style={{ x: palmL }}>
        <Palm color="#0f1a0c" className="w-full" />
      </motion.div>
      <motion.div className="absolute -right-12 bottom-[-10%] w-[36vw] max-w-[440px] opacity-90 pointer-events-none" style={{ x: palmR }}>
        <Palm color="#0f1a0c" className="w-full" flip />
      </motion.div>

      {/* copy */}
      <motion.div style={{ y: textY, opacity: textO }} className="relative z-10 h-full mx-auto max-w-[1500px] px-6 lg:px-10 flex flex-col justify-center pt-20">
        <p className="h-in font-sans text-[0.8rem] sm:text-sm tracking-[0.5em] text-gold font-semibold">KOKANGHAR</p>
        <h1 className="font-mr mt-5 text-[clamp(2.7rem,8.2vw,7.2rem)] leading-[1.22] max-w-5xl drop-shadow-[0_4px_30px_rgba(0,0,0,.45)]">
          <span className="block overflow-hidden pb-[0.12em]"><span className="h-line block">कोकण बघायला नाही…</span></span>
          <span className="block overflow-hidden pb-[0.12em]"><span className="h-line block text-[#f2c58a]">जगायला या.</span></span>
        </h1>
        <p className="h-in font-mr mt-6 text-[clamp(1.05rem,2.2vw,1.55rem)] leading-[1.7] text-cream/95 max-w-xl">
          तीन दिवस. एक घर. एक गाव.<br />आणि हजारो कोकणी आठवणी.
        </p>
        <div className="h-in mt-9 flex flex-wrap gap-3.5">
          <Btn href="#planner" className="!text-base !px-8 !py-4">जगायला सुरुवात करा →</Btn>
          <Btn variant="ghost" href="#days" className="!text-base !px-7 !py-4">आमचा 3 दिवसांचा अनुभव पाहा</Btn>
        </div>
        <button onClick={() => openBooking()} className="h-in mt-5 self-start text-sm text-cream/80 hover:text-white underline underline-offset-4 decoration-gold/60 cursor-pointer lg:hidden">
          Book a 3-Day Experience
        </button>
      </motion.div>

      {/* bottom line */}
      <div className="absolute bottom-6 inset-x-0 z-10 px-6 lg:px-10 flex items-end justify-between">
        <p className="h-in font-mr text-lg sm:text-xl text-sand">कोकण आपलंच आहे. ❤️</p>
        <a href="#journey" className="h-in hidden sm:flex flex-col items-center gap-2 text-[0.7rem] tracking-[0.3em] text-cream/70 hover:text-white">
          SCROLL
          <span className="relative h-10 w-px bg-cream/30 overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-4 bg-gold" style={{ animation: "scrolldot 2.2s ease-in-out infinite" }} />
          </span>
        </a>
      </div>
    </section>
  );
}
