#!/bin/zsh
# usage: shoot.sh URL OUTDIR  -> desktop.png (cropped to mockup height), mobile.png, side-by-side, metrics.txt
set -e
URL="$1"; OUT="$2"; K=/Users/kunal/Downloads/sandbox/design-to-site-demo/kit
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$OUT"
"$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=1440,4500 --screenshot="$OUT/raw-desktop.png" "$URL" >/dev/null 2>&1
magick "$OUT/raw-desktop.png" -crop 1440x2378+0+0 +repage "$OUT/desktop.png"
"$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=390,3600 --screenshot="$OUT/mobile.png" "$URL" >/dev/null 2>&1
{
  echo "RMSE: $(magick compare -metric RMSE $K/design-desktop.png $OUT/desktop.png null: 2>&1)"
  echo "SSIM: $(magick compare -metric SSIM $K/design-desktop.png $OUT/desktop.png null: 2>&1)"
} > "$OUT/metrics.txt"
magick $K/design-desktop.png $OUT/desktop.png +append -resize 50% "$OUT/side-by-side.png"
magick $K/design-desktop.png $OUT/desktop.png -compose difference -composite -auto-level -resize 50% "$OUT/diff.png"
cat "$OUT/metrics.txt"
