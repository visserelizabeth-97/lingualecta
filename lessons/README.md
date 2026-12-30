# Lessons

Each course is one page with several lessons: `lessons/pasta/?l=napoli`. The pages work when opened straight from disk; there is no build step.

## What is where

| File | What it holds |
| --- | --- |
| `<course>/course.js` | Everything the course says: lessons, words, photos, drawings, fact notes |
| `<course>/course.css` | The styles of its own drawings. No colours for buttons and labels: every course has the same orange |
| `<course>/index.html` | The page frame, the title and the course's own SVG symbols (such as the course drawing) |
| `shared/ll-lesson.js` | How every lesson works: steps, questions about the story, sounds, saving, the course page |
| `shared/ll-lesson.css` | How every lesson looks |
| `shared/ll-parts.js`, `shared/ll-parts.css` | What lessons, scenes and Practise share, so it looks the same everywhere: the card of a word (`wordSheet`) and the words you can tap (`wd`), "Ascolta e abbina", the small sounds |
| `shared/ll-ex.js`, `shared/ll-ex.css` | **Every exercise**, the same in lessons, scenes and Practise. Rules and list: `docs/exercises.md` |
| `shared/ll-visuals.js`, `shared/ll-visuals.css` | **Every visual**: quotes, then and now, archives, scale, maps, timelines, Meet, Read more. List and rules: `docs/visuals.md` |
| `shared/ll-maps.js` | The shape of the world and of Italy, only loaded by courses with a map |
| `shared/ll-answers.js` | Is what somebody typed or said right? The only place that decides: a typo is not a mistake, a good answer is never wrong |
| `shared/ll-pics.js` | All small drawings and people, and which drawing belongs to which word |
| `shared/ll-make.js`, `ll-mix.js`, `ll-fun.js`, `ll-again.js`, `ll-sentences.js` | Make the questions of Practise and the open steps of the scenes: one thing, several things together, playful ones, mistakes that come back, neutral sentences |
| `shared/ll-words.js` | The shared dictionary: meanings, which verb a form belongs to, verb tables |
| `shared/ll-grammar.js` | The grammar steps and the learner's grammar path (also used by the app) |
| `shared/ll-know.js` | **The one memory**: every word, phrase and grammar step of the learner. No other file keeps a score |
| `shared/ll-core.js` | The 300 common words and the everyday phrases |
| `shared/ll-progress.js`, `shared/ll-progress.css` | The last page of a round of Practise and of a scene |
| `shared/ll-moments.js`, `shared/ll-moments.css` | **The extra screens** between the last question and the end page: streak, prizes, goal, surprise phrase, comeback. At most one a day. Rules: `docs/project/streak-and-popups-rules-2026-12.md` |
| `shared/ll-prereq.js` | The "Before you start" pop-up of the two CRISPR courses |
| `shared/ll-courses.js` | **The list of courses.** The app and the lessons both read it |
| `shared/ll-finds.js`, `shared/ll-finds.css` | How the rewards work: locks, finds, the fox looks for sets of courses, the gold card (also used by the app) |
| `shared/ll-scenes.js` | **The list of scenes** of Italian in Action, their topics, and what the learner played. The scenes themselves are in `../scenes/` |
| `shared/ll-audio.js`, `shared/ll-look.js` | Audio and the drawings of the fox's looks |

**A change in `shared/` changes all eight courses.** A change in a course folder changes only that course.

## Changing a lesson

- Text, questions, photos: find the lesson in `LESSONS` in `course.js`.
- A tapped word shows "—" or the wrong meaning: add it to `GLOSS` in `shared/ll-words.js`, the one word list for all courses and scenes. Only when the word means something else in this course: `Object.assign(GLOSS, { … })` in that `course.js`.
- `COURSE.key` and each `meta.key` are the names under which progress is saved. Two courses may never share one.

## Adding a course

1. `python3 tools/new.py <folder> "Titolo" "English title" <topic> <lesson1> <lesson2> …` makes everything with empty places, marked `___`: the folder, the scenes and the lines in `shared/ll-courses.js` and `shared/ll-scenes.js`. The model is `pizza/`.
2. Write what is marked. Every lesson has 2 questions of its own, a grammar spot and a word spot. The app fills the spots with what this learner has to see again; the `fallback` is for everybody else.
3. In `index.html`: the descriptions and the drawing of the course. `course.css`: only the styles of the new drawings. The orange comes from `shared/ll-lesson.css`, the same for every course.
4. Save the drawing of the find as `images/find-<id>.svg`, 400 × 400, without a background.
5. Run `python3 tools/check.py <folder>`. It plays every lesson and scene and says what is missing.

How to write a good course is in `skills/new-course/`, how to choose the exercises in `docs/exercises.md`. A topic is enough: `check.py` says when the mix is off or an answer gives itself away.

## Rewards

- Every finished lesson opens one lock on the treasure chest. When all locks are open, the chest opens and shows the one find of the course.
- A fox look is for finishing a whole set of courses: `SETS` in `shared/ll-finds.js`. The outfit is drawn in `shared/ll-look.js`. It is shown right after the chest of the last course of the set; there is nothing to choose.
- The animals, and what each one needs: `GROUP` and `NEED` in `shared/ll-moments.js`.

A course can also add things of its own, before `startCourse()`:

- a story piece: `BLOCKS.name = b => "…";` (first look in `docs/visuals.md`: maps, timelines, quotes and scale are there already)
- a question format: `XQ.name = { done, html }`
- an interactive card, worked by the green button at the bottom of the page: `STEPPERS.name = { n, get, set, label }`, with `ixHead` and `ixText` for its title and text. It stands alone in its story step
- its own version of a function in `ll-lesson.js`: define one with the same name (the ice-age course does this with `heroHTML`)
