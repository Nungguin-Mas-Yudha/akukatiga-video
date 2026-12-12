// Kalimat: "Aturan K3 sangat tegas: haram mengarahkan kompresor ke tubuh sendiri maupun teman! Untuk bersihkan debu meja kerja, turunkan tekanan di bawah tiga puluh PSI, pakai safety nozzle pelepas tekanan, atau gunakan vakum industri."
import React from "react";
import { useScene, prog, ease, countTo } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  SculptedBlowGun25D,
  ShopDustMotes,
  WorkshopBackdrop25D,
  clamp,
  rand,
} from "./parts";

export const KendaliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fPsi = cue("PSI");
  const fNozzle = cue("nozzle");
  const fVakum = cue("vakum");

  const sceneIn = prog(f, start, 16, ease.out);
  // Step 1: Regulator dial physically dials down from 115 PSI -> 28 PSI on 'PSI'
  const dialDownP = prog(f, fPsi - 14, 28, ease.inOut);
  // Step 2: Green Safety Venturi Nozzle clicks onto the blow gun barrel on 'nozzle'
  const nozzleP = prog(f, fNozzle - 10, 22, ease.out);
  // Step 3: Industrial Vacuum Wand glides in from right, cleanly sucking dust off the steel workbench on 'vakum'!
  const vacP = prog(f, fVakum - 12, 32, ease.inOut);

  const psi = Math.round(countTo(f, fPsi - 14, 28, 115, 28));
  const needleDeg = -130 + (psi / 140) * 260;

  return (
    <CinemaStage bg="#091518">
      {/* LAYER 1 (Far 2.5D): Clean Cool-Lit Safe Industrial Workshop */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={14} zoom={0.05}>
        <WorkshopBackdrop25D cool={true} />
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Real Steel Workbench + Air-Line Regulator Turning Down (<30 PSI) + Safety Venturi Blow Gun + Industrial Vacuum Suction! */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-10} zoom={0.055} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka6-bench" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="20%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="ka6-wand" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Heavy Steel Workshop Workbench Top spanning bottom half */}
          <rect x={-40} y={716} width={1160} height={364} fill="url(#ka6-bench)" />
          <line x1={-40} y1={718} x2={1120} y2={718} stroke="#34D399" strokeWidth={4} opacity={0.65} />

          {/* Metal shavings & sawdust on workbench -> cleanly sucked UP into vacuum nozzle on 'vakum'! */}
          {Array.from({ length: 20 }).map((_, i) => {
            const x0 = 490 + rand(i, 13) * 440;
            const y0 = 708 - rand(i, 29) * 10;
            const sucked = clamp(vacP * 1.4 - (x0 - 490) / 560, 0, 1);
            const px = x0 + (736 - x0) * sucked;
            const py = y0 - sucked * 110;
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={4 + rand(i, 7) * 4}
                fill="#CBD5E1"
                opacity={clamp(0.85 - sucked * 0.9, 0, 0.85)}
              />
            );
          })}

          {/* LEFT WALL-MOUNTED PHYSICAL REGULATOR GAUGE dialing down smoothly into the green <30 PSI zone! */}
          <g transform="translate(228 386)">
            <rect x={-16} y={74} width={32} height={260} fill="#475569" />
            <circle cx={0} cy={0} r={116} fill="#334155" stroke="#94A3B8" strokeWidth={6} />
            <circle cx={0} cy={0} r={96} fill="#F8FAFC" />
            {/* Green Safe <30 PSI Arc */}
            <path d="M -66,56 A 84,84 0 0,1 -80,-24" fill="none" stroke="#10B981" strokeWidth={12} strokeLinecap="round" />
            <path d="M -78,-36 A 84,84 0 1,1 66,56" fill="none" stroke="#DC2626" strokeWidth={10} opacity={0.35} />
            {/* Needle dropping into Green Safe Zone */}
            <g transform={`rotate(${needleDeg.toFixed(1)})`}>
              <polygon points="-4,18 4,18 2,-78 -2,-78" fill={psi <= 30 ? "#059669" : "#DC2626"} />
              <circle cx={0} cy={0} r={10} fill="#0F172A" />
            </g>
            {/* Diegetic digital readout below gauge */}
            <text x={0} y={154} textAnchor="middle" fill={psi <= 30 ? "#34D399" : "#FEF08A"} fontFamily={FONT.mono} fontSize={36} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
              {psi} PSI
            </text>
          </g>

          {/* CENTER: Sculpted Air Blow Gun Equipped with Green Safety Venturi Side-Relief Nozzle (recedes softly when vacuum glides in) */}
          <g transform={`translate(${540 - vacP * 90} ${480 - vacP * 60}) scale(${(0.95 - vacP * 0.12).toFixed(3)})`} opacity={clamp(1 - vacP * 0.45, 0.45, 1)}>
            <SculptedBlowGun25D
              x={0}
              y={0}
              scale={0.86}
              angle={12}
              firing={clamp(nozzleP * 0.85, 0, 0.9)}
              safetyNozzle={nozzleP > 0.2}
              f={f}
            />
          </g>

          {/* RIGHT: Sleek Industrial Vacuum Wand descending smoothly to vacuum dust cleanly off workbench on 'vakum'! */}
          {vacP > 0.02 && (
            <g transform={`translate(${810 + (1 - vacP) * 280} ${490 - (1 - vacP) * 120}) rotate(-28)`} opacity={vacP}>
              {/* Corrugated black industrial vacuum hose */}
              <path d="M 62,-260 Q 110,-120 40,-12" fill="none" stroke="#1E293B" strokeWidth={36} strokeLinecap="round" />
              <path d="M 62,-260 Q 110,-120 40,-12" fill="none" stroke="#475569" strokeWidth={36} strokeDasharray="8 10" />
              {/* Gleaming stainless steel extension wand */}
              <rect x={22} y={-20} width={30} height={224} rx={6} fill="url(#ka6-wand)" stroke="#1E293B" strokeWidth={2.5} />
              {/* Wide floor/bench suction nozzle head */}
              <polygon points="-14,200 88,200 68,236 6,236" fill="#059669" stroke="#A7F3D0" strokeWidth={3} />
              {/* Soft emerald inward suction flow lines */}
              {[-22, 0, 22].map((dx, i) => {
                const pull = ((f * 4 + i * 24) % 64);
                return (
                  <line
                    key={i}
                    x1={37 + dx}
                    y1={296 - pull}
                    x2={37 + dx * 0.5}
                    y2={270 - pull}
                    stroke="#34D399"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    opacity={clamp(1 - pull / 64, 0.1, 0.85)}
                  />
                );
              })}
            </g>
          )}
        </svg>
      </DepthPlane>

      <ShopDustMotes f={f} count={16} color="#A7F3D0" speedX={-1.2} opacity={clamp(0.4 - vacP * 0.25, 0.12, 0.4)} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
