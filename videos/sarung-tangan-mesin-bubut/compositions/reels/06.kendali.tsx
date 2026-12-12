// Kalimat: "Jadi aturan K3 permesinan wajib dipatuhi: lepas sarung tangan saat mesin hidup, tutup pelindung chuck atau machine guarding, buang tatal logam pakai kait besi, dan pakai sarung tangan hanya saat mesin mati total dan terkunci!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  LatheHeadstock25D,
  MachineShopBackdrop25D,
  clamp,
} from "./parts";

export const KendaliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fPelindung = cue("pelindung");
  const fKait = cue("kait");
  const fMati = cue("mati");
  const fTerkunci = cue("terkunci");

  // Guard swings down smoothly on "pelindung"
  const guardClose = prog(f, fPelindung - 6, 26, ease.inOut);
  // Steel chip hook sweeps hot curly swarf safely on "kait"
  const hookSweep = prog(f, fKait - 6, 30, ease.inOut);
  // Lathe decelerates to 0 RPM on "mati"
  const stopSpin = prog(f, fMati - 6, 24, ease.out);
  // LOTO padlock clicks onto power switch & cut-resistant glove appears safely ONLY when dead stopped
  const locked = prog(f, fTerkunci - 6, 20, ease.out);

  const rpm = clamp(1 - stopSpin, 0, 1);
  const guardAngle = -88 * (1 - guardClose);
  const hookX = 960 - hookSweep * 235 + stopSpin * 210;

  return (
    <CinemaStage bg="#0E1B22">
      {/* Layer 1: Bright Daylight Safe Machine-Shop Bay */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={18} zoom={0.055}>
        <MachineShopBackdrop25D safeDaylight={true} />
      </DepthPlane>

      {/* Layer 2: Safe Lathe Setup — Clear Polycarbonate Chuck Guard + Steel Chip Hook + LOTO 0 RPM */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={8} zoom={0.065}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="mb6-poly" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="mb6-skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5C6A5" />
              <stop offset="100%" stopColor="#C58B65" />
            </linearGradient>
          </defs>

          {/* Horizontal Engine Lathe slowing down to 0 RPM */}
          <LatheHeadstock25D f={f} rpmFactor={rpm} x={-40} y={605} scale={1.02} showShaft={true} />

          {/* Hinged Transparent Polycarbonate Chuck Safety Guard (swings down over chuck on "pelindung") */}
          <g transform="translate(274 445)">
            {/* Safety interlock pivot mount */}
            <rect x={-26} y={-24} width={52} height={48} rx={8} fill="#1E293B" stroke={guardClose > 0.8 ? "#34D399" : "#F59E0B"} strokeWidth={4} />
            <circle cx={0} cy={0} r={10} fill={guardClose > 0.8 ? "#34D399" : "#F59E0B"} />
            {/* Swinging curved polycarbonate shield */}
            <g transform={`rotate(${guardAngle.toFixed(1)})`}>
              <path
                d="M 0,0 L 222,0 C 248,0 264,22 264,54 L 264,268 C 264,284 248,296 226,296 L 26,296 L 26,24 Z"
                fill="url(#mb6-poly)"
                stroke="#34D399"
                strokeWidth={5}
              />
              {/* Specular reflection streaks on clear acrylic */}
              <line x1={62} y1={34} x2={160} y2={260} stroke="#FFFFFF" strokeWidth={7} opacity={0.28} />
              <line x1={96} y1={34} x2={194} y2={260} stroke="#FFFFFF" strokeWidth={3} opacity={0.22} />
            </g>
          </g>

          {/* Curly Metal Swarf Pile on Bed & Long Steel Chip Hook (Kait Besi) raking it safely */}
          <g transform={`translate(${(720 - hookSweep * 45).toFixed(1)} 755)`}>
            {[0, 24, 48, 72].map((dx, i) => (
              <path
                key={i}
                d={`M ${dx},0 q 10,-16 20,0 t 18,6`}
                fill="none"
                stroke="#94A3B8"
                strokeWidth={4}
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Operator Bare Hand Holding Long Steel Chip Hook with Hand-Shield Disc */}
          <g transform={`translate(${hookX.toFixed(1)} 525) rotate(-18)`} opacity={clamp(hookSweep * 2, 0, 1) * (1 - stopSpin * 0.85)}>
            {/* Long forged steel hook rod */}
            <path d="M -210,120 L 120,120" stroke="#CBD5E1" strokeWidth={10} strokeLinecap="round" />
            <path d="M -210,120 C -244,120 -252,158 -220,168" fill="none" stroke="#CBD5E1" strokeWidth={10} strokeLinecap="round" />
            {/* Protective hand guard disc */}
            <ellipse cx={64} cy={120} rx={12} ry={44} fill="#F59E0B" stroke="#78350F" strokeWidth={3} />
            {/* Anatomically Contoured Bare Forearm & Sculpted 5-Fingered Fist Gripping Knurled Handle (Rolled Sleeve, Zero Gloves!) */}
            <rect x={74} y={106} width={96} height={28} rx={10} fill="#1E293B" />
            {/* Contoured bare forearm (wider at brachioradialis muscle near rolled cuff, tapering smoothly into wrist) */}
            <path
              d="M 150,100 C 184,96 218,86 254,78 L 262,148 C 222,148 186,144 150,140 Z"
              fill="url(#mb6-skin)"
              stroke="#7C2D12"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            {/* Rolled-up blue coverall sleeve cuff with fold */}
            <path d="M 244,74 C 284,68 328,62 370,56 L 380,154 C 334,154 288,154 250,152 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth={3} />
            <path d="M 242,74 C 254,72 264,74 268,78 L 274,148 C 266,152 254,154 246,150 Z" fill="#2563EB" stroke="#0F172A" strokeWidth={2.5} />
            {/* Back of hand / metacarpal bridge */}
            <path
              d="M 156,100 C 138,94 112,96 96,104 L 96,134 C 118,144 140,146 156,140 Z"
              fill="url(#mb6-skin)"
              stroke="#7C2D12"
              strokeWidth={2.1}
            />
            {/* 4 anatomically curved fingers wrapping tightly around underside of handle (Index, Middle, Ring, Pinky) */}
            <path d="M 84,116 C 84,132 85,146 93,148 C 101,148 102,134 102,116 Z" fill="url(#mb6-skin)" stroke="#7C2D12" strokeWidth={2} />
            <path d="M 101,116 C 101,134 102,151 110,152 C 118,152 119,136 119,116 Z" fill="url(#mb6-skin)" stroke="#7C2D12" strokeWidth={2} />
            <path d="M 118,116 C 118,133 119,148 127,149 C 134,149 135,134 135,116 Z" fill="url(#mb6-skin)" stroke="#7C2D12" strokeWidth={2} />
            <path d="M 134,116 C 134,130 135,143 142,144 C 149,144 150,132 150,116 Z" fill="url(#mb6-skin)" stroke="#7C2D12" strokeWidth={2} />
            {/* 5th digit: Radial thumb locking firmly over top of handle & index knuckle */}
            <path
              d="M 154,102 C 134,88 104,88 86,98 C 78,103 82,116 96,116 C 114,116 132,114 148,118 Z"
              fill="url(#mb6-skin)"
              stroke="#7C2D12"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <path d="M 90,101 C 84,104 86,110 92,110" fill="none" stroke="#FDE2CC" strokeWidth={1.8} strokeLinecap="round" opacity={0.75} />
          </g>

          {/* Physical Red LOTO Padlock + Safe Glove Indicator Appearing ONLY when Machine is 0 RPM & Locked */}
          {locked > 0.03 && (
            <g transform={`translate(760 355) scale(${0.84 + 0.16 * locked})`} opacity={locked}>
              {/* Shackle */}
              <path d="M -32,-20 L -32,-64 A 32 32 0 0 1 32,-64 L 32,-20" fill="none" stroke="#CBD5E1" strokeWidth={12} strokeLinecap="round" />
              {/* Green-accented steel lock body */}
              <rect x={-52} y={-24} width={104} height={92} rx={12} fill="#10B981" stroke="#064E3B" strokeWidth={5} />
              <text x={0} y={24} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.mono} fontSize={26} fontWeight={900}> {/* texture */}
                LOCK
              </text>
              <text x={0} y={50} textAnchor="middle" fill="#D1FAE5" fontFamily={FONT.mono} fontSize={18} fontWeight={800}> {/* texture */}
                0 RPM
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
