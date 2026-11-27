export const V2_FPS = 30;
export const V2_TOTAL = 900;

export const V2_SCENES = {
  intro: { from: 0, to: 174 },
  map: { from: 174, to: 336 },
  dashboard: { from: 336, to: 486 },
  calendar: { from: 486, to: 627 },
  alert: { from: 627, to: 747 },
  outro: { from: 747, to: 900 },
} as const;

export const V2_VOICE = [
  { from: 5, src: "v2/voice/01-intro.mp3" },
  { from: 177, src: "v2/voice/02-map.mp3" },
  { from: 338, src: "v2/voice/03-dashboard.mp3" },
  { from: 488, src: "v2/voice/04-calendar.mp3" },
  { from: 630, src: "v2/voice/05-alert.mp3" },
  { from: 748, src: "v2/voice/06-outro.mp3" },
] as const;

export const V2_CLICKS = [270] as const;

export const V2_NOTIFY = [643] as const;

export const V2_WHOOPS = [62, 170, 332, 482, 623, 743] as const;

export const V2_CURSOR = [
  { frame: 176, x: 1720, y: 920, opacity: 0 },
  { frame: 196, x: 1520, y: 820, opacity: 1 },
  { frame: 218, x: 500, y: 470, opacity: 1 },
  { frame: 244, x: 1120, y: 600, opacity: 1 },
  { frame: 262, x: 1384, y: 667, opacity: 1 },
  { frame: 270, x: 1384, y: 667, opacity: 1 },
  { frame: 284, x: 1384, y: 667, opacity: 1 },
  { frame: 298, x: 1384, y: 667, opacity: 0 },
] as const;
