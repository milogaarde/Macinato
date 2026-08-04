#!/usr/bin/env bash
# Regenerates lib/blur.ts from the real media in public/journey.
# Run after dropping in new Higgsfield assets. Requires ffmpeg on PATH.
set -euo pipefail
cd "$(dirname "$0")/.."
FF="${FFMPEG:-ffmpeg}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

blur() {
  "$FF" -y -loglevel error -i "$1" -vf "scale=w=$2:h=$3:flags=lanczos" -q:v 22 "$TMP/b.jpg"
  printf 'data:image/jpeg;base64,%s' "$(base64 -i "$TMP/b.jpg" | tr -d '\n')"
}

{
  echo "/**"
  echo " * Tiny base64 LQIPs, generated from the real assets by scripts/gen-blur.sh."
  echo " * Do not edit by hand."
  echo " */"
  echo ""
  echo "export const BLUR = {"
  echo "  harvest: '$(blur public/journey/harvest/harvest-poster.jpg 12 7)',"
  echo "  transport: '$(blur public/journey/transport/strip-01.jpg 12 8)',"
  echo "  cart: '$(blur public/journey/cart/cart-poster.jpg 12 7)',"
  echo "  bags: '$(blur public/journey/bags/bags.jpg 12 7)',"
  echo "  bagSingle: '$(blur public/journey/bags/bag-single.png 9 12)',"
  echo "} as const;"
} > lib/blur.ts

echo "wrote lib/blur.ts"
