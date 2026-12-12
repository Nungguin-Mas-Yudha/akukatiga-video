// Kalimat: "Angin bertekanan bukan mainan, itu peluru tak terlihat! Kirim video ini ke grup anak bengkel dan teknisi pabrikmu, lalu follow AkuKatiga biar makin melek keselamatan kerja!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import { CinemaStage, DepthPlane, FONT, K3Emblem, ShopDustMotes, WorkshopBackdrop25D } from "./parts";

export const ClosingScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fKirim = cue("Kirim");
  const fFollow = cue("AkuKatiga");

  const brandIn = prog(f, start + 6, 22, ease.out);
  const lineExpand = prog(f, fKirim - 6, 22, ease.out);
  const followGlow = prog(f, fFollow - 6, 20, ease.out);
  const spin = ((f - start) * 0.22) % 360;

  return (
    <CinemaStage bg="#081214">
      <DepthPlane f={f} start={start} dur={480} depth={0.28} panX={12} zoom={0.05} blur={4}>
        <WorkshopBackdrop25D cool={true} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(6, 14, 16, 0.74)" }} />
      </DepthPlane>

      <DepthPlane f={f} start={start} dur={480} depth={0.92} zoom={0.03} opacity={brandIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <defs>
            <radialGradient id="ka7-halo" cx="50%" cy="44%" r="42%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.24 + 0.16 * followGlow} />
              <stop offset="100%" stopColor="#081214" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={1080} height={1080} fill="url(#ka7-halo)" />

          <g transform={`translate(540 436) rotate(${spin.toFixed(2)})`}>
            <K3Emblem cx={0} cy={0} r={74} color="#34D399" />
          </g>

          <line
            x1={540 - 220 * lineExpand}
            y1={566}
            x2={540 + 220 * lineExpand}
            y2={566}
            stroke="#34D399"
            strokeWidth={2.5}
            opacity={0.75}
          />

          <text x={540} y={638} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.display} fontSize={52} fontWeight={900} letterSpacing="-0.02em">
            @akukatigaindonesia
          </text>
          <text x={540} y={688} textAnchor="middle" fill="#A7F3D0" fontFamily={FONT.ui} fontSize={26} fontWeight={600} letterSpacing="0.06em"> {/* texture */}
            EDUKASI K3 &amp; KESELAMATAN KERJA
          </text>
        </svg>
      </DepthPlane>

      <ShopDustMotes f={f} count={16} color="#A7F3D0" speedX={-1.0} opacity={0.34} />
    </CinemaStage>
  );
};
