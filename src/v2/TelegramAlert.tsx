import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { dmSans, manrope } from "./fonts";
import { CREAM, ORANGE, TEAL } from "./components";

const TELEGRAM = "#229ED9";
const CARD = "#17212b";
const BUBBLE = "#1e2c3a";

const PaperPlane: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.5 3.5 2.8 10.9l6.1 2.1 2.2 6.1 3.2-4.6 4.5 2.3 2.7-13.3Z" />
    <path d="m8.9 13 6.9-5.1" />
  </svg>
);

const Pin: React.FC = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke={ORANGE}
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

const Verified: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={TELEGRAM}>
    <path d="m12 1.8 2.6 2 3.3-.3 1.2 3.1 2.8 1.8-1 3.2 1 3.2-2.8 1.8-1.2 3.1-3.3-.3-2.6 2-2.6-2-3.3.3-1.2-3.1L2.1 15l1-3.2-1-3.2 2.8-1.8 1.2-3.1 3.3.3 2.6-2Z" />
    <path
      d="m8.3 11.8 2.4 2.4 5-5"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Ripple: React.FC<{
  x: number;
  y: number;
  phase: number;
  opacity: number;
}> = ({ x, y, phase, opacity }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 24 + phase * 128,
      height: 24 + phase * 128,
      marginLeft: -(24 + phase * 128) / 2,
      marginTop: -(24 + phase * 128) / 2,
      borderRadius: "50%",
      border: `2px solid rgba(239,91,33,${0.62 * (1 - phase) * opacity})`,
      background: `radial-gradient(circle, rgba(239,91,33,${0.14 * (1 - phase) * opacity}) 0%, transparent 68%)`,
    }}
  />
);

export const TelegramAlert: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({
    frame: frame - 7,
    fps,
    config: { damping: 17, mass: 0.85, stiffness: 118 },
  });
  const cardIn = interpolate(frame, [7, 17], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const out = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const ringOpacity = interpolate(frame, [2, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const first = ((frame - 4 + 88) % 44) / 44;
  const second = ((frame - 26 + 88) % 44) / 44;
  const live = 0.55 + 0.45 * Math.sin(frame / 4.2);

  const appear = (start: number) =>
    interpolate(frame, [start, start + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });

  return (
    <AbsoluteFill style={{ zIndex: 70, pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: "rgba(9,20,34,0.18)",
          opacity: cardIn * out,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(1100px 720px at 78% 26%, rgba(19,38,63,0.28), transparent 62%)",
          opacity: cardIn * out,
        }}
      />

      <div style={{ position: "absolute", inset: 0, opacity: ringOpacity * out }}>
        <Ripple x={1050} y={368} phase={first} opacity={1} />
        <Ripple x={1050} y={368} phase={second} opacity={0.8} />
        <div
          style={{
            position: "absolute",
            left: 1050,
            top: 368,
            width: 12,
            height: 12,
            marginLeft: -6,
            marginTop: -6,
            borderRadius: "50%",
            background: ORANGE,
            border: "2px solid #fff",
            boxShadow: "0 0 16px rgba(239,91,33,0.9)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 118,
          right: 56,
          width: 566,
          translate: `${(1 - slide) * 640}px 0px`,
          opacity: cardIn * out,
        }}
      >
        <div
          style={{
            background: CARD,
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow:
              "0 34px 80px rgba(9,20,34,0.42), 0 8px 22px rgba(9,20,34,0.32)",
            overflow: "hidden",
            fontFamily: dmSans,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 13,
              padding: "18px 20px 14px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: 46,
                height: 46,
                flex: "0 0 46px",
                borderRadius: "50%",
                background: `linear-gradient(145deg, #2ab5f2, ${TELEGRAM})`,
                display: "grid",
                placeItems: "center",
                boxShadow: "0 6px 16px rgba(34,158,217,0.35)",
              }}
            >
              <PaperPlane size={25} />
              <div
                style={{
                  position: "absolute",
                  top: -3,
                  right: -3,
                  width: 15,
                  height: 15,
                  borderRadius: "50%",
                  background: ORANGE,
                  border: `2px solid ${CARD}`,
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: CREAM,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: -0.2,
                }}
              >
                BurnScan Alerts
                <Verified size={15} />
              </div>
              <div style={{ color: "#8da0b3", fontSize: 14, fontWeight: 500 }}>
                Telegram · now
              </div>
            </div>
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 9px 5px 8px",
                borderRadius: 999,
                background: "rgba(239,91,33,0.14)",
                color: "#ffb18f",
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: 1.1,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: ORANGE,
                  opacity: live,
                  boxShadow: "0 0 8px rgba(239,91,33,0.9)",
                }}
              />
              LIVE
            </div>
          </div>

          <div
            style={{
              margin: "0 14px 14px",
              padding: "18px 18px 16px",
              background: BUBBLE,
              borderRadius: 14,
              borderLeft: `3px solid ${ORANGE}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 9,
                opacity: appear(12),
              }}
            >
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: 1.7,
                  color: "#ff9a70",
                  textTransform: "uppercase",
                }}
              >
                Critical threshold crossed
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                opacity: appear(15),
              }}
            >
              <Pin />
              <span
                style={{
                  fontFamily: manrope,
                  fontSize: 31,
                  fontWeight: 800,
                  letterSpacing: -0.6,
                  color: CREAM,
                  lineHeight: 1.05,
                }}
              >
                Preah Vihear
              </span>
            </div>

            <div
              style={{
                marginTop: 9,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                opacity: appear(19),
              }}
            >
              <span
                style={{
                  color: "#e4ecf3",
                  fontSize: 19,
                  fontWeight: 600,
                  lineHeight: 1.3,
                }}
              >
                4,700 hotspots this week
              </span>
              <span
                style={{
                  color: "#ffb18f",
                  fontSize: 16.5,
                  fontWeight: 700,
                  lineHeight: 1.3,
                }}
              >
                99th percentile vs 2012–2025
              </span>
            </div>

            <div
              style={{
                marginTop: 14,
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: appear(23),
              }}
            >
              <span
                style={{
                  padding: "5px 8px",
                  borderRadius: 4,
                  background: "rgba(255,255,255,0.06)",
                  color: "#9fb0c1",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                }}
              >
                MODIS + VIIRS
              </span>
              <span
                style={{
                  padding: "5px 8px",
                  borderRadius: 4,
                  background: "rgba(255,255,255,0.06)",
                  color: "#9fb0c1",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                }}
              >
                08–14 FEB 2026
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px 17px",
              opacity: appear(27),
            }}
          >
            <span style={{ color: "#6f8396", fontSize: 12.5, fontWeight: 600 }}>
              via @BurnScanAlertBot
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                color: "#5fe0cf",
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 0.3,
              }}
            >
              Open in BurnScan
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5fe0cf"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>

        <div
          style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "flex-end",
            opacity: appear(31) * out,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 11px",
              borderRadius: 999,
              background: "rgba(23,33,43,0.9)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#c6d2de",
              fontSize: 12.5,
              fontWeight: 600,
              boxShadow: "0 6px 18px rgba(9,20,34,0.28)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: TEAL,
              }}
            />
            Sent to 128 subscribers
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
