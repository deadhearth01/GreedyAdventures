#!/usr/bin/env bash
# Optimise the footer banner from its master.
#   bash scripts/media/build-footer-banner.sh
#
# The master is a 6336px PNG at 4 MB. It is mostly flat colour and soft gradient,
# which is webp's best case — 41 KB at 1920px, about a hundredth of the original,
# with no visible difference at the size it is displayed.
#
# Two widths so a phone is not sent a desktop file, and a jpg beside each webp
# for anything that cannot take webp. The browser fetches exactly one.
set -euo pipefail
cd "$(dirname "$0")/../.."

# The version carrying the wordmark. The plain one is kept beside it in case
# the text ever needs to come back out.
SRC=assets/source/shiva-footer-banner-withtext.png
OUT=public/img/footer
mkdir -p "$OUT"

ffmpeg -y -v error -i "$SRC" -vf "scale=1920:-1" -quality 82 "$OUT/shiva-banner.webp"
ffmpeg -y -v error -i "$SRC" -vf "scale=1920:-1" -q:v 5     "$OUT/shiva-banner.jpg"
ffmpeg -y -v error -i "$SRC" -vf "scale=1100:-1" -quality 80 "$OUT/shiva-banner-sm.webp"
ffmpeg -y -v error -i "$SRC" -vf "scale=1100:-1" -q:v 5      "$OUT/shiva-banner-sm.jpg"

printf '%-28s %s\n' "$(basename "$SRC")" "$(du -h "$SRC" | /usr/bin/cut -f1)"
for f in "$OUT"/shiva-banner*; do printf '%-28s %s\n' "$(basename "$f")" "$(du -h "$f" | /usr/bin/cut -f1)"; done
