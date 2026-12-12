import React from "react";
import { prog, ease } from "../../../../engine/full-visual/src/engine";

/**
 * True 2.5D Cinematic Primitives — Suspension Trauma Harness.
 * Anatomically proportioned human silhouettes (real head/jaw/neck/trapezius, contoured limbs,
 * 5-fingered gloved hands, detailed safety boots), authentic 4-chamber anatomical heart,
 * biconcave discoid red blood cells, and multi-depth bokeh atmospheric wind motes.
 */

export const FONT = {
  display: "Figtree, sans-serif",
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export function rand(i: number, seed = 37): number {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function dampedOsc(f: number, at: number, amp = 1, freq = 0.42, decay = 0.095): number {
  const dt = f - at;
  if (dt <= 0) return 0;
  return Math.sin(dt * freq) * Math.exp(-dt * decay) * amp;
}

export const CinemaStage: React.FC<{
  bg?: string;
  joltX?: number;
  joltY?: number;
  tiltDeg?: number;
  children: React.ReactNode;
}> = ({ bg = "#0C121D", joltX = 0, joltY = 0, tiltDeg = 0, children }) => (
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
        perspectiveOrigin: "50% 50%",
        willChange: joltX || joltY || tiltDeg ? "transform" : undefined,
        transform:
          joltX || joltY || tiltDeg
            ? `translate3d(${joltX.toFixed(2)}px, ${joltY.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`
            : undefined,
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
  tiltX?: number;
  tiltY?: number;
  blur?: number;
  opacity?: number;
  children: React.ReactNode;
}> = ({
  f,
  start,
  dur = 520,
  depth = 1,
  panX = 0,
  panY = 0,
  zoom = 0.055,
  tiltX = 0,
  tiltY = 0,
  blur = 0,
  opacity = 1,
  children,
}) => {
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
        transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1) rotateX(${(tiltX * (1 - k * 0.4)).toFixed(2)}deg) rotateY(${(tiltY * (1 - k * 0.4)).toFixed(2)}deg)`,
      }}
    >
      {children}
    </div>
  );
};

export const SkylineBackdrop25D: React.FC<{
  f: number;
  start: number;
  warmth?: number;
}> = ({ f, start, warmth = 0 }) => {
  const towers = [
    { x: 40, w: 120, h: 420 },
    { x: 180, w: 155, h: 520 },
    { x: 355, w: 110, h: 380 },
    { x: 490, w: 165, h: 470 },
    { x: 680, w: 135, h: 540 },
    { x: 835, w: 150, h: 430 },
    { x: 990, w: 110, h: 360 },
  ];
  const cloudDrift = ((f - start) * 0.25) % 240;

  return (
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <defs>
        <linearGradient id="st-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={warmth > 0.5 ? "#17324D" : "#0B1324"} />
          <stop offset="52%" stopColor={warmth > 0.5 ? "#2B4F6E" : "#18263F"} />
          <stop offset="86%" stopColor={warmth > 0.5 ? "#5C6F7E" : "#2D293A"} />
          <stop offset="100%" stopColor="#0E131D" />
        </linearGradient>
        <linearGradient id="st-lamp-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1080} fill="url(#st-sky-grad)" />
      <g opacity={0.18} transform={`translate(${-cloudDrift} 0)`}>
        <ellipse cx={280} cy={280} rx={260} ry={44} fill="#94A3B8" />
        <ellipse cx={840} cy={340} rx={300} ry={52} fill="#CBD5E1" />
        <ellipse cx={1260} cy={290} rx={260} ry={44} fill="#94A3B8" />
      </g>
      {towers.map((t, i) => (
        <g key={i} opacity={0.55}>
          <rect x={t.x} y={1080 - t.h} width={t.w} height={t.h} fill={warmth > 0.5 ? "#1E2D3D" : "#111A2B"} />
          {Array.from({ length: 10 }).map((_, wi) => {
            const wx = t.x + 16 + (wi % 3) * 36;
            const wy = 1080 - t.h + 26 + Math.floor(wi / 3) * 44;
            if (wx > t.x + t.w - 20) return null;
            return (
              <rect
                key={wi}
                x={wx}
                y={wy}
                width={18}
                height={10}
                rx={1}
                fill={wi % 2 === 0 ? "#FDE68A" : "#93C5FD"}
                opacity={0.18 + rand(i * 11 + wi, 13) * 0.25}
              />
            );
          })}
        </g>
      ))}
      <g opacity={0.28} stroke="#64748B" strokeWidth={4}>
        <line x1={820} y1={180} x2={820} y2={980} />
        <line x1={620} y1={240} x2={1060} y2={200} />
        <line x1={820} y1={180} x2={640} y2={240} strokeWidth={2} />
        <line x1={820} y1={180} x2={1040} y2={202} strokeWidth={2} />
      </g>
      <rect x={0} y={660} width={1080} height={420} fill="url(#st-lamp-beam)" opacity={0.35} />
    </svg>
  );
};

/** Multi-Depth Atmospheric High-Altitude Wind Streaks & Soft Bokeh Dust Motes */
export const WindMotes: React.FC<{ f: number; count?: number; color?: string; speedX?: number; opacity?: number }> = ({
  f,
  count = 26,
  color = "#E2E8F0",
  speedX = 3.2,
  opacity = 0.5,
}) => (
  <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <defs>
      <radialGradient id="wm-bokeh" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={color} stopOpacity="0.95" />
        <stop offset="45%" stopColor={color} stopOpacity="0.35" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    {Array.from({ length: count }).map((_, i) => {
      const layer = i % 3; // 0 = far tiny sharp, 1 = mid wind streak, 2 = near soft bokeh
      const speedMult = layer === 0 ? 0.55 : layer === 1 ? 1.3 : 1.9;
      const x = ((rand(i, 19) * 1240 + f * speedX * speedMult + 2480) % 1240) - 80;
      const y = 120 + rand(i, 41) * 820 + Math.sin(f * (0.03 + rand(i, 11) * 0.04) + i * 2.1) * (12 + layer * 10);
      if (layer === 1) {
        const len = 18 + rand(i, 61) * 34;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x + len}
            y2={y + Math.sin(f * 0.05 + i) * 3}
            stroke={color}
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={opacity * (0.2 + 0.45 * rand(i, 7))}
          />
        );
      }
      const r = layer === 0 ? 1.5 + rand(i, 53) * 2.2 : 5 + rand(i, 53) * 8;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={layer === 2 ? "url(#wm-bokeh)" : color}
          opacity={opacity * (layer === 2 ? 0.35 : 0.65) * (0.4 + 0.6 * rand(i, 7))}
        />
      );
    })}
  </svg>
);

/** Authentic Biconcave Discoid Erythrocyte (Red Blood Cell) with Central Dimple & Specular Rim */
export const Erythrocyte25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  tint?: "oxygenated" | "deoxygenated" | "toxic";
  opacity?: number;
}> = ({ x, y, scale = 1, rot = 0, tint = "oxygenated", opacity = 0.92 }) => {
  const outer = tint === "toxic" ? "#84CC16" : tint === "deoxygenated" ? "#991B1B" : "#DC2626";
  const rim = tint === "toxic" ? "#ECFCCB" : tint === "deoxygenated" ? "#F87171" : "#FCA5A5";
  const dimple = tint === "toxic" ? "#3F6212" : tint === "deoxygenated" ? "#450A0A" : "#7F1D1D";
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`} opacity={opacity}>
      <ellipse cx={0} cy={0} rx={15} ry={9.5} fill={outer} stroke={rim} strokeWidth={1.6} />
      <ellipse cx={0} cy={0.8} rx={7.5} ry={4.2} fill={dimple} opacity={0.85} />
      <path d="M -9,-4.5 Q -3,-7.5 4,-5.5" fill="none" stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/** Authentic Sculpted Anatomical Human Heart (Aortic Arch, Vena Cava, Pulmonary Trunk, Ventricles & Coronary Vessels) */
export const AnatomicalHeart25D: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  beat?: number;
  distressed?: boolean;
}> = ({ x = 0, y = 0, scale = 1, beat = 1, distressed = false }) => (
  <g transform={`translate(${x} ${y}) scale(${(scale * beat).toFixed(3)})`}>
    <defs>
      <radialGradient id="ah-myo" cx="38%" cy="34%" r="68%">
        <stop offset="0%" stopColor={distressed ? "#F87171" : "#EF4444"} />
        <stop offset="48%" stopColor="#B91C1C" />
        <stop offset="100%" stopColor="#450A0A" />
      </radialGradient>
      <linearGradient id="ah-aorta" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCA5A5" />
        <stop offset="50%" stopColor="#DC2626" />
        <stop offset="100%" stopColor="#7F1D1D" />
      </linearGradient>
      <linearGradient id="ah-vc" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1D4ED8" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>

    {/* Superior Vena Cava (upper anatomical right / viewer left) */}
    <path d="M -38,-18 L -42,-68 L -22,-68 L -18,-22 Z" fill="url(#ah-vc)" stroke="#172554" strokeWidth={2} />
    {/* Aortic Arch curving over top with 3 arterial branches */}
    <path
      d="M -12,-24 C -16,-68 24,-80 36,-44 L 38,-14 L 18,-14 L 18,-40 C 12,-56 -2,-52 0,-24 Z"
      fill="url(#ah-aorta)"
      stroke="#450A0A"
      strokeWidth={2.2}
    />
    <path d="M -6,-56 L -8,-74 M 6,-62 L 8,-78 M 18,-58 L 24,-74" stroke="#DC2626" strokeWidth={6} strokeLinecap="round" />

    {/* Pulmonary Artery Trunk branching diagonally */}
    <path d="M -2,-10 C 4,-38 22,-46 48,-40 L 46,-26 C 28,-30 16,-24 14,-8 Z" fill="#60A5FA" stroke="#1E3A8A" strokeWidth={2} />

    {/* Asymmetric Tilted Muscular Ventricular Body (Apex pointing down-right anatomically!) */}
    <path
      d="M -36,-22 C -58,-8 -56,30 -32,54 C -12,74 14,82 28,74 C 46,62 56,28 50,-4 C 44,-26 22,-32 2,-26 C -16,-32 -28,-30 -36,-22 Z"
      fill="url(#ah-myo)"
      stroke={distressed ? "#FEF08A" : "#FCA5A5"}
      strokeWidth={2.4}
    />
    {/* Right Auricle Flap */}
    <path d="M -42,-16 C -52,-26 -30,-38 -18,-20 C -26,-8 -36,-8 -42,-16 Z" fill="#991B1B" stroke="#450A0A" strokeWidth={1.8} />

    {/* Anterior Interventricular Coronary Artery & Branches */}
    <path d="M 4,-16 C -2,8 8,32 20,64 M 2,12 C -14,20 -24,34 -28,46 M 8,28 C 22,34 32,44 38,54" fill="none" stroke="#FCA5A5" strokeWidth={2.2} strokeLinecap="round" opacity={0.78} />
    {/* Specular moist pericardial highlight */}
    <path d="M -24,0 C -30,18 -22,36 -10,48" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.22} />
  </g>
);

