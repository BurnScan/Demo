# Burnscan — product demos

Two 1920×1080 Remotion demos, both narrated with Edge TTS:

| Composition | Source app | Length | Output |
| --- | --- | --- | --- |
| `BurnscanV2Demo` | `../BurnScan_V2` | 30 s | `out/burnscan-v2-demo.mp4` |
| `BurnscanDemo` | `../web` | 63 s | `out/burnscan-demo.mp4` |

The V2 demo uses Playwright screenshots of the real built app (map, cluster detail,
dashboard, activity calendar) and animates camera moves, a click on a Kratie hotspot,
a Telegram alert notification, captions, and a brand intro/outro. The 63-second demo
recreates the older `../web` views from its artifacts.

## BurnScan V2 — 30 seconds

**Rendered video:** `out/burnscan-v2-demo.mp4`

| Beat | View | Content |
| --- | --- | --- |
| 01 | Map | archive filters, click the Kratie cluster, 11,204 observations |
| 02 | Dashboard | totals, seasonal profile, top provinces and peak days |
| 03 | Calendar | monthly intensity and no-coverage hatching |
| 04 | Telegram alert | Preah Vihear crosses the critical threshold, alert card slides over the map |

Screens live in `public/v2/` and were captured from `../BurnScan_V2/dist` at 1920×1080.
`../BurnScan_V2` uses a 58 MB binary archive, so the demo ships screenshots rather than
re-implementing the data engine inside Remotion.

To recapture them:

```bash
# in another terminal, serve the built V2 app
python3 -m http.server 8899 --directory BurnScan_V2/dist

# from the repo root
node burnscan-demo/scripts/capture-v2.mjs
```

`CHROME_PATH` can point at any Chromium binary. Regenerate the 30-second narration
with `./scripts/build_voiceover_v2.sh`; the timings live in `src/v2/timeline.ts`.

```bash
npx remotion render BurnscanV2Demo out/burnscan-v2-demo.mp4 --codec=h264 --crf=18
```

## Burnscan (63 s) — the older web app

## What the demo covers

| Act | View | Content |
| --- | --- | --- |
| 01 | Calendar | 27 years of monthly detections, anomaly rings, 2016 tooltip |
| 02 | Map | February 2026 playback, 50,923 detections, draw-an-area flow |
| 03 | Alerts | Preah Vihear / Stung Treng / Mondul Kiri / Ratanak Kiri |
| 04 | Methods | sensor harmonization, baselines, limitations |

The data is not mocked: it comes from `../artifacts/` and `../fires_2026.parquet`
(February 2026 bins, weekly province counts, rolling-window percentiles).

## Commands

```bash
npm i --loglevel=error          # install
npm run dev                     # Remotion Studio
npm run lint                    # eslint + tsc

npx remotion render BurnscanDemo out/burnscan-demo.mp4 --codec=h264 --crf=18
npx remotion still BurnscanDemo out/frame.png --frame=450 --scale=0.5
```

## Regenerating the data

From this folder:

```bash
uv run python scripts/build_demo_data.py
```

It reads `../artifacts/province_calendar.json`, `../artifacts/boundary.geojson`,
`../fires_final.parquet`, and `../fires_2026.parquet`, downloads Natural Earth
Tonlé Sap + Mekong layers to a temp cache, and writes the small JSON files in
`src/data/`.

## Regenerating the voiceover

```bash
./scripts/build_voiceover.sh
```

Uses `edge-tts` (`en-US-AndrewNeural`, +3%) — cloud TTS, no API key. The six
segments and their absolute start frames live in `src/timeline.ts`. If you swap
voices, re-check the segment durations and adjust `VOICE` / `SCENES` there.

## Layout

```
src/BurnscanDemo.tsx      old-web composition root
src/timeline.ts           old-web frame timings
src/app.css               recreation of ../web/src/styles.css
src/scenes/               old-web Intro, Calendar, Map, Alerts, Methods, Outro
src/v2/V2Demo.tsx         30-second V2 composition
src/v2/timeline.ts        V2 scene/voice/cursor timings
src/v2/components.tsx     V2 screens, captions, intro/outro sheets
scripts/                  data, screenshot, voiceover builders
public/logo.jpg           team logo (old web)
public/voice/             old-web narration
public/v2/                V2 screenshots, narration, whoosh
```
