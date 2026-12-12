// Kalimat: "Artinya, enam kali lebih cepat dari refleks otakmu! Sebelum kamu sempat sadar atau menekan tombol darurat, sarung tangan bertindak seperti tali winch yang menarik paksa jari dan lengan ke dalam putaran poros baja!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  LatheHeadstock25D,
  MachineShopBackdrop25D,
  MetalSparksField,
  dampedOsc,
} from "./parts";

export const TorsiScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fEnam = cue("enam");
  const fDarurat = cue("darurat");
  const fWinch = cue("winch");
  const fMenarik = cue("menarik");

  const speedPulse = prog(f, fEnam - 4, 16, ease.out);
  const estopFocus = prog(f, fDarurat - 6, 20, ease.out);
  const winchYank = prog(f, fWinch - 4, 24, ease.inOut);
  const pullHard = prog(f, fMenarik - 4, 24, ease.out);

  const joltX = dampedOsc(f, fWinch, 16, 0.85, 0.11) + dampedOsc(f, fMenarik, 22, 0.95, 0.12);
  const joltY = dampedOsc(f, fMenarik, 18, 0.88, 0.12);

  // Arm & glove being winched inexorably toward the spinning left chuck while E-stop sits just out of reach on right
  const pullPx = winchYank * 135 + pullHard * 85;
  const ropeTensionVib = Math.sin(f * 1.9) * (3 + pullHard * 6);

  return (
    <CinemaStage bg="#0B0E14" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Machine Shop Backdrop */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-26} zoom={0.055}>
        <MachineShopBackdrop25D alarmTint={0.35 + 0.65 * pullHard} />
      </DepthPlane>

      {/* Layer 2: Lathe Apron — Left High-Torque Chuck Winch vs Unreachable Red Mushroom E-Stop on Right */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-14} zoom={0.08}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="mb4-estop" cx="42%" cy="36%" r="60%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="35%" stopColor="#EF4444" />
              <stop offset="85%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#450A0A" />
            </radialGradient>
            <linearGradient id="mb4-sleeve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>

          {/* Heavy Lathe Spinning on Left */}
          <LatheHeadstock25D f={f} rpmFactor={1.25} x={-160} y={590} scale={1.06} showShaft={true} />

          {/* Physical Wall-Mounted Emergency Stop Control Box on Right (Just Out of Reach!) */}
          <g transform={`translate(856 320) scale(${0.92 + 0.12 * estopFocus})`}>
            {/* Yellow industrial steel housing */}
            <rect x={-96} y={-108} width={192} height={216} rx={16} fill="#FACC15" stroke="#854D0E" strokeWidth={6} />
            {/* Corner hex screws */}
            {[-74, 74].map((bx) =>
              [-86, 86].map((by) => (
                <circle key={`${bx}${by}`} cx={bx} cy={by} r={6} fill="#475569" />
              ))
            )}
            {/* Black engraved plate */}
            <text x={0} y={-72} textAnchor="middle" fill="#111827" fontFamily={FONT.ui} fontSize={20} fontWeight={900} letterSpacing="0.06em"> {/* texture */}
              EMERGENCY
            </text>
            <text x={0} y={92} textAnchor="middle" fill="#111827" fontFamily={FONT.ui} fontSize={20} fontWeight={900} letterSpacing="0.08em"> {/* texture */}
              STOP
            </text>
            {/* Red Mushroom Head Switch */}
            <circle cx={0} cy={8} r={64} fill="#7F1D1D" />
            <circle cx={0} cy={0} r={56} fill="url(#mb4-estop)" stroke="#450A0A" strokeWidth={3} />
            {/* Subtle pulse ring when narration mentions tombol darurat */}
            {estopFocus > 0.05 && (
              <circle cx={0} cy={0} r={64 + Math.sin(f * 0.45) * 10} fill="none" stroke="#FEF08A" strokeWidth={4} opacity={0.7 * estopFocus} />
            )}
          </g>

          {/* Twisted Cotton Fabric Acting Like a Winch Cable Coiled Around Shaft */}
          <g>
            {/* Coiled wraps around steel bar */}
            {[365, 386, 408, 428, 448].map((wx, i) => (
              <line
                key={i}
                x1={wx}
                y1={542}
                x2={wx + 12}
                y2={638}
                stroke={i % 2 === 0 ? "#F8FAFC" : "#CBD5E1"}
                strokeWidth={13}
                strokeLinecap="round"
              />
            ))}

            {/* Taut stretched glove fabric yanking operator arm inward */}
            <path
              d={`M 442,578 Q ${(565 - pullPx * 0.35).toFixed(1)},${(525 + ropeTensionVib).toFixed(1)} ${(695 - pullPx).toFixed(1)},${(492 - pullPx * 0.08).toFixed(1)}`}
              fill="none"
              stroke="#F8FAFC"
              strokeWidth={22}
              strokeLinecap="round"
            />
            <path
              d={`M 448,596 Q ${(570 - pullPx * 0.35).toFixed(1)},${(555 - ropeTensionVib).toFixed(1)} ${(704 - pullPx).toFixed(1)},${(518 - pullPx * 0.08).toFixed(1)}`}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={14}
              strokeLinecap="round"
            />

            {/* Operator Contoured Forearm & 5-Fingered Gloved Hand Being Yanked Leftward Away from E-Stop */}
            <g transform={`translate(${(-pullPx).toFixed(1)} ${(pullPx * 0.14).toFixed(1)})`}>
              {/* Contoured coverall forearm sleeve tapering realistically from elbow/forearm down to wrist */}
              <path
                d="M 694,474 C 796,456 936,416 1068,386 L 1094,504 C 958,528 818,546 712,554 Z"
                fill="url(#mb4-sleeve)"
                stroke="#0F172A"
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              {/* Fabric tension pull creases along stretched sleeve */}
              <path d="M 756,482 Q 842,468 928,448 M 772,524 Q 862,512 954,492" fill="none" stroke="#60A5FA" strokeWidth={2.5} opacity={0.35} />
              {/* Organic stretched 5-fingered cotton glove pulled inward */}
              <path
                d="M 684,476
                   C 666,468 646,456 626,454
                   C 614,454 612,468 624,474
                   C 634,478 638,480 640,482
                   C 622,480 606,478 594,480
                   C 582,482 582,494 596,496
                   C 608,498 620,498 630,498
                   C 612,500 594,502 584,504
                   C 572,506 574,518 588,518
                   C 604,518 618,516 630,514
                   C 614,519 600,522 590,526
                   C 580,530 584,542 598,539
                   C 612,535 624,532 634,530
                   C 622,536 610,542 604,546
                   C 596,552 602,562 614,557
                   C 634,550 660,548 692,548 Z"
                fill="#F8FAFC"
                stroke="#334155"
                strokeWidth={2.8}
                strokeLinejoin="round"
              />
              {/* Fitted ribbed white glove cuff wrapping wrist */}
              <path d="M 674,470 L 714,464 L 728,552 L 688,556 Z" fill="#E2E8F0" stroke="#334155" strokeWidth={3} strokeLinejoin="round" />
              <line x1={692} y1={470} x2={704} y2={552} stroke="#94A3B8" strokeWidth={2} opacity={0.7} />
              <line x1={704} y1={468} x2={716} y2={550} stroke="#94A3B8" strokeWidth={2} opacity={0.7} />
            </g>

            {/* Kinetic force chevrons showing winch torque pull direction */}
            {winchYank > 0.1 && (
              <g opacity={0.82 * winchYank} stroke="#EF4444" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
                {[0, 1, 2].map((i) => {
                  const cx = 640 - i * 48 - ((f * 6) % 48);
                  return <polyline key={i} points={`${cx + 22},438 ${cx},460 ${cx + 22},482`} />;
                })}
              </g>
            )}
          </g>

          {/* Brief Diegetic Multiplier "6×" appearing cleanly ONLY on "enam" */}
          {speedPulse > 0.04 && (
            <text
              x={210}
              y={330}
              textAnchor="middle"
              fill="#FCA5A5"
              fontFamily={FONT.mono}
              fontSize={106}
              fontWeight={900}
              opacity={speedPulse * (1 - pullHard * 0.35)}
              style={{ filter: "drop-shadow(0 8px 24px rgba(220,38,38,0.5))" }}
            >
              6×
            </text>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Foreground Violent Metal Sparks & Swarf */}
      <DepthPlane f={f} start={start} dur={560} depth={1.62} panX={-46} zoom={0.1} blur={2.4}>
        <MetalSparksField f={f} cx={430} cy={585} count={30} intensity={0.45 + 0.55 * pullHard} hot={true} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
