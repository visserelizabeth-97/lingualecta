# Learning plan: words, phrases and grammar that come back (29 Dec 2026)

One plan for courses, scenes and Practise together. It joins the approved designs ("LinguaLecta designs") with the content we make.
**Status: pieces 1 to 6 are built (29 December 2026).** How it works now is in the skills and READMEs; this note keeps the reasons and the counts from before. Built differently: no `SENT` (every lesson word has a short sentence in the story itself), no "Save a phrase", and one list "Today's progress" on the last page. Still open: repairing the 8 courses (piece 7), scenes for seven courses, and B1. Newest wins: where this differs from an older note, this one counts.
It is made for dozens of courses and scenes, taken in any order (part 13).

## 1. In short

**Is everything coordinated now? Partly.**

| | Comes back by itself now? | What is missing |
|---|---|---|
| Grammar | Yes. Lessons and scenes have an open spot that fills itself for each learner | Lessons reach 11 of the 22 steps, scenes can ask 8 |
| Words | Hardly. Only the last word of the matching exercise in a miniscene | No open spot in lessons. 86 of 144 lesson words never return in a later lesson of their course |
| Phrases | Hardly. Only a phrase you saved, as a loose exercise in a miniscene | 6 of the 48 everyday phrases are in a lesson and 8 in the pizza scenes, by chance. Nothing brings back the one *you* need |
| The memory | No. Lessons, scenes and Practise each remember for themselves | One shared memory |

**The idea in four sentences**

1. The story is written complete. It never waits for a word.
2. Next to the story there are **open spots**: a place for one word, one phrase or one grammar step.
3. The app fills a spot with what *this* learner needs today, and only with something that fits *this* story.
4. If nothing fits, a normal question that we wrote ourselves appears. Nobody sees that there was a spot.

**Who takes care of what**

- **Within a course: the writer.** Words of lesson 1 return in lesson 2, 3 or 4, because we plan that before writing.
- **Between courses: the app.** Courses are chosen for their story, in any order. So only the app knows what a learner has had.

## 2. What I counted (44 lessons, 8 courses)

An automatic count of word forms, so read the numbers as "about".

| What | Now |
|---|---|
| Lesson words (4 per lesson) used at least 3 times in their own lesson, as our rule says | 116 of 176 |
| Lesson words that the questions of their own lesson ask | 1.5 of 4 on average; none in 11 lessons |
| Lessons whose questions ask at least 2 of their 4 words | 20 of 44 |
| Lessons where 2 or more of the 4 words return in a later lesson of the course | 18 of 36 (the last lesson of a course does not count) |
| Lessons with at least 2 everyday words among the 4 | 13 of 44 |
| Common words (of our 300) that are in no lesson at all | 73, for example *bere, letto, bagno, stazione, domani, ieri* |
| Common words from the 300 in a short sentence of a story | 23 per lesson, never fewer than 13 |
| Grammar steps that a story can ask with its own sentences | 3 or more in 41 of 44 lessons |

**Why the spot in a lesson works.** I tried it on the real stories. In 29 of the 36 later lessons the story itself already has a short sentence (or two) with a word from earlier in the course:

| Lesson | Word from before | Sentence that is already in the story |
|---|---|---|
| Ice Age 4 | il lago | Torniamo al lago nero di Los Angeles. |
| DNA 5 | la lettera | Ma a volte una sola lettera cambia tutto. |
| Pompei 6 | il pane | Sul piatto c'è un pane rotondo con la frutta. |
| Marchi 8 | il lavoratore | Nel 1961 Leonardo apre un laboratorio con quattordici lavoratori. |

So nothing has to be added to the story. In the other lessons a common word takes the place, and there are always at least 13 of those.

## 3. One memory for everything

`lessons/shared/ll-know.js`, used by lessons, scenes, Practise and the Italian page.

| Stage | Means |
|---|---|
| New | you have met it |
| Started | right on 1 day |
| Learning | right on 2 days |
| Mastered | right on 3 days, the last time without help |

- A thing counts once a day. More on the same day is fine, but does not count again.
- After mastering it returns after a week and after a month.
- A mistake never takes a stage away. It only comes back sooner.
- **Every right answer counts, wherever you give it:** lesson, scene or Practise.
- What is asked grows with the stage:

