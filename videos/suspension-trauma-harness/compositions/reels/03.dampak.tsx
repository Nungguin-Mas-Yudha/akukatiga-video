// Kalimat: "Akibatnya fatal! Volume darah yang dipompa ke otak turun drastis hanya dalam hitungan menit. Pekerja mulai pusing, mual, detak jantung melonjak, lalu mendadak pingsan menggantung di atas ketinggian!"
import React from "react";
import { useScene, prog, ease, countTo } from "../../../../engine/full-visual/src/engine";
import {
  AnatomicalHeart25D,
  CinemaStage,
  DepthPlane,
  Erythrocyte25D,
  FONT,
  IlustrasiTag,
  SkylineBackdrop25D,
  WindMotes,
  clamp,
} from "./parts";

export const DampakScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fOtak = cue("otak");
  const fPusing = cue("pusing");
  const fJantung = cue("jantung");
  const fPingsan = cue("pingsan");

  const sceneIn = prog(f, start, 16, ease.out);
  const dropP = prog(f, fOtak - 8, 34, ease.inOut);
  const dizzyP = prog(f, fPusing - 6, 26, ease.out);
  const raceP = prog(f, fJantung - 6, 24, ease.out);
  const faintP = prog(f, fPingsan - 8, 28, ease.inOut);

  const dizzyTilt = Math.sin((f - start) * 0.14) * 3.4 * dizzyP * (1 - faintP * 0.65);
  const bpm = Math.round(countTo(f, fJantung - 8, 28, 78, 162));
  const heartBeat = 1 + Math.pow(Math.max(0, Math.sin((f - start) * (0.16 + raceP * 0.24))), 6) * 0.15;

  return (
    <CinemaStage bg="#09101D" tiltDeg={dizzyTilt}>
      <DepthPlane f={f} start={start} dur={540} depth={0.25} panX={14} panY={12} zoom={0.07} blur={3 + dizzyP * 4}>
        <SkylineBackdrop25D f={f} start={start} warmth={0} />
      </DepthPlane>

      {/* LAYER 2: Anatomically Sculpted Close-Up of Suspended Worker's Chest, Trapezius, Neck, Jawline & Real Anatomical Heart */}
      <DepthPlane f={f} start={start} dur={540} depth={0.94} panY={-12} zoom={0.08} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st3-vest" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#9A3412" />
              <stop offset="50%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#431407" />
            </linearGradient>
            <linearGradient id="st3-helm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#854D0E" />
            </linearGradient>
            <radialGradient id="st3-brainGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity={clamp(0.75 - dropP * 0.65, 0.08, 0.75)} />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Dorsal Safety Lanyard rising out top */}
          <rect x={524} y={0} width={32} height={320} fill="#FACC15" opacity={0.85} />

          {/* Sculpted Trapezius, Deltoid Shoulders, Distinct Upper Arms & Tapered Chest Torso (~2.2 head widths!) */}
          <g transform="translate(540 690)">
            {/* Distinct Left & Right Dark Work-Shirt Sleeves emerging cleanly from deltoids */}
            <path d="M -152,-154 C -196,-132 -224,-74 -232,12 L -240,280 L -156,280 L -144,-40 Z" fill="#1E293B" stroke="#0F172A" strokeWidth={3.5} />
            <path d="M 152,-154 C 196,-132 224,-74 232,12 L 240,280 L 156,280 L 144,-40 Z" fill="#1E293B" stroke="#0F172A" strokeWidth={3.5} />
            {/* Tapered Hi-Vis Vest Torso (Broad Clavicle -> Chest -> Narrowed Ribcage/Waist, NOT a bell!) */}
            <path
              d="M -146,280
                 L -156,42
                 C -162,-32 -172,-106 -156,-150
                 C -140,-182 -96,-192 -56,-208
                 L 56,-208
                 C 96,-192 140,-182 156,-150
                 C 172,-106 162,-32 156,42
                 L 146,280 Z"
              fill="url(#st3-vest)"
              stroke="#431407"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <rect x={-158} y={-20} width={316} height={32} fill="#E2E8F0" opacity={0.56} />
            {/* Dark Nylon Harness Straps */}
            <rect x={-114} y={-198} width={38} height={478} fill="#0F172A" />
            <rect x={76} y={-198} width={38} height={478} fill="#0F172A" />
            <rect x={-105} y={-198} width={20} height={478} fill="#38BDF8" opacity={0.85} />
            <rect x={85} y={-198} width={20} height={478} fill="#38BDF8" opacity={0.85} />
            <rect x={-136} y={-80} width={272} height={34} rx={10} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />

            {/* Bilateral Common Carotid Arteries feeding Brain */}
            {[-24, 24].map((cx, ci) => (
              <g key={ci}>
                <path d={`M ${cx * 0.6},-78 C ${cx},-145 ${cx},-215 ${cx * 0.9},-288`} fill="none" stroke="#EF4444" strokeWidth={11} strokeLinecap="round" opacity={0.28} />
                <path
                  d={`M ${cx * 0.6},-78 C ${cx},-145 ${cx},${-215 + dropP * 120} ${cx * 0.9},${-288 + dropP * 190}`}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth={11}
                  strokeLinecap="round"
                  opacity={0.9}
                />
              </g>
            ))}

            {/* Sparse rising erythrocytes slowing down as brain starves */}
            {Array.from({ length: 6 }).map((_, i) => {
              const py = -84 - ((f * (2.6 - dropP * 1.8) + i * 36) % (196 - dropP * 130));
              return <Erythrocyte25D key={i} x={i % 2 === 0 ? -22 : 22} y={py} scale={0.44} rot={i * 55 + f * 2} opacity={0.82 - dropP * 0.4} />;
            })}

            {/* Authentic Sculpted Anatomical Heart (Tilted Apex Left) */}
            <AnatomicalHeart25D x={12} y={-14} scale={1.15} beat={heartBeat} distressed={raceP > 0.3} />

            {raceP > 0.1 && (
              <g transform="translate(275 -16)" opacity={raceP}>
                <line x1={-175} y1={0} x2={-78} y2={0} stroke="#F87171" strokeWidth={2.5} strokeDasharray="6 6" />
                <text x={-64} y={10} fill="#FEF08A" fontFamily={FONT.mono} fontSize={44} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
                  {bpm}
                </text>
                <text x={32} y={10} fill="#FCA5A5" fontFamily={FONT.mono} fontSize={22} fontWeight={800}> {/* texture */}
                  BPM
                </text>
              </g>
            )}
          </g>

          {/* Anatomically Contoured Head (Sternocleidomastoid Neck, Jawline, Ears, Nose Bridge, Hard Hat) */}
          <g transform={`translate(${540 + faintP * 28} ${394 + faintP * 54}) rotate(${(dizzyTilt * 1.4 + faintP * 34).toFixed(2)})`}>
            {/* Sculpted Muscular Neck */}
            <path d="M -38,48 L 38,48 L 46,126 L -46,126 Z" fill="#B8774E" />
            <path d="M -34,62 L -14,122 M 34,62 L 14,122" stroke="#8C5130" strokeWidth={3} opacity={0.45} />
            {/* Left & Right Ears */}
            <ellipse cx={-78} cy={6} rx={15} ry={26} fill="#C6845B" stroke="#7C4426" strokeWidth={2.5} />
            <ellipse cx={78} cy={6} rx={15} ry={26} fill="#C6845B" stroke="#7C4426" strokeWidth={2.5} />
            {/* Realistic Human Cranium tapering cleanly to cheekbones, jaw & chin */}
            <path
              d="M -76,-28 C -76,-96 76,-96 76,-28 L 72,24 C 66,64 34,94 0,98 C -34,94 -66,64 -72,24 Z"
              fill="#D99B72"
              stroke="#7C4426"
              strokeWidth={3}
            />
            {/* Translucent Brain Perfusion Glow dimming out dramatically */}
            <ellipse cx={0} cy={-32} rx={62} ry={46} fill="url(#st3-brainGlow)" />
            {/* Subtle brow, nose bridge & lip contour */}
            <path d="M -46,-10 Q -28,-16 -12,-10 M 12,-10 Q 28,-16 46,-10" fill="none" stroke="#431407" strokeWidth={4} strokeLinecap="round" />
            <path d="M 0,-4 L 4,28 Q 0,34 -6,30" fill="none" stroke="#9A5B3E" strokeWidth={3} strokeLinecap="round" />
            <path d="M -18,54 Q 0,58 18,54" fill="none" stroke="#7C4426" strokeWidth={3.5} strokeLinecap="round" />

            {faintP > 0.45 ? (
              <g stroke="#431407" strokeWidth={4.5} strokeLinecap="round" fill="none">
                <path d="M -44,6 Q -28,16 -12,6" />
                <path d="M 12,6 Q 28,16 44,6" />
              </g>
            ) : (
              <g fill="#1E293B">
                <ellipse cx={-28} cy={6} rx={7} ry={5} />
                <ellipse cx={28} cy={6} rx={7} ry={5} />
              </g>
            )}

            {/* Helmet Chinstrap */}
            <path d="M -68,12 L -28,88 L 28,88 L 68,12" fill="none" stroke="#1E293B" strokeWidth={5} opacity={0.7} />

            {/* Sculpted Hard Hat with Crown Ridge & Brim */}
            <path d="M -96,-28 C -96,-126 96,-126 96,-28 Z" fill="url(#st3-helm)" stroke="#854D0E" strokeWidth={3.5} />
            <path d="M -18,-118 L 18,-118 L 24,-28 L -24,-28 Z" fill="#FEF08A" opacity={0.35} />
            <path d="M -112,-28 L 114,-28 C 118,-10 102,-2 84,-2 L -88,-2 C -108,-2 -116,-12 -112,-28 Z" fill="#CA8A04" stroke="#713F12" strokeWidth={2.5} />
            <path d="M -52,-88 Q 0,-104 48,-82" fill="none" stroke="#FEF9C3" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
          </g>
        </svg>
      </DepthPlane>

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 42%, rgba(0,0,0,0) ${Math.round(52 - faintP * 28)}%, rgba(0,0,0,${(0.35 + faintP * 0.56).toFixed(2)}) 100%)`,
        }}
      />

      <WindMotes f={f} count={20} opacity={0.36} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
