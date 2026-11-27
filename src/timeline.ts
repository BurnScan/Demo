export const FPS = 30;

export const APP_ENTER = 170;
export const TOTAL_FRAMES = 1896;

export const SCENES = {
  intro: { from: 0, to: 294 },
  calendar: { from: 294, to: 674 },
  map: { from: 674, to: 1046 },
  alerts: { from: 1046, to: 1370 },
  methods: { from: 1370, to: 1663 },
  outro: { from: 1663, to: TOTAL_FRAMES },
} as const;

export const VOICE = [
  { from: 6, src: "voice/01-intro.mp3" },
  { from: 301, src: "voice/02-calendar.mp3" },
  { from: 677, src: "voice/03-map.mp3" },
  { from: 1048, src: "voice/04-alerts.mp3" },
  { from: 1372, src: "voice/05-methods.mp3" },
  { from: 1665, src: "voice/06-outro.mp3" },
] as const;

export const CLICKS = [668, 837, 985, 1036, 1364] as const;

export const CURSOR: { frame: number; x: number; y: number; opacity: number }[] = [
  { frame: 250, x: 1580, y: 1010, opacity: 0 },
  { frame: 270, x: 1420, y: 850, opacity: 1 },
  { frame: 330, x: 1000, y: 690, opacity: 1 },
  { frame: 380, x: 405, y: 491, opacity: 1 },
  { frame: 540, x: 405, y: 491, opacity: 1 },
  { frame: 625, x: 1339, y: 99, opacity: 1 },
  { frame: 668, x: 1339, y: 99, opacity: 1 },
  { frame: 674, x: 1339, y: 99, opacity: 1 },
  { frame: 700, x: 1050, y: 560, opacity: 1 },
  { frame: 790, x: 960, y: 520, opacity: 1 },
  { frame: 828, x: 174, y: 330, opacity: 1 },
  { frame: 837, x: 174, y: 330, opacity: 1 },
  { frame: 854, x: 999, y: 416, opacity: 1 },
  { frame: 874, x: 1079, y: 427, opacity: 1 },
  { frame: 894, x: 1152, y: 384, opacity: 1 },
  { frame: 914, x: 1143, y: 287, opacity: 1 },
  { frame: 934, x: 1055, y: 276, opacity: 1 },
  { frame: 954, x: 999, y: 416, opacity: 1 },
  { frame: 985, x: 210, y: 394, opacity: 1 },
  { frame: 1018, x: 210, y: 394, opacity: 1 },
  { frame: 1036, x: 1404, y: 99, opacity: 1 },
  { frame: 1046, x: 1404, y: 99, opacity: 1 },
  { frame: 1076, x: 1404, y: 99, opacity: 1 },
  { frame: 1112, x: 760, y: 332, opacity: 1 },
  { frame: 1230, x: 760, y: 332, opacity: 1 },
  { frame: 1345, x: 1482, y: 99, opacity: 1 },
  { frame: 1364, x: 1482, y: 99, opacity: 1 },
  { frame: 1382, x: 1482, y: 99, opacity: 0 },
];
