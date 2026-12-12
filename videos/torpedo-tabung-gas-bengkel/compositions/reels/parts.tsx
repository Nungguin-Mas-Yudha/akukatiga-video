import React from "react";
import { prog, ease } from "../../../../engine/full-visual/src/engine";

/**
 * True 2.5D Cinematic Primitives — Bahaya Torpedo Tabung Gas Bengkel (2.000 PSI).
 * Gritty Indonesian welding bay depth plane (raw red-brick wall, corrugated roof rafters,
 * oil-stained concrete), specular high-pressure O2 & C2H2 steel cylinders, Mach-diamond
 * supersonic thrust jets, flying brick debris & welding sparks.
 * Zero AI-slop cards, zero ghost watermarks, zero spoiler banners.
 */

export const FONT = {
  display: "Figtree, sans-serif",
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export function rand(i: number, seed = 97): number {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function dampedOsc(f: number, at: number, amp = 1, freq = 0.52, decay = 0.095): number {
  const dt = f - at;
  if (dt <= 0) return 0;
  return Math.sin(dt * freq) * Math.exp(-dt * decay) * amp;
}

export const CinemaStage: React.FC<{
  bg?: string;
  joltX?: number;
  joltY?: number;
  children: React.ReactNode;
}> = ({ bg = "#110E0D", joltX = 0, joltY = 0, children }) => (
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

/** Indonesian Welding Bay Environmental Backdrop (Far 2.5D Plane) */
export const WeldingBayBackdrop25D: React.FC<{ safeDaylight?: boolean; fireGlow?: number }> = ({
  safeDaylight = false,
  fireGlow = 0,
}) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <linearGradient id="tg-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={safeDaylight ? "#162A30" : "#1C1716"} />
        <stop offset="68%" stopColor={safeDaylight ? "#213A42" : "#2B2220"} />
        <stop offset="100%" stopColor="#120E0D" />
      </linearGradient>
      <radialGradient id="tg-warm" cx="62%" cy="32%" r="62%">
        <stop offset="0%" stopColor={safeDaylight ? "#BAE6FD" : "#F59E0B"} stopOpacity={safeDaylight ? 0.24 : 0.18 + 0.45 * fireGlow} />
        <stop offset="100%" stopColor="#120E0D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="tg-concrete" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3B3E44" />
        <stop offset="28%" stopColor="#25282E" />
        <stop offset="100%" stopColor="#0E1014" />
      </linearGradient>
    </defs>

    <rect width={1080} height={1080} fill="url(#tg-wall)" />

    {/* Weathered raw brick wall mortar courses */}
    <g stroke="#140F0E" strokeWidth={2.5} opacity={safeDaylight ? 0.26 : 0.48}>
      {Array.from({ length: 14 }).map((_, r) => {
        const y = 90 + r * 48;
        return (
          <g key={r}>
            <line x1={0} y1={y} x2={1080} y2={y} />
            {Array.from({ length: 10 }).map((__, c) => {
              const x = c * 116 + (r % 2 === 0 ? 0 : 58);
              return <line key={c} x1={x} y1={y} x2={x} y2={y + 48} />;
            })}
          </g>
        );
      })}
    </g>

    {/* Overhead Industrial Steel Roof Trusses */}
    <g stroke="#334155" strokeWidth={6} opacity={0.45}>
      <line x1={0} y1={132} x2={1080} y2={132} />
      <line x1={0} y1={188} x2={1080} y2={188} />
      {[80, 260, 440, 620, 800, 980].map((x) => (
        <path key={x} d={`M ${x},132 L ${x + 90},188 L ${x + 180},132`} fill="none" />
      ))}
    </g>

    {/* Poured Concrete Workshop Floor */}
    <rect x={0} y={764} width={1080} height={316} fill="url(#tg-concrete)" />
    <line x1={0} y1={766} x2={1080} y2={766} stroke={safeDaylight ? "#34D399" : "#57534E"} strokeWidth={3.5} opacity={0.6} />

    {/* Ambient Welding Bay Glow / Fire Illumination */}
    <rect width={1080} height={1080} fill="url(#tg-warm)" />
  </svg>
);

/** Specular 2.5D High-Pressure Industrial Steel Gas Cylinder (O2 Blue or C2H2 Maroon) */
export const SteelGasCylinder25D: React.FC<{
  gas?: "O2" | "C2H2";
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
  valveState?: "intact" | "sheared" | "capped";
  jetPower?: number;
  f?: number;
}> = ({ gas = "O2", x = 540, y = 760, scale = 1, rot = 0, valveState = "intact", jetPower = 0, f = 0 }) => {
  const isO2 = gas === "O2";
  const gid = `cyl-${gas}-${valveState}`;
  const pulse = 0.88 + 0.12 * Math.sin(f * 1.8);

  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${gid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isO2 ? "#0C4A6E" : "#4C0519"} />
          <stop offset="22%" stopColor={isO2 ? "#38BDF8" : "#F43F5E"} />
          <stop offset="46%" stopColor={isO2 ? "#0284C7" : "#9F1239"} />
          <stop offset="82%" stopColor={isO2 ? "#075985" : "#881337"} />
          <stop offset="100%" stopColor="#082F49" />
        </linearGradient>
        <linearGradient id={`${gid}-brass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="35%" stopColor="#FEF08A" />
          <stop offset="72%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${gid}-jet`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="26%" stopColor="#BAE6FD" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Supersonic Mach-Diamond Gas Thrust Jet erupting out of sheared neck */}
      {valveState === "sheared" && jetPower > 0.02 && (
        <g opacity={clamp(jetPower, 0, 1)}>
          <polygon
            points={`-12,-462 12,-462 ${(74 * pulse).toFixed(1)},${(-462 - 360 * jetPower * pulse).toFixed(1)} ${(-74 * pulse).toFixed(1)},${(-462 - 360 * jetPower * pulse).toFixed(1)}`}
            fill={`url(#${gid}-jet)`}
          />
          {/* Mach shock diamonds */}
          {[0, 1, 2, 3].map((d) => {
            const dy = -492 - d * 68 * jetPower;
            const w = 16 - d * 2.5;
            return (
              <polygon
                key={d}
                points={`0,${dy - 24} ${w},${dy} 0,${dy + 24} ${-w},${dy}`}
                fill="#FFFFFF"
                opacity={0.85 - d * 0.16}
              />
            );
          })}
        </g>
      )}

      {/* Heavy Seamless Drawn Steel Cylinder Body (origin at flat bottom center 0,0) */}
      <path
        d="M -58,0 L -58,-345 C -58,-392 -34,-422 -22,-432 L 22,-432 C 34,-422 58,-392 58,-345 L 58,0 Z"
        fill={`url(#${gid}-body)`}
        stroke="#0F172A"
        strokeWidth={4}
      />
      {/* Specular steel highlight stripe */}
      <path
        d="M -36,-14 L -36,-340 C -36,-376 -22,-402 -12,-416"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={9}
        strokeLinecap="round"
        opacity={0.26}
      />
      {/* Welded base foot ring */}
      <rect x={-60} y={-18} width={120} height={18} rx={4} fill="#0F172A" opacity={0.55} />

      {/* Diegetic Painted Industrial Stencil on Cylinder Shoulder */}
      <text x={0} y={-255} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.mono} fontSize={44} fontWeight={900} opacity={0.86}>
        {isO2 ? "O₂" : "C₂H₂"}
      </text>
      <text x={0} y={-222} textAnchor="middle" fill="#E2E8F0" fontFamily={FONT.mono} fontSize={18} fontWeight={700} opacity={0.7}> {/* texture */}
        {isO2 ? "2000 PSI" : "ACETYLENE"}
      </text>

      {/* Threaded Neck Ring */}
      <rect x={-24} y={-452} width={48} height={22} rx={3} fill="#475569" stroke="#0F172A" strokeWidth={3} />

      {/* Valve State: Intact Brass Valve | Sheared Jagged Stump | Green Protective Steel Cap */}
      {valveState === "intact" && (
        <g>
          <rect x={-14} y={-494} width={28} height={42} fill={`url(#${gid}-brass)`} stroke="#451A03" strokeWidth={2.5} />
          {/* Side discharge outlet */}
          <rect x={12} y={-484} width={24} height={16} rx={2} fill={`url(#${gid}-brass)`} stroke="#451A03" strokeWidth={2} />
          {/* Cast iron handwheel */}
          <rect x={-32} y={-508} width={64} height={14} rx={6} fill="#1E293B" stroke="#94A3B8" strokeWidth={2.5} />
        </g>
      )}

      {valveState === "sheared" && (
        <path d="M -14,-452 L -10,-466 L 0,-458 L 8,-468 L 14,-452 Z" fill="#FBBF24" stroke="#451A03" strokeWidth={2} />
      )}

      {valveState === "capped" && (
        <g>
          <path
            d="M -30,-446 L -30,-502 C -30,-524 -16,-536 0,-536 C 16,-536 30,-524 30,-502 L 30,-446 Z"
            fill="#10B981"
            stroke="#064E3B"
            strokeWidth={4}
          />
          <rect x={-16} y={-498} width={32} height={14} rx={5} fill="#064E3B" />
        </g>
      )}
    </g>
  );
};

