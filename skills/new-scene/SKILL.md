---
name: new-scene
description: Write scenes for Italian in Action in LinguaLecta - the miniscene after a lesson and the big scene after the last lesson of a course - with the 20 exercise formats, the grammar step of the learner, topics, open spots for words, phrases and grammar, and rewards. Use when the user wants new scenes or miniscenes, scenes for a new or existing course, a change in the text of a scene, or a new exercise format, topic or grammar line for Italian in Action.
---

# A new scene

In Italian in Action the learner is the main character and uses the Italian of a lesson. More listening, speaking and typing than in a lesson. **Finished example: `scenes/pizza.js`.** Read it first.

| | Miniscene | Big scene |
|---|---|---|
| When | after every lesson, except the last one of the course | after the last lesson |
| Form | only exercises, one per screen. No title page, no "Continua", no scrolling: the next one comes by itself | one long page like a lesson, that you scroll down with "Continua ↓": story lines and 4 to 6 photos, evenly spread (one every 2 or 3 exercises), between the exercises |
| Length | exactly 5 exercises and a phrase spot, **1 to 2 minutes, really** | **9 to 11 exercises in 4 or 5 chapters** and a last page, **6 minutes at most** |
| Where you find it | **only at the end of its lesson** | on the Italian in Action page, Home, the Italian page, the course page and in the Library search |
| Look | the same as in a lesson, all 20 formats | the same as in a lesson, all 20 formats |
| Story | very light: the fox plays a small trick, a joke at the end | one evening or morning in which everything from the course comes back |

A course with 5 lessons gets 4 miniscenes and 1 big scene. Write all of them at once: `check.py` wants the complete set.

## The five rules for every new scene

1. **It opens like a lesson.** Then a new photo, one normal Italian sentence, and a simple first exercise right below it.
2. **One long page that you scroll down**, with photos in between.
3. **First half:** listen, tap and speak. **Second half:** repeat, and type words you have already met.
4. **Speaking:** the instruction stands above the answers, with one clear button "Speak".
5. **No hurry, anywhere.** And no waiting either: the screen never waits for a voice (see "Pace").

Rules 1 and 2 are for a big scene; a miniscene has one exercise per screen. Rules 3, 4 and 5 are for both. The user chose these rules: keep them, also when a course asks for something new.

## You are in the story, and it tests you

The user asked for this after playing the pizza scenes (29 December 2026). It wins from anything older here.

- **Every exercise is the next thing that happens.** The waiter asks "in strada o vicino al forno?", so the next exercise is your answer. Read only the Italian lines from top to bottom: they must be one story.
- **"Ascolta e abbina" (`F.match`): at most one in a big scene, and only after two other exercises.** Often none is better. In a miniscene it is never the first exercise. Test words inside the story: `F.whose` (the people at the next table), `F.pics`, `F.menu`, `F.people`. `check.py` watches this.
- **The exact English sentence is always on the screen**, in the card with the label "Translate", when the learner has to make a sentence. Never "Ask for more basil", but "Yes, a little more basil, please." The learner translates that sentence.
- **All good answers are written down before**, with `ANS(…)`: other verbs (vorrei, prendo, posso avere, mi porti, per me), other words (accanto a / vicino a), please in front or at the end, another order of the words. Take five minutes per sentence and think what a real learner and a real Italian would say. The learner's own sentence then stands in the bubble. `check.py` checks that every answer is accepted and has a meaning for every word.
- **Two exercises are two exercises.** Finding the mistake and telling the waiter stand below each other, with a line and a title of their own (`p.part()`). The first one stays on the screen.
- **Repetition:** every key word of the course comes back in at least three exercises of the big scene, each time in another way (read, hear, recall, write). Write the list of words with the numbers of the exercises above the scene, as in `pizza.js`.
- **Make it think:** wrong answers look possible, "What do you think?" has words with a wrong ending.

## Pace

- Text, answers and "Continua" are there at once. A voice may still be talking: the next voice waits for it (`after`), the learner does not. Never `await` a voice in a format, except when two people talk and you only listen.
- The other person answers after about one second (`FLASH`, `TYPING` in `play.js`), the same as the fox in a lesson.
- **All chats in the app look and work the same:** fox chat, scenes, miniscenes. White answers on your side, everything that was said stays on the screen, the page scrolls down. Change one, change the other (`.copt` in `ll-lesson.css`, `.op` in `scenes.css`).
- A new part comes right below the one before, so the screen is never half empty.

