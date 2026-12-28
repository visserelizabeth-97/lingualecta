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
| Italian in Action: page, player, exercises | `scenes/`; the list and the rewards: `lessons/shared/ll-scenes.js`. Read the skill `new-scene` first |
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
- Fox chat, the same in every lesson and in practice: the fox speaks in vanilla (`#fff3df`, border `#e9d8bd`), answers still to choose are white, a right answer flashes a stronger green (`#cfe5cc`) and stays soft sage (`#e4eddf`, border `#ccdcc4`), a wrong answer is red (`#fbe9df`, border and text `#9a3412`).
- A guess (the answer is not in the story yet) always has the same look: the gold card with the label "Take a guess" (`guessCard` in `ll-lesson.js`). Other questions never use gold.
- **Interactive cards** (an eruption hour by hour, a map, a zoom, a game):
  - One big button at the bottom of the page, in the place of Continua. Green, in English, and it says what happens: "Next", "Zoom in", "Next town", "Check". It becomes Continua (in the colour of the course) when the card is finished. A small button beside it goes back.
  - No text that explains a button ("Tocca «Avanti»", "Tap the map"). Not on the card, not in the story.
  - The card stands alone in its story step, with at most a label or a title above it. The story text comes in the next step, so after the card.
  - Text in the card looks like all text: only Italian, 18px, every word tappable, also titles and names. English only after a tap on EN, never beside or below the Italian by itself.
  - How: `STEPPERS`, `ixHead` and `ixText` in `ll-lesson.js`. `check.py` finds text beside a card, texts that explain a button and words without a meaning.
- The four word cards before a lesson have clear room between them: 22px above and below, 14px beside (`.vgrid`).
- The chest sits right under the fox, without a gap. Room for the find appears only when the chest opens (last lesson).
- The chest text ("1 di 4 lucchetti aperti. Ne mancano 3.") is only in Italian.
- Grammar is always light purple, also its tile and buttons. The Grammar Spotlight has that colour, everywhere: lessons, Refresher, "More about this rule" and the Grammar page. Card `#f5f0fc`, border `#e3d8f3`, label, highlighted words and links `#7a5cae`, tiles white. No other card in a lesson has this purple. Blue belongs to Italian in Action (user's choice, 28 Dec 2026). The questions under it keep the normal colours.
- A grammar step met before: a small fox says "Ricordi?" in a white bubble, and under it the Grammar Spotlight card with the label "Grammar Spotlight: Refresher" (same colours; title and rule show, a tap opens the rest). `foldHTML` in `ll-lesson.js`.
- The card of the next lesson: photo with the photographer's name small on the photo itself, title, the opening question of that lesson, button. Nothing below the button.
- "Show the answer" is always the same small button in the middle (`.showans`): thin border, 44px high, no icon, never underlined text, always these words.
- "I can't listen right now" and "I can't speak right now" are that same button (`.showans`), never a loose text link.
- Word-order exercises have no line that explains them ("Tocca le parole in ordine"): the empty line is enough.
- Verb forms: one list, io to loro from top to bottom, on every line the Italian on the left and its English on the right.
- Purple is grammar, blue (`#2f6aa8`) is Italian in Action, green is phrases, orange is words and Practise. Do not mix them.
- The orange practice button has the same words on Home and on the Italian page: "Practise", with "10 quick questions" under it (a round always has 10). No "to review" number.
- Home (user, 28 Dec 2026): the big card says where the learner is ("La pizza · Lesson 3 of 4") or how long the course is ("4 short lessons"). Trending keeps its name, shows only courses that are not started yet, with the number of lessons. No Words, Grammar and Phrases tiles on Home; they are on the Italian page.
- Italian page: a tile that is still at zero shows what there is to learn (300 words, 22 steps, 48 phrases). Grammar is counted in "steps", never "patterns".
- Library and Discoveries stay as they are (user, 28 Dec 2026, after seeing alternatives).
- Small photo cards (Trending, Library, topic pages) show the light copy in `images/small/`, never the full photo: `LCover` with `small`. After a new course or topic photo: `bash tools/small.sh`.
- Library: a topic with at least one course, also a planned one, is a normal tile that opens. Only a topic without any course is faded, with the see-through label "Coming soon" (same style as "Continue" on Home).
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
