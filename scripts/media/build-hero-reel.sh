#!/usr/bin/env bash
# =============================================================================
# Build the hero showreel.
#   bash scripts/media/build-hero-reel.sh
#
# A second, separate edit from the trips reel. Same five sources, different cuts
# and a different rhythm — the two play within a screen of each other and would
# be obviously the same footage if they shared in-points.
#
# HOW THIS ONE IS CUT
#
# Shorter segments than the trips reel, and mixed transitions. Six cuts averaging
# 2.2s, some hard, some dissolved. An edit that dissolves between every shot has
# one texture and reads as a screensaver; cutting hard on the fast material and
# dissolving on the slow, wide material is what makes it read as edited rather
# than assembled.
#
# The order is deliberate too: open on the widest, most vertiginous shot, then
# alternate air and ground so no two adjacent clips share a palette.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=public/stock-videos
OUT=public/video
mkdir -p "$OUT"

W=1280
H=720

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# name  file  start  duration  extra-filter
take () {
  ffmpeg -y -v error -ss "$3" -t "$4" -i "$SRC/$2" \
    -vf "${5}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,fps=30,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf 18 "$work/$1.mp4"
}

# Different in-points from the trips reel throughout.
take a sky-diving-stock.mp4       8.4 2.6 ""
take b snow-boarding-2-stock.mp4  4.0 2.2 ""
take c scuba-diving-stock.mp4     8.6 2.2 ""
take d para-gliding-stock.mp4    26.0 2.4 "crop=iw*0.58:ih*0.58:iw*0.21:ih*0.12,"
take e snow-boarding-1-stock.mp4 18.0 2.0 ""
take f sky-diving-stock.mp4       1.6 2.4 ""

# Hard cuts inside the fast run (b→c→e), dissolves around the wide shots.
# xfade with duration 0 is not a no-op, so hard cuts are done by concat and the
# dissolved joins are layered on top of the result.
concat () { # out  in...
  local out="$1"; shift
  : > "$work/list.txt"
  for f in "$@"; do echo "file '$work/$f.mp4'" >> "$work/list.txt"; done
  ffmpeg -y -v error -f concat -safe 0 -i "$work/list.txt" -c copy "$work/$out.mp4"
}

concat fast b c
concat tail e f

# a --dissolve--> [b|c] --dissolve--> d --dissolve--> [e|f] --dissolve--> a
FADE=0.5
dur () { ffprobe -v error -show_entries format=duration -of csv=p=0 "$work/$1.mp4"; }

d_a=$(dur a); d_fast=$(dur fast); d_d=$(dur d); d_tail=$(dur tail)
o1=$(echo "$d_a - $FADE" | bc)
o2=$(echo "$o1 + $d_fast - $FADE" | bc)
o3=$(echo "$o2 + $d_d - $FADE" | bc)
o4=$(echo "$o3 + $d_tail - $FADE" | bc)
total=$(echo "$o4" | bc)

ffmpeg -y -v error \
  -i "$work/a.mp4" -i "$work/fast.mp4" -i "$work/d.mp4" -i "$work/tail.mp4" -i "$work/a.mp4" \
  -filter_complex "\
    [0][1]xfade=transition=fade:duration=$FADE:offset=$o1[x1]; \
    [x1][2]xfade=transition=fade:duration=$FADE:offset=$o2[x2]; \
    [x2][3]xfade=transition=fade:duration=$FADE:offset=$o3[x3]; \
    [x3][4]xfade=transition=fade:duration=$FADE:offset=$o4,trim=0:$total,setpts=PTS-STARTPTS[v]" \
  -map "[v]" -an -c:v libx264 -preset veryslow -crf 19 -pix_fmt yuv420p "$work/master.mp4"

# Two widths. The hero plays immediately on load rather than on scroll, so this
# is on the critical path in a way the trips reel is not — the CRF is pushed
# harder and a phone never fetches the desktop file.
ffmpeg -y -v error -i "$work/master.mp4" -vf "scale=1280:-2,format=yuv420p" -an \
  -c:v libx264 -profile:v main -preset veryslow -crf 31 -movflags +faststart -g 60 \
  "$OUT/hero-reel.mp4"
ffmpeg -y -v error -i "$work/master.mp4" -vf "scale=720:-2,format=yuv420p" -an \
  -c:v libx264 -profile:v main -preset veryslow -crf 33 -movflags +faststart -g 60 \
  "$OUT/hero-reel-720.mp4"

ffmpeg -y -v error -i "$work/master.mp4" -frames:v 1 -q:v 5 "$OUT/hero-reel-poster.jpg"

printf '\n%-30s %s\n' file size
for f in "$OUT"/hero-reel*; do printf '%-30s %s\n' "$(basename "$f")" "$(du -h "$f" | /usr/bin/cut -f1)"; done
printf '\nlength: %ss\n' "$total"