| | Day 1 | Day 2 | Day 3 |
|---|---|---|---|
| Word | what does it mean? | find or understand it in a sentence | write it yourself |
| Phrase | somebody speaks, you choose the answer | put the words in order (1 or 2 words: choose when you say it) | say or write it from the English |
| Grammar | two sentences | two other sentences | write the word yourself, twice |

All of these use exercises that exist. No new formats.

## 4. The open spots

### In a lesson (still 4 questions)

| Question | Filled by |
|---|---|
| 1. About the story | the writer |
| 2. With today's words | the writer: this and question 1 together ask at least 2 of the 4 |
| 3. **Word spot** | the app; if nothing fits, the question that is there now |
| 4. **Grammar spot** | the app, as now |

The word spot looks for a word in this order:
1. a word that is due today and is in this story;
2. a common word you have started that is in this story;
3. otherwise the written question.

The sentence always comes from this story. Day 2: "Which word means *lake*?" and you tap it in the sentence. Day 3: the word is missing and you write it. Above it the fox says "Ricordi?", as it already does for grammar, so all returning things look the same.

### In a miniscene (still 5 exercises)

| Spot | How |
|---|---|
| Word | the last word of the matching exercise, as now. New: only words of the same course or common words, so no mammoth at the pizzeria |
| Grammar | as now. New: it takes the step that is due, not only the weakest one |
| **Phrase** | a sixth short exercise, only when a phrase of yours is due. It replaces the two loose extras of today ("A phrase you saved" and "From an earlier scene"). A phrase you saved comes back in Practise |

The phrase spot sits at a natural moment of the scene. Three places and three phrases that fit already:

| Scene | Somebody says | You say | Why it fits |
|---|---|---|---|
| Street, after paying | Ecco il tuo resto. | Grazie mille! | you have just paid, because the fox forgot the wallet |
| Market, after buying | Altro? | Basta così, grazie. | you have your tomatoes |
| Pizzeria, after ordering | E da bere? | Per me un'acqua. | you have ordered a pizza, but no drink |

### In a big scene (still 11 or 12 exercises)

- **Grammar spot:** 1, as now.
- **Phrase spot:** 1, in place of a written exercise that stays as the fallback. In the pizza evening the story already says "Prendi un caffè e chiedi il conto", so *Desideri altro?* → *Il conto, per favore.* fits exactly.
- **No word spot.** The big scene repeats its own course. Words from elsewhere would break the evening.

### In a Practise round (always 10)

Here nothing is written beforehand: the whole round is open spots. The order in which they are filled:

1. what went wrong last time (at most 3);
2. what is due today, the longest waiting first; common words before rare story words;
3. the words of your last lesson that you have not been asked yet;
4. new common words (at most 2) and new phrases (at most 2, from one situation), **only if fewer than 20 things are waiting**.

"Everything" is about 5 words, 3 phrases and 2 grammar. Never the same word twice, never three of the same kind in a row, at most one matching exercise. After three rounds in a day the fox says it is enough, and you may go on.

## 5. Rules that protect the story

1. **Story first.** Write the lesson or scene complete. Leave out the spots, and it must still be right.
2. **A lesson spot uses only sentences of this story.** Never add a sentence to a story to bring back a word.
3. **A scene spot uses only lines made for that kind of place, that person and that moment** (start, middle, end). Lines that many scenes share are **neutral**: no price, no time, no name, no dish. In Practise someone says "Sono venti euro", but in our pizzeria the bill is € 8.50.
4. **No line may repeat or contradict** something else in the scene.
5. **One unknown thing at a time.** The other words come from this lesson or are common words.
6. **Never mention another course.** "Ricordi?" is enough.
7. **There is always a fallback,** and it is just as good.
8. **If a word does not fit the story, the story wins.** Then the word returns in a scene or in Practise.

## 6. What every new thing has to bring

### A new course

Before writing, a **word plan**, shown to the user in the short course plan:

| Lesson | 4 words | Everyday words among them | Return in |
|---|---|---|---|
| 1 | … | at least 1, better 2 | lesson …, big scene |

