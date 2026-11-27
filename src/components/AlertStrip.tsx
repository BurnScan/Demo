import { interpolate, useCurrentFrame } from "remotion";
import { alerts } from "../data";
import { fmt, ordinal } from "../theme";

const SEV: Record<string, string> = {
  critical: "CRITICAL",
  warning: "WARNING",
  watch: "WATCH",
  background: "ELEVATED",
};

export const AlertStrip: React.FC<{ enterAt: number }> = ({ enterAt }) => {
  const frame = useCurrentFrame();
  return (
    <div className="bs-strip">
      {alerts.alerts.map((a, i) => {
        const appear = interpolate(
          frame,
          [enterAt + i * 5, enterAt + 12 + i * 5],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const early =
          a.days_early == null
            ? ""
            : ` · season ${Math.abs(a.days_early)}d ${a.days_early >= 0 ? "early" : "late"}`;
        return (
          <div
            key={a.area}
            className={`bs-chip sev-${a.severity}`}
            style={{
              opacity: appear,
              transform: `translateY(${(1 - appear) * -6}px)`,
            }}
          >
            <span className="dot" />
            <span className="chip-key">{SEV[a.severity]}</span>
            <b>{a.area}</b>
            <span style={{ color: "#b7c2d3" }}>
              {ordinal(a.percentile)} pct · {fmt(a.total)} in 7d{early}
            </span>
          </div>
        );
      })}
      <div
        className="bs-chip bs-chip-more"
        style={{
          opacity: interpolate(frame, [enterAt + 16, enterAt + 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        all alerts →
      </div>
    </div>
  );
};
