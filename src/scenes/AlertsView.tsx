import { Easing, interpolate, useCurrentFrame } from "remotion";
import { alerts } from "../data";
import { C, fmt, MONTHS, ordinal } from "../theme";

const SEV_TEXT: Record<string, string> = {
  critical: "Critical",
  warning: "Warning",
  watch: "Watch",
  background: "Elevated",
};

const prettyDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export const AlertsView: React.FC = () => {
  const frame = useCurrentFrame();
  const band = alerts.bands;

  return (
    <div className="bs-alerts">
      <div
        className="bs-alerts-head"
        style={{ opacity: 1 }}
      >
        <h2>Early-warning feed</h2>
        <div className="bs-alerts-meta">
          window {prettyDate(alerts.window_start)} → {prettyDate(alerts.data_date)}{" "}
          · severity bands: critical ≥ {band.critical} · warning ≥ {band.warning}{" "}
          · watch ≥ {band.watch}th percentile
        </div>
      </div>

      {alerts.alerts.map((a, i) => {
        const appear = interpolate(frame, [i * 4, 12 + i * 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const highlight =
          i === 0
            ? interpolate(frame, [62, 82, 150, 176], [0, 1, 1, 0.25], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;
        const pulse = 0.5 + Math.sin((frame - 60) / 8) * 0.5;
        const early =
          a.days_early != null
            ? `Season onset ${Math.abs(a.days_early)} days ${
                a.days_early >= 0 ? "earlier" : "later"
              } than the historical median${
                a.onset ? ` (first crossed ${prettyDate(a.onset)})` : ""
              }.`
            : "Season onset: not yet crossed this water year.";

        return (
          <div
            key={a.area}
            className={`bs-alert-card sev-${a.severity}`}
            style={{
              opacity: appear,
              transform: `translateY(${(1 - appear) * 18}px)`,
              boxShadow:
                highlight > 0
                  ? `0 0 0 1px rgba(255,71,87,${highlight * 0.32}), 0 0 ${
                      18 + pulse * 16
                    }px rgba(255,71,87,${highlight * 0.2})`
                  : undefined,
            }}
          >
            <div>
              <div className="bs-alert-sev">{SEV_TEXT[a.severity]}</div>
              <div className="bs-alert-area">{a.area}</div>
            </div>

            <div className="bs-alert-body">
              <div className="main">
                <b>{fmt(a.total)}</b> detections in the last 7 days — at the{" "}
                <b>{ordinal(a.percentile)}</b> percentile of history for this
                calendar window.
              </div>
              <div>{early}</div>
              <div>
                <span className="crit-months">
                  critical:{" "}
                  {a.critical_months.map((m) => (
                    <span key={m}>{MONTHS[m - 1]}</span>
                  ))}
                </span>
              </div>
            </div>

            <div className="bs-alert-pct">
              <div className="p">{a.percentile}</div>
              <div className="k">PERCENTILE</div>
            </div>

            <div className="bs-alert-actions">
              <span className="bs-mini">View on map</span>
              <span className="bs-mini">View calendar</span>
            </div>
          </div>
        );
      })}

      <div
        className="bs-national-note"
        style={{
          opacity: interpolate(frame, [34, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <b style={{ color: C.text }}>National context:</b>{" "}
        {fmt(alerts.national.total)} detections nationwide this week —{" "}
        {ordinal(alerts.national.percentile)} percentile vs. the 2012–2025
        baseline for this calendar window.
      </div>
    </div>
  );
};
