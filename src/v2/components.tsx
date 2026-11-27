import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { V2_CLICKS, V2_CURSOR, V2_TOTAL } from "./timeline";
import { dmSans, manrope } from "./fonts";
import { fires, geo } from "../data";

const introScale = 660 / (geo.bounds[3] - geo.bounds[1]);
const introMidLon = (geo.bounds[0] + geo.bounds[2]) / 2;
const introMidLat = (geo.bounds[1] + geo.bounds[3]) / 2;
const introProject = (lon: number, lat: number): [number, number] => [
  960 + (lon - introMidLon) * introScale,
  590 - (lat - introMidLat) * introScale,
];
const introOutline = geo.country.rings
  .map(
    (ring) =>
      `M${ring
        .map(([lon, lat]) =>
          introProject(lon, lat).map((n) => n.toFixed(1)).join(","),
        )
        .join("L")}Z`,
  )
  .join("");
const introDots = fires.bins
  .filter((b) => b[2] >= 6)
  .map(([lon, lat, count]) => {
    const [x, y] = introProject(lon, lat);
    return { x, y, count };
  });

export const NAVY = "#13263f";
export const NAVY_2 = "#1b3552";
export const CREAM = "#f6f3ec";
export const PAPER = "#fffdf8";
export const ORANGE = "#ef5b21";
export const TEAL = "#0c8f87";
export const TEAL_LIGHT = "#d7efea";
export const INK = "#17263a";
export const MUTED = "#68727e";

const FLAME =
  "M12 22c4.4 0 7-3 7-7 0-3-1.5-5.3-4.5-8.5.1 3-1.7 4.3-2.7 5-1-2.7-2.5-5-4.8-7.5.2 4-2 6.2-2 10.5C5 18.7 7.7 22 12 22Z";

export const BrandMark: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <div
    style={{
      width: size,
      height: size,
      display: "grid",
      placeItems: "center",
      background: ORANGE,
      borderRadius: `${size * 0.18}px ${size * 0.42}px ${size * 0.18}px ${size * 0.42}px`,
      transform: "rotate(-4deg)",
      boxShadow: "0 18px 44px rgba(239,91,33,0.22)",
    }}
  >
    <svg
      width={size * 0.52}
      height={size * 0.52}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: "rotate(4deg)" }}
    >
      <path d={FLAME} />
    </svg>
  </div>
);

export const FixedSidebar: React.FC<{ src: string; opacity?: number }> = ({
  src,
  opacity = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: 248,
      height: 1080,
      overflow: "hidden",
      opacity,
      zIndex: 5,
      background: NAVY,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1920,
        height: "auto",
      }}
    />
  </div>
);

export const Screen: React.FC<{
  src: string;
  opacity?: number;
  panY?: number;
  scale?: number;
  originX?: number;
  originY?: number;
}> = ({ src, opacity = 1, panY = 0, scale = 1, originX = 960, originY = 540 }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: CREAM, opacity }}>
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left: 0,
        top: -panY,
        width: 1920,
        height: "auto",
        transform: `scale(${scale})`,
        transformOrigin: `${originX}px ${originY}px`,
      }}
    />
  </AbsoluteFill>
);

