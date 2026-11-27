#!/usr/bin/env bash
# Regenerate the 30-second BurnScan V2 narration with Edge TTS.
# Edge occasionally drops a request; retry until the file has bytes.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/v2/voice

gen() {
  local file="$1"
  local text="$2"
  rm -f "public/v2/voice/$file"
  for _ in 1 2 3 4 5; do
    uv run --with edge-tts edge-tts \
      --voice en-US-AndrewNeural \
      --rate=+3% \
      --text "$text" \
      --write-media "public/v2/voice/$file" >/dev/null 2>&1 || true
    if [ -s "public/v2/voice/$file" ]; then
      printf '%s  %ss\n' "$file" \
        "$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "public/v2/voice/$file")"
      return
    fi
    sleep 2
  done
  echo "failed: $file" >&2
  exit 1
}

gen 01-intro.mp3 "Meet BurnScan: two point seven million satellite fire detections across twenty-five years."
gen 02-map.mp3 "Filter by province, sensor, or date, then inspect any hotspot cluster."
gen 03-dashboard.mp3 "The dashboard turns the archive into seasons, provinces, and peak days."
gen 04-calendar.mp3 "A monthly calendar shows the fire season, and the gaps where there is no coverage."
gen 05-alert.mp3 "When a province turns critical, the alert lands in Telegram."
gen 06-outro.mp3 "BurnScan. Twenty-five years of fire. One clear picture."

echo "Update src/v2/timeline.ts if a segment length changes."
