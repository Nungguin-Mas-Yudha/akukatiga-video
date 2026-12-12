// Kalimat: "Harness memang menyelamatkanmu dari jatuh, tapi rencana penyelamatanlah yang menjaga nyawamu! Share video ini ke tim kerja ketinggianmu, dan follow AkuKatiga buat ilmu K3 kritis lainnya!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, FONT, K3Emblem, SkylineBackdrop25D, WindMotes } from "./parts";

export const ClosingScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fShare = cue("Share");
  const fFollow = cue("AkuKatiga");

  const brandIn = prog(f, start + 6, 22, ease.out);
  const lineExpand = prog(f, fShare - 6, 22, ease.out);
  const followGlow = prog(f, fFollow - 6, 20, ease.out);
  const spin = ((f - start) * 0.22) % 360;

  return (
    <CinemaStage bg="#08131B">
      {/* LAYER 1 (Far 2.5D): Softly out-of-focus dawn city skyline symbolizing safe return home */}
      <DepthPlane f={f} start={start} dur={480} depth={0.28} panY={-14} zoom={0.05} blur={4}>
        <SkylineBackdrop25D f={f} start={start} warmth={1} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(6, 15, 22, 0.72)" }} />
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): Pure Unboxed Editorial Cinema Brand Lockup (ZERO fake IG cards or emoji pills!) */}
      <DepthPlane f={f} start={start} dur={480} depth={0.92} zoom={0.03} opacity={brandIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="st7-emHalo" cx="50%" cy="44%" r="42%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.24 + 0.16 * followGlow} />
              <stop offset="100%" stopColor="#08131B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#st7-emHalo)" />

          {/* Crisp Rotating Indonesian K3 Emblem */}
          <g transform={`translate(540 436) rotate(${spin.toFixed(2)})`}>
            <K3Emblem cx={0} cy={0} r={74} color="#34D399" />
          </g>

          {/* Clean Hairline Editorial Divider expanding on 'Share' */}
          <line
            x1={540 - 220 * lineExpand}
            y1={566}
            x2={540 + 220 * lineExpand}
            y2={566}
            stroke="#34D399"
            strokeWidth={2.5}
            opacity={0.75}
          />

          {/* Pure Editorial Wordmark — Zero Boxes, Zero Emojis */}
          <text x={540} y={638} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.display} fontSize={52} fontWeight={900} letterSpacing="-0.02em">
            @akukatigaindonesia
          </text>
          <text x={540} y={688} textAnchor="middle" fill="#A7F3D0" fontFamily={FONT.ui} fontSize={26} fontWeight={600} letterSpacing="0.06em"> {/* texture */}
            EDUKASI K3 &amp; KESELAMATAN KERJA
          </text>
        </svg>
      </DepthPlane>

      <WindMotes f={f} count={18} color="#A7F3D0" opacity={0.35} />
    </CinemaStage>
  );
};
