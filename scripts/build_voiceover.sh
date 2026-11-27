#!/usr/bin/env bash
# Regenerate the narration with Edge TTS (cloud, no API key required).
# Swap this for a local model (Piper, Kokoro, …) by writing the same six files.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/voice

gen() {
  local file="$1"
  local text="$2"
  uv run --with edge-tts edge-tts \
    --voice en-US-AndrewNeural \
    --rate=+3% \
    --text "$text" \
    --write-media "public/voice/$file"
}

gen 01-intro.mp3 "Every year, Cambodia's dry season leaves a trail of fire. Twenty-five years of satellite detections, now in one clear picture. This is Burnscan."
gen 02-calendar.mp3 "Start with the whole record. Each cell is one month since 2000, harmonized from NASA's MODIS and VIIRS sensors. Unusual months are ringed automatically, so the season stands out at a glance."
gen 03-map.mp3 "Open the map and replay February 2026: fifty thousand detections across twenty-five provinces. Scrub the month day by day, switch sensors, or draw any area to analyze it instantly."
gen 04-alerts.mp3 "Alerts compare this week against fourteen years of history. Preah Vihear and Stung Treng reach the ninety-ninth percentile. Critical provinces, flagged before the season peaks."
gen 05-methods.mp3 "Under the hood, the two sensors are never averaged. Regime-aware baselines keep the MODIS-only years honest, so every trend is grounded in the real record."
gen 06-outro.mp3 "Burnscan. Twenty-five years of fire. One clear picture. Built for NASA Space Apps 2026."

for f in public/voice/*.mp3; do
  printf '%s  %ss\n' "$f" "$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")"
done

echo "Update src/timeline.ts if the segment lengths changed."
