// Kalimat: "Dan inilah plot twist paling mengerikan saat evakuasi: jika korban diturunkan lalu langsung dibaringkan telentang, darah dingin penuh racun asam dari kaki langsung menyerbu jantung. Kondisi reflow syndrome ini bisa memicu henti jantung seketika!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import {
  AnatomicalHeart25D,
  CinemaStage,
  DepthPlane,
  Erythrocyte25D,
  FONT,
  IlustrasiTag,
  clamp,
  dampedOsc,
  rand,
} from "./parts";

export const ReflowScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fTelentang = cue("telentang");
  const fAsam = cue("asam");
  const fJantung = cue("jantung");
  const fSeketika = cue("seketika");

  const sceneIn = prog(f, start, 16, ease.out);
  const layFlatP = prog(f, fTelentang - 12, 24, ease.inOut);
  const surgeP = prog(f, fAsam - 8, Math.max(24, fJantung - fAsam + 14), ease.inOut);
  const arrestP = prog(f, fSeketika - 6, 18, ease.out);
  const flash = burst(f, fSeketika - 2, 2, 16);

  const joltX = dampedOsc(f, fSeketika - 2, 13, 0.78, 0.12);
  const joltY = dampedOsc(f, fSeketika - 1, 9, 0.68, 0.13);

  const dropY = (1 - layFlatP) * -46;
  const torsoTilt = (1 - layFlatP) * -14;

  return (
    <CinemaStage bg="#0D1017" joltX={joltX} joltY={joltY}>
      <DepthPlane f={f} start={start} dur={560} depth={0.25} panX={-14} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st4-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#111622" />
              <stop offset="66%" stopColor="#1B2230" />
              <stop offset="100%" stopColor="#0D1017" />
            </linearGradient>
            <linearGradient id="st4-concrete" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="22%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0A0E17" />
            </linearGradient>
            <radialGradient id="st4-alarmGlow" cx="28%" cy="54%" r="55%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity={0.12 + 0.44 * arrestP} />
              <stop offset="100%" stopColor="#0D1017" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#st4-wall)" />
          {[140, 520, 900].map((cx) => (
            <rect key={cx} x={cx} y={80} width={54} height={600} fill="#0F172A" opacity={0.48} />
          ))}
          <rect x={0} y={672} width={1080} height={408} fill="url(#st4-concrete)" />
          <line x1={0} y1={674} x2={1080} y2={674} stroke="#64748B" strokeWidth={4} opacity={0.45} />
          <rect width={1080} height={1080} fill="url(#st4-alarmGlow)" />
        </svg>
      </DepthPlane>

      {/* LAYER 2: Anatomically Sculpted Supine Human Side-Profile (Head/Nose/Chin/Neck -> Ribcage -> Waist -> Thigh -> Knee -> Calf -> Boot) + Real Heart! */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={12} zoom={0.06} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="st4-toxicWave" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#84CC16" stopOpacity="0.3" />
              <stop offset="48%" stopColor="#A3E635" stopOpacity="0.92" />
              <stop offset="86%" stopColor="#EF4444" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
            <linearGradient id="st4-bodyXray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#263348" />
              <stop offset="55%" stopColor="#1B2536" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
          </defs>

          <ellipse cx={540} cy={708} rx={440} ry={22} fill="#000000" opacity={0.62} />
          <rect x={110} y={676} width={860} height={24} rx={8} fill="#B45309" stroke="#F59E0B" strokeWidth={2.5} />

          <g transform={`translate(540 ${626 + dropY}) rotate(${torsoTilt.toFixed(2)})`}>
            {/* Hard hat resting beside victim's head */}
            <g transform="translate(-410 38) rotate(-18)">
              <path d="M -32,0 C -32,-34 32,-34 32,0 Z" fill="#EAB308" stroke="#854D0E" strokeWidth={2.5} />
              <rect x={-38} y={-2} width={76} height={8} rx={3} fill="#CA8A04" />
            </g>

            {/* CONTINUOUS ANATOMICAL SUPINE HUMAN SIDE-PROFILE SILHOUETTE */}
            <path
              d="M -354,18 C -364,-2 -356,-34 -332,-46 C -316,-54 -300,-48 -292,-38 L -284,-52 L -276,-34 C -268,-26 -268,-12 -274,-6 L -266,8 L -246,4 C -234,-18 -204,-48 -154,-56 C -98,-64 -38,-48 16,-36 C 58,-34 114,-44 166,-40 C 194,-38 208,-26 226,-24 C 258,-24 304,-30 344,-22 L 368,-20 L 368,26 C 328,36 276,42 232,34 C 210,30 198,28 184,36 C 122,46 60,46 18,46 C -52,48 -152,48 -226,46 C -244,44 -260,36 -272,34 C -306,44 -342,38 -354,18 Z"
              fill="url(#st4-bodyXray)"
              stroke="#64748B"
              strokeWidth={3.2}
            />
            {/* Resting supine arm & 5-fingered hand silhouette along side */}
            <path
              d="M -212,18 C -160,32 -106,36 -54,32 C -26,30 -4,26 14,32 C 20,34 22,40 16,42 L -56,46 C -114,48 -172,44 -216,32 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth={2}
              opacity={0.78}
            />
            {/* Sculpted Safety Boot pointing upward at foot end */}
            <path d="M 364,-24 L 364,34 L 404,34 C 414,34 416,20 408,8 L 394,-46 C 390,-62 372,-62 368,-46 Z" fill="#78350F" stroke="#F59E0B" strokeWidth={2.4} />
            <rect x={396} y={-56} width={10} height={88} rx={3} fill="#1E293B" />

            {/* Subtle internal skeleton ribcage & spine hint */}
            <g stroke="#94A3B8" strokeWidth={2.2} fill="none" opacity={0.18}>
              <path d="M -230,24 L 16,24" strokeDasharray="8 6" />
              {[-188, -162, -136, -110, -84].map((rx) => (
                <path key={rx} d={`M ${rx},-42 Q ${rx - 10},-8 ${rx},22`} />
              ))}
            </g>

            {/* Unfastened blue nylon harness straps draped loosely */}
            <path d="M -196,-48 Q -188,0 -196,46" fill="none" stroke="#0284C7" strokeWidth={18} opacity={0.45} />
            <path d="M 46,-36 Q 54,6 46,44" fill="none" stroke="#0284C7" strokeWidth={16} opacity={0.45} />

            {/* Femoral Vein -> Inferior Vena Cava Return Channel */}
            <path d="M 346,6 C 230,6 110,12 -154,2" fill="none" stroke="#334155" strokeWidth={32} strokeLinecap="round" />

            {/* Pooled Stagnant Acidic Blood Rushing Violently Left into Heart on 'asam'! */}
            <rect
              x={350 - (140 + surgeP * 384)}
              y={-10}
              width={140 + surgeP * 384}
              height={28}
              rx={14}
              fill="url(#st4-toxicWave)"
            />

            {/* Turbulent Acidic Toxic Blood Corpuscles (Biconcave RBCs + Glowing Potassium/Lactate Micro-Droplets) */}
            {surgeP > 0.05 &&
              Array.from({ length: 16 }).map((_, i) => {
                const span = 140 + surgeP * 384;
                const px = 342 - ((f * (8 + rand(i, 11) * 4) + i * 34) % span);
                const py = 4 + Math.sin(f * 0.25 + i * 1.9) * 9;
                if (i % 2 === 0) {
                  return <Erythrocyte25D key={i} x={px} y={py} scale={0.5} rot={(f * 6 + i * 40) % 360} tint="toxic" opacity={0.92} />;
                }
                return <circle key={i} cx={px} cy={py} r={3 + rand(i, 7) * 3.5} fill="#FEF08A" opacity={0.85} />;
              })}

            {/* Authentic Anatomical Heart getting slammed by acidic shockwave! */}
            <g transform="translate(-156 -4)">
              <circle cx={0} cy={0} r={44 + arrestP * 18} fill="#DC2626" opacity={0.28 + arrestP * 0.42} />
              <AnatomicalHeart25D
                x={0}
                y={0}
                scale={0.62}
                beat={arrestP > 0.15 ? 1 + Math.sin(f * 1.9) * 0.14 : 1}
                distressed={arrestP > 0.18}
              />
              {arrestP > 0.15 && (
                <circle cx={0} cy={2} r={48 + arrestP * 78} fill="none" stroke="#FEF08A" strokeWidth={5 * (1 - arrestP * 0.65)} opacity={clamp(1 - arrestP * 0.5, 0.2, 1)} />
              )}
            </g>

            {surgeP > 0.2 && (
              <g opacity={clamp((surgeP - 0.2) * 2.5, 0, 1)}>
                <line x1={180} y1={-48} x2={180} y2={-114} stroke="#BEF264" strokeWidth={2.5} strokeDasharray="5 5" />
                <text x={180} y={-130} textAnchor="middle" fill="#BEF264" fontFamily={FONT.mono} fontSize={23} fontWeight={900}> {/* texture */}
                  DARAH ASAM + KALIUM
                </text>
              </g>
            )}
          </g>
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={34} zoom={0.09} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <path d="M -40,880 Q 240,810 420,980" fill="none" stroke="#090D16" strokeWidth={28} opacity={0.8} />
        </svg>
      </DepthPlane>

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 36% 56%, rgba(254,240,138,0.55), rgba(239,68,68,0.28) 46%, transparent 72%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
