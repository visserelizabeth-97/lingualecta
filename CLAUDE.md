# LinguaLecta

A free site that teaches Italian (A1–A2) with short, surprising stories. The user is the maker, not a programmer: answer in plain, short language and say what changed on the screen.

Live: https://visserelizabeth-97.github.io/lingualecta/ (GitHub Pages, from `main`). No build step, no packages: the files are the site.

## Where things are

| | |
|---|---|
| `lessons/<course>/` | one course: `course.js` (all content), `course.css`, `index.html` |
| `lessons/shared/ll-courses.js` | **the list of courses**, the one place where a course is added |
| `lessons/shared/` | what all courses share. A change here changes every course |
| `scenes/` | Italian in Action: the page, the player, `places.js` (lines for every kind of place), one file with scenes per course |
| `lessons/shared/ll-know.js` | **the one memory** of what a learner knows: words, phrases, grammar. No other file keeps a score |
| `lessons/shared/ll-core.js` | the 300 common words and the everyday phrases |
| `lessons/shared/ll-scenes.js` | **the list of scenes**, the one place where a scene is added |
| `app/` | the main app: Home, Library, Discoveries, Italian |
| `images/` | photos (`x.avif` with `x.jpg` next to it) and finds (`find-<id>.svg`); `images/small/` = light copies for small cards |
| `tools/` | `check.py` (tests everything), `preview.py` (a page to look at), `new.py` (an empty form for a new course), `needs.py` (what the courses still lack), `italian.py` (all Italian of a course on one page, for a native speaker) |
| `docs/` | earlier decisions. Newest wins; `docs/project/` is the most complete |

Read `lessons/README.md` or `app/README.md` before the first change there. `build/` is old and not used.

## Always

- **There are no real learners yet.** No protection for old progress, rewards, links or deleted courses: delete old things completely. This changes when the user says the app has launched.
- Run `python3 tools/check.py` after every change (a minute). Errors must be fixed.
- Work on a branch. Commit when a piece is done. Push, open or merge a pull request only when the user asks ("make it live").
- Decide small things yourself; do not give the user lists of options unless they ask.
- Never invent a fact, source, quote or photo credit.

## Skills

`new-course` · `new-scene` · `new-reward` · `app-change` · `check-and-publish`. Their sources are in `skills/`; the active copies are in `.claude/skills/`. Change the source, then ask the user to copy it: `mkdir -p .claude/skills && cp -R skills/* .claude/skills/`
