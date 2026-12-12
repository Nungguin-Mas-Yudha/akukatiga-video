// Kalimat: "Standar K3 tabung bertekanan sangat sederhana tapi menjaga nyawa: selalu ikat berdiri dengan dua rantai baja atas dan bawah, pasang tutup pelindung katup saat dipindah, dan pisahkan oksigen dari gas bakar minimal enam meter!"
import React from "react";
import { useScene, prog, ease } from "../../../../engine/full-visual/src/engine";
import {
  CinemaStage,
  DepthPlane,
  FONT,
  IlustrasiTag,
  SteelGasCylinder25D,
  WeldingBayBackdrop25D,
} from "./parts";

export const KendaliScene: React.FC = () => {
  const { f, scene, cue } = useScene();
  const start = scene.from;
  const fRantai = cue("rantai");
  const fKatup = cue("katup");
  const fOksigen = cue("oksigen");
  const fMeter = cue("meter");

  // Dual steel chains snap taut around cylinders on "rantai"
  const chainsLock = prog(f, fRantai - 6, 22, ease.out);
  // Green steel valve protector caps thread down onto necks on "katup"
  const capOn = prog(f, fKatup - 6, 20, ease.out);
  // Cylinders slide apart to opposite sides of fire-partition wall on "oksigen" / "meter"
  const separate = prog(f, fOksigen - 6, 28, ease.inOut);
  const showDist = prog(f, fMeter - 6, 18, ease.out);

  const leftX = 325 - separate * 95;
  const rightX = 755 + separate * 95;

  return (
    <CinemaStage bg="#0E1C22">
      {/* Layer 1: Bright Crisp Safe Outdoor/Bay K3 Cylinder Storage Yard */}
      <DepthPlane f={f} start={start} dur={560} depth={0.24} panX={16} zoom={0.055}>
        <WeldingBayBackdrop25D safeDaylight={true} />
      </DepthPlane>

      {/* Layer 2: Dual-Chained O2 & C2H2 Racks + Steel Valve Caps + Brick Fire Wall + 6m Floor Line */}
      <DepthPlane f={f} start={start} dur={560} depth={0.94} panX={8} zoom={0.06}>
        <svg width={1080} height={1080} viewBox="0 0 1080 1080">
          {/* Heavy Steel Rack Back-Posts behind Left & Right Cylinders */}
          <g fill="#334155" stroke="#0F172A" strokeWidth={3}>
            <rect x={leftX - 88} y={325} width={22} height={465} rx={4} />
            <rect x={leftX + 66} y={325} width={22} height={465} rx={4} />
            <rect x={rightX - 88} y={325} width={22} height={465} rx={4} />
            <rect x={rightX + 66} y={325} width={22} height={465} rx={4} />
          </g>

          {/* Center Red-Brick Non-Combustible Fire Partition Wall rising smoothly on separation */}
          <g opacity={separate}>
            <rect x={496} y={240 + (1 - separate) * 140} width={88} height={548} fill="#7C2D12" stroke="#1C1917" strokeWidth={4} />
            <g stroke="#292524" strokeWidth={3} opacity={0.55}>
              {[290, 350, 410, 470, 530, 590, 650, 710].map((wy) => (
                <line key={wy} x1={496} y1={wy} x2={584} y2={wy} />
              ))}
            </g>
          </g>

          {/* Left Sky-Blue O2 Cylinder + Right Maroon C2H2 Cylinder (capped on "katup") */}
          <SteelGasCylinder25D
            gas="O2"
            x={leftX}
            y={786}
            scale={0.96}
            rot={0}
            valveState={capOn > 0.35 ? "capped" : "intact"}
            f={f}
          />
          <SteelGasCylinder25D
            gas="C2H2"
            x={rightX}
            y={786}
            scale={0.92}
            rot={0}
            valveState={capOn > 0.35 ? "capped" : "intact"}
            f={f}
          />

          {/* Dual Galvanized Steel Safety Chains (Upper 2/3 & Lower 1/3) latching tight on "rantai" */}
          {chainsLock > 0.04 &&
            [leftX, rightX].map((cx, ci) => (
              <g key={ci} opacity={chainsLock}>
                {[495, 650].map((cy, ri) => (
                  <g key={ri}>
                    {/* Individual chain links */}
                    {Array.from({ length: 8 }).map((_, li) => (
                      <rect
                        key={li}
                        x={cx - 78 + li * 20}
                        y={cy - 7}
                        width={22}
                        height={14}
                        rx={6}
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth={4.5}
                      />
                    ))}
                    {/* Green steel snap-hook latch */}
                    <circle cx={cx + 76} cy={cy} r={10} fill="#10B981" stroke="#064E3B" strokeWidth={2.5} />
                  </g>
                ))}
              </g>
            ))}

          {/* Green Protective Cap Highlight Ring pulsing gently on "katup" */}
          {capOn > 0.2 && (
            <g opacity={capOn * 0.85}>
              <circle cx={leftX} cy={316} r={44} fill="none" stroke="#34D399" strokeWidth={4} strokeDasharray="8 6" />
              <circle cx={rightX} cy={334} r={44} fill="none" stroke="#34D399" strokeWidth={4} strokeDasharray="8 6" />
            </g>
          )}

          {/* Painted Industrial Floor Distance Marker: MIN. 6 METER — revealed ONLY on "meter" */}
          {showDist > 0.04 && (
            <g opacity={showDist}>
              <line x1={leftX + 76} y1={855} x2={rightX - 76} y2={855} stroke="#FACC15" strokeWidth={6} strokeDasharray="16 10" />
              <polyline points={`${leftX + 98},838 ${leftX + 72},855 ${leftX + 98},872`} fill="none" stroke="#FACC15" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={`${rightX - 98},838 ${rightX - 72},855 ${rightX - 98},872`} fill="none" stroke="#FACC15" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <text
                x={540}
                y={840}
                textAnchor="middle"
                fill="#FEF08A"
                fontFamily={FONT.mono}
                fontSize={44}
                fontWeight={900}
                style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.9))" }}
              >
                MIN. 6 METER
              </text>
            </g>
          )}
        </svg>
      </DepthPlane>

      <IlustrasiTag />
    </CinemaStage>
  );
};
