# Site structure decisions (12–13 Dec 2026)

- PRs #1–#21 and #23–#27 merged and live (#20: "Your discoveries" heading + diamond Discoveries tab icon; #21: plain Wear / Take off buttons; #23: phrase of the day tap-to-translate; #19: wearable fox outfits, simpler cookbook, Italian-only phrase of the day; #14: new Italian page, Phrases page, Discoveries G, clean type; #15: topic page; #16: detailed mammoth drawing in the Ice Age lesson; #17: Home C; #18: mischievous fox + Trending margin fix).
- Grammar Spotlight: the PR #25 design is kept (PR #22 closed). Since commit ff0eea9 the "Era o aveva?" questions sit right under it on the same page (quiz step with `pre:"note"`); Continua appears only after both are answered.
- 13 Dec evening: the user asked for **no pull requests, push straight to main**. Commit 22a978e (Home fox lines) went directly to main.
- "Archivio": on each topic page: Courses (new-format only) → Archivio (older playable courses + adventures) → Coming soon.
- "My Atlas" is renamed **Discoveries**. Data key stays `atlas` in linguaviva:v1.
- New-format courses are marked in index.html by `externalHref`.
- Discovery item format the lesson writes into linguaviva:v1.atlas: {id:"animali-glaciali/mammut-lanoso:fact", kind:"fact", lessonId, title, fact (English), topic, place, era, href, image{…}, sources:[], savedAt}.

## App structure
- **Series → Courses → Lessons** (e.g. The Lost Civilisations 4/20, Today's Technology Entrepreneurs 6/24, Nature's Deadliest Creations 4/16). Until series exist in the data, topics stand in for series.

