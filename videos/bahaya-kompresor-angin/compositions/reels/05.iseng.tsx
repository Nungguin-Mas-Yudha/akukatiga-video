// Kalimat: "Bahkan banyak kasus fatal terjadi cuma karena candaan rekan kerja menyemprot bagian celana. Tekanan angin menembus kain dalam sepersekian detik dan bisa merobek organ dalam tanpa meninggalkan bekas luka di luar!"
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
} from "./parts";

export const IsengScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fCelana = cue("celana");
  const fKain = cue("kain");
  const fOrgan = cue("organ");

  const sceneIn = prog(f, start, 16, ease.out);
  const aimP = prog(f, fCelana - 12, 22, ease.out);
  const pierceP = prog(f, fKain - 6, 20, ease.out);
  const ruptureP = prog(f, fOrgan - 8, 22, ease.out);
  const flash = burst(f, fOrgan - 2, 2, 16);

  const joltX = dampedOsc(f, fOrgan - 2, 12, 0.76, 0.13);
  const joltY = dampedOsc(f, fOrgan - 1, 8, 0.65, 0.14);

  return (
    <CinemaStage bg="#14110F" joltX={joltX} joltY={joltY}>
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-16} zoom={0.055}>
        <WorkshopBackdrop25D />
      </DepthPlane>

      {/* LAYER 2: Anatomically Contoured Worker Waist/Hip/Thigh Wearing Heavy Blue Denim + Coworker's 5-Fingered Hand on Blow Gun */}
      <DepthPlane f={f} start={start} dur={560} depth={0.95} panX={12} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka5-denim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#172554" />
            </linearGradient>
            <radialGradient id="ka5-xray" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity={0.78 * ruptureP} />
              <stop offset="55%" stopColor="#991B1B" stopOpacity={0.42 * ruptureP} />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Left Half: Anatomically Proportioned Standing Worker (Lower Torso/Sleeve -> Belt -> Pelvis -> Separated Denim Legs!) */}
          <g transform="translate(310 536)">
            <ellipse cx={-12} cy={368} rx={165} ry={18} fill="#000000" opacity={0.55} />
            {/* Tucked Dark Work Shirt extending cleanly up into top dark vignette (never a chopped floating box!) */}
            <path
              d="M -132,-460 C -128,-354 -118,-268 -108,-196 L 106,-196 C 114,-268 122,-356 126,-460 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={2.8}
            />
            {/* Subtle work-shirt seam */}
            <path d="M -52,-430 C -48,-340 -44,-260 -42,-198 M 50,-430 C 46,-340 44,-260 42,-198" fill="none" stroke="#334155" strokeWidth={3} opacity={0.65} />

            {/* Leather Workshop Belt with Denim Belt Loops */}
            <rect x={-112} y={-204} width={222} height={28} rx={5} fill="#451A03" stroke="#92400E" strokeWidth={2.4} />
            <rect x={-70} y={-206} width={16} height={32} rx={3} fill="#1E3A8A" stroke="#60A5FA" strokeWidth={1.8} />
            <rect x={44} y={-206} width={16} height={32} rx={3} fill="#1E3A8A" stroke="#60A5FA" strokeWidth={1.8} />

            {/* Far-Side Left Denim Trouser Leg stepping slightly forward */}
            <path
              d="M -110,-176 L -8,-176 L -12,356 L -104,356 C -114,200 -118,10 -110,-176 Z"
              fill="#172554"
              stroke="#0F172A"
              strokeWidth={3}
            />
            {/* Near-Side Right Denim Pelvis, Hip, Glute & Smooth Muscular Thigh/Knee Leg (Zero jagged notch!) */}
            <path
              d="M -108,-176
                 L 106,-176
                 C 128,-122 140,-54 134,18
                 C 128,88 108,154 94,224
                 C 86,268 84,312 86,356
                 L -16,356
                 C -22,256 -26,158 -24,68
                 C -56,42 -96,-18 -108,-176 Z"
              fill="url(#ka5-denim)"
              stroke="#60A5FA"
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            {/* Subtle diagonal denim twill weave */}
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={-96} y1={-162 + i * 28} x2={116} y2={-126 + i * 28} stroke="#93C5FD" strokeWidth={1.8} opacity={0.11} />
            ))}
            {/* Authentic back denim pocket & double-stitched side seam */}
            <path d="M -6,-146 L 74,-146 L 80,-76 L 34,-54 L -10,-78 Z" fill="#1E3A8A" stroke="#F59E0B" strokeWidth={2.4} strokeDasharray="8 5" opacity={0.8} />
            <path d="M 98,-172 C 118,-106 124,-38 118,36 C 110,104 92,166 78,224" fill="none" stroke="#F59E0B" strokeWidth={2.6} strokeDasharray="9 6" opacity={0.68} />

            {/* Relaxed Forearm & 5-Fingered Hand resting naturally in front of left hip */}
            <path
              d="M -126,-330 C -144,-274 -146,-212 -136,-152 L -94,-158 C -100,-212 -96,-268 -86,-324 Z"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth={2.4}
            />
            <path
              d="M -134,-154 L -96,-158 C -92,-142 -88,-132 -92,-124 C -96,-118 -102,-120 -104,-128 L -102,-104 C -102,-96 -110,-96 -110,-104 L -112,-122 L -114,-100 C -115,-92 -122,-92 -122,-100 L -122,-122 L -125,-104 C -126,-96 -132,-97 -132,-106 L -130,-124 L -134,-112 C -136,-106 -142,-108 -140,-116 L -136,-142 Z"
              fill="#D99B72"
              stroke="#7C4426"
              strokeWidth={2}
              strokeLinejoin="round"
            />

            {/* INTERNAL X-RAY SHOCKWAVE PULSE blooming deep inside behind the intact fabric on 'organ'! */}
            <ellipse cx={16} cy={4} rx={138 + ruptureP * 58} ry={138 + ruptureP * 58} fill="url(#ka5-xray)" />
            {ruptureP > 0.06 &&
              [0, 1, 2].map((ri) => {
                const rad = 26 + ((f * 5.2 + ri * 44) % 134);
                return (
                  <circle
                    key={ri}
                    cx={16}
                    cy={4}
                    r={rad}
                    fill="none"
                    stroke={ri === 0 ? "#FEF08A" : "#EF4444"}
                    strokeWidth={5}
                    opacity={clamp((1 - rad / 134) * ruptureP, 0.08, 0.92)}
                  />
                );
              })}

            {pierceP > 0.04 && (
              <polygon
                points={`140,8 ${140 - 208 * pierceP},${14 - 44 * pierceP} ${140 - 208 * pierceP},${14 + 44 * pierceP} 140,20`}
                fill="rgba(125,211,252,0.58)"
                opacity={pierceP}
              />
            )}
          </g>

          {/* Right Half: Coworker's 5-Fingered Hand Gripping Air Blow Gun */}
          <g transform={`translate(${(1 - aimP) * 260} 0)`}>
            <SculptedBlowGun25D
              x={818}
              y={548}
              scale={1.06}
              angle={0}
              flipX={true}
              showHand={true}
              firing={clamp(pierceP * 0.9 + ruptureP * 0.25, 0, 1.15)}
              f={f}
            />
          </g>
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={32} zoom={0.08} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={-30} y={840} width={340} height={240} fill="#0A0908" opacity={0.82} />
        </svg>
      </DepthPlane>

      <ShopDustMotes f={f} count={26} speedX={-4.5 - pierceP * 6.5} opacity={0.46} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 34% 52%, rgba(239,68,68,0.48), transparent 70%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