- [ ] Each of the 4 words at least 3 times in its lesson, besides the warm-up card. The questions count.
- [ ] The written questions ask at least 2 of the 4.
- [ ] At least 2 of the 4 return in a later lesson. The others return in a later miniscene or in the big scene.
- [ ] Words from the **wish list** (part 7): at least 8 per course, where they fit.
- [ ] Two spots per lesson: word and grammar, each with a fallback.
- [ ] For each lesson word one short sentence of at most 10 words with its English (`SENT`). See part 8, piece 4.
- [ ] The story can ask at least 3 grammar steps with its own sentences.
- [ ] One **phrase situation** that belongs to the course. Pizza has "Al bar e al ristorante". If none fits (health, travel, the phone), write a new situation with 8 phrases. In the end each of the 9 scene topics has 2 situations, 144 phrases in all.

### A new scene

- [ ] Every place is a **kind of place** from the shared collection (part 13): street, market, restaurant, station … Its lines are there already. Only a new kind of place needs lines: 8 grammar steps and 6 phrases from at least 2 situations, each with its moment, person and reaction, in 2 versions.
- [ ] Lines with a flavour of this story are welcome, but not needed. They go first.
- [ ] The miniscene asks the words of its lesson that the lesson did not ask.
- [ ] Every lesson word that did not return in a later lesson or miniscene is used in the big scene.
- [ ] Big scene: 1 grammar spot and 1 phrase spot with a fallback.
- [ ] Read the scene once with every possible filling. `check.py` prints them all.

### A new kind of Practise round

- [ ] Takes everything from the shared memory and gives every answer back to it.
- [ ] Always 10, also for somebody who starts today, and also for somebody who has mastered everything.
- [ ] Follows the order of part 4. Ends with the approved progress page.

### A new grammar step (only with the next level, part 14)

- [ ] In the lesson: rule, more examples, two sets of sentences of its own.
- [ ] In the scenes: a short rule and one line for every place.
- [ ] A form that must be written on day 3.

## 7. The wish list: open spots for the writer

`python3 tools/needs.py` (new) prints what the site still lacks:

- common words that are in no lesson (73 now) or in only 1 or 2 (82 now);
- lesson words that never returned;
- phrase situations without a scene;
- grammar steps with few sentences in the stories;
- kinds of place without enough lines;
- which question formats, scene formats, topics and places are used least, so that course 30 does not feel like course 3;
- words that many courses use and that are not in our 300 yet (now *vicino, terra, cambiare, entrare, anche*): the list can grow from our own stories;
- courses whose Italian nobody has checked yet.

We read it *after* the topic is chosen. The user chooses courses for their story, and that stays so. The list only helps to choose between two words that both fit: *bere* or *assaggiare*, *letto* or *branda*.

## 8. Building it, in pieces

Each piece is tested and saved by itself. Nothing goes live until the user says so.

| | Piece | What you notice |
|---|---|---|
| 1 | Join with the other chat's work (`pizza-scenes-2`), after it is finished. Tried on 29 December: the two fit together without conflicts | – |
| 2 | The shared memory; old counters, scores and separate memories removed | "Mastered" everywhere, one set of numbers |
| 3 | The approved designs: Italian page (Sand), the three pages, the progress page after a round or scene | The new look |
| 4 | Practise rounds from the shared memory, and the sentence collection | Rounds that fit you |
| 5 | The open spots: words in lessons, phrases in scenes, better choice of grammar; the collection of places | Old words and phrases turn up in new stories |
| 6 | Skills, `check.py`, `needs.py`, `new.py`, `italian.py` and the READMEs | New courses and scenes come out right by themselves |
| 7 | Repair the 8 courses (part 10) | Lesson words return more |
| 8 | **One** new course as a trial, with its scenes. Improve the skills where it hurts | One new course |
| 9 | Only then the dozens, when the user wants them | |

**Piece 4, sentences.** On day 2 a word must stand in a sentence. The old practice after each lesson has 226 short sentences with English. The earlier idea was to delete that practice when a course has scenes. **Keep the sentences** (as `SENT`), delete the rest. Together with the stories, 133 of the 168 different lesson words then have a sentence of at most 10 words, and 133 of the 300 common words. So 35 lesson words and 167 common words still need one. Those are new Italian sentences: a native speaker has to read them.

