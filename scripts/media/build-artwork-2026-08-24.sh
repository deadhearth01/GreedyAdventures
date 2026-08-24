#!/usr/bin/env bash
# =============================================================================
# Export the 2026-08-24 artwork batch into the sizes the site serves.
#   bash scripts/media/build-artwork-2026-08-24.sh
#
# The masters are 3k–5k PNGs, 8–22 MB each, in assets/source/requested-2026-08-24
# (gitignored — they exist to be re-exported from, not shipped). Nothing in
# public/ is hand-edited; regenerate here.
#
# This batch fills the slots listed in docs/image-prompts.md, and in particular
# fixes the four destination cards that were showing the wrong country:
#   Bir Billing was a photograph of Nepal, Gulmarg was Russia, Koh Tao was a
#   generic coastline, and Pokhara was a skydiving shot sitting on the
#   paragliding page.
#
# Conventions match scripts/media/build-artwork.sh: webp and jpg side by side,
# the browser fetches exactly one, and nothing is upscaled past its master.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=assets/source/requested-2026-08-24
mkdir -p public/img/adventures public/img/client/sq public/img/client/pt

if [ ! -d "$SRC" ]; then
  echo "Masters not found at $SRC — unzip the batch there first." >&2
  exit 1
fi

# out-base  width  quality-webp  quality-jpg  source
export_pair () {
  local out="$1" w="$2" qw="$3" qj="$4" src="$5"
  ffmpeg -y -v error -i "$src" -vf "scale=${w}:-2" -quality "$qw" "${out}.webp"
  ffmpeg -y -v error -i "$src" -vf "scale=${w}:-2" -q:v "$qj"     "${out}.jpg"
}

# A square centre-crop for card variants. force_original_aspect_ratio=increase
# scales the short edge up to the target first, so the crop never runs out of
# pixels on a master that is not already square.
export_square () {
  local out="$1" size="$2" src="$3"
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${size}:${size}:force_original_aspect_ratio=increase,crop=${size}:${size}" \
    -quality 82 "${out}.webp"
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${size}:${size}:force_original_aspect_ratio=increase,crop=${size}:${size}" \
    -q:v 4 "${out}.jpg"
}

# A 3:4 portrait crop, for the destination cards. Same increase-then-crop rule.
export_tall () {
  local out="$1" w="$2" src="$3"
  local h=$(( w * 4 / 3 ))
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}" \
    -quality 82 "${out}.webp"
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}" \
    -q:v 4 "${out}.jpg"
}

echo "adventure heroes  (16:9, 2400)"
export_pair public/img/adventures/skydiving-hero     2400 82 4 "$SRC/Skydiving Hero.png"
export_pair public/img/adventures/paragliding-hero   2400 82 4 "$SRC/Paragliding Hero.png"
export_pair public/img/adventures/scuba-diving-hero  2400 82 4 "$SRC/Scuba Diving Hero.png"
export_pair public/img/adventures/snowboarding-hero  2400 82 4 "$SRC/Snowboarding Hero.png"

echo "adventure index tiles  (1:1, 1200)"
# These four sit side by side in one collage on /adventures, so they are
# exported at identical settings — a quality difference between neighbours in a
# single strip is more visible than the absolute quality of any one of them.
export_square public/img/adventures/skydiving-card    1200 "$SRC/Skydiving Index Tile.png"
export_square public/img/adventures/paragliding-card  1200 "$SRC/Paragliding Index Tile.png"
export_square public/img/adventures/scuba-diving-card 1200 "$SRC/Scuba Index Tile.png"
export_square public/img/adventures/snowboarding-card 1200 "$SRC/Snowboarding Index Tile.png"

echo "destination cards  (3:4, 1200x1600)"
# Only the tall crop: the destination detail page is a listing and does not use
# a photograph, so these appear on cards and nowhere else.
export_tall public/img/client/pt/pokhara     1200 "$SRC/Pokhara Destination Card.png"
export_tall public/img/client/pt/bir-billing 1200 "$SRC/Bir Billing Destination Card.png"
export_tall public/img/client/pt/koh-tao     1200 "$SRC/Koh Tao Destination Card.png"
export_tall public/img/client/pt/gulmarg     1200 "$SRC/Gulmarg Destination Card.png"

echo "product cards  (1:1, 1200)"
export_square public/img/client/sq/paragliding-phewa   1200 "$SRC/Paragliding Phewa Product Card.png"
export_square public/img/client/sq/paragliding-kangra  1200 "$SRC/Paragliding Kangra Product Card.png"
export_square public/img/client/sq/paragliding-course  1200 "$SRC/Paragliding Course Product Card.png"
export_square public/img/client/sq/scuba-discover      1200 "$SRC/Scuba Discover Product Card.png"
export_square public/img/client/sq/scuba-openwater     1200 "$SRC/Scuba Open Water Product Card.png"
export_square public/img/client/sq/snowboard-gulmarg   1200 "$SRC/Snowboard Gulmarg Product Card.png"
export_square public/img/client/sq/skydiving-tandem    1200 "$SRC/Skydiving Product Card.png"
export_square public/img/client/sq/skydiving-exit      1200 "$SRC/Skydiving Product Card 2.png"

echo "wide  (3:2, 2400)"
export_pair public/img/client/paragliding-wide 2400 82 4 "$SRC/Paragliding Wide _ Blog.png"
export_pair public/img/client/skydiving-wide   2400 82 4 "$SRC/Skydiving Wide _ Blog.png"
export_pair public/img/client/cta-band         2400 82 4 "$SRC/CTA Band Background.png"

# The two wide shots are also used as the second slide on a product card, which
# is a square box — so they need the square crop as well as the wide one. A wide
# file referenced from a card slot resolves to sq/<name>.webp and 404s.
export_square public/img/client/sq/paragliding-wide 1200 "$SRC/Paragliding Wide _ Blog.png"
export_square public/img/client/sq/skydiving-wide   1200 "$SRC/Skydiving Wide _ Blog.png"

echo "aircraft door  (16:9, 2400)"
# Generated against the "homepage video poster" prompt. It is NOT written over
# public/video/hero-reel-poster.jpg, because that poster is the first frame of
# real footage — replacing it with a generated still would show one picture and
# then cut to a different scene the moment the video plays. Kept as a normal
# wide image, which is what it is good for.
export_pair public/img/client/aircraft-door 2400 82 4 "$SRC/Homepage Video Poster.png"

echo
echo "done. sizes:"
du -sh public/img/adventures public/img/client/sq public/img/client/pt 2>/dev/null || true
