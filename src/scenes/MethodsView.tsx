import { interpolate, useCurrentFrame } from "remotion";
import { calendar } from "../data";
import { fmt } from "../theme";

export const MethodsView: React.FC = () => {
  const frame = useCurrentFrame();

  const scroll = interpolate(frame, [86, 196, 300], [0, 230, 585], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const highlight = interpolate(frame, [26, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div className="bs-methods">
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 44,
          zIndex: 2,
          pointerEvents: "none",
          background: "linear-gradient(to bottom, #0b0f16 10%, rgba(11,15,22,0))",
          opacity: interpolate(frame, [78, 108], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <div
        className="bs-methods-inner"
        style={{ transform: `translateY(${-scroll}px)` }}
      >
        <h2>What this app shows</h2>
        <p>
          <b style={{ color: "#e6ecf7" }}>Burnscan</b> harmonizes two satellite
          fire sensors — NASA MODIS (2000–present) and VIIRS (2012–present) —
          into one record of active-fire detections over Cambodia, then scores
          activity against that history to surface unusual conditions and
          critical periods.
        </p>
        <div className="mcard">
          <b>Dataset:</b> {fmt(calendar.source_rows)} detections · 4 Nov 2000 →{" "}
          14 Nov 2026 · 149,753 occupied 1 km cells · 25 provinces
          <br />
          <b>Filters:</b> confidence rank ≥ 2 (moderate/high); detection type =
          vegetation fire (2000–2025 only — see caveat 8); grid = UTM 48N 1 km
          cells; province = point-in-polygon join.
        </div>

        <h2>Harmonization &amp; baselines</h2>
        <p>
          MODIS and VIIRS measurements are{" "}
          <span
            style={{
              color: "#ffb648",
              fontWeight: 600,
              background: `rgba(255,182,72,${0.1 + highlight * 0.1})`,
              padding: "1px 5px",
              borderRadius: 4,
              boxShadow: `0 0 0 1px rgba(255,182,72,${highlight * 0.14})`,
            }}
          >
            never averaged
          </span>{" "}
          — every original detection is kept with its sensor identity.
          Comparisons use regime-aware baselines:
        </p>
        <ul>
          <li>
            <b style={{ color: "#e6ecf7" }}>2000–2011:</b> MODIS-only baseline
            (VIIRS had not launched) — combined 2000–2025 trends would be
            contaminated by the 2012 sensor addition.
          </li>
          <li>
            <b style={{ color: "#e6ecf7" }}>2012–2025:</b>{" "}
            <span className="hl">combined MODIS + VIIRS baseline</span>, used
            for calendar anomalies (≥ 95th percentile) and live alerts.
          </li>
        </ul>

        <h2>Early-warning logic</h2>
        <p>
          Live near-real-time detections (last 7 days, fetched from the FIRMS
          API every 10 minutes) are compared with the same-calendar-day
          trailing-7-day distribution across 2012–2025:
        </p>
        <div className="mcard">
          severity bands — <b>critical ≥ 99th</b> · <b>warning ≥ 95th</b> ·{" "}
          <b>watch ≥ 90th</b> percentile
          <br />
          <b>Season onset:</b> first water-year date where the trailing-7-day
          total reaches 3× the median weekly baseline.
        </div>

        <h2>Scientific limitations</h2>
        <ol>
          <li>A satellite detection is not necessarily a unique physical fire.</li>
          <li>FRP is not equivalent to burned area or total fire damage.</li>
          <li>
            MODIS and VIIRS have different spatial resolutions and detection
            characteristics — a common 1 km grid does not make them physically
            identical.
          </li>
          <li>
            No reported detection does not prove that no fire occurred.
          </li>
          <li>
            Satellite availability changes over time: VIIRS begins in 2012, so
            trends spanning 2000–2025 use MODIS-only baselines before 2012 and
            combined baselines after.
          </li>
        </ol>

        <h2>Attribution</h2>
        <p>
          Data: NASA FIRMS · base map © OpenStreetMap contributors · built for
          NASA Space Apps 2026 —{" "}
          <i>Harmonization of MODIS and VIIRS Hot Spots</i>.
        </p>
      </div>
    </div>
  );
};