**Piece 5, grammar rhythm.** The rule of 20 December was: new step, repeat it, an older step. The repeat may now also happen in a scene or in Practise. Then the next lesson can go on: about 15 instead of 11 steps in 44 lessons, still with grammar in about 7 of 10 lessons.

**Later, separate decisions:** scenes for the other seven courses; six more steps in scenes (è/ha, sono/hanno, -i/-e, -ere/-ire, in/a, numbers 1 to 10), so 14 in all. New grammar steps, also the past tense, belong to the next level (part 14).

### Shape of the data

```js
/* lesson: the question that is there now becomes the fallback */
{ type:"quiz", q:"slot", of:"word", cta:"Continua", fallback:{ q:"completa", … } }
{ type:"quiz", q:"slot", cta:"Continua", own:PG, fallback:{ … } }              // grammar, as now

/* scenes/places.js (shared), or scenes/<course>.js for lines with the flavour of that story. PHR(kind of place, moment, [[phrase, who, what they say, English, reaction, English], …]) */
PHR("market", "end", [["Basta così, grazie.", "venditore", "Altro?", "Anything else?", "Va bene. Buona giornata!", "All right. Have a nice day!"]]);
F.phrase("end")               // miniscene: only there when a phrase is due
F.phrase("end", F.answer(…))  // big scene: with its fallback

/* course.js: one short sentence per lesson word */
const SENT = { forno:[["la pala", "…", "…"]] };

/* the shared memory */
LLKnow.met(id)  LLKnow.answer(id, ok, helped)  LLKnow.due(type, { course, among })  LLKnow.stage(id)  LLKnow.counts()
```

An id is `w:pala`, `p:Basta così, grazie.` or `g:g41.1`. A word is stored without its article, so the same word from two courses is one word. Two meanings are two words: *macchina* is "car" in the common words and "machine" in the pasta course, so `w:macchina` and `w:macchina#machine`.

## 9. What changes in the GitHub skills

### `new-course/SKILL.md`
- **Change** "New words come back at least three times: warm-up, story, question or practice" to: "Each of the 4 words is used at least 3 times in its lesson besides its card, and at least 2 of the 4 return in a later lesson. If a word does not fit the story, the story wins; then a later miniscene or the big scene brings it back."
- **Add** a step before writing: the word plan (part 6) and `python3 tools/needs.py`.
- **Add** the two spots per lesson, `SENT`, and the phrase situation of the course.
- **Add** the eight rules of part 5 as "The story comes first".
- **Keep** "A course is read on its own", and add: "It is somebody's first course and somebody else's fortieth. Every course has the same level and the same kind of sentences."
- **Change** the "Before you start" pop-up: only when a story cannot be understood without the other course (CRISPR). Not for language.
- **Start** with `python3 tools/new.py` (part 13).

### `new-course/exercise-formats.md`
- **Add** the word spot: what the app puts there, which questions are a good fallback.
- **Change** "A new grammar step": also the scene line for every kind of place, and a form to write on day 3. Above it: "Not now. New steps come with the next level (B1)."
- **Change** 80% and "learned" to the four stages.

### `new-scene/SKILL.md` and `formats.md`
- **Add** `F.phrase` and `PHR`: places, moments, at least 6 lines from 2 situations, with the three examples of part 4.
- **Add** the collection of places: first look which kind of place it is, write lines only for a new kind.
- **Change** "Courses that follow each other get different topics" to: "Take the topic with the fewest scenes that fits. There is no order of courses."
- **Add** "Read the scene with every filling".
- **Change** which grammar step comes: what is due, not "under 80% or fewer than 3 times".
- **Change** what comes back in a miniscene: only through the spots, no loose extra exercise.
- **Add** (built on 29 Dec): from a course a scene opens directly, never the page Italian in Action first. After the last lesson the offer says "optional" and that you can find the scene later in Italian in Action.

### `app-change/SKILL.md`
- **Replace** the Practise part: order of filling, limits on new things, the progress page.
- **Add** the design choices: Sand bars, the same groups on the three pages (Learning, Started, Mastered, Still to come), at most 3 rows and then "More", the word "mastered".
- **Add** `ll-know.js` to the table, with the rule: nothing else may keep its own score.

