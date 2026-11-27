import { Fragment } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { calendar, DEMO } from "../data";
import { C, classOf, fmt, MONTHS, ordinal, PALETTE } from "../theme";

const CASCADE_START = 28;
const HOVER_START = 198;
const HOVER_END = 412;

export const CalendarView: React.FC = () => {
  const frame = useCurrentFrame();

  const years = [...calendar.years].reverse();
  const max = Math.max(...calendar.cells.map((c) => c[0] + c[1]));
  const total = calendar.cells.reduce((sum, c) => sum + c[0] + c[1], 0);

  const hoverVisible = interpolate(
    frame,
    [HOVER_START, HOVER_START + 14, HOVER_END - 12, HOVER_END],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const hoverIndex = (2016 - 2000) * 12 + 1;
  const hoverCell = calendar.cells[hoverIndex];
  const hoverTotal = hoverCell[0] + hoverCell[1];

  return (
    <div className="bs-calendar">
      <div className="bs-cal-head">
        <div>
          <div className="bs-cal-title">Cambodia — national</div>
          <div className="bs-cal-sub">
            Burning calendar — detections per month · 4 Nov 2000 →{" "}
            {DEMO.dateLabel} · 149,753 grid cells
          </div>
        </div>
        <div className="bs-cal-summary">
          <div className="bs-seg">
            <span className="active">Total</span>
            <span>MODIS</span>
            <span>VIIRS</span>
          </div>
          <div className="bs-stat">
            <div className="v">{fmt(total)}</div>
            <div className="k">detections</div>
          </div>
        </div>
      </div>

      <div className="bs-cal-grid">
        <div />
        {MONTHS.map((m) => (
          <div key={m} className="bs-month">
            {m}
          </div>
        ))}

        {years.map((year, row) => {
          const rowOpacity = interpolate(
            frame,
            [CASCADE_START + row * 2.6, CASCADE_START + row * 2.6 + 40],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          return (
            <Fragment key={year}>
              <div className="bs-year" style={{ opacity: rowOpacity }}>
                {year}
              </div>
              {calendar.months.map((month, col) => {
                const index = calendar.years.indexOf(year) * 12 + (month - 1);
                const cell = calendar.cells[index];
                const value = cell[0] + cell[1];
                const pct = cell[4];
                const isAnomaly = pct != null && pct >= calendar.anomaly_pct && value > 0;
                const isCurrent =
                  year === DEMO.year && month === DEMO.month;
                const isHovered = year === 2016 && month === 2;

                const delay = CASCADE_START + row * 2.6 + col * 0.5;
                const appear = interpolate(
                  frame,
                  [delay, delay + 16],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  },
                );
                const scale = interpolate(
                  frame,
                  [delay, delay + 18],
                  [0.78, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  },
                );
                const colorClass = classOf(value, max);
                const background =
                  value > 0 && colorClass >= 0
                    ? PALETTE[colorClass]
                    : "#10161f";
                const pulse = 0.55 + Math.sin((frame - 100) / 9) * 0.35;

                return (
                  <div
                    key={`${year}-${month}`}
                    className={`bs-cell${value <= 0 ? " empty" : ""}${
                      isCurrent ? " bs-cell-current" : ""
                    }`}
                    style={{
                      background,
                      opacity:
                        (value <= 0 ? 0.42 : 1) *
                        appear *
                        1,
                      transform: `scale(${isHovered ? 1.16 : scale})`,
                      zIndex: isHovered ? 6 : 1,
                      boxShadow: isAnomaly
                        ? `0 0 0 1.5px ${C.critical}, 0 0 ${
                            6 + pulse * 6
                          }px rgba(255,71,87,${0.22 + pulse * 0.18})`
                        : isHovered
                          ? `0 0 0 1.5px ${C.text}, 0 0 18px rgba(230,236,247,0.25)`
                          : undefined,
                    }}
                  >
                    {value > 0 &&
                      (year === DEMO.year || isHovered) && (
                        <span className="bs-cell-val">
                          {value >= 10000
                            ? `${Math.round(value / 1000)}k`
                            : value}
                        </span>
                      )}
                  </div>
                );
              })}
            </Fragment>
          );
        })}
      </div>

      <div className="bs-cal-legend">
        <span>0</span>
        <span
          className="bar"
          style={{
            background: `linear-gradient(to right, ${PALETTE.map(
              (c, i) => `${c} ${(i / (PALETTE.length - 1)) * 100}%`,
            ).join(",")})`,
          }}
        />
        <span>{fmt(max)}</span>
        <span className="ring" />
        <span>anomaly ≥ {ordinal(calendar.anomaly_pct)} percentile of baseline</span>
        <span style={{ marginLeft: 10 }}>● current month</span>
      </div>

      <div className="bs-cal-foot">{calendar.baseline_note}</div>

      <div
        className="bs-tooltip"
        style={{
          left: 482,
          top: 346,
          opacity: hoverVisible,
          transform: `translateY(${(1 - hoverVisible) * 10}px)`,
        }}
      >
        <div className="t-title">Feb 2016</div>
        <div className="row">
          <span>MODIS</span>
          <b>{fmt(hoverCell[0])}</b>
        </div>
        <div className="row">
          <span>VIIRS</span>
          <b>{fmt(hoverCell[1])}</b>
        </div>
        <div className="row">
          <span>Total</span>
          <b>{fmt(hoverTotal)}</b>
        </div>
        <div className="row">
          <span>Active grid-days</span>
          <b>{fmt(hoverCell[2])}</b>
        </div>
        <div className="row">
          <span>Unique cells</span>
          <b>{fmt(hoverCell[3])}</b>
        </div>
        <div className="row">
          <span>Baseline percentile</span>
          <b>{hoverCell[4] != null ? ordinal(hoverCell[4]) : "—"}</b>
        </div>
        <div className="anom-badge">▲ UNUSUAL — ≥ 95th percentile</div>
        <div className="hint">click → inspect on map</div>
      </div>
    </div>
  );
};
