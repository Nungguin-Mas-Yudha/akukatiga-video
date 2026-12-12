// Kalimat: "Bayangkan, suhu permukaan matahari saja cuma lima ribu lima ratus derajat. Arc flash hampir empat kali lebih panas dari matahari! Logam tembaga langsung menguap, meledak jadi gelombang kejut yang membakar dari jarak jauh!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  PlasmaArc25D,
  SparkShower25D,
  clamp,
  dampedOsc,
  rand,
} from "./parts";

export const MatahariScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fMatahari = cue("matahari");
  const fEmpat = cue("empat");
  const fMeledak = cue("meledak");

  const sceneIn = prog(f, start, 16, ease.out);
  const sunIn = prog(f, fMatahari - 10, 22, ease.out);
  // Blinding cyan-white 19.000°C arc flash plasma expands massively on 'empat' -> 'meledak', visually dwarfing the sun!
  const arcExpand = prog(f, fEmpat - 10, 26, ease.out);
  const blastP = prog(f, fMeledak - 6, 22, ease.out);
  const flash = burst(f, fMeledak - 2, 2, 18);

  const joltX = dampedOsc(f, fMeledak - 2, 16, 0.88, 0.11);
  const joltY = dampedOsc(f, fMeledak - 1, 12, 0.78, 0.12);

  return (
    <CinemaStage bg="#07080F" joltX={joltX} joltY={joltY}>
      {/* LAYER 1 (Far 2.5D): Deep Space / Atmospheric Horizon Split — Golden Sun Corona Left vs Blinding Cyan Plasma Right */}
      <DepthPlane f={f} start={start} dur={560} depth={0.26} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="af3-sunCorona" cx="26%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#F97316" stopOpacity={0.55 * sunIn} />
              <stop offset="100%" stopColor="#07080F" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="af3-arcCorona" cx="72%" cy="52%" r="56%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.75 * arcExpand} />
              <stop offset="55%" stopColor="#0284C7" stopOpacity={0.34 * arcExpand} />
              <stop offset="100%" stopColor="#07080F" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="af3-nebulaWarm" cx="24%" cy="52%" r="62%">
              <stop offset="0%" stopColor="#7C2D12" stopOpacity="0.46" />
              <stop offset="58%" stopColor="#431407" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#07080F" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="af3-nebulaCool" cx="78%" cy="48%" r="64%">
              <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.42" />
              <stop offset="58%" stopColor="#0C1B3A" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#07080F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="#07080F" />
          <rect width={1080} height={1080} fill="url(#af3-nebulaWarm)" />
          <rect width={1080} height={1080} fill="url(#af3-nebulaCool)" />
          {Array.from({ length: 84 }).map((_, i) => (
            <circle
              key={`af3-star-${i}`}
              cx={rand(i, 11) * 1080}
              cy={rand(i, 23) * 1080}
              r={0.7 + rand(i, 31) * 1.9}
              fill={i % 6 === 0 ? "#FDE68A" : "#E2E8F0"}
              opacity={0.18 + rand(i, 41) * 0.5}
            />
          ))}
          <rect width={1080} height={1080} fill="url(#af3-sunCorona)" />
          <rect width={1080} height={1080} fill="url(#af3-arcCorona)" />
        </svg>
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Direct Visual Thermal Scale Comparison — Boiling 5.500°C Solar Sphere vs 19.000°C Expanding Arc Flash Shockwave! */}
      <DepthPlane f={f} start={start} dur={560} depth={0.95} zoom={0.07} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="af3-sunSphere" cx="42%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="48%" stopColor="#F97316" />
              <stop offset="86%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </radialGradient>
            <radialGradient id="af3-plasmaBall" cx="45%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#E0F2FE" />
              <stop offset="72%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="rgba(2,132,199,0)" />
            </radialGradient>
          </defs>

          {/* LEFT: Incandescent 5.500°C Solar Photosphere Sphere (recedes gently as Arc Flash overwhelms it!) */}
          <g transform={`translate(${288 - arcExpand * 36} 540) scale(${(0.86 + sunIn * 0.14 - arcExpand * 0.1).toFixed(3)})`} opacity={sunIn}>
            <circle cx={0} cy={0} r={176} fill="#F97316" opacity={0.22} />
            <circle cx={0} cy={0} r={144} fill="url(#af3-sunSphere)" />
            {/* Boiling solar prominence flares */}
            <path d="M -134,-54 Q -180,-96 -116,-116" fill="none" stroke="#FDE047" strokeWidth={6} strokeLinecap="round" opacity={0.68} />
            <path d="M 118,86 Q 168,118 92,134" fill="none" stroke="#FB923C" strokeWidth={5} strokeLinecap="round" opacity={0.68} />
            <text x={0} y={208} textAnchor="middle" fill="#FDBA74" fontFamily={FONT.mono} fontSize={40} fontWeight={900}>
              5.500°C
            </text>
            <text x={0} y={244} textAnchor="middle" fill="#94A3B8" fontFamily={FONT.ui} fontSize={22} fontWeight={700}> {/* texture */}
              Permukaan Matahari
            </text>
          </g>

          {/* RIGHT: Blinding 19.000°C Arc Flash Plasma Core Expanding 3.5× Hotter + Concentric Blast Shockwaves! */}
          {arcExpand > 0.04 && (
            <g transform="translate(744 520)" opacity={arcExpand}>
              {/* Concentric supersonic blast shockwave rings */}
              {blastP > 0.04 &&
                [0, 1, 2].map((ri) => {
                  const rad = 110 + ((f * 9 + ri * 110) % 340);
                  return (
                    <circle
                      key={ri}
                      cx={0}
                      cy={0}
                      r={rad}
                      fill="none"
                      stroke={ri === 0 ? "#FEF08A" : "#38BDF8"}
                      strokeWidth={6 * (1 - rad / 340)}
                      opacity={clamp((1 - rad / 340) * blastP, 0.08, 0.92)}
                    />
                  );
                })}

              {/* Blinding Plasma Core */}
              <circle cx={0} cy={0} r={120 + arcExpand * 135 + blastP * 40} fill="url(#af3-plasmaBall)" />
              <PlasmaArc25D x1={-160} y1={-40} x2={160} y2={40} f={f} seed={4} color="#38BDF8" width={10} />
              <PlasmaArc25D x1={-80} y1={140} x2={90} y2={-140} f={f + 5} seed={9} color="#FEF08A" width={8} />

              <text x={0} y={228} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.mono} fontSize={48} fontWeight={900}>
                19.000°C
              </text>
              <text x={0} y={266} textAnchor="middle" fill="#7DD3FC" fontFamily={FONT.ui} fontSize={23} fontWeight={800}> {/* texture */}
                ≈ 4× Lebih Panas!
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      <SparkShower25D f={f} cx={744} cy={520} count={36} intensity={clamp(arcExpand * 0.6 + blastP * 0.7, 0, 1.2)} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 68% 48%, rgba(255,255,255,0.88), rgba(56,189,248,0.34) 48%, transparent 74%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
