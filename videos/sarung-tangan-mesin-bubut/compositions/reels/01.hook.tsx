// Kalimat: "Biasanya di dunia K3 kita selalu disuruh pakai APD lengkap. Tapi kenapa di depan mesin bubut dan mesin bor duduk yang berputar, memakai sarung tangan kain justru dilarang keras dan bisa bikin hilang jari?"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  IlustrasiTag,
  LatheHeadstock25D,
  MachineShopBackdrop25D,
  MetalSparksField,
  dampedOsc,
} from "./parts";

export const HookScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fBubut = cue("bubut");
  const fKain = cue("kain");
  const fDilarang = cue("dilarang");
  const fJari = cue("jari");

  const rpm = 0.25 + 0.75 * prog(f, fBubut - 6, 26, ease.out);
  const handApproach = prog(f, fKain - 10, 32, ease.inOut);
  const dangerFlash = prog(f, fDilarang - 4, 16, ease.out);
  const snagJolt = prog(f, fJari - 6, 14, ease.out);

  const joltX = dampedOsc(f, fDilarang, 12, 0.75, 0.12) + dampedOsc(f, fJari, 18, 0.9, 0.14);
  const joltY = dampedOsc(f, fJari, 14, 0.85, 0.13);

  // Gloved hand moves dangerously close to spinning steel workpiece
  const handX = 870 - handApproach * 220 - snagJolt * 28;
  const handY = 305 + handApproach * 165 + Math.sin((f - start) * 0.14) * 4;
  const handRot = -18 + handApproach * 12;

  return (
    <CinemaStage bg="#0C1016" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Machine Shop Depth Plane */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-24} zoom={0.06}>
        <MachineShopBackdrop25D alarmTint={dangerFlash * 0.85} />
      </DepthPlane>

      {/* Layer 2: Hero Midground — Spinning Lathe + Reaching Cotton-Gloved Hand */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-12} zoom={0.075}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="mb1-glove" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="55%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
            <linearGradient id="mb1-cuff" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>

          {/* Heavy Horizontal Engine Lathe */}
          <LatheHeadstock25D f={f} rpmFactor={rpm} x={-45} y={585} scale={1.04} showShaft={true} />

          {/* Lathe Cutting Toolpost Carriage below shaft */}
          <g transform="translate(650 645)">
            <rect x={-38} y={0} width={116} height={95} rx={6} fill="#1E293B" stroke="#475569" strokeWidth={3} />
            <polygon points="-8,0 14,-56 36,0" fill="#94A3B8" stroke="#0F172A" strokeWidth={2.5} />
            <circle cx={20} cy={128} r={34} fill="none" stroke="#94A3B8" strokeWidth={7} />
            <circle cx={20} cy={128} r={8} fill="#CBD5E1" />
          </g>

          {/* Operator Contoured Forearm Wearing Anatomically Sculpted 5-Fingered Knitted Cotton Glove */}
          <g transform={`translate(${handX.toFixed(1)} ${handY.toFixed(1)}) rotate(${handRot.toFixed(1)})`}>
            {/* Contoured blue work coverall forearm sleeve (wider at forearm, tapering cleanly into wrist) */}
            <path
              d="M 118,-36 C 188,-54 268,-88 344,-124 L 386,-26 C 304,10 218,36 138,52 Z"
              fill="url(#mb1-cuff)"
              stroke="#0F172A"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <path d="M 186,-42 C 194,-10 202,14 206,30" fill="none" stroke="#60A5FA" strokeWidth={2.5} opacity={0.35} />
            {/* Ribbed elastic knit wrist cuff curving naturally around wrist */}
            <path
              d="M 82,-38 C 96,-40 112,-40 124,-38 L 140,48 C 124,52 104,52 88,48 Z"
              fill="#E2E8F0"
              stroke="#475569"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <g stroke="#94A3B8" strokeWidth={2} opacity={0.7}>
              <line x1={96} y1={-36} x2={106} y2={47} />
              <line x1={108} y1={-36} x2={118} y2={47} />
              <line x1={120} y1={-36} x2={130} y2={47} />
            </g>
            {/* Organically Contoured 5-Fingered Woven Cotton Glove (1. Radial Thumb + 2. Index + 3. Middle longest + 4. Ring + 5. Pinky) */}
            <path
              d="M 86,-34
                 C 68,-38 50,-46 28,-62
                 C 16,-70 4,-60 12,-48
                 C 22,-36 30,-30 34,-22
                 C 10,-26 -16,-30 -36,-29
                 C -48,-28 -50,-14 -36,-12
                 C -16,-9 2,-7 14,-5
                 C -12,-5 -38,-5 -54,-3
                 C -68,-2 -68,13 -54,13
                 C -34,13 -10,12 14,12
                 C -8,16 -32,20 -46,23
                 C -58,26 -54,41 -40,39
                 C -22,36 -2,32 16,29
                 C 0,36 -16,42 -26,47
                 C -36,52 -28,64 -16,59
                 C 4,51 28,45 48,44
                 C 64,44 76,45 88,45 Z"
              fill="url(#mb1-glove)"
              stroke="#334155"
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            {/* Knitted palm texture & knuckle shading */}
            <g fill="#475569" opacity={0.42}>
              <circle cx={46} cy={-8} r={2.8} />
              <circle cx={62} cy={4} r={2.8} />
              <circle cx={38} cy={14} r={2.8} />
              <circle cx={56} cy={22} r={2.8} />
              <circle cx={70} cy={14} r={2.8} />
            </g>
            <path d="M 32,-18 C 24,-2 24,18 36,34" fill="none" stroke="#64748B" strokeWidth={2} opacity={0.45} />
            {/* Loose dangling cotton thread fluttering from middle fingertip toward spinning shaft */}
            <path
              d={`M -60,8 Q ${-84 - snagJolt * 24},${34 + Math.sin(f * 0.8) * 14} ${-94 - snagJolt * 38},${72 + snagJolt * 24}`}
              fill="none"
              stroke="#F8FAFC"
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          </g>

          {/* Physical Crimson Prohibition Slash emerging ONLY on "dilarang" */}
          {dangerFlash > 0.02 && (
            <g opacity={dangerFlash * 0.92} transform={`translate(615 470) scale(${0.86 + 0.14 * dangerFlash})`}>
              <circle cx={0} cy={0} r={138} fill="rgba(220,38,38,0.12)" stroke="#EF4444" strokeWidth={14} />
              <line x1={-96} y1={-96} x2={96} y2={96} stroke="#EF4444" strokeWidth={14} strokeLinecap="round" />
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Close Foreground Lens Plane — Hot Metal Chips & Out-of-Focus Shop Rail */}
      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={-44} zoom={0.095} blur={2.4}>
        <MetalSparksField f={f} cx={660} cy={595} count={22} intensity={0.4 + 0.6 * rpm} hot={true} />
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={-30} y={890} width={1140} height={42} fill="#0F172A" opacity={0.78} />
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
