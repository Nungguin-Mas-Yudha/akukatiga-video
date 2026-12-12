// Kalimat: "Leher katup kuningan adalah titik paling lemah. Jika tabung terguling lalu katupnya patah terbentur lantai, seluruh gas bertekanan menyembur keluar lewat lubang kecil seketika. Hukum Newton ketiga langsung menendang tabung meluncur bagai roket!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  IlustrasiTag,
  SteelGasCylinder25D,
  WeldingBayBackdrop25D,
  WeldingSparks25D,
  dampedOsc,
} from "./parts";

export const RoketScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fTerguling = cue("terguling");
  const fPatah = cue("patah");
  const fMenyembur = cue("menyembur");
  const fRoket = cue("roket");

  const rollFall = prog(f, fTerguling - 6, 26, ease.in);
  const valveBreak = prog(f, fPatah - 4, 16, ease.out);
  const jetBlast = prog(f, fMenyembur - 4, 20, ease.out);
  const rocketLaunch = prog(f, fRoket - 6, 28, ease.in);

  const joltX =
    dampedOsc(f, fPatah, 22, 0.92, 0.11) +
    dampedOsc(f, fMenyembur, 16, 1.1, 0.08) +
    (jetBlast > 0.1 ? Math.sin(f * 2.1) * 7 * jetBlast : 0);
  const joltY =
    dampedOsc(f, fPatah, 24, 0.9, 0.11) +
    (jetBlast > 0.1 ? Math.cos(f * 2.4) * 6 * jetBlast : 0);

  // Cylinder tips down onto concrete corner so its sheared neck points LEFT, then rockets RIGHT!
  const cylRot = -26 - rollFall * 64; // ends at -90 deg (neck pointing left, flat bottom pointing right!)
  const cylX = 630 - rollFall * 45 + rocketLaunch * 560;
  const cylY = 768 - rollFall * 155;

  // Sheared brass valve piece tumbling violently off to upper-left on "patah"
  const scrapX = 148 - valveBreak * 110;
  const scrapY = 580 - valveBreak * 190 + valveBreak * valveBreak * 120;
  const scrapRot = valveBreak * 390;

  return (
    <CinemaStage bg="#100D0C" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Welding Bay Backdrop */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-32} zoom={0.06}>
        <WeldingBayBackdrop25D fireGlow={jetBlast * 0.4} />
      </DepthPlane>

      {/* Layer 2: Horizontal Concrete Floor Impact -> Sheared Brass Valve -> Newton 3rd-Law Rocket Launch */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-18} zoom={0.075}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {/* Concrete Curb / Workshop Step that shears the brass neck */}
          <rect x={0} y={672} width={225} height={110} fill="#44403C" stroke="#1C1917" strokeWidth={4} />
          <line x1={225} y1={672} x2={225} y2={782} stroke="#78716C" strokeWidth={4} />

          {/* Shockwave dust puff on concrete floor impact */}
          {valveBreak > 0.05 && (
            <ellipse
              cx={225}
              cy={672}
              rx={44 + valveBreak * 140}
              ry={18 + valveBreak * 48}
              fill="#D6D3D1"
              opacity={(1 - valveBreak * 0.72) * 0.45}
            />
          )}

          {/* High-Pressure O2 Cylinder: Sheared Neck Blasting Left -> Launching Cylinder Right! */}
          <SteelGasCylinder25D
            gas="O2"
            x={cylX}
            y={cylY}
            scale={1.06}
            rot={cylRot}
            valveState={valveBreak > 0.15 ? "sheared" : "intact"}
            jetPower={jetBlast}
            f={f}
          />

          {/* Sheared Brass Valve Piece Tumbling Through Air */}
          {valveBreak > 0.15 && (
            <g transform={`translate(${scrapX.toFixed(1)} ${scrapY.toFixed(1)}) rotate(${scrapRot.toFixed(1)})`}>
              <rect x={-14} y={-24} width={28} height={36} fill="#F59E0B" stroke="#451A03" strokeWidth={2.5} />
              <rect x={-26} y={-34} width={52} height={12} rx={5} fill="#1E293B" stroke="#94A3B8" strokeWidth={2} />
            </g>
          )}

          {/* Subtle Action-Reaction Force Vectors (Jet Left <- | -> Rocket Thrust Right) on "menyembur" / "roket" */}
          {jetBlast > 0.15 && (
            <g opacity={jetBlast * (1 - rocketLaunch * 0.55)}>
              {/* Leftward gas exhaust vector */}
              <line x1={320} y1={462} x2={125} y2={462} stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" />
              <polyline points="154,442 122,462 154,482" fill="none" stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
              {/* Rightward Newton 3rd-law thrust vector */}
              <line x1={560} y1={462} x2={815} y2={462} stroke="#F59E0B" strokeWidth={8} strokeLinecap="round" />
              <polyline points="784,440 818,462 784,484" fill="none" stroke="#F59E0B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Foreground Supersonic Sparks & Concrete Chips */}
      <DepthPlane f={f} start={start} dur={560} depth={1.65} panX={-54} zoom={0.1} blur={2.6}>
        <WeldingSparks25D f={f} cx={240} cy={610} count={32} intensity={0.25 + 0.75 * jetBlast} debris={true} />
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
