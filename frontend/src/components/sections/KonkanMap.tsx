"use client";

import { img } from "@/data/data";

import { AnimatePresence, motion, useInView } from "framer-motion";
import gsap from "gsap";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PLACES } from "@/data/data";
import { Btn, Eyebrow, LineReveal, Reveal } from "@/components/ui/ui";

const COAST =
  "M215 0 C228 40 246 70 240 110 C232 150 205 190 210 240 C216 290 232 300 224 340 C216 380 188 400 192 440 C196 480 214 490 200 530 C186 570 170 590 168 620 C166 650 150 670 150 710 C150 760 160 800 150 860";

const seg = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  `M${a.x} ${a.y} C${a.x + (b.x - a.x) * 0.1} ${a.y + (b.y - a.y) * 0.55} ${b.x - (b.x - a.x) * 0.1} ${b.y - (b.y - a.y) * 0.45} ${b.x} ${b.y}`;

function MiniPalm({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C2 -8 1 -14 4 -22" stroke="#6b4a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g transform="translate(4 -22)">
        <animateTransform attributeName="transform" type="rotate" values="-4 4 -22;4 4 -22;-4 4 -22" dur={`${5 + d}s`} repeatCount="indefinite" additive="sum" />
        {[-150, -110, -70, -30, 10, 40].map((a) => (
          <path key={a} d="M0 0 C6 -5 13 -4 18 2 C12 -1 6 -1 0 0Z" fill="#2f4b34" transform={`rotate(${a})`} />
        ))}
      </g>
    </g>
  );
}