## Navigation
- Bottom tabs: Home, Library (/library), Discoveries (/atlas, diamond icon), Italian (/words, flag icon).
- Router is in-memory; outside pages open a tab with `?go=<route>`.
- Subpages of Italian (PR #14): /mywords (saved words), /grammar (old Pattern page, renamed Grammar), /phrases.

## Chosen designs (13 Dec) — canvas https://claude.ai/artifact/UsG7FcGVAoPgkig65tV6TU
- Design rules from the user: very clean, no unnecessary text; clean type (Inter) on Home, Library, Discoveries, Italian; only the LinguaLecta logo keeps the serif.
- **Home C** (replaced Home F on 13 Dec): header = streak pill (bigger flame + number) and profile on the right only; no logo, no greeting, no phrase of the day on Home. The fox sits on the top-left corner of the cover card in a speech bubble (sly expression, gentle bob, winks every ~6 s; same fox on the Italian page); Trending; "Practise Italian" = Review (mixed) + Words / Grammar / Phrases tiles (no "due" counts on Words).
- **Home fox bubble (commit 22a978e, live)**: Italian only. Nothing in progress → rotates each app open through "Ciao! Iniziamo?", "Ciao! Una storia?", "Vediamo!", "Ciao! Ci sei?", "Si va?" (counter in localStorage `lingualecta:foxsay`). Course in progress → "Dove eravamo?". Tap the bubble to toggle English; it must look exactly the same (no hint that it translates). Code: `LLSAY`, `LFoxSay` before `LHome`. First Home section margin-top -22px (fox and everything below 8px higher than before).
- **For you** (PR #12): when nothing is in progress, recommend a course like the one finished most recently.
- **Library**: two-column photo tiles, Italian + English on the white bar; search "e.g. gladiators".
- **Italian page**: title + level pill; fox phrase of the day as a white speech bubble with a tail pointing at the fox (PR #23, component `LPhraseDay`): Italian only, "Tap to translate" + Save; tap the phrase → it plays (sound bars by the label), each word gets its meaning underneath, the whole meaning appears in orange; no Ascolta. Practise button opens a sheet (Everything first, no "Best" label; Words, Grammar, Phrases, Your mistakes); counters Words / Grammar / Phrases; three recently saved words as a plain list. No A1/A2 lists (basic words come up inside practice).
- **Discoveries G**: Collections (Cookbook, Atlas, Bestiary, Planetarium, Laboratorium, Wardrobe) with progress bars; Fox Looks (8 outfits, locked greyed with a lock); Objects = pinned cards on a cork board, with names; tap → object large, fact, "Trovata in" + lesson. No page title, no captions.
- Unlock rules in PR #14 (placeholders): Adventurer always; Explorer after the first finished lesson; Scholar at 10 saved words; others locked. Only the Cookbook has real content; other collections show an empty sheet.
- Hand-written additions in the bundle are marked "LinguaLecta: …" and use the helper `LLh`; drawings are in `LLSVG` (collections, 12 objects, 8 fox looks).

## Topic page (PR #15, live)
- Photo header fading into the page, back button, Italian topic name + "English · N courses".
- New-format courses as big cover cards (lessons chip, progress bar, play); Coming soon as small grey tiles; Archivio (older courses, still playable) as small tiles at the bottom.

## Course page (designed on the canvas, not built)
- Tapping a course starts the next lesson; the X opens the course page (photo header, numbered lessons, discoveries of the course). The user said it is not needed yet because most courses are archived.

## Fox outfits (PR #19, live)
- The 8 Fox Looks are detailed drawings (`LLLOOK`, drawn by `LFoxLook`). Tap an unlocked look in Discoveries → a dark "Wear" button; when worn a small grey "WEARING" label and an outlined "Take off" button (PR #21). Stored in `lingualecta:foxlook`; a locked look is never shown.
- Discoveries shows the full outfit with the head slightly overlapping the body. Home shows only the headwear. The Italian page shows the full outfit next to the phrase.

## Lesson pages: top bar and pictures (26 Dec 2026, commits ad75599 and ba6c532)
- Top bar of every course lesson: X · progress bar · Read aloud (headphones) · EN · sounds. The Listen and EN buttons are no longer in the page text.
- Read aloud starts at the first Italian paragraph that begins on screen and reads on down the page. While it talks, the button turns into Pause and Stop (Pause → Play resumes from the start of the paragraph). Tapping a word or another sound stops it.
- EN shows the English on every page of the lesson and is remembered (localStorage `ll-en-all`).
- Answer and Continua buttons sit near the bottom: a short exercise scrolls up to just above the button, with the story text still visible above it (`placeStep`).
- Pictures: the user wants a balance, not a picture on every page. The first page of each lesson, above all the very first page of a course, must have a good picture (from Wikimedia Commons, or drawn). Commons can't be reached from the build machine, so the 26 Dec pictures are drawings.

## Before-you-start pop-up and drawing tags (26 Dec 2026, commit dd9210d)
- Courses that build on earlier ones (CRISPR 1 needs DNA; CRISPR 2 needs DNA and CRISPR 1) show a fox pop-up the first time lesson 1 opens. User's rules: English only; clean, professional look like the app's locked-discovery sheet, with the earlier course's main photo; a big fox with a clear speech bubble ("You might want to do this course first!").
- Not started → Start that course. Half done → progress and Finish. Done → optional 1-minute recap (5 short English cards). There's always a "Continue anyway" option.
- No "Disegno di LinguaLecta" tags on drawings anywhere in the courses.
- Lesson covers have a short intro (course + lesson). DNA/CRISPR first story pages open with a lead-in paragraph.

## Cookbook (PR #19, live)
- Inside only "N di 11 ricette" and the recipe names (locked ones greyed). No contents heading, help text, regions, course/module names or Go buttons.

## Home and Italian after the check of the 4 main pages (user, 28 Dec 2026)
- The user saw alternatives for all four pages. Library and Discoveries stay exactly as they are.
- Home: the big card says where the learner is ("La pizza · Lesson 3 of 4") or how long a new course is ("4 short lessons"). "Trending" keeps its name; it shows only courses that are not started yet, with the number of lessons. The Words, Grammar and Phrases tiles (13 Dec) are gone from Home.
- Practise says "10 quick questions" in place of "11 to review": a round always has 10 questions.
- Italian: a tile that is still at zero shows what there is to learn (300 words, 22 steps, 48 phrases). Grammar is counted in "steps", not "patterns".

## Unfinished courses (user, 31 Dec 2026)
- Home: with two or more unfinished courses their big cards stand side by side, last visited first; you scroll right. "All" stands next to the fox and opens the page `/unfinished`. With one or none: one card, no "All".
- Every unfinished course has the see-through tag "Continue" on its photo, also when the next lesson has not been opened yet.
- The page `/unfinished` ("Pick up where you left off") exists only with two or more unfinished courses; otherwise the address opens Home. The fox asks "Quale corso vuoi finire per primo?"; a tap shows the English. Code: `llUnfinished`, `LCont`, `LUnfinished` in `app/app.js`.
