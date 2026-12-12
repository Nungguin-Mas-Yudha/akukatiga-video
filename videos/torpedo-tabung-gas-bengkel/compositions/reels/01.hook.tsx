// Kalimat: "Pernah lihat tabung oksigen atau gas las di bengkel cuma disandarkan begitu saja ke tembok tanpa rantai pengikat? Jangan pernah remehkan! Begitu tabung baja itu jatuh dan katup lehernya patah, ia berubah jadi torpedo mematikan!"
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

export const HookScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fRantai = cue("rantai");
  const fJatuh = cue("jatuh");
  const fPatah = cue("patah");
  const fTorpedo = cue("torpedo");

  // Unchained cylinder wobbles slightly on "rantai", then tips hard on "jatuh"
  const wobble = prog(f, fRantai - 4, 24, ease.out) * Math.sin(f * 0.55) * 3.2;
  const fall = prog(f, fJatuh - 4, 26, ease.in);
  const shearFlash = prog(f, fPatah - 4, 14, ease.out);
  const jetKick = prog(f, fTorpedo - 6, 22, ease.out);

  const joltX = dampedOsc(f, fPatah, 20, 0.9, 0.12) + dampedOsc(f, fTorpedo, 16, 0.8, 0.13);
  const joltY = dampedOsc(f, fPatah, 18, 0.85, 0.12);

  // Cylinder leans lazily at -7 deg against left brick column, then falls right to 78 deg
  const cylRot = -7 + wobble + fall * 85;
  const cylX = 395 + fall * 95 + jetKick * 120;
  const cylY = 785 - fall * 20;

  return (
    <CinemaStage bg="#110E0D" joltX={joltX} joltY={joltY}>
      {/* Layer 1: Far Indonesian Welding Bay Depth Plane */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={-24} zoom={0.055}>
        <WeldingBayBackdrop25D fireGlow={shearFlash * 0.5 + jetKick * 0.45} />
      </DepthPlane>

      {/* Layer 2: Unchained Leaning O2 Steel Cylinder + Steel Workbench + Toppling Impact */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={-12} zoom={0.08}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {/* Heavy Brick Corner Pillar on Left (zero chain brackets — bare wall!) */}
          <rect x={0} y={140} width={270} height={660} fill="#3B231C" stroke="#1C100D" strokeWidth={4} />
          <g stroke="#1C100D" strokeWidth={3} opacity={0.6}>
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1={0} y1={185 + i * 52} x2={270} y2={185 + i * 52} />
            ))}
          </g>

          {/* Heavy Steel Welding Workbench on Right (sharp steel edge waiting to snap valve!) */}
          <g transform="translate(760 595)">
            <rect x={0} y={0} width={340} height={24} fill="#475569" stroke="#0F172A" strokeWidth={3} />
            <rect x={28} y={24} width={24} height={195} fill="#334155" stroke="#0F172A" strokeWidth={3} />
            <rect x={260} y={24} width={24} height={195} fill="#334155" stroke="#0F172A" strokeWidth={3} />
            {/* Welding vise silhouette on table */}
            <rect x={68} y={-44} width={78} height={44} rx={5} fill="#1E293B" stroke="#64748B" strokeWidth={3} />
          </g>

          {/* Contact shadow beneath cylinder base */}
          <ellipse cx={cylX} cy={796} rx={78 + fall * 110} ry={18} fill="#05070A" opacity={0.68} />

          {/* Tall 60 kg Sky-Blue Oxygen Cylinder tipping over & snapping its brass valve */}
          <SteelGasCylinder25D
            gas="O2"
            x={cylX}
            y={cylY}
            scale={1.06}
            rot={cylRot}
            valveState={shearFlash > 0.3 ? "sheared" : "intact"}
            jetPower={jetKick}
            f={f}
          />

          {/* Impact glint burst at brass valve corner on "patah" */}
          {shearFlash > 0.04 && (
            <g transform="translate(918 618)" opacity={shearFlash * (1 - jetKick * 0.4)}>
              <circle cx={0} cy={0} r={42 + shearFlash * 36} fill="#FEF08A" opacity={0.42} />
              <path d="M -55,0 L 55,0 M 0,-55 L 0,55 M -38,-38 L 38,38 M -38,38 L 38,-38" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
        </svg>
      </DepthPlane>

      {/* Layer 3: Foreground Welding Sparks & Steel Rafter Framing */}
      <DepthPlane f={f} start={start} dur={560} depth={1.6} panX={-44} zoom={0.095} blur={2.4}>
        <WeldingSparks25D f={f} cx={880} cy={610} count={24} intensity={0.3 + 0.7 * shearFlash} />
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          <rect x={-30} y={892} width={1140} height={40} fill="#0F172A" opacity={0.75} />
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
