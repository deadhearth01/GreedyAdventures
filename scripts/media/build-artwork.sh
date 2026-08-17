#!/usr/bin/env bash
# =============================================================================
# Export the commissioned artwork into the sizes the site serves.
#   bash scripts/media/build-artwork.sh
#
# The masters are 4k–6k PNGs, 10–30 MB each, sitting in assets/source (which is
# gitignored — they exist to be re-exported from, not to be shipped or
# versioned). Nothing in public/ should ever be hand-edited; regenerate here.
#
# WHY TWO FORMATS AND TWO WIDTHS
#
# webp is roughly half the bytes of jpg at the same visible quality on this kind
# of material, and every browser we care about takes it — but a jpg sits beside
# each one so nothing is ever a blank box. The browser fetches exactly one.
# The narrow variants exist so a phone is not sent a 2400px file to display at
# 400px, which is most of the weight of a page for none of the benefit.
#
# QUALITY
#
# These are photographs behind or beside text, not gallery prints. Quality is
# set where the artefacts are invisible at the size displayed and the files stay
# in tens of kilobytes — a hero that costs a megabyte is a hero most people
# scroll past before it arrives.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=assets/source/requested-2026-08-17
mkdir -p public/img/blog public/img/adventures public/img/client/sq

# out-base  width  quality-webp  quality-jpg  source
export_pair () {
  local out="$1" w="$2" qw="$3" qj="$4" src="$5"
  ffmpeg -y -v error -i "$src" -vf "scale=${w}:-2" -quality "$qw" "${out}.webp"
  ffmpeg -y -v error -i "$src" -vf "scale=${w}:-2" -q:v "$qj"     "${out}.jpg"
}

# A square centre-crop, for the card variants. force_original_aspect_ratio
# scales the short edge up to the target first so the crop never runs out of
# pixels on a non-square master.
export_square () {
  local out="$1" size="$2" src="$3"
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${size}:${size}:force_original_aspect_ratio=increase,crop=${size}:${size}" \
    -quality 82 "${out}.webp"
  ffmpeg -y -v error -i "$src" \
    -vf "scale=${size}:${size}:force_original_aspect_ratio=increase,crop=${size}:${size}" \
    -q:v 4 "${out}.jpg"
}

echo "blog"
# The wide one keeps its 2.4:1 frame; the mobile crop is a separate master shot
# taller, because cropping the wide one to portrait loses the doorframe that
# gives the picture its point of view.
export_pair public/img/blog/hero    2400 82 4 "$SRC/Blog Hero _ Aircraft Door Coastline.png"
export_pair public/img/blog/hero-sm 1200 80 5 "$SRC/Blog Hero Mobile Crop.png"

echo "adventure heroes"
export_pair public/img/adventures/skydiving-hero     2400 82 4 "$SRC/Skydiving Hero.png"
export_pair public/img/adventures/paragliding-hero   2400 82 4 "$SRC/Paragliding Hero.png"
export_pair public/img/adventures/scuba-diving-hero  2400 82 4 "$SRC/Scuba Diving Hero.png"
# The flat-light variant, which is what the brief asked for — Gulmarg in January
# is overcast, and the bluebird version sells a resort we do not run.
export_pair public/img/adventures/snowboarding-hero  2400 82 4 "$SRC/Snowboarding Hero _ Flat Light.png"

echo "adventure cards"
export_square public/img/adventures/skydiving-card    1200 "$SRC/Skydiving Card Square.png"
export_square public/img/adventures/paragliding-card  1200 "$SRC/Paragliding Card Square.png"
export_square public/img/adventures/scuba-diving-card 1200 "$SRC/Scuba Card Square.png"
export_square public/img/adventures/snowboarding-card 1200 "$SRC/Snowboarding Card Square.png"

