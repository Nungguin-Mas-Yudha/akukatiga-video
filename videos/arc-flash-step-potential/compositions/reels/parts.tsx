import React from "react";
import { prog, ease } from "../../../../engine/full-visual/src/engine";

/**
 * True 2.5D Cinematic Primitives — Arc Flash & Step Potential (19.000°C).
 * Stormy substation depth plane, multi-layer jagged plasma arcs, incandescent tapered
 * copper comet spark trails, and anatomically proportioned articulated workers (5-finger hands).
 */

export const FONT = {
  display: "Figtree, sans-serif",
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export function rand(i: number, seed = 67): number {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function dampedOsc(f: number, at: number, amp = 1, freq = 0.48, decay = 0.095): number {
  const dt = f - at;
  if (dt <= 0) return 0;
  return Math.sin(dt * freq) * Math.exp(-dt * decay) * amp;
}

export const CinemaStage: React.FC<{
  bg?: string;
  joltX?: number;
  joltY?: number;
  children: React.ReactNode;
}> = ({ bg = "#090E18", joltX = 0, joltY = 0, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, background: "#05070A", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 460,
        width: 1080,
        height: 1080,
        background: bg,
        overflow: "hidden",
        perspective: "1100px",
        willChange: joltX || joltY ? "transform" : undefined,
        transform: joltX || joltY ? `translate3d(${joltX.toFixed(2)}px, ${joltY.toFixed(2)}px, 0)` : undefined,
      }}
    >
      {children}
    </div>
    <div style={{ position: "absolute", left: 0, top: 450, width: 1080, height: 200, pointerEvents: "none", background: "linear-gradient(to bottom, #05070A 0%, rgba(5,7,10,0.9) 24%, rgba(5,7,10,0.34) 64%, rgba(5,7,10,0) 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: 1355, width: 1080, height: 565, pointerEvents: "none", background: "linear-gradient(to top, #05070A 0%, #05070A 54%, rgba(5,7,10,0.88) 72%, rgba(5,7,10,0.28) 88%, rgba(5,7,10,0) 100%)" }} />
    <div style={{ position: "absolute", left: 0, top: 460, width: 1080, height: 1080, pointerEvents: "none", background: "radial-gradient(ellipse 84% 78% at 50% 50%, rgba(5,7,10,0) 56%, rgba(5,7,10,0.62) 100%)" }} />
  </div>
);

export const DepthPlane: React.FC<{
  f: number;
  start: number;
  dur?: number;
  depth?: number;
  panX?: number;
  panY?: number;
  zoom?: number;
  blur?: number;
  opacity?: number;
  children: React.ReactNode;
}> = ({ f, start, dur = 520, depth = 1, panX = 0, panY = 0, zoom = 0.055, blur = 0, opacity = 1, children }) => {
  const k = prog(f, start, Math.max(dur, 400), ease.out);
  const dx = panX * k * depth;
  const dy = panY * k * depth;
  const scale = 1 + zoom * k * depth;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transformOrigin: "540px 540px",
        willChange: "transform",
        backfaceVisibility: "hidden",
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1) rotateZ(0.01deg)`,
      }}
    >
      {children}
    </div>
  );
};

export const SubstationBackdrop25D: React.FC<{ ozoneGlow?: number; calm?: boolean }> = ({ ozoneGlow = 0, calm = false }) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <linearGradient id="af-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={calm ? "#0B1D24" : "#0A101E"} />
        <stop offset="62%" stopColor={calm ? "#122E36" : "#162238"} />
        <stop offset="100%" stopColor="#090D16" />
      </linearGradient>
      <radialGradient id="af-ozone" cx="50%" cy="46%" r="58%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.14 + 0.42 * ozoneGlow} />
        <stop offset="100%" stopColor="#090E18" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="af-asphalt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#263142" />
        <stop offset="30%" stopColor="#161E2C" />
        <stop offset="100%" stopColor="#080B12" />
      </linearGradient>
    </defs>

    <rect width={1080} height={1080} fill="url(#af-sky)" />
    <g stroke="#334155" strokeWidth={3} fill="none" opacity={0.45}>
      <path d="M 150,740 L 185,220 L 220,740 M 115,310 L 255,310 M 105,400 L 265,400 M 162,560 L 208,560 M 172,440 L 198,440" />
      <path d="M 850,740 L 885,200 L 920,740 M 815,290 L 955,290 M 805,380 L 965,380 M 862,560 L 908,560 M 872,440 L 898,440" />
      <path d="M 115,310 Q 540,420 955,290" stroke="#64748B" strokeWidth={2} />
      <path d="M 105,400 Q 540,510 965,380" stroke="#64748B" strokeWidth={2} />
    </g>
    <rect x={0} y={736} width={1080} height={344} fill="url(#af-asphalt)" />
    <line x1={0} y1={738} x2={1080} y2={738} stroke={calm ? "#34D399" : "#475569"} strokeWidth={3} opacity={0.5} />
    <rect width={1080} height={1080} fill="url(#af-ozone)" />
  </svg>
);

export const PlasmaArc25D: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  f: number;
  seed?: number;
  color?: string;
  width?: number;
}> = ({ x1, y1, x2, y2, f, seed = 1, color = "#38BDF8", width = 8 }) => {
  const segs = 10;
  const pts: string[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const j = i === 0 || i === segs ? 0 : Math.sin(f * 1.45 + i * 2.9 + seed * 7) * 28 + Math.cos(f * 2.3 + i * 4.1) * 14;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    pts.push(`${(x1 + dx * t + nx * j).toFixed(1)},${(y1 + dy * t + ny * j).toFixed(1)}`);
  }
  const poly = pts.join(" ");
  return (
    <g>
      <polyline points={poly} fill="none" stroke={color} strokeWidth={width * 3.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.28} />
      <polyline points={poly} fill="none" stroke={color} strokeWidth={width * 1.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
      <polyline points={poly} fill="none" stroke="#FFFFFF" strokeWidth={width * 0.55} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Incandescent Tapered Comet Spark Shower with White-Hot Tips, Parabolic Gravity & Ozone Bokeh */
export const SparkShower25D: React.FC<{ f: number; cx?: number; cy?: number; count?: number; intensity?: number }> = ({
  f,
  cx = 540,
  cy = 520,
  count = 32,
  intensity = 1,
}) => {
  if (intensity <= 0.02) return null;
  return (
    <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="sp-ember" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FDE047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: count }).map((_, i) => {
        const ang = rand(i, 19) * Math.PI * 2;
        const speed = 5.5 + rand(i, 31) * 14.5;
        const life = ((f * speed + rand(i, 43) * 320) % 440) / 440;
        const grav = 280 + rand(i, 59) * 120;
        const x = cx + Math.cos(ang) * life * 540;
        const y = cy + Math.sin(ang) * life * 460 + life * life * grav;
        const tPrev = Math.max(0, life - (0.045 + rand(i, 71) * 0.03));
        const xPrev = cx + Math.cos(ang) * tPrev * 540;
        const yPrev = cy + Math.sin(ang) * tPrev * 460 + tPrev * tPrev * grav;
        const alpha = clamp((1 - life * 0.92) * intensity, 0, 1);
        const col = i % 3 === 0 ? "#FDE047" : i % 3 === 1 ? "#F97316" : "#7DD3FC";
        return (
          <g key={i} opacity={alpha}>
            {/* Soft outer bloom trail */}
            <line x1={xPrev} y1={yPrev} x2={x} y2={y} stroke={col} strokeWidth={5.5 * (1 - life * 0.45)} strokeLinecap="round" opacity={0.34} />
            {/* Crisp incandescent filament */}
            <line x1={xPrev} y1={yPrev} x2={x} y2={y} stroke={col} strokeWidth={2.4 * (1 - life * 0.45)} strokeLinecap="round" />
            {/* White-hot leading molten droplet tip */}
            <circle cx={x} cy={y} r={3.2 * (1 - life * 0.5)} fill="url(#sp-ember)" />
          </g>
        );
      })}
    </svg>
  );
};

/** Anatomically Proportioned Articulated Standing/Striding/Hopping Worker (True 7.5-Head Proportions, V-Tapered Vest, Sculpted Limbs & 5-Finger Hands) */
export const AnatomicalWorker25D: React.FC<{
  hipX: number;
  hipY: number;
  leftBootX: number;
  rightBootX: number;
  bootY: number;
  vestColor?: "orange" | "emerald";
  bootColor?: "yellow" | "emerald";
  armSwing?: number;
}> = ({
  hipX,
  hipY,
  leftBootX,
  rightBootX,
  bootY,
  vestColor = "orange",
  bootColor = "yellow",
  armSwing = 0,
}) => {
  const vestFill = vestColor === "emerald" ? "#059669" : "#EA580C";
  const vestStroke = vestColor === "emerald" ? "#064E3B" : "#7C2D12";
  const bootFill = bootColor === "emerald" ? "#10B981" : "#FACC15";
  const bootStroke = bootColor === "emerald" ? "#064E3B" : "#854D0E";

  const drawLeg = (bx: number, side: number, dark: boolean) => {
    const startX = hipX + side * 14;
    const kneeX = startX + (bx - startX) * 0.5 + side * 3;
    const kneeY = hipY + (bootY - hipY) * 0.48;
    return (
      <g>
        {/* Sculpted thigh + knee + calf musculature */}
        <path
          d={`M ${startX - 15},${hipY - 2}
             C ${startX - 18},${hipY + 34} ${kneeX - 13},${kneeY - 12} ${kneeX - 12},${kneeY}
             C ${kneeX - 14},${kneeY + 26} ${bx - 10},${bootY - 24} ${bx - 9},${bootY - 6}
             L ${bx + 9},${bootY - 6}
             C ${bx + 11},${bootY - 26} ${kneeX + 13},${kneeY + 22} ${kneeX + 11},${kneeY}
             C ${kneeX + 14},${kneeY - 14} ${startX + 17},${hipY + 34} ${startX + 15},${hipY - 2} Z`}
          fill={dark ? "#1E293B" : "#334155"}
          stroke="#0F172A"
          strokeWidth={2}
        />
        {/* Proportioned Safety Boot with tread sole */}
        <g transform={`translate(${bx} ${bootY - 6})`}>
          <path d="M -12,-9 L 10,-9 L 14,6 C 25,6 30,12 28,19 L -14,19 Z" fill={bootFill} stroke={bootStroke} strokeWidth={2.2} />
          <rect x={-15} y={16} width={45} height={5.5} rx={2} fill="#0F172A" />
        </g>
      </g>
    );
  };

  return (
    <g>
      {/* Pelvis / trouser hip bridge */}
      <path d={`M ${hipX - 30},${hipY - 12} L ${hipX + 30},${hipY - 12} L ${hipX + 28},${hipY + 14} L ${hipX - 28},${hipY + 14} Z`} fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
      {drawLeg(leftBootX, -1, false)}
      {drawLeg(rightBootX, 1, true)}

      {/* Anatomically Sculpted Arms (Shoulder Deltoid -> Waist-Level Elbow -> Tapered Forearm -> Inward-Thumb 5-Finger Hand) */}
      {([-1, 1] as const).map((s) => {
        const sx = hipX + s * 34;
        const sy = hipY - 116;
        const ex = sx + s * (14 + armSwing * 7);
        const ey = sy + 60;
        const hx = ex + s * (2 + armSwing * 9);
        const hy = ey + 56;
        return (
          <g key={s}>
            <path
              d={`M ${sx - s * 4},${sy - 8}
                 C ${sx + s * 10},${sy - 4} ${ex + s * 11},${ey - 16} ${ex + s * 9},${ey}
                 C ${ex + s * 8},${ey + 20} ${hx + s * 8},${hy - 16} ${hx + s * 6},${hy}
                 L ${hx - s * 6},${hy}
                 C ${ex - s * 8},${ey + 18} ${ex - s * 8},${ey} ${ex - s * 8},${ey - 4}
                 C ${sx - s * 2},${sy + 32} ${sx - s * 6},${sy + 14} ${sx - s * 8},${sy + 4} Z`}
              fill={s < 0 ? "#334155" : "#1E293B"}
              stroke="#0F172A"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {/* 5-Fingered Anatomical Hand (thumb ALWAYS pointing inward toward thigh!) */}
            <g transform={`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) scale(${-s} 1)`}>
              <path
                d="M -7,-2 L 7,-2 C 11,1 13,5 12,10 C 11,13 8,12 7,9 L 6,21 C 6,24 2,24 2,20 L 1,12 L 0,23 C 0,26 -3,26 -3,22 L -3,12 L -5,21 C -5,24 -8,23 -8,19 L -7,12 L -9,17 C -10,19 -12,18 -11,15 L -9,6 Z"
                fill="#D99B72"
                stroke="#7C4426"
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            </g>
          </g>
        );
      })}

      {/* Anatomically V-Tapered Chest, Shoulders & Belted Waist in Hi-Vis Vest */}
      <g transform={`translate(${hipX} ${hipY - 72})`}>
        <path
          d="M -15,-64
             L 15,-64
             C 29,-56 40,-52 41,-38
             C 39,-14 34,8 30,30
             C 30,44 32,56 32,68
             L -32,68
             C -32,56 -30,44 -30,30
             C -34,8 -39,-14 -41,-38
             C -40,-52 -29,-56 -15,-64 Z"
          fill={vestFill}
          stroke={vestStroke}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path d="M -36,-8 L 36,-8 L 34,5 L -34,5 Z" fill="#E2E8F0" opacity={0.84} />
        <path d="M -32,22 L 32,22 L 31,34 L -31,34 Z" fill="#E2E8F0" opacity={0.84} />
        <line x1={0} y1={-56} x2={0} y2={68} stroke={vestStroke} strokeWidth={2.2} opacity={0.62} />
        {/* Waist utility belt */}
        <rect x={-32} y={59} width={64} height={9} rx={2} fill="#0F172A" opacity={0.85} />

        {/* Proportioned Neck, Ears, Sculpted Jawline & Hard Hat */}
        <rect x={-10} y={-76} width={20} height={16} rx={5} fill="#B8774E" />
        <g transform="translate(0 -94)">
          <ellipse cx={-21} cy={5} rx={4.2} ry={7} fill="#C6845B" />
          <ellipse cx={21} cy={5} rx={4.2} ry={7} fill="#C6845B" />
          <path d="M -20,-6 C -20,-22 20,-22 20,-6 L 18,9 C 16,19 8,26 0,27 C -8,26 -16,19 -18,9 Z" fill="#D99B72" stroke="#7C4426" strokeWidth={1.8} />
          <path d="M -27,-7 C -27,-35 27,-35 27,-7 Z" fill="#FACC15" stroke="#854D0E" strokeWidth={2.2} />
          <path d="M -33,-7 L 33,-7 C 35,-1.5 30,2 22,2 L -22,2 C -30,2 -35,-1.5 -33,-7 Z" fill="#CA8A04" stroke="#713F12" strokeWidth={1.6} />
        </g>
      </g>
    </g>
  );
};

export const K3Emblem: React.FC<{ cx: number; cy: number; r?: number; color?: string }> = ({ cx, cy, r = 46, color = "#10B981" }) => {
  const teeth = 11;
  const pts = Array.from({ length: teeth }).map((_, i) => {
    const a = (i / teeth) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, deg: (a * 180) / Math.PI + 90 };
  });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 0.82} fill="none" stroke={color} strokeWidth={r * 0.14} />
      {pts.map((t, i) => (
        <rect key={i} x={t.x - r * 0.1} y={t.y - r * 0.14} width={r * 0.2} height={r * 0.24} rx={r * 0.04} fill={color} transform={`rotate(${t.deg} ${t.x} ${t.y})`} />
      ))}
      <rect x={cx - r * 0.13} y={cy - r * 0.29} width={r * 0.26} height={r * 0.58} rx={r * 0.05} fill={color} />
      <rect x={cx - r * 0.29} y={cy - r * 0.13} width={r * 0.58} height={r * 0.26} rx={r * 0.05} fill={color} />
    </g>
  );
};

export const IlustrasiTag: React.FC = () => (
  <div style={{ position: "absolute", right: 44, top: 952, fontFamily: FONT.ui, fontSize: 21, fontWeight: 500, color: "rgba(255,255,255,0.42)", textShadow: "0 2px 8px rgba(0,0,0,0.85)", pointerEvents: "none" }}> {/* texture */}
    Ilustrasi
  </div>
);
