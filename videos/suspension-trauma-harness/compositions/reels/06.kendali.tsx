// Kalimat: "Wajib punya rencana penyelamatan di bawah sepuluh menit sebelum kerja di ketinggian! Pasang trauma relief strap di pinggang harness supaya pekerja bisa berdiri memompa otot kaki sambil menunggu tim evakuasi tiba."
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  SkylineBackdrop25D,
  SuspendedWorker25D,
  WindMotes,
  clamp,
} from "./parts";

export const KendaliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fMenit = cue("menit");
  const fStrap = cue("strap");
  const fBerdiri = cue("berdiri");
  const fEvakuasi = cue("evakuasi");

  const sceneIn = prog(f, start, 16, ease.out);
  const timerP = prog(f, fMenit - 8, 22, ease.out);
  const strapP = prog(f, fStrap - 8, 24, ease.out);
  const standP = prog(f, fBerdiri - 8, 28, ease.inOut);
  const rescueRopeP = prog(f, fEvakuasi - 10, 28, ease.out);

  const sway = Math.sin((f - start) * 0.032) * 2.2;

  return (
    <CinemaStage bg="#0D2234">
      {/* LAYER 1 (Far 2.5D): Crisp Morning Daylight Skyscraper Skyline */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-16} panY={-10} zoom={0.05}>
        <SkylineBackdrop25D f={f} start={start} warmth={1} />
      </DepthPlane>

      {/* LAYER 2 (Hero Midground 2.5D): High-Altitude Beam + Worker Deploying Trauma Relief Foot-Loop & Standing Upright + Rescue Line Descending */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={10} panY={-14} zoom={0.065} opacity={sceneIn}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {/* Overhead Steel Construction Beam */}
          <g transform="translate(0 184)">
            <rect x={-40} y={0} width={1160} height={22} fill="#94A3B8" />
            <rect x={-40} y={22} width={1160} height={44} fill="#334155" />
            <rect x={-40} y={66} width={1160} height={18} fill="#1E293B" />
          </g>

          {/* Main Safety Anchor & Lanyard */}
          <rect x={516} y={178} width={48} height={114} rx={8} fill="#10B981" stroke="#064E3B" strokeWidth={3} />
          <line x1={540} y1={296} x2={540} y2={428} stroke="#FACC15" strokeWidth={11} strokeLinecap="round" />

          {/* Secondary Rescue Winch Rope descending from top-right on 'evakuasi'! */}
          {rescueRopeP > 0.04 && (
            <g opacity={rescueRopeP}>
              <line x1={748} y1={184} x2={748} y2={184 + rescueRopeP * 380} stroke="#E2E8F0" strokeWidth={10} strokeDasharray="16 8" />
              {/* Heavy steel rescue carabiner hook */}
              <g transform={`translate(748 ${184 + rescueRopeP * 380})`}>
                <path d="M 0,0 L 0,24 C 0,44 26,44 26,24 C 26,12 16,6 8,10" fill="none" stroke="#34D399" strokeWidth={8} strokeLinecap="round" />
              </g>
            </g>
          )}

          {/* Worker Standing Firmly in Deployed Yellow/Emerald Trauma Relief Strap! */}
          <SuspendedWorker25D
            x={540}
            y={566}
            scale={1.2}
            swayDeg={sway}
            headSlump={0}
            legPool={clamp(0.45 - standP * 0.45, 0, 0.45)}
            reliefLoop={clamp(strapP * 0.45 + standP * 0.55, 0, 1)}
          />

          {/* Subtle Upward Emerald Calf-Pump Circulation Arrows when standing on 'berdiri' */}
          {standP > 0.2 && (
            <g opacity={clamp((standP - 0.2) * 1.6, 0, 0.9)}>
              {[430, 650].map((ax, idx) => (
                <g key={idx} transform={`translate(${ax} 724)`}>
                  {[0, 1].map((ai) => {
                    const shift = (f * 2.4 + ai * 48) % 96;
                    return (
                      <g key={ai} transform={`translate(0 ${48 - shift})`} opacity={clamp(1 - shift / 96, 0.15, 0.95)}>
                        <line x1={0} y1={14} x2={0} y2={-12} stroke="#34D399" strokeWidth={5} strokeLinecap="round" />
                        <polygon points="0,-22 -9,-8 9,-8" fill="#34D399" />
                      </g>
                    );
                  })}
                </g>
              ))}
            </g>
          )}

          {/* Minimal unboxed diegetic callout for <10 MIN rescue plan (left) & Relief Strap (right) */}
          {timerP > 0.1 && (
            <g transform="translate(238 394)" opacity={timerP}>
              <text x={0} y={-14} textAnchor="middle" fill="#A7F3D0" fontFamily={FONT.mono} fontSize={20} fontWeight={800} letterSpacing="0.12em"> {/* texture */}
                TARGET EVAKUASI
              </text>
              <text x={0} y={40} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT.mono} fontSize={54} fontWeight={900}>
                &lt; 10 MENIT
              </text>
            </g>
          )}

          {strapP > 0.2 && (
            <g transform="translate(822 798)" opacity={strapP}>
              <line x1={-188} y1={-4} x2={-104} y2={-4} stroke="#FACC15" strokeWidth={2.5} strokeDasharray="6 6" />
              <text x={-90} y={-8} fill="#FEF08A" fontFamily={FONT.display} fontSize={26} fontWeight={900}> {/* texture */}
                Trauma Relief
              </text>
              <text x={-90} y={24} fill="#CBD5E1" fontFamily={FONT.ui} fontSize={20} fontWeight={600}> {/* texture */}
                Pijakan otot kaki
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* LAYER 3 (Close Foreground 2.5D): Blurred steel girder edge framing right corner */}
      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={-30} zoom={0.08} blur={3}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={988} y={60} width={120} height={960} fill="#071019" opacity={0.82} />
        </svg>
      </DepthPlane>

      <WindMotes f={f} count={20} color="#E0F2FE" opacity={0.4} />
      <IlustrasiTag />
    </CinemaStage>
  );
};
