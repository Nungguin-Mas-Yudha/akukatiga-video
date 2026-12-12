// Kalimat: "Lebih parah lagi kalau tabung oksigen ditaruh menempel dengan gas mudah terbakar seperti asetilen atau oli. Kebocoran oksigen murni membuat percikan sekecil apa pun meledak hebat menjadi bola api raksasa!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  IlustrasiTag,
  SteelGasCylinder25D,
  WeldingBayBackdrop25D,
  WeldingSparks25D,
  clamp,
  dampedOsc,
} from "./parts";

export const LedakanScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fAsetilen = cue("asetilen");
  const fOli = cue("oli");
  const fMurni = cue("murni");
  const fMeledak = cue("meledak");
  const fApi = cue("api");

  const pairFocus = prog(f, fAsetilen - 6, 18, ease.out);
  const oilSpread = prog(f, fOli - 6, 20, ease.out);
  const mistLeak = prog(f, fMurni - 6, 24, ease.out);
  const boom = prog(f, fMeledak - 4, 24, ease.out);
  const fireball = prog(f, fApi - 6, 26, ease.out);

  const joltX = dampedOsc(f, fMeledak, 32, 0.92, 0.095) + dampedOsc(f, fApi, 22, 0.85, 0.11);
  const joltY = dampedOsc(f, fMeledak, 28, 0.88, 0.095);

  const sparkProgress = prog(f, fMurni + 6, Math.max(12, fMeledak - fMurni - 6), ease.in);
  const blastR = boom * 360 + fireball * 220;

  return (
    <CinemaStage bg="#120C0A" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Welding Bay Backdrop lighting up orange-white during blast */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={22} zoom={0.055}>
        <WeldingBayBackdrop25D fireGlow={0.2 + 0.8 * boom} />
      </DepthPlane>

      {/* Layer 2: Touching O2 + C2H2 Cylinders Over Oil Slick -> Leaking O2 Mist -> Volumetric Fireball Explosion */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={10} zoom={0.075}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="tg5-mist" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="tg5-fire" cx="50%" cy="54%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#FEF08A" />
              <stop offset="58%" stopColor="#F97316" />
              <stop offset="86%" stopColor="#DC2626" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Glossy Dark Oil Slick Puddle Pooling Under Both Cylinders on Concrete */}
          <ellipse
            cx={540}
            cy={792}
            rx={140 + oilSpread * 165}
            ry={28 + oilSpread * 24}
            fill="#090D16"
            stroke="#475569"
            strokeWidth={3}
            opacity={0.45 + 0.48 * oilSpread}
          />
          <ellipse cx={510} cy={788} rx={72 + oilSpread * 64} ry={10} fill="#38BDF8" opacity={0.18 * oilSpread} />

          {/* Blue O2 Cylinder & Maroon C2H2 Acetylene Cylinder Dangerously Touching */}
          <SteelGasCylinder25D gas="O2" x={465} y={784} scale={1.0} rot={0} valveState="intact" f={f} />
          <SteelGasCylinder25D gas="C2H2" x={600 - pairFocus * 8} y={784} scale={0.95} rot={0} valveState="intact" f={f} />

          {/* Leaking Pure Oxygen Cryogenic Vapor Tendrils Seeping Down Toward Oil & Acetylene */}
          {mistLeak > 0.04 && boom < 0.72 && (
            <g opacity={mistLeak * (1 - boom * 0.9)}>
              {/* Soft billowing cryogenic vapor wisps sinking due to cold dense O2 */}
              {Array.from({ length: 12 }).map((_, i) => {
                const life = ((f * (2.6 + (i % 3) * 0.8) + i * 38) % 440) / 440;
                const mx = 486 + Math.sin(life * 7 + i * 1.4) * (24 + life * 48) + (i % 4) * 18;
                const my = 310 + life * 455;
                const rx = (28 + (i % 4) * 14) * (0.65 + life * 1.1);
                const ry = rx * 0.56;
                return (
                  <ellipse
                    key={i}
                    cx={mx}
                    cy={my}
                    rx={rx}
                    ry={ry}
                    fill="url(#tg5-mist)"
                    opacity={clamp((1 - life * 0.75) * 0.82, 0, 0.85)}
                    transform={`rotate(${(Math.sin(f * 0.1 + i) * 28).toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)})`}
                  />
                );
              })}
              {/* Fine curling vapor ribbons drifting from brass valve outlet */}
              {[0, 1, 2].map((ri) => {
                const sway = Math.sin(f * 0.18 + ri * 2.1) * 26;
                return (
                  <path
                    key={`rib-${ri}`}
                    d={`M 494,306 C ${532 + sway},375 ${478 - sway},470 ${542 + sway * 0.8},580 C ${576 - sway * 0.6},650 ${520 + ri * 24},720 ${546 + ri * 32},772`}
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth={8 - ri * 2}
                    strokeLinecap="round"
                    opacity={0.28 - ri * 0.06}
                  />
                );
              })}
            </g>
          )}

          {/* Tiny Single Incandescent Comet Spark Drifting Into the Oxygen-Rich Cloud */}
          {sparkProgress > 0.02 && boom < 0.18 && (
            <g>
              {(() => {
                const sx = 845 - sparkProgress * 315;
                const sy = 285 + sparkProgress * 265 + Math.sin(sparkProgress * 9) * 18;
                const sx0 = sx + 56;
                const sy0 = sy - 46;
                return (
                  <g>
                    <line x1={sx0} y1={sy0} x2={sx} y2={sy} stroke="#EA580C" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
                    <line x1={sx0} y1={sy0} x2={sx} y2={sy} stroke="#FEF08A" strokeWidth={5} strokeLinecap="round" opacity={0.92} />
                    <circle cx={sx} cy={sy} r={22} fill="#F97316" opacity={0.42} />
                    <circle cx={sx} cy={sy} r={7.5} fill="#FFFFFF" />
                  </g>
                );
              })()}
            </g>
          )}

          {/* Multi-Layer Turbulent Volumetric Fireball + Soot Rim + Double Shockwave Rings on "meledak" / "api" */}
          {boom > 0.02 && (
            <g transform="translate(540 535)">
              {/* Outer supersonic pressure wave & secondary heat ring */}
              <circle
                cx={0}
                cy={0}
                r={blastR * 1.38}
                fill="none"
                stroke="#FEF08A"
                strokeWidth={14 * (1 - fireball * 0.62)}
                opacity={clamp(0.92 - fireball * 0.72, 0.12, 0.92)}
              />
              <circle
                cx={0}
                cy={0}
                r={blastR * 1.12}
                fill="none"
                stroke="#F97316"
                strokeWidth={8 * (1 - fireball * 0.5)}
                opacity={clamp(0.65 - fireball * 0.45, 0.1, 0.65)}
              />

              {/* Outer dark-charred turbulent soot/fire billowing crown */}
              {[
                { a: -2.4, d: 0.78, s: 0.56 },
                { a: -1.6, d: 0.88, s: 0.64 },
                { a: -0.7, d: 0.82, s: 0.58 },
                { a: 0.35, d: 0.74, s: 0.52 },
                { a: 2.7, d: 0.76, s: 0.54 },
              ].map((l, li) => {
                const lx = Math.cos(l.a + Math.sin(f * 0.12 + li) * 0.08) * blastR * l.d;
                const ly = Math.sin(l.a + Math.cos(f * 0.11 + li) * 0.08) * blastR * l.d;
                return (
                  <circle
                    key={`soot-${li}`}
                    cx={lx}
                    cy={ly}
                    r={blastR * l.s}
                    fill="#450A0A"
                    opacity={clamp(0.42 + fireball * 0.25, 0, 0.65)}
                  />
                );
              })}

              {/* Main boiling incandescent multi-lobe volumetric fireball */}
              {[
                { cx: -135, cy: -95, r: 0.62, op: 0.88 },
                { cx: 140, cy: -82, r: 0.66, op: 0.9 },
                { cx: -75, cy: -165, r: 0.56, op: 0.84 },
                { cx: 68, cy: -158, r: 0.58, op: 0.86 },
                { cx: -110, cy: 65, r: 0.6, op: 0.85 },
                { cx: 118, cy: 58, r: 0.62, op: 0.86 },
                { cx: 0, cy: 25, r: 0.88, op: 0.96 },
              ].map((fb, fi) => (
                <circle
                  key={`fb-${fi}`}
                  cx={fb.cx * boom + Math.sin(f * 0.22 + fi) * 14}
                  cy={fb.cy * boom + Math.cos(f * 0.19 + fi) * 12}
                  r={blastR * fb.r}
                  fill="url(#tg5-fire)"
                  opacity={fb.op}
                />
              ))}

              {/* Blinding shock-heated white-yellow plasma core */}
              <circle
                cx={0}
                cy={-24}
                r={blastR * 0.54}
                fill="#FFFFFF"
                opacity={clamp(0.88 - fireball * 0.42, 0.24, 0.92)}
              />
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Foreground Explosive Embers & Sparks */}
      <DepthPlane f={f} start={start} dur={560} depth={1.65} panX={40} zoom={0.1} blur={2.4}>
        <WeldingSparks25D f={f} cx={540} cy={535} count={36} intensity={0.2 + 0.8 * boom} debris={false} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
