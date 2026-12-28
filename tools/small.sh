#!/bin/bash
# Makes the light copies for the small cards (Trending on Home, Library, topic pages): images/small/<name>.avif, short side 480.
# Run it in the normal Terminal (Claude's sandbox cannot) after a course or topic gets a new card photo:
#   bash tools/small.sh          only what is missing
#   bash tools/small.sh all      everything again
cd "$(dirname "$0")/.." && mkdir -p images/small
for n in $(python3 tools/check.py --card-photos); do
  o="images/small/$n.avif"; [ -s "$o" ] && [ "$1" != all ] && continue
  f="images/$n.jpg"
  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}'); h=$(sips -g pixelHeight "$f" | awk '/pixelHeight/{print $2}')
  if [ "$w" -lt "$h" ]; then r="--resampleWidth"; s=$w; else r="--resampleHeight"; s=$h; fi
  if [ "$s" -gt 480 ]; then sips $r 480 -s format avif -s formatOptions 55 "$f" --out "$o" >/dev/null 2>&1
  else sips -s format avif -s formatOptions 55 "$f" --out "$o" >/dev/null 2>&1; fi
  if [ -s "$o" ]; then echo "$n  $(($(stat -f %z "$f") / 1024)) KB -> $(($(stat -f %z "$o") / 1024)) KB"; else rm -f "$o"; echo "failed: $n"; fi
done
