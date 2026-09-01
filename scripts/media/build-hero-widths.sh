#!/usr/bin/env bash
# =============================================================================
# Responsive widths for every page hero.
#   bash scripts/media/build-hero-widths.sh
#
# WHY THIS EXISTS
#
# The heroes are 2400px wide — the right size for a 5K display, and the wrong
# size for everything else. Every one of them was being served whole to every
# device: a 390px phone downloaded 515KB of trips-hero.jpg to paint a box 390
# CSS pixels across. That is roughly 40x more pixels than the screen can show,
# on the one image the page blocks on.
#
# It got worse, not better, with the immersive hero: the picture is now the
# first 60% of the viewport rather than a 340px band, so it is unambiguously the
# Largest Contentful Paint on all fifteen of these pages.
#
# WHAT THIS BUILDS
#
# Four widths per hero, in webp and jpg. PageHero emits them as a srcset with
# `sizes="100vw"`, so the browser picks one before it downloads anything — it
# does that from the srcset alone, without waiting for CSS or layout.
#
#   720   phones at 1x-2x
#   1200  phones at 3x, small laptops
#   1800  most laptops
#   2400  the existing master, untouched
#
# The 2400 files are left exactly as they are. They are already in git, already
# correct, and rewriting them would put a large binary diff in the history for
# no change in what anyone sees.
#
# The originals are the files in public/img, not the masters in assets/source —
# these are downscales of what is already shipping, so this script is safe to
# run on a clean checkout without the source archive.
# =============================================================================

set -euo pipefail
cd "$(dirname "$0")/../.."

WIDTHS=(720 1200 1800)

# Every hero PageHero can be asked for. Extensionless where a webp/jpg pair
# exists; the client's own photographs are jpg-only.
HEROES=(
  public/img/adventures/trips-hero.jpg
  public/img/adventures/learn-hero.jpg
  public/img/adventures/book-hero.jpg
  public/img/adventures/skydiving-hero.jpg
  public/img/adventures/paragliding-hero.jpg
  public/img/adventures/scuba-diving-hero.jpg
  public/img/adventures/snowboarding-hero.jpg
  public/img/blog/hero.jpg
  # The blog's portrait companion for phones. It was missing from this list, so
  # PageHero offered hero-sm-720/1200/1800 in the mobile srcset and the browser
  # 404'd on the one it picked — a mobile hero that resolved to nothing on the
  # one page that has an art-directed crop.
  public/img/blog/hero-sm.jpg
  public/img/shop/hero.jpg
  public/img/client/about-hero.jpg
  public/img/client/dropzone.jpg
  public/img/client/first-chat.jpg
  public/img/client/ground-school.jpg
)

built=0
for src in "${HEROES[@]}"; do
  [ -f "$src" ] || { echo "skip (missing): $src"; continue; }

  base="${src%.jpg}"
  full=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$src")

  for w in "${WIDTHS[@]}"; do
    # No upscaling. A 1350px-wide client photograph has no 1800 variant, and
    # inventing one would mean sending more bytes for a softer picture.
    [ "$full" -le "$w" ] && continue

    # -q:v 3 rather than the default: this is a photograph under white type at
    # full-bleed, and jpg ringing shows up along the letterforms first.
    ffmpeg -y -v error -i "$src" -vf "scale=${w}:-2:flags=lanczos" -q:v 3 "${base}-${w}.jpg"
    # 82 is where cwebp stops being visibly different from the source on
    # photographic material and is still around half the jpg's bytes.
    cwebp -quiet -q 82 -m 6 "${base}-${w}.jpg" -o "${base}-${w}.webp"
    built=$((built + 1))
  done
done

echo
echo "built $built variants"
du -ch public/img/**/*-720.* 2>/dev/null | tail -1 || true
