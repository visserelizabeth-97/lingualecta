---
name: app-change
description: Change how the LinguaLecta app or its lessons look or work - Home, Library, Discoveries, the Italian page, practice, lesson screens, buttons, colours, animations. Use for any fix, redesign, new feature or removal that is not course content or a reward.
---

# A change in the app

## Where

| What | File |
|---|---|
| Home, Library, topic pages, Discoveries, Italian, account | `app/app.js`, styles in `app/app.css` |
| Collections and lock sheet | `app/app.js`: `llColItems`, `LLockSheet` |
| All lesson screens, questions, practice after a lesson, chest | `lessons/shared/ll-lesson.js` and `.css` |
| Courses / locks, finds and looks / drawings of looks | `lessons/shared/` `ll-courses.js` / `ll-finds.js` / `ll-look.js` |
| Grammar steps and what a learner gets next | `lessons/shared/ll-grammar.js` |
| Meanings and verb tables | `lessons/shared/ll-words.js` (all courses), `GLOSS` in a `course.js` (one) |
| Courses that are planned or old | `app/catalog.js` |

`app.js` has very long lines. Search with `grep -n … | cut -c1-300`; do not print whole lines. Look for a function that already does it before you write one. Names of the newer parts start with `ll` or `L`.

Search `docs/` for the subject first: many choices were made by the user already. If a request goes against an earlier one, the new request wins; say so in one line and update the note.

## Never

- edit `app/react.js`.
- write code that protects old progress, old rewards, old links or deleted courses. The app has no real learners yet: remove what is old, completely, with its styles, drawings and photos. When the user says the app has launched, ask what must be kept from then on.
- break the saving itself: what a learner does today must still be there tomorrow.

## Design

- Made for the phone first: 375 px wide, one column, thumbs. Buttons at least 44 px high.
- Paper `#f7f2e8`, card `#fffcf6`, ink `#1f1a15`, muted `#7a6d60`, line `#e2d7c4`. Terracotta for the main button. Lessons have their own course colour.
- Inter everywhere in the app; only the logo has a serif. Titles 700. English lines are not in italics.
- Flat and calm: thin borders, no heavy shadows, one main thing per screen. No counters or messages that push.
- At the top of a lesson: close, progress, headphones (listen) and EN. No second sound button.
- Fox chat: the fox speaks in soft apricot (`#fbe3cf`), the learner's answers are cream white. The two must never look the same.
- A guess (the answer is not in the story yet) always has the same look: the gold card with the label "Take a guess" (`guessCard` in `ll-lesson.js`). Other questions never use gold.
- The chest text ("1 di 4 lucchetti aperti. Ne mancano 3.") is only in Italian.
- Verb forms: one list, io to loro from top to bottom, on every line the Italian on the left and its English on the right.
- A listen button is only the round sound icon. English shows after a tap on EN, not by itself. Italian first, English below in muted colour.
- Nothing blocks a learner: "I can't listen right now", "Maybe later", "Continue anyway".
- Rewards may be festive; everything else moves shortly and only to explain. Respect `prefers-reduced-motion`.
- Every tappable thing is a real button with a label.

A clear visual change: show a picture of it before you build it, when the user asks for options or when there is a real choice. Small fixes: just do them.

## Doing it

1. Look at how it is now: `python3 tools/preview.py app …` or `python3 tools/preview.py <course> …`, in the browser at 375 px.
2. The smallest change that does it. Remove what it replaces, also its styles.
3. A change in `lessons/shared/` works on all courses: look at two that are different (the Ice Age one has its own opening screen, pasta has recipes).
4. Try it as a new learner, as someone halfway, and as someone who finished everything.
5. Skill `check-and-publish`.
6. Update the README next to the file if something moved, and write a choice of the user that is not visible in the code in `docs/`.
