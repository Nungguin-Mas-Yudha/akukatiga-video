// Kalimat: "Di standar K3 kelistrikan NFPA tujuh puluh E, teknisi wajib matikan sumber daya, pasang gembok LOTO, cek tegangan nol, dan kenakan baju tahan busur listrik arc-rated sebelum membuka panel!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, FONT, IlustrasiTag, clamp } from "./parts";

export const KendaliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fMatikan = cue("matikan");
  const fLoto = cue("LOTO");
  const fNol = cue("nol");
  const fArc = cue("arc-rated");

  const sceneIn = prog(f, start, 16, ease.out);
  const leverOffP = prog(f, fMatikan - 8, 22, ease.inOut);
  const lotoP = prog(f, fLoto - 8, 22, ease.out);
  const zeroVP = prog(f, fNol - 8, 20, ease.out);
  const suitP = prog(f, fArc - 8, 24, ease.out);

  const leverY = 394 + leverOffP * 164;

  return (
    <CinemaStage bg="#091318">
      <DepthPlane f={f} start={start} dur={560} depth={0.25} panX={12} zoom={0.05}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af6-room" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#101A24" />
              <stop offset="68%" stopColor="#182633" />
              <stop offset="100%" stopColor="#0A1016" />
            </linearGradient>
            <radialGradient id="af6-safeGlow" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.14 + 0.24 * lotoP} />
              <stop offset="100%" stopColor="#091318" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#af6-room)" />
          <rect width={1080} height={1080} fill="url(#af6-safeGlow)" />
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-10} zoom={0.055} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="af6-steel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="af6-visor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#059669" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#064E3B" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="af6-suit" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Heavy Wall-Mounted Steel Main Disconnect Switchgear Box */}
          <g transform="translate(110 226)">
            <rect x={16} y={20} width={452} height={588} rx={20} fill="#000000" opacity={0.55} />
            <rect x={0} y={0} width={452} height={588} rx={18} fill="url(#af6-steel)" stroke="#64748B" strokeWidth={4} />
            <rect x={24} y={24} width={404} height={540} rx={10} fill="#1E293B" stroke="#475569" strokeWidth={2.5} />

            <circle cx={96} cy={92} r={22} fill={leverOffP > 0.65 ? "#10B981" : "#EF4444"} stroke="#0F172A" strokeWidth={5} />
            <text x={140} y={102} fill={leverOffP > 0.65 ? "#34D399" : "#FCA5A5"} fontFamily={FONT.mono} fontSize={28} fontWeight={900}> {/* texture */}
              {leverOffP > 0.65 ? "POWER OFF" : "ENERGIZED"}
            </text>

            <text x={356} y={178} textAnchor="middle" fill={leverOffP < 0.4 ? "#EF4444" : "#475569"} fontFamily={FONT.mono} fontSize={28} fontWeight={900}> {/* texture */}
              ON
            </text>
            <text x={356} y={394} textAnchor="middle" fill={leverOffP > 0.6 ? "#34D399" : "#475569"} fontFamily={FONT.mono} fontSize={28} fontWeight={900}> {/* texture */}
              OFF
            </text>

            <rect x={442} y={154} width={34} height={240} rx={8} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
            <line x1={459} y1={274} x2={528} y2={leverY - 226} stroke="#94A3B8" strokeWidth={18} strokeLinecap="round" />
            <rect x={510} y={leverY - 252} width={36} height={52} rx={10} fill="#DC2626" stroke="#FEF08A" strokeWidth={3} />

            {lotoP > 0.05 && (
              <g transform={`translate(468 ${346 - (1 - lotoP) * 70})`} opacity={lotoP}>
                <path d="M -18,0 L -18,-36 C -18,-56 18,-56 18,-36 L 18,0" fill="none" stroke="#E2E8F0" strokeWidth={9} />
                <rect x={-32} y={-4} width={64} height={58} rx={10} fill="#DC2626" stroke="#FCA5A5" strokeWidth={3} />
                <text x={0} y={32} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.mono} fontSize={19} fontWeight={900}> {/* texture */}
                  LOTO
                </text>
                <rect x={-26} y={62} width={52} height={74} rx={6} fill="#F8FAFC" stroke="#DC2626" strokeWidth={3} />
                <rect x={-20} y={68} width={40} height={18} fill="#DC2626" />
                <line x1={-16} y1={102} x2={16} y2={102} stroke="#334155" strokeWidth={3} />
                <line x1={-16} y1={116} x2={12} y2={116} stroke="#334155" strokeWidth={3} />
              </g>
            )}

            <g transform="translate(64 426)">
              <rect x={0} y={0} width={220} height={96} rx={12} fill="#090D14" stroke={zeroVP > 0.3 ? "#34D399" : "#475569"} strokeWidth={3} />
              <text x={110} y={66} textAnchor="middle" fill={zeroVP > 0.3 ? "#34D399" : "#FACC15"} fontFamily={FONT.mono} fontSize={54} fontWeight={900} style={{ fontVariantNumeric: "tabular-nums" }}>
                {leverOffP > 0.65 ? "0.0 V" : "20 kV"}
              </text>
            </g>
          </g>

          {/* Anatomically Proportioned 3/4 NFPA 70E Arc-Flash Technician Facing Left Toward Switchgear Panel */}
          <g transform={`translate(${818 + (1 - suitP) * 90} 580)`} opacity={clamp(0.32 + suitP * 0.68, 0.32, 1)}>
            {/* Separated Flame-Resistant Arc-Rated Trouser Legs below Coat Hem */}
            <path d="M -68,144 L -6,144 L -10,298 L -74,298 Z" fill="#172554" stroke="#0F172A" strokeWidth={3} />
            <path d="M 2,144 L 68,144 L 74,298 L 8,298 Z" fill="#1E3A5F" stroke="#0F172A" strokeWidth={3} />

            {/* Far-Side Right Arm & Insulated Electrical Glove extending slightly forward toward switchgear */}
            <path
              d="M -52,-86 C -86,-72 -114,-34 -126,18 C -132,46 -130,74 -124,96 L -88,92 C -90,64 -84,32 -72,4 C -62,-20 -52,-42 -42,-58 Z"
              fill="#172554"
              stroke="#0F172A"
              strokeWidth={2.8}
            />
            {/* Heavy Class-0 Yellow Insulated Rubber + Leather 5-Finger Glove (thumb inward/forward!) */}
            <g transform="translate(-108 98) rotate(12)">
              <rect x={-20} y={-10} width={38} height={18} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={2.2} />
              <path
                d="M -18,6 L 16,6 C 23,14 28,20 26,28 C 24,33 18,33 15,27 C 13,23 11,18 8,16 L 9,42 C 9,49 1,49 1,42 L 0,24 L -2,47 C -3,53 -10,53 -10,46 L -10,25 L -13,44 C -14,50 -20,49 -20,42 L -19,24 L -22,37 C -24,42 -29,40 -28,34 L -24,14 Z"
                fill="#F59E0B"
                stroke="#78350F"
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </g>

            {/* Tailored Flame-Resistant Arc-Flash Coat (Broad Shoulders -> Natural Chest -> Belted Waist -> Hem!) */}
            <path
              d="M -28,-120
                 L 34,-120
                 C 62,-108 82,-90 86,-56
                 C 90,-10 82,42 78,94
                 L 82,162
                 L -78,162
                 L -74,94
                 C -78,42 -80,-12 -74,-62
                 C -68,-94 -50,-110 -28,-120 Z"
              fill="url(#af6-suit)"
              stroke="#60A5FA"
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            {/* Front storm-flap velcro placket & ANSI high-vis yellow-silver reflective bands */}
            <line x1={-16} y1={-40} x2={-16} y2={162} stroke="#0F172A" strokeWidth={4} opacity={0.7} />
            <path d="M -76,42 Q 0,50 80,42 L 80,62 Q 0,70 -76,62 Z" fill="#FACC15" opacity={0.88} />
            <path d="M -76,48 Q 0,56 80,48 L 80,55 Q 0,63 -76,55 Z" fill="#F8FAFC" opacity={0.65} />

            {/* Near-Side Left Arm Sculpted Naturally Along Side with Class-0 Yellow 5-Finger Glove */}
            <path
              d="M 52,-82 C 88,-66 102,-20 98,38 C 94,76 82,112 72,144 L 36,138 C 44,106 50,70 52,32 C 54,-8 48,-42 40,-64 Z"
              fill="#1E40AF"
              stroke="#0F172A"
              strokeWidth={2.8}
            />
            <g transform="translate(52 146) rotate(8) scale(-1 1)">
              <rect x={-18} y={-8} width={36} height={16} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={2.2} />
              <path
                d="M -16,6 L 16,6 C 22,13 26,19 24,26 C 22,31 16,31 14,25 C 12,21 10,17 7,15 L 8,39 C 8,45 1,45 1,39 L 0,22 L -2,44 C -3,50 -9,50 -9,43 L -9,23 L -12,41 C -13,47 -19,46 -19,39 L -18,22 L -21,34 C -22,39 -27,37 -26,31 L -22,13 Z"
                fill="#F59E0B"
                stroke="#78350F"
                strokeWidth={2}
                strokeLinejoin="round"
              />
            </g>

            {/* Contoured NFPA 70E Arc-Flash Hood & Draped Shoulder Cape */}
            <path
              d="M -74,-122 C -74,-238 78,-238 80,-122 L 96,-54 C 48,-36 -48,-36 -94,-56 Z"
              fill="#1E3A5F"
              stroke="#60A5FA"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* Realistic Human Head & Eyes Visible Inside Translucent Green Polycarbonate Visor */}
            <path d="M -30,-136 C -30,-182 22,-184 28,-146 C 30,-120 18,-102 -4,-102 C -22,-102 -30,-116 -30,-136 Z" fill="#D99B72" opacity={0.38} />
            <ellipse cx={-12} cy={-144} rx={3.5} ry={2.8} fill="#0F172A" opacity={0.48} />
            <ellipse cx={6} cy={-144} rx={3.5} ry={2.8} fill="#0F172A" opacity={0.48} />
            {/* Curved Green-Tinted Polycarbonate Arc-Rated Visor */}
            <path
              d="M -62,-184 C -32,-196 26,-196 52,-184 L 58,-112 C 26,-98 -32,-98 -66,-112 Z"
              fill="url(#af6-visor)"
              stroke="#A7F3D0"
              strokeWidth={3.5}
            />
            <path d="M -44,-168 Q -4,-178 34,-166" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" opacity={0.5} />
          </g>
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
