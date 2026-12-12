// Kalimat: "Jebakan kedua adalah step potential atau tegangan langkah. Saat kabel tegangan tinggi jatuh ke tanah, listrik menyebar membentuk cincin voltase. Semakin lebar langkah kakimu, semakin besar beda tegangan yang mengalir menembus tubuh!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import {
  AnatomicalWorker25D,
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  PlasmaArc25D,
  SparkShower25D,
  clamp,
  dampedOsc,
} from "./parts";

export const StepScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fVoltase = cue("voltase");
  const fLebar = cue("lebar");
  const fTubuh = cue("tubuh");

  const sceneIn = prog(f, start, 16, ease.out);
  const ringP = prog(f, fVoltase - 10, 26, ease.out);
  const strideP = prog(f, fLebar - 8, 22, ease.inOut);
  const shockP = prog(f, fTubuh - 10, 20, ease.out);
  const flash = burst(f, fTubuh - 4, 2, 16);

  const joltX = dampedOsc(f, fTubuh - 4, 12, 0.8, 0.13);
  const joltY = dampedOsc(f, fTubuh - 3, 9, 0.7, 0.13);

  const rings = [
    { rx: 105, ry: 54, v: "11.000 V", color: "#EF4444" },
    { rx: 205, ry: 104, v: "8.000 V", color: "#F97316" },
    { rx: 315, ry: 158, v: "4.000 V", color: "#FACC15" },
    { rx: 430, ry: 215, v: "1.000 V", color: "#38BDF8" },
  ];

  const rightBootX = 696 + strideP * 124;
  const leftBootX = 636;
  const hipX = 704 + strideP * 44;

  return (
    <CinemaStage bg="#090D16" joltX={joltX} joltY={joltY}>
      <DepthPlane f={f} start={start} dur={560} depth={0.28} panY={-14} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af4-road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E1422" />
              <stop offset="28%" stopColor="#1A2232" />
              <stop offset="100%" stopColor="#0A0E16" />
            </linearGradient>
            <radialGradient id="af4-groundGlow" cx="44%" cy="62%" r="52%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity={0.28 + 0.25 * ringP} />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity={0.14 * ringP} />
              <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#af4-road)" />
          <line x1={0} y1={320} x2={1080} y2={320} stroke="#334155" strokeWidth={3} opacity={0.45} />
          <polygon points="534,320 546,320 572,1080 508,1080" fill="#475569" opacity={0.14} />
          <rect width={1080} height={1080} fill="url(#af4-groundGlow)" />
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={0.95} panY={12} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <g transform="translate(440 680)">
            {rings
              .slice()
              .reverse()
              .map((rg, idx) => {
                const k = clamp(ringP * 1.25 - idx * 0.1, 0, 1);
                return (
                  <g key={idx} opacity={k}>
                    <ellipse cx={0} cy={0} rx={rg.rx * (0.5 + 0.5 * k)} ry={rg.ry * (0.5 + 0.5 * k)} fill={rg.color} opacity={0.08} />
                    <ellipse
                      cx={0}
                      cy={0}
                      rx={rg.rx * (0.5 + 0.5 * k)}
                      ry={rg.ry * (0.5 + 0.5 * k)}
                      fill="none"
                      stroke={rg.color}
                      strokeWidth={4.5}
                      strokeDasharray="16 10"
                    />
                    <text x={-rg.rx * 0.36} y={rg.ry - 10} textAnchor="middle" fill={rg.color} fontFamily={FONT.mono} fontSize={22} fontWeight={900} opacity={0.95} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}> {/* texture */}
                      {rg.v}
                    </text>
                  </g>
                );
              })}

            <path d="M -220,-520 Q -120,-240 -30,-30 Q -10,0 0,0" fill="none" stroke="#1E293B" strokeWidth={18} strokeLinecap="round" />
            <circle cx={0} cy={0} r={22 + Math.sin(f * 1.2) * 5} fill="#38BDF8" opacity={0.85} />
            <circle cx={0} cy={0} r={10} fill="#FFFFFF" />
          </g>

          {/* Ground Contact Shadows */}
          <ellipse cx={leftBootX} cy={708} rx={34} ry={10} fill="#000000" opacity={0.55} />
          <ellipse cx={rightBootX} cy={708} rx={34} ry={10} fill="#000000" opacity={0.55} />

          {/* Anatomically Proportioned Articulated Worker Taking Wide Dangerous Stride */}
          <AnatomicalWorker25D
            hipX={hipX}
            hipY={526}
            leftBootX={leftBootX}
            rightBootX={rightBootX}
            bootY={692}
            vestColor="orange"
            bootColor="yellow"
            armSwing={strideP * 0.9}
          />

          {shockP > 0.06 && (
            <g opacity={shockP}>
              <PlasmaArc25D x1={leftBootX} y1={684} x2={hipX} y2={528} f={f} seed={4} color="#EF4444" width={8} />
              <PlasmaArc25D x1={hipX} y1={528} x2={rightBootX} y2={684} f={f + 5} seed={9} color="#FEF08A" width={8} />
              <text x={(leftBootX + rightBootX) / 2} y={764} textAnchor="middle" fill="#FEF08A" fontFamily={FONT.mono} fontSize={36} fontWeight={900}>
                Δ 4.000 V
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      <SparkShower25D f={f} cx={440} cy={680} count={28} intensity={clamp(0.45 + shockP * 0.65, 0.4, 1.1)} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 68% 58%, rgba(239,68,68,0.48), transparent 70%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
