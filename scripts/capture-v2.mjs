// Capture the BurnScan V2 screens used by the Remotion demo.
// Serve the built app first:
//   python3 -m http.server 8899 --directory BurnScan_V2/dist
// Then: node burnscan-demo/scripts/capture-v2.mjs
// Optional: set CHROME_PATH to a Chromium binary.
import { chromium } from "playwright-core";
import fs from "node:fs";

const OUT = new URL("../public/v2/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const executablePath =
  process.env.CHROME_PATH ??
  `${process.env.HOME}/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome`;

const browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
});
await page.goto("http://localhost:8899/", { waitUntil: "networkidle", timeout: 120_000 });
await page.waitForSelector(".hotspot-marker", { timeout: 120_000 });
await page.waitForTimeout(5000);

const navs = await page.locator("nav button").evaluateAll((els) =>
  els.map((el) => {
    const r = el.getBoundingClientRect();
    return { text: el.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }),
);

await page.screenshot({ path: OUT + "/map-hero.png" });

const markers = await page.locator(".hotspot-marker").evaluateAll((els) =>
  els.map((el) => {
    const r = el.getBoundingClientRect();
    return {
      x: Math.round(r.x + r.width / 2),
      y: Math.round(r.y + r.height / 2),
      w: Math.round(r.width),
      opacity: Number(el.getAttribute("fill-opacity")),
    };
  }),
);
const target = markers
  .filter((m) => m.opacity < 0.8 && m.y > 250 && m.y < 850 && m.x > 500 && m.w >= 10)
  .sort((a, b) => b.opacity - a.opacity || b.w - a.w)[0];
if (target) {
  await page.mouse.move(target.x, target.y, { steps: 15 });
  await page.waitForTimeout(400);
  await page.mouse.click(target.x, target.y);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: OUT + "/map-detail.png" });
}

async function capture(name, file) {
  const nav = navs.find((n) => n.text.startsWith(name));
  if (!nav) throw new Error(`Missing nav item: ${name}`);
  await page.mouse.click(nav.x, nav.y);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${OUT}/${file}.png` });
  await page.screenshot({ path: `${OUT}/${file}-full.png`, fullPage: true });
}

await capture("Dashboard", "dashboard");
await capture("Activity Calendar", "calendar");
await capture("Anomaly Detection", "anomaly");

await browser.close();
