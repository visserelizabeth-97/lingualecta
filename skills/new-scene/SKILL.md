---
name: new-scene
description: Write scenes for Italian in Action in LinguaLecta - the miniscene after a lesson and the big scene after the last lesson of a course - and choose and mix their exercises by yourself from just a topic. Covers the open steps for words, phrases and grammar, places, topics and rewards. Use when the user wants new scenes or miniscenes, scenes for a new or existing course, a change in the text of a scene, or a new exercise, topic or grammar line for Italian in Action.
---

# A new scene

In Italian in Action the learner is the main character and uses the Italian of a lesson. More listening, speaking and typing than in a lesson.

**Read first: `docs/exercises.md`** (all exercises, how to choose and mix them, never obvious, English, good answers) **`docs/phrases.md`** (which phrases a scene gives, and how many) and the finished example **`scenes/pizza.js`**. The user gives a topic, nothing more: you choose the exercises.

| | Miniscene | Big scene |
|---|---|---|
| When | after every lesson, except the last one | after the last lesson |
| Form | one exercise per screen, then "Continue". No title page, no story text | one long page that you scroll down: chapters, 4 to 6 photos, one or two story lines before the exercise |
| Length | 6 steps, 1 to 2 minutes | 9 to 11 steps in 4 or 5 chapters, about 6 minutes |
| Where you find it | only at the end of its lesson | on the Italian in Action page, Home, the Italian page, the course page, the Library search |
| Story | light: the fox plays a small trick, a joke at the end | one evening or morning in which everything from the course comes back. Just you: no fox |

After the last step comes Continue, then the fox asks "Repeat your mistakes?" (Practise or Skip), then the mistakes come back by themselves, and then the last page. You write nothing for that.

A course with 5 lessons gets 4 miniscenes and 1 big scene. Write all of them at once: `check.py` wants the complete set.

## Steps

1. Read the lessons of the course (`course.js`: stories, `warm`, `phrases`). List per lesson the words and sentences that matter. `python3 tools/check.py <course> --quick --plan` lists the lesson words that never come back: the scenes have to use those. `python3 tools/needs.py` shows which topics, places and exercises are used least.
2. Think of a situation where people really use those words: a queue, a doctor, a museum, dinner with friends, a day at work. Not a retelling of the lesson. Then the test of "Natural, or it does not go in".
   **Big scene: first the script in English, then stop** (user, 31 Dec 2026). Show the whole talk, line by line: who says what, where it happens, the small surprise and the end, without exercises. Build nothing before the user has approved it; after changes, show the changed script again. An approval counts for that script only. The same when an existing big scene gets another story. Miniscenes need no approval.
3. Choose the exercises with "How to choose" in `docs/exercises.md`: what do people really do there, what makes the learner recall, listen, speak, and what is the playful moment. Decide now which 1 or 2 sentences (big scene: 2 or 3) the learner takes home, and give each its own exercise where they say, build or write it. At least one form is used in a way no other scene did. Write a table for yourself: step, exercise, stars, which word or phrase it repeats. **Then put its order next to that of the other scenes: "No patterns" in `docs/exercises.md`. The pizza scenes show how to write a step, never which exercises to take or in what order.**
4. Write the scenes in `scenes/<course>.js`, the lines in `LIST`, and the sentences of `end.p` in `PHRASES` with the meaning of every word (both in `lessons/shared/ll-scenes.js`). A course made with `tools/new.py` has the empty form already.
5. **Read each scene as somebody who knows no Italian: can you guess the answers? Then they are too easy.** Read only the Italian lines from top to bottom: are they one story?
6. `python3 tools/check.py <course>`: a robot plays every scene with every phrase and grammar step it can get, and makes mistakes on purpose. It checks the mix (`tools/lib/mix.js`). It prints what can stand in the phrase step: read the scene once with each of them. Then `python3 tools/preview.py scenes <course>=all` and play them yourself at 375 px.
7. Photos without a small copy: the user runs `bash tools/small.sh` in the Terminal.
8. `python3 tools/italian.py <course>` makes a page with all Italian of the course, for a native speaker. Give it to the user.

