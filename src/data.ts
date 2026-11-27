import calendarJson from "./data/calendar.json";
import firesJson from "./data/fires.json";
import geoJson from "./data/geo.json";
import alertsJson from "./data/alerts.json";

export type CalendarCell = [number, number, number, number, number | null];

export const calendar = calendarJson as {
  years: number[];
  months: number[];
  anomaly_pct: number;
  cells: CalendarCell[];
  baseline_note: string;
  source_rows: number;
  date_min: string;
  date_max: string;
  cell_count: number;
  province_count: number;
};

export const fires = firesJson as {
  month: string;
  label: string;
  total: number;
  modis: number;
  viirs: number;
  daily: number[];
  bins: [number, number, number, number][];
};

export type GeoProvince = {
  name: string;
  rings: number[][][];
  label: [number, number];
  area: number;
};

export const geo = geoJson as {
  provinces: GeoProvince[];
  country: { rings: number[][][]; bounds: number[] };
  lakes: number[][][];
  rivers: number[][][];
  bounds: number[];
};

export type AlertItem = {
  area: string;
  severity: "critical" | "warning" | "watch" | "background";
  total: number;
  percentile: number;
  days_early: number | null;
  onset: string | null;
  critical_months: number[];
};

export const alerts = alertsJson as {
  window_start: string;
  data_date: string;
  available: boolean;
  stale: boolean;
  bands: { critical: number; warning: number; watch: number };
  alerts: AlertItem[];
  national: { total: number; percentile: number };
};

export const DEMO = {
  year: 2026,
  month: 2,
  day: 14,
  dateLabel: "14 Feb 2026",
  monthLabel: "February 2026",
};
