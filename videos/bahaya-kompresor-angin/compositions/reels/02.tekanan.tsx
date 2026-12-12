// Kalimat: "Kompresor bengkel umumnya bekerja di tekanan enam sampai delapan bar, atau lebih dari seratus PSI. Menurut standar OSHA, tekanan sekecil dua belas PSI saja sudah cukup untuk mencabut bola mata dari rongganya!"
import React from "react";
import { useScene, prog, ease, countTo } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  ShopDustMotes,
  WorkshopBackdrop25D,
  clamp,
} from "./parts";

export const TekananScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fSeratus = cue("seratus");
  const fOsha = cue("OSHA");
  const fMata = cue("mata");

  const sceneIn = prog(f, start, 16, ease.out);
  const needleP = prog(f, fSeratus - 14, 30, ease.out);
  const oshaP = prog(f, fOsha - 8, 22, ease.out);
  const eyeP = prog(f, fMata - 8, 22, ease.out);

  const psi = Math.round(countTo(f, fSeratus - 14, 30, 0, 115));
  // Analog dial: -130 deg = 0 PSI, +130 deg = 140 PSI
  const needleDeg = -130 + (psi / 140) * 260 + Math.sin(f * 1.4) * (psi > 95 ? 1.8 : 0.3);
  const deg12 = -130 + (12 / 140) * 260;

  return (
    <CinemaStage bg="#151210">
      {/* LAYER 1 (Far 2.5D): Blurred Warm Workshop Background */}
      <DepthPlane f={f} start={start} dur={560} depth={0.25} panX={14} zoom={0.05} blur={3}>
        <WorkshopBackdrop25D />
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Giant Physical Brass-and-Steel Compressor Manometer Bolted onto Red Steel Manifold Pipe! */}
      <DepthPlane f={f} start={start} dur={560} depth={0.95} panX={-10} zoom={0.07} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka2-brass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="40%" stopColor="#CA8A04" />
              <stop offset="85%" stopColor="#854D0E" />
              <stop offset="100%" stopColor="#422006" />
            </linearGradient>
            <linearGradient id="ka2-pipe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="45%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
            <radialGradient id="ka2-face" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="76%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
            <linearGradient id="ka2-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.16" />
            </linearGradient>
          </defs>

          {/* Heavy Red Steel Compressor Tank Top & Horizontal Air Pipe Manifold */}
          <rect x={-40} y={818} width={1160} height={280} fill="url(#ka2-pipe)" stroke="#450A0A" strokeWidth={4} />
          <line x1={-40} y1={844} x2={1120} y2={844} stroke="#FCA5A5" strokeWidth={6} opacity={0.22} />

          {/* Hexagonal Brass Stem & Nut bolting the manometer to the tank */}
          <rect x={508} y={726} width={64} height={96} fill="url(#ka2-brass)" stroke="#422006" strokeWidth={3} />
          <rect x={486} y={766} width={108} height={36} rx={6} fill="url(#ka2-brass)" stroke="#422006" strokeWidth={3} />

          {/* REAL PHYSICAL ANALOG BRASS MANOMETER (Centered at 540, 496 — ZERO SaaS Card!) */}
          <g transform="translate(540 496)">
            {/* Cast shadow behind heavy brass casing */}
            <circle cx={10} cy={18} r={266} fill="#000000" opacity={0.55} />
            {/* Outer Brass Bezel Ring */}
            <circle cx={0} cy={0} r={264} fill="url(#ka2-brass)" stroke="#422006" strokeWidth={5} />
            <circle cx={0} cy={0} r={236} fill="#1E293B" />
            {/* Off-white enameled industrial gauge dial face */}
            <circle cx={0} cy={0} r={222} fill="url(#ka2-face)" stroke="#334155" strokeWidth={4} />

            {/* Red Overpressure Arc (above 30 PSI -> 140 PSI) */}
            <path d="M -182,-76 A 196,196 0 1,1 148,128" fill="none" stroke="#DC2626" strokeWidth={18} strokeLinecap="round" opacity={0.82} />
            {/* Tiny Green Safe Arc (<30 PSI) */}
            <path d="M -148,128 A 196,196 0 0,1 -188,-52" fill="none" stroke="#059669" strokeWidth={18} strokeLinecap="round" />

            {/* Precision Industrial Gauge Ticks & Numerals */}
            {[0, 20, 40, 60, 80, 100, 120, 140].map((val) => {
              const deg = -130 + (val / 140) * 260;
              const rad = ((deg - 90) * Math.PI) / 180;
              const tx = Math.cos(rad) * 154;
              const ty = Math.sin(rad) * 154 + 8;
              return (
                <g key={val}>
                  <line x1={0} y1={-204} x2={0} y2={-182} stroke="#0F172A" strokeWidth={5} transform={`rotate(${deg})`} />
                  <text x={tx} y={ty} textAnchor="middle" fill={val >= 100 ? "#B91C1C" : "#1E293B"} fontFamily={FONT.mono} fontSize={22} fontWeight={900}> {/* texture */}
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Printed Gauge Face Markings (Diegetic!) */}
            <text x={0} y={-64} textAnchor="middle" fill="#475569" fontFamily={FONT.mono} fontSize={22} fontWeight={800} letterSpacing="0.14em"> {/* texture */}
              PSI · BAR
            </text>

            {/* Glowing Tiny 12 PSI Eye-Injury Hairline Marker lighting up ONLY on 'OSHA' -> 'mata'! */}
            {oshaP > 0.05 && (
              <g transform={`rotate(${deg12.toFixed(1)})`} opacity={oshaP}>
                <line x1={0} y1={-216} x2={0} y2={-160} stroke="#EF4444" strokeWidth={7} strokeLinecap="round" />
                <circle cx={0} cy={-216} r={10} fill="#EF4444" stroke="#FEF08A" strokeWidth={3} />
              </g>
            )}

            {/* Heavy Black/Crimson Steel Needle Sweeping Hard to 115 PSI! */}
            <g transform={`rotate(${needleDeg.toFixed(1)})`}>
              <polygon points="-8,42 8,42 3,-188 -3,-188" fill="#B91C1C" />
              <circle cx={0} cy={0} r={24} fill="#1E293B" stroke="#CBD5E1" strokeWidth={4} />
              <circle cx={0} cy={0} r={9} fill="#FACC15" />
            </g>

            {/* Diegetic Digital Sub-Window on lower face */}
            <text x={0} y={136} textAnchor="middle" fill="#991B1B" fontFamily={FONT.mono} fontSize={44} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
              {psi} PSI
            </text>

            {/* Curved Convex Glass Reflection Overlay */}
            <circle cx={0} cy={0} r={222} fill="url(#ka2-glass)" />
            <path d="M -146,-132 A 196,196 0 0,1 110,-164" fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.35} />
          </g>

          {/* Minimal Diegetic 12 PSI Eye-Threshold Callout emerging beside the tiny 12 PSI tick ONLY on 'mata'! */}
          {eyeP > 0.05 && (
            <g transform="translate(206 604)" opacity={eyeP}>
              <line x1={124} y1={-16} x2={56} y2={0} stroke="#F87171" strokeWidth={3} strokeDasharray="6 6" />
              {/* Stylized anatomical eye icon */}
              <path d="M -46,0 Q 0,-34 46,0 Q 0,34 -46,0 Z" fill="rgba(127,29,29,0.5)" stroke="#FCA5A5" strokeWidth={3.5} />
              <circle cx={0} cy={0} r={16} fill="#EF4444" />
              <circle cx={0} cy={0} r={7} fill="#0F172A" />
              <text x={0} y={54} textAnchor="middle" fill="#FEF08A" fontFamily={FONT.mono} fontSize={28} fontWeight={900}> {/* texture */}
                12 PSI
              </text>
              <text x={0} y={82} textAnchor="middle" fill="#FCA5A5" fontFamily={FONT.ui} fontSize={20} fontWeight={700}> {/* texture */}
                Ambang cedera mata
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* LAYER 3 (Close Foreground 2.5D): Out-of-focus brass pipe elbow framing left edge */}
      <DepthPlane f={f} start={start} dur={560} depth={1.55} panX={-28} zoom={0.08} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={990} y={140} width={110} height={820} fill="#0A0908" opacity={0.78} />
        </svg>
      </DepthPlane>

      <ShopDustMotes f={f} count={20} opacity={clamp(0.32 + needleP * 0.2, 0, 0.55)} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