## Files

| What | Where |
|---|---|
| The list of scenes, topics, sentences that a scene teaches | `lessons/shared/ll-scenes.js` (`LIST`, `TOPICS`, `PHRASES`) |
| What happens in the scenes of one course | `scenes/<folder of the course>.js` |
| The formats (`F.…`), people (`P`), grammar rules (`RULE`) | `scenes/play.js`. Every format has a comment that says what goes in |
| Lines for every kind of place (street, market, restaurant, shop, station, hotel, museum, doctor) | `scenes/places.js` |
| What lessons and scenes share: the card of a word, "Ascolta e abbina" | `lessons/shared/ll-parts.js` and `.css` |
| The page "Italian in Action", rewards | `scenes/page.js`, look: `scenes/scenes.css` |
| All formats in a table, with what goes in | [formats.md](formats.md) |

## Steps

1. Read the lessons of the course (`course.js`: stories and `warm`). List per lesson the 5 to 8 words that matter and the sentences the learner has read. `python3 tools/check.py <course> --quick --plan` lists the lesson words that never come back: the scenes have to use those. `python3 tools/needs.py` shows which topics, places and formats are used least.
2. Think of a place where you need those words in real life: a queue, a market, a doctor, a museum. Not a retelling of the lesson.
3. **Look critically at the formats for this topic** (see "Do the formats fit this topic?"). Tell the user what you suggest, before you write the scenes.
4. Write the scenes in `scenes/<course>.js`, the lines in `LIST`, and the sentences of `end.p` in `PHRASES` with the meaning of every word. A course made with `tools/new.py` has the empty form already.
5. `python3 tools/check.py <course>`: a robot plays every scene with every phrase and grammar step it can get, and makes mistakes on purpose. **It prints what can stand in every phrase spot: read the scene once with each of them.** Then `python3 tools/preview.py scenes <course>=all` and play them yourself at 375 px.
6. Photos without a small copy: the user runs `bash tools/small.sh` in the Terminal.
7. `python3 tools/italian.py <course>` makes a page with all Italian of the course, for a native speaker. Give it to the user.

The course page and the end of each lesson then show the scenes by themselves. From a course a scene opens directly, never the page Italian in Action first. After the last lesson the offer says that the big scene is optional and can be found later.

## Do the formats fit this topic?

The formats were made with the pizza course, and some clearly come from a restaurant. So do this for **every new course and every new kind of topic**, never skip it:

1. Go through all 20 in [formats.md](formats.md) and put each one in a group: fits as it is, fits with other content, needs a change, does not fit here.
2. Ask what people really do in this place, and which exercise would feel like that. At a doctor you point to where it hurts; at a station you listen for a platform. If no format does that, think of a new one.
3. **Suggest it to the user**, short and in plain language: which formats you change, which you leave out, and at most 3 new ones, each with why it is better here. Say which one you would pick. If everything fits, say that in one line.
4. A new or clearly changed format: show it first in the design page. Build it in `play.js` only after the user says yes. Then add it to formats.md (also the number of formats, here and in the docs) and to the robot in `tools/lib/scenes.js`.

A format that does not fit is left out, not forced in. Ideas to start from, not approved formats:

| Format | At the restaurant | Somewhere else |
|---|---|---|
| Read the menu | menu | train times, opening hours, museum plan, medicine label, weather for the week |
| They get it wrong | your order | your name or time at the desk, your ticket, the address in a taxi |
| Tap the pictures | what is on the table | what goes in the suitcase, what somebody saw, which animals live here, where it hurts, what the weather will be |
| How much is it? | the bill | a time, a platform, a room number, a year, a phone number |
| The next table | whose pizza | whose suitcase, ticket or painting |
| What do you think? | the pizza | a painting, a hotel room, a film |


## How a big scene is built

