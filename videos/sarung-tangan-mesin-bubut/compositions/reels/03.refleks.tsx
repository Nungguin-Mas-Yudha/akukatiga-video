// Kalimat: "Lihat hitungan detik yang mengerikan ini: otak manusia butuh nol koma dua puluh lima detik untuk bereaksi menarik tangan. Sementara poros berputar seribu lima ratus RPM melilit tanganmu hanya dalam nol koma nol empat detik!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, FONT, IlustrasiTag, MachineShopBackdrop25D, clamp } from "./parts";

export const RefleksScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fOtak = cue("otak");
  const fPoros = cue("poros");
  const fMelilit = cue("melilit");
  const fEmpat = cue("empat");

  // Slow neural impulse traveling from eye -> brain -> spinal cord -> hand (0.25s)
  const nerveTravel = prog(f, fOtak - 4, 52, ease.inOut);
  // Blinding 1500 RPM shaft spinning 6 full wraps in 0.04s
  const shaftRun = prog(f, fPoros - 4, 34, ease.out);
  const coilSnap = prog(f, fMelilit - 4, 20, ease.out);
  const fastReadout = prog(f, fEmpat - 6, 16, ease.out);

  const chuckDeg = (f - start) * (8 + 38 * shaftRun);
  const nerveX = 278 + nerveTravel * 520;
  const brainPulse = 0.5 + 0.5 * Math.sin(f * 0.25);

  return (
    <CinemaStage bg="#090D14">
      {/* Layer 1: Far Machine Shop Environment */}
      <DepthPlane f={f} start={start} dur={560} depth={0.22} panY={-16} zoom={0.05}>
        <MachineShopBackdrop25D alarmTint={coilSnap * 0.55} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(6,10,16,0.52)" }} />
      </DepthPlane>

      {/* Layer 2: Unboxed Physical Slow-Motion Comparison — Top: Human Nerve Path | Bottom: 1500 RPM Shaft */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="mb3-brain" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity={0.55 + 0.25 * brainPulse} />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="mb3-chuck" cx="45%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="52%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </radialGradient>
          </defs>

          {/* === UPPER HALF: HUMAN REACTION TIME (0,25 DETIK) === */}
          <g transform="translate(0 40)">
            {/* Anatomical Side-Profile Human Head facing right (Forehead, Brow, Nose, Lips, Chin, Jawline, Neck) */}
            <circle cx={236} cy={262} r={96} fill="url(#mb3-brain)" />
            <path
              d="M 186,368
                 L 194,328
                 C 168,304 166,248 184,214
                 C 202,182 254,174 288,198
                 C 304,210 308,228 308,242
                 L 322,260 L 308,268 L 312,282 L 304,288 L 306,298
                 C 304,314 290,326 270,328
                 L 254,330 L 254,368 Z"
              fill="#1E293B"
              stroke="#94A3B8"
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            {/* Anatomically Contoured Cerebrum Gyri + Cerebellum + Brainstem */}
            <path
              d="M 196,256 C 194,218 228,196 266,208 C 288,216 296,242 284,264 C 274,280 252,276 238,278 C 228,286 212,288 202,276 Z"
              fill="rgba(251,191,36,0.16)"
              stroke="#FBBF24"
              strokeWidth={3.2}
            />
            <path d="M 218,236 Q 238,224 256,238 M 224,254 Q 248,248 268,256 M 214,274 Q 224,296 232,326" fill="none" stroke="#FDE68A" strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />

            {/* Motor Nerve Axon Pathway from Brain Cortex -> Spinal Cord -> Hand */}
            <path d="M 268,274 C 415,274 520,296 786,296" fill="none" stroke="#475569" strokeWidth={5} strokeDasharray="10 10" />
            <path
              d={`M 268,274 C 415,274 520,296 ${nerveX.toFixed(1)},296`}
              fill="none"
              stroke="#FBBF24"
              strokeWidth={7}
              strokeLinecap="round"
            />
            <circle cx={nerveX} cy={274 + nerveTravel * 22} r={14} fill="#FEF08A" />
            <circle cx={nerveX} cy={274 + nerveTravel * 22} r={28} fill="#F59E0B" opacity={0.35} />

            {/* Anatomically Accurate 5-Fingered Open Human Hand (1 Radial Thumb top + 4 Proportioned Fingers!) */}
            <path
              d="M 782,280
                 C 802,278 818,266 832,248
                 C 840,238 852,246 846,258
                 C 838,270 832,274 830,278
                 L 888,262
                 C 902,258 906,274 892,278
                 L 844,290
                 L 906,286
                 C 920,286 920,302 906,304
                 L 846,308
                 L 898,314
                 C 912,316 908,332 894,330
                 L 842,324
                 L 880,336
                 C 892,340 886,354 872,350
                 L 818,336
                 C 800,332 790,328 782,324 Z"
              fill="#CBD5E1"
              stroke="#1E293B"
              strokeWidth={3}
              strokeLinejoin="round"
            />

            {/* Diegetic Stopwatch Readout — revealed ONLY on "otak" */}
            <g opacity={prog(f, fOtak - 2, 16, ease.out)}>
              <text x={540} y={208} textAnchor="middle" fill="#FDE68A" fontFamily={FONT.mono} fontSize={70} fontWeight={900} style={{ filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.85))" }}>
                0,25 dtk
              </text>
              <text x={540} y={248} textAnchor="middle" fill="#CBD5E1" fontFamily={FONT.ui} fontSize={26} fontWeight={600} letterSpacing="0.06em"> {/* texture */}
                REFLEKS OTAK MANUSIA
              </text>
            </g>
          </g>

          {/* Thin machined steel horizon divider */}
          <line x1={120} y1={520} x2={960} y2={520} stroke="#475569" strokeWidth={2} opacity={0.55} />

          {/* === LOWER HALF: SPINNING LATHE CHUCK (0,04 DETIK) === */}
          <g transform="translate(0 30)">
            {/* End-on 2.5D spinning 3-jaw lathe chuck */}
            <g transform={`translate(285 695) rotate(${chuckDeg.toFixed(1)})`}>
              <circle cx={0} cy={0} r={126} fill="url(#mb3-chuck)" stroke="#0F172A" strokeWidth={5} />
              <circle cx={0} cy={0} r={96} fill="none" stroke="#1E293B" strokeWidth={4} />
              {[0, 120, 240].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <rect x={-18} y={-118} width={36} height={68} rx={4} fill="#E2E8F0" stroke="#0F172A" strokeWidth={3} />
                </g>
              ))}
              <circle cx={0} cy={0} r={34} fill="#0F172A" stroke="#94A3B8" strokeWidth={4} />
            </g>

            {/* Crimson rapid wrap spiral snapping around chuck on "melilit" */}
            {coilSnap > 0.02 && (
              <g transform="translate(285 695)" opacity={coilSnap}>
                <circle
                  cx={0}
                  cy={0}
                  r={142}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth={10}
                  strokeDasharray={`${clamp(coilSnap * 680, 0, 680)} 900`}
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Blinding 0,04 dtk Readout — revealed ONLY on "poros" / "empat" */}
            <g opacity={prog(f, fPoros - 2, 14, ease.out)}>
              <text
                x={680}
                y={692}
                textAnchor="middle"
                fill={fastReadout > 0.1 ? "#F87171" : "#FFFFFF"}
                fontFamily={FONT.mono}
                fontSize={86}
                fontWeight={900}
                style={{ filter: "drop-shadow(0 8px 22px rgba(220,38,38,0.55))" }}
              >
                0,04 dtk
              </text>
              <text x={680} y={742} textAnchor="middle" fill="#FCA5A5" fontFamily={FONT.ui} fontSize={26} fontWeight={700} letterSpacing="0.06em"> {/* texture */}
                POROS 1.500 RPM MELILIT
              </text>
            </g>
          </g>
        </svg>
      </DepthPlane>
      <IlustrasiTag />
    </CinemaStage>
  );
};
