#!/bin/bash
# Makes a small AVIF copy of new photos. Run it in the normal Terminal (Claude's sandbox cannot):
#   bash tools/photos.sh images/one.jpg images/two.jpg
for f in "$@"; do
  o="${f%.*}.avif"
  if ! sips -s format avif "$f" --out "$o" >/dev/null 2>&1 || [ ! -s "$o" ]; then echo "failed: $f (use the .jpg in the course)"; continue; fi
  a=$(stat -f %z "$o"); b=$(stat -f %z "$f")
  if [ "$a" -ge $((b * 9 / 10)) ]; then rm "$o"; echo "not smaller, use the .jpg: $f"; else echo "$o  $((b / 1024)) KB -> $((a / 1024)) KB"; fi
done
