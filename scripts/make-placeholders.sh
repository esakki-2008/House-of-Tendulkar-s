#!/usr/bin/env bash
# Generates TEMPORARY branded placeholder images at the exact asset paths.
#
# GUARD: the REAL photographs are now installed in assets/img/.
# Running this script would overwrite them with placeholders.
# Only run it deliberately:  FORCE=1 bash scripts/make-placeholders.sh
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ "${FORCE:-}" != "1" && -f assets/img/.real-images ]]; then
  echo "REFUSING to run: real photographs are installed in assets/img/."
  echo "Deliberately overwrite with placeholders using: FORCE=1 bash scripts/make-placeholders.sh"
  exit 1
fi

GOLD="#C9A15A"
CREAM="#F4E9D7"
MUT="#8A6A45"

spread() { sed 's/./& /g; s/  /  /g' <<< "$1"; }

mk() { # $1=file $2=WxH $3=ROLE $4=sub $5=filename
  local W=${2%x*} H=${2#*x}
  local cx=$((W/2)) cy=$((H/2))
  convert -size "$2" gradient:'#2E1A10-#160D07' \
    \( -size "$2" radial-gradient:"rgba(198,106,50,0.16)-rgba(0,0,0,0)" \) \
    -compose over -composite \
    -fill none -stroke "$GOLD" -strokewidth 2 \
      -draw "rectangle 26,26 $((W-26)),$((H-26))" \
    -fill none -stroke 'rgba(201,161,90,0.35)' -strokewidth 1 \
      -draw "rectangle 40,40 $((W-40)),$((H-40))" \
    -fill "$GOLD" -stroke none \
      -draw "polygon $cx,$((cy-92)) $((cx+9)),$((cy-76)) $cx,$((cy-60)) $((cx-9)),$((cy-76))" \
    -fill "$GOLD" -font DejaVu-Serif -pointsize 30 -gravity center \
      -annotate +0-46 "$(spread "HOUSE OF TENDULKAR'S")" \
    -fill "$CREAM" -pointsize 52 -font DejaVu-Serif-Bold \
      -annotate +0+28 "$3" \
    -fill "$MUT" -pointsize 27 -font DejaVu-Serif \
      -annotate +0+96 "$4" \
    -fill 'rgba(201,161,90,0.75)' -pointsize 20 -font DejaVu-Sans \
      -gravity south -annotate +0+66 "$5" \
    -fill 'rgba(138,106,69,0.95)' -pointsize 16 \
      -gravity south -annotate +0+32 "TEMPORARY PLACEHOLDER — REAL PHOTOGRAPH WILL BE PLACED HERE" \
    -quality 90 "$1"
  echo "made $1 ($2)"
}

mk assets/img/main.jpg                   1200x812 "RESTAURANT INTERIOR"  "About · Dining Experience"                       "main.jpg"
mk assets/img/main1.jpg                  900x1350 "RESTAURANT AMBIENCE"  "Experience · Gallery"                            "main1.jpg"

# Logo placeholder — minimal emblem, designed to read cleanly at navbar size.
# (The real official logo replaces this file via scripts/swap-images.sh.)
convert -size 1200x676 gradient:'#2E1A10-#160D07' \
  \( -size 1200x676 radial-gradient:"rgba(198,106,50,0.14)-rgba(0,0,0,0)" \) \
  -compose over -composite \
  -fill none -stroke "$GOLD" -strokewidth 2 \
    -draw "rectangle 26,26 1174,650" \
  -fill none -stroke 'rgba(201,161,90,0.35)' -strokewidth 1 \
    -draw "rectangle 40,40 1160,636" \
  -fill none -stroke "$GOLD" -strokewidth 6 \
    -draw "circle 600,268 600,118" \
  -fill "$CREAM" -font DejaVu-Serif-Bold -pointsize 120 -gravity center \
    -annotate +0-72 "H ◆ T" \
  -gravity south -fill "$GOLD" -font DejaVu-Serif -pointsize 40 \
    -annotate +0+118 "$(spread "HOUSE OF TENDULKAR'S")" \
  -gravity south -fill 'rgba(244,233,215,0.78)' -font DejaVu-Sans -pointsize 24 \
    -annotate +0+74 "$(spread "SEAFOOD RESTAURANT")" \
  -quality 88 assets/img/logo.jpg
echo "made assets/img/logo.jpg (1200x676)"
mk assets/img/hero-seafood-spread.webp  1568x1032 "SEAFOOD SPREAD"       "Hero · Signature Flavours · Gallery"             "house-of-tendulkar-s…webp"
mk assets/img/exterior-signboard.png      880x880 "RESTAURANT EXTERIOR"  "Visit Us · Location · Gallery"                   "Screenshot …161240(1).png"
mk assets/img/signature-thali.png         730x1100 "SIGNATURE THALI"      "Featured Food · Menu · Gallery"                  "Screenshot …161226(1).png"

# ---- Favicons (neutral monogram stand-in until logo-derived favicon is possible) ----
convert -size 512x512 xc:none -fill '#1A100B' \
  -draw 'roundrectangle 0,0 511,511 110,110' \
  -fill none -stroke "$GOLD" -strokewidth 10 -draw "circle 256,256 256,120" \
  -fill "$GOLD" -font DejaVu-Serif-Bold -pointsize 230 -gravity center -annotate +0+6 "H" \
  assets/icons/favicon-512.png
convert assets/icons/favicon-512.png -resize 32x32 assets/icons/favicon-32.png
convert assets/icons/favicon-512.png -resize 180x180 assets/icons/apple-touch-icon.png
echo "favicons done"
