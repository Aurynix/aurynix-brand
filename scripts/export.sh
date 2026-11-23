#!/usr/bin/env bash
# Renders every PNG / ICO in png/ and favicon/ from the SVG sources in logo/ and social/.
# Needs: rsvg-convert (librsvg) and ImageMagick (magick).  Run: npm run export
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p png favicon

r() { local o=(); [ -n "$2" ] && o+=(-w "$2"); [ -n "$3" ] && o+=(-h "$3"); rsvg-convert "${o[@]}" "$1" -o "$4"; }

# App mark
for s in 16 32 48 64 128 256 512 1024; do r logo/mark.svg $s "" png/mark-$s.png; done
r logo/mark-ink.svg 512 "" png/mark-ink-512.png
r logo/mark-white.svg 512 "" png/mark-white-512.png
r logo/glyph.svg 512 "" png/glyph-512.png
r logo/glyph-white.svg 512 "" png/glyph-white-512.png

# Lockups (1x / 2x / 4x of a 64px-tall lockup)
for v in lockup lockup-dark lockup-white lockup-ink; do
  for m in 1 2 4; do r logo/$v.svg "" $((64*m)) png/$v@${m}x.png; done
done
r logo/lockup-stacked.svg "" 448 png/lockup-stacked@4x.png

# Favicons / PWA
r logo/mark.svg 180 "" favicon/apple-touch-icon.png
r logo/mark.svg 192 "" favicon/icon-192.png
r logo/mark.svg 512 "" favicon/icon-512.png
r logo/mark-maskable.svg 512 "" favicon/icon-maskable-512.png
cp logo/mark.svg favicon/icon.svg
for s in 16 32 48; do r logo/mark.svg $s "" /tmp/aurynix-fav-$s.png; done
magick /tmp/aurynix-fav-16.png /tmp/aurynix-fav-32.png /tmp/aurynix-fav-48.png favicon/favicon.ico
rm -f /tmp/aurynix-fav-*.png

# Social
r social/og-default.svg 1200 630 social/og-default.png
r logo/mark.svg 500 "" social/avatar-500.png

echo "Exported $(ls png favicon social | grep -c '\.\(png\|ico\)$') raster files."
