# The main app

`index.html` in the main folder is only a small frame. The app itself is here. There is no build step: these files are what the site runs, so edit them directly.

| File | What is in it | When it loads |
|---|---|---|
| `app.css` | All styles of the main app | first |
| `catalog.js` | The planned courses ("coming soon"). The courses in `lessons/` come from `lessons/shared/ll-courses.js` | first |
| `react.js` | React (not ours, do not edit) | first |
| `round.js` | Practise: which 12 questions a learner gets, and what counts (`LLRound`). Tested by `tools/lib/round.js` | first |
| `streak.js` | The streak page, "Your path", "Your week" and "Bring back your streak" (`LLStreak`) | first |
| `pictures.js` | Drawings: icons, covers, badges, map scenes | first |
| `app.js` | All pages: Home, Library, Discoveries, Italian, and the reader for the classics (Pinocchio) | first |
| `dictionary.js` | The dictionary and the Pinocchio glossary | just after the first page, or when a page needs it |

New courses do not go in here: they have their own page in `lessons/` (see `lessons/README.md`). To list a new course in the app, add it to `lessons/shared/ll-courses.js`.

## What the learner knows

There is **one memory** for words, phrases and grammar: `LLKnow` in `lessons/shared/ll-know.js`. Lessons, Practise and scenes write in it, all pages read from it. No other file may keep a score (`check.py` watches this). The app itself only keeps the name and the starting level (`lingualecta:me`).

| | |
|---|---|
| Started | right on one day |
| Learning | right on two days |
| Mastered | right on three days, the last time without help |

- The 300 common words, the 48 phrases (and 24 extra) are in `lessons/shared/ll-core.js`, the 22 grammar steps in `ll-grammar.js`.
- Useful phrases in the stories (`STORY` in `ll-core.js`, 1 to 6 per lesson) have a thin green line in the lesson. A tap opens a card; only "+ Phrase" adds one, never by itself.
- A scene adds its phrases by itself, at the moment you say them. Every phrase keeps its course (`c`), for "From La pizza" on the Phrases page. Added phrases come to Practise two at a time (`OWN` in `round.js`). All rules: `docs/phrases.md`.
- The phrase of the day on the Italian page has its own list, `DAY` in `ll-core.js` (60 lively, 30 funny). **It is never one of the phrases to learn or of a scene, and one in three is funny** (a joke, teasing, a mild insult). It comes to Practise only when the learner saves it. `check.py` watches this.
- A round of Practise: `LLRound.build(kind)` gives 12 questions, `LLRound.answer(…)` tells the memory. The questions come from `ll-make.js`, their screens from `ll-ex.js` (both in `lessons/shared/`; the rules: `docs/exercises.md`). A round counts for the streak.
- The last page of a round **and** of a scene is the same: `LLProgress.page` in `lessons/shared/ll-progress.js`.
- The Italian page is `LItalian`; Words and Phrases are one page, `LKnown`; Grammar is `LGrammar`. All three have the same top, the same groups (Learning, Started, Mastered, Still to come; Phrases also has "Your phrases") and three rows before "More".

## Good to know

- Italian in Action has its own page, `scenes/`. The app only has the blue button on Home (`LAction`), the card on the Italian page (`LActionCard`) and the scenes in the Library search (`mI`). They read `lessons/shared/ll-scenes.js`.
- **Extra screens and fox lines** (streak, prizes, comeback): only through `LLMoments` in `lessons/shared/ll-moments.js`, never a pop-up of your own. The rules: `docs/project/streak-and-popups-rules-2026-12.md`.
- A streak freeze won with scenes comes on top of the two of the streak (`LLProgress.streak`). Four animals are won with full scenes only (every 5). Which animals and what they need: `ANIMALS` and `EVERY` in `ll-scenes.js`; the other animals: `GROUP` and `NEED` in `ll-moments.js`. Discoveries reads both.
- The finds and fox looks of the courses in `lessons/` come from `lessons/shared/ll-courses.js` (finds) and `ll-finds.js` (looks).
- A locked find or look whose course does not exist yet says "placeholder". That word is `LLSOONTXT` in `app.js`. It goes away by itself when the course is added to `ll-courses.js`.
- The files share their names through one object, `LLAPP`. The first lines of `app.js` say what it takes from each file, and the last line of each file says what it gives.
- The old courses and the old reader are gone (28 Dec 2026). A course is always a folder in `lessons/`.
- A page that needs a file that is not there yet is wrapped in `LLWait` in `app.js`. It shows "Loading…", and a "Try again" button if the file cannot be loaded.
- Old notes and the `patch_*.py` / `app_patch.py` scripts in `build/` were written for the old single `index.html`. They do not work on these files.
- Accounts (Supabase) were never switched on, so that code is gone. Progress is saved in the browser.
