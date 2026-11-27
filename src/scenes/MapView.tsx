import { interpolate, useCurrentFrame } from "remotion";
import { DEMO, fires, geo } from "../data";
import { C, classOf, fmt, PALETTE } from "../theme";

const MAP_W = 1792;
const MAP_H = 768;
const PAD = 40;

const bounds = geo.bounds;
const centerLon = (bounds[0] + bounds[2]) / 2;
const centerLat = (bounds[1] + bounds[3]) / 2;
const baseScale = (MAP_H - PAD * 2) / (bounds[3] - bounds[1]);
const cx = 1060;
const cy = MAP_H / 2;

const project = (lon: number, lat: number): [number, number] => [
  cx + (lon - centerLon) * baseScale,
  cy - (lat - centerLat) * baseScale,
];

const ringPath = (rings: number[][][]) =>
  rings
    .map(
      (ring) =>
        `M${ring.map(([lon, lat]) => project(lon, lat).map((n) => n.toFixed(1)).join(",")).join("L")}Z`,
    )
    .join("");

const POLY: [number, number][] = [
  [104.6, 13.35],
  [105.1, 13.28],
  [105.55, 13.55],
  [105.5, 14.15],
  [104.95, 14.22],
  [104.6, 13.35],
];

const KEY_LABELS = new Set([
  "Preah Vihear",
  "Stung Treng",
  "Mondul Kiri",
  "Ratanak Kiri",
  "Kratie",
  "Kampong Thom",
]);

