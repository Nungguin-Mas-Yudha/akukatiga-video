// Kalimat: "Makanya dalam standar medis K3, korban suspension trauma dilarang keras langsung dibaringkan! Dudukkan korban dalam posisi huruf W dengan lutut ditekuk agar darah kembali ke jantung secara perlahan selama tiga puluh menit."
import React from "react";
import { useScene, prog, ease, countTo } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, Erythrocyte25D, FONT, IlustrasiTag, rand } from "./parts";

export const PertolonganScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fDudukkan = cue("Dudukkan");
  const fW = cue("W");
  const fPerlahan = cue("perlahan");
  const fMenit = cue("menit");

  const sceneIn = prog(f, start, 16, ease.out);
  const sitUpP = prog(f, fDudukkan - 8, 32, ease.inOut);
  const wGlowP = prog(f, fW - 6, 22, ease.out);
  const slowFlowP = prog(f, fPerlahan - 8, 28, ease.out);
  const mins30 = Math.round(countTo(f, fMenit - 16, 28, 0, 30));

  // Joint kinematics: smooth anatomical rotation of torso, thigh & calf around hip (440, 712)
  const torsoDeg = -88 + sitUpP * 80; // -88 deg (flat supine) -> -8 deg (upright supported!)
  const hipX = 440;
  const hipY = 710;
  const torsoLen = 228;
  const torsoRad = ((torsoDeg - 90) * Math.PI) / 180;
  const shoulderX = hipX + Math.cos(torsoRad) * torsoLen;
  const shoulderY = hipY + Math.sin(torsoRad) * torsoLen;

  const kneeX = 636 - sitUpP * 44;
  const kneeY = 714 - sitUpP * 144;
  const footX = 816 - sitUpP * 72;
  const footY = 720;

  // Limb angles for sculpted anatomical segments
  const thighAngle = (Math.atan2(kneeY - hipY, kneeX - hipX) * 180) / Math.PI;
  const thighLen = Math.hypot(kneeX - hipX, kneeY - hipY);
  const shinAngle = (Math.atan2(footY - kneeY, footX - kneeX) * 180) / Math.PI;
  const shinLen = Math.hypot(footX - kneeX, footY - kneeY);

  // Arm interpolates anatomically: resting along side/thigh when supine -> resting gently over bent knee when seated!
  const armStartX = shoulderX + 24 * (1 - sitUpP) + 6 * sitUpP;
  const armStartY = shoulderY - 6 * (1 - sitUpP) + 34 * sitUpP;
  const elbowX = (shoulderX + 132) * (1 - sitUpP) + (shoulderX + 68) * sitUpP;
  const elbowY = (hipY - 4) * (1 - sitUpP) + (shoulderY + 112) * sitUpP;
  const wristX = (hipX + 42) * (1 - sitUpP) + (kneeX - 18) * sitUpP;
  const wristY = (hipY - 8) * (1 - sitUpP) + (kneeY - 12) * sitUpP;

  return (
    <CinemaStage bg="#081416">
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={14} zoom={0.05}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st5-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B1E21" />
              <stop offset="66%" stopColor="#122B2F" />
              <stop offset="100%" stopColor="#071215" />
            </linearGradient>
            <radialGradient id="st5-safeLight" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.14 + 0.22 * sitUpP} />
              <stop offset="100%" stopColor="#081416" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="st5-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#264044" />
              <stop offset="100%" stopColor="#091315" />
            </linearGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#st5-bg)" />
          <rect width={1080} height={1080} fill="url(#st5-safeLight)" />
          <rect x={0} y={744} width={1080} height={336} fill="url(#st5-floor)" />
          <line x1={0} y1={746} x2={1080} y2={746} stroke="#34D399" strokeWidth={3} opacity={0.4} />
        </svg>
      </DepthPlane>

      {/* LAYER 2: Anatomically Sculpted Side-Profile Seated Human in "W" Posture (Zero Stick Lines!) */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-10} zoom={0.055} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st5-vest" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C2410C" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#9A3412" />
            </linearGradient>
            <linearGradient id="st5-pants" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          <ellipse cx={540} cy={754} rx={360} ry={18} fill="#000000" opacity={0.58} />

          {/* Medical Rescue Support Crate behind worker's back */}
          <g transform={`translate(${288 - (1 - sitUpP) * 140} 510)`} opacity={sitUpP}>
            <rect x={-72} y={0} width={144} height={236} rx={14} fill="#1E293B" stroke="#34D399" strokeWidth={3} />
            <rect x={-52} y={24} width={104} height={42} rx={8} fill="#065F46" />
            <rect x={-6} y={32} width={12} height={26} rx={2} fill="#ECFDF5" />
            <rect x={-13} y={39} width={26} height={12} rx={2} fill="#ECFDF5" />
          </g>

          {sitUpP < 0.85 && (
            <line
              x1={180}
              y1={718}
              x2={816}
              y2={718}
              stroke="#EF4444"
              strokeWidth={10}
              strokeDasharray="16 12"
              opacity={(1 - sitUpP) * 0.55}
            />
          )}

          {/* SCULPTED ANATOMICAL SIDE-PROFILE RESCUED WORKER */}
          <g>
            {/* Sculpted Muscular Thigh (Pelvis -> Knee) */}
            <g transform={`translate(${hipX} ${hipY}) rotate(${thighAngle.toFixed(1)})`}>
              <path
                d={`M -16,-32 C 36,-40 ${thighLen * 0.68},-32 ${thighLen},-22 C ${thighLen + 14},-12 ${thighLen + 14},16 ${thighLen},24 C ${thighLen * 0.65},30 34,38 -16,32 C -34,26 -34,-26 -16,-32 Z`}
                fill="url(#st5-pants)"
                stroke="#0F172A"
                strokeWidth={2.5}
              />
            </g>

            {/* Sculpted Calf/Shin (Knee -> Ankle, with gastrocnemius curve) */}
            <g transform={`translate(${kneeX.toFixed(1)} ${kneeY.toFixed(1)}) rotate(${shinAngle.toFixed(1)})`}>
              <path
                d={`M -8,-22 C 38,-28 ${shinLen * 0.58},-22 ${shinLen},-14 L ${shinLen},14 C ${shinLen * 0.58},28 42,34 -8,22 C -22,14 -22,-14 -8,-22 Z`}
                fill="#1E293B"
                stroke="#0F172A"
                strokeWidth={2.5}
              />
            </g>

            {/* Detailed Leather Safety Boot firmly planted on ground */}
            <g transform={`translate(${footX.toFixed(1)} ${footY.toFixed(1)})`}>
              <path d="M -20,-18 L 12,-18 L 20,2 C 42,2 56,10 54,22 L -22,22 Z" fill="#78350F" stroke="#451A03" strokeWidth={2.4} />
              <rect x={-24} y={18} width={80} height={8} rx={3} fill="#0F172A" />
              <path d="M 18,4 C 34,4 44,8 46,16" fill="none" stroke="#F59E0B" strokeWidth={2.5} opacity={0.75} />
            </g>

            {/* Sculpted Anatomical Side-Profile Torso (Straight Supported Back -> Natural Chest -> Waist -> Pelvis) */}
            <g transform={`translate(${hipX} ${hipY}) rotate(${torsoDeg.toFixed(1)})`}>
              <path
                d="M -42,14
                   L -44,-196
                   C -42,-224 -16,-236 10,-232
                   C 34,-226 48,-192 48,-146
                   C 48,-98 38,-56 36,-16
                   C 36,6 32,26 16,32
                   C -8,38 -34,32 -42,14 Z"
                fill="url(#st5-vest)"
                stroke="#7C2D12"
                strokeWidth={2.8}
                strokeLinejoin="round"
              />
              {/* Reflective Hi-Vis Chest Bands */}
              <rect x={-44} y={-148} width={90} height={18} rx={3} fill="#E2E8F0" opacity={0.84} />
              <rect x={-44} y={-90} width={82} height={18} rx={3} fill="#E2E8F0" opacity={0.84} />
              {/* Work belt at waist */}
              <rect x={-44} y={-18} width={80} height={14} rx={3} fill="#0F172A" opacity={0.8} />

              {/* Side-Profile Neck & Realistic Human Head (Hair, Forehead, Brow, Nose, Lips, Chin, Ear & Hard Hat!) */}
              <g transform="translate(-2 -246) rotate(8)">
                <path d="M -16,20 L 16,20 L 18,-18 L -16,-18 Z" fill="#C28157" stroke="#7C4426" strokeWidth={2} />
                <path
                  d="M -30,-48 C -30,-88 22,-90 32,-56 L 34,-44 L 44,-31 C 45,-28 42,-25 36,-25 L 36,-16 C 37,-12 34,-9 30,-8 C 28,4 16,12 -2,12 C -20,12 -30,-6 -30,-48 Z"
                  fill="#D99B72"
                  stroke="#7C4426"
                  strokeWidth={2.3}
                  strokeLinejoin="round"
                />
                {/* Short dark hair & sideburn */}
                <path d="M -31,-50 C -34,-28 -26,-8 -14,-2 L -10,-22 L -14,-46 Z" fill="#1E1B18" />
                <ellipse cx={-8} cy={-32} rx={6.5} ry={10.5} fill="#C6845B" stroke="#7C4426" strokeWidth={1.6} />
                <path d="M 14,-50 Q 22,-53 28,-50" fill="none" stroke="#29150A" strokeWidth={2.8} strokeLinecap="round" />
                <path d="M 16,-41 Q 23,-38 27,-41" fill="none" stroke="#431407" strokeWidth={2.6} strokeLinecap="round" />
                <path d="M 24,-14 Q 30,-13 33,-15" fill="none" stroke="#8C5130" strokeWidth={2} strokeLinecap="round" />
                {/* Hard hat facing right */}
                <path d="M -38,-56 C -38,-100 36,-100 38,-56 Z" fill="#EAB308" stroke="#854D0E" strokeWidth={2.4} />
                <path d="M -42,-56 L 52,-54 C 54,-48 48,-44 36,-46 L -38,-48 Z" fill="#CA8A04" stroke="#713F12" strokeWidth={2} />
              </g>
            </g>

            {/* Anatomically Sculpted Two-Segment Near-Side Arm (Deltoid -> Upper Arm -> Bent Elbow -> Tapered Forearm -> 5-Finger Hand) */}
            {(() => {
              const upperAng = (Math.atan2(elbowY - armStartY, elbowX - armStartX) * 180) / Math.PI;
              const upperLen = Math.hypot(elbowX - armStartX, elbowY - armStartY);
              const foreAng = (Math.atan2(wristY - elbowY, wristX - elbowX) * 180) / Math.PI;
              const foreLen = Math.hypot(wristX - elbowX, wristY - elbowY);
              return (
                <g>
                  {/* Upper arm sleeve (deltoid tapering gently to elbow) */}
                  <g transform={`translate(${armStartX.toFixed(1)} ${armStartY.toFixed(1)}) rotate(${upperAng.toFixed(1)})`}>
                    <path
                      d={`M -12,-20 C 24,-24 ${upperLen * 0.65},-20 ${upperLen},-15 C ${upperLen + 12},-8 ${upperLen + 12},12 ${upperLen},15 C ${upperLen * 0.65},20 24,22 -12,18 C -26,12 -26,-14 -12,-20 Z`}
                      fill="#334155"
                      stroke="#0F172A"
                      strokeWidth={2.4}
                    />
                  </g>
                  {/* Tapered forearm sleeve (wider at brachioradialis, narrowing cleanly to wrist!) */}
                  <g transform={`translate(${elbowX.toFixed(1)} ${elbowY.toFixed(1)}) rotate(${foreAng.toFixed(1)})`}>
                    <path
                      d={`M -6,-15 C 24,-18 ${foreLen * 0.58},-14 ${foreLen},-10 L ${foreLen},10 C ${foreLen * 0.58},14 24,18 -6,15 C -18,10 -18,-10 -6,-15 Z`}
                      fill="#1E293B"
                      stroke="#0F172A"
                      strokeWidth={2.4}
                    />
                  </g>
                  {/* Anatomically Natural 5-Fingered Hand Resting Gently Over Bent Knee */}
                  <g transform={`translate(${wristX.toFixed(1)} ${wristY.toFixed(1)}) rotate(${(foreAng + 18).toFixed(1)})`}>
                    <path
                      d="M -4,-10 C 8,-12 18,-11 26,-9 C 34,-7 37,-2 33,1 C 29,3 22,1 18,1 L 34,5 C 38,7 36,12 30,11 L 16,8 L 28,13 C 32,15 29,19 23,17 L 12,14 L 20,19 C 23,21 19,24 14,22 L 0,15 C -6,17 -10,20 -14,17 C -16,13 -10,6 -4,4 Z"
                      fill="#D99B72"
                      stroke="#7C4426"
                      strokeWidth={2}
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              );
            })()}

            {/* Luminous Emerald "W" Posture Trace */}
            {wGlowP > 0.05 && (
              <path
                d={`M ${shoulderX.toFixed(1)},${(shoulderY - 10).toFixed(1)} L ${hipX},${hipY} L ${kneeX.toFixed(1)},${kneeY.toFixed(1)} L ${footX.toFixed(1)},${footY.toFixed(1)}`}
                fill="none"
                stroke="#34D399"
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="18 12"
                opacity={wGlowP * 0.9}
              />
            )}

            {/* Gentle Biconcave Erythrocytes Returning Calmly from Feet -> Knee -> Hip -> Heart */}
            {slowFlowP > 0.05 &&
              Array.from({ length: 8 }).map((_, bi) => {
                const t = (f * 0.008 + bi / 8) % 1;
                let px = footX;
                let py = footY;
                if (t < 0.33) {
                  const u = t / 0.33;
                  px = footX + (kneeX - footX) * u;
                  py = footY + (kneeY - footY) * u;
                } else if (t < 0.66) {
                  const u = (t - 0.33) / 0.33;
                  px = kneeX + (hipX - kneeX) * u;
                  py = kneeY + (hipY - kneeY) * u;
                } else {
                  const u = (t - 0.66) / 0.34;
                  px = hipX + (shoulderX - hipX) * u;
                  py = hipY + (shoulderY - hipY) * u;
                }
                return <Erythrocyte25D key={bi} x={px} y={py} scale={0.55} rot={(f * 2 + bi * 45) % 360} tint="oxygenated" opacity={slowFlowP * 0.92} />;
              })}
          </g>

          {wGlowP > 0.1 && (
            <g transform="translate(762 356)" opacity={wGlowP}>
              <text x={0} y={0} textAnchor="middle" fill="#34D399" fontFamily={FONT.display} fontSize={120} fontWeight={900}>
                W
              </text>
              {mins30 > 0 && (
                <text x={0} y={56} textAnchor="middle" fill="#A7F3D0" fontFamily={FONT.mono} fontSize={32} fontWeight={800}>
                  {mins30} MENIT
                </text>
              )}
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* LAYER 3: Soft Bokeh Emerald Atmospheric Motes Rising Calmly */}
      <DepthPlane f={f} start={start} dur={560} depth={1.45} panY={-20} zoom={0.07}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="st5-mote" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Array.from({ length: 18 }).map((_, i) => {
            const x = 90 + rand(i, 41) * 900 + Math.sin(f * 0.04 + i) * 18;
            const y = 880 - ((f * (1.2 + rand(i, 23) * 1.1) + rand(i, 59) * 680) % 720);
            const r = 4 + rand(i, 17) * 9;
            return <circle key={i} cx={x} cy={y} r={r} fill="url(#st5-mote)" opacity={0.32} />;
          })}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