### `check-and-publish/SKILL.md`
- **Add** `needs.py`, and "read the fillings that `check.py` prints for a new scene".
- **Change** the list of what is tested.

### `new-reward/SKILL.md`
- Only the word: rewards for words count **mastered** words.

### `CLAUDE.md`, `lessons/README.md`, `app/README.md`, `tools/README.md`
- One line about the shared memory, one about the spots, one about `needs.py`.

The active copies of the skills are protected, so after piece 6 the user runs one copy command.

## 10. New tests in `check.py`

| Test | For a new course or scene | The 8 courses now |
|---|---|---|
| Each lesson word 3 times in its lesson | error | 6 of 44 lessons have it for all 4 |
| The questions ask at least 2 of the 4 words | error | 20 of 44 lessons |
| At least 2 of the 4 return in a later lesson | error | 18 of 36 lessons |
| At least 1 everyday word among the 4 | error; 2 is better | 28 of 44 lessons |
| Every lesson word returns somewhere: a later lesson, a later miniscene or the big scene | error | only pizza has scenes |
| Both spots, each with a fallback | error | word spot is new |
| 3 grammar steps from the story's own sentences | note | 41 of 44 lessons |
| One short sentence for every lesson word | error | 133 of 168 words |
| Each place: 8 grammar lines, 6 phrase lines, 2 situations | error | phrase lines are new |
| The robot plays each scene with every filling | error if one breaks | new |
| A phrase of a spot is not asked elsewhere in the same scene | error | new |
| 5 made-up learners get 10 good questions: new, 1 lesson, halfway, one who makes many mistakes, all mastered | error | new |
| No file except `ll-know.js` keeps a score | error | new |
| The same word with another English in two courses | error, unless marked as two meanings | 3 to look at: *macchina, strada, bambino* |
| A shared line with a number, a price or a time | error | new |
| Photos of one course at most 10 MB | note | 10 to 31 MB |
| Text that points to an order: "in the last course", "as you learned before" | error | partly tested |

For the old courses these are notes until piece 7 is done. Then they become errors for all.

**Repairing the 8 courses.** In order of how much is missing (words that never return): Pasta 11 of 12, Marchi 20 of 28, Ice Age 8 of 12, Pompei 13 of 20, CRISPR 17 of 28, Pizza 7 of 12, CRISPR: chi decide? 6 of 16, Il libro della vita 4 of 16. First look for a story sentence where the word fits naturally or a warm-up word that can be swapped; otherwise leave it to the big scene. Nine warm-up words hardly appear in their own lesson and should be swapped or used: *il pelo, la scoperta, guarire, scomparire, il fuoco, il colore, il posto, veloce, il cavallo*.

## 11. Is it too much for one day?

A calculation, not a measurement. Somebody who does one lesson, one miniscene and one round a day:

- **meets** 4 words, about 1 phrase and a grammar step every three days. Mastering all of it, with the returns after a week and a month, takes about **33** good questions a day;
- **gets** about 5 in the lesson, 7 in the scene and 13 in the round: about **25** a day. (Now only the 10 of the round would count.)

So with one round a day you master about three quarters, and with two rounds everything. That is why the order of part 4 matters: common words and mistakes first, rare story words last. *La zanna* may stay at "Learning". That is no failure, and the app never says it is.

## 12. What I checked critically

| Risk | Answer |
|---|---|
| The same words (*pizza, pasta, DNA*) turn up all the time | A mastered word is not due, so the spot takes another one |
| Spots make lessons feel like tests | At most 2 of the 4 questions, and never longer than now |
| Writers squeeze words into a story | Rules 2 and 8. A test with stories written around review words points the same way: people found those stories slightly less interesting (see sources) |
| A line fits the place but not the moment | Moments (start, middle, end), and reading every filling |
| "At least 2 of 4 return" is too strict for a course with 8 subjects (Marchi) | The test accepts fewer when the subject really changes, with a reason in the course file. Then a miniscene or the big scene does it |
| Scenes are optional, so somebody who skips them misses those returns | Nothing depends on a scene. Practise brings back everything that is due; a scene only counts as extra |
| Too much work per scene | 6 phrase lines per place; the situation already has the phrase, the English and often the question |
| The two chats overwrite each other's work | Piece 1 first, and one chat at a time in the shared files |
| New Italian sentences contain mistakes | Listed for a native speaker, as now. **This is the biggest open point** |
| The forms of a word are not recognised (*tagliare, taglia*) | The verb tables and meanings we have; when in doubt the app does not use the word |

