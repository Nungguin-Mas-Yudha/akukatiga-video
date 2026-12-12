// Kalimat: "Begitu gelembung udara terbawa aliran darah menuju jantung atau otak, gelembung itu menyumbat katup seperti sumbat botol. Jantung memompa angin kosong, aliran darah terhenti, dan korban langsung kolaps terkena serangan jantung mendadak!"
import React from "react";
import { useScene, prog, ease, burst } from "../../../../engine/full-visual/src/engine";
import { AirBubble25D, CinemaStage, DepthPlane, Erythrocyte25D, FONT, IlustrasiTag, clamp, dampedOsc, rand } from "./parts";

export const JantungScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fMenyumbat = cue("menyumbat");
  const fKosong = cue("kosong");
  const fKolaps = cue("kolaps");

  const sceneIn = prog(f, start, 16, ease.out);
  const jamP = prog(f, fMenyumbat - 10, 26, ease.inOut);
  const emptyP = prog(f, fKosong - 8, 22, ease.out);
  const stopP = prog(f, fKolaps - 8, 20, ease.out);
  const flash = burst(f, fKolaps - 2, 2, 16);

  const joltX = dampedOsc(f, fKolaps - 2, 12, 0.76, 0.13);
  const joltY = dampedOsc(f, fKolaps - 1, 9, 0.65, 0.13);

  const beatAmp = stopP > 0.45 ? 0 : (1 - stopP * 1.4) * Math.pow(Math.max(0, Math.sin((f - start) * 0.24)), 4) * 16;

  return (
    <CinemaStage bg="#0D0609" joltX={joltX} joltY={joltY}>
      {/* LAYER 1: Deep Organic Pericardial Cavity Background */}
      <DepthPlane f={f} start={start} dur={560} depth={0.28} panY={-16} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="ka4-tissue" cx="50%" cy="54%" r="60%">
              <stop offset="0%" stopColor="#5C131C" />
              <stop offset="60%" stopColor="#2B0910" />
              <stop offset="100%" stopColor="#0C0407" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#ka4-tissue)" />
        </svg>
      </DepthPlane>

      {/* LAYER 2: Authentic Sculpted Anatomical Heart Cutaway (Aortic Arch, Vena Cava, Muscular Myocardium, Trabeculae, Pulmonary Valve Cusps & Air-Lock Cork!) */}
      <DepthPlane f={f} start={start} dur={560} depth={0.95} panY={12} zoom={0.068} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka4-myo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#991B1B" />
              <stop offset="48%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
            <radialGradient id="ka4-cavity" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#4C0813" />
              <stop offset="100%" stopColor="#1A0307" />
            </radialGradient>
            <linearGradient id="ka4-aorta" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
          </defs>

          <g transform="translate(540 568)">
            {/* Background Great Vessels Silhouette: Superior Vena Cava (left) & Aortic Arch (top-right) */}
            <path d="M -205,-145 L -220,-340 L -138,-340 L -126,-165 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={4} opacity={0.75} />
            <path
              d="M -60,-185 C -68,-358 108,-388 164,-248 L 178,-145 L 98,-145 L 94,-228 C 72,-292 14,-284 18,-185 Z"
              fill="url(#ka4-aorta)"
              stroke="#450A0A"
              strokeWidth={4}
              opacity={0.75}
            />
            {/* Three Aortic Arch Arterial Branches */}
            <path d="M -22,-312 L -28,-372 M 28,-336 L 34,-392 M 80,-322 L 96,-378" stroke="#991B1B" strokeWidth={24} strokeLinecap="round" opacity={0.75} />

            {/* Outer Asymmetric Sculpted Heart Myocardium Cutaway (Apex angled anatomically down-right!) */}
            <path
              d={`M ${-88 - beatAmp * 0.25},-320 L ${-88 - beatAmp * 0.25},-158 C ${-258 + beatAmp},-118 ${-296 + beatAmp},92 ${-178 + beatAmp * 0.6},228 C -72,348 84,386 156,334 C ${262 - beatAmp * 0.6},254 ${282 - beatAmp},14 ${206 - beatAmp * 0.4},-104 C 166,-158 118,-168 88,-168 L 88,-320`}
              fill="url(#ka4-myo)"
              stroke="#450A0A"
              strokeWidth={10}
              strokeLinejoin="round"
            />

            {/* Inner Deep Ventricular Chamber Cutaway with Muscular Trabeculae Carneae Contour */}
            <path
              d={`M ${-56 - beatAmp * 0.2},-322 L ${-56 - beatAmp * 0.2},-136 C ${-188 + beatAmp},-92 ${-218 + beatAmp},78 ${-132 + beatAmp * 0.5},186 C -52,282 72,308 124,264 C ${196 - beatAmp * 0.5},202 ${210 - beatAmp},18 ${146 - beatAmp * 0.3},-88 C 118,-126 84,-138 56,-138 L 56,-322`}
              fill="url(#ka4-cavity)"
              stroke="#FCA5A5"
              strokeWidth={5}
              opacity={0.92}
            />

            {/* Papillary Muscle Ridges & Chordae Tendineae inside right ventricular cavity */}
            <g stroke="#F87171" strokeWidth={3} fill="none" opacity={0.45}>
              <path d="M -154,116 Q -110,92 -82,148" />
              <path d="M 156,96 Q 112,86 92,154" />
              <path d="M -92,-132 L -132,68 M -64,-128 L -98,84 M 92,-132 L 130,62" strokeWidth={2.2} />
            </g>

            {/* Semilunar Pulmonary Valve Cusps at the Outflow Tract Bottleneck */}
            <path d="M -60,-142 C -34,-114 -14,-116 -4,-140" fill="#991B1B" stroke="#FECACA" strokeWidth={7} strokeLinecap="round" />
            <path d="M 60,-142 C 34,-114 14,-116 4,-140" fill="#991B1B" stroke="#FECACA" strokeWidth={7} strokeLinecap="round" />

            {/* Tumbling Biconcave Erythrocytes Trapped & Stagnant Below the Air-Locked Valve */}
            {Array.from({ length: 18 }).map((_, i) => {
              const bx = (rand(i, 19) - 0.5) * 260;
              const baseY = 38 + rand(i, 29) * 200;
              const flow = jamP < 0.35 ? -((f * 6.5 + i * 34) % 440) : Math.sin(f * 0.14 + i) * (1 - stopP) * 14;
              const by = clamp(baseY + flow, -300, 248);
              return (
                <Erythrocyte25D
                  key={i}
                  x={bx}
                  y={by}
                  scale={0.78 + rand(i, 7) * 0.32}
                  rot={(f * (1.8 - stopP * 1.5) + i * 42) % 360}
                  opacity={clamp(0.9 - emptyP * 0.32, 0.38, 0.9)}
                />
              );
            })}

            {/* GIANT REFRACTIVE AIR-LOCK FOAM POCKET wedging straight into pulmonary valve like a cork! */}
            <g transform={`translate(0 ${(210 - jamP * 356).toFixed(1)}) scale(${(0.58 + jamP * 0.58).toFixed(3)})`}>
              <AirBubble25D x={0} y={0} r={88 - beatAmp * 0.35} opacity={0.96} />
              {/* Satellite micro-foam bubbles clinging to main air-lock embolus */}
              <AirBubble25D x={-56} y={54} r={24} opacity={0.88} />
              <AirBubble25D x={54} y={48} r={20} opacity={0.85} />
              <AirBubble25D x={-26} y={76} r={14} opacity={0.82} />
              <AirBubble25D x={28} y={-68} r={16} opacity={0.82} />
            </g>

            {/* Unboxed Live EKG Waveform across upper dark band (flatlines on 'kolaps') */}
            <g transform="translate(-380 -388)" opacity={0.86}>
              <polyline
                points={Array.from({ length: 38 })
                  .map((_, i) => {
                    const px = i * 20.5;
                    const ph = (i + f * 0.42) % 10;
                    let py = 0;
                    if (stopP < 0.45) {
                      const amp = 1 - stopP * 2;
                      if (ph > 2 && ph < 3.1) py = -44 * amp;
                      else if (ph >= 3.1 && ph < 4.1) py = 24 * amp;
                    }
                    return `${px.toFixed(1)},${py.toFixed(1)}`;
                  })
                  .join(" ")}
                fill="none"
                stroke={stopP > 0.45 ? "#EF4444" : "#34D399"}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {jamP > 0.6 && (
              <g transform="translate(278 -146)" opacity={clamp((jamP - 0.6) * 2.6, 0, 1)}>
                <line x1={-168} y1={0} x2={-86} y2={0} stroke="#7DD3FC" strokeWidth={2.5} strokeDasharray="6 6" />
                <text x={-72} y={8} fill="#E0F2FE" fontFamily={FONT.mono} fontSize={24} fontWeight={900}> {/* texture */}
                  AIR LOCK
                </text>
              </g>
            )}
          </g>
        </svg>
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={560} depth={1.55} panY={24} zoom={0.08} blur={4}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <circle cx={40} cy={920} r={140} fill="#1A0408" opacity={0.78} />
          <circle cx={1040} cy={920} r={140} fill="#1A0408" opacity={0.78} />
        </svg>
      </DepthPlane>

      {flash > 0.02 && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 44%, rgba(239,68,68,0.52), transparent 72%)", opacity: flash, pointerEvents: "none" }} />
      )}
      <IlustrasiTag />
    </CinemaStage>
  );
};
