// Kalimat: "Bukan cuma sarung tangan! Lengan baju panjang longgar, jam tangan, cincin, kalung, hingga rambut panjang terurai punya risiko mematikan yang persis sama saat berdiri dekat komponen mesin berputar."
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, FONT, IlustrasiTag, MachineShopBackdrop25D, MetalSparksField } from "./parts";

export const LaranganScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fLengan = cue("Lengan");
  const fJam = cue("jam");
  const fCincin = cue("cincin");
  const fRambut = cue("rambut");

  const pLengan = prog(f, fLengan - 6, 20, ease.out);
  const pJam = prog(f, fJam - 6, 20, ease.out);
  const pCincin = prog(f, fCincin - 6, 20, ease.out);
  const pRambut = prog(f, fRambut - 6, 20, ease.out);

  const bitSpin = (f * 24) % 360;
  const hairWave = Math.sin(f * 0.28) * 14;

  return (
    <CinemaStage bg="#0B0F16">
      {/* Layer 1: Far Machine Shop Depth Plane */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={20} zoom={0.055}>
        <MachineShopBackdrop25D alarmTint={0.25 + 0.35 * pRambut} />
      </DepthPlane>

      {/* Layer 2: Physical Rotating Machinery & 4 Forbidden Loose Hazards (Zero Boxes / Zero Cards!) */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={10} zoom={0.065}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="mb5-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="32%" stopColor="#F8FAFC" />
              <stop offset="68%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="mb5-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>

          {/* Central Vertical Spinning Drill-Press Chuck & Fluted Steel Bit */}
          <g transform="translate(540 120)">
            {/* Drill quill & chuck */}
            <rect x={-36} y={0} width={72} height={135} fill="url(#mb5-steel)" stroke="#0F172A" strokeWidth={3} />
            <path d="M -56,135 L 56,135 L 44,230 L -44,230 Z" fill="#334155" stroke="#0F172A" strokeWidth={3.5} />
            {/* Spinning spiral fluted drill bit running down center */}
            <rect x={-22} y={230} width={44} height={540} fill="url(#mb5-steel)" stroke="#0F172A" strokeWidth={3} />
            {Array.from({ length: 10 }).map((_, i) => {
              const fy = 240 + ((i * 54 + f * 18) % 520);
              return (
                <line
                  key={i}
                  x1={-22}
                  y1={fy}
                  x2={22}
                  y2={fy + 28}
                  stroke="#0F172A"
                  strokeWidth={7}
                  opacity={0.78}
                />
              );
            })}
            {/* Rotating motion rings */}
            <ellipse cx={0} cy={470} rx={58 + Math.sin(bitSpin * 0.05) * 6} ry={14} fill="none" stroke="#94A3B8" strokeWidth={2.5} opacity={0.45} />
            <ellipse cx={0} cy={650} rx={54} ry={12} fill="none" stroke="#94A3B8" strokeWidth={2} opacity={0.35} />
          </g>

          {/* 1. LENGAN BAJU LONGGAR (Top-Left, sweeping in toward spindle on "Lengan") */}
          <g opacity={pLengan} transform={`translate(${185 + pLengan * 105} 340)`}>
            <path d="M -140,-42 L 82,-22 C 118,-8 122,42 86,58 L -140,72 Z" fill="#2563EB" stroke="#0F172A" strokeWidth={3.5} />
            <path d="M 68,-16 C 98,6 106,36 74,56" fill="none" stroke="#93C5FD" strokeWidth={3} />
            {/* Red prohibition cross directly over loose cuff */}
            <circle cx={58} cy={18} r={46} fill="rgba(220,38,38,0.16)" stroke="#EF4444" strokeWidth={7} />
            <line x1={26} y1={-14} x2={90} y2={50} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
            <text x={-12} y={108} textAnchor="middle" fill="#F8FAFC" fontFamily={FONT.ui} fontSize={26} fontWeight={800}> {/* texture */}
              Lengan Longgar
            </text>
          </g>

          {/* 2. JAM TANGAN (Bottom-Left, metallic watch catching on "jam") */}
          <g opacity={pJam} transform={`translate(${200 + pJam * 95} 670)`}>
            <rect x={-72} y={-18} width={144} height={36} rx={8} fill="#64748B" stroke="#0F172A" strokeWidth={3} />
            <circle cx={0} cy={0} r={42} fill="#0F172A" stroke="#CBD5E1" strokeWidth={6} />
            <line x1={0} y1={0} x2={0} y2={-22} stroke="#F8FAFC" strokeWidth={3.5} strokeLinecap="round" />
            <line x1={0} y1={0} x2={18} y2={10} stroke="#F59E0B" strokeWidth={3} strokeLinecap="round" />
            <circle cx={0} cy={0} r={52} fill="rgba(220,38,38,0.16)" stroke="#EF4444" strokeWidth={7} />
            <line x1={-36} y1={-36} x2={36} y2={36} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
            <text x={0} y={88} textAnchor="middle" fill="#F8FAFC" fontFamily={FONT.ui} fontSize={26} fontWeight={800}> {/* texture */}
              Jam Tangan
            </text>
          </g>

          {/* 3. CINCIN & KALUNG (Top-Right, gold ring & chain snagging on "cincin") */}
          <g opacity={pCincin} transform={`translate(${885 - pCincin * 105} 340)`}>
            {/* Gold ring */}
            <ellipse cx={-28} cy={6} rx={36} ry={28} fill="none" stroke="url(#mb5-gold)" strokeWidth={13} />
            {/* Gold pendant chain */}
            <path d="M 38,-48 Q 52,20 34,54 Q 18,22 30,-48" fill="none" stroke="#FBBF24" strokeWidth={5} />
            <circle cx={34} cy={56} r={10} fill="#F59E0B" />
            <circle cx={4} cy={6} r={54} fill="rgba(220,38,38,0.16)" stroke="#EF4444" strokeWidth={7} />
            <line x1={-34} y1={-32} x2={42} y2={44} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
            <text x={6} y={96} textAnchor="middle" fill="#F8FAFC" fontFamily={FONT.ui} fontSize={26} fontWeight={800}> {/* texture */}
              Cincin &amp; Kalung
            </text>
          </g>

          {/* 4. RAMBUT PANJANG TERURAI (Bottom-Right, flowing strands pulled toward drill bit on "rambut") */}
          <g opacity={pRambut} transform={`translate(${870 - pRambut * 95} 670)`}>
            {[-26, -10, 6, 22].map((dy, i) => (
              <path
                key={i}
                d={`M 75,${dy - 26} C 20,${dy - 14 + hairWave} -25,${dy + 22 - hairWave} -95,${dy + 6}`}
                fill="none"
                stroke={i % 2 === 0 ? "#1E1B4B" : "#334155"}
                strokeWidth={8}
                strokeLinecap="round"
              />
            ))}
            <circle cx={0} cy={0} r={54} fill="rgba(220,38,38,0.16)" stroke="#EF4444" strokeWidth={7} />
            <line x1={-38} y1={-38} x2={38} y2={38} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
            <text x={0} y={88} textAnchor="middle" fill="#F8FAFC" fontFamily={FONT.ui} fontSize={26} fontWeight={800}> {/* texture */}
              Rambut Terurai
            </text>
          </g>
        </svg>
      </DepthPlane>

      {/* Layer 3: Subtle Foreground Metal Dust */}
      <DepthPlane f={f} start={start} dur={560} depth={1.55} panX={30} zoom={0.08} blur={2.6}>
        <MetalSparksField f={f} cx={540} cy={520} count={14} intensity={0.45} hot={false} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
