import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CLICKS, CURSOR } from "../timeline";

const positionAt = (frame: number) => {
  if (frame <= CURSOR[0].frame) return CURSOR[0];
  if (frame >= CURSOR[CURSOR.length - 1].frame) {
    return CURSOR[CURSOR.length - 1];
  }
  for (let i = 0; i < CURSOR.length - 1; i++) {
    const a = CURSOR[i];
    const b = CURSOR[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        opacity: a.opacity + (b.opacity - a.opacity) * t,
      };
    }
  }
  return CURSOR[CURSOR.length - 1];
};

export const Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  const pos = positionAt(frame);

  const clickDistance = Math.min(...CLICKS.map((c) => Math.abs(frame - c)));
  const press = Math.exp(-Math.pow(clickDistance / 2.6, 2));

  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        opacity: pos.opacity,
        zIndex: 80,
        pointerEvents: "none",
      }}
    >
      {CLICKS.map((click) => {
        const p = (frame - click) / 15;
        if (p < 0 || p > 1) return null;
        const c = positionAt(click);
        return (
          <div
            key={click}
            style={{
              position: "absolute",
              left: c.x - pos.x,
              top: c.y - pos.y,
              width: 10 + p * 44,
              height: 10 + p * 44,
              marginLeft: -(5 + p * 22),
              marginTop: -(5 + p * 22),
              borderRadius: "50%",
              border: `1.5px solid rgba(255,182,72,${0.7 * (1 - p)})`,
              background: `radial-gradient(circle, rgba(255,182,72,${0.22 * (1 - p)}) 0%, transparent 70%)`,
            }}
          />
        );
      })}
      <svg
        width="27"
        height="32"
        viewBox="0 0 27 32"
        style={{
          display: "block",
          transform: `scale(${1 - press * 0.16})`,
          transformOrigin: "2px 2px",
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
        }}
      >
        <path
          d="M3.2 2.2 L3.2 25.4 L9.3 19.6 L13.3 28.8 L17.4 27 L13.5 18.2 L21.8 18.2 Z"
          fill="#f5f8ff"
          stroke="#070b11"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
