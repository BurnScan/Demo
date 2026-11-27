export const C = {
  bg: "#080c13",
  bg2: "#0b0f16",
  panel: "#131a26",
  panel2: "#1a2333",
  line: "#253044",
  lineSoft: "#1b2536",
  text: "#e6ecf7",
  muted: "#8b98ad",
  dim: "#5f6d82",
  accent: "#ffb648",
  brand: "#ff6a00",
  critical: "#ff4757",
  warning: "#ff9f43",
  watch: "#feca57",
  okay: "#2ed573",
  mapBg: "#0d1420",
  softText: "#b9c4d6",
} as const;

export const PALETTE = [
  "#ffffcc",
  "#ffeda0",
  "#fed976",
  "#feb24c",
  "#fd8d3c",
  "#fc4e2a",
  "#e31a1c",
  "#bd0026",
  "#67001f",
];

export const NC = PALETTE.length;

export const classOf = (value: number, max: number): number => {
  if (!value || value <= 0 || !max || max <= 0) return -1;
  const denom = Math.log10(1 + max);
  return Math.min(NC - 1, Math.floor((Math.log10(1 + value) / denom) * NC));
};

export const fmt = (n: number) => Number(n).toLocaleString("en-US");

export const ordinal = (n: number) => {
  const v = Number(n);
  const s = ["th", "st", "nd", "rd"];
  const m = v % 100;
  return v + (s[(m - 20) % 10] || s[m] || s[0]);
};

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
