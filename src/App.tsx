import { useEffect, useState } from "react";

const TOTAL = 110; // seconds (1:50)
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const p = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

const SILVER = "#cfd8e3";
const GOLD = "#ffd76a";
const CYAN = "#37e6ff";
const AMBER = "#ff8a3d";
const RED = "#ff3b3b";
const GREEN = "#7dff4a";

function Devta({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx="0" cy="-70" r="22" fill={SILVER} />
      <path d="M-22 -80 L-12 -100 L0 -90 L12 -100 L22 -80 Z" fill={GOLD} />
      <circle cx="-7" cy="-72" r="2.5" fill="#0b1030" />
      <circle cx="7" cy="-72" r="2.5" fill="#0b1030" />
      <rect x="-24" y="-46" width="48" height="90" rx="14" fill={SILVER} opacity="0.9" />
      <line x1="24" y1="-30" x2="50" y2="-75" stroke={SILVER} strokeWidth="7" strokeLinecap="round" />
      <line x1="50" y1="-75" x2="78" y2="-110" stroke="#e9fbff" strokeWidth="4" />
      <circle cx="80" cy="-112" r="8" fill="#e9fbff" opacity="0.5" />
      <line x1="-24" y1="-30" x2="-36" y2="10" stroke={SILVER} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function Asura({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx="0" cy="-70" r="24" fill={AMBER} />
      <path d="M-24 -72 L-30 -90 M24 -72 L30 -90" stroke={AMBER} strokeWidth="6" />
      <rect x="-34" y="-46" width="68" height="100" rx="18" fill={AMBER} opacity="0.85" />
      <line x1="34" y1="-30" x2="56" y2="-80" stroke={AMBER} strokeWidth="9" strokeLinecap="round" />
      <line x1="56" y1="-80" x2="86" y2="-120" stroke={RED} strokeWidth="5" />
      <line x1="-34" y1="-30" x2="-46" y2="10" stroke={AMBER} strokeWidth="9" strokeLinecap="round" />
    </g>
  );
}

function Label({ text, o }: { text: string; o: number }) {
  return (
    <text x="960" y="980" textAnchor="middle" fill={GOLD} fontSize="54"
      fontFamily="sans-serif" fontWeight="bold" opacity={o}>
      {text}
    </text>
  );
}

export default function App() {
  const [t, setT] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const s = (now - start) / 1000;
      setT(s % TOTAL);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ---- SCENE 1: 0–25s ----
  const s1 = t < 25;
  const weaponFade = 1 - p(t, 16, 22);
  const pot = p(t, 8, 14);
  const potOp = s1 ? pot : 0;

  // ---- SCENE 2: 25–45s ----
  const s2 = t >= 25 && t < 45;
  const waveY = 1080 - p(t, 25, 40) * 520;
  const surfaceGlow = p(t, 32, 42);

  // ---- SCENE 3: 45–65s ----
  const s3 = t >= 45 && t < 65;
  const dark = p(t, 45, 50);
  const deepGlow = p(t, 50, 62);
  const ripple = (t * 40) % 120;

  // ---- SCENE 4: 65–85s ----
  const s4 = t >= 65 && t < 85;
  const malaFall = p(t, 68, 73);
  const crush = p(t, 74, 77);
  const zoom = 1 + p(t, 77, 81) * 1.2 - p(t, 81, 84) * 0.8;
  const beadBreak = p(t, 78, 82);

  // ---- SCENE 5: 85–110s ----
  const s5 = t >= 85;
  const devEnter = p(t, 86, 92);
  const asuEnter = p(t, 90, 96);
  const halo = 0.6 + 0.4 * Math.sin(t * 2);

  const label =
    t < 25 ? "Amarta ka Vardaan"
    : t < 45 ? "Samudra Manthan"
    : t < 65 ? "Kuch Bahar Aa Raha Hai"
    : t < 85 ? "Shraap"
    : t < 95 ? "Kshir Sagar"
    : "Dushman se Madad";

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0b1030", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="bg" cx="50%" cy="40%" r="80%">
            <stop offset="0%" stopColor="#1b2360" />
            <stop offset="100%" stopColor="#0b1030" />
          </radialGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b4a7a" />
            <stop offset="100%" stopColor="#031632" />
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#bg)" />

        {/* SCENE 1 */}
        {s1 && (
          <g>
            <g opacity={weaponFade}>
              <Devta x={560} y={620} s={2.2} />
              <Asura x={1360} y={620} s={2.2} />
            </g>
            <g opacity={potOp}>
              <ellipse cx="960" cy="640" rx="240" ry="260" fill={GOLD} opacity="0.25" />
              <path d="M820 520 Q960 400 1100 520 L1110 760 Q960 820 810 760 Z" fill={GOLD} />
              <rect x="790" y="500" width="340" height="30" rx="8" fill="#ffe59a" />
              {[0, 1, 2, 3, 4].map((i) => (
                <polygon key={i} points="0,-18 14,0 0,18 -14,0" fill="#e9fbff"
                  transform={`translate(${860 + i * 50},${600 + (i % 2) * 40})`} />
              ))}
            </g>
            <Label text={label} o={p(t, 2, 5)} />
          </g>
        )}

        {/* SCENE 2 */}
        {s2 && (
          <g>
            <rect x="0" y={waveY} width="1920" height="1080" fill="url(#sea)" />
            <path d={`M0 ${waveY} Q480 ${waveY - 60} 960 ${waveY} T1920 ${waveY}`}
              stroke={CYAN} strokeWidth="6" fill="none" />
            <circle cx="960" cy={waveY} r={120 * surfaceGlow} fill={GOLD} opacity={0.4 * surfaceGlow} />
            <Label text={label} o={p(t, 26, 29)} />
          </g>
        )}

        {/* SCENE 3 */}
        {s3 && (
          <g>
            <rect width="1920" height="1080" fill="#050b1f" opacity={0.4 + dark * 0.5} />
            <ellipse cx="960" cy="900" rx={300 * deepGlow} ry={160 * deepGlow}
              fill={GREEN} opacity={0.5 * deepGlow} />
            <ellipse cx="960" cy="860" rx="220" cy2="0" ry={ripple / 6}
              fill="none" stroke={GREEN} strokeWidth="3" opacity={deepGlow} />
            <Devta x={300} y={700} s={0.9} o={0.5 * deepGlow} />
            <Asura x={1620} y={700} s={0.9} o={0.5 * deepGlow} />
            <Label text={label} o={p(t, 46, 49)} />
          </g>
        )}

        {/* SCENE 4 */}
        {s4 && (
          <g transform={`translate(960,540) scale(${zoom}) translate(-960,-540)`}>
            <rect width="1920" height="1080" fill="#0b1030" />
            <Devta x={960} y={560} s={1.1} />
            <g transform="translate(960,430)">
              <ellipse cx="0" cy="0" rx="90" ry="40" fill={SILVER} opacity="0.9" />
              <rect x="-90" y="-30" width="180" height="40" fill={SILVER} opacity="0.2" />
            </g>
            <g transform={`translate(960,${300 + malaFall * 160})`} opacity={1 - crush * 0.3}>
              {Array.from({ length: 14 }).map((_, i) => {
                const a = (i / 14) * Math.PI * 2;
                const br = beadBreak > i / 14 ? 0.4 : 1;
                return (
                  <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 30}
                    r={12 * br} fill={GOLD} />
                );
              })}
            </g>
            <Label text={label} o={p(t, 66, 69)} />
          </g>
        )}

        {/* SCENE 5 */}
        {s5 && (
          <g>
            <rect width="1920" height="1080" fill="#0b4a7a" opacity="0.6" />
            <rect x="0" y="700" width="1920" height="380" fill="#e9fbff" opacity="0.35" />
            <circle cx="960" cy="420" r={130 * halo} fill={GOLD} opacity="0.25" />
            <circle cx="960" cy="420" r="60" fill={GOLD} />
            <g opacity={devEnter}>
              <Devta x={300 + (1 - devEnter) * -120} y={620} s={1.4} />
              <Devta x={560 + (1 - devEnter) * -120} y={620} s={1.4} />
            </g>
            <g opacity={asuEnter}>
              <Asura x={1620 - (1 - asuEnter) * 120} y={620} s={1.4} />
              <Asura x={1360 - (1 - asuEnter) * 120} y={620} s={1.4} />
            </g>
            <Label text={label} o={p(t, 86, 89)} />
          </g>
        )}
      </svg>
    </div>
  );
}