Only when a topic needs an exercise that does not exist: "A new exercise" in `docs/exercises.md`, and ask the user first.

## How it is written

A step is an exercise of `ll-ex.js`, **the right answer first** (the app mixes). Fields: the table in `docs/exercises.md`.

```js
SCENES["pizza/margherita"] = { at: "pizzeria", kind: "restaurant", steps: [
  { fmt: "rispondi", head: "Order the queen's pizza.", speak: 1, who: "cameriere", line: "Buonasera! Che pizza prendi?", lineEn: "Good evening! Which pizza will you have?", options: [
    { t: "Prendo una Margherita, per favore.", en: "I'll have a Margherita, please." },
    { t: "Prendo una Marinara, per favore.", en: "…", re: ["La Marinara è buona, ma la regina vuole la mozzarella!", "…"] }, … ],
    re: ["Ah, la pizza della regina!", "Ah, the queen's pizza!"] },
  PRACTISE,
  { fmt: "suoni", pairs: [["la regina", "the queen"], …] },
  { fmt: "ordina", ask: "Where is my wallet?", target: "Dov'è il mio portafoglio?", extra: ["la", "mia"] },
  PRACTISE,
  { fmt: "dillo", who: "cameriere", line: "Va bene così?", lineEn: "…", ask: "A little more basil, please.", ...SAID(BASIL) }
], end: { can: "talk to a waiter", t: "I had your wallet all evening.", p: ["Dov'è il mio portafoglio?"] } };
```

- `at` = the name of this place in your story ("dinner"), `kind` = what kind of place it is ("restaurant", in `places.js`).
- `SAID(LLAnswer.all("the best answer", "(una|la) Margherita" + PF, …))` = all good answers. `(a|b|)` is one of these or nothing, `PF` every way to say please.
- `word: ["il portafoglio", "the wallet"]` on a sentence about one word: that word comes back when it goes wrong.
- `made: x => …` = something happens on the screen after the answer (the pizza is made).
- A big scene also has `cover` (opening photo and one English sentence), `story` (what comes before which step: `title` = a new chapter, or a small `label`; `ph` = [address, what you see, [name + licence, address], which part of the photo]; `it`, `en`; one of them, not 0, has `fact`) and `last` (the last picture, `() => … PARA(it, en)`; quality and the kit: "Drawings" in `docs/visuals.md`).

### The open steps

| | Where | What the app puts there |
|---|---|---|
| `PRACTISE` | miniscene, twice | a word, a phrase or grammar, in turns: first what went wrong in the lesson, then what is due today. With more stars when the learner knows it better |
| `GRAMMAR("g41.2")` | big scene, once, second half | the grammar step this learner is on, in a line that fits the place. The name is for a learner without any |
| `PHRASE("end", { … })` | big scene, once | an everyday phrase that is due and fits this moment ("start", "middle" or "end"). The exercise behind it is for everybody else |

- `GRAMMAR` and `PHRASE` take their lines from `scenes/places.js` (street, market, restaurant, shop, station, hotel, museum, doctor, home, work), so a known kind of place needs none. A new kind needs 8 lines for grammar and at least 6 phrases, from 2 situations, for all three moments.
- Lines in `places.js` fit every story: no price, no number above two, no time, no name, no dish. Lines with the flavour of your story stand in your own file, under your own `at`: `GR("dinner", [[step, first line, English, who, before, word, after, English, answer, English]])` and `PHR("dinner", "end", [["Il conto, per favore.", who, what they say first, English, what they answer, English]])`. They go first. The phrase must be one of `ll-core.js`.
- Keep a word that you ask elsewhere in the scene out of those lines, and do not let the first line say the answer.
- `PRACTISE` uses neutral sentences and lines of the place. What it asks is not asked elsewhere in the scene.

