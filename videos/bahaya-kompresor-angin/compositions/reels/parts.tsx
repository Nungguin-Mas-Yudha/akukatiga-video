import React from "react";
import { prog, ease } from "../../../../engine/full-visual/src/engine";

/**
 * True 2.5D Cinematic Primitives — Bahaya Kompresor Angin (Air Embolism).
 * Authentic Indonesian workshop depth layers, volumetric bokeh dust & air turbulence,
 * sculpted cast-aluminum blow gun with anatomically accurate 5-fingered mechanic grip,
 * biconcave discoid erythrocytes & refractive specular air-embolism bubbles.
 */

export const FONT = {
  display: "Figtree, sans-serif",
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export function rand(i: number, seed = 53): number {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function dampedOsc(f: number, at: number, amp = 1, freq = 0.44, decay = 0.1): number {
  const dt = f - at;
  if (dt <= 0) return 0;
  return Math.sin(dt * freq) * Math.exp(-dt * decay) * amp;
}

export const CinemaStage: React.FC<{
  bg?: string;
  joltX?: number;
  joltY?: number;
  children: React.ReactNode;
}> = ({ bg = "#141210", joltX = 0, joltY = 0, children }) => (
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

export const WorkshopBackdrop25D: React.FC<{ cool?: boolean }> = ({ cool = false }) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080">
    <defs>
      <linearGradient id="ka-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={cool ? "#0D1A1F" : "#181615"} />
        <stop offset="68%" stopColor={cool ? "#14272D" : "#24211E"} />
        <stop offset="100%" stopColor="#0D0C0B" />
      </linearGradient>
      <linearGradient id="ka-lamp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={cool ? "#A7F3D0" : "#FDE68A"} stopOpacity="0.22" />
        <stop offset="100%" stopColor={cool ? "#A7F3D0" : "#FDE68A"} stopOpacity="0" />
      </linearGradient>
      <linearGradient id="ka-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={cool ? "#22393F" : "#35312D"} />
        <stop offset="100%" stopColor="#0B0A09" />
      </linearGradient>
    </defs>

    <rect width={1080} height={1080} fill="url(#ka-wall)" />
    {Array.from({ length: 18 }).map((_, i) => (
      <rect key={i} x={i * 62} y={70} width={22} height={680} fill="#090807" opacity={0.28} />
    ))}
    <rect x={0} y={136} width={1080} height={18} fill="#1E293B" opacity={0.8} />
    {[270, 810].map((lx, i) => (
      <g key={i}>
        <polygon points={`${lx - 26},178 ${lx + 26},178 ${lx + 190},760 ${lx - 190},760`} fill="url(#ka-lamp)" />
        <path d={`M ${lx - 42},178 L ${lx - 22},154 L ${lx + 22},154 L ${lx + 42},178 Z`} fill="#334155" stroke="#64748B" strokeWidth={2} />
        <rect x={lx - 24} y={175} width={48} height={6} rx={3} fill={cool ? "#A7F3D0" : "#FEF3C7"} />
      </g>
    ))}
    <g transform="translate(185 690)" opacity={0.55}>
      <rect x={-120} y={-56} width={240} height={92} rx={44} fill="#991B1B" stroke="#DC2626" strokeWidth={2.5} />
      <rect x={-90} y={-40} width={180} height={14} rx={7} fill="#FCA5A5" opacity={0.18} />
      <rect x={-52} y={-96} width={104} height={42} rx={6} fill="#334155" />
      <circle cx={-82} cy={46} r={16} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
      <circle cx={82} cy={46} r={16} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
    </g>
    <rect x={0} y={744} width={1080} height={336} fill="url(#ka-floor)" />
    <line x1={0} y1={746} x2={1080} y2={746} stroke={cool ? "#34D399" : "#78716C"} strokeWidth={3} opacity={0.45} />
  </svg>
);

/** Multi-Depth Volumetric Bokeh Workshop Dust & Turbulent Air Streaks */
export const ShopDustMotes: React.FC<{ f: number; count?: number; color?: string; speedX?: number; opacity?: number }> = ({
  f,
  count = 28,
  color = "#FDE68A",
  speedX = -2.8,
  opacity = 0.48,
}) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <defs>
      <radialGradient id="sd-bokeh" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={color} stopOpacity="0.92" />
        <stop offset="45%" stopColor={color} stopOpacity="0.34" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    {Array.from({ length: count }).map((_, i) => {
      const layer = i % 3;
      const mult = layer === 0 ? 0.5 : layer === 1 ? 1.2 : 2.1;
      const x = ((rand(i, 17) * 1240 + f * speedX * mult + 4960) % 1240) - 80;
      const y = 130 + rand(i, 31) * 780 + Math.sin(f * (0.04 + rand(i, 19) * 0.05) + i * 2.3) * (12 + layer * 10);
      if (layer === 1 && Math.abs(speedX) > 4) {
        const len = 14 + Math.abs(speedX) * 2.4;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x + len}
            y2={y + Math.sin(f * 0.1 + i) * 4}
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            opacity={opacity * (0.25 + 0.45 * rand(i, 11))}
          />
        );
      }
      const r = layer === 0 ? 1.4 + rand(i, 43) * 2.2 : 5 + rand(i, 43) * 9;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={layer === 2 ? "url(#sd-bokeh)" : color}
          opacity={opacity * (layer === 2 ? 0.34 : 0.65) * (0.35 + 0.65 * rand(i, 11))}
        />
      );
    })}
  </svg>
);

