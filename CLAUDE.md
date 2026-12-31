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
| `lessons/shared/ll-ex.js` | **every exercise**, for lessons, scenes and Practise. All exercises, how to choose and mix them, and the link to the approved page: **`docs/exercises.md`** |
| `lessons/shared/ll-visuals.js` | **every visual of a lesson**: quotes, then and now, archives, scale, maps, timelines, Meet, Read more. When to use which: **`docs/visuals.md`**. Maps are in `ll-maps.js` |
| `lessons/shared/ll-answers.js` | is an answer right? The only place that decides |
| `lessons/shared/ll-core.js` | the 300 common words and the everyday phrases |
| `docs/phrases.md` | **all rules for phrases**: lessons, scenes, Practise, the Phrases page, the phrase of the day |
| `lessons/shared/ll-moments.js` | **every extra screen**: streak, prizes, surprise phrase, comeback, what the fox says about them. The rules: `docs/project/streak-and-popups-rules-2026-12.md` |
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
- **Script first:** before a lesson or a big scene is built or gets another story, show its full script in English and wait until the user approves it (skills `new-course` and `new-scene`).
- The user gives only a topic. Choose and mix the exercises yourself with `docs/exercises.md`: learning and fun in balance, never obvious, English never by itself, a good answer never wrong. Phrases: `docs/phrases.md`.
- **Before you write or rebuild a lesson, go through all visuals in `docs/visuals.md`** and use each one that fits the story. Read more: at least 1 lesson per course, at most half of its lessons.
- Never invent a fact, source, quote or photo credit.

## Which model does what

The user asks for these subagents: starting them this way needs no extra permission.

- **Small edit** (one or two files, clear what to do): do it directly, no subagent.
- **Same text in many files:** one search-and-replace command, no subagent.
- **Broad search or long test output:** a Haiku subagent (`model: "haiku"`). It changes nothing and reports only what it found, with file and line.
- **Bigger building work that is already decided:** a Sonnet subagent (`model: "sonnet"`). Give it the files, the rules, the skill to read and what "done" means. It does not commit.
- **Main chat, never a subagent:** decisions, design, Italian text, stories, facts, comparing exercises, hard bugs.
- Never two subagents in the same file at the same time.
- The main chat reads every change a subagent made, tests it and looks at it at 375 px before saying it is done.
- Read only the parts of a file that you need, but always the part you change.

## Skills

`new-course` · `new-scene` · `new-reward` · `app-change` · `check-and-publish`. Their sources are in `skills/`; the active copies are in `.claude/skills/`. Change the source, then ask the user to copy it: `rsync -a --delete skills/ .claude/skills/`
