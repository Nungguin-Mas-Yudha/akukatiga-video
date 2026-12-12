import React from "react";
import { prog, ease } from "../../../../engine/full-visual/src/engine";

/**
 * True 2.5D Cinematic Primitives — Bahaya Sarung Tangan di Mesin Bubut (Entanglement).
 * Gritty Indonesian precision machine-shop depth plane, brushed steel 3-jaw lathe chuck,
 * spinning steel barstock with motion streaks, curly metal swarf & hot cutting sparks.
 * Zero AI-slop cards, zero ghost watermarks, zero spoiler banners.
 */

export const FONT = {
  display: "Figtree, sans-serif",
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export function rand(i: number, seed = 83): number {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function dampedOsc(f: number, at: number, amp = 1, freq = 0.52, decay = 0.1): number {
  const dt = f - at;
  if (dt <= 0) return 0;
  return Math.sin(dt * freq) * Math.exp(-dt * decay) * amp;
}

export const CinemaStage: React.FC<{
  bg?: string;
  joltX?: number;
  joltY?: number;
  children: React.ReactNode;
}> = ({ bg = "#0C0F14", joltX = 0, joltY = 0, children }) => (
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

/** Gritty Machine-Shop Lathe Bay Environmental Backdrop (Far 2.5D Plane) */
export const MachineShopBackdrop25D: React.FC<{ safeDaylight?: boolean; alarmTint?: number }> = ({
  safeDaylight = false,
  alarmTint = 0,
}) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <linearGradient id="mb-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={safeDaylight ? "#16262E" : "#11161D"} />
        <stop offset="68%" stopColor={safeDaylight ? "#1D323A" : "#1B222C"} />
        <stop offset="100%" stopColor="#0C1016" />
      </linearGradient>
      <radialGradient id="mb-lamp" cx="52%" cy="18%" r="64%">
        <stop offset="0%" stopColor={safeDaylight ? "#E0F2FE" : "#FDE68A"} stopOpacity={safeDaylight ? 0.28 : 0.24} />
        <stop offset="55%" stopColor={safeDaylight ? "#38BDF8" : "#F59E0B"} stopOpacity={0.07} />
        <stop offset="100%" stopColor="#0B0E14" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="mb-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#262E3A" />
        <stop offset="32%" stopColor="#161C25" />
        <stop offset="100%" stopColor="#090C11" />
      </linearGradient>
    </defs>

    <rect width={1080} height={1080} fill="url(#mb-wall)" />

    {/* Corrugated steel wall ribs & shop tool rack silhouettes */}
    <g stroke="#293544" strokeWidth={3} opacity={0.4}>
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={i} x1={i * 72} y1={0} x2={i * 72} y2={760} />
      ))}
    </g>

    {/* Distant factory clerestory window panes */}
    <g opacity={safeDaylight ? 0.5 : 0.24}>
      {[120, 380, 640, 860].map((wx, i) => (
        <rect
          key={i}
          x={wx}
          y={110}
          width={150}
          height={110}
          rx={4}
          fill={safeDaylight ? "#38BDF8" : "#64748B"}
          stroke="#0F172A"
          strokeWidth={6}
        />
      ))}
    </g>

    {/* Pegboard wrench & caliper silhouettes on shop back wall */}
    <g fill="#0E141B" opacity={0.55}>
      <rect x={70} y={320} width={220} height={190} rx={6} stroke="#334155" strokeWidth={2} />
      <rect x={100} y={350} width={14} height={96} rx={4} />
      <rect x={140} y={345} width={18} height={110} rx={4} />
      <rect x={185} y={360} width={12} height={82} rx={4} />
      <rect x={225} y={352} width={16} height={104} rx={4} />
    </g>

    {/* Overhead Industrial Lamp Shade + Volumetric Cone */}
    <polygon points="480,145 600,145 890,820 190,820" fill="url(#mb-lamp)" />
    <path d="M 465,152 L 500,104 L 580,104 L 615,152 Z" fill="#1F2937" stroke="#475569" strokeWidth={3} />
    <ellipse cx={540} cy={152} rx={72} ry={10} fill={safeDaylight ? "#E0F2FE" : "#FEF08A"} opacity={0.85} />

    {/* Oil-stained steel & concrete machine-shop floor */}
    <rect x={0} y={760} width={1080} height={320} fill="url(#mb-floor)" />
    <line x1={0} y1={762} x2={1080} y2={762} stroke={safeDaylight ? "#34D399" : "#475569"} strokeWidth={3} opacity={0.55} />

    {/* Optional danger red pulse washing the bay */}
    {alarmTint > 0.01 && (
      <rect width={1080} height={1080} fill="#DC2626" opacity={clamp(alarmTint * 0.24, 0, 0.3)} />
    )}
  </svg>
);