1. **Opening, exactly like a lesson:** a photo fills the screen and slowly zooms out, the title and **one short English sentence** fade in, and "Azione!" scrolls down. The button is blue. Above the title stands a neutral, see-through label "Italian in Action" with the clapperboard (`LLScenes.CIAK`, the symbol used everywhere for Italian in Action); the letters and distances are exactly those of the title card of a lesson (Fraunces, the English title slanted). This goes by itself. The sentence says where you are and what you need ("It's evening in Naples. You're hungry."). It is just you: no fox and no other animal in a big scene.
2. **The first part of the page:** a new photo (not the one of the opening), **one normal, full Italian sentence that sets the scene** ("Arrivi in una piccola pizzeria a Napoli.", so not a list of things), and right below it the first exercise. All of it is on the screen at once.
3. **The first exercise is always simple, but not easy:** one clear thing to do, little on the screen, no typing and no speaking, but you have to understand the Italian. Use `F.reply(…, title, 1)` with two short answers that look alike ("Per una pizza." / "Per una persona."). `check.py` watches this.
4. **First half:** listening, tapping and speaking.
   **Never two exercises in a row at the start where the learner makes a whole sentence without help** (the user: "daunting"). So: first tap an answer, then build a sentence from loose words (`F.order`), and only then say or write one (`F.menu`, `F.say`, `F.answer`).
