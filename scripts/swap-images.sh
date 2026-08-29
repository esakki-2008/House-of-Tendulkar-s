#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# swap-images.sh — drop the REAL uploaded photographs into the site.
#
# Usage:
#   bash scripts/swap-images.sh <folder-with-uploaded-files> [--optimize]
#
# Recognised source filenames (as supplied by the restaurant):
#   main.jpg
#   main1.jpg
#   images(1).jpeg
#   house-of-tendulkar-s-dombivli-east-thane-sea-food-restaurants-1kojew1e6i(1).webp
#   Screenshot 2026-08-29 161240(1).png
#   Screenshot 2026-08-29 161226(1).png
#
# Each file is copied to its canonical asset path (same filename the site
# already references), so NO code changes are required. --optimize resizes
# to web-safe dimensions (never upscaling, aspect preserved) using
# ImageMagick when available.
# ---------------------------------------------------------------------------
set -euo pipefail

SRC_DIR="${1:-}"
OPTIMIZE="${2:-}"
if [[ -z "$SRC_DIR" || ! -d "$SRC_DIR" ]]; then
  echo "Usage: bash scripts/swap-images.sh <folder-with-uploaded-files> [--optimize]"
  exit 1
fi

DEST="$(cd "$(dirname "$0")/.." && pwd)/assets/img"
declare -A MAP=(
  ["main.jpg"]="$DEST/main.jpg"
  ["main1.jpg"]="$DEST/main1.jpg"
  ["images (1).jpeg"]="$DEST/logo.jpg"
  ["images(1).jpeg"]="$DEST/logo.jpg"
  ["images (2).jpeg"]="$DEST/exterior-signboard.png"
  ["Screenshot 2026-08-29 161240(1).png"]="$DEST/exterior-signboard.png"
  ["images.jpeg"]="$DEST/signature-thali.png"
  ["Screenshot 2026-08-29 161226(1).png"]="$DEST/signature-thali.png"
  ["house-of-tendulkar-s-dombivli-east-thane-sea-food-restaurants-1kojew1e6i(1).webp"]="$DEST/hero-seafood-spread.webp"
  ["house-of-tendulkar-s-dombivli-east-thane-sea-food-restaurants-1kojew1e6i.webp"]="$DEST/hero-seafood-spread.webp"
)

found=0
for src in "${!MAP[@]}"; do
  if [[ -f "$SRC_DIR/$src" ]]; then
    cp -f "$SRC_DIR/$src" "${MAP[$src]}"
    echo "swapped  $src  ->  ${MAP[$src]#$PWD/}"
    found=1
  fi
done

if [[ $found -eq 0 ]]; then
  echo "No recognised restaurant photographs found in '$SRC_DIR'."
  echo "Expected one or more of:"; printf '  %s\n' "${!MAP[@]}"
  exit 2
fi

if [[ "$OPTIMIZE" == "--optimize" ]] && command -v convert >/dev/null; then
  echo "-- optimizing for web (max 1920px wide, quality 82) --"
  convert "$DEST/hero-seafood-spread.webp" -resize '1920x1920>' -quality 82 "$DEST/hero-seafood-spread.webp"
  convert "$DEST/main.jpg"  -resize '1600x1600>' -quality 82 "$DEST/main.jpg"
  convert "$DEST/main1.jpg" -resize '1600x1600>' -quality 82 "$DEST/main1.jpg"
  convert "$DEST/logo.jpg"  -resize '1200x1200>' -quality 88 "$DEST/logo.jpg"
  # re-encode to true PNG (sources may be JPEG bytes copied onto .png names)
  convert "$DEST/exterior-signboard.png" -resize '1400x1400>' "$DEST/exterior-signboard.png"
  convert "$DEST/signature-thali.png"    -resize '1400x1400>' "$DEST/signature-thali.png"
  echo "done."
fi

echo "All real photographs are now live on the site."
