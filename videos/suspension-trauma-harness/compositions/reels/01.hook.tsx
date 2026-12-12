// Kalimat: "Banyak pekerja ketinggian merasa aman seratus persen begitu tubuhnya tergantung di full body harness. Padahal di dunia K3, menggantung diam lebih dari lima belas menit saja bisa tetap membunuh, bahkan tanpa luka sedikit pun!"
import React from "react";
import { useScene, prog, ease, countTo } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  SkylineBackdrop25D,
  SuspendedWorker25D,
  WindMotes,
  clamp,
} from "./parts";

export const HookScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fMenit = cue("menit");
  const fMembunuh = cue("membunuh");

  const stageIn = prog(f, start, 16, ease.out);
  // Zero spoiler: stays completely calm & safe until narrator reaches "lima belas menit" -> "membunuh"!
  const timerReveal = prog(f, fMenit - 18, 26, ease.out);
  const dangerP = prog(f, fMembunuh - 8, 28, ease.inOut);

  const mins = Math.floor(countTo(f, fMenit - 18, 42, 0, 15));
  const secs = mins < 15 ? Math.floor(((f - start) * 7) % 60) : 0;
  const sway = Math.sin((f - start) * 0.038) * 3.8;

  return (
    <CinemaStage bg="#0B1324">
      {/* LAYER 1 (Far 2.5D): Full-bleed twilight city skyline far below the skyscraper deck */}
      <DepthPlane f={f} start={start} dur={560} depth={0.22} panX={-18} panY={14} zoom={0.05}>
        <SkylineBackdrop25D f={f} start={start} warmth={0} />
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Riveted Steel Girder + Suspended Worker swaying in wind */}
      <DepthPlane f={f} start={start} dur={560} depth={0.92} panX={10} panY={-16} zoom={0.075} opacity={stageIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st1-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="35%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="st1-tension" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity={0.38 * dangerP} />
              <stop offset="100%" stopColor="#0B1324" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle crimson atmospheric tension rising ONLY on 'membunuh' */}
          <rect width={1080} height={1080} fill="url(#st1-tension)" />

          {/* Overhead Steel Construction I-Beam spanning the frame */}
          <g transform="translate(0 184)">
            <rect x={-40} y={0} width={1160} height={22} fill="#64748B" />
            <rect x={-40} y={22} width={1160} height={44} fill="url(#st1-beam)" />
            <rect x={-40} y={66} width={1160} height={18} fill="#1E293B" />
            {/* Rivet bolts along steel web */}
            {Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={48 + i * 78} cy={44} r={5} fill="#94A3B8" opacity={0.55} />
            ))}
          </g>

          {/* Heavy Anchor Tie-Off Strap wrapped around the I-beam */}
          <rect x={516} y={178} width={48} height={114} rx={8} fill="#F59E0B" stroke="#78350F" strokeWidth={3} />
          <circle cx={540} cy={292} r={14} fill="#CBD5E1" stroke="#334155" strokeWidth={4} />

          {/* Braided Safety Lanyard dropping down to worker's dorsal D-ring */}
          <line
            x1={540}
            y1={302}
            x2={540 + Math.sin((sway * Math.PI) / 180) * 14}
            y2={428}
            stroke="#FACC15"
            strokeWidth={11}
            strokeLinecap="round"
          />

          {/* Articulated High-Altitude Worker swaying gently in wind */}
          <SuspendedWorker25D
            x={540}
            y={572}
            scale={1.18}
            swayDeg={sway}
            headSlump={dangerP * 0.35}
            legPool={dangerP * 0.85}
          />

          {/* Purely diegetic minimalist stopwatch readout — appears ONLY when "lima belas menit" is spoken! */}
          {timerReveal > 0.04 && (
            <g transform={`translate(812 390) scale(${(0.92 + timerReveal * 0.08).toFixed(3)})`} opacity={timerReveal}>
              <line x1={-120} y1={24} x2={-64} y2={0} stroke={dangerP > 0.3 ? "#F87171" : "#94A3B8"} strokeWidth={2} strokeDasharray="5 5" opacity={0.65} />
              <text x={0} y={-14} textAnchor="middle" fill={dangerP > 0.3 ? "#FCA5A5" : "#94A3B8"} fontFamily={FONT.mono} fontSize={20} fontWeight={700} letterSpacing="0.14em"> {/* texture */}
                TERGANTUNG DIAM
              </text>
              <text x={0} y={42} textAnchor="middle" fill={dangerP > 0.3 ? "#FEF08A" : "#F8FAFC"} fontFamily={FONT.mono} fontSize={62} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* LAYER 3 (Close Foreground 2.5D Lens Plane): Out-of-focus steel scaffolding edge & passing wind motes */}
      <DepthPlane f={f} start={start} dur={560} depth={1.65} panX={36} panY={-22} zoom={0.09} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {/* Foreground dark steel vertical column framing left edge */}
          <rect x={-36} y={60} width={118} height={960} fill="#070B12" opacity={0.86} />
          <line x1={82} y1={60} x2={82} y2={1020} stroke="#334155" strokeWidth={4} opacity={0.35} />
          {/* Diagonal crane guy-wire crossing near lens on right */}
          <line x1={1120} y1={120} x2={880} y2={1080} stroke="#0F172A" strokeWidth={18} opacity={0.75} />
        </svg>
      </DepthPlane>

      <WindMotes f={f} count={24} opacity={clamp(0.42 + dangerP * 0.2, 0, 0.7)} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
