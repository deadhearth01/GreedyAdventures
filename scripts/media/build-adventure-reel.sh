#!/usr/bin/env bash
# =============================================================================
# Build the looping showreel for the Featured adventure trips panel.
#   bash scripts/media/build-adventure-reel.sh
#
# Takes the five stock clips in public/stock-videos (76 MB of 720p source, far
# too heavy to put on a homepage) and cuts them into one short seamless loop.
#
# WHY THESE CHOICES
#
# One clip per adventure, same length each. The brief is that skydiving and
# paragliding should not outweigh scuba and snowboarding, and equal screen time
# is the most direct way to say that.
#
# Crossfades rather than hard cuts. A hard cut between four unrelated
# environments reads as a slideshow; a half-second dissolve reads as one
# continuous piece of film.
#
# The last clip crossfades back into the first, so the loop point is invisible.
# Without that you get a visible jolt every fourteen seconds, which is exactly
# the thing people notice on a background video.
#
# Encoded at 1280x720 with the subject centred in every clip, because the panel
# is a wide rectangle at rest and a near-square once it collapses — the same
# file has to survive being centre-cropped to both.
#
# Source files stay in the repo untouched; everything here is regenerable.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=public/stock-videos
OUT=public/video
mkdir -p "$OUT"

CLIP=3.6        # seconds of each adventure
FADE=0.55       # crossfade length
W=1280
H=720

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# --- the four cuts -----------------------------------------------------------
# start times chosen from a contact sheet of each source: past the settling
# frames at the head, inside the part where the action actually reads.
#
# Paragliding is framed wide — the wing is a small yellow shape against a
# mountain — so it gets cropped to the middle 62% and scaled back up. Without
# that it is unreadable once the panel collapses to a square.
# Named `take`, not `cut`: a shell function called cut shadows the coreutil,
# and the size report at the bottom of this script pipes into it.
take () { # name  file  start  extra-filter
  ffmpeg -y -v error -ss "$3" -t "$CLIP" -i "$SRC/$2" \
    -vf "${4}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,fps=30,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf 18 "$work/$1.mp4"
}

take sky   sky-diving-stock.mp4      4.2  ""
take para  para-gliding-stock.mp4   12.0  "crop=iw*0.62:ih*0.62:iw*0.19:ih*0.16,"
take scuba scuba-diving-stock.mp4    2.8  ""
take snow  snow-boarding-1-stock.mp4 7.5  ""

# --- stitch, with a wrap-around fade ----------------------------------------
# Each xfade overlaps the pair by FADE, so every join costs FADE seconds of
# total length. The offsets below account for that as they accumulate.
#
# The trailing head-of-sky segment is what the final clip dissolves into; it is
# trimmed off again at the end, leaving a file whose last frame blends into its
# own first frame.
o1=$(echo "$CLIP - $FADE" | bc)
o2=$(echo "2*$CLIP - 2*$FADE" | bc)
o3=$(echo "3*$CLIP - 3*$FADE" | bc)
o4=$(echo "4*$CLIP - 4*$FADE" | bc)
total=$(echo "4*$CLIP - 4*$FADE" | bc)

ffmpeg -y -v error \
  -i "$work/sky.mp4" -i "$work/para.mp4" -i "$work/scuba.mp4" -i "$work/snow.mp4" \
  -i "$work/sky.mp4" \
  -filter_complex "\
    [0][1]xfade=transition=fade:duration=$FADE:offset=$o1[a]; \
    [a][2]xfade=transition=fade:duration=$FADE:offset=$o2[b]; \
    [b][3]xfade=transition=fade:duration=$FADE:offset=$o3[c]; \
    [c][4]xfade=transition=fade:duration=$FADE:offset=$o4,trim=0:$total,setpts=PTS-STARTPTS[v]" \
  -map "[v]" -an -c:v libx264 -preset veryslow -crf 19 \
  -pix_fmt yuv420p "$work/reel-master.mp4"

# --- deliverables ------------------------------------------------------------
# Decorative footage behind a headline does not need to be pristine, and every
# byte here is on the homepage's critical path. CRF is pushed well past what
# you would accept for a hero video, and it holds up because the panel is never
# full-bleed and the clips are always moving.
#
# Two widths so a phone is not made to download a desktop-sized file.
# xfade hands back 4:4:4, which main-profile h264 cannot carry, so every
# encode below re-asserts yuv420p rather than inheriting it.
encode () { # width  crf  outfile
  ffmpeg -y -v error -i "$work/reel-master.mp4" \
    -vf "scale=$1:-2,format=yuv420p" -an \
    -c:v libx264 -profile:v main -preset veryslow -crf "$2" \
    -movflags +faststart -g 60 "$OUT/$3"
}

encode 1280 30 adventure-reel.mp4
encode  720 32 adventure-reel-720.mp4

# No VP9 build. It was tried at several CRFs and came out larger than the h264
# every time on this footage — fast-moving grain from snow and water is close to
# the worst case for VP9's block partitioning. A second format that is bigger
# than the one it replaces is just another file to keep in sync.

# Poster: first frame, so the panel paints something instantly and the video
# fades in over it rather than over an empty box.
ffmpeg -y -v error -i "$work/reel-master.mp4" -frames:v 1 -q:v 6 "$OUT/adventure-reel-poster.jpg"

printf '\n%-34s %s\n' "file" "size"
for f in "$OUT"/adventure-reel*; do printf '%-34s %s\n' "$(basename "$f")" "$(du -h "$f" | cut -f1)"; done
printf '\nloop length: %ss\n' "$total"