export const MapView: React.FC = () => {
  const frame = useCurrentFrame();

  const playProgress = interpolate(frame, [10, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dayFloat = 1 + playProgress * 28;
  const day = Math.min(28, Math.floor(dayFloat));
  const counter = fires.daily
    .slice(0, Math.max(0, day))
    .reduce((a, b) => a + b, 0);
  const cells = Math.round((counter / fires.total) * 28190);
  const isPlaying = frame > 10 && frame < 158;

  const drawing = frame >= 160 && frame <= 315;
  const drawn = frame > 312;
  const hintIn = interpolate(frame, [158, 172, 305, 318], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const vertexTimes = [180, 200, 220, 240, 260, 280];
  const visiblePoints = POLY.filter((_, i) => frame >= vertexTimes[i]);
  const polyPoints = visiblePoints.map(([lon, lat]) => project(lon, lat));
  const polyClosed = visiblePoints.length >= POLY.length;

  const toastIn = interpolate(frame, [315, 326, 356, 368], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const maxBin = Math.max(...fires.bins.map((b) => b[2]));
  const paths: string[] = Array.from({ length: PALETTE.length }, () => "");
  for (const [lon, lat, count, firstDay] of fires.bins) {
    if (firstDay > day) continue;
    const [x, y] = project(lon, lat);
    const cls = classOf(count, maxBin);
    const r = 1.9;
    paths[cls] += `M${(x - r).toFixed(2)} ${(y - r).toFixed(2)}h${(r * 2).toFixed(
      2,
    )}v${(r * 2).toFixed(2)}h${(-r * 2).toFixed(2)}z`;
  }

  return (
    <div className="bs-mapview">
      <div className="bs-map-gl" />

      <svg
        className="bs-map-svg"
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="landfill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#111d2b" />
            <stop offset="55%" stopColor="#0e1823" />
            <stop offset="100%" stopColor="#0b131d" />
          </linearGradient>
          <radialGradient id="fireglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {[103, 104, 105, 106, 107].map((lon) => {
          const [x] = project(lon, centerLat);
          return (
            <line
              key={`v${lon}`}
              x1={x}
              y1={0}
              x2={x}
              y2={MAP_H}
              stroke="rgba(140,170,210,0.035)"
              strokeWidth={1}
            />
          );
        })}
        {[11, 12, 13, 14].map((lat) => {
          const [, y] = project(centerLon, lat);
          return (
            <line
              key={`h${lat}`}
              x1={0}
              y1={y}
              x2={MAP_W}
              y2={y}
              stroke="rgba(140,170,210,0.035)"
              strokeWidth={1}
            />
          );
        })}

        <g>
          {geo.provinces.map((province) => (
            <path
              key={province.name}
              d={ringPath(province.rings)}
              fill="url(#landfill)"
              stroke="#243449"
              strokeWidth={1}
              fillRule="evenodd"
            />
          ))}
          <path
            d={ringPath(geo.country.rings)}
            fill="none"
            stroke="#415572"
            strokeWidth={1.3}
          />
        </g>

        {geo.rivers.map((line, i) => (
          <path
            key={`river-${i}`}
            d={`M${line
              .map(([lon, lat]) => project(lon, lat).map((n) => n.toFixed(1)).join(","))
              .join("L")}`}
            fill="none"
            stroke="#15374f"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        ))}

        {geo.lakes.map((ring, i) => (
          <path
            key={`lake-${i}`}
            d={ringPath([ring])}
            fill="#0a2334"
            stroke="#1a415c"
            strokeWidth={1.2}
          />
        ))}

        <ellipse
          cx={cx}
          cy={cy}
          rx={470}
          ry={330}
          fill="url(#fireglow)"
          opacity={0.28 + playProgress * 0.2}
          filter="url(#softGlow)"
        />

        <g opacity={drawing ? 0.2 : 0.55} filter="url(#softGlow)">
          {paths.map((d, i) =>
            d ? <path key={`glow-${i}`} d={d} fill={PALETTE[i]} /> : null,
          )}
        </g>
        <g opacity={drawing ? 0.38 : 0.92}>
          {paths.map((d, i) =>
            d ? <path key={`fire-${i}`} d={d} fill={PALETTE[i]} /> : null,
          )}
        </g>

        {geo.provinces.map((province) => {
          const [x, y] = project(province.label[0], province.label[1]);
          if (!KEY_LABELS.has(province.name)) return null;
          const hot =
            drawing && province.name === "Preah Vihear";
          return (
            <g key={`label-${province.name}`}>
              <circle
                cx={x}
                cy={y - 13}
                r={1.6}
                fill={hot ? C.accent : "rgba(230,236,247,0.32)"}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize={10.5}
                fontWeight={600}
                letterSpacing={0.3}
                fill={
                  hot ? C.accent : "rgba(230,236,247,0.48)"
                }
              >
                {province.name}
              </text>
            </g>
          );
        })}

        <text
          x={project(104.02, 12.92)[0]}
          y={project(104.02, 12.92)[1]}
          textAnchor="middle"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize={10}
          fontStyle="italic"
          fill="rgba(140,190,220,0.5)"
        >
          Tonlé Sap
        </text>
        <text
          x={project(106.1, 11.7)[0]}
          y={project(106.1, 11.7)[1]}
          textAnchor="middle"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize={9.5}
          fontStyle="italic"
          fill="rgba(90,140,180,0.5)"
          transform={`rotate(-68 ${project(106.1, 11.7)[0]} ${project(106.1, 11.7)[1]})`}
        >
          Mekong
        </text>

        {polyPoints.length >= 2 && (
          <g>
            {polyClosed && (
              <polygon
                points={polyPoints.map(([x, y]) => `${x},${y}`).join(" ")}
                fill="rgba(255,182,72,0.14)"
                stroke="none"
              />
            )}
            <polyline
              points={polyPoints.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none"
              stroke="#0a0e15"
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <polyline
              points={polyPoints.map(([x, y]) => `${x},${y}`).join(" ")}
              fill="none"
              stroke={C.accent}
              strokeWidth={2.6}
              strokeDasharray="8 5"
              strokeLinejoin="round"
            />
            {polyPoints.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={3.8}
                fill="#14100a"
                stroke={C.accent}
                strokeWidth={2}
              />
            ))}
          </g>
        )}
      </svg>

      <div
        className="bs-panel"
        style={{
          boxShadow: drawing
            ? `0 22px 50px rgba(0,0,0,0.38), 0 0 0 1px rgba(255,182,72,0.18)`
            : undefined,
        }}
      >
        <div className="bs-seg">
          <span className="active">Total</span>
          <span>MODIS</span>
          <span>VIIRS</span>
        </div>
        <div className="bs-seg">
          <span>Day</span>
          <span>Week</span>
          <span className="active">Month</span>
          <span>All time</span>
        </div>

        <div className="bs-date-row">
          <div className="bs-icon-btn">◀</div>
          <div className="bs-date">
            2026-02-{String(Math.min(28, Math.max(1, day))).padStart(2, "0")}
          </div>
          <div className="bs-icon-btn">▶</div>
          <div className={`bs-icon-btn${isPlaying ? " playing" : ""}`}>
            <svg width="11" height="11" viewBox="0 0 12 12">
              <path d="M2 2.2 L8.6 6 L2 9.8 Z" fill="currentColor" />
              <rect x="9.4" y="2.2" width="1.8" height="7.6" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div className="bs-map-actions">
          <div className={`bs-action${drawing ? " drawing" : ""}`}>
            ⬠ Draw area
          </div>
          <div className="bs-live-toggle">
            <span className="bs-check">✓</span>
            <span>live NRT</span>
          </div>
        </div>

        {hintIn > 0 && (
          <div
            className="bs-draw-hint"
            style={{ opacity: hintIn, transform: `translateY(${(1 - hintIn) * -4}px)` }}
          >
            <span>Click the map to add corners</span>
            <div className="bs-draw-buttons">
              <span>Undo</span>
              <span className="primary">Use area</span>
              <span>Cancel</span>
            </div>
          </div>
        )}

        <div
          className="bs-legend-bar"
          style={{
            background: `linear-gradient(to right, ${PALETTE.map(
              (c, i) => `${c} ${(i / (PALETTE.length - 1)) * 100}%`,
            ).join(",")})`,
          }}
        />
        <div className="bs-legend-ticks">
          <span>0</span>
          <span>{fmt(maxBin)}</span>
          <span>detections / cell</span>
        </div>

        <div className="bs-map-stats">
          {drawn ? (
            <>
              <div style={{ color: C.accent }}>DRAWN AREA · 8–14 FEB 2026</div>
              <b>4,700</b> detections · <b>2,816</b> cells
            </>
          ) : (
            <>
              <b>{fmt(counter)}</b> detections
              <br />
              {fmt(cells)} active cells · {DEMO.monthLabel}
            </>
          )}
        </div>
      </div>

      <div className="bs-map-attrib">
        Data: NASA FIRMS · basemap © OpenStreetMap contributors
      </div>

      <div
        className="bs-toast"
        style={{
          opacity: toastIn,
          transform: `translateX(-50%) translateY(${(1 - toastIn) * 10}px)`,
        }}
      >
        Area aggregation updated — <b>4,700</b> detections
      </div>
    </div>
  );
};
