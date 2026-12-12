// Kalimat: "Jebakan pertama adalah arc flash, ledakan busur listrik di udara. Saat isolasi rusak atau jarak terlalu dekat, listrik melompat menembus udara dengan suhu mencapai sembilan belas ribu derajat celcius!"
import React from "react";
import { useScene, prog, ease, countTo, burst } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  PlasmaArc25D,
  SparkShower25D,
  clamp,
  dampedOsc,
} from "./parts";

export const ArcFlashScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fIsolasi = cue("isolasi");
  const fMelompat = cue("melompat");
  const fSembilan = cue("sembilan");

  const sceneIn = prog(f, start, 16, ease.out);
  const crackP = prog(f, fIsolasi - 8, 20, ease.out);
  const arcP = prog(f, fMelompat - 6, 18, ease.out);
  const heatP = prog(f, fSembilan - 8, 28, ease.out);
  const flash = burst(f, fMelompat - 2, 2, 18);

  const joltX = dampedOsc(f, fMelompat - 2, 16, 0.88, 0.11);
  const joltY = dampedOsc(f, fMelompat - 1, 12, 0.78, 0.12);
  const tempVal = Math.round(countTo(f, fSembilan - 10, 30, 800, 19000));

  return (
    <CinemaStage bg="#080B12" joltX={joltX} joltY={joltY}>
      {/* LAYER 1 (Far 2.5D): Full-Bleed Steel Switchgear Cabinet Interior Backplane & Ribbed Ceramic Insulator Rails */}
      <DepthPlane f={f} start={start} dur={560} depth={0.28} panY={-14} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af2-cabinet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141A26" />
              <stop offset="50%" stopColor="#1E2636" />
              <stop offset="100%" stopColor="#0D111A" />
            </linearGradient>
            <radialGradient id="af2-plasmaGlow" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.62 * arcP} />
              <stop offset="32%" stopColor="#38BDF8" stopOpacity={0.44 * arcP} />
              <stop offset="68%" stopColor="#F97316" stopOpacity={0.28 * heatP} />
              <stop offset="100%" stopColor="#080B12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#af2-cabinet)" />
          {/* Heavy riveted cabinet interior steel ribs & mounting rails */}
          <rect x={0} y={280} width={1080} height={38} fill="#0F172A" stroke="#334155" strokeWidth={2} />
          <rect x={0} y={760} width={1080} height={38} fill="#0F172A" stroke="#334155" strokeWidth={2} />
          {/* Blinding plasma wash illuminating cabinet walls */}
          <rect width={1080} height={1080} fill="url(#af2-plasmaGlow)" />
        </svg>
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Three Heavy Gleaming 3-Phase Copper Busbars Mounted on Ribbed Porcelain Insulators + Violent Inter-Phase Arc Flash Plasma Explosion! */}
      <DepthPlane f={f} start={start} dur={560} depth={0.95} panY={12} zoom={0.075} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af2-copper" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9A3412" />
              <stop offset="35%" stopColor="#FB923C" />
              <stop offset="68%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
            <radialGradient id="af2-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#E0F2FE" />
              <stop offset="72%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="rgba(234,88,12,0)" />
            </radialGradient>
          </defs>

          {/* THREE HEAVY COPPER BUSBARS (Phase R, S, T) running vertically full-height */}
          {[268, 540, 812].map((bx, idx) => (
            <g key={idx}>
              {/* Ribbed Brown Porcelain Stand-off Insulators top & bottom */}
              {[298, 778].map((iy) => (
                <g key={iy}>
                  <rect x={bx - 48} y={iy - 22} width={96} height={44} rx={12} fill="#78350F" stroke="#B45309" strokeWidth={3} />
                  <line x1={bx - 44} y1={iy} x2={bx + 44} y2={iy} stroke="#451A03" strokeWidth={4} />
                </g>
              ))}

              {/* Heavy Cast Shadow */}
              <rect x={bx - 24} y={136} width={64} height={810} rx={8} fill="#000000" opacity={0.45} />
              {/* Gleaming Solid Copper Busbar */}
              <rect x={bx - 34} y={128} width={68} height={816} rx={8} fill="url(#af2-copper)" stroke="#FED7AA" strokeWidth={3} />
              {/* Steel hex mounting bolts */}
              <circle cx={bx} cy={298} r={11} fill="#94A3B8" stroke="#1E293B" strokeWidth={3} />
              <circle cx={bx} cy={778} r={11} fill="#94A3B8" stroke="#1E293B" strokeWidth={3} />
              {/* Stenciled phase letter right on copper bar */}
              <text x={bx} y={248} textAnchor="middle" fill="#431407" fontFamily={FONT.mono} fontSize={32} fontWeight={900}>
                {["R", "S", "T"][idx]}
              </text>
            </g>
          ))}

          {/* Cracked / charred insulation damage right on center S-phase bar on 'isolasi' */}
          {crackP > 0.04 && (
            <g transform="translate(540 538)" opacity={crackP}>
              <path d="M -34,-26 L -12,-8 L -28,12 L 10,28 L 34,8" fill="none" stroke="#090D16" strokeWidth={7} strokeLinecap="round" />
              <circle cx={0} cy={0} r={18 + crackP * 22} fill="#FACC15" opacity={0.48} />
            </g>
          )}

          {/* VIOLENT 3-PHASE PLASMA ARC BRIDGING R <-> S <-> T BUSBARS ON 'MELOMPAT'! */}
          {arcP > 0.04 && (
            <g opacity={arcP}>
              {/* Blinding central plasma fireball core */}
              <circle cx={540} cy={538} r={80 + arcP * 165 + heatP * 60} fill="url(#af2-core)" />
              <PlasmaArc25D x1={296} y1={528} x2={540} y2={538} f={f} seed={2} color="#38BDF8" width={12} />
              <PlasmaArc25D x1={540} y1={538} x2={784} y2={528} f={f + 4} seed={5} color="#38BDF8" width={12} />
              <PlasmaArc25D x1={296} y1={556} x2={784} y2={552} f={f + 8} seed={11} color="#FDE047" width={9} />
            </g>
          )}

          {/* Pure Unboxed Diegetic Thermal Readout Appearing ONLY on 'sembilan belas ribu'! */}
          {heatP > 0.08 && (
            <g transform="translate(540 864)" opacity={heatP}>
              <text x={0} y={0} textAnchor="middle" fill="#FEF08A" fontFamily={FONT.mono} fontSize={78} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
                {tempVal.toLocaleString("id-ID")}°C
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* LAYER 3 (Close Foreground 2.5D): Open steel cabinet door edge framing left/right + molten copper spark shower */}
      <DepthPlane f={f} start={start} dur={560} depth={1.65} panY={20} zoom={0.09} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={-24} y={60} width={76} height={960} fill="#070A10" opacity={0.85} />
          <rect x={1028} y={60} width={76} height={960} fill="#070A10" opacity={0.85} />
        </svg>
      </DepthPlane>

      <SparkShower25D f={f} cx={540} cy={538} count={34} intensity={clamp(arcP * 0.9 + heatP * 0.3, 0, 1.2)} />

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9), rgba(56,189,248,0.36) 50%, transparent 76%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
