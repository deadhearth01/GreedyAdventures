#!/usr/bin/env bash
# =============================================================================
# The portrait cut of the hero reel, for phones.
#   bash scripts/media/build-hero-reel-portrait.sh
#
# WHY THIS EXISTS
#
# The hero film was served to phones as hero-reel-720.mp4, which is 720x406 —
# a landscape frame. A phone hero is portrait: roughly 414x896 CSS pixels. To
# cover that box the browser scales the film until its *height* fits, so 406px
# of height is stretched to 896 (2.2x) and the width blows out to 1584px, of
# which the phone shows 414. The reader is looking at a quarter of the frame,
# upscaled 2.2 times. That is the blur.
#
# This builds the same edit cropped to 9:16 instead, so the frame is portrait
# before it ever reaches the browser. Covering the same box then needs 1.24x
# rather than 2.2x, and shows 82% of the frame's width rather than 26%.
#
# THE CEILING
#
# The stock footage is 1280x720. A 9:16 crop of that is 405x720 of real detail,
# and no encode adds detail that was never shot. The output is written at
# 720x1280 so high-DPR phones have pixels to work with, but the honest limit is
# the source: genuinely sharp portrait video needs portrait-shot or 4K stock.
# This is a large improvement, not a perfect one.
#
# The takes and their in-points match build-hero-reel.sh exactly, so the two
# cuts stay the same film.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=public/stock-videos
OUT=public/video
mkdir -p "$OUT"

# 9:16. Written at 720 wide so a 3x phone has something to work with.
W=720
H=1280

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# name  file  start  duration  extra-filter
# `increase` scales the short edge to the target first, so the portrait crop
# always has pixels to take from a landscape source.
take () {
  ffmpeg -y -v error -ss "$3" -t "$4" -i "$SRC/$2" \
    -vf "${5}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,fps=30,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf 20 "$work/$1.mp4"
}

take a sky-diving-stock.mp4       8.4 2.6 ""
take b snow-boarding-2-stock.mp4  4.0 2.2 ""
take c scuba-diving-stock.mp4     8.6 2.2 ""
take d para-gliding-stock.mp4    26.0 2.4 "crop=iw*0.58:ih*0.58:iw*0.21:ih*0.12,"
take e snow-boarding-1-stock.mp4 18.0 2.0 ""
take f sky-diving-stock.mp4       1.6 2.4 ""

for n in a b c d e f; do echo "file '$work/$n.mp4'" >> "$work/list.txt"; done

ffmpeg -y -v error -f concat -safe 0 -i "$work/list.txt" -c copy "$work/master.mp4"

# QUALITY IS STANDARD, NOT SQUEEZED
# crf 26 at the source frame rate — the same class of encode as the landscape
# cut, and the point on the x264 scale where compression artefacts stop being
# visible on this kind of material. An earlier pass at crf 34 halved the file
# and it showed: banding in the sky gradients and mush in the snow spray, which
# is precisely the footage this reel is made of.
#
# `veryslow` buys back roughly a fifth of the bytes at identical quality. It
# costs encode time once, here, and nothing at all for the reader.
ffmpeg -y -v error -i "$work/master.mp4" \
  -an -c:v libx264 -preset veryslow -crf 26 -movflags +faststart \
  "$OUT/hero-reel-portrait.mp4"

# The poster is the first frame of this cut, so the still and the film are the
# same shot — the previous mobile poster was the landscape frame.
ffmpeg -y -v error -i "$OUT/hero-reel-portrait.mp4" -frames:v 1 -q:v 4 \
  "$OUT/hero-reel-portrait-poster.jpg"

echo "built:"
ls -la "$OUT/hero-reel-portrait.mp4" "$OUT/hero-reel-portrait-poster.jpg"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$OUT/hero-reel-portrait.mp4"
