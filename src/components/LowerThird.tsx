import { Easing, interpolate, useCurrentFrame } from "remotion";
import { C } from "../theme";
import { grotesk, mono } from "../fonts";

type Props = {
  index: string;
  label: string;
  text: string;
  durationInFrames: number;
};

export const LowerThird: React.FC<Props> = ({
  index,
  label,
  text,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [4, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const exit = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 92,
        top: 950,
        width: 1450,
        display: "flex",
        alignItems: "stretch",
        gap: 18,
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 14}px)`,
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: 3,
          flex: "0 0 3px",
          borderRadius: 2,
          background: C.accent,
          boxShadow: `0 0 18px ${C.brand}88`,
          transform: `scaleY(${enter})`,
          transformOrigin: "top",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: mono,
            fontSize: 11.5,
            letterSpacing: 2.2,
            color: C.accent,
            textTransform: "uppercase",
          }}
        >
          <span>{index}</span>
          <span style={{ width: 26, height: 1, background: `${C.accent}88` }} />
          <span>{label}</span>
        </div>
        <div
          style={{
            fontFamily: grotesk,
            fontSize: 43,
            fontWeight: 500,
            letterSpacing: -0.9,
            lineHeight: 1.1,
            color: C.text,
          }}
        >
          {text}
        </div>
      </div>
      <div
        style={{
          marginLeft: "auto",
          alignSelf: "flex-end",
          paddingBottom: 5,
          fontFamily: mono,
          fontSize: 11,
          color: C.dim,
          letterSpacing: 1,
        }}
      >
        {index} / 04
      </div>
    </div>
  );
};
