import { Easing, interpolate, Sequence } from "remotion";
import { BrowserChrome } from "./BrowserChrome";
import { TopBar } from "./TopBar";
import { AlertStrip } from "./AlertStrip";
import { CalendarView } from "../scenes/CalendarView";
import { MapView } from "../scenes/MapView";
import { AlertsView } from "../scenes/AlertsView";
import { MethodsView } from "../scenes/MethodsView";
import { inter, mono } from "../fonts";
import { APP_ENTER, TOTAL_FRAMES } from "../timeline";

export const AppWindow: React.FC<{ frame: number }> = ({ frame }) => {
  const enter = interpolate(frame, [APP_ENTER - 1, APP_ENTER + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const enterY = interpolate(frame, [APP_ENTER - 6, APP_ENTER + 46], [74, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const enterScale = interpolate(
    frame,
    [APP_ENTER - 6, APP_ENTER + 46],
    [0.972, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );
  const outro = interpolate(frame, [1663, 1715], [1, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = interpolate(frame, [1663, 1715], [1, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroY = interpolate(frame, [1663, 1715], [0, -16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const active =
    frame < 674
      ? "calendar"
      : frame < 1046
        ? "map"
        : frame < 1370
          ? "alerts"
          : "methods";

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 30,
        width: 1792,
        height: 900,
        borderRadius: 16,
        overflow: "hidden",
        background: "#0a0e15",
        border: "1px solid #202c3f",
        boxShadow:
          "0 50px 140px rgba(0,0,0,0.72), 0 12px 42px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
        opacity: enter * outro,
        transform: `translateY(${enterY + outroY}px) scale(${enterScale * outroScale})`,
        transformOrigin: "center 58%",
        zIndex: 20,
      }}
    >
      <BrowserChrome />
      <div
        className="bs-app"
        style={
          {
            fontFamily: inter,
            "--bs-mono": mono,
          } as React.CSSProperties
        }
      >
        <TopBar active={active} />
        <AlertStrip enterAt={192} />

        <div className="bs-main">
          <Sequence
            from={APP_ENTER}
            durationInFrames={674 - APP_ENTER}
            name="Calendar view"
          >
            <CalendarView />
          </Sequence>
          <Sequence
            from={674}
            durationInFrames={1046 - 674}
            name="Map view"
          >
            <MapView />
          </Sequence>
          <Sequence
            from={1046}
            durationInFrames={1370 - 1046}
            name="Alerts view"
          >
            <AlertsView />
          </Sequence>
          <Sequence
            from={1370}
            durationInFrames={TOTAL_FRAMES - 1370}
            name="Methods view"
          >
            <MethodsView />
          </Sequence>
        </div>
      </div>
    </div>
  );
};
