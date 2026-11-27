import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(1000px 700px at ${24 + Math.sin(frame / 180) * 3}% 108%, rgba(255,106,0,0.13), transparent 66%),
            radial-gradient(1200px 800px at 88% -10%, rgba(47,88,140,0.22), transparent 64%),
            linear-gradient(180deg, #080c13 0%, #0a0f18 48%, #070a10 100%)
          `,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(120,150,190,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,150,190,0.055) 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
          opacity: 0.5,
          maskImage:
            "radial-gradient(1200px 760px at 50% 45%, black 20%, transparent 78%)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(1400px 900px at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
