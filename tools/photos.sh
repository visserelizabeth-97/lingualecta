#!/bin/bash
# Makes a small AVIF copy of new photos. Run it in the normal Terminal (Claude's sandbox cannot):
#   bash tools/photos.sh images/one.jpg images/two.jpg
# The copy always has an even width and height: Chrome shows an AVIF with an odd size as an empty box.
for f in "$@"; do
  o="${f%.*}.avif"; [ -n "$OUT" ] && o="$OUT/$(basename "$o")"
  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}'); h=$(sips -g pixelHeight "$f" | awk '/pixelHeight/{print $2}')
  if ! sips --cropToHeightWidth $((h / 2 * 2)) $((w / 2 * 2)) -s format avif ${Q:+-s formatOptions $Q} "$f" --out "$o" >/dev/null 2>&1 || [ ! -s "$o" ]; then echo "failed: $f (use the .jpg in the course)"; continue; fi
  a=$(stat -f %z "$o"); b=$(stat -f %z "$f")
  if [ -z "$OUT" ] && [ "$a" -ge $((b * 9 / 10)) ]; then rm "$o"; echo "not smaller, use the .jpg: $f"; else echo "$o  $((b / 1024)) KB -> $((a / 1024)) KB"; fi
done
