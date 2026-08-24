#!/usr/bin/env bash
# =============================================================================
# WEBP TWINS FOR THE CLIENT PHOTOGRAPHS
# =============================================================================
#   scripts/media/build-client-webp.sh
#
# Every photograph the client supplied is a JPEG, and they are large: the card
# images sit at 1200–1500px and 230–280 KB each, the square crops at 800×800 and
# 195 KB. A listing page renders twelve of them. Measured against the production
# build, every page in the site was pulling 3.4–4.2 MB of photographs.
#
# Two things were wrong, and this script fixes the second one:
#
#   1. They were being fetched eagerly, so React emitted a preload for each and
#      the page blocked on all twelve before painting. That is fixed in the card
#      components with loading="lazy" — see components/catalog/PackageCard.jsx.
#
#   2. They are JPEG. At the same pixel dimensions and no visible difference,
#      WebP at q76 is 55–70% smaller. 279 KB becomes 129 KB; the 195 KB square
#      crops land around 60 KB.
#
# The JPEGs stay on disk. They are the masters this script re-runs from, they
# are what any hardcoded /img/client/... path still resolves to, and keeping
# them costs nothing that matters.
#
# WHY NOT next/image
#   It would do this at request time and cache the result — but every one of
#   these <img> tags is a plain tag inside template markup, and converting ~40
#   call sites across a template we are keeping intact is a much larger change
#   than re-encoding the files. This is the same win with a smaller diff.
#
# Requires cwebp (brew install webp).
# =============================================================================

set -euo pipefail

cd "$(dirname "$0")/../.."
ROOT="public/img/client"

command -v cwebp >/dev/null || { echo "cwebp not found — brew install webp"; exit 1; }

# Max width per folder. The top level is used both for 3:2 cards and, on a few
# pages, as a full-bleed hero, so it keeps the most room. The square and tall
# crops are only ever cards and never need more than a 2x card slot.
cap_for() {
  case "$1" in
    */sq/*)       echo 900 ;;
    */pt/*)       echo 900 ;;
    */services/*) echo 1600 ;;
    */avatar/*)   echo 200 ;;
    *)            echo 1400 ;;
  esac
}

made=0
saved_before=0
saved_after=0

while IFS= read -r src; do
  out="${src%.*}.webp"

  # Skip anything already current — re-running should be cheap.
  if [ -f "$out" ] && [ "$out" -nt "$src" ]; then continue; fi

  width=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$src")
  cap=$(cap_for "$src")
  target=$(( width > cap ? cap : width ))

  cwebp -quiet -q 76 -resize "$target" 0 "$src" -o "$out"

  saved_before=$(( saved_before + $(stat -f%z "$src") ))
  saved_after=$(( saved_after + $(stat -f%z "$out") ))
  made=$(( made + 1 ))
done < <(find "$ROOT" -type f \( -name '*.jpg' -o -name '*.jpeg' -o -name '*.png' \))

echo "$made files encoded"
if [ "$made" -gt 0 ]; then
  echo "  $(( saved_before / 1024 )) KB of JPEG -> $(( saved_after / 1024 )) KB of WebP"
  echo "  $(( 100 - (saved_after * 100 / saved_before) ))% smaller"
fi
