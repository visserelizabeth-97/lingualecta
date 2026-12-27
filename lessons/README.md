# Lessons

Each course is one page with several lessons: `lessons/pasta/?l=napoli`. The pages work when opened straight from disk; there is no build step.

## What is where

| File | What it holds |
| --- | --- |
| `<course>/course.js` | Everything the course says: lessons, words, photos, drawings, practice, fact notes |
| `<course>/course.css` | The course's colours and the styles of its own drawings |
| `<course>/index.html` | The page frame, the title and the course's SVG symbols (treasures, course drawing) |
| `shared/ll-lesson.js` | How every lesson works: steps, questions, practice, sounds, saving, the course page |
| `shared/ll-lesson.css` | How every lesson looks |
| `shared/ll-words.js` | The shared dictionary: meanings, which verb a form belongs to, verb tables |
| `shared/ll-grammar.js` | The grammar steps and the learner's grammar path (also used by the app) |
| `shared/ll-prereq.js` | The "Before you start" pop-up of the two CRISPR courses |
| `shared/ll-audio.js`, `shared/ll-look.js` | Audio and the fox's looks |

`crispr1/` and `crispr2/` only forward old links to `crispr/`.

**A change in `shared/` changes all eight courses.** A change in a course folder changes only that course.

## Changing a lesson

- Text, questions, photos: find the lesson in `LESSONS` in `course.js`.
- A tapped word shows "—" or the wrong meaning: add it to `Object.assign(GLOSS, { … })` in that `course.js`. Change `ll-words.js` only if the meaning is right for every course.
- Never change `COURSE.key` or a lesson's `meta.key`: learners' progress is saved under those names.

## Adding a course

1. Copy the folder of a simple course, such as `pizza/`.
2. In `course.js`, change `COURSE` (with a new `key`), `INTRO`, `LESSONS` (each `meta.key` new), `PHOTOS`, `FIG`, `PRACTICE`, `LOOK_ART` and `RECS`. Keep `startCourse();` as the last step.
3. In `index.html`, change the title, the descriptions and the symbols. Every lesson's `meta.loot` and `COURSE.icon` must be the id of a symbol there.
4. Set the colours in `course.css`.

A course can also add things of its own, before `startCourse()`:

- a story piece: `BLOCKS.map = b => mapFig();`
- a question format: `XQ.name = { done, html }`
- a card that moves on with the bottom button: `STEPPERS.name = { n, get, set, label }`
- its own version of a function in `ll-lesson.js`: define one with the same name (the ice-age course does this with `heroHTML`)
