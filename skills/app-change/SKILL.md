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
| The card of a word (the same in lessons, scenes and Practise) and "Ascolta e abbina" | `lessons/shared/ll-parts.js` and `.css` |
| Everything about phrases: the rules | `docs/phrases.md` |
| What a learner knows (one memory), the common words and phrases, the last page | `lessons/shared/` `ll-know.js` / `ll-core.js` / `ll-progress.js` |
| **Every exercise, for lessons, scenes and Practise** | `lessons/shared/ll-ex.js` and `.css`. The rules, all exercises and the approved design page: `docs/exercises.md`. Read it before you change one |
| The makers of questions, the check of answers, the drawings | `lessons/shared/` `ll-make.js`, `ll-mix.js`, `ll-fun.js`, `ll-again.js`, `ll-sentences.js` / `ll-answers.js` / `ll-pics.js` |
| Practise: which 12 questions | `app/round.js` |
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
- Paper `#f7f2e8`, card `#fffcf6`, ink `#1f1a15`, muted `#7a6d60`, line `#e2d7c4`. Terracotta for the main button. Lessons too: every course has the same orange, set once at the top of `ll-lesson.css`.
- Inter everywhere. The serif (Fraunces) is only for the logo, the title on the cover of a lesson or a big scene, the four word cards before a lesson, and the title of a story card. Titles 700. English lines are not in italics.
- Flat and calm: thin borders, no heavy shadows, one main thing per screen. No pop-ups of your own: every extra screen goes through `LLMoments` (`lessons/shared/ll-moments.js`), at most one a day, never with guilt or a clock. The rules are in `docs/project/streak-and-popups-rules-2026-12.md`: change them there first, then in the code; `check.py` tests them with a made-up calendar. **Italian in a pop-up or in the fox's bubble has no English under it: a tap turns it into English** (`LLMoments.ui.T`).
- At the top of a lesson: close, progress, headphones (listen) and EN. No second sound button. **A big scene has the same two buttons next to its bar** (user, 1 Jan 2027), only for the lines of the story, never for an exercise.
- **A tap next to the words of a sentence** shows its English under it and says it, in lessons as in big scenes (user, 1 Jan 2027); a second tap hides it. A tap on a word still opens its card. Not in a question that is still open (`tapLine` in `ll-lesson.js`).
- Every chat works the same, in lessons and in scenes: what was said stays, the page scrolls down, the other one answers within a second. Fox chat, the same in every lesson and in practice: the fox speaks in vanilla (`#fff3df`, border `#e9d8bd`), answers still to choose are white, a right answer flashes a stronger green (`#cfe5cc`) and stays soft sage (`#e4eddf`, border `#ccdcc4`), a wrong answer is red (`#fbe9df`, border and text `#9a3412`).
- A guess (the answer is not in the story yet) says "Take a guess." in the bold instruction. No gold card.
- **Interactive cards** (an eruption hour by hour, a map, a zoom, a game): the rules are in the skill `new-course`, "5. A lesson".
- The four word cards before a lesson have clear room between them: 22px above and below, 14px beside, and 30px between the last ones and the button (`.vgrid`).
- The chest sits right under the fox, without a gap. Room for the find appears only when the chest opens (last lesson).
- The chest text ("1 di 4 lucchetti aperti. Ne mancano 3.") is only in Italian.
- Grammar is always light purple, also its tile and buttons. The Grammar Spotlight has that colour, everywhere: lessons, Refresher, "More about this rule" and the Grammar page. Card `#f5f0fc`, border `#e3d8f3`, label, highlighted words and links `#7a5cae`, tiles white. No other card in a lesson has this purple. Blue belongs to Italian in Action (user's choice, 28 Dec 2026). The questions under it keep the normal colours.
- A grammar step met before: a small fox says "Ricordi?" in a white bubble, and under it the Grammar Spotlight card with the label "Grammar Spotlight: Refresher" (same colours; title and rule show, a tap opens the rest). `foldHTML` in `ll-lesson.js`.
- The card of the next lesson: photo with the photographer's name small on the photo itself, title, the opening question of that lesson, button. Nothing below the button.
- "Show the answer" is always the same small button in the middle (`.showans`): thin border, 44px high, no icon, never underlined text, always these words.
- "I can't listen right now" and "I can't speak right now" are that same button (`.showans`), never a loose text link.
- Every exercise has one bold, short instruction in English above it (`HEAD` in `ll-ex.js`, `TODO` in `ll-lesson.js`): "Put the words in order." The sentence below it is not bold and has no label.
- Verb forms: one list, io to loro from top to bottom, on every line the Italian on the left and its English on the right.
- Purple is grammar, blue (`#2f6aa8`) is Italian in Action, green is phrases, orange is words and Practise. Do not mix them.
- The orange practice button has the same words on Home and on the Italian page: "Practise", with "12 quick questions" under it (a round always has 12). No "to review" number.
- Home (user, 28 Dec 2026): the big card says where the learner is ("La pizza · Lesson 3 of 4") or how long the course is ("4 short lessons"). Trending keeps its name, shows only courses that are not started yet, with the number of lessons. No Words, Grammar and Phrases tiles on Home; they are on the Italian page.
- Italian page: a tile that is still at zero shows what there is to learn (300 words, 22 steps, 48 phrases). Grammar is counted in "steps", never "patterns".
- Unfinished courses (user, 31 Dec 2026): every one has the see-through tag "Continue" on its big card. With two or more, the cards stand side by side on Home, with "All" next to the fox, which opens the page `/unfinished`. That page does not exist with one or none.
- Library and Discoveries stay as they are (user, 28 Dec 2026, after seeing alternatives).
- Small photo cards (Trending, Library, topic pages) show the light copy in `images/small/`, never the full photo: `LCover` with `small`. After a new course or topic photo: `bash tools/small.sh`.
- Library: a topic with at least one course, also a planned one, is a normal tile that opens. Only a topic without any course is faded, with the see-through label "Coming soon" (same style as "Continue" on Home).
- **Italian words are almost always tappable** (user, 28 Dec 2026): a tap shows the meaning, in lessons, Practise and scenes, also in answers, feedback and bubbles. Where that gives the answer away: only after answering. In lessons `words()` and `ans()`, in scenes `wd()`.
- **No scrolling for just a little bit** (user, 28 Dec 2026): a screen that is just too high makes room by itself (`fitStep` in `ll-lesson.js`, `fit` in `scenes/play.js`). A new block must work with that: look at it at 390 × 664.
- **One memory** (user, 29 Dec 2026): `LLKnow` in `lessons/shared/ll-know.js` knows every word, phrase and grammar step of the learner. Lessons, Practise and scenes write in it, all pages read from it. No other file keeps a score. The words are always the same: **Started** = right on one day, **Learning** = on two days, **Mastered** = on three days, the last time without help. Never "learned", "almost mastered" or a percentage.
- **Practise** (user, 28 and 29 Dec 2026): no two rounds with a fixed pattern ("No patterns" in `docs/exercises.md`). the button on Home asks what to practise (everything, words, grammar, phrases). A round has always 12 questions, with at most one grammar step, few different things that come back in both directions, and one or two playful ones, also for somebody who starts today or has mastered everything: mistakes (at most 3), a few new things, two words from lessons, then what is due today. **Never too much new** (user, 30 Dec 2026): at most 2 new words and 1 new phrase in a round (3 and 2 for a beginner), at most 5 things that were never right before, and at most 4 new words and 2 new phrases a day. A round that is not full repeats, it does not add more new things. One common word and one phrase a day may come even with a long queue, unless there are many mistakes, so the 300 words and the phrases get their turn. At most 4 to type. After three rounds in a day the fox says it is enough. The rules are in `app/round.js`.
- **The last page of a round and of a scene is one page** (user, 30 Dec 2026), `LLProgress.page` in `lessons/shared/ll-progress.js`. From top to bottom: the whole fox in its costume with a speech bubble ("8 of 10 right!", "Now you can order a pizza!"); one tile each for Words, Phrases and Grammar, only for what grew in this round, with a big number (no "+") and small labels "2 started", "2 learning", "1 mastered"; the card "You mastered" with at most 3 names, only when something was mastered; the next reward that is really there to win ("6 more mastered words for the Arctic Fox!"). After a **big scene** the bar of all big scenes ever played stands on top, with the next reward under it; miniscenes do not count for it. No goals with flags, no dots, no "Today's progress", no "Save a phrase".
- An animal that is not won yet is a grey silhouette on that page. Its name shows only when the learner may choose it ("Tap one to unveil it"); in Discoveries and in "Your path" it has no name. The numbers of the rewards stand in one place: `DAYS` and `NEED` in `ll-moments.js` (and `EVERY` in `ll-scenes.js`).
- **Italian page and its three pages** (user, 29 Dec 2026): sand background with bars; Grammar shows "Next" under the number; "Recently saved" has 3 rows. Words, Phrases and Grammar look the same: Learning, Started, Mastered, Still to come, at most 3 rows and then "More". No "Ready for tomorrow", no "From your scenes". Above the scene card stands the row "Scenes", in the same style as Words, Phrases and Grammar: how many big scenes were ever played. A tap opens all scenes. No "See all" and nothing about a new animal there (user, 30 Dec 2026).
- **The same look everywhere** (user, 30 Dec 2026, replaces the card "Translate"): × and progress bar, the bold instruction, the word it is about big without a box, the missing word in English between brackets, one kind of blue sound button, green right, red wrong, a yellow box with why, a terracotta Continue in Practise and miniscenes. No EN button in Practise and miniscenes.
- **English never appears by itself** (user, 30 Dec 2026), also not after an answer or in a reaction: a tap on the sentence shows it (in a lesson: EN). English is there only when you translate from it or the answers are English.
- **A typo is not a mistake and a good answer is never wrong** (user, 30 Dec 2026): `ll-answers.js` is the only place that decides.
- **The instruction stands right above your own sentence** (user, 31 Dec 2026): "Say it in Italian." comes under the other person's bubble and above "Can I see the photo?", in lessons, scenes and Practise (`near()` in `ll-ex.js`).
- **Mistakes** (user, 30 Dec 2026): at the end of every scene and round of Practise, never in lessons. First always Continue, and only after that tap a small fox comes in below, never on an empty screen of its own. It asks "Repeat your mistakes?" with two buttons, Practise and Skip; the second round has the same two (user, 31 Dec 2026). In a big scene the questions go on below on the same long page. The bar stays full and gets a yellow piece at the end, one part per question; never a new bar. Every mistake comes back in a new question with at least as many stars, then one more round that you may skip (`ll-again.js`).
- On the pages Words, Phrases and Grammar the number stands next to the title of each group: "Learning 12".
- **Useful phrases in a lesson** (user, 30 Dec 2026): anywhere in the story, a thin green line under the words, 1 to 6 per lesson. A tap opens a card with the sound, the English and "+ Phrase". **Always the learner's choice**: a lesson never adds a phrase by itself. No separate step for it.
- **Phrases in a scene** (user, 30 Dec 2026): you say it, so you get it. "✓ Added to your phrases" stands right under the answer, only at the moment the phrase is really added, never on the last page. 1 or 2 in a miniscene, 2 or 3 in a big scene.
- **The Phrases page** has "Your phrases" between Mastered and Still to come: one row per course ("From La pizza"). Code that saves a phrase gives the course along (`c`). Added phrases come to Practise two at a time. All rules for phrases: `docs/phrases.md`; a new rule goes there first.
- **Phrase of the day** (user, 30 Dec 2026): fun phrases with their own list (`DAY` in `ll-core.js`), never one of the 48 phrases, the 24 extra or a phrase of a scene. One in three is funny: a joke, teasing or an insult. An insult has a note that says so ("An insult: only as a joke."); nothing vulgar. New ones: always two lively ones with every funny one.
- **Saving:** a learner saves a word with "Save" on its card. One word everywhere, not "My Words".
- A sentence to listen to has at most 8 words.
- A listen button is only the round sound icon. Italian first, English below in muted colour, after a tap.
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
