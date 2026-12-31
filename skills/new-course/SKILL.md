---
name: new-course
description: Plan and write a LinguaLecta course or lesson - story, Italian level, tone, fact check, photos and questions. Use when the user wants a new course, module or lesson, wants to rebuild an old course in the new format, or wants to change the text or questions of a lesson.
---

# A new course

The user decides the topic and agrees to the plan. You do the rest, also choosing the reward. Do not start writing before the plan is agreed, unless the user says you can go ahead.

## 1. The plan (show this first, short)

- Title in Italian and English, topic page, and one sentence on why it is surprising.
- 4 to 8 lessons. Per lesson: title, the one question that pulls you in, 2–4 facts, a photo or drawing, one interactive thing.
- **The visuals, one line per lesson**: go through the whole list in `docs/visuals.md` for every lesson and name the ones that fit (or "none"). Also say which lessons get a Read more: at least 1, at most half of the course.
- The question table (lesson × 3 places) and one line per scene (place, what happens, the playful exercise). **You choose and mix the exercises yourself; the user gives only the topic.** Read `docs/exercises.md` (all exercises, how to choose, ideas per topic) and [exercise-formats.md](exercise-formats.md) (how to write the questions of a lesson) now. **No patterns:** an earlier course or lesson shows how a question is written, never which ones to take or in what order; every lesson gets its own line of questions ("No patterns" in `docs/exercises.md`).
- **The word plan**, a small table: per lesson the 4 words, which of them are everyday words (at least 1, better 2), and in which later lesson or scene each one returns.
- One situation of everyday phrases that belongs to the topic (`ll-core.js`: 48 phrases in 6 situations, and 24 extra). None fits (health, travel, the phone)? Suggest a new situation with 8 phrases.
- The find: one great idea, in one line. See the skill `new-reward`.
- "Before you start" (`lessons/shared/ll-prereq.js`) only when a story cannot be understood without another course, as with CRISPR. Never for language.

The user chooses courses for their story, in any order. A course is somebody's first and somebody else's fortieth: always the same level (A1 to A2), and never a course chosen for its words or grammar. After the topic is chosen, `python3 tools/needs.py` shows what the site still lacks: common words that are in no lesson, formats that are used least. Use it only to choose between two things that both fit; about 8 of those words per course is good.

**The story comes first.**

1. Write the lesson complete. Leave out the open spots, and it is still right.
2. Never add a sentence to bring back a word or a grammar step.
3. One unknown thing at a time: the other words come from this lesson or are common words.
4. A word that does not fit the story stays out. It then returns in a scene.

An old course on the topic may exist in the git history (`app/courses/`, removed on 28 Dec 2026): reuse its good parts, not its format.

## 2. Facts

- Check every date, number, name and "first / biggest / oldest" on the web, in two independent sources; prefer museums, universities, official sites, scientific papers.
- A legend is told as a legend ("dice la storia… ma è vera?"). Disagreement among experts is said in simple words, and often makes the best story.
- Write the facts and their sources in the notes at the end of `course.js`. What you could not confirm stays out.
- News, prices, visitor numbers: write the year in the notes.

## 3. The Italian

- A1–A2. Sentences of 7–9 words on average, seldom more than 15. One idea per sentence.
- Mostly present tense, also for history. Imperfetto and passato prossimo only where natural. No passato remoto, no congiuntivo unless it is a fixed phrase.
- 125–230 words of story per lesson, in 5–6 story cards of 2–3 sentences. About 5 minutes.
- **The 4 words of a lesson** are the ones you need for the story, nouns with their article. `check.py` gives an error when one of these is missing:
  - each is used at least 3 times in its lesson, besides its card (story and questions);
  - each stands in a story sentence of at most 10 words: Practise uses that sentence;
  - the questions ask at least 2 of them;
  - at least 1 of them is one of the 300 common words;
  - at least 2 of them return in a later lesson, and each of them in a later lesson, a later miniscene or the big scene.
