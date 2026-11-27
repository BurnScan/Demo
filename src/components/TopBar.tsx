import { Img, staticFile } from "remotion";
import { DEMO } from "../data";

type Tab = "calendar" | "map" | "alerts" | "methods";

const TABS: { id: Tab; label: string }[] = [
  { id: "calendar", label: "Calendar" },
  { id: "map", label: "Map" },
  { id: "alerts", label: "Alerts" },
  { id: "methods", label: "Methods" },
];

export const TopBar: React.FC<{ active: Tab }> = ({ active }) => {
  return (
    <div className="bs-topbar">
      <div className="bs-brand">
        <Img src={staticFile("logo.jpg")} className="bs-brand-logo" />
        <div>
          <div className="bs-brand-title">Cambodia Fire Activity Explorer</div>
          <div className="bs-brand-sub">
            Harmonized NASA FIRMS · MODIS + VIIRS · 2000 – present
          </div>
        </div>
      </div>

      <nav className="bs-tabs">
        {TABS.map((tab) => (
          <div
            key={tab.id}
            className={`bs-tab${tab.id === active ? " active" : ""}`}
            style={
              tab.id === active
                ? { boxShadow: "inset 0 -2px 0 rgba(255,182,72,0.7)" }
                : undefined
            }
          >
            {tab.label}
          </div>
        ))}
      </nav>

      <div className="bs-topbar-right">
        <div className="bs-aoi">
          <span>Cambodia (national)</span>
          <span className="bs-chev">▼</span>
        </div>
        <div className="bs-live">
          <span className="bs-live-dot" />
          <span>live · {DEMO.dateLabel}</span>
        </div>
      </div>
    </div>
  );
};
