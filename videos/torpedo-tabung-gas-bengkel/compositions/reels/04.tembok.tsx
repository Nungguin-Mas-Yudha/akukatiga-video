// Kalimat: "Dalam uji laboratorium keselamatan, tabung gas yang patah katupnya sanggup melesat lebih dari lima puluh kilometer per jam! Energi tumbukannya cukup untuk menjebol dua lapis tembok beton bengkel sekaligus dan menghancurkan apa pun di jalurnya!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  SteelGasCylinder25D,
  WeldingBayBackdrop25D,
  WeldingSparks25D,
  clamp,
  dampedOsc,
  rand,
} from "./parts";

export const TembokScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fKm = cue("kilometer");
  const fMenjebol = cue("menjebol");
  const fBeton = cue("beton");
  const fHancur = cue("menghancurkan");

  const speedTag = prog(f, fKm - 6, 18, ease.out);
  const punch1 = prog(f, fMenjebol - 6, 20, ease.out);
  const punch2 = prog(f, fBeton - 6, 22, ease.out);
  const shatterAll = prog(f, fHancur - 6, 24, ease.out);

  const joltX =
    dampedOsc(f, fMenjebol, 26, 0.9, 0.11) +
    dampedOsc(f, fBeton, 30, 0.95, 0.11);
  const joltY =
    dampedOsc(f, fMenjebol, 20, 0.88, 0.12) +
    dampedOsc(f, fBeton, 24, 0.92, 0.11);

  // Supersonic horizontal cylinder flying left -> breaching Wall #1 -> breaching Wall #2!
  const flyX = 140 + prog(f, start + 4, Math.max(24, fMenjebol - start + 4), ease.out) * 290 + punch1 * 285 + punch2 * 310 + shatterAll * 110;

  return (
    <CinemaStage bg="#100E0D" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Industrial Lab / Workshop Backdrop */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-34} zoom={0.055}>
        <WeldingBayBackdrop25D fireGlow={punch1 * 0.25 + punch2 * 0.35} />
      </DepthPlane>

      {/* Layer 2: TWO Thick Red-Brick & Concrete Walls Being Punched Straight Through by 60 kg Torpedo */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-16} zoom={0.075}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="tg4-dust" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E7E5E4" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#A8A29E" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#57534E" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="tg4-brickdust" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.48" />
              <stop offset="58%" stopColor="#9A3412" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#431407" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === WALL #1 (Thick Reinforced Red Brick & Concrete) === */}
          <g>
            {/* Upper & lower intact wall sections around jagged breach gap */}
            <rect x={420} y={190} width={86} height={punch1 > 0.2 ? 255 : 590} fill="#7C2D12" stroke="#1C1917" strokeWidth={4} />
            {punch1 > 0.2 && (
              <>
                <rect x={420} y={625} width={86} height={155} fill="#7C2D12" stroke="#1C1917" strokeWidth={4} />
                {/* Bent steel rebar stubs sticking into breach gap */}
                <path d="M 464,445 Q 478,476 522,478 M 446,445 Q 456,466 498,462" fill="none" stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
                <path d="M 468,625 Q 486,596 526,598 M 444,625 Q 458,608 496,612" fill="none" stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
              </>
            )}
            {/* Mortar courses */}
            <g stroke="#292524" strokeWidth={3} opacity={0.65}>
              {[240, 290, 340, 390, 670, 720].map((wy) => (
                <line key={wy} x1={420} y1={wy} x2={506} y2={wy} />
              ))}
            </g>
            {/* Billowing brick-dust cloud erupting from Wall #1 breach */}
            {punch1 > 0.08 &&
              [0, 1, 2, 3, 4, 5].map((di) => {
                const dx = 492 + punch1 * (55 + di * 36);
                const dy = 535 + (di - 2.5) * 44 * punch1;
                const dr = (38 + di * 14) * (0.45 + punch1 * 0.95);
                return (
                  <circle
                    key={`d1-${di}`}
                    cx={dx}
                    cy={dy}
                    r={dr}
                    fill={di % 2 === 0 ? "url(#tg4-brickdust)" : "url(#tg4-dust)"}
                    opacity={clamp((1.15 - punch1 * 0.55) * 0.85, 0, 0.85)}
                  />
                );
              })}
            {/* Faceted 3D-shaded tumbling brick & mortar chunks from Wall #1 */}
            {punch1 > 0.1 &&
              Array.from({ length: 16 }).map((_, i) => {
                const vx = 165 + rand(i, 19) * 360;
                const vy = -210 + rand(i, 31) * 420;
                const bx = 485 + punch1 * vx;
                const by = 535 + punch1 * vy + punch1 * punch1 * 155;
                const s = 14 + rand(i, 73) * 18;
                const rot = (punch1 * (260 + rand(i, 89) * 220) * (i % 2 === 0 ? 1 : -1) + i * 35).toFixed(1);
                const isBrick = i % 3 !== 0;
                return (
                  <g
                    key={i}
                    transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${rot})`}
                    opacity={clamp(1.22 - punch1 * 0.45, 0, 1)}
                  >
                    <polygon
                      points={`${(-s * 0.65).toFixed(1)},${(-s * 0.32).toFixed(1)} ${(s * 0.45).toFixed(1)},${(-s * 0.48).toFixed(1)} ${(s * 0.68).toFixed(1)},${(s * 0.14).toFixed(1)} ${(s * 0.18).toFixed(1)},${(s * 0.46).toFixed(1)} ${(-s * 0.54).toFixed(1)},${(s * 0.34).toFixed(1)}`}
                      fill={isBrick ? "#9A3412" : "#A8A29E"}
                      stroke="#1C1917"
                      strokeWidth={2}
                    />
                    <polygon
                      points={`${(-s * 0.65).toFixed(1)},${(-s * 0.32).toFixed(1)} ${(s * 0.45).toFixed(1)},${(-s * 0.48).toFixed(1)} ${(s * 0.28).toFixed(1)},${(s * 0.02).toFixed(1)} ${(-s * 0.35).toFixed(1)},${(s * 0.08).toFixed(1)}`}
                      fill={isBrick ? "#EA580C" : "#E7E5E4"}
                      opacity={0.62}
                    />
                  </g>
                );
              })}
          </g>

          {/* === WALL #2 (Second Concrete Barrier Further Right) === */}
          <g>
            <rect x={716} y={190} width={92} height={punch2 > 0.2 ? 255 : 590} fill="#57534E" stroke="#1C1917" strokeWidth={4} />
            {punch2 > 0.2 && (
              <>
                <rect x={716} y={625} width={92} height={155} fill="#57534E" stroke="#1C1917" strokeWidth={4} />
                {/* Exposed twisted concrete rebar */}
                <path d="M 762,445 Q 782,478 824,474 M 744,625 Q 768,596 818,598" fill="none" stroke="#94A3B8" strokeWidth={4.5} strokeLinecap="round" />
              </>
            )}
            {/* Billowing concrete-dust plume erupting from Wall #2 */}
            {punch2 > 0.08 &&
              [0, 1, 2, 3, 4, 5, 6].map((di) => {
                const dx = 794 + punch2 * (52 + di * 38);
                const dy = 535 + (di - 3) * 42 * punch2;
                const dr = (42 + di * 15) * (0.45 + punch2 * 1.0);
                return (
                  <circle
                    key={`d2-${di}`}
                    cx={dx}
                    cy={dy}
                    r={dr}
                    fill="url(#tg4-dust)"
                    opacity={clamp((1.15 - punch2 * 0.5) * 0.88, 0, 0.88)}
                  />
                );
              })}
            {/* Faceted 3D-shaded shattering concrete slabs from Wall #2 */}
            {punch2 > 0.1 &&
              Array.from({ length: 18 }).map((_, i) => {
                const vx = 140 + rand(i, 41) * 380;
                const vy = -230 + rand(i, 53) * 460;
                const bx = 790 + punch2 * vx;
                const by = 535 + punch2 * vy + punch2 * punch2 * 170;
                const s = 15 + rand(i, 79) * 22;
                const rot = (punch2 * (280 + rand(i, 97) * 240) * (i % 2 === 0 ? -1 : 1) + i * 41).toFixed(1);
                return (
                  <g
                    key={i}
                    transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${rot})`}
                    opacity={clamp(1.25 - punch2 * 0.4, 0, 1)}
                  >
                    <polygon
                      points={`${(-s * 0.6).toFixed(1)},${(-s * 0.25).toFixed(1)} ${(s * 0.22).toFixed(1)},${(-s * 0.58).toFixed(1)} ${(s * 0.72).toFixed(1)},${(-s * 0.06).toFixed(1)} ${(s * 0.42).toFixed(1)},${(s * 0.52).toFixed(1)} ${(-s * 0.46).toFixed(1)},${(s * 0.4).toFixed(1)}`}
                      fill={i % 3 === 0 ? "#A8A29E" : "#57534E"}
                      stroke="#1C1917"
                      strokeWidth={2}
                    />
                    <polygon
                      points={`${(-s * 0.6).toFixed(1)},${(-s * 0.25).toFixed(1)} ${(s * 0.22).toFixed(1)},${(-s * 0.58).toFixed(1)} ${(s * 0.36).toFixed(1)},${(-s * 0.04).toFixed(1)} ${(-s * 0.16).toFixed(1)},${(s * 0.1).toFixed(1)}`}
                      fill="#E7E5E4"
                      opacity={0.58}
                    />
                  </g>
                );
              })}
          </g>

          {/* Horizontal Supersonic 60 kg Steel O2 Torpedo Punching Clean Through Both Walls */}
          <SteelGasCylinder25D
            gas="O2"
            x={flyX}
            y={535}
            scale={0.86}
            rot={-90}
            valveState="sheared"
            jetPower={1}
            f={f}
          />

          {/* Speed Shock Cone Lines around cylinder nose */}
          <g stroke="#FFFFFF" strokeWidth={3} opacity={0.45} strokeLinecap="round">
            <line x1={flyX + 20} y1={460} x2={flyX - 180} y2={420} />
            <line x1={flyX + 20} y1={610} x2={flyX - 180} y2={650} />
          </g>

          {/* Clean Diegetic Velocity Readout — revealed ONLY on "kilometer" */}
          {speedTag > 0.04 && (
            <g opacity={speedTag}>
              <text
                x={255}
                y={270}
                textAnchor="middle"
                fill="#FEF08A"
                fontFamily={FONT.mono}
                fontSize={72}
                fontWeight={900}
                style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.9))" }}
              >
                &gt;50
              </text>
              <text x={255} y={310} textAnchor="middle" fill="#FDE68A" fontFamily={FONT.mono} fontSize={26} fontWeight={800}> {/* texture */}
                KM / JAM
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Close Foreground Flying Brick & Concrete Debris Passing Camera Lens */}
      <DepthPlane f={f} start={start} dur={560} depth={1.68} panX={-58} zoom={0.11} blur={2.8}>
        <WeldingSparks25D f={f} cx={punch2 > 0.15 ? 770 : 480} cy={535} count={34} intensity={0.35 + 0.65 * Math.max(punch1, punch2)} debris={true} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
