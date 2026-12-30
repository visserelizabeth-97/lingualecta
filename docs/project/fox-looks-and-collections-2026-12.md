# Fox looks, animals, collections and streak (14 Dec 2026)

**Replaced on 30 Dec 2026:** the streak page, `LFreezeNote`, `LAniCelebrate`, the gold flame and choosing an animal. How it is now: `streak-and-popups-rules-2026-12.md`.

> **Changed on 28 December 2026 (user):** one find per course instead of one per lesson. Each lesson opens a lock on the chest; the last lock opens the chest. A fox look is for a set of courses: Chef = pasta + pizza, Scientist = DNA + CRISPR + CRISPR: chi decide?. The other looks wait for a set. Things without a course yet say "placeholder". Learners keep everything they had. The rules live in `lessons/shared/ll-finds.js`; where the notes below say something else, they are out of date.

## Unlock rules (user, 14 Dec) — the full list is the "What unlocks what" artboard on the streak board
- Words and grammar must be MASTERED (word stage ≥ 4; pattern status "mastered"). Always say "mastered", never "learned".
- Animals (21 Dec: the user's own drawings in images/animals; all other animals deleted): Fox from the start · Arctic Fox at 20 mastered words · Wolf / Pug: 10-day streak (then 15) · Rhino / Elephant / Tiger / Jaguar: 5 full scenes of Italian in Action (then 10, 15, 20; changed 30 Dec, was full courses) · Dragon / Kraken / Griffin (legendary): 30-day streak (then 60, 90) · any locked animal: $1.50 (payments later). Words-50 and grammar milestones unlock no animal now. Phrases don't unlock animals.
- Streak rewards use the best streak ever reached, so a broken streak never takes anything away.
- Looks: Adventurer + Scholar open; every other look = finish its whole course; Centurion = 100-day streak. The chosen animal wears the looks.
- 365-day streak: golden ring on the profile button.
- Collections: each item belongs to one course; found by doing a lesson of it. Carbonara, pizza and La Terra from the start.
- Lessons: chest → Museum / Bestiary. The 4 warm-up words are NOT added automatically (user, 20 Dec 15:21): after a card is flipped, a round "+ My Words" button sits a little higher on the card; tapping it adds the word ("✓ In My Words").
- Items with no course yet show "Coming soon, in a new course." on their lock sheet.

## Streak in the app (commits 105e928, de921d8, a4d7b00)
- llStreakInfo(e): days from llDays; freezes 1 per 7 days in a row, max 2, used automatically on a missed day (frozen day keeps the streak, doesn't add to it); returns n, best, fr, frozen.
- Home: the flame pill is a button (border, shadow, chevron) coloured by n (grey 0, orange 1–6, gold 7–29, blue 30–99, purple 100+); pulses on the first Home visit (lingualecta:pillpulse). Tap → LStreakPage (portal to body): close X, big flame + number + "giorni di fila · days in a row", week row (done / frozen / today), next reward card, ladder 3–365. No title, no record line, no freeze card (user deleted them).
- LFreezeNote: "Bentornato!" the day after a freeze saved the streak (lingualecta:frzseen); no "freezes left" line.

## Other app notes
- Discoveries: Collections row (scrolls sideways; Museum first, then Hall of Fame, then the rest) → Italian Collections row → "<Animal> Looks" → Animals (user, 20 Dec 13:05). No "Per te" anywhere.
- Wonders of Italy and Travel Guide share one Italy map: found places are pins, visited = green check pin, wishlist = red heart pin; a zoom button enlarges the map. Made in Italy and La dispensa show drawings (no logos or wordmarks); locked ones are grey silhouettes. Busts have shaded, detailed faces (commit after 1a3610a).
- Museum (was Objects): display cases. Hall of Fame ("I grandi della storia"): bust niches (Caesar, Leonardo, Napoleon…; Napoleon has no course yet).
- Italian Collections (20 Dec, commit 1a3610a): Wonders of Italy (Italy map, found pins) · The Italian Way · Made in Italy · Travel Guide (by city; visited / wishlist) · Wild Italy · Italian Pantry (buy, order, taste; not the Cookbook) · Italian Calendar. Marks are kept in localStorage lingualecta:marks (v visited, w wishlist). The Italian Bucket List and the Italian Bookshelf were removed on 28 Dec 2026.
- Time machine: traced steampunk machine with a live animal in the dome wearing the chosen look, turning ring of years.
- Animals: images/animals/<key>.svg are the user's own drawings (640×640). The Arctic Fox is one of them (no more recolouring of the app fox).
- Milestone pop-up LAniCelebrate: confetti, "Complimenti!", kicker e.g. "50 WORDS MASTERED" / "10-DAY STREAK", choose 1 of 2–3.

## Boards (LinguaLecta folder)
- Fox looks + animal looks: https://claude.ai/artifact/AVJhZfDcFr8ZPunQWuxViY (the user edits it by hand; read before changing).
- LinguaLecta streak: https://claude.ai/artifact/21hdacmPKW6hELtaCjEFAm — rules and rewards (all marked IN THE APP), What unlocks what, phones (streak page, Home pill colours, 10-day reward, freeze note).
- Collections: https://claude.ai/artifact/D3DLkaZ2EAUG5cxPHeJbfP — older than the app (Per te chips, grid, v3 time machine).

## Fox look rules
- Locked look = grey silhouette + "?" + its name; tap → "Who could this be?" sheet (kicker "MYSTERY LOOK") with the course card; Centurion's sheet says "keep a 100-day streak".
- Look → course: Ice Explorer → Gli animali dell'era glaciale · Jungle Explorer → Le isole dell'evoluzione · Ranger → Gli architetti del mondo animale · Pilot → I supervulcani · Captain → Pompei · Pirate → L'età d'oro dei pirati · Wizard → Le creature più affascinanti del fantasy · Knight → Gli universi immaginari più famosi · Astronaut → Elon Musk · Poet → La filosofia greca · Royal → Toscana.
