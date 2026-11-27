import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fires, geo } from "../data";
import { C } from "../theme";
import { grotesk, mono } from "../fonts";

const W = 1920;
const H = 1080;
const bounds = geo.bounds;
const scale = 690 / (bounds[3] - bounds[1]);
const midLon = (bounds[0] + bounds[2]) / 2;
const midLat = (bounds[1] + bounds[3]) / 2;

const project = (lon: number, lat: number): [number, number] => [
  960 + (lon - midLon) * scale,
  560 - (lat - midLat) * scale,
];

const outline = geo.country.rings
  .map(
    (ring) =>
      `M${ring
        .map(([lon, lat]) => project(lon, lat).map((n) => n.toFixed(1)).join(","))
        .join("L")}Z`,
  )
  .join("");

const fireDots = fires.bins
  .filter((b) => b[2] >= 8)
  .map(([lon, lat, count]) => {
    const [x, y] = project(lon, lat);
    return { x, y, count };
  });

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({
    frame: frame - 8,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 90 },
  });
  const wordIn = interpolate(frame, [22, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagIn = interpolate(frame, [40, 64], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelIn = interpolate(frame, [56, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(frame, [148, 208], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(frame, [148, 214], [0, -26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: exit, transform: `translateY(${rise}px)`, zIndex: 2 }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(900px 620px at 50% 46%, rgba(255,106,0,0.1), transparent 65%)",
        }}
      />

      <svg
        width={W}
        height={H}
        style={{ position: "absolute", inset: 0 }}
        viewBox={`0 0 ${W} ${H}`}
      >
        <path
          d={outline}
          fill="rgba(14,24,36,0.6)"
          stroke="rgba(255,182,72,0.2)"
          strokeWidth={1.3}
          opacity={interpolate(frame, [0, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        {fireDots.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x}
            cy={dot.y}
            r={dot.count >= 30 ? 2.3 : 1.6}
            fill={dot.count >= 30 ? "#ff7a18" : "#ffb648"}
            opacity={
              0.1 +
              Math.min(0.32, dot.count / 180) +
              Math.sin(frame / 14 + i) * 0.03
            }
          />
        ))}
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            marginTop: 214,
            fontFamily: mono,
            fontSize: 12,
            letterSpacing: 4.5,
            color: C.accent,
            opacity: labelIn,
          }}
        >
          NASA SPACE APPS 2026
        </div>

        <div
          style={{
            marginTop: 30,
            opacity: logoIn,
            transform: `scale(${0.55 + logoIn * 0.45})`,
            filter: "drop-shadow(0 28px 60px rgba(255,106,0,0.36))",
          }}
        >
          <Img
            src={staticFile("logo.jpg")}
            style={{
              width: 154,
              height: 154,
              borderRadius: 34,
              objectFit: "cover",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.14), 0 22px 70px rgba(255,106,0,0.34)",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 34,
            fontFamily: grotesk,
            fontSize: 116,
            fontWeight: 700,
            letterSpacing: interpolate(wordIn, [0, 1], [14, 1.5]),
            lineHeight: 0.95,
            color: C.text,
            opacity: wordIn,
            transform: `translateY(${(1 - wordIn) * 18}px)`,
            textShadow: "0 18px 60px rgba(0,0,0,0.45)",
          }}
        >
          BURNSCAN
        </div>

        <div
          style={{
            marginTop: 10,
            height: 1,
            width: 520 * tagIn,
            background:
              "linear-gradient(90deg, transparent, rgba(255,182,72,0.8), transparent)",
          }}
        />

        <div
          style={{
            marginTop: 22,
            fontFamily: grotesk,
            fontSize: 32,
            fontWeight: 500,
            letterSpacing: 0.2,
            color: "#c7d2e2",
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 12}px)`,
          }}
        >
          Twenty-five years of fire. One clear picture.
        </div>

        <div
          style={{
            marginTop: 18,
            display: "flex",
            gap: 8,
            opacity: tagIn * 0.9,
            fontFamily: mono,
            fontSize: 10.5,
            letterSpacing: 1.4,
            color: C.muted,
          }}
        >
          <span>MODIS</span>
          <span style={{ color: C.dim }}>+</span>
          <span>VIIRS</span>
          <span style={{ color: C.dim }}>·</span>
          <span>CAMBODIA</span>
          <span style={{ color: C.dim }}>·</span>
          <span>2000–2026</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