export const Caption: React.FC<{
  index: string;
  label: string;
  text: string;
  durationInFrames: number;
}> = ({ index, label, text, durationInFrames }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [3, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const exit = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 306,
        top: 892,
        width: 1120,
        display: "flex",
        gap: 18,
        padding: "17px 24px 18px 20px",
        background: "rgba(19,38,63,0.94)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 10,
        boxShadow: "0 18px 46px rgba(19,38,63,0.22)",
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 16}px)`,
        zIndex: 60,
      }}
    >
      <div
        style={{
          width: 3,
          flex: "0 0 3px",
          borderRadius: 2,
          background: ORANGE,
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
            fontFamily: dmSans,
            fontSize: 10.5,
            fontWeight: 800,
            letterSpacing: 1.9,
            textTransform: "uppercase",
            color: "#8ed4cb",
          }}
        >
          <span style={{ color: ORANGE }}>{index}</span>
          <span style={{ width: 20, height: 1, background: "rgba(255,255,255,0.28)" }} />
          <span>{label}</span>
        </div>
        <div
          style={{
            fontFamily: manrope,
            fontSize: 31,
            fontWeight: 600,
            lineHeight: 1.16,
            letterSpacing: -0.5,
            color: CREAM,
          }}
        >
          {text}
        </div>
      </div>
      <div
        style={{
          marginLeft: "auto",
          alignSelf: "flex-end",
          paddingBottom: 2,
          fontFamily: dmSans,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 1.1,
          color: "rgba(246,243,236,0.5)",
        }}
      >
        {index} / 04
      </div>
    </div>
  );
};

export const ProgressRail: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(1, frame / V2_TOTAL);
  return (
    <div
      style={{
        position: "absolute",
        left: 306,
        right: 64,
        bottom: 22,
        height: 2,
        background: "rgba(19,38,63,0.16)",
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: `${pct * 100}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${TEAL}, ${ORANGE})`,
        }}
      />
    </div>
  );
};

const posAt = (frame: number) => {
  if (frame <= V2_CURSOR[0].frame) return V2_CURSOR[0];
  if (frame >= V2_CURSOR[V2_CURSOR.length - 1].frame) {
    return V2_CURSOR[V2_CURSOR.length - 1];
  }
  for (let i = 0; i < V2_CURSOR.length - 1; i++) {
    const a = V2_CURSOR[i];
    const b = V2_CURSOR[i + 1];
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
  return V2_CURSOR[V2_CURSOR.length - 1];
};

export const Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  const pos = posAt(frame);
  const distance = Math.min(...V2_CLICKS.map((c) => Math.abs(frame - c)));
  const press = Math.exp(-Math.pow(distance / 2.5, 2));

  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        opacity: pos.opacity,
        zIndex: 90,
        pointerEvents: "none",
      }}
    >
      {V2_CLICKS.map((click) => {
        const p = (frame - click) / 14;
        if (p < 0 || p > 1) return null;
        const c = posAt(click);
        return (
          <div
            key={click}
            style={{
              position: "absolute",
              left: c.x - pos.x - (7 + p * 24),
              top: c.y - pos.y - (7 + p * 24),
              width: 14 + p * 48,
              height: 14 + p * 48,
              borderRadius: "50%",
              border: `2px solid rgba(239,91,33,${0.7 * (1 - p)})`,
              background: `radial-gradient(circle, rgba(239,91,33,${0.2 * (1 - p)}) 0%, transparent 70%)`,
            }}
          />
        );
      })}
      <svg
        width="28"
        height="34"
        viewBox="0 0 28 34"
        style={{
          transform: `scale(${1 - press * 0.15})`,
          transformOrigin: "3px 3px",
          filter: "drop-shadow(0 5px 10px rgba(19,38,63,0.35))",
        }}
      >
        <path
          d="M3.4 2.4 L3.4 26.8 L9.8 20.7 L13.9 30.2 L18.2 28.3 L14.1 19.1 L22.8 19.1 Z"
          fill={NAVY}
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const IntroSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mark = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 90 },
  });
  const word = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sub = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badge = interpolate(frame, [30, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lift = interpolate(frame, [58, 86], [0, -1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.7, 0, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${lift}px)`,
        background: CREAM,
        zIndex: 50,
        borderBottom: `4px solid ${ORANGE}`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(19,38,63,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(19,38,63,0.045) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(900px 720px at 50% 54%, black 10%, transparent 76%)",
        }}
      />
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <path
          d={introOutline}
          fill="rgba(12,143,135,0.035)"
          stroke="rgba(19,38,63,0.14)"
          strokeWidth={1.2}
        />
        {introDots.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x}
            cy={dot.y}
            r={dot.count >= 30 ? 2.1 : 1.4}
            fill={dot.count >= 30 ? ORANGE : TEAL}
            opacity={0.16 + Math.min(0.16, dot.count / 260)}
          />
        ))}
      </svg>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(900px 620px at 50% 42%, rgba(239,91,33,0.08), transparent 66%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 226,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: dmSans,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 4,
            color: TEAL,
            opacity: badge,
          }}
        >
          NASA SPACE APPS 2026
        </div>

        <div
          style={{
            marginTop: 30,
            opacity: mark,
            transform: `scale(${0.6 + mark * 0.4})`,
          }}
        >
          <BrandMark size={124} />
        </div>

        <div
          style={{
            marginTop: 28,
            fontFamily: manrope,
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: interpolate(word, [0, 1], [10, -2]),
            lineHeight: 0.95,
            color: NAVY,
            opacity: word,
            transform: `translateY(${(1 - word) * 16}px)`,
          }}
        >
          BurnScan
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: dmSans,
            fontSize: 26,
            fontWeight: 500,
            color: MUTED,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 10}px)`,
          }}
        >
          Cambodia fire activity, made legible.
        </div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: badge,
            transform: `translateY(${(1 - badge) * 8}px)`,
          }}
        >
          <span
            style={{
              padding: "7px 11px",
              borderRadius: 4,
              background: TEAL_LIGHT,
              color: "#08756f",
              fontFamily: dmSans,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1.2,
            }}
          >
            2,737,475 HOTSPOTS
          </span>
          <span
            style={{
              padding: "7px 11px",
              borderRadius: 4,
              background: "#efe3d4",
              color: "#a65323",
              fontFamily: dmSans,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 1.2,
            }}
          >
            MODIS + VIIRS · 2000–2025
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 46,
          fontFamily: dmSans,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: "rgba(23,38,58,0.42)",
        }}
      >
        CAMBODIA HOTSPOT ARCHIVE
      </div>
      <div
        style={{
          position: "absolute",
          right: 64,
          bottom: 46,
          fontFamily: dmSans,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.6,
          color: "rgba(23,38,58,0.42)",
        }}
      >
        NASA FIRMS · 01
      </div>
    </AbsoluteFill>
  );
};

export const OutroSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = interpolate(frame, [0, 20], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const mark = spring({
    frame: frame - 12,
    fps,
    config: { damping: 16, mass: 0.9, stiffness: 80 },
  });
  const text = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const foot = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${rise}px)`,
        background: CREAM,
        zIndex: 80,
        borderTop: `4px solid ${ORANGE}`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(1000px 700px at 50% 46%, rgba(239,91,33,0.08), transparent 66%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 264,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            opacity: mark,
            transform: `scale(${0.7 + mark * 0.3})`,
          }}
        >
          <BrandMark size={104} />
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: manrope,
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: -1.5,
            color: NAVY,
            opacity: text,
            transform: `translateY(${(1 - text) * 14}px)`,
          }}
        >
          BurnScan
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: dmSans,
            fontSize: 27,
            fontWeight: 500,
            color: MUTED,
            opacity: text,
          }}
        >
          Twenty-five years of fire. One clear picture.
        </div>

        <div
          style={{
            marginTop: 38,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: foot,
          }}
        >
          <div
            style={{
              padding: "12px 18px",
              background: NAVY,
              color: CREAM,
              borderRadius: 6,
              fontFamily: dmSans,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.1,
            }}
          >
            NASA SPACE APPS 2026
          </div>
          <div
            style={{
              padding: "12px 18px",
              border: `1px solid rgba(19,38,63,0.16)`,
              color: NAVY,
              borderRadius: 6,
              fontFamily: dmSans,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.1,
            }}
          >
            MODIS + VIIRS · NASA FIRMS
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 92,
          background: NAVY,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
          opacity: foot,
        }}
      >
        <span
          style={{
            fontFamily: dmSans,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            color: "#8ed4cb",
          }}
        >
          CAMBODIA FIRE ACTIVITY EXPLORER
        </span>
        <span
          style={{
            fontFamily: dmSans,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            color: "rgba(246,243,236,0.68)",
          }}
        >
          2,737,475 HOTSPOTS · 2000–2025
        </span>
      </div>
    </AbsoluteFill>
  );
};