/** Heavy Cast-Iron & Brushed-Steel 3-Jaw Horizontal Lathe Headstock + Spinning Shaft (2.5D Side View) */
export const LatheHeadstock25D: React.FC<{
  f: number;
  rpmFactor?: number;
  x?: number;
  y?: number;
  scale?: number;
  showShaft?: boolean;
}> = ({ f, rpmFactor = 1, x = 0, y = 440, scale = 1, showShaft = true }) => {
  const spinPhase = (f * 26 * rpmFactor) % 360;
  const jawShift = Math.sin((spinPhase * Math.PI) / 180);
  const jawShift2 = Math.sin(((spinPhase + 120) * Math.PI) / 180);
  const jawShift3 = Math.sin(((spinPhase + 240) * Math.PI) / 180);
  const streakOpacity = clamp(rpmFactor * 0.72, 0, 0.8);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="lh-cast" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="28%" stopColor="#2B3440" />
          <stop offset="78%" stopColor="#1B222B" />
          <stop offset="100%" stopColor="#0F141A" />
        </linearGradient>
        <linearGradient id="lh-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="18%" stopColor="#F8FAFC" />
          <stop offset="48%" stopColor="#64748B" />
          <stop offset="82%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="lh-chuck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="22%" stopColor="#E2E8F0" />
          <stop offset="52%" stopColor="#475569" />
          <stop offset="86%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Cast-iron Lathe Bed Ways underneath */}
      <rect x={-60} y={168} width={1160} height={95} fill="#1E2530" stroke="#334155" strokeWidth={3} />
      <rect x={-60} y={164} width={1160} height={18} fill="url(#lh-steel)" />
      {/* Lead screw rod */}
      <rect x={-40} y={214} width={1120} height={14} fill="#64748B" />

      {/* Heavy Cast-Iron Headstock Housing (Left) */}
      <path d="M -60,-155 L 250,-155 L 285,-112 L 285,170 L -60,170 Z" fill="url(#lh-cast)" stroke="#475569" strokeWidth={4} />
      {/* Gear shift levers on headstock */}
      <circle cx={96} cy={-30} r={34} fill="#1E293B" stroke="#64748B" strokeWidth={4} />
      <line x1={96} y1={-30} x2={156} y2={-82} stroke="#CBD5E1" strokeWidth={9} strokeLinecap="round" />
      <circle cx={158} cy={-84} r={14} fill="#111827" stroke="#94A3B8" strokeWidth={2} />
      <rect x={104} y={42} width={138} height={46} rx={6} fill="#0F172A" stroke="#475569" strokeWidth={2.5} />
      <text x={173} y={74} textAnchor="middle" fill={rpmFactor > 0.05 ? "#F59E0B" : "#34D399"} fontFamily={FONT.mono} fontSize={23} fontWeight={800}> {/* texture */}
        {rpmFactor > 0.05 ? `${Math.round(1500 * rpmFactor)} RPM` : "0 RPM"}
      </text>

      {/* Spindle Nose Collar */}
      <rect x={285} y={-62} width={44} height={124} fill="url(#lh-steel)" stroke="#1E293B" strokeWidth={3} />

      {/* Heavy 3-Jaw Machined Steel Chuck Body */}
      <rect x={329} y={-118} width={128} height={236} rx={8} fill="url(#lh-chuck)" stroke="#0F172A" strokeWidth={3.5} />
      <line x1={356} y1={-118} x2={356} y2={118} stroke="#0F172A" strokeWidth={3} opacity={0.6} />
      <line x1={432} y1={-118} x2={432} y2={118} stroke="#0F172A" strokeWidth={3} opacity={0.6} />

      {/* Animated Rotating Chuck Jaws (2.5D vertical cylinder projection) */}
      {[jawShift, jawShift2, jawShift3].map((js, idx) => {
        const jy = js * 92;
        const h = 34 * (0.65 + 0.35 * (1 - Math.abs(js)));
        return (
          <g key={idx}>
            <rect
              x={448}
              y={jy - h / 2}
              width={48}
              height={h}
              rx={3}
              fill="url(#lh-steel)"
              stroke="#0F172A"
              strokeWidth={2.5}
              opacity={0.7 + 0.3 * (1 - Math.abs(js))}
            />
            <rect x={492} y={jy - h * 0.32} width={22} height={h * 0.64} rx={2} fill="#CBD5E1" stroke="#1E293B" strokeWidth={2} />
          </g>
        );
      })}

      {/* High-RPM Circular Motion-Blur Streaks across chuck */}
      {rpmFactor > 0.1 && (
        <g opacity={streakOpacity}>
          {[-88, -42, 8, 54, 92].map((sy, i) => (
            <line
              key={i}
              x1={336}
              y1={sy + Math.sin(f * 0.9 + i * 2) * 8}
              x2={454}
              y2={sy + Math.sin(f * 0.9 + i * 2) * 8}
              stroke="#F8FAFC"
              strokeWidth={i % 2 === 0 ? 4 : 2}
              opacity={0.35}
            />
          ))}
        </g>
      )}

      {/* Protruding Turned Steel Workpiece Barstock */}
      {showShaft && (
        <g>
          <rect x={457} y={-40} width={455} height={80} fill="url(#lh-steel)" stroke="#1E293B" strokeWidth={3} />
          {/* Helical cutting lines spinning vertically */}
          {Array.from({ length: 9 }).map((_, i) => {
            const sx = 492 + i * 44;
            const sy = -36 + ((f * 18 * rpmFactor + i * 19) % 72);
            return (
              <line
                key={i}
                x1={sx}
                y1={sy}
                x2={sx + 16}
                y2={clamp(sy + 14, -36, 36)}
                stroke="#0F172A"
                strokeWidth={2}
                opacity={0.32}
              />
            );
          })}
          {/* Chamfered shaft end */}
          <polygon points="912,-40 932,-28 932,28 912,40" fill="#64748B" stroke="#1E293B" strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
};

/** Flying Helical Tempered-Steel Swarf Ribbons & Incandescent Tapered Spark Comets (Foreground 2.5D Lens Plane) */
export const MetalSparksField: React.FC<{
  f: number;
  cx?: number;
  cy?: number;
  count?: number;
  intensity?: number;
  hot?: boolean;
}> = ({ f, cx = 640, cy = 540, count = 28, intensity = 1, hot = true }) => {
  if (intensity <= 0.02) return null;
  return (
    <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="mb-sparkTip" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#FDE047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: count }).map((_, i) => {
        const ang = -Math.PI * 0.85 + rand(i, 17) * Math.PI * 1.45;
        const speed = 4.5 + rand(i, 29) * 12.5;
        const life = ((f * speed + rand(i, 41) * 380) % 460) / 460;
        const grav = 260 + rand(i, 67) * 110;
        const x = cx + Math.cos(ang) * life * 540;
        const y = cy + Math.sin(ang) * life * 410 + life * life * grav;
        const t0 = Math.max(0, life - (0.042 + rand(i, 73) * 0.028));
        const x0 = cx + Math.cos(ang) * t0 * 540;
        const y0 = cy + Math.sin(ang) * t0 * 410 + t0 * t0 * grav;
        const alpha = clamp((1 - life * 0.9) * intensity, 0, 1);
        const isSpark = hot && i % 2 === 0;
        if (isSpark) {
          const col = i % 4 === 0 ? "#FEF08A" : "#FB923C";
          return (
            <g key={i} opacity={alpha}>
              <line x1={x0} y1={y0} x2={x} y2={y} stroke={col} strokeWidth={5.2 * (1 - life * 0.45)} strokeLinecap="round" opacity={0.32} />
              <line x1={x0} y1={y0} x2={x} y2={y} stroke={col} strokeWidth={2.3 * (1 - life * 0.45)} strokeLinecap="round" />
              <circle cx={x} cy={y} r={3.2 * (1 - life * 0.45)} fill="url(#mb-sparkTip)" />
            </g>
          );
        }
        const spinDeg = (f * (7 + rand(i, 59) * 8) + i * 50) % 360;
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${spinDeg.toFixed(1)})`} opacity={alpha * 0.78}>
            <path d="M -14,0 C -10,-12 2,-12 4,0 C 6,10 16,10 20,-2" fill="none" stroke={i % 3 === 0 ? "#CBD5E1" : "#60A5FA"} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M -14,0 C -10,-12 2,-12 4,0 C 6,10 16,10 20,-2" fill="none" stroke="#FFFFFF" strokeWidth={1.1} strokeLinecap="round" opacity={0.55} />
          </g>
        );
      })}
    </svg>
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
