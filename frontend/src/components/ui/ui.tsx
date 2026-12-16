"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* ---------------- Logo ---------------- */
export function LogoMark({ size = 40, light = false }: { size?: number; light?: boolean }) {
  const roof = "#b4482b";
  const wall = light ? "#f7f0e3" : "#3a2216";
  const leaf = light ? "#9bc19c" : "#2f4b34";
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="23" stroke={wall} strokeOpacity=".25" />
      {/* palm */}
      <path d="M34 40 C35 32 33 26 31 20" stroke={wall} strokeWidth="2" strokeLinecap="round" />
      <path d="M31 20 C26 15 20 16 17 19 M31 20 C34 13 40 12 43 15 M31 20 C29 12 33 8 36 7 M31 20 C37 19 41 22 42 26" stroke={leaf} strokeWidth="2.2" strokeLinecap="round" />
      {/* house */}
      <path d="M5 27 L19 14 L33 27 Z" fill={roof} />
      <path d="M10 25 L28 25 M13 22 L25 22 M16 19 L22 19" stroke="#f7f0e3" strokeOpacity=".45" strokeWidth="1" />
      <rect x="9" y="27" width="20" height="12" fill={wall} />
      <rect x="16" y="31" width="6" height="8" rx="3" fill="#f7f0e3" />
      <path d="M4 40 H44" stroke={wall} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark light={light} />
      <span className={`font-serif text-[1.65rem] leading-none tracking-tight font-semibold ${light ? "text-cream" : "text-soil"}`}>
        Kokan<span className={`italic ${light ? "text-[#f0a07f]" : "text-laterite"}`}>Ghar</span>
      </span>
    </span>
  );
}

/* ---------------- Reveal helpers ---------------- */
export function Reveal({
  children, delay = 0, y = 16, className = "", as = "div", style,
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "p" | "li" | "span"; style?: CSSProperties }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </M>
  );
}