- **1 to 6 useful phrases per lesson** (user, 30 Dec 2026), anywhere in the story where they stand already: something you can say in a real street ("costa poco" → "Costa poco."). Never add a sentence for it. Not from a sad sentence (somebody dies), and "Lo sai?" once per course. In the lesson: `phrases:[["costa poco", "Costa poco."]]`; the phrase itself, with the meaning of every word, in `STORY` in `lessons/shared/ll-core.js`. It gets a thin green line, and the learner chooses to add it. Looks like a phrase that is there already? Then one line in `CLASH`. All rules for phrases: `docs/phrases.md`.
- **One surprise phrase per course, if there is a good one** (user, 30 Dec 2026): something Italians really say, that fits one lesson exactly ("Sei una buona forchetta!" after the pizza). In `SURPRISE` in `lessons/shared/ll-core.js`, under `"course/lesson"`, never the last lesson. A learner sees one at most once in 15 lessons. Never invent an expression: no good one, then none.
- A word that another course also teaches gets the same English there. That is good: for a learner who knows it, it counts as a return.
- Every Italian text has English next to it: natural British English, not word for word.
- **Nearly every Italian word can be tapped for its meaning**, also in answers, feedback and bubbles. Where a meaning would give the answer away, the words open after answering. The page does this by itself; you make sure that every word has a meaning (`check.py` lists the missing ones). Meanings go in `lessons/shared/ll-words.js`, for all courses at once. Only a word that means something else in this course goes in `Object.assign(GLOSS, { … })` in `course.js`.
- **The learner can be a man or a woman, and we don't know which.** Never "Bravo!", "Benvenuto", "sei pronto?". Use "Perfetto!", "Giusto!", "Ciao!", "Si parte!".
- **Tu or Lei.** The site and the fox say tu to the learner. A stranger behind a counter gets "Scusi" and "Lei" from the learner; a waiter in a simple place may answer with tu. Choose per scene and stay with it: never both in one conversation.
- Say in the summary that a native speaker should read it before wide release.

## 4. The tone

- A friend with a good story, not a school book. Begin with a scene, a question or a mistake that everybody believes.
- Speak to the reader ("Guarda!", "E tu?"). Concrete things you can see, smell or count.
- The fox speaks once in a lesson, never twice, and says one short thing, "Lo sai? …", with a fact that is not in the text.
- A course is read on its own, and at any time: no "in the last lesson", nothing about another course, no "a few months ago" (write the year).
- Every lesson ends with a reason to open the next one. The card of the next lesson shows that lesson's own opening sentence (`INTRO`) by itself; never write a separate teaser, never a list of things.
- No exclamation mark after every sentence, no jokes about people's suffering, no stereotypes about Italians.

## 5. A lesson

**Before you write each lesson, open `docs/visuals.md` and go through all visuals again**, now with the story in your hand: is there a quote, an old and a new picture, a size, a trip, a row of dates, a person to meet? Use what fits, at most two per lesson besides Read more.

`hero` → `warmup` → story cards with 2 questions of yours, 1 grammar spot and 1 word spot between them → `end`.

The word spot: a word that this learner met before, in any course, and that has to come back today. The app looks for it in the story **above** the spot, so put it late in the lesson (question 3 or 4) and write enough sentences of 5 to 11 words. The first times the learner taps the word, later they write it. You write only the `fallback`: a normal question for learners without such a word.

The grammar spot fills itself: the app looks up which grammar step the learner is at (new step → same step again → an older step). You only write the `fallback` and the course's `own` examples. The full rule and the path are in `exercise-formats.md`, "The two open spots".

- Cover: Italian title, English line, and the opening (`INTRO`): **1 sentence, only in English, that makes you curious**, 45 to 90 characters.
  - A question or a hook about the strangest thing in the lesson: "How do you eat a hot pizza in the street without a plate, a table or a fork?"
  - Not an announcement ("Discover…", "Meet…", "Today you'll find out…") and no explanation of the course.
  - The lesson answers it. It does not give away the answer to a question in the lesson, and it promises nothing the lesson doesn't tell.