The 8 grammar steps that have a line in a place, with their rule (`RULE` in `play.js`):

| Step | What | Rule on the screen |
|---|---|---|
| g01.1 | One, many | Words ending in -o change to -i, words ending in -a change to -e. |
| g41.1 | The: il, la | Il for a masculine word, la for a feminine word. |
| g41.2 | The, many: i, le | For many: il becomes i, la becomes le. |
| g08.1 | There is, there are | C'è means there is, for one thing. Ci sono means there are, for many. |
| g43.1 | Not: non | Non means not and goes before the verb. No is an answer, as in English. |
| g05.1 | Describing words | A describing word matches its noun: piccolo for a masculine word, piccola for a feminine word. |
| g03.2 | I and you | For I the verb ends in -o, for you it ends in -i. |
| g43.2 | Questions: chi, dove | Chi asks who, for a person. Dove asks where, for a place. |

No new grammar steps now: they come with the next level (B1).

## Natural, or it does not go in

(User, 31 Dec 2026: ten tomatoes and a hospital, a wolf on the radio and a stranger in your castle room were "too far-fetched".) For big scenes **and** miniscenes:

- **The test, for the story and for every line: could this really happen on a normal day, and would people really say it like this?** Read the talk aloud. One "no" = write it again.
- **It does not have to be an adventure.** A talk between friends is a scene too: at dinner, in a bar, over an article, with different opinions. So is a day at work or a visit.
- **You may play a role**, when that is the natural way into the topic: a new researcher on the first day in a lab, an astronaut, a journalist, a cook. The opening sentence says who you are. Then everything fits that role: the place, what you are asked, what colleagues say to each other.
- **The practical Italian comes first.** Start from what the learner wants to be able to say (introduce yourself, give your opinion, ask whose it is), then find the situation where people say that. The topic of the course is what they talk about.
- **At most one surprise, a small one that everybody knows**: a lost bag, somebody else's yogurt, a mistake in a recipe. No chain of coincidences, no danger, nobody who turns up by magic.
- People answer what was said, know only what they can know, and nobody explains science like a book: one short sentence, the way you would tell a friend.
- The jokes are in the wrong answers and in what people say back. The story itself stays believable. (The fox may be silly in a miniscene; the people around her are normal.)
- **A normal title, and a link with the course** (user, 31 Dec 2026). The title sounds like something people say: "Un caffè con gli amici", "Una cena in famiglia". It makes the link with the course itself when that still sounds normal ("Una carbonara tra amici", "Il primo giorno al laboratorio"). When it does not ("Un caffè e tre lupi bianchi"), keep the normal title and put the link in the subtitle: the sentence on the opening photo and "what you do" in `LIST` ("you talk with two friends about white wolves"). Title and subtitle belong together. Show them with the script.
- **What the story talks about, you see** (user, 31 Dec 2026): when somebody shows an article, a photo or a message, draw it (`images/sc-<name>.svg`, "Drawings: the standard" in `docs/visuals.md`), and never before a question it would answer.
- **Wrong answers are believable too** in a listening exercise: three titles that could all be in the newspaper, not one that makes sense and two that do not.
- Write the script in English first, only the lines. Does it work as a talk without the exercises? Then the Italian and the exercises.

## The story

- **Every exercise is the next thing that happens.** The waiter asks "in strada o vicino al forno?", so the next exercise is your answer.
- **The exact English sentence is on the screen** when the learner has to make a sentence. Never "Ask for more basil", but "A little more basil, please."
- **Every key word of the course comes back in at least three exercises of the big scene**, each time in another way (read, hear, recall, write). Write the list above the scene, as in `pizza.js`.
- **Every exercise practises something from the lessons.** Looking for a wrong line on a bill is a puzzle, not Italian (the user: "doesn't teach me italian").
- **What stood in a miniscene comes back in the big scene with less help**: chosen or built there, said or written here. The same sentence in the same exercise is not repetition.
- One small surprise (your pizza goes to the wrong table) that the learner solves in Italian. Something from an early chapter comes back later (the wallet, the lady).
- **Answers that do not fit are possible, and the person reacts to what you really said**: "Al pomodoro? Sono tutte al pomodoro! Quale vuoi?" Then you try again.
- Loose exercises (Abbina, Ascolta e abbina) are never first, and there are at most two in a big scene. Often none is better: test words inside the story (dichi, lista).

