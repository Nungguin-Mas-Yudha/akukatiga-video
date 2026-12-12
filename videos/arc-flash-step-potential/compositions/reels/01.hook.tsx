// Kalimat: "Banyak orang mengira kita baru bisa kesetrum kalau tangan kita menyentuh kabel listrik. Salah besar! Di tegangan tinggi, berdiri satu meter dari kabel putus saja sudah cukup bikin nyawa melayang tanpa pernah menyentuhnya!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  PlasmaArc25D,
  SparkShower25D,
  SubstationBackdrop25D,
  clamp,
  dampedOsc,
} from "./parts";

export const HookScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fSalah = cue("Salah");
  const fMeter = cue("meter");
  const fNyawa = cue("nyawa");

  const sceneIn = prog(f, start, 16, ease.out);
  const reachP = prog(f, start + 14, 34, ease.out);
  const jumpP = prog(f, fSalah - 4, 18, ease.out);
  const strikeP = prog(f, fNyawa - 8, 22, ease.out);
  const flash = burst(f, fSalah - 2, 2, 16);

  const joltX = dampedOsc(f, fSalah - 2, 14, 0.85, 0.12);
  const joltY = dampedOsc(f, fSalah - 1, 10, 0.72, 0.13);

  return (
    <CinemaStage bg="#090E18" joltX={joltX} joltY={joltY}>
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-16} zoom={0.055}>
        <SubstationBackdrop25D ozoneGlow={clamp(jumpP * 0.8 + strikeP * 0.3, 0, 1)} />
      </DepthPlane>

      {/* LAYER 2: Snapped HV Copper Cable + Anatomically Accurate 5-Fingered Human Hand (Thumb + 4 Fingers!) Separated by Empty 1m Air Gap */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={12} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af1-skin" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#F1C3A1" />
              <stop offset="58%" stopColor="#D99B72" />
              <stop offset="100%" stopColor="#A1623F" />
            </linearGradient>
            <linearGradient id="af1-copper" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="50%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
          </defs>

          {/* Snapped High-Voltage Steel-Core Copper Cable */}
          <g transform={`translate(244 ${518 + Math.sin(f * 0.09) * 8})`}>
            <path d="M -86,-520 Q -48,-240 0,-26" fill="none" stroke="#1E293B" strokeWidth={28} strokeLinecap="round" />
            <path d="M -86,-520 Q -48,-240 0,-26" fill="none" stroke="#475569" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            {[-14, -5, 4, 13].map((ang, i) => (
              <line key={i} x1={0} y1={-26} x2={Math.sin((ang * Math.PI) / 180) * 44} y2={24 + (i % 2) * 10} stroke="url(#af1-copper)" strokeWidth={7} strokeLinecap="round" />
            ))}
            <circle cx={6} cy={22} r={24 + Math.sin(f * 0.9) * 6} fill="#38BDF8" opacity={0.55 + jumpP * 0.4} />
            <circle cx={6} cy={22} r={10} fill="#FFFFFF" />
          </g>

          {/* Anatomically Sculpted 5-Fingered Reaching Human Hand & Contoured Forearm */}
          <g transform={`translate(${764 + (1 - reachP) * 180} 546)`}>
            {/* Contoured Forearm Sleeve tapering cleanly toward wrist cuff */}
            <path
              d="M 142,-36 C 216,-44 316,-54 424,-62 L 430,62 C 320,54 218,44 140,36 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={3}
            />
            <path d="M 156,-34 C 152,-8 152,14 154,34" fill="none" stroke="#64748B" strokeWidth={2.8} opacity={0.55} />
            {/* Organic Wrist, Palm (Thenar & Hypothenar Curves) & Naturally Arched 5 Digits */}
            <path
              d="M 144,-26
                 C 114,-26 88,-28 60,-36
                 C 42,-48 24,-66 4,-70
                 C -8,-72 -14,-60 -4,-52
                 C 10,-42 20,-34 24,-24
                 C 2,-28 -26,-32 -48,-31
                 C -60,-30 -62,-16 -48,-14
                 C -26,-11 -6,-10 8,-8
                 C -18,-8 -48,-8 -68,-6
                 C -82,-5 -82,10 -68,10
                 C -46,10 -16,9 8,9
                 C -14,13 -42,16 -58,19
                 C -70,22 -68,36 -54,34
                 C -34,31 -10,27 10,24
                 C -8,31 -26,37 -38,42
                 C -48,46 -42,58 -30,54
                 C -10,48 16,42 38,38
                 C 74,34 108,28 142,28 Z"
              fill="url(#af1-skin)"
              stroke="#7C4426"
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            {/* Subtle anatomical palm, thumb-web & knuckle joint creases */}
            <g stroke="#9A5B3E" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.5}>
              <path d="M 48,-24 C 34,-6 34,14 48,30" />
              <path d="M 22,-22 C 34,-14 42,-2 44,10" />
              <path d="M -22,-23 L -22,-17 M -34,-2 L -34,4 M -28,21 L -28,27 M -14,39 L -14,45" />
            </g>
          </g>

          {prog(f, fMeter - 10, 18, ease.out) > 0.05 && (
            <g opacity={prog(f, fMeter - 10, 18, ease.out)}>
              <line x1={264} y1={666} x2={690} y2={666} stroke="#7DD3FC" strokeWidth={3} strokeDasharray="10 8" />
              <line x1={264} y1={650} x2={264} y2={682} stroke="#7DD3FC" strokeWidth={3} />
              <line x1={690} y1={650} x2={690} y2={682} stroke="#7DD3FC" strokeWidth={3} />
              <text x={477} y={712} textAnchor="middle" fill="#E0F2FE" fontFamily={FONT.mono} fontSize={32} fontWeight={900}>
                1 METER
              </text>
            </g>
          )}

          {jumpP > 0.05 && (
            <g opacity={jumpP}>
              <PlasmaArc25D x1={256} y1={538} x2={690} y2={542} f={f} seed={3} color="#38BDF8" width={10} />
              <PlasmaArc25D x1={256} y1={542} x2={696} y2={534} f={f + 3} seed={9} color="#FDE047" width={6} />
              {strikeP > 0.1 && (
                <PlasmaArc25D x1={254} y1={534} x2={688} y2={554} f={f + 7} seed={15} color="#EF4444" width={7} />
              )}
            </g>
          )}
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={30} zoom={0.09} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <line x1={-20} y1={180} x2={210} y2={1080} stroke="#070B12" strokeWidth={22} opacity={0.76} />
        </svg>
      </DepthPlane>

      <SparkShower25D f={f} cx={480} cy={540} count={32} intensity={jumpP} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 46% 50%, rgba(224,242,254,0.85), rgba(56,189,248,0.34) 48%, transparent 74%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
