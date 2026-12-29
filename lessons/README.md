# Lessons

Each course is one page with several lessons: `lessons/pasta/?l=napoli`. The pages work when opened straight from disk; there is no build step.

## What is where

| File | What it holds |
| --- | --- |
| `<course>/course.js` | Everything the course says: lessons, words, photos, drawings, practice, fact notes |
| `<course>/course.css` | The styles of its own drawings. No colours for buttons and labels: every course has the same orange |
| `<course>/index.html` | The page frame, the title and the course's own SVG symbols (such as the course drawing) |
| `shared/ll-lesson.js` | How every lesson works: steps, questions, practice, sounds, saving, the course page |
| `shared/ll-lesson.css` | How every lesson looks |
| `shared/ll-parts.js`, `shared/ll-parts.css` | What lessons and scenes share, so it looks the same in both: the card of a word, "Ascolta e abbina", the small sounds |
| `shared/ll-words.js` | The shared dictionary: meanings, which verb a form belongs to, verb tables |
| `shared/ll-grammar.js` | The grammar steps and the learner's grammar path (also used by the app) |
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

1. Copy the folder `pizza/`: it is the model.
2. In `course.js`, change `COURSE` (with a new `key`), `INTRO`, `LESSONS` (each `meta.key` new), `PHOTOS`, `FIG`, `PRACTICE` and `RECS`. Keep `startCourse();` as the last step.
3. In `index.html`, change the title, the descriptions and the symbols. `COURSE.icon` must be the id of a symbol there.
4. `course.css`: only the styles of the new drawings. The orange comes from `shared/ll-lesson.css`, the same for every course.
5. Add the course to `shared/ll-courses.js`: one entry with its texts, photo, lessons and find. The top of that file explains every field. The course then shows up by itself in the topic page, search, Home and Discoveries.
6. Save the drawing of the find as `images/find-<id>.svg`, 400 × 400, without a background.
7. Run `python3 tools/check.py <folder>`. It plays every lesson and says what is missing.

8. Write its scenes for Italian in Action (skill `new-scene`). Until they are in `shared/ll-scenes.js`, the course shows the old practice from `PRACTICE`; after that, a scene follows every lesson and the big scene is on the course page.

How to write a good course is in `skills/new-course/`.

## Rewards

- Every finished lesson opens one lock on the treasure chest. When all locks are open, the chest opens and shows the one find of the course.
- A fox look is for finishing a whole set of courses: `SETS` in `shared/ll-finds.js`. The outfit is drawn in `shared/ll-look.js`.

A course can also add things of its own, before `startCourse()`:

- a story piece: `BLOCKS.map = b => mapFig();`
- a question format: `XQ.name = { done, html }`
- an interactive card, worked by the green button at the bottom of the page: `STEPPERS.name = { n, get, set, label }`, with `ixHead` and `ixText` for its title and text. It stands alone in its story step
- its own version of a function in `ll-lesson.js`: define one with the same name (the ice-age course does this with `heroHTML`)