## 13. Dozens of courses, in any order

The plan above was counted with 8 courses. This is what happens with 40 (about 5 or 6 lessons each).

| What | 8 courses | 40 courses | Problem? |
|---|---|---|---|
| Work per learner per day | about 33 questions | the same | No. It depends on how much you do in a day, not on how many courses there are |
| Filling a word spot | good | better | No, see the test below |
| Scene lines written by hand | about 30 for pizza alone | about 2,200 | **Yes** → collection of places |
| Lesson words of one learner | 176 | 880 | **Yes** → rare words rest |
| Common words that no lesson has | 73 | 0 after about 9 new courses | No. Then the list grows from our own stories |
| Everyday phrases | 48, enough for about 7 weeks | too few | **Yes** → a new situation with each new topic, up to 144 |
| Grammar steps | 22, enough for about 60 lessons (11 or 12 courses) | too few | Later → next level (part 14) |
| Photos | 108 MB | about 540 MB | **Yes** → smaller copies |
| Testing everything | 23 seconds | about 2 minutes | No. While writing we test one course, 3 seconds |
| Italian to be checked by a native speaker | a lot | the biggest job | **Yes** → a list per course |
| Animals for full scenes (one every 5) | 4, but 8 scenes give 1 | 40 scenes give 8 | Later: 4 more. Until then a streak freeze every 5 |

### Any order: tested

I put the 8 courses in 300 arbitrary orders and looked how often the story of a lesson already has a sentence with a lesson word that this learner met before, in whichever course:

| Lessons done | 1 to 10 | 11 to 20 | 21 to 30 | more than 30 |
|---|---|---|---|---|
| A word fits | 72% | 94% | 99% | 100% |

So more courses make this better, in every order. For somebody's very first lesson nothing can return, and the written question stands there. (Not every word that fits is due that day, so in practice it is a bit lower. Then a common word comes.)

What "any order" means for writing:

- No course is easier or harder than another. No "beginner" course.
- Two courses may have the same lesson word. That is good: for a learner who knows it, the card says "Ricordi?" and the word counts as a return.
- A course never needs words from another course. Its own words get their meaning on the page.
- "Later" and "earlier" in this plan always mean: within one course.

### What we do so that it stays little work

1. **A collection of places** (`scenes/places.js`). About 20 kinds: street, market, shop, restaurant, bar, station, train, hotel, museum, doctor, pharmacy, somebody's home, phone … Each has its neutral lines for grammar and phrases once, in 2 versions, so about 560 lines in total and not 2,200. A new scene in a known kind of place needs no new lines. The app takes the version you saw longest ago.
2. **Rare words rest.** If more than 40 things are waiting, rare story words go to sleep. They wake up when a story uses them. Common words, phrases and grammar never sleep. After the return of one month, a word only comes back through stories.
3. **An empty form for a new course** (`python3 tools/new.py`). It makes the folder with every blank already in place: 4 words, the questions, the two spots, the sentences, the scenes. `check.py` lists which blanks are still open. So a course cannot miss a part.
4. **One course is one folder.** In the shared files a new course adds only its own line. Meanings of its words stay in its own folder, not in `ll-words.js`, which every lesson loads.
5. **One chat per course, each in its own copy of the project.** On 29 December two chats made test pages with the same name in the same folder and I looked at the wrong one. `preview.py` gets the name of the branch in the file name.
6. **Smaller photos.** GitHub Pages allows a site of at most 1 GB ([their limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), page read). At 13.5 MB per course that is about 70 courses. The old-style JPG copies take 68 of the 108 MB and are only for old browsers, so they can be much smaller.
7. **A reading list for the native speaker** (`python3 tools/italian.py <course>`): all Italian of one course with its English, on one page. A course keeps the date on which it was checked.
8. **Numbers are counted, never typed.** "300 words", "22 steps" and "48 phrases" come from the lists, so the pages stay right when the lists grow.

