#!/bin/bash
# usage: shoot.sh URL OUTDIR
# Captures the site at 1440px, crops it to the mockup height, and writes
# desktop.png, side-by-side.png, diff.png and metrics.txt (RMSE and DSSIM,
# where lower is closer). Metrics support the visual check and never replace it.
# macOS with Chrome and ImageMagick; set CHROME to use another Chrome path.
set -euo pipefail
URL="$1"; OUT="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MOCK="$ROOT/030-workspace/inputs/design-desktop.png"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
H="$(magick identify -format '%h' "$MOCK")"
mkdir -p "$OUT"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1440,$((H + 2000)) \
  --screenshot="$OUT/raw-desktop.png" "$URL" >/dev/null 2>&1
magick "$OUT/raw-desktop.png" -crop "1440x${H}+0+0" +repage "$OUT/desktop.png"
{
  echo "RMSE:  $(magick compare -metric RMSE "$MOCK" "$OUT/desktop.png" null: 2>&1)"
  echo "DSSIM: $(magick compare -metric DSSIM "$MOCK" "$OUT/desktop.png" null: 2>&1)"
} > "$OUT/metrics.txt"
magick "$MOCK" "$OUT/desktop.png" +append -resize 50% "$OUT/side-by-side.png"
magick "$MOCK" "$OUT/desktop.png" -compose difference -composite -auto-level -resize 50% "$OUT/diff.png"
cat "$OUT/metrics.txt"
