#!/usr/bin/env bash
# Renders every PNG / ICO in png/ and favicon/ from the SVGs in logo/, and the
# maskable PWA icon. The logo SVGs are the designer's Logo 2.0 files: edit them
# only by replacing them with new files from the designer.
# Needs: rsvg-convert (librsvg).  Run: npm run export
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p png favicon

r() { local o=(); [ -n "$2" ] && o+=(-w "$2"); [ -n "$3" ] && o+=(-h "$3"); rsvg-convert "${o[@]}" "$1" -o "$4"; }

# App icon (burgundy tile) and monogram
for s in 16 32 48 64 128 256 512 1024; do r logo/monogram-app-icon.svg $s "" png/app-icon-$s.png; done
for v in light dark; do r logo/monogram-$v.svg 512 "" png/monogram-$v-512.png; done

# Lockups, wordmark and display logo at 1x / 2x / 4x of a 64px height.
# Small-size files are drawn for 24–60 px; the regular ones for larger sizes.
for v in lockup-light lockup-dark wordmark-light wordmark-dark display-light display-dark; do
  for m in 2 4; do r logo/$v.svg "" $((64*m)) png/$v@${m}x.png; done
done
for v in lockup-small-light lockup-small-dark lockup-ar-small-light lockup-ar-small-dark wordmark-small-light wordmark-small-dark; do
  for m in 1 2; do r logo/$v.svg "" $((40*m)) png/$v@${m}x.png; done
done

# Maskable PWA icon: full-bleed burgundy square, monogram scaled into the 80% safe zone.
sed -e 's/rx="112"//' -e 's#\(<rect[^>]*/>\)#\1<g transform="translate(256 256) scale(.8) translate(-256 -256)">#' -e 's#</svg>#</g></svg>#' \
  logo/monogram-app-icon.svg > favicon/icon-maskable.svg

# Favicons / PWA. favicon.ico, apple-touch-icon.png and icon-512.png are the designer's
# own files from Logo 2.0 and are not regenerated here.
cp logo/monogram-app-icon.svg favicon/icon.svg
r logo/monogram-app-icon.svg 192 "" favicon/icon-192.png
r favicon/icon-maskable.svg 512 "" favicon/icon-maskable-512.png

# Social avatar (the Open Graph cards in social/ come from aurynix.dev; see the README)
mkdir -p social
r logo/monogram-app-icon.svg 500 "" social/avatar-500.png

echo "Exported $(find png favicon social -name '*.png' -o -name '*.ico' | wc -l) raster files."
