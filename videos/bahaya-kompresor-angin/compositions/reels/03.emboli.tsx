// Kalimat: "Bahaya paling senyap adalah air embolism. Ketika ujung nozzle ditempel dekat kulit atau luka gores mikro, udara bertekanan tinggi menyusup langsung menembus jaringan kulit dan masuk ke pembuluh darah!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { AirBubble25D, CinemaStage, DepthPlane, Erythrocyte25D, FONT, IlustrasiTag, rand } from "./parts";

export const EmboliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fNozzle = cue("nozzle");
  const fMenembus = cue("menembus");
  const fDarah = cue("darah");

  const sceneIn = prog(f, start, 16, ease.out);
  const approachP = prog(f, fNozzle - 10, 22, ease.inOut);
  const pierceP = prog(f, fMenembus - 8, Math.max(24, fDarah - fMenembus + 18), ease.out);

  return (
    <CinemaStage bg="#0D080A">
      {/* LAYER 1: Full-Bleed Organic Biological Cross-Section (Epidermis + Dermis + Adipose Lobules + Crimson Blood Vessel) */}
      <DepthPlane f={f} start={start} dur={580} depth={0.3} panX={-16} zoom={0.055}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka3-epi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6B89C" />
              <stop offset="55%" stopColor="#C98A63" />
              <stop offset="100%" stopColor="#9A5B3E" />
            </linearGradient>
            <linearGradient id="ka3-dermis" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#88313A" />
              <stop offset="55%" stopColor="#5E1B24" />
              <stop offset="100%" stopColor="#2A0A10" />
            </linearGradient>
            <linearGradient id="ka3-vein" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7F1D1D" />
              <stop offset="50%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
          </defs>

          <rect width={1080} height={410} fill="#0D0F14" />
          {/* Organic epidermis strata with micro-cut laceration */}
          <path
            d="M -20,404 Q 260,390 486,404 L 540,446 L 594,404 Q 820,390 1100,404 L 1100,502 L -20,502 Z"
            fill="url(#ka3-epi)"
          />
          <rect x={-20} y={498} width={1120} height={582} fill="url(#ka3-dermis)" />

          {/* Organic Subcutaneous Adipose Lobules & Collagen Fibers */}
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i} opacity={0.18}>
              <ellipse cx={40 + i * 70} cy={556 + (i % 2) * 32} rx={34} ry={21} fill="#F59E0B" stroke="#FDE68A" strokeWidth={1.5} />
            </g>
          ))}

          {/* Deep Crimson Endothelial Blood Vessel Tunnel */}
          <rect x={-20} y={666} width={1120} height={172} fill="url(#ka3-vein)" />
          <line x1={-20} y1={666} x2={1100} y2={666} stroke="#FCA5A5" strokeWidth={5} opacity={0.55} />
          <line x1={-20} y1={838} x2={1100} y2={838} stroke="#FCA5A5" strokeWidth={5} opacity={0.55} />
        </svg>
      </DepthPlane>

      {/* LAYER 2: Tumbling Biconcave Erythrocytes + Blow-Gun Nozzle + Refractive Specular Air-Embolism Bubble Stream */}
      <DepthPlane f={f} start={start} dur={580} depth={0.95} panX={14} zoom={0.06} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <linearGradient id="ka3-nozzle" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="40%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>

          {/* Tumbling Biconcave Discoid Red Blood Cells flowing left-to-right */}
          {Array.from({ length: 18 }).map((_, i) => {
            const rx = ((f * (3.4 + rand(i, 7) * 1.4) + i * 68) % 1160) - 40;
            const ry = 706 + (i % 3) * 42 + Math.sin(f * 0.08 + i * 1.7) * 10;
            return (
              <Erythrocyte25D
                key={i}
                x={rx}
                y={ry}
                scale={0.85 + rand(i, 19) * 0.35}
                rot={Math.sin(f * 0.07 + i) * 28}
                opacity={0.9}
              />
            );
          })}

          {/* Steel Blow-Gun Barrel & Brass Nozzle Tip Descending Near Micro-Cut */}
          <g transform={`translate(540 ${252 + approachP * 108})`}>
            <rect x={-26} y={-240} width={52} height={240} fill="url(#ka3-nozzle)" stroke="#334155" strokeWidth={3} />
            <polygon points="-24,0 24,0 13,44 -13,44" fill="#FACC15" stroke="#854D0E" strokeWidth={3} />
          </g>

          {/* Supersonic Air Needle Piercing Skin & Injecting Refractive Micro-to-Macro Embolism Bubbles */}
          {pierceP > 0.04 && (
            <g opacity={pierceP}>
              <polygon
                points={`532,404 548,404 ${540 + 46 * pierceP},${404 + 340 * pierceP} ${540 - 46 * pierceP},${404 + 340 * pierceP}`}
                fill="rgba(125,211,252,0.44)"
              />
              <line x1={540} y1={404} x2={540} y2={404 + 330 * pierceP} stroke="#E0F2FE" strokeWidth={7} strokeLinecap="round" />

              {Array.from({ length: 18 }).map((_, bi) => {
                const speed = 5.4 + rand(bi, 29) * 3.6;
                const cycle = (f * speed + bi * 34) % 540;
                const bx = 540 + cycle * pierceP;
                const by = 748 + Math.sin(bi * 2.1 + f * 0.14) * 44;
                const br = bi % 3 === 0 ? 18 + (bi % 4) * 4 : 7 + rand(bi, 41) * 8;
                return <AirBubble25D key={bi} x={bx} y={by} r={br} opacity={0.94} />;
              })}
            </g>
          )}

          <text x={52} y={462} fill="#FEF3C7" fontFamily={FONT.mono} fontSize={20} fontWeight={800} opacity={0.78}> {/* texture */}
            KULIT &amp; LUKA MIKRO
          </text>
          <text x={52} y={708} fill="#FECACA" fontFamily={FONT.mono} fontSize={20} fontWeight={800} opacity={0.82}> {/* texture */}
            PEMBULUH DARAH
          </text>
        </svg>
      </DepthPlane>

      {/* LAYER 3: Blurred Foreground Refractive Air Bubbles Racing Across Lens */}
      <DepthPlane f={f} start={start} dur={580} depth={1.55} panX={40} zoom={0.08} blur={2.4}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {pierceP > 0.2 &&
            Array.from({ length: 8 }).map((_, i) => {
              const x = ((f * 9.5 + rand(i, 61) * 1120) % 1160) - 40;
              const y = 670 + rand(i, 73) * 190;
              return <AirBubble25D key={i} x={x} y={y} r={14 + rand(i, 13) * 12} opacity={0.28 * pierceP} />;
            })}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
