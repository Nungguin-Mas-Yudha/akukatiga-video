// Kalimat: "Fenomena ini disebut suspension trauma atau orthostatic intolerance. Saat kamu tergantung tak bergerak, tali paha harness menekan pembuluh balik vena. Gravitasi menarik darah berkumpul di kedua kaki dan tidak bisa naik lagi ke jantung!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, Erythrocyte25D, FONT, IlustrasiTag, clamp, rand } from "./parts";

export const MekanismeScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fTali = cue("tali");
  const fVena = cue("vena");
  const fGravitasi = cue("Gravitasi");
  const fKaki = cue("kaki");

  const sceneIn = prog(f, start, 18, ease.out);
  const pinchP = prog(f, fTali - 8, Math.max(24, fVena - fTali + 16), ease.inOut);
  const poolP = prog(f, fGravitasi - 8, Math.max(28, fKaki - fGravitasi + 24), ease.inOut);

  const pinchGap = 24 - pinchP * 19;

  return (
    <CinemaStage bg="#0A0B10">
      {/* LAYER 1 (Far 2.5D): Full-bleed anatomical deep tissue backdrop */}
      <DepthPlane f={f} start={start} dur={600} depth={0.28} panY={-18} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="st2-bg" cx="50%" cy="54%" r="58%">
              <stop offset="0%" stopColor="#26131C" />
              <stop offset="56%" stopColor="#121019" />
              <stop offset="100%" stopColor="#07080D" />
            </radialGradient>
            <radialGradient id="st2-lowerPool" cx="50%" cy="76%" r="44%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity={0.14 + 0.42 * poolP} />
              <stop offset="100%" stopColor="#0A0B10" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#st2-bg)" />
          <rect width={1080} height={1080} fill="url(#st2-lowerPool)" />
        </svg>
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Anatomically Contoured Pelvis, Femur Skeleton Ghost, Muscular Thighs/Calves + Pinching Nylon Straps */}
      <DepthPlane f={f} start={start} dur={600} depth={0.94} panY={12} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st2-body" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#182132" />
              <stop offset="50%" stopColor="#28354C" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
            <linearGradient id="st2-strap" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
            <linearGradient id="st2-bloodDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="65%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>

          <g transform="translate(540 530)">
            {/* Anatomically Contoured Waist -> Iliac Hip Flare -> Sculpted Quadriceps -> Tapered Knees -> Gastrocnemius Calves */}
            <path
              d={`M -146,-380 C -144,-280 -174,-185 -178,-85 C -180,-12 -172,78 -164,175 C -160,224 -148,256 -144,294 C ${-158 - poolP * 14},348 ${-154 - poolP * 12},412 -128,468 L -52,468 C -42,402 -36,336 -46,292 C -42,254 -36,214 -34,162 C -26,86 -18,16 0,8 C 18,16 26,86 34,162 C 36,214 42,254 46,292 C 36,336 42,402 52,468 L 128,468 C ${154 + poolP * 12},412 ${158 + poolP * 14},348 144,294 C 148,256 160,224 164,175 C 172,78 180,-12 178,-85 C 174,-185 144,-280 146,-380 Z`}
              fill="url(#st2-body)"
              stroke={poolP > 0.3 ? "#EF4444" : "#475569"}
              strokeWidth={3.2}
              opacity={0.9}
            />

            {/* Subtle Translucent Anatomical Pelvis & Femur X-Ray Guide (gives genuine medical depth!) */}
            <g fill="none" stroke="#94A3B8" strokeWidth={3} opacity={0.2}>
              {/* Pelvic Iliac Crests */}
              <path d="M -126,-155 C -146,-100 -106,-28 -44,-24 C -18,-22 -8,-40 0,-42 C 8,-40 18,-22 44,-24 C 106,-28 146,-100 126,-155 C 102,-182 48,-172 0,-148 C -48,-172 -102,-182 -126,-155 Z" />
              {/* Left & Right Femur Bones */}
              <path d="M -112,-34 L -94,252 M 112,-34 L 94,252" strokeWidth={12} strokeLinecap="round" />
              <ellipse cx={-94} cy={276} rx={22} ry={18} />
              <ellipse cx={94} cy={276} rx={22} ry={18} />
            </g>

            {/* INFERIOR VENA CAVA branching into Left & Right Iliac + Femoral Veins + Venous Valves */}
            {[-94, 94].map((vx, side) => (
              <g key={side}>
                {/* Upper Return Iliac Vein -> Inferior Vena Cava */}
                <path
                  d={`M ${vx * 0.14},-355 C ${vx * 0.18},-230 ${vx * 0.65},-150 ${vx},-30`}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={22 - pinchP * 10}
                  strokeLinecap="round"
                  opacity={0.88 - poolP * 0.52}
                />
                {/* Pinched Femoral Vein under Nylon Strap */}
                <path
                  d={`M ${vx},-30 L ${vx},95`}
                  fill="none"
                  stroke={pinchP > 0.4 ? "#EF4444" : "#38BDF8"}
                  strokeWidth={pinchGap}
                  strokeLinecap="round"
                />
                {/* Engorged Lower Femoral & Saphenous Veins */}
                <path
                  d={`M ${vx},95 C ${vx * 1.04},220 ${vx * 0.96},320 ${vx * 0.92},434`}
                  fill="none"
                  stroke="url(#st2-bloodDark)"
                  strokeWidth={24 + poolP * 26}
                  strokeLinecap="round"
                />
                {/* Branching side collateral veinlets */}
                <path
                  d={`M ${vx},190 Q ${vx + (side === 0 ? -36 : 36)},250 ${vx + (side === 0 ? -32 : 32)},355`}
                  fill="none"
                  stroke="#B91C1C"
                  strokeWidth={7 + poolP * 6}
                  strokeLinecap="round"
                  opacity={0.65}
                />
                {/* Tumbling Biconcave Discoid Erythrocytes trapped & swirling below strap */}
                {Array.from({ length: 12 }).map((_, bi) => {
                  const seed = side * 31 + bi;
                  const drift = ((f * (1.8 + rand(seed, 5) * 1.4) + bi * 34) % 315);
                  const py = pinchP < 0.35 ? 415 - drift * 2.1 : 114 + drift * (0.65 + poolP * 0.35);
                  const px = vx + Math.sin(f * 0.09 + seed) * (8 + poolP * 14);
                  return (
                    <Erythrocyte25D
                      key={bi}
                      x={px}
                      y={clamp(py, -315, 428)}
                      scale={0.62 + rand(seed, 3) * 0.34}
                      rot={(f * (2 + rand(seed, 7) * 3) + bi * 40) % 360}
                      tint={py > 105 ? "deoxygenated" : "oxygenated"}
                      opacity={0.88}
                    />
                  );
                })}
              </g>
            ))}

            {/* HEAVY WOVEN NYLON HARNESS THIGH STRAPS cinching inward on 'tali' */}
            <g transform={`translate(0 ${-16 + pinchP * 26})`}>
              <path
                d={`M -184,42 Q -94,${62 + pinchP * 18} -12,42 L -12,80 Q -94,${100 + pinchP * 18} -184,80 Z`}
                fill="url(#st2-strap)"
                stroke="#E0F2FE"
                strokeWidth={3}
              />
              <path
                d={`M 12,42 Q 94,${62 + pinchP * 18} 184,42 L 184,80 Q 94,${100 + pinchP * 18} 12,80 Z`}
                fill="url(#st2-strap)"
                stroke="#E0F2FE"
                strokeWidth={3}
              />
              {[-150, -110, -70, 50, 90, 130].map((sx, i) => (
                <line key={i} x1={sx} y1={52} x2={sx + 16} y2={84} stroke="#0C4A6E" strokeWidth={3} opacity={0.45} />
              ))}
            </g>

            {pinchP > 0.35 && (
              <g opacity={clamp((pinchP - 0.35) * 2.2, 0, 1)}>
                <line x1={188} y1={68} x2={265} y2={68} stroke="#38BDF8" strokeWidth={2.5} />
                <circle cx={188} cy={68} r={6} fill="#38BDF8" />
                <text x={278} y={62} fill="#E0F2FE" fontFamily={FONT.display} fontSize={26} fontWeight={800}> {/* texture */}
                  Vena Terjepit
                </text>
                <text x={278} y={92} fill="#94A3B8" fontFamily={FONT.ui} fontSize={20} fontWeight={600}> {/* texture */}
                  Tali paha harness
                </text>
              </g>
            )}

            {poolP > 0.15 && (
              <g opacity={clamp(poolP * 1.4, 0, 0.9)}>
                {[-238, 238].map((gx, gi) => (
                  <g key={gi} transform={`translate(${gx} 220)`}>
                    {[0, 1, 2].map((ai) => {
                      const shift = (f * 2.8 + ai * 46) % 138;
                      return (
                        <g key={ai} transform={`translate(0 ${-60 + shift})`} opacity={clamp(1 - shift / 138, 0.1, 0.9)}>
                          <line x1={0} y1={-16} x2={0} y2={14} stroke="#EF4444" strokeWidth={4.5} strokeLinecap="round" />
                          <polygon points="0,24 -9,10 9,10" fill="#EF4444" />
                        </g>
                      );
                    })}
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      </DepthPlane>

      {/* LAYER 3 (Close Foreground 2.5D): Out-of-focus tumbling biconcave RBCs drifting across lens */}
      <DepthPlane f={f} start={start} dur={600} depth={1.55} panY={32} zoom={0.08} blur={2.4}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {Array.from({ length: 10 }).map((_, i) => {
            const x = 90 + rand(i, 71) * 900 + Math.sin(f * 0.04 + i) * 16;
            const y = (rand(i, 83) * 1080 + f * (2.2 + poolP * 3.5)) % 1080;
            return (
              <Erythrocyte25D
                key={i}
                x={x}
                y={y}
                scale={0.9 + rand(i, 19) * 0.6}
                rot={(f * 1.8 + i * 47) % 360}
                tint="deoxygenated"
                opacity={0.22 + poolP * 0.24}
              />
            );
          })}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
