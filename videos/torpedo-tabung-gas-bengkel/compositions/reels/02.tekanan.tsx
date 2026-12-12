// Kalimat: "Di dalam satu tabung oksigen penuh, tersimpan tekanan hingga dua ribu PSI atau sekitar seratus lima puluh bar. Itu lebih dari enam puluh kali tekanan ban mobil biasa yang terkurung di dinding baja enam puluh kilogram!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  WeldingBayBackdrop25D,
  clamp,
  rand,
} from "./parts";

export const TekananScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fPsi = cue("PSI");
  const fBar = cue("bar");
  const fBan = cue("ban");
  const fBaja = cue("baja");

  const gaugeRise = prog(f, start + 6, Math.max(24, fPsi - start + 8), ease.out);
  const showBar = prog(f, fBar - 4, 16, ease.out);
  const tireIn = prog(f, fBan - 6, 22, ease.out);
  const steelGlow = prog(f, fBaja - 6, 20, ease.out);

  const psiVal = Math.round(gaugeRise * 2000);
  const needleDeg = -132 + gaugeRise * 252 + Math.sin(f * 1.6) * 2.2 * gaugeRise;

  return (
    <CinemaStage bg="#0D1117">
      {/* Layer 1: Far Welding Bay Environment */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={18} zoom={0.055}>
        <WeldingBayBackdrop25D />
      </DepthPlane>

      {/* Layer 2: Seamless 2.5D X-Ray Cutaway of 2.000 PSI Steel Cylinder + Physical Brass Gauge + Car Tire Comparison */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={8} zoom={0.065}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="tg2-wall" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0C4A6E" />
              <stop offset="35%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#075985" />
            </linearGradient>
            <radialGradient id="tg2-core" cx="50%" cy="55%" r="58%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
              <stop offset="70%" stopColor="#0369A1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#082F49" stopOpacity="0.92" />
            </radialGradient>
            <linearGradient id="tg2-brass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>

          {/* Heavy Thick-Walled Steel Cylinder X-Ray Cutaway (Left-Center) */}
          <g transform="translate(360 808)">
            {/* Outer forged steel shell */}
            <path
              d="M -132,0 L -132,-440 C -132,-518 -72,-568 -42,-586 L 42,-586 C 72,-568 132,-518 132,-440 L 132,0 Z"
              fill="url(#tg2-wall)"
              stroke={steelGlow > 0.1 ? "#94A3B8" : "#0F172A"}
              strokeWidth={6 + steelGlow * 4}
            />
            {/* Thick steel wall cross-section rim */}
            <path
              d="M -104,-24 L -104,-432 C -104,-492 -56,-534 -28,-552 L 28,-552 C 56,-534 104,-492 104,-432 L 104,-24 Z"
              fill="url(#tg2-core)"
              stroke="#7DD3FC"
              strokeWidth={3}
            />

            {/* Subtle swirling compressed cryogenic O2 vapor turbulence inside cavity */}
            {[0, 1, 2, 3].map((wi) => {
              const wy = -95 - wi * 110 + Math.sin(f * 0.14 + wi * 1.7) * 18;
              const wx = Math.cos(f * 0.11 + wi * 2.1) * 24;
              return (
                <ellipse
                  key={wi}
                  cx={wx}
                  cy={wy}
                  rx={68 + (wi % 2) * 14}
                  ry={24}
                  fill="#38BDF8"
                  opacity={0.09 + 0.08 * gaugeRise}
                  transform={`rotate(${(Math.sin(f * 0.08 + wi) * 18).toFixed(1)} ${wx.toFixed(1)} ${wy.toFixed(1)})`}
                />
              );
            })}

            {/* High-Velocity Kinetic Pressurized O2 Gas Streaks Slamming Outward + Wall-Impact Glints */}
            {Array.from({ length: 38 }).map((_, i) => {
              const speed = 1.7 + rand(i, 11) * 2.6;
              const phase = f * 0.21 * speed + rand(i, 23) * 12;
              const prevPhase = phase - 0.34;
              const px = Math.sin(phase) * 92;
              const px0 = Math.sin(prevPhase) * 92;
              const baseY = -48 - ((rand(i, 37) * 440 + f * 5.6 * speed) % 458);
              const py0 = Math.min(-34, baseY + 12 + rand(i, 67) * 14);
              const nearWall = Math.abs(px) > 84;
              const hot = i % 3 === 0;
              return (
                <g key={i}>
                  {/* Kinetic velocity streak tail */}
                  <line
                    x1={px0}
                    y1={py0}
                    x2={px}
                    y2={baseY}
                    stroke={hot ? "#E0F2FE" : "#38BDF8"}
                    strokeWidth={hot ? 3.2 : 2.4}
                    strokeLinecap="round"
                    opacity={0.45 + 0.4 * gaugeRise}
                  />
                  {/* Luminous pressurized gas packet head */}
                  <circle cx={px} cy={baseY} r={hot ? 4.2 : 3.2} fill="#FFFFFF" opacity={0.9} />
                  {/* Crisp collision glint when bouncing off inner steel wall */}
                  {nearWall && (
                    <g opacity={0.85 * gaugeRise}>
                      <circle cx={px > 0 ? 100 : -100} cy={baseY} r={11} fill="#7DD3FC" opacity={0.42} />
                      <circle cx={px > 0 ? 100 : -100} cy={baseY} r={4.5} fill="#FFFFFF" />
                    </g>
                  )}
                </g>
              );
            })}

            {/* Outward internal pressure stress arrows pushing on steel walls */}
            {[-120, -230, -340, -440].map((ay, idx) => {
              const push = Math.sin(f * 0.4 + idx) * 6;
              return (
                <g key={idx} stroke="#BAE6FD" strokeWidth={3.5} strokeLinecap="round" opacity={0.5 + 0.35 * gaugeRise}>
                  <line x1={-36} y1={ay} x2={-94 - push} y2={ay} />
                  <polyline points={`${-82 - push},${ay - 8} ${-96 - push},${ay} ${-82 - push},${ay + 8}`} fill="none" />
                  <line x1={36} y1={ay} x2={94 + push} y2={ay} />
                  <polyline points={`${82 + push},${ay - 8} ${96 + push},${ay} ${82 + push},${ay + 8}`} fill="none" />
                </g>
              );
            })}

            {/* Brass Regulator Neck & Bolted Physical Analog Manometer Gauge */}
            <rect x={-26} y={-626} width={52} height={42} fill="url(#tg2-brass)" stroke="#451A03" strokeWidth={3} />
            <rect x={24} y={-614} width={118} height={18} fill="url(#tg2-brass)" stroke="#451A03" strokeWidth={2.5} />
          </g>

          {/* Physical Industrial Brass Pressure Gauge Mounted to Right of Valve */}
          <g transform="translate(740 318)">
            <circle cx={0} cy={0} r={146} fill="url(#tg2-brass)" stroke="#451A03" strokeWidth={6} />
            <circle cx={0} cy={0} r={126} fill="#F8FAFC" stroke="#1E293B" strokeWidth={4} />
            {/* Red over-pressure arc zone */}
            <path d="M 55,-95 A 110 110 0 0 1 92,60" fill="none" stroke="#EF4444" strokeWidth={14} strokeLinecap="round" />
            {/* Tick marks around dial */}
            {Array.from({ length: 13 }).map((_, i) => {
              const a = ((-132 + i * 22) * Math.PI) / 180 - Math.PI / 2;
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * 96}
                  y1={Math.sin(a) * 96}
                  x2={Math.cos(a) * 116}
                  y2={Math.sin(a) * 116}
                  stroke={i >= 10 ? "#DC2626" : "#0F172A"}
                  strokeWidth={i % 2 === 0 ? 5 : 2.5}
                />
              );
            })}
            {/* Live Diegetic PSI / BAR Dial Face */}
            <text x={0} y={48} textAnchor="middle" fill="#0F172A" fontFamily={FONT.mono} fontSize={36} fontWeight={900}>
              {psiVal.toLocaleString("id-ID")}
            </text>
            <text x={0} y={73} textAnchor="middle" fill="#DC2626" fontFamily={FONT.mono} fontSize={18} fontWeight={800}> {/* texture */}
              {showBar > 0.15 ? "PSI / 150 BAR" : "PSI"}
            </text>
            {/* Trembling physical steel needle */}
            <g transform={`rotate(${needleDeg.toFixed(1)})`}>
              <polygon points="-6,22 0,-104 6,22" fill="#DC2626" />
              <circle cx={0} cy={0} r={14} fill="#1E293B" />
            </g>
          </g>

          {/* Physical Rubber Car Tire resting on concrete floor for 60× pressure scale — revealed ONLY on "ban" */}
          <g transform={`translate(760 ${730 + (1 - tireIn) * 60})`} opacity={tireIn}>
            <ellipse cx={0} cy={78} rx={94} ry={16} fill="#05070A" opacity={0.65} />
            <circle cx={0} cy={0} r={82} fill="#1E293B" stroke="#0F172A" strokeWidth={6} />
            <circle cx={0} cy={0} r={46} fill="#64748B" stroke="#334155" strokeWidth={5} />
            <circle cx={0} cy={0} r={16} fill="#0F172A" />
            <text x={0} y={-106} textAnchor="middle" fill="#FDE68A" fontFamily={FONT.mono} fontSize={62} fontWeight={900} style={{ filter: "drop-shadow(0 6px 16px rgba(0,0,0,0.85))" }}>
              60×
            </text>
            <text x={0} y={-68} textAnchor="middle" fill="#CBD5E1" fontFamily={FONT.ui} fontSize={24} fontWeight={700}> {/* texture */}
              TEKANAN BAN MOBIL
            </text>
          </g>

          {/* 60 KG weight stamp revealed ONLY on "baja" */}
          {steelGlow > 0.04 && (
            <text
              x={360}
              y={868}
              textAnchor="middle"
              fill="#E2E8F0"
              fontFamily={FONT.mono}
              fontSize={38}
              fontWeight={900}
              opacity={clamp(steelGlow, 0, 1)}
            >
              BAJA 60 KG
            </text>
          )}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