5. **Second half, repetition:** words and sentences of this scene and of all lessons come back, in the story lines and in the exercises.
   **The rhythm of a lesson** (the user: "lessons ux still nicer"). It must feel like a story, not like a row of exercises:
   - 4 or 5 chapters, each with a big Italian title (`title` in `story`: *Il tavolo*, *L'ordine*, *La pizza*), then mostly a photo, one to three short sentences, and the exercise.
   - **At most five moments where the learner says or writes something.** Never more than two in a row.
   - **One playful moment**, where the exercise itself is the picture: listen, choose the right things and see them come together (`F.make`; what you made appears as the reward). It needs no photo. Invent one that belongs to the topic (pack a suitcase, put a skeleton together) and ask the user first when it needs a new format.
   - **Every exercise practises something from the lessons:** a word, a phrase, or a blank with grammar. Looking for a wrong line on a bill is a puzzle, not Italian (the user: "doesn't teach me italian"). A good way: a phrase from a miniscene, changed a little ("Quanto costano i pomodori?" becomes "Quanto costa la mia pizza?", with "costano", "il" and "mio" as wrong words).
   - **One small surprise in the story** (your pizza goes to the wrong table). The learner solves it in Italian.
   - Something from an early chapter comes back later (the wallet stays on the table, the lady brings it).
6. **Typing comes here, never earlier:** the learner types words they have already heard, tapped or said in this scene. End with a word they met at least twice (`F.gap`). The same holds for a miniscene. `check.py` gives an error when somebody has to type in the first half.
7. The photos come at the turns of the story (at the table, after dinner, in the street), not at every exercise. Under every photo comes one story line and **right below it the exercise, never first a "Continua"**: no part of the page may look empty. The page does this by itself. A photo never stays on top while you scroll.
8. **One little surprising fact from the course**, in the white card "Lo sapevi?" under one of the photos, where it fits the story (the pizza arrives: it was ready in ninety seconds). Use a sentence that is in a lesson of the course, never a new fact. One per big scene; `check.py` counts it.

## The look: the same as a regular lesson

This is in `scenes/play.js` and `scenes/scenes.css`, for all 20 formats at once. A course file never has its own styles for an exercise. A new format uses the same parts (`head`, `typed`, `sayOrType`, `p.reply`, `p.them`) and then looks right by itself.

- **Text is dark ink, never blue.** Blue is only for buttons, the progress bar and the line of a box to fill in. Labels and names are grey-brown (the user: "less blueish text").
- **Speech bubbles:** the first person has the vanilla of the fox chat in a lesson; every next person in the scene gets another soft colour (lilac, soft blue, sand) and keeps it. The page does this by itself (`tone` in `play.js`). Never green or red: those mean right and wrong.
- The title of a chapter as in a lesson (serif, 30 px) or a small grey label, a photo with its credit below it, the story in 20 px, and the raised button "Continua ↓", as in a lesson.
- Calm text: instructions 18 px and half bold (600), answers 16 or 17 px and normal. Nothing in an exercise is bigger or bolder than that.
- **Speaking:** the instruction ("Say one of them, or tap it.") stands above the answers, the answers are white bubbles on your side, as in the fox chat, then one wide button "Speak", then "I can't speak right now".
- **Never hurry the learner:** no "quickly", no clock, and a question does not repeat itself.

## The big scene repeats the miniscenes, but harder

Every miniscene comes back in the big scene with at least two things, and each time with less help than before:

| In the miniscene | In the big scene |
|---|---|
| put the words in order, or choose a sentence | say it from the English, no words to tap (`F.say`) |
| say it with a hint of what to say | answer somebody who asks (`F.answer`) |
| write one missing word | say or write the whole sentence |
| write one price | add up a bill with three prices |
| tap what a word means | answer somebody who uses it (`F.people`) |

The same sentence in the same format is not repetition, it is the same exercise. 

## Rules for the exercises

- Order on the screen: somebody speaks, then the question, then the thing to tap.
- **Write the missing word:** the word to type was in at least two other exercises before it in the same scene. `check.py` checks this. The background is neutral, not light blue.
- **Every speaking exercise has "I can't speak right now"**, and every listening exercise "I can't listen right now". The learner then types or taps. Only in "What do you think?" the scene just goes on: the sentence is on the screen already, so copying it teaches nothing. It counts for the rest of that scene. The formats do this themselves.
- **Every bubble shows its English after a tap**, also the green one with the learner's own answer. So every answer needs its English.
- **Speaking without answers on the screen:** "Show me what to say" stands in front of "Speak", on the same line. A tap shows what to say. "Show the answer" is only for typing.
- A shown answer is one short line: "Write: pomodori", "Say: …", "Build: …". No sentence around it.
- "Show the answer", "I can't listen right now" and "I can't speak right now" are the same small button everywhere.
- Wrong: first a hint, then the answer, and the learner writes it. Only a price is just given, and you go on. No points taken away, no red screens. What went wrong comes back once at the end ("Once more"), and on another day in a later miniscene.
- A miniscene has 5 different formats: it starts with a meeting with a person, then something to say, `F.match` as second or third, and the grammar step (`F.gram`, always in it), and one more. Only the last two may ask to type. At least 1 to listen, 1 to speak and 1 to type. Count 15 to 25 seconds for each. No long messages (`F.msg`) in a miniscene. The five together are one small story, and the ending fits what happened in it. Two scenes after each other do not have the same order.
- One of the 5 may use a word from an earlier lesson of the course (`"From lesson 1"`). Every other thing that comes back does so in an open spot, never in a loose extra exercise.
- **A sentence to listen to has at most 8 words** (`F.choose`). `check.py` tells.
- **Every Italian word on the screen can be tapped for its meaning**, in the card of the lessons (`ll-parts.js`), and only that word: a tap on the bubble itself shows the English of the sentence. So: story lines, bubbles, your own answers, the sentence around a gap. Not on an answer that still has to be chosen; those open after the right one. The player does this (`wd` in `play.js`), so a new format uses `wd()` for its Italian too. Every word needs a meaning in `lessons/shared/ll-words.js`; `check.py` lists the missing ones.
- **`F.fix`: always another wrong word**, at another place in the sentence and of another kind (a number, a thing, a verb, an article). `check.py` looks at all scenes of the course.
- **No tiny scrolls.** The first "Continua" of a big scene is on the screen without scrolling: a photo, one line and a short exercise. A low phone makes the photo a little lower by itself (`fit()`). Look at it at 390 × 664.
- Answers that do not fit are a small joke, and the person answers to it: "Sono un portafoglio." "Un portafoglio? Piacere!"
- Never say how many exercises there are.

## Italian and tone

- A1 to A2: the words of the lesson, plus what you need in such a place (vorrei, quanto costa, dov'è). Present tense. Lines of at most 12 words.
- **Tu or Lei:** the learner says "Scusi" and "Lei" to a stranger at work (a doctor, a policeman, somebody at a desk) and tu to friends, family and the fox. A waiter or a seller at the market may say tu. One conversation never mixes them.
- Natural spoken Italian. The learner has no known gender: never "bravo" or "sei stanca" to the learner ("Perfetto!" works). The fox is female: "sono stanca".
- Every line has English, shown only after a tap.
- `ANS(…)` holds all good answers, see "You are in the story".
- The end of a scene is one dry, funny sentence in English ("You paid, and I ate half."), said by the fox. See "The last page".
- Never invent a fact. A photo keeps its credit: `PHO(src, alt, [name + licence, address])`.

## Grammar in a scene

Every scene has one `F.gram("<step>")`, in the second half: the grammar spot. It is always a small conversation, never a loose sentence with a gap: somebody speaks, the learner answers in their own bubble with one word missing, and they react. The bubble is white while the word is missing and turns green when it is right: **green always means right**, never use it for something that still has to be done. In a miniscene the fox wants something. In a big scene the waiter (or somebody else in the story) speaks to you: "Ecco l'acqua!" / "Grazie! Dove sono __ bicchieri?" / "I bicchieri? Arrivano subito!". The first line must make the answer logical.

- **Which step the learner gets:** a step they have met and that is due today, if there is a line for it in this place. If there is none, the step that you wrote in the scene. So the same scene has other grammar for another learner.
- The answer goes to the shared memory (`LLKnow`), only for a step the learner has met.
- After a mistake: a purple box "Grammar Spotlight: Refresher" with one rule of one or two short sentences in English. Purple is grammar, blue is Italian in Action.
- The order of the steps is `PATH` in `lessons/shared/ll-grammar.js` (22 steps). These have a rule in `RULE` and can be asked in a scene:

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

- **The lines for these 8 steps belong to the kind of place** (`scenes/places.js`), so a scene in a known kind of place needs none. Lines with the flavour of your story are welcome: `GRAM.push({ id, at:["dinner"], f:[what the fox or, in a big scene, "who" says, English], who, gap:[before, word, after], en, re:[answer, English] })`. They go first. Keep a word that is typed elsewhere in the scene out of it, and do not let the first line say the answer.
- No new grammar steps now: they come with the next level (B1).

## The open spots: what comes back

A scene is good without them. The app fills them for this learner, from the shared memory (`lessons/shared/ll-know.js`).

| Spot | Miniscene | Big scene |
|---|---|---|
| Grammar, `F.gram("g41.1")` | 1 | 1 |
| Phrase, `F.phrase("end")` | 1, a sixth short exercise, only when a phrase is due | 1, `F.phrase("end", F.…)`: the exercise that you wrote stands there when no phrase is due |
| Word | the last word of `F.match`, by itself: only words of this course or common words | none: a word from elsewhere breaks the evening |

- **Where:** `"start"` (you come in), `"middle"` (you have ordered, you are looking around) or `"end"` (you pay, you say goodbye). Choose the moment at which somebody would really say something to you.
- **Which place:** `at` = the name of this place in your story ("dinner"), `kind` = what kind of place it is ("restaurant"). Look first which kind fits. Only a new kind of place needs lines in `places.js`: 8 for grammar and at least 6 for phrases, from at least 2 situations, for all three moments.
- **Lines in `places.js` fit every story:** no price, no number above two, no time, no name, no dish. A line with the flavour of your story stands in your own file: `PHR("dinner", "end", [["Il conto, per favore.", who, what they say first, English, what they answer, English]])`. The phrase itself must be one of the phrases in `ll-core.js`.
- What comes in a spot is not asked elsewhere in the scene, and it does not contradict the story.

## The last page

Every scene ends with the same page as a round of Practise (`LLProgress.page`): the whole fox in its costume says "Now you can …!", then (big scene) the bar of all big scenes, and the words, phrases and grammar that grew. You write only:

`end: { can:"order a pizza", t:"I ate half of it.", p:["Ancora un po' di basilico, per favore."] }`

- `can`: what you can do now, after "Now you can". Something practical, not a fact.
- `t`: one dry, funny line of the fox about what happened, in English.
- `p`: one to three sentences that the learner **says** in this scene and can use in a real street. They go to the phrases by themselves, but only when it went well. There is no "Save a phrase" button.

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
- Reward: every 5 **full** scenes (the big scene of a course) an animal, until the four are won (5, 10, 15, 20: rhino, elephant, tiger, jaguar), after that a streak freeze every 5. These animals are won nowhere else, also not with courses (`EVERY` and `ANIMALS` in `ll-scenes.js`). You choose from three at most. The animals are greyed out; only the one you tap shows its colours. A scene counts once. It is not a Discovery.
- One typeface everywhere: Inter.
- Dropped formats: On the phone, The interpreter, Is that my number?, Follow the voice, Say it without the text, What is it?, Check the bill.

The whole story of the design: `docs/project/italian-in-action-2026-12.md`.