/** Masked line-by-line text reveal (good for Marathi headings) */
export function LineReveal({
  lines, className = "", delay = 0, as: Tag = "h2",
}: { lines: ReactNode[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" | "p" }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.18em] -mb-[0.18em] pt-[0.1em] -mt-[0.1em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`font-sans text-[0.78rem] uppercase tracking-[0.2em] font-semibold flex items-center gap-3 ${light ? "text-gold" : "text-laterite"}`}>
      <span className={`h-px w-8 ${light ? "bg-gold" : "bg-laterite"}`} />
      {children}
    </p>
  );
}

export function Btn({
  children, onClick, href, variant = "primary", className = "", type = "button", disabled,
}: {
  children: ReactNode; onClick?: () => void; href?: string; className?: string; disabled?: boolean;
  variant?: "primary" | "ghost" | "light" | "dark" | "outline"; type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 font-sans font-semibold text-[0.95rem] transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap";
  const v = {
    primary: "bg-laterite text-cream hover:bg-laterite-dark",
    dark: "bg-soil text-cream hover:bg-soil-deep",
    light: "bg-cream text-soil hover:bg-white",
    ghost: "border border-cream/60 text-cream hover:bg-cream/15",
    outline: "border border-soil/40 text-soil hover:bg-soil hover:text-cream",
  }[variant];
  const cls = `${base} ${v} ${className}`;
  if (href)
    return (
      <a href={href} onClick={onClick} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {children}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}

/* ---------------- Ambient decoration ---------------- */
export function Leaf({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 40" className={className} style={style} aria-hidden>
      <path d="M12 1 C21 10 21 28 12 39 C3 28 3 10 12 1Z" fill="currentColor" />
      <path d="M12 6 V36" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
    </svg>
  );
}

export function FloatingLeaves({ count = 9, tone = "text-forest/60" }: { count?: number; tone?: string }) {
  const leaves = useRef(
    Array.from({ length: count }, (_, i) => ({
      left: (i * 97 + 13) % 100,
      delay: -((i * 3.7) % 24),
      dur: 20 + ((i * 5) % 14),
      size: 10 + ((i * 7) % 12),
    }))
  ).current;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {leaves.map((l, i) => (
        <Leaf
          key={i}
          className={`absolute top-0 ${tone}`}
          style={{
            left: `${l.left}%`,
            width: l.size,
            animation: `leaffall ${l.dur}s linear ${l.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/** Stylised coconut palm silhouette, sways gently */
export function Palm({ className = "", color = "#12210f", flip = false }: { className?: string; color?: string; flip?: boolean }) {
  const fronds = [-160, -130, -100, -70, -40, -15, 15, 40];
  return (
    <svg viewBox="0 0 300 600" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d="M150 600 C160 470 140 360 170 230" stroke={color} strokeWidth="11" strokeLinecap="round" fill="none" />
      <g className="animate-sway" style={{ transformOrigin: "170px 230px", transformBox: "view-box" as never }}>
        {fronds.map((a, i) => (
          <g key={i} transform={`translate(170 230) rotate(${a})`}>
            <path d="M0 0 C40 -34 90 -28 135 18 C95 -6 45 -6 0 0Z" fill={color} />
          </g>
        ))}
        <circle cx="168" cy="238" r="6" fill={color} />
        <circle cx="178" cy="240" r="6" fill={color} />
      </g>
    </svg>
  );
}

export function Birds({ className = "" }: { className?: string }) {
  const birds = [
    { top: "14%", dur: 42, delay: -4, s: 1 },
    { top: "20%", dur: 52, delay: -20, s: 0.7 },
    { top: "11%", dur: 60, delay: -34, s: 0.55 },
  ];
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {birds.map((b, i) => (
        <div key={i} className="absolute left-0" style={{ top: b.top, animation: `fly ${b.dur}s linear ${b.delay}s infinite` }}>
          <svg width={34 * b.s} height={14 * b.s} viewBox="0 0 34 14" style={{ animation: "flap 0.9s ease-in-out infinite" }}>
            <path d="M1 9 Q9 0 17 8 Q25 0 33 9" stroke="#1d1209" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function Waves({ color = "#f7f0e3", className = "" }: { color?: string; className?: string }) {
  const path = "M0 30 Q75 0 150 30 T300 30 T450 30 T600 30 T750 30 T900 30 T1050 30 T1200 30 V60 H0Z";
  return (
    <div className={`overflow-hidden leading-none ${className}`} aria-hidden>
      <div className="flex w-[200%] animate-wave" style={{ animationDuration: "18s" }}>
        {[0, 1].map((i) => (
          <svg key={i} viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-1/2 h-10 md:h-14 block">
            <path d={path} fill={color} />
          </svg>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Intro gate ---------------- */
export function Intro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1 } : { opacity: 0, pointerEvents: "none" }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-soil-deep flex flex-col items-center justify-center text-cream"
      style={{ pointerEvents: show ? "auto" : "none" }}
    >
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}>
        <Logo light />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="font-mr text-xl mt-5 text-sand"
      >
        कोकण आपलंच आहे.
      </motion.p>
      <motion.div className="mt-8 h-px bg-laterite" initial={{ width: 0 }} animate={{ width: 140 }} transition={{ delay: 0.4, duration: 1.6 }} />
    </motion.div>
  );
}

/* ---------------- Ocean sound (WebAudio, no asset) ---------------- */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ref = useRef<{ ctx: AudioContext; gain: GainNode; lfo: OscillatorNode } | null>(null);

  const toggle = () => {
    if (!ref.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      const len = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 650;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.12;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      lfo.start();
      ref.current = { ctx, gain, lfo };
    }
    const { ctx, gain } = ref.current;
    if (!on) {
      ctx.resume();
      gain.gain.setTargetAtTime(0.22, ctx.currentTime, 0.8);
    } else {
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    }
    setOn(!on);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle sea sound"
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-soil/90 text-cream pl-3 pr-4 py-2 text-sm font-medium backdrop-blur hover:bg-soil transition cursor-pointer shadow-lg"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M4 10v4h4l5 4V6L8 10H4z" />{on && <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" />}</svg>
      <span className="hidden sm:inline">{on ? "समुद्राचा आवाज चालू" : "समुद्राचा आवाज ऐका"}</span>
    </button>
  );
}
