import { Img, staticFile } from "remotion";
import { C } from "../theme";
import { inter, mono } from "../fonts";

const dot = (color: string): React.CSSProperties => ({
  width: 9,
  height: 9,
  borderRadius: "50%",
  background: color,
});

export const BrowserChrome: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        height: 42,
        flex: "0 0 42px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "0 14px",
        background: "linear-gradient(180deg, #121924 0%, #0c121b 100%)",
        borderBottom: `1px solid ${C.lineSoft}`,
        fontFamily: inter,
      }}
    >
      <div style={{ display: "flex", gap: 7 }}>
        <div style={dot("#ff5f57")} />
        <div style={dot("#febc2e")} />
        <div style={dot("#28c840")} />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          height: 28,
          padding: "0 12px 0 8px",
          background: C.panel,
          border: `1px solid ${C.lineSoft}`,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          color: C.text,
          fontSize: 11.5,
          minWidth: 230,
        }}
      >
        <Img
          src={staticFile("logo.jpg")}
          style={{ width: 15, height: 15, borderRadius: 3.5, objectFit: "cover" }}
        />
        <span style={{ fontWeight: 600 }}>Burnscan</span>
        <span style={{ color: C.muted, fontSize: 10.5 }}>
          Cambodia Fire Activity Explorer
        </span>
        <span style={{ marginLeft: "auto", color: C.dim, fontSize: 12 }}>×</span>
      </div>

      <div
        style={{
          flex: 1,
          height: 28,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 12px",
          background: "#080d14",
          border: `1px solid ${C.lineSoft}`,
          borderRadius: 8,
          color: C.muted,
          fontFamily: mono,
          fontSize: 10.5,
          letterSpacing: 0.1,
        }}
      >
        <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
          <rect x="1.2" y="5.2" width="7.6" height="6" rx="1.4" stroke={C.okay} strokeWidth="1.1" />
          <path d="M3 5V3.6a2 2 0 1 1 4 0V5" stroke={C.okay} strokeWidth="1.1" />
        </svg>
        <span style={{ color: C.softText }}>burnscan.app</span>
        <span style={{ color: C.dim }}>/</span>
        <span>?view=calendar&amp;aoi=national</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, color: C.dim }}>
        <span style={{ fontSize: 13 }}>↗</span>
        <span style={{ fontSize: 13 }}>⋯</span>
      </div>
    </div>
  );
};