## How a big scene is built

1. **Opening, like a lesson:** a photo fills the screen, the title and one short English sentence ("It's evening in Naples. You're hungry."), and the blue button "Azione!". This goes by itself.
2. **The first part:** a new photo, one normal, full Italian sentence that sets the scene ("Arrivi in una piccola pizzeria a Napoli."), and right below it, without Continue, the first exercise: one clear thing to do, no typing, no speaking, but you have to understand the Italian.
3. **First half:** listen, tap, build, speak. Never two exercises in a row at the start where the learner makes a whole sentence without help (the user: "daunting").
4. **Second half:** words and sentences come back, and the learner types words they have already heard, tapped or said in this scene. End with one of those.
5. **It must feel like a story, not like a row of exercises:** 4 or 5 chapters with an Italian title (*Il tavolo*, *L'ordine*), then mostly a photo, one to three short sentences, and the exercise. Photos at the turns of the story, not at every exercise. After the text comes Continue, and then the exercise.
6. **One or two playful moments** where the exercise itself is the picture: make it, choose what you like. They need no photo.
7. **One little surprising fact from the course** ("Lo sapevi?", `fact`) under one of the photos. Never a new fact.

## Rules on the screen

The player does these for every exercise; keep them when you change `play.js` or `ll-ex.js`.

- **No hurry, anywhere, and no waiting either:** the screen never waits for a voice. The other person answers after about one second. No clock, no "quickly".
- **Sound never starts while there is still something to read.** A sound that plays by itself comes right after a tap on Continue (or Azione!). So story text gets its own Continue, and the exercise with its voice opens after it. Only the first sentence of a scene stands on one screen with the first exercise, without Continue (user, 30 Dec 2026: alone it is too little); there the voice waits for a tap on the bubble. An exercise with the big sound button may stand there too. The player does this; `check.py` tests it.
- **No Continue between a question and your answer.** When somebody ends an exercise with a question and the next exercise is the answer, put `flow: 1` on the first one: the next opens by itself and the question stays on the screen. Only when the next one is an `ordina` without a voice or story text ("Un tavolo in strada o vicino al forno?").
- Every speaking exercise has "I can't speak right now", every listening exercise "I can't listen right now". It counts for the rest of the scene.
- **Every Italian word can be tapped for its meaning, and every sentence for its English.** Also the words inside an exercise ("le regole", "i soldi"). On an answer that still has to be chosen: right after answering. Every word needs a meaning in `lessons/shared/ll-words.js`; `check.py` lists the missing ones.
- Speech bubbles: the first person has the vanilla of the fox chat, every next person another soft colour. Never green or red: those mean right and wrong. Text is dark ink, never blue.
- What was said stays on the screen. All chats in the app look and work the same: change one, change the other.
- A photo that is too high for the screen makes itself lower (`fit()`). Look at it at 375 × 664.
- "Say it in Italian." stands right above your sentence, under the other person's bubble (`near()` in `ll-ex.js`). So a `head` of dillo, traduci or ordina must read well after what the person said.
- Never say how many exercises there are.

## Italian and tone

- A1 to A2: the words of the lesson, plus what you need in such a place (vorrei, quanto costa, dov'è). Present tense. Lines of at most 12 words; a sentence to listen to at most 8, a list or story by ear a little more.
- **Tu or Lei:** the learner says "Scusi" and "Lei" to a stranger at work (a doctor, a policeman, somebody at a desk) and tu to friends, family and the fox. A waiter or a seller at the market may say tu. One conversation never mixes them.
- Natural spoken Italian. The learner has no known gender: never "bravo" or "sei stanca" to the learner ("Perfetto!" works). The fox is female: "sono stanca".
- Every line has its English in the file; it shows only after a tap.
- Never invent a fact. A photo keeps its credit.

## The last page

Every scene ends with the same page as a round of Practise (`LLProgress.page`): the whole fox in its costume says "Now you can …!", then (big scene) the bar of all big scenes, and the words, phrases and grammar that grew. You write only:

`end: { can:"order a pizza", t:"I ate half of it.", p:["Ancora un po' di basilico, per favore."] }`

- `can`: what you can do now, after "Now you can". Something practical, not a fact.
- `t`: one dry, funny line of the fox about what happened, in English. Only in a miniscene.
- `p`: the new phrases (user, 30 Dec 2026). **You say it, so you get it**: only sentences that the learner says, builds or writes in this scene, and can use in a real street.
  - A miniscene has 1, at most 2. A big scene has 2 or 3, in different exercises.
  - They are added by themselves, right after that exercise, with "✓ Added to your phrases" under the answer. You write nothing for it. It never stands on the last page, and who has the phrase already sees nothing.
  - Each one also stands in `PHRASES` in `ll-scenes.js`. All rules: `docs/phrases.md`.

## Topics

Each big scene has one practical topic in `TOPICS`: Eating and drinking, Shops and services, Travel, Museums and sights, Friends and family, Health, Phone and messages, Weather and nature, Work and news. A topic without scenes is not shown. Take the topic with the fewest scenes that fits (`tools/needs.py`); there is no order of courses. Later there can also be scenes without a course.

## Choices of the user, so do not change them

- The fox asks after a lesson: "Ready to use the Italian you learned in this lesson in action?" with "Yes, let's go!" and "No, thanks →".
- Home: a blue button right above Practise, with a very soft gradient, a small photo and "Play your next scene". Never the name of the scene.
- Italian page: its own flat card under Words, Grammar and Phrases. "Practise" belongs to those three.
- The page: the slim blue card with the number played and one gold line (no round checks: they look like a streak; no fox), then "Recommended scenes" (at most 4, "More"; only the first is light blue and big), then "New scenes" with topic buttons, no search bar. Only big scenes; one that is recommended is not shown again under "New scenes".
- Recommended: unplayed big scenes of courses that are at least one third done, those of finished courses first.
- Miniscenes do not count for the reward: they are not on this page, and belong to their lesson.
- Movement: nothing jumps. The answer you tap slides to its place, the others fade away, and the other person shows three dots before they answer. One scroll movement at a time (`glide` in `play.js`).
- The small round picture of the person who speaks stays, and nothing somebody says is written on top of a photo.
- A scene of a finished course, or of a lesson that is done, starts at once, with the opening of a lesson. Another scene first shows a card with "Do the course first".
- Library search shows courses first (white, tag "Course"), then scenes (blue, clapperboard, tag "Scene").
- Reward: every 5 **full** scenes (the big scene of a course) an animal, until the four are won (5, 10, 15, 20: rhino, elephant, tiger, jaguar), after that a streak freeze every 5. These animals are won nowhere else, also not with courses (`EVERY` and `ANIMALS` in `ll-scenes.js`). You choose from three at most. The animals are grey shapes with their names; only the one you tap shows itself (`LLMoments.choose`, before the last page). A scene counts once. It is not a Discovery.
- One typeface everywhere: Inter. Only the titles of chapters are in the serif.
- Dropped exercises, do not bring them back: On the phone, The interpreter, Is that my number?, Follow the voice, Say it without the text, What is it?, Check the bill, **Read the menu** (a list with prices or times where you tap a line; user, 31 Dec 2026).

The whole story of the design: `docs/project/italian-in-action-2026-12.md`.