/** Authentic Biconcave Discoid Erythrocyte (Red Blood Cell) */
export const Erythrocyte25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rot = 0, opacity = 0.92 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`} opacity={opacity}>
    <ellipse cx={0} cy={0} rx={21} ry={12.5} fill="#DC2626" stroke="#FCA5A5" strokeWidth={1.8} />
    <ellipse cx={0} cy={1} rx={10.5} ry={5.4} fill="#7F1D1D" opacity={0.85} />
    <path d="M -12,-6 Q -3,-9.5 6,-7" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Translucent Refractive Air-Embolism Sphere with Specular Highlight & Caustic Rim Crescent */
export const AirBubble25D: React.FC<{
  x: number;
  y: number;
  r: number;
  opacity?: number;
}> = ({ x, y, r, opacity = 0.92 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity}>
    <circle cx={0} cy={0} r={r} fill="rgba(56,189,248,0.22)" stroke="#BAE6FD" strokeWidth={Math.max(1.5, r * 0.08)} />
    <circle cx={0} cy={0} r={r * 0.88} fill="none" stroke="#0284C7" strokeWidth={Math.max(1, r * 0.06)} opacity={0.55} />
    {/* Lower-right internal caustic crescent */}
    <path
      d={`M ${(r * 0.12).toFixed(1)},${(r * 0.66).toFixed(1)} A ${(r * 0.68).toFixed(1)} ${(r * 0.68).toFixed(1)} 0 0 0 ${(r * 0.68).toFixed(1)},${(r * 0.08).toFixed(1)}`}
      fill="none"
      stroke="#E0F2FE"
      strokeWidth={Math.max(1.8, r * 0.14)}
      strokeLinecap="round"
      opacity={0.78}
    />
    {/* Crisp top-left specular catchlight */}
    <ellipse cx={-r * 0.32} cy={-r * 0.34} rx={r * 0.24} ry={r * 0.14} fill="#FFFFFF" opacity={0.9} transform={`rotate(-32 ${(-r * 0.32).toFixed(1)} ${(-r * 0.34).toFixed(1)})`} />
    <circle cx={-r * 0.12} cy={-r * 0.5} r={Math.max(1.4, r * 0.07)} fill="#FFFFFF" opacity={0.75} />
  </g>
);

/** Sculpted 2.5D Industrial Cast-Aluminum Air Blow Gun + Optional Anatomically Accurate 5-Fingered Mechanic Grip */
export const SculptedBlowGun25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  angle?: number;
  flipX?: boolean;
  firing?: number;
  safetyNozzle?: boolean;
  showHand?: boolean;
  f?: number;
}> = ({ x, y, scale = 1, angle = 0, flipX = false, firing = 0, safetyNozzle = false, showHand = false, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flipX ? -scale : scale} ${scale}) rotate(${angle.toFixed(1)})`}>
    <defs>
      <linearGradient id="bg-alum" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="48%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="bg-jet" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="bg-skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EAB896" />
        <stop offset="55%" stopColor="#CF8E64" />
        <stop offset="100%" stopColor="#9A5B3A" />
      </linearGradient>
    </defs>

    {/* Coiled bright-orange polyurethane air supply hose */}
    <path d="M -68,128 C -86,196 -142,208 -136,260 C -130,308 -72,306 -80,368" fill="none" stroke="#EA580C" strokeWidth={18} strokeLinecap="round" />
    <path d="M -68,128 C -86,196 -142,208 -136,260 C -130,308 -72,306 -80,368" fill="none" stroke="#FDBA74" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
    <rect x={-82} y={102} width={28} height={32} rx={4} fill="#FACC15" stroke="#854D0E" strokeWidth={2.5} />

    {/* Cast-Aluminum Pistol Grip & Body */}
    <path
      d="M -102,-24 L 46,-24 C 58,-24 64,-14 64,-2 L 64,22 C 64,34 54,40 42,40 L -22,40 L -42,108 L -90,108 L -78,40 L -102,40 C -114,40 -122,30 -122,18 L -122,-4 C -122,-16 -114,-24 -102,-24 Z"
      fill="url(#bg-alum)"
      stroke="#1E293B"
      strokeWidth={3.5}
    />
    <rect x={-106} y={-14} width={152} height={10} rx={5} fill="#FFFFFF" opacity={0.45} />
    <path d="M -22,40 L -4,86 L -22,90 L -36,40 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth={2} />

    {/* Optional Anatomically Sculpted 5-Fingered Mechanic Hand Gripping Pistol Handle & Trigger */}
    {showHand && (
      <g>
        {/* Contoured Forearm Coverall Sleeve (tapers naturally toward wrist cuff) */}
        <path
          d="M -146,24 C -196,26 -264,34 -328,46 L -320,136 C -260,126 -196,114 -142,102 Z"
          fill="#1E3A5F"
          stroke="#0F172A"
          strokeWidth={3}
        />
        {/* Sleeve cuff fold & stitching */}
        <path d="M -154,26 C -150,52 -148,78 -150,102" fill="none" stroke="#60A5FA" strokeWidth={2.5} opacity={0.45} />
        {/* Wrist & Back of Hand (Metacarpal Arch flowing into grip rear) */}
        <path
          d="M -146,30 C -122,26 -100,26 -80,38 C -72,44 -72,94 -84,104 C -104,108 -126,106 -144,96 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        {/* 2. Index finger extending forward & curling around red trigger */}
        <path
          d="M -86,38 C -64,38 -38,40 -16,44 C -8,46 -8,58 -18,60 C -36,60 -62,58 -84,56 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* 3. Middle finger wrapped snugly under trigger guard */}
        <path
          d="M -84,56 C -64,56 -42,58 -26,60 C -18,62 -18,74 -28,75 C -46,76 -66,74 -84,72 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* 4. Ring finger wrapped cleanly around handle */}
        <path
          d="M -84,72 C -66,72 -48,74 -34,76 C -26,78 -26,89 -36,90 C -52,90 -68,88 -84,86 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* 5. Pinky finger tucked neatly at grip base */}
        <path
          d="M -84,86 C -68,86 -52,88 -42,90 C -34,92 -36,102 -46,103 C -60,104 -72,102 -84,100 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />
        {/* 1. Thumb resting naturally along upper side of tang/frame (overlapping palm web!) */}
        <path
          d="M -116,42 C -104,26 -80,18 -56,22 C -46,24 -44,35 -56,38 C -72,41 -86,44 -96,52 C -106,56 -118,52 -116,42 Z"
          fill="url(#bg-skin)"
          stroke="#7C4426"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        {/* Subtle thumbnail & knuckle crease highlights */}
        <path d="M -56,25 C -50,26 -49,33 -55,34" fill="none" stroke="#FDE2CC" strokeWidth={2} strokeLinecap="round" opacity={0.75} />
        <path d="M -98,48 C -94,64 -94,82 -98,94" fill="none" stroke="#9A5B3A" strokeWidth={2} strokeLinecap="round" opacity={0.45} />
      </g>
    )}

    <rect x={64} y={-10} width={156} height={22} rx={5} fill="url(#bg-alum)" stroke="#334155" strokeWidth={2.5} />

    {safetyNozzle ? (
      <g transform="translate(220 1)">
        <rect x={0} y={-18} width={44} height={36} rx={8} fill="#059669" stroke="#A7F3D0" strokeWidth={3} />
        <circle cx={22} cy={-8} r={4.5} fill="#042F2E" />
        <circle cx={22} cy={8} r={4.5} fill="#042F2E" />
        {firing > 0.1 && (
          <g opacity={firing * 0.78}>
            <path d="M 22,-18 L 4,-74 L 42,-74 Z" fill="rgba(52,211,153,0.45)" />
            <path d="M 22,18 L 4,74 L 42,74 Z" fill="rgba(52,211,153,0.45)" />
          </g>
        )}
      </g>
    ) : (
      <polygon points="220,-10 256,-4 256,6 220,12" fill="#FACC15" stroke="#854D0E" strokeWidth={2} />
    )}

    {firing > 0.04 && (
      <g opacity={firing}>
        <polygon
          points={`${safetyNozzle ? 264 : 256},-5 ${safetyNozzle ? 490 : 620},${-78 - Math.sin(f * 0.85) * 14} ${safetyNozzle ? 490 : 620},${78 + Math.sin(f * 0.85) * 14} ${safetyNozzle ? 264 : 256},7`}
          fill="url(#bg-jet)"
        />
        {[-22, 0, 22].map((dy, i) => {
          const shift = (f * 18 + i * 74) % 210;
          return (
            <line
              key={i}
              x1={264 + shift}
              y1={dy * (0.4 + shift / 240)}
              x2={336 + shift}
              y2={dy * (0.6 + shift / 210)}
              stroke="#FFFFFF"
              strokeWidth={4}
              strokeLinecap="round"
              opacity={clamp(1 - shift / 210, 0.1, 0.85)}
            />
          );
        })}
      </g>
    )}
  </g>
);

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
