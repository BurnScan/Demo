import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C } from "../theme";
import { grotesk, mono } from "../fonts";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({
    frame: frame - 1,
    fps,
    config: { damping: 16, mass: 0.9, stiffness: 80 },
  });
  const textIn = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillIn = interpolate(frame, [24, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glow = 0.55 + Math.sin(frame / 22) * 0.12;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(1100px 740px at 50% 50%, rgba(255,106,0,0.14), transparent 66%)",
        zIndex: 30,
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,10,16,0.55) 0%, rgba(7,10,16,0.8) 60%, rgba(7,10,16,0.92) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 240,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -42,
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: `1px solid rgba(255,182,72,${0.14 * glow})`,
            boxShadow: `0 0 80px rgba(255,106,0,${0.12 * glow}), inset 0 0 80px rgba(255,106,0,${0.08 * glow})`,
            transform: `scale(${0.8 + logoIn * 0.2})`,
          }}
        />
        <div
          style={{
            opacity: logoIn,
            transform: `scale(${0.7 + logoIn * 0.3})`,
            filter: "drop-shadow(0 24px 55px rgba(255,106,0,0.4))",
          }}
        >
          <Img
            src={staticFile("logo.jpg")}
            style={{
              width: 124,
              height: 124,
              borderRadius: 28,
              objectFit: "cover",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.14), 0 18px 60px rgba(255,106,0,0.35)",
            }}
          />
        </div>

        <div
          style={{
            marginTop: 28,
            fontFamily: grotesk,
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: C.text,
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 16}px)`,
          }}
        >
          BURNSCAN
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: grotesk,
            fontSize: 28,
            fontWeight: 500,
            color: "#c7d2e2",
            opacity: textIn,
            transform: `translateY(${(1 - textIn) * 12}px)`,
          }}
        >
          Twenty-five years of fire. One clear picture.
        </div>

        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: pillIn,
            transform: `translateY(${(1 - pillIn) * 12}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              height: 46,
              padding: "0 20px",
              borderRadius: 999,
              background: "rgba(26,35,51,0.92)",
              border: `1px solid ${C.line}`,
              boxShadow: "0 18px 45px rgba(0,0,0,0.45)",
            }}
          >
            <svg width="12" height="14" viewBox="0 0 10 12" fill="none">
              <rect x="1.2" y="5.2" width="7.6" height="6" rx="1.4" stroke={C.okay} strokeWidth="1.1" />
              <path d="M3 5V3.6a2 2 0 1 1 4 0V5" stroke={C.okay} strokeWidth="1.1" />
            </svg>
            <span
              style={{
                fontFamily: mono,
                fontSize: 16,
                color: C.text,
                letterSpacing: 0.3,
              }}
            >
              burnscan.app
            </span>
          </div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 11,
              letterSpacing: 1.6,
              color: C.accent,
            }}
          >
            NASA SPACE APPS 2026
          </div>
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: mono,
            fontSize: 10.5,
            letterSpacing: 1.2,
            color: C.muted,
            opacity: pillIn * 0.9,
          }}
        >
          Harmonization of MODIS and VIIRS Hot Spots · Data: NASA FIRMS
        </div>
      </div>
    </AbsoluteFill>
  );
};