export default function KonkanMap() {
  const [sel, setSel] = useState("tulas");
  const [visited, setVisited] = useState(0);
  const [mode, setMode] = useState<"train" | "car">("train");
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, margin: "-20% 0px" });
  const segRefs = useRef<(SVGPathElement | null)[]>([]);
  const trav = useRef<SVGGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const segs = useMemo(() => PLACES.slice(1).map((p, i) => seg(PLACES[i], p)), []);
  const place = PLACES.find((p) => p.id === sel)!;
  const idx = PLACES.findIndex((p) => p.id === sel);

  const build = useCallback(() => {
    tlRef.current?.kill();
    const tl = gsap.timeline({ paused: true });
    setVisited(0);
    setMode("train");
    const first = PLACES[0];
    trav.current?.setAttribute("transform", `translate(${first.x} ${first.y})`);
    segRefs.current.forEach((p, i) => {
      if (!p) return;
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      const o = { t: 0 };
      const dur = i === 0 ? 2.6 : 1.7;
      tl.call(() => setMode(i === 0 ? "train" : "car"));
      const at = tl.duration();
      tl.to(p, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, at);
      tl.to(
        o,
        {
          t: 1, duration: dur, ease: "power1.inOut",
          onUpdate: () => {
            const pt = p.getPointAtLength(o.t * len);
            trav.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
          },
        },
        at
      );
      tl.call(() => setVisited(i + 1));
      tl.to({}, { duration: 0.45 });
    });
    tlRef.current = tl;
    return tl;
  }, []);

  useEffect(() => {
    build();
    return () => {
      tlRef.current?.kill();
    };
  }, [build]);
  useEffect(() => {
    if (inView) tlRef.current?.play();
  }, [inView]);

  const replay = () => {
    const tl = build();
    tl.play();
  };

  return (
    <section id="map" className="relative bg-[#efe2c4] py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none" style={{ backgroundImage: "radial-gradient(#6b4a2e 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="relative mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal className="flex justify-center"><Eyebrow>Konkan Map · नकाशा</Eyebrow></Reveal>
          <LineReveal lines={["“चला… कोकण फिरूया.”"]} className="font-mr mt-5 text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.3]" />
          <Reveal delay={0.2}>
            <p className="mt-4 text-lg text-soil/75">
              <span className="font-mr">Mumbai ते Konkan — आणि मग कोकणाच्या मुळापर्यंत.</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* MAP */}
          <div ref={wrap} className="lg:col-span-7 relative">
            <div className="relative rounded-md border-[3px] border-soil/70 bg-[#f7efd9] shadow-[0_30px_60px_-30px_rgba(58,34,22,.6)] p-1.5">
              <div className="rounded-md overflow-hidden border border-soil/40">
                <svg viewBox="0 0 600 860" className="w-full h-auto block" role="img" aria-label="Illustrated map of the Konkan route from Mumbai to Sawantwadi">
                  <defs>
                    <linearGradient id="sea" x1="0" x2="1">
                      <stop offset="0" stopColor="#8fb3c0" />
                      <stop offset="1" stopColor="#c9dfe0" />
                    </linearGradient>
                    <clipPath id="seaClip">
                      <path d={`${COAST} L0 860 L0 0 Z`} />
                    </clipPath>
                    <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#f2e6c6" />
                      <stop offset="1" stopColor="#e4d3a8" />
                    </linearGradient>
                  </defs>

                  {/* sea */}
                  <path d={`${COAST} L0 860 L0 0 Z`} fill="url(#sea)" />
                  <g clipPath="url(#seaClip)" stroke="#f7f0e3" strokeWidth="1.6" fill="none" opacity="0.75">
                    {[60, 140, 230, 330, 430, 540, 640, 740, 820].map((y, k) => (
                      <path key={y} d={`M-240 ${y} ${Array.from({ length: 14 }, () => "q30 -9 60 0 t60 0").join(" ")}`}>
                        <animateTransform attributeName="transform" type="translate" from="0 0" to={k % 2 ? "-120 0" : "-240 0"} dur={`${9 + k}s`} repeatCount="indefinite" />
                      </path>
                    ))}
                  </g>
                  {/* land */}
                  <path d={`${COAST} L600 860 L600 0 Z`} fill="url(#land)" />
                  <path d={COAST} fill="none" stroke="#b9a273" strokeWidth="5" opacity="0.5" />
                  <path d={COAST} fill="none" stroke="#6b4a2e" strokeWidth="1.5" strokeDasharray="2 4" />

                  {/* green patches: paddy & orchards */}
                  {[[330, 220, 55, 26], [300, 420, 50, 24], [420, 560, 60, 26], [330, 650, 50, 22], [450, 330, 46, 20], [280, 770, 44, 20]].map(([x, y, rx, ry], i) => (
                    <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#9db57f" opacity="0.4" />
                  ))}

                  {/* Sahyadri */}
                  <g fill="#7f9a6a" stroke="#4d6a45" strokeWidth="1">
                    {Array.from({ length: 21 }, (_, k) => {
                      const y = 30 + k * 40;
                      const x = 545 + Math.sin(k * 1.3) * 16;
                      return <path key={k} d={`M${x - 26} ${y + 24} L${x} ${y - 14} L${x + 26} ${y + 24}Z`} opacity={0.85} />;
                    })}
                  </g>
                  <text x="556" y="430" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="16" fill="#3f5a38" transform="rotate(90 556 430)" textAnchor="middle" opacity="0.85">सह्याद्री</text>

                  {/* river lines */}
                  {["M530 120 C470 150 400 140 330 190 C290 215 250 190 238 125", "M520 500 C440 520 380 470 330 500 C290 520 250 490 220 480", "M510 700 C450 690 400 740 330 720 C270 705 220 690 190 670"].map((d, i) => (
                    <path key={i} d={d} fill="none" stroke="#9cc0c8" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
                  ))}

                  {/* decorative palms along the coast */}
                  {[[246, 150], [214, 214], [232, 300], [196, 400], [206, 510], [176, 590], [160, 690], [158, 790], [222, 440]].map(([x, y], i) => (
                    <MiniPalm key={i} x={x + 8} y={y} s={0.9 + (i % 3) * 0.15} d={i % 4} />
                  ))}
                  {[[420, 180], [470, 420], [445, 520], [320, 800], [490, 780]].map(([x, y], i) => (
                    <MiniPalm key={i} x={x} y={y} s={0.8} d={i} />
                  ))}

                  {/* fishing boat */}
                  <g transform="translate(60 500)">
                    <g>
                      <animateMotion path="M0 0 q20 -8 40 0 t40 0 t-40 0 t-40 0" dur="14s" repeatCount="indefinite" />
                      <path d="M-14 0 H14 L10 7 H-10Z" fill="#6b4a2e" />
                      <path d="M0 0 V-18 L12 -4Z" fill="#f7f0e3" />
                    </g>
                  </g>
                  <g transform="translate(50 650) scale(.8)">
                    <g>
                      <animateMotion path="M0 0 q20 -8 40 0 t40 0 t-40 0 t-40 0" dur="18s" repeatCount="indefinite" />
                      <path d="M-14 0 H14 L10 7 H-10Z" fill="#8f3520" />
                      <path d="M0 0 V-18 L12 -4Z" fill="#f7f0e3" />
                    </g>
                  </g>

                  {/* labels */}
                  <text x="80" y="330" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="26" fill="#2f5568" opacity="0.8" transform="rotate(-8 80 330)">Arabian Sea</text>
                  <text x="62" y="362" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="18" fill="#2f5568" opacity="0.8" transform="rotate(-8 62 362)">अरबी समुद्र</text>
                  <text x="395" y="60" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="16" fill="#6b4a2e" opacity="0.7">महाराष्ट्र</text>
                  <text x="395" y="800" fontFamily="Cormorant Garamond" fontStyle="italic" fontSize="15" fill="#6b4a2e" opacity="0.7">→ गोवा</text>

                  {/* compass */}
                  <g transform="translate(70 790)" stroke="#3a2216" fill="none">
                    <circle r="28" strokeWidth="1" />
                    <path d="M0 -24 L5 0 L0 24 L-5 0Z" fill="#b4482b" stroke="none" />
                    <path d="M-24 0 L0 -5 L24 0 L0 5Z" fill="#3a2216" opacity="0.5" stroke="none" />
                    <text y="-33" textAnchor="middle" fontSize="12" fontFamily="Cormorant Garamond" fill="#3a2216" stroke="none">N</text>
                  </g>

                  {/* roads / rail (base) */}
                  {segs.map((d, i) =>
                    i === 0 ? (
                      <g key={i} fill="none" strokeLinecap="round">
                        <path d={d} stroke="#3a2216" strokeWidth="6" strokeDasharray="1.5 6" opacity="0.55" />
                        <path d={d} stroke="#3a2216" strokeWidth="1.4" opacity="0.7" />
                      </g>
                    ) : (
                      <g key={i} fill="none" strokeLinecap="round">
                        <path d={d} stroke="#cdb888" strokeWidth="8" />
                        <path d={d} stroke="#fbf6ec" strokeWidth="1.5" strokeDasharray="5 6" />
                      </g>
                    )
                  )}
                  {/* animated route */}
                  {segs.map((d, i) => (
                    <path key={i} ref={(el) => { segRefs.current[i] = el; }} d={d} fill="none" stroke="#b4482b" strokeWidth="4" strokeLinecap="round" />
                  ))}

                  {/* pins */}
                  {PLACES.map((p, i) => {
                    const on = sel === p.id;
                    const seen = i <= visited;
                    return (
                      <g key={p.id} className="cursor-pointer" onClick={() => setSel(p.id)} role="button" tabIndex={0} aria-label={p.name} onKeyDown={(e) => e.key === "Enter" && setSel(p.id)}>
                        <circle cx={p.x} cy={p.y} r="9" fill="none" stroke="#b4482b" strokeWidth="2" opacity="0.6">
                          <animate attributeName="r" values="9;26" dur="2.6s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                          <animate attributeName="opacity" values="0.6;0" dur="2.6s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                        </circle>
                        <g style={{ transition: "transform .5s cubic-bezier(.22,1,.36,1)", transform: `translate(${p.x}px, ${p.y}px) scale(${seen ? (on ? 1.35 : 1) : 0.6})`, opacity: seen ? 1 : 0.35 }}>
                          <path d="M0 0 C-9 -12 -12 -18 -12 -24 A12 12 0 1 1 12 -24 C12 -18 9 -12 0 0Z" fill={on ? "#b4482b" : "#3a2216"} stroke="#f7f0e3" strokeWidth="2" />
                          <circle cy="-24" r="4.5" fill="#f7f0e3" />
                        </g>
                        <g transform={`translate(${p.x + 18} ${p.y - 20})`}>
                          <rect x="-4" y="-17" width={p.mr.length * 11 + p.name.length * 3 + 14} height="40" rx="4" fill="#fbf6ec" opacity={on ? 0.97 : 0.78} stroke={on ? "#b4482b" : "none"} />
                          <text fontFamily="Tiro Devanagari Marathi" fontSize="17" fill="#3a2216" y="0">{p.mr}</text>
                          <text fontFamily="Mukta" fontSize="10.5" letterSpacing="1.5" fill="#b4482b" y="15">{p.name.toUpperCase()}</text>
                        </g>
                      </g>
                    );
                  })}

                  {/* traveller */}
                  <g ref={trav} transform={`translate(${PLACES[0].x} ${PLACES[0].y})`} style={{ pointerEvents: "none" }}>
                    <g transform="translate(-16 -34)">
                      {mode === "train" ? (
                        <g>
                          <rect x="0" y="0" width="32" height="15" rx="4" fill="#274454" stroke="#f7f0e3" strokeWidth="1.5" />
                          <rect x="4" y="3" width="6" height="5" fill="#f7f0e3" />
                          <rect x="13" y="3" width="6" height="5" fill="#f7f0e3" />
                          <rect x="22" y="3" width="6" height="5" fill="#f2c58a" />
                          <circle cx="8" cy="16" r="2.4" fill="#3a2216" />
                          <circle cx="24" cy="16" r="2.4" fill="#3a2216" />
                          <path d="M26 0 q4 -8 -2 -12" stroke="#fff" strokeWidth="2" fill="none" opacity=".7">
                            <animate attributeName="opacity" values=".8;0" dur="1.4s" repeatCount="indefinite" />
                          </path>
                        </g>
                      ) : (
                        <g>
                          <path d="M0 12 L4 4 H24 L30 10 H34 V16 H0Z" fill="#b4482b" stroke="#f7f0e3" strokeWidth="1.5" />
                          <path d="M8 5 H15 V10 H6Z M17 5 H23 L27 10 H17Z" fill="#f7f0e3" opacity=".9" />
                          <circle cx="9" cy="17" r="3" fill="#3a2216" />
                          <circle cx="26" cy="17" r="3" fill="#3a2216" />
                        </g>
                      )}
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="font-hand text-soil/70 text-lg">मुंबई → कुडाळ रेल्वेने · 🚗 पुढे गावच्या वाटेने</p>
              <button onClick={replay} className="text-sm font-semibold text-laterite hover:text-laterite-dark underline underline-offset-4 cursor-pointer">
                ↻ प्रवास पुन्हा पाहा
              </button>
            </div>
          </div>

          {/* DETAIL */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap gap-2 mb-5">
              {PLACES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSel(p.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium border transition cursor-pointer ${sel === p.id ? "bg-soil text-cream border-soil" : "border-soil/30 hover:border-soil"}`}
                >
                  <span className="font-mr">{p.mr}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-paper border border-soil/15 shadow-[0_24px_50px_-28px_rgba(58,34,22,.5)] p-6 md:p-8 rounded-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs tracking-[0.3em] uppercase text-laterite font-semibold">Stop {idx + 1} / {PLACES.length} · {place.step}</p>
                  <span className="font-serif italic text-4xl text-soil/15">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-mr text-[2.6rem] leading-[1.2] mt-2">{place.mr}</h3>
                <p className="font-serif italic text-xl text-soil/60 -mt-1">{place.name}</p>
                <p className="font-mr text-[1.12rem] leading-[1.85] mt-4 text-soil/90">{place.story}</p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {place.imgs.map((im, k) => (
                    <div key={k} className="aspect-[4/3] overflow-hidden rounded-md">
                      <img src={img(im)} alt={`${place.name} ${k + 1}`} loading="lazy" className="h-full w-full object-cover hover:scale-110 transition-transform duration-[1200ms]" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {place.exp.map((e) => (
                    <span key={e} className="text-[0.8rem] rounded-full bg-forest/10 text-forest px-3 py-1 font-medium">{e}</span>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-soil/15 pt-4 text-sm">
                  <div>
                    <p className="text-soil/50 text-xs uppercase tracking-widest">Distance</p>
                    <p className="font-semibold">{place.dist}</p>
                  </div>
                  <div>
                    <p className="text-soil/50 text-xs uppercase tracking-widest">Time</p>
                    <p className="font-semibold">{place.time}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Btn href="/plan">Explore this place →</Btn>
                  {idx < PLACES.length - 1 && (
                    <Btn variant="outline" onClick={() => setSel(PLACES[idx + 1].id)}>Next stop</Btn>
                  )}
                </div>
                <p className="mt-3 text-[0.72rem] text-soil/45">Distances & times are approximate and depend on route and traffic.</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
