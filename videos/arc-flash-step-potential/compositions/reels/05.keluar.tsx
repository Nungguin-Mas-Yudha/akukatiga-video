// Kalimat: "Jadi kalau kamu terjebak dekat kabel jatuh, jangan lari melangkah lebar! Rapatkan kedua telapak kaki, lalu geser perlahan dengan langkah seret rapat atau lompat dua kaki bersamaan menjauh minimal sepuluh meter!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { AnatomicalWorker25D, CinemaStage, DepthPlane, FONT, IlustrasiTag, SparkShower25D, clamp } from "./parts";

export const KeluarScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fRapatkan = cue("Rapatkan");
  const fSeret = cue("seret");
  const fMeter = cue("meter");

  const sceneIn = prog(f, start, 16, ease.out);
  const snapP = prog(f, fRapatkan - 8, 22, ease.inOut);
  const escapeP = prog(f, fSeret - 8, Math.max(46, fMeter - fSeret + 34), ease.inOut);

  const hopCycle = Math.abs(Math.sin(escapeP * Math.PI * 5));
  const hopLift = escapeP > 0.04 && escapeP < 0.96 ? hopCycle * 22 : 0;

  const workerX = 530 + escapeP * 356;
  const footSpread = (1 - snapP) * 72 + 18;

  return (
    <CinemaStage bg="#081216">
      <DepthPlane f={f} start={start} dur={560} depth={0.26} panX={-24} zoom={0.05}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af5-road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C1720" />
              <stop offset="30%" stopColor="#162330" />
              <stop offset="100%" stopColor="#081016" />
            </linearGradient>
            <radialGradient id="af5-safeHalo" cx="84%" cy="58%" r="44%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.14 + 0.3 * escapeP} />
              <stop offset="100%" stopColor="#081216" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#af5-road)" />
          <line x1={0} y1={320} x2={1080} y2={320} stroke="#334155" strokeWidth={3} opacity={0.45} />
          <rect width={1080} height={1080} fill="url(#af5-safeHalo)" />
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={14} zoom={0.055} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <g transform="translate(185 680)">
            {[110, 220, 340, 480].map((rx, idx) => (
              <ellipse
                key={idx}
                cx={0}
                cy={0}
                rx={rx}
                ry={rx * 0.46}
                fill="none"
                stroke={idx === 3 ? "#34D399" : idx === 2 ? "#FACC15" : "#EF4444"}
                strokeWidth={idx === 3 ? 5 : 3.5}
                strokeDasharray="14 10"
                opacity={0.72}
              />
            ))}
            <path d="M -80,-520 Q -40,-240 0,0" fill="none" stroke="#1E293B" strokeWidth={18} strokeLinecap="round" />
            <circle cx={0} cy={0} r={20 + Math.sin(f * 1.1) * 4} fill="#38BDF8" opacity={0.85} />
            <circle cx={0} cy={0} r={9} fill="#FFFFFF" />
          </g>

          <g opacity={clamp(0.35 + escapeP * 0.65, 0.35, 1)}>
            <line x1={185} y1={816} x2={790} y2={816} stroke="#34D399" strokeWidth={3.5} strokeDasharray="12 8" />
            <line x1={790} y1={796} x2={790} y2={836} stroke="#34D399" strokeWidth={4} />
            <text x={520} y={860} textAnchor="middle" fill="#A7F3D0" fontFamily={FONT.mono} fontSize={32} fontWeight={900}>
              MIN. 10 METER
            </text>
          </g>

          {/* Anatomically Proportioned Worker Snapping Feet Together & Bunny-Hopping Safely Away */}
          <g transform={`translate(${workerX.toFixed(1)} ${(-hopLift).toFixed(1)})`}>
            <ellipse cx={0} cy={708 + hopLift} rx={46 + (1 - hopLift / 30) * 12} ry={12} fill="#000000" opacity={0.55} />

            <AnatomicalWorker25D
              hipX={0}
              hipY={526}
              leftBootX={-footSpread}
              rightBootX={footSpread}
              bootY={692}
              vestColor="emerald"
              bootColor="emerald"
              armSwing={hopLift / 22 * 0.8}
            />

            {snapP > 0.45 && (
              <g transform="translate(0 752)" opacity={clamp((snapP - 0.45) * 2.2, 0, 1)}>
                <text x={0} y={0} textAnchor="middle" fill="#6EE7B7" fontFamily={FONT.mono} fontSize={28} fontWeight={900}> {/* texture */}
                  ΔV = 0 VOLT
                </text>
              </g>
            )}
          </g>
        </svg>
      </DepthPlane>

      <SparkShower25D f={f} cx={185} cy={680} count={20} intensity={0.65} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