**The most important advice:** build pieces 1 to 6 before making many courses. A course that is made now has to be repaired later; a course that is made after that comes out right.

## 14. Next level: B1 (idea of the user, 29 Dec 2026). Not yet

**Do not build this. Remember it.** When a learner reaches the next level, the whole app goes with them from about A2 to B1: the grammar, the courses, the scenes and Practise.

- New grammar steps belong here, the past tense too. No new steps before that. Until then the 22 steps keep returning, each time with sentences from another story.
- What we already do so that it stays possible: grammar follows the learner, one shared memory, counted numbers, and no level in the text of the app.
- To decide when we get there: when somebody is ready for it; whether each story gets a second, B1 text with the same facts and photos, or B1 only comes in new courses; and what happens with somebody who wants to go back.

## 15. Research

What the plan rests on. "Summary" means that I saw a search summary or the abstract, not the whole paper.

- **Returning over days works better than once, much.** Learners recalled 68% against 26% after returning on several days ([successive relearning](http://www.retrievalpractice.org/strategies/2018/successive-relearning), page read; [review of the research](https://link.springer.com/article/10.1007/s10648-023-09809-2), summary).
- **Longer gaps are better for later.** 48 experiments with 3,411 learners: on later tests longer gaps won; growing or equal gaps made no difference ([Kim and Webb](https://eld.bl.uk/catalog/100152978253_0x000001), summary). One study with 128 learners found a small advantage for growing gaps ([Nakata](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9), abstract read). So the exact days matter less than coming back at all.
- **Reading alone is not enough.** Learners pick up about 17% of the new words from reading ([overview of studies, 2023](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0261444822000507), summary). Meeting a word more often helps, with a medium effect (Uchihara, Webb and Yanagisawa, 2019, in *Language Learning*, summary). I found no fixed number of times that is enough.
- **Textbooks have the same gap as we do.** Many words appear only once or twice ([study 1](https://benjamins.com/catalog/itl.166.2.01nor), [study 2](https://publicera.kb.se/educare/article/download/53855/42507), summaries; I could not open the papers).
- **One topic over several texts brings words back naturally** ([Gardner](https://scholarspace.manoa.hawaii.edu/bitstream/10125/66625/1/20_1_10125_66625_gardner.pdf), summary). This is why the writer plans returns within a course.
- **Other texts and sentences for the same word** help. Words read in more different texts were learned better, also in a foreign language ([Frances and others, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7435265), abstract read). A small study with 34 learners saw the gain for verbs, but hardly for nouns ([Mizugaki, 2024](https://www.jstage.jst.go.jp/article/arele/35/0/35_145/_article/-char/en), abstract read).
- **Grammar: first one step at a time, then mixed.** With 129 learners that worked better than only one of the two ([Suzuki and Sunada, 2020](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/dynamic-interplay-between-practice-type-and-practice-schedule-in-a-second-language/C01D682D82EDBD00AF29965FCA57BAF3), abstract read). Our order is the same: first the lesson, then mixed in scenes and Practise.
- **Writing a word** taught more than reading it when learners got the time that writing takes. With equal time, reading won ([Webb, 2005](https://www.cambridge.org/core/product/DDF362AE7B13D1949B1CD591DA2F3414), abstract read). So writing comes on day 3 and not all the time.
- **Duolingo** builds a lesson from a pool of possible questions and picks what fits the learner ([their blog](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain), page read) and uses spacing to choose what you review ([their blog](https://blog.duolingo.com/spaced-repetition-for-learning/), page read). Our spots do the same, but inside a story.
- **Stories written around review words** ([SRS-Stories, 2025](https://arxiv.org/html/2512.18362v1), partly read): the words were used much better, but people rated the stories a little less interesting (2.94 against 3.23). It did not test whether people learned more.

**What research does not tell us:** nobody tested open spots inside fixed stories. "Three days", "20 waiting" and "at most 2 new" are sensible choices, not proven numbers. Once there are learners, we can see where they get stuck and change them in one file.
