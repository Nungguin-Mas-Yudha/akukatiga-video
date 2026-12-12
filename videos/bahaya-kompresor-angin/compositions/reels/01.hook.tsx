// Kalimat: "Habis kerja di bengkel atau pabrik, pernah nggak kamu menyemprot debu di baju atau kulit pakai selang kompresor angin? Hentikan kebiasaan itu sekarang juga! Di ilmu K3, semprotan angin iseng ini bisa membunuh dalam hitungan detik!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  IlustrasiTag,
  SculptedBlowGun25D,
  ShopDustMotes,
  WorkshopBackdrop25D,
  clamp,
  dampedOsc,
  rand,
} from "./parts";

export const HookScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fDebu = cue("debu");
  const fHentikan = cue("Hentikan");
  const fMembunuh = cue("membunuh");

  const sceneIn = prog(f, start, 16, ease.out);
  const aimP = prog(f, fDebu - 10, 22, ease.out);
  const blastP = prog(f, fDebu + 2, 20, ease.out);
  const shockP = prog(f, fMembunuh - 8, 20, ease.out);
  const flash = burst(f, fHentikan - 2, 2, 14);

  const joltX = dampedOsc(f, fMembunuh - 4, 12, 0.78, 0.13);
  const joltY = dampedOsc(f, fMembunuh - 3, 8, 0.65, 0.14);

  return (
    <CinemaStage bg="#141210" joltX={joltX} joltY={joltY}>
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-16} zoom={0.055}>
        <WorkshopBackdrop25D />
      </DepthPlane>

      {/* LAYER 2: Anatomically Sculpted Mechanic in Blue Coverall + 5-Fingered Hand Gripping Air Blow Gun + Swirling Turbulent Sawdust Cloud */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={12} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka1-suit" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="52%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="ka1-sleeve" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="55%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="ka1-redShift" cx="42%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity={0.36 * shockP} />
              <stop offset="100%" stopColor="#141210" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ka1-plume" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E7E5E4" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#A8A29E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width={1080} height={1080} fill="url(#ka1-redShift)" />

          {/* Anatomically Proportioned 3/4 Standing Mechanic Facing Right (True 7.5-Head Human Proportions) */}
          <g transform="translate(292 612)">
            {/* Far-side Left Arm subtly receding behind chest */}
            <path
              d="M 52,-154 C 76,-142 86,-100 84,-44 C 82,-6 74,40 66,82 L 32,76 C 38,34 42,-12 42,-54 Z"
              fill="#172554"
              stroke="#0F172A"
              strokeWidth={2.8}
            />

            {/* Belted Work Trousers — Distinct Pelvis, Hips & Separated Left/Right Thighs (NO bell/dress!) */}
            {/* Far-side right trouser thigh */}
            <path
              d="M 2,124 L 68,124 C 74,186 78,256 76,338 L 12,338 C 12,262 8,192 2,124 Z"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth={3}
            />
            {/* Near-side trouser thigh */}
            <path
              d="M -78,124 L 18,124 C 24,188 20,262 12,338 L -62,338 C -72,262 -82,190 -78,124 Z"
              fill="#1E3A5F"
              stroke="#0F172A"
              strokeWidth={3}
            />
            {/* Trouser fly & pocket detail */}
            <path d="M 16,136 C 18,164 16,184 8,196" fill="none" stroke="#0F172A" strokeWidth={2.5} opacity={0.65} />
            <path d="M -52,144 C -48,176 -34,196 -14,202" fill="none" stroke="#60A5FA" strokeWidth={2.2} opacity={0.4} />

            {/* Sculpted Athletic 3/4 Upper Torso (Broad Shoulders -> Chest -> Narrowed Belted Waist!) */}
            <path
              d="M -24,-204
                 L 24,-204
                 C 44,-192 68,-184 78,-154
                 C 86,-122 82,-64 74,-8
                 C 68,42 68,84 68,124
                 L -78,124
                 C -76,82 -78,42 -84,-10
                 C -92,-68 -98,-126 -86,-162
                 C -76,-190 -46,-194 -24,-204 Z"
              fill="url(#ka1-suit)"
              stroke="#0F172A"
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            {/* Work Shirt Collar Lapels & Front Placket/Zipper */}
            <path d="M -28,-200 L -8,-168 L 18,-162 L 32,-196" fill="#1E40AF" stroke="#0F172A" strokeWidth={2.6} strokeLinejoin="round" />
            <line x1={18} y1={-162} x2={16} y2={116} stroke="#0F172A" strokeWidth={3.5} opacity={0.78} />
            {/* Chest pocket positioned naturally on pectoral plane */}
            <rect x={-32} y={-122} width={40} height={44} rx={5} fill="#1E3A8A" stroke="#60A5FA" strokeWidth={2} opacity={0.78} />
            <line x1={-32} y1={-108} x2={8} y2={-108} stroke="#93C5FD" strokeWidth={2} opacity={0.6} />
            {/* Hi-vis reflective band contouring around ribcage */}
            <path d="M -82,-40 Q 2,-30 76,-42 L 74,-18 Q 2,-6 -80,-16 Z" fill="#E2E8F0" opacity={0.82} />
            {/* Heavy Leather Utility Belt & Brushed Steel Buckle at True Waist */}
            <rect x={-80} y={104} width={150} height={24} rx={4} fill="#3B1D0A" stroke="#78350F" strokeWidth={2.2} />
            <rect x={6} y={102} width={28} height={28} rx={4} fill="#CBD5E1" stroke="#334155" strokeWidth={2.2} />

            {/* Near-Side Right Arm (Sculpted Shoulder Deltoid -> Natural Slight Elbow Bend -> Tapered Forearm -> Wrist -> Forward-Facing 5-Finger Hand!) */}
            <g>
              <path
                d="M -78,-156
                   C -104,-142 -114,-98 -110,-40
                   C -108,-6 -104,20 -96,52
                   C -88,88 -74,122 -64,154
                   L -30,146
                   C -38,114 -48,80 -54,44
                   C -58,14 -58,-18 -56,-56
                   C -54,-92 -52,-126 -58,-146 Z"
                fill="url(#ka1-sleeve)"
                stroke="#0F172A"
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {/* Natural elbow fabric crease & wrist cuff */}
              <path d="M -98,10 Q -78,18 -58,8" fill="none" stroke="#0F172A" strokeWidth={2.4} opacity={0.5} />
              <path d="M -66,144 L -28,136 L -26,154 L -64,162 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={2.4} />

              {/* Anatomically Correct Right Hand (Thumb Facing FORWARD/RIGHT toward body front, 4 naturally relaxed curved fingers!) */}
              <g transform="translate(-44 156) rotate(-10)">
                <path
                  d="M -18,-4
                     L 18,-4
                     C 26,6 34,14 34,24
                     C 34,30 27,32 23,26
                     C 20,22 18,16 14,14
                     L 16,44
                     C 16,52 8,52 7,44
                     L 5,22
                     L 4,50
                     C 3,58 -5,58 -5,50
                     L -5,24
                     L -8,48
                     C -9,55 -16,54 -16,46
                     L -15,24
                     L -19,40
                     C -20,46 -26,45 -26,38
                     L -23,12
                     C -22,4 -21,0 -18,-4 Z"
                  fill="#D99B72"
                  stroke="#7C4426"
                  strokeWidth={2.1}
                  strokeLinejoin="round"
                />
                {/* Subtle knuckle highlight */}
                <path d="M -16,12 Q 0,10 12,13" fill="none" stroke="#9A5B3A" strokeWidth={1.6} opacity={0.45} />
              </g>
            </g>

            {/* Anatomically Proportioned 3/4 Human Neck & Head (Hair, Sideburn, Curved Cap, Brow, Eye, Nose Bridge, Subtle Lips & Jawline) */}
            <g transform="translate(2 -268)">
              {/* Sculpted Neck with Sternocleidomastoid Shadow */}
              <path d="M -24,38 L 16,38 L 22,76 L -28,76 Z" fill="#C28157" stroke="#7C4426" strokeWidth={2} />
              <path d="M -18,46 C -4,56 8,56 16,46 L 16,38 L -20,38 Z" fill="#8C5130" opacity={0.42} />
              {/* Cranium & Natural 3/4 Face Profile Facing Right */}
              <path
                d="M -36,-12
                   C -36,-54 22,-58 34,-26
                   C 37,-16 38,-8 38,-2
                   L 46,10
                   C 48,14 44,18 39,18
                   L 38,26
                   C 40,29 39,33 36,34
                   C 36,44 26,54 10,56
                   C -12,58 -32,42 -36,12 Z"
                fill="#D99B72"
                stroke="#7C4426"
                strokeWidth={2.3}
                strokeLinejoin="round"
              />
              {/* Short Dark Hair at Back of Head & Sideburn */}
              <path
                d="M -38,-14 C -40,4 -34,20 -26,28 L -18,16 L -16,-2 L -26,-16 Z"
                fill="#1E1B18"
              />
              {/* Ear positioned accurately at brow-to-nose height */}
              <ellipse cx={-26} cy={12} rx={7} ry={12} fill="#C6845B" stroke="#7C4426" strokeWidth={1.9} />
              <path d="M -27,7 C -24,9 -24,15 -27,17" fill="none" stroke="#8C5130" strokeWidth={1.5} />
              {/* Expressive Brow, Eye & Subtle Mouth Line */}
              <path d="M 10,-6 Q 21,-10 31,-6" fill="none" stroke="#29150A" strokeWidth={3.2} strokeLinecap="round" />
              <ellipse cx={22} cy={3} rx={4} ry={3.2} fill="#1E293B" />
              <circle cx={23.2} cy={2} r={1.1} fill="#FFFFFF" opacity={0.8} />
              <path d="M 24,32 Q 31,33 36,31" fill="none" stroke="#8C5130" strokeWidth={2.2} strokeLinecap="round" />
              {/* Fitted Curved Mechanic Cap with Stitched Crown & Sculpted Visor Brim */}
              <path d="M -42,-14 C -42,-58 32,-60 38,-16 C 14,-20 -18,-20 -42,-14 Z" fill="#1E293B" stroke="#475569" strokeWidth={2.2} />
              <path d="M -8,-54 C -4,-38 -2,-26 0,-18" fill="none" stroke="#475569" strokeWidth={2} opacity={0.55} />
              <path d="M 2,-18 C 28,-20 58,-18 74,-10 C 76,-4 68,0 52,-2 C 32,-4 14,-8 0,-10 Z" fill="#0F172A" stroke="#334155" strokeWidth={1.8} />
            </g>

            {/* Turbulent Multi-Scale Sawdust Plumes & Flaked Workshop Chips Blowing Off Shoulder */}
            {blastP > 0.04 && (
              <g opacity={clamp(blastP * 1.2, 0, 0.85)}>
                {[0, 1, 2, 3].map((pi) => (
                  <circle
                    key={`p${pi}`}
                    cx={65 - blastP * (70 + pi * 55)}
                    cy={-60 + (pi - 1.5) * 44 + Math.sin(f * 0.2 + pi) * 18}
                    r={38 + blastP * 48 + pi * 12}
                    fill="url(#ka1-plume)"
                    opacity={clamp(0.55 - blastP * 0.25, 0.12, 0.55)}
                  />
                ))}
              </g>
            )}
            {Array.from({ length: 28 }).map((_, i) => {
              const bx = 56 + rand(i, 7) * 90;
              const by = -135 + rand(i, 19) * 230;
              const swirl = Math.sin(f * 0.18 + i * 1.7) * 28 * blastP;
              const blow = blastP * (130 + rand(i, 31) * 320);
              const px = bx - blow;
              const py = by + (rand(i, 41) - 0.5) * blow * 0.85 + swirl;
              const sz = 2.5 + rand(i, 13) * 5.5;
              return (
                <polygon
                  key={i}
                  points={`${px},${py - sz} ${px + sz * 1.4},${py} ${px},${py + sz * 0.7} ${px - sz},${py + sz * 0.3}`}
                  fill={shockP > 0.35 && i % 2 === 0 ? "#BAE6FD" : i % 3 === 0 ? "#E7E5E4" : "#A8A29E"}
                  transform={`rotate(${(f * 7 + i * 42).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`}
                  opacity={clamp(0.88 - blastP * 0.4, 0.18, 0.88)}
                />
              );
            })}
          </g>

          {/* Sculpted Air Blow Gun WITH Anatomically Accurate 5-Fingered Hand Gripping Handle & Trigger */}
          <g transform={`translate(${(1 - aimP) * 260} 0)`}>
            <SculptedBlowGun25D
              x={818}
              y={548}
              scale={1.06}
              angle={-6}
              flipX={true}
              showHand={true}
              firing={clamp(blastP * 0.8 + shockP * 0.4, 0, 1.15)}
              f={f}
            />
          </g>

          {shockP > 0.08 && (
            <g transform="translate(422 542)" opacity={shockP}>
              {[0, 1, 2].map((ri) => {
                const rad = 24 + ((f * 5.5 + ri * 44) % 140);
                return (
                  <circle
                    key={ri}
                    cx={0}
                    cy={0}
                    r={rad}
                    fill="none"
                    stroke={ri === 0 ? "#FEF08A" : "#EF4444"}
                    strokeWidth={4.5}
                    opacity={clamp(1 - rad / 140, 0.05, 0.9)}
                  />
                );
              })}
            </g>
          )}
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={32} zoom={0.08} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <path d="M 960,820 C 1020,900 910,980 840,1090" fill="none" stroke="#9A3412" strokeWidth={34} opacity={0.78} />
        </svg>
      </DepthPlane>

      <ShopDustMotes f={f} count={30} speedX={-3.5 - blastP * 7} opacity={0.5} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 44% 52%, rgba(254,240,138,0.42), transparent 68%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