- Every Italian title can be tapped word by word, like the text. So every word in a title needs a meaning in `GLOSS`, and every verb its English in `VERB_EN` (`ll-words.js`). `check.py` finds the missing ones.
- First card: `label` with place and time, a drawing or photo, 2 sentences. Start in the middle of a scene (somebody does something, somewhere), not with an explanation.
- **No tiny scrolls.** A screen that is just too high makes room by itself (`fitStep`: less air, a slightly lower photo). Help it: a photo and two short paragraphs fit on a phone, a third paragraph usually does not. More to tell? Make it two story cards. Look at it at 390 × 664 and 375 × 740.
- **Interactive cards** (an eruption hour by hour, a map, a zoom, a game):
  - One big button at the bottom of the page, in the place of Continua. Green, in English, and it says what happens: "Next", "Zoom in", "Next town", "Check". It becomes Continua (orange) when the card is finished. A small button beside it goes back.
  - No text that explains a button ("Tocca «Avanti»", "Tap the map"). Not on the card, not in the story.
  - The card stands alone in its story step, with at most a label or a title above it. The story text comes in the next step, so after the card.
  - Text in the card looks like all text: only Italian, 18px, every word tappable, also titles and names. English only after a tap on EN, never beside or below the Italian by itself.
  - How: `STEPPERS`, `ixHead` and `ixText` in `ll-lesson.js`. `check.py` finds text beside a card, texts that explain a button and words without a meaning.
- Never two questions in a row. The grammar spot comes right after the card that shows a clear plural, article or verb.
- One interactive or moving thing per lesson if it explains something: a visual from `docs/visuals.md`, a photo with labels (`spots`), a slider, an animation. Never build your own map, timeline, before/after or quote. Drawings in `FIG`, own story pieces with `BLOCKS.name`, cards with steps with `STEPPERS.name`. They work by tapping, and stand still when the phone asks for less motion.
- Scenes for Italian in Action: skill `new-scene`, one miniscene per lesson except the last, and one big scene. They are the practice of the course, so a course is not finished without them. Look at the whole list in `docs/exercises.md`, not only at what the last course used: many exercises wait for a topic that fits them. **A new exercise: ask the user first.**
- **Not too easy, not obvious** (user, 30 Dec 2026). Cover the story and answer every question: can you guess it? Then the wrong answers are too weak. At least 3 answers, all possible, about the same length, from the same story. The rules: "Never obvious" in `docs/exercises.md`.
- **English never appears by itself**, also not after an answer or in a reaction: only after a tap on EN.
- **A good answer is never wrong.** Where the learner writes or says something, give every other good answer in `alt`. Typos are forgiven by the app.
- **Every word of the 4 that is not one of the 300 common words gets a neutral sentence** for Practise, that everybody understands without this lesson: `ex:"Al museo c'è un *mammut*.|There's a mammoth at the museum."` The word between stars. `check.py` gives an error without it.

## 6. Photos

- Only free licences: public domain, CC0, CC BY, CC BY-SA. Wikimedia Commons first. Open the photo's own page and copy author, licence and address from there.
- Look at every photo before you use it. Is it really the thing, is the subject visible on a phone, is it sharp?
- **Covers are the most important photos.** Every lesson has its own, that no other lesson in the app uses (`check.py` tells): a beautiful, colourful photo of one clear thing you want to eat, touch or visit (a pizza, tomatoes on the plant, a fire in an oven). No old prints, portraits, diagrams, split pictures or heads that are cut off: those go inside the lesson. Commons marks its best ones as "Quality image" and "Featured picture": search there first.
- **Every photo is sharp.** A cover fills the screen: an upright cut-out of about 1300 × 1800 px, saved as `images/cover-<course>-<lesson>.jpg` (at least 1400 px high). A photo in a lesson: 1200–1600 px wide, never under 900. Take the large original, never enlarge a small one. `check.py` warns about small photos. Original too small: choose another photo.
- **Not every story card needs a photo; be choosy.** A card with only a title and text gets one when at least one of these is true, and a really good photo exists:
  - the text is about one concrete thing you want to see (cocoa beans, a red Vespa, a street in Naples);
  - two photos make a nice pair (then and now, whole and inside, the thing and its place);
  - there are few pictures around it: the cards before and after it have none either.
  - No photo: for ideas, opinions and numbers; for short closing cards that lead to the next lesson; next to a card that already has a strong picture; when the photo would only be "okay"; when it gives away the answer to a question that follows. As a guide: 1 or 2 extra photos per lesson, never one on every card.