echo "listing heroes"
# The two unnamed variants that came with the delivery are alternate takes on
# the blog hero — the same view out of an aircraft door. They are wasted sitting
# in a folder, and both listing pages below open on a grey band, so they go
# there: Generation 2 has the better light and gets the trips page, which sells
# travel; the flatter one goes to /book, where a filter panel sits over it.
export_pair public/img/adventures/trips-hero 2400 82 4 "$SRC/Generation 2.png"
export_pair public/img/adventures/book-hero  2400 82 4 "$SRC/Generation.png"

# The bluebird snowboarding take, as the Learn page's hero.
#
# Learn covers courses across all four adventures, so strictly it wants an image
# that is not any one sport — which nobody has shot yet. This is the closest
# honest fit: it is the only unused wide master, it is about being taught to
# ride rather than about the sport itself, and it is visually far enough from
# the flat-light Gulmarg hero that the two never read as the same picture.
# Flagged in docs/image-requests.md as worth replacing with a purpose-shot one.
export_pair public/img/adventures/learn-hero 2400 82 4 "$SRC/Snowboarding Hero.png"

echo "shop"
# The kit flat-lay. This is what the shop hero was waiting for — the page has an
# existsSync check on the exported jpg, so writing it here is all that is needed
# to switch the page off its plain fallback.
mkdir -p public/img/shop
export_pair public/img/shop/hero 2400 82 4 "assets/source/shop-kit-flatlay.png"

echo "product photographs for the non-skydiving sports"
# Every paragliding, diving and snowboarding product was pointing at a skydiving
# photograph — a parachute canopy stood in for a paraglider, an aerial of
# Thailand stood in for a reef, and a Russian dropzone stood in for Gulmarg. The
# client has real artwork for all three now, so these give each sport two frames
# of its own to draw on: the wide hero crop and the square card crop.
#
# They land in public/img/client, which is where img() resolves catalogue
# filenames from — the same convention the skydiving photographs already use.
product () { # name  master
  ffmpeg -y -v error -i "$SRC/$2.png" -vf "scale=1200:800:force_original_aspect_ratio=increase,crop=1200:800" -q:v 4 "public/img/client/$1.jpg"
  ffmpeg -y -v error -i "$SRC/$2.png" -vf "scale=800:800:force_original_aspect_ratio=increase,crop=800:800"   -q:v 4 "public/img/client/sq/$1.jpg"
}

product paragliding-flight  "Paragliding Hero"
product paragliding-wing    "Paragliding Card Square"
product scuba-reef          "Scuba Diving Hero"
product scuba-divers        "Scuba Card Square"
product snowboarding-ride   "Snowboarding Hero _ Flat Light"
product snowboarding-trees  "Snowboarding Card Square"

echo "trip photographs"
# These replace frames pulled from the stock videos. The catalogue stores a bare
# filename and resolves it through img(); the wide file lives at the root of
# client/ and the square in client/sq/, which is the convention the rest of the
# catalogue already follows.
for pair in \
  "paragliding-trip|Paragliding Trip _ Bir Billing" \
  "scuba-trip|Scuba Trip _ Koh Tao Deck" \
  "snowboarding-trip|Snowboarding Trip _ Gulmarg"
do
  name="${pair%%|*}"; file="${pair##*|}"
  ffmpeg -y -v error -i "$SRC/$file.png" -vf "scale=1200:800:force_original_aspect_ratio=increase,crop=1200:800" -q:v 4 "public/img/client/$name.jpg"
  ffmpeg -y -v error -i "$SRC/$file.png" -vf "scale=800:800:force_original_aspect_ratio=increase,crop=800:800"   -q:v 4 "public/img/client/sq/$name.jpg"
done

printf '\n%-44s %s\n' file size
for f in public/img/blog/hero* public/img/adventures/* public/img/client/*-trip.jpg public/img/client/sq/*-trip.jpg; do
  printf '%-44s %s\n' "${f#public/img/}" "$(du -h "$f" | /usr/bin/cut -f1)"
done