/** Flying Welding Comet Sparks, Faceted Brick/Concrete Rubble & Dust Plumes (2.5D Lens Plane) */
export const WeldingSparks25D: React.FC<{
  f: number;
  cx?: number;
  cy?: number;
  count?: number;
  intensity?: number;
  debris?: boolean;
}> = ({ f, cx = 540, cy = 540, count = 28, intensity = 1, debris = false }) => {
  if (intensity <= 0.02) return null;
  return (
    <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="tg-dust-puff" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6D3D1" stopOpacity="0.46" />
          <stop offset="60%" stopColor="#A8A29E" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#78716C" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: count }).map((_, i) => {
        const ang = rand(i, 13) * Math.PI * 2;
        const speed = 4.8 + rand(i, 29) * 14.5;
        const life = ((f * speed + rand(i, 47) * 340) % 440) / 440;
        const dist = 560 * (0.7 + rand(i, 83) * 0.5);
        const grav = 260 + rand(i, 71) * 110;
        const x = cx + Math.cos(ang) * life * dist;
        const y = cy + Math.sin(ang) * life * dist * 0.8 + life * life * grav;
        const prev = Math.max(0, life - (0.045 + rand(i, 91) * 0.035));
        const x0 = cx + Math.cos(ang) * prev * dist;
        const y0 = cy + Math.sin(ang) * prev * dist * 0.8 + prev * prev * grav;
        const fade = clamp((1 - life * 0.92) * intensity, 0, 1);

        // Billowing concrete/brick dust puffs mixed into debris blasts
        if (debris && i % 5 === 0) {
          const pr = (22 + rand(i, 107) * 32) * (0.55 + life * 1.15);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={pr}
              fill="url(#tg-dust-puff)"
              opacity={fade * 0.72}
            />
          );
        }

        // Jagged 3D-shaded polygonal brick & concrete rubble chunks
        if (debris && i % 2 === 0) {
          const s = 11 + rand(i, 61) * 19;
          const isBrick = i % 4 === 0;
          const rot = (f * (6 + rand(i, 113) * 7) * (i % 6 === 0 ? -1 : 1) + i * 47).toFixed(1);
          return (
            <g
              key={i}
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})`}
              opacity={fade * 0.94}
            >
              <polygon
                points={`${(-s * 0.55).toFixed(1)},${(-s * 0.25).toFixed(1)} ${(s * 0.15).toFixed(1)},${(-s * 0.52).toFixed(1)} ${(s * 0.62).toFixed(1)},${(-s * 0.08).toFixed(1)} ${(s * 0.35).toFixed(1)},${(s * 0.48).toFixed(1)} ${(-s * 0.42).toFixed(1)},${(s * 0.36).toFixed(1)}`}
                fill={isBrick ? "#9A3412" : "#78716C"}
                stroke="#1C1917"
                strokeWidth={1.6}
              />
              {/* Lit top bevel facet */}
              <polygon
                points={`${(-s * 0.55).toFixed(1)},${(-s * 0.25).toFixed(1)} ${(s * 0.15).toFixed(1)},${(-s * 0.52).toFixed(1)} ${(s * 0.32).toFixed(1)},${(-s * 0.05).toFixed(1)} ${(-s * 0.18).toFixed(1)},${(s * 0.08).toFixed(1)}`}
                fill={isBrick ? "#EA580C" : "#D6D3D1"}
                opacity={0.62}
              />
            </g>
          );
        }

        // Tapered incandescent comet spark (bloom tail + crisp filament + white-hot molten tip)
        const hot = i % 3 === 0;
        const w = (2.6 + rand(i, 53) * 2.4) * (1 - life * 0.45);
        return (
          <g key={i} opacity={fade}>
            <line
              x1={x0}
              y1={y0}
              x2={x}
              y2={y}
              stroke="#EA580C"
              strokeWidth={w * 2.3}
              strokeLinecap="round"
              opacity={0.38}
            />
            <line
              x1={x0}
              y1={y0}
              x2={x}
              y2={y}
              stroke={hot ? "#FEF08A" : "#FB923C"}
              strokeWidth={w}
              strokeLinecap="round"
            />
            <circle cx={x} cy={y} r={w * 0.85} fill="#FFFFFF" opacity={0.95} />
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
