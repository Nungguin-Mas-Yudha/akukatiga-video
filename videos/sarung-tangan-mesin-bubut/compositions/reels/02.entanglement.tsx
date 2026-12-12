// Kalimat: "Inilah paradoks bahaya lilitan atau entanglement. Mesin bubut berputar hingga seribu lima ratus RPM dengan torsi motor listrik yang mampu memotong baja padat. Sekali satu helai benang sarung tangan tersangkut, kainnya tidak akan robek!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  IlustrasiTag,
  MachineShopBackdrop25D,
  MetalSparksField,
  clamp,
  dampedOsc,
} from "./parts";

export const EntanglementScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fRpm = cue("RPM");
  const fBenang = cue("benang");
  const fTersangkut = cue("tersangkut");
  const fRobek = cue("robek");

  const spinRate = 0.6 + 0.8 * prog(f, fRpm - 6, 20, ease.out);
  const threadReach = prog(f, fBenang - 8, 22, ease.out);
  const snagged = prog(f, fTersangkut - 4, 24, ease.inOut);
  const yankHard = prog(f, fRobek - 6, 22, ease.out);

  const joltX = dampedOsc(f, fTersangkut, 18, 0.9, 0.12) + dampedOsc(f, fRobek, 14, 0.75, 0.13);
  const joltY = dampedOsc(f, fTersangkut, 16, 0.85, 0.12);

  // Macro rotating shaft stripe phase
  const rotY = (f * 34 * spinRate) % 90;
  // Number of wound fabric wraps building rapidly around steel shaft after snag
  const wrapCount = Math.floor(snagged * 5 + yankHard * 4);
  // Glove being yanked downward toward shaft surface
  const gloveDropY = snagged * 96 + yankHard * 54;

  return (
    <CinemaStage bg="#0A0E14" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Machine Shop Backdrop */}
      <DepthPlane f={f} start={start} dur={560} depth={0.22} panX={18} zoom={0.05}>
        <MachineShopBackdrop25D alarmTint={snagged * 0.7} />
      </DepthPlane>

      {/* Layer 2: Extreme 2.5D Macro of Spinning Steel Shaft Snagging One Cotton Thread */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={8} zoom={0.09}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="mb2-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="16%" stopColor="#F8FAFC" />
              <stop offset="44%" stopColor="#94A3B8" />
              <stop offset="76%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="mb2-glove" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>

          {/* Giant Macro Horizontal Spinning Machined Steel Shaft */}
          <rect x={-40} y={545} width={1160} height={265} fill="url(#mb2-shaft)" stroke="#0F172A" strokeWidth={4} />

          {/* Moving vertical lathe turning grooves & motion streaks */}
          {Array.from({ length: 14 }).map((_, i) => {
            const x = i * 84;
            return <line key={i} x1={x} y1={548} x2={x} y2={808} stroke="#1E293B" strokeWidth={2} opacity={0.28} />;
          })}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = 556 + ((rotY + i * 54) % 240);
            return (
              <line
                key={i}
                x1={-20}
                y1={y}
                x2={1100}
                y2={y}
                stroke="#FFFFFF"
                strokeWidth={i % 2 === 0 ? 5 : 2.5}
                opacity={0.26}
              />
            );
          })}

          {/* Sharp Microscopic Steel Burr / Keyway Catch on Shaft */}
          <polygon
            points={`505,${556 + (rotY % 18)} 532,${530 + (rotY % 12)} 558,${556 + (rotY % 18)}`}
            fill="#E2E8F0"
            stroke="#0F172A"
            strokeWidth={3}
          />

          {/* Tightly Winding White Cotton Fabric Bands Coiling Around Steel Shaft on "tersangkut" */}
          {Array.from({ length: wrapCount }).map((_, i) => {
            const wx = 486 + (i - 3) * 28;
            const tight = clamp(snagged * 1.4 - i * 0.08, 0, 1);
            return (
              <path
                key={i}
                d={`M ${wx},542 C ${wx + 18},595 ${wx + 24},740 ${wx + 12},814`}
                fill="none"
                stroke={i % 2 === 0 ? "#F8FAFC" : "#CBD5E1"}
                strokeWidth={14 * tight}
                strokeLinecap="round"
                opacity={0.94}
              />
            );
          })}

          {/* Macro Anatomically Sculpted 5-Fingered Knitted Cotton Glove Pulled Inward (Natural Wrist, Arched Knuckles & Staggered Fingers!) */}
          <g transform={`translate(0 ${gloveDropY.toFixed(1)})`}>
            {/* Stretched taut weave threads snagging from middle fingertip onto steel burr */}
            <path
              d={`M 526,386 C 528,442 529,${488 + snagged * 48} 530,${544 - gloveDropY}`}
              fill="none"
              stroke="#F8FAFC"
              strokeWidth={4 + snagged * 9}
              strokeLinecap="round"
              opacity={threadReach}
            />
            {snagged > 0.1 && (
              <path
                d={`M 548,382 C 544,440 538,${492 + snagged * 48} 534,${544 - gloveDropY}`}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth={5 + yankHard * 7}
                strokeLinecap="round"
              />
            )}

            {/* Coverall sleeve & ribbed wrist cuff tapering cleanly into hand */}
            <path d="M 456,-40 L 654,-40 L 634,82 L 456,86 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth={4} />
            <path d="M 452,74 C 508,68 576,66 638,74 L 642,126 C 578,118 508,120 448,128 Z" fill="#E2E8F0" stroke="#334155" strokeWidth={3.5} />
            <g stroke="#94A3B8" strokeWidth={2.5} opacity={0.65}>
              {[476, 502, 528, 554, 580, 606].map((rx) => (
                <line key={rx} x1={rx} y1={74} x2={rx - 2} y2={122} />
              ))}
            </g>

            {/* Anatomically Contoured 5-Fingered Knitted Hand (Arched Metacarpals: Pinky -> Ring -> Longest Middle -> Index -> Opposable Thumb!) */}
            <path
              d="M 450,124
                 C 506,116 576,116 636,124
                 C 654,154 674,178 696,204
                 C 718,226 734,244 724,264
                 C 714,280 688,274 668,250
                 C 652,232 638,218 626,210
                 C 626,256 626,308 622,344
                 C 618,370 582,370 580,342
                 C 578,308 576,268 572,240
                 C 568,288 564,344 558,380
                 C 554,406 514,406 512,378
                 C 508,342 506,290 502,244
                 C 496,286 488,334 480,364
                 C 474,388 438,386 438,358
                 C 438,326 440,282 438,244
                 C 428,278 416,312 406,334
                 C 396,354 364,348 368,322
                 C 374,288 386,244 402,202
                 C 418,166 434,142 450,124 Z"
              fill="url(#mb2-glove)"
              stroke="#334155"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {/* Organic woven cotton contour lines & phalanx knuckle creases */}
            <g stroke="#64748B" strokeWidth={2} fill="none" opacity={0.34}>
              <path d="M 436,162 Q 536,150 644,164" />
              <path d="M 418,196 Q 532,182 652,200" />
              <path d="M 404,228 Q 528,218 624,228" />
              <path d="M 476,124 C 464,166 452,204 446,242" />
              <path d="M 526,120 C 522,164 516,204 512,242" />
              <path d="M 578,120 C 578,162 576,202 574,238" />
              {/* Knuckle creases on each finger */}
              <path d="M 380,294 Q 392,290 404,295 M 448,314 Q 464,310 478,316 M 518,326 Q 536,322 554,328 M 586,298 Q 602,294 616,300" stroke="#475569" strokeWidth={2.5} opacity={0.6} />
            </g>
          </g>

          {/* Snag Contact Spark Glow */}
          {snagged > 0.05 && (
            <circle
              cx={530}
              cy={546}
              r={26 + Math.sin(f * 1.4) * 8 + yankHard * 18}
              fill="#F59E0B"
              opacity={0.45 * snagged}
            />
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Foreground Passing Steel Swarf & Sparks */}
      <DepthPlane f={f} start={start} dur={560} depth={1.62} panX={34} zoom={0.1} blur={2.6}>
        <MetalSparksField f={f} cx={530} cy={550} count={26} intensity={0.35 + 0.65 * snagged} hot={true} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
