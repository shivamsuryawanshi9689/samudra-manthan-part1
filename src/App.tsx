import { useCurrentFrame, interpolate } from "remotion";

const FPS = 30;
const SILVER = "#cfd8e3";
const GOLD = "#ffd76a";
const CYAN = "#37e6ff";
const AMBER = "#ff8a3d";
const RED = "#ff3b3b";
const GREEN = "#7dff4a";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const p = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], clamp);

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
      <line x1="-24" y1="-30" x2="-36" y2="10" stroke={SILVER} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function Asura({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx="0" cy="-70" r="24" fill={AMBER} />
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

export const App: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS; // seconds

  const s1 = t < 25;
  const weaponFade = 1 - p(t, 16, 22);
  const potOp = s1 ? p(t, 8, 14) : 0;

  const s2 = t >= 25 && t < 45;
  const waveY = 1080 - p(t, 25, 40) * 520;
  const surfaceGlow = p(t, 32, 42);

  const s3 = t >= 45 && t < 65;
  const dark = p(t, 45, 50);
  const deepGlow = p(t, 50, 62);

  const s4 = t >= 65 && t < 85;
  const malaFall = p(t, 68, 73);
  const crush = p(t, 74, 77);
  const zoom = 1 + p(t, 77, 81) * 1.2 - p(t, 81, 84) * 0.8;
  const beadBreak = p(t, 78, 82);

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
    <div style={{ width: 1920, height: 1080, background: "#0b1030", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080">
        <rect width="1920" height="1080" fill="#0b1030" />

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
            </g>
            <Label text={label} o={p(t, 2, 5)} />
          </g>
        )}

        {s2 && (
          <g>
            <rect x="0" y={waveY} width="1920" height="1080" fill="#0b4a7a" />
            <path d={`M0 ${waveY} Q480 ${waveY - 60} 960 ${waveY} T1920 ${waveY}`}
              stroke={CYAN} strokeWidth="6" fill="none" />
            <circle cx="960" cy={waveY} r={120 * surfaceGlow} fill={GOLD} opacity={0.4 * surfaceGlow} />
            <Label text={label} o={p(t, 26, 29)} />
          </g>
        )}

        {s3 && (
          <g>
            <rect width="1920" height="1080" fill="#050b1f" opacity={0.4 + dark * 0.5} />
            <ellipse cx="960" cy="900" rx={300 * deepGlow} ry={160 * deepGlow}
              fill={GREEN} opacity={0.5 * deepGlow} />
            <Devta x={300} y={700} s={0.9} o={0.5 * deepGlow} />
            <Asura x={1620} y={700} s={0.9} o={0.5 * deepGlow} />
            <Label text={label} o={p(t, 46, 49)} />
          </g>
        )}

        {s4 && (
          <g transform={`translate(960,540) scale(${zoom}) translate(-960,-540)`}>
            <Devta x={960} y={560} s={1.1} />
            <g transform={`translate(960,${300 + malaFall * 160})`} opacity={1 - crush * 0.3}>
              {Array.from({ length: 14 }).map((_, i) => {
                const a = (i / 14) * Math.PI * 2;
                const br = beadBreak > i / 14 ? 0.4 : 1;
                return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 30} r={12 * br} fill={GOLD} />;
              })}
            </g>
            <Label text={label} o={p(t, 66, 69)} />
          </g>
        )}

        {s5 && (
          <g>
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
};