/** Reusable Anatomically Sculpted 5-Fingered Gloved Hand (inward radial thumb + 4 natural fingers) */
const GlovedHand5Fingers: React.FC<{ x: number; y: number; side: "left" | "right"; rot?: number }> = ({ x, y, side, rot = 0 }) => {
  const flip = side === "left" ? 1 : -1; // thumb ALWAYS points inward toward thigh/body!
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${flip} 1)`}>
      {/* Fitted glove wrist cuff */}
      <rect x={-8} y={-6} width={16} height={9} rx={3} fill="#1E293B" />
      {/* Palm + Inward Radial Thumb + 4 Proportioned Fingers (Index, Middle longest, Ring, Pinky) */}
      <path
        d="M -8,2 L 8,2 C 12,5 15,9 14,14 C 13,17 10,17 8,13 L 7,26 C 7,29 3,29 3,25 L 2,16 L 1,29 C 1,32 -3,32 -3,28 L -3,16 L -5,27 C -5,30 -9,29 -9,25 L -8,16 L -10,22 C -11,25 -14,24 -13,20 L -11,9 Z"
        fill="#D97706"
        stroke="#78350F"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </g>
  );
};

/** Anatomically Proportioned 2.5D Suspended Construction Worker (True 7.5-Head Human Proportions, Mid-Thigh Arms, Tapered Waist & 5-Finger Gloves) */
export const SuspendedWorker25D: React.FC<{
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
  headSlump?: number;
  legPool?: number;
  reliefLoop?: number;
}> = ({ x, y, scale = 1, swayDeg = 0, headSlump = 0, legPool = 0, reliefLoop = 0 }) => {
  const kneeBend = reliefLoop * 22;
  // Natural relaxed hanging arms: shoulder at ±48,-88 -> elbow at waist (-10) -> wrist at hip (+54) -> fingertips reach mid-thigh (+84)!
  const elbowX = reliefLoop > 0.3 ? 62 : 55;
  const elbowY = reliefLoop > 0.3 ? -22 : -10;
  const handX = reliefLoop > 0.3 ? 42 : 53;
  const handY = reliefLoop > 0.3 ? 22 : 58;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${swayDeg.toFixed(2)} 0 -170)`}>
      <defs>
        <linearGradient id="sw-helmet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
        <linearGradient id="sw-vest" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#C2410C" />
          <stop offset="45%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>
        <linearGradient id="sw-sleeve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="48%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="sw-pants" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="45%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="sw-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(220,38,38,0)" />
          <stop offset="42%" stopColor={`rgba(220,38,38,${(0.75 * legPool).toFixed(2)})`} />
          <stop offset="100%" stopColor={`rgba(127,29,29,${(0.95 * legPool).toFixed(2)})`} />
        </linearGradient>
      </defs>

      {/* Dorsal Steel D-Ring & Carabiner behind Trapezius */}
      <rect x={-11} y={-204} width={22} height={54} rx={9} fill="none" stroke="#CBD5E1" strokeWidth={6.5} />
      <rect x={-9} y={-158} width={18} height={24} rx={5} fill="#475569" stroke="#E2E8F0" strokeWidth={2} />

      {/* Anatomically Proportioned Arms (Deltoid -> Bicep -> Waist-Level Elbow -> Tapered Forearm -> Mid-Thigh 5-Finger Hand) */}
      {([-1, 1] as const).map((s) => (
        <g key={s}>
          <path
            d={`M ${s * 42},-92
               C ${s * 56},-86 ${s * (elbowX + 8)},${elbowY - 22} ${s * (elbowX + 6)},${elbowY}
               C ${s * (elbowX + 5)},${elbowY + 22} ${s * (handX + 8)},${handY - 18} ${s * (handX + 6)},${handY}
               L ${s * (handX - 7)},${handY + 1}
               C ${s * (elbowX - 10)},${elbowY + 20} ${s * (elbowX - 10)},${elbowY + 2} ${s * (elbowX - 10)},${elbowY - 4}
               C ${s * 40},-42 ${s * 38},-64 ${s * 34},-78 Z`}
            fill="url(#sw-sleeve)"
            stroke="#0F172A"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <GlovedHand5Fingers x={s * (handX - 1)} y={handY} side={s < 0 ? "left" : "right"} rot={reliefLoop > 0.3 ? s * 20 : s * -3} />
        </g>
      ))}

      {/* Anatomically Proportioned Pelvis & Muscular Legs (Hip -> Thigh -> Knee at 50% -> Gastrocnemius Calf -> Ankle -> Safety Boot) */}
      <g>
        {/* Pelvis / trouser seat bridge */}
        <path d="M -37,22 L 37,22 L 35,44 L 4,48 L -4,48 L -35,44 Z" fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
        {([-1, 1] as const).map((s) => {
          const kx = s * (22 + kneeBend * 0.42);
          const ky = 124 - kneeBend * 0.45;
          const ay = 214 - kneeBend;
          return (
            <g key={s}>
              <path
                d={`M ${s * 36},26
                   C ${s * 40},64 ${kx + s * 14},${ky - 16} ${kx + s * 12},${ky}
                   C ${kx + s * 15},${ky + 28} ${s * 31},${ay - 30} ${s * 28},${ay}
                   L ${s * 12},${ay}
                   C ${s * 12},${ay - 30} ${kx - s * 10},${ky + 26} ${kx - s * 10},${ky}
                   C ${kx - s * 12},${ky - 20} ${s * 6},66 ${s * 4},34 Z`}
                fill="url(#sw-pants)"
                stroke="#0F172A"
                strokeWidth={2}
              />
              <path d={`M ${kx - s * 8},${ky} Q ${kx},${ky + 4} ${kx + s * 9},${ky}`} fill="none" stroke="#64748B" strokeWidth={1.6} opacity={0.45} />
              {legPool > 0.04 && (
                <path
                  d={`M ${s * 33},66 C ${kx + s * 11},${ky} ${s * 29},${ay - 28} ${s * 26},${ay - 4} L ${s * 14},${ay - 4} C ${kx - s * 9},${ky} ${s * 9},66 ${s * 9},66 Z`}
                  fill="url(#sw-pool)"
                  opacity={legPool}
                />
              )}
              {/* Proportioned Steel-Toe Safety Boot */}
              <g transform={`translate(${s * 20} ${ay - 4}) scale(${s} 1)`}>
                <path d="M -9,-4 L 9,-4 L 12,11 C 22,12 26,17 25,23 L -10,23 Z" fill="#78350F" stroke="#451A03" strokeWidth={1.9} />
                <rect x={-11} y={19} width={37} height={5.5} rx={2} fill="#1E293B" />
              </g>
            </g>
          );
        })}
      </g>

      {/* Deployed Trauma Relief Foot-Loop Strap */}
      {reliefLoop > 0.05 && (
        <g opacity={reliefLoop}>
          <path
            d={`M -38,24 L -48,${230 - kneeBend} L 48,${230 - kneeBend} L 38,24`}
            fill="none"
            stroke="#FACC15"
            strokeWidth={7.5}
            strokeLinejoin="round"
          />
          <rect x={-50} y={222 - kneeBend} width={100} height={12} rx={6} fill="#10B981" stroke="#ECFDF5" strokeWidth={2} />
        </g>
      )}

      {/* Anatomically Tapered Athletic V-Torso (Trapezius -> Broad Shoulders -> Ribcage -> Narrowed Waist -> Belt -> Pelvis!) */}
      <path
        d="M -17,-106
           L 17,-106
           C 32,-96 46,-92 47,-76
           C 45,-52 40,-28 34,-6
           C 34,8 37,20 37,32
           L -37,32
           C -37,20 -34,8 -34,-6
           C -40,-28 -45,-52 -47,-76
           C -46,-92 -32,-96 -17,-106 Z"
        fill="url(#sw-vest)"
        stroke="#7C2D12"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Hi-Vis Reflective Silver Bands following tapered waist contour */}
      <path d="M -41,-40 L 41,-40 L 38,-27 L -38,-27 Z" fill="#E2E8F0" opacity={0.86} />
      <path d="M -36,-12 L 36,-12 L 35,1 L -35,1 Z" fill="#E2E8F0" opacity={0.86} />
      <line x1={0} y1={-96} x2={0} y2={32} stroke="#431407" strokeWidth={2.2} opacity={0.62} />
      {/* Utility belt at natural waist */}
      <rect x={-37} y={24} width={74} height={9} rx={2} fill="#0F172A" opacity={0.85} />

      {/* Full-Body Harness Nylon Webbing (Over Clavicles, Chest Strap & Cinching Sub-Pelvic Thigh Straps) */}
      <g stroke="#0F172A" strokeWidth={10.5} strokeLinecap="round">
        <path d="M -24,-98 C -22,-48 -20,4 -22,38" fill="none" />
        <path d="M 24,-98 C 22,-48 20,4 22,38" fill="none" />
        <line x1={-39} y1={-50} x2={39} y2={-50} />
      </g>
      <g stroke="#38BDF8" strokeWidth={4.8} strokeLinecap="round">
        <path d="M -24,-98 C -22,-48 -20,4 -22,38" fill="none" />
        <path d="M 24,-98 C 22,-48 20,4 22,38" fill="none" />
        <line x1={-39} y1={-50} x2={39} y2={-50} />
      </g>
      <path d="M -38,54 Q -22,64 -6,54" fill="none" stroke={legPool > 0.35 ? "#EF4444" : "#38BDF8"} strokeWidth={8.5} strokeLinecap="round" />
      <path d="M 6,54 Q 22,64 38,54" fill="none" stroke={legPool > 0.35 ? "#EF4444" : "#38BDF8"} strokeWidth={8.5} strokeLinecap="round" />
      <rect x={-10} y={-57} width={20} height={15} rx={3.5} fill="#CBD5E1" stroke="#334155" strokeWidth={1.8} />

      {/* Proportioned Anatomical Neck, Head with Jawline, Ears, Chinstrap & Hard Hat */}
      <rect x={-11} y={-118} width={22} height={18} rx={6} fill="#B8774E" />
      <g transform={`translate(${headSlump * 10} ${-138 + headSlump * 16}) rotate(${headSlump * 28})`}>
        <ellipse cx={-23} cy={8} rx={4.8} ry={8} fill="#C6845B" stroke="#7C4426" strokeWidth={1.4} />
        <ellipse cx={23} cy={8} rx={4.8} ry={8} fill="#C6845B" stroke="#7C4426" strokeWidth={1.4} />
        <path
          d="M -22,-4 C -22,-22 22,-22 22,-4 L 20,12 C 18,23 9,30 0,31 C -9,30 -18,23 -20,12 Z"
          fill="#D99B72"
          stroke="#7C4426"
          strokeWidth={1.9}
        />
        <path d="M -19,6 L -7,26 L 7,26 L 19,6" fill="none" stroke="#1E293B" strokeWidth={2.2} opacity={0.72} />
        <path d="M -29,-4 C -29,-32 29,-32 29,-4 Z" fill="url(#sw-helmet)" stroke="#854D0E" strokeWidth={2.2} />
        <path d="M -5,-28 L 5,-28 L 7,-4 L -7,-4 Z" fill="#FDE047" opacity={0.45} />
        <path d="M -35,-4 L 35,-4 C 37,1.5 32,5 24,5 L -24,5 C -32,5 -37,1.5 -35,-4 Z" fill="#CA8A04" stroke="#713F12" strokeWidth={1.6} />
        <path d="M -16,-20 Q -2,-26 12,-18" fill="none" stroke="#FEF9C3" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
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