- Ask before downloading: name, source and size, as one list for the whole course.
- Cut and scale with `tools/photo.swift` (the first lines say how), save as `images/<short-name>.jpg`, plus a smaller AVIF copy. The sandbox cannot make that one: give the user one command for all new photos, `bash tools/photos.sh images/a.jpg images/b.jpg`. The page then uses the `.avif`, and old phones get the `.jpg` by themselves. Until then, or where the script says so, use the `.jpg`. If one of them is the course photo in `ll-courses.js`, also run `bash tools/small.sh` (the light copy for the cards on Home).
- `alt` says what is on the photo. `credit`, `license`, `url` always filled in.
- **Every drawing is finished work** (the standard: "Drawings" in `docs/visuals.md`), like a page from a good picture book: light and shadow (gradients, a shadow under everything), a background with depth, real shapes and small details (a crust with burnt spots, windows with shutters). No flat ovals, no stick people, no single icon on an empty background, no map with invented coasts. `tools/drawing.py` has people, trees, tomatoes, clouds and maps in our style. Good examples: `corona` and `vicolo` (pizza), `napoli1500` (pasta), `campo` (crispr). Text in a drawing: 14.5 or larger in a drawing that is 400 wide, in Inter, and never on top of something else. Look at it at phone size before you use it.
- Diagrams (letters, cells, steps) may stay simple, but neat.
- No good photo: make a drawing. Never an AI picture of a real person, place or animal presented as real.

## 7. Building it

**First the script of every lesson in English, then stop** (user, 31 Dec 2026). After the plan is approved, show the full story text of each lesson in English, screen by screen, with its facts checked, but without questions, Italian or code. Build nothing before the user has approved it; after changes, show the changed script again. The same when an old lesson gets a new story. A small correction in a text needs no approval. The script of the big scene is shown and approved too (skill `new-scene`).

1. `python3 tools/new.py <folder> "Titolo" "English title" <topic> <lesson1> <lesson2> …` makes an empty form with every part in place: the lessons with both open spots, the scenes, and the lines in the two lists. What still has to be written is marked `___`; `check.py` says which lines are open. Look in `lessons/pizza/course.js` how a part looks when it is written.
2. Keep the names under which progress is saved (`COURSE.key`, `meta.key`) as the form made them.
3. `index.html`: title, descriptions, and the course drawing (`<symbol id=…>`, the same name as `COURSE.icon`).
4. `course.css`: only the styles of the drawings of this course. **Every course has the same orange** (choice of the user), so no colours for buttons, labels or the title card here; `check.py` gives an error. Purple (grammar), blue (Italian in Action), green (right, and buttons inside a card) and gold (a guess) have a meaning. Sizes, letters and buttons come from `ll-lesson.css`; do not change them here. The serif letter (Fraunces) is only for the title on the cover, the four word cards and the title of a story card.
5. Fill in its entry in `lessons/shared/ll-courses.js`. The top of that file explains every field. This puts it in the app, the search, Home and Discoveries.
6. The reward: skill `new-reward`.
7. Put the new course in `RECS` of one or two related courses.
8. `python3 tools/check.py <folder>` until there are 0 errors and 0 notes. It plays every lesson, checks the mix of the questions and answers that give themselves away, and counts the lessons with Read more, and lists every word without a meaning, with its sentence. Give each word the meaning it has there.
9. `python3 tools/preview.py <folder>`, and look at every lesson at phone size: photos, drawings, the place of the labels, the longest question.
10. The scenes: skill `new-scene`.
11. Read all Italian once more from start to end, only as a reader. Then `python3 tools/italian.py <folder>`: a page with all Italian and its English, for a native speaker.

One chat per course, on a branch of its own. The photos of one course are at most 10 MB together.

Then report: lessons, reward, scenes, which exercises you chose and why (two lines), facts you left out or doubt, and what a native speaker should check.
