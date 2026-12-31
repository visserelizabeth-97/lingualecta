# The exercises: all of them, and how to choose

**The page with a phone screen of every exercise, approved by the user on 30 December 2026: https://claude.ai/artifact/21L87snhyhZFh8jRvb7kVH** (it stays there as the reference). New rule or new exercise: first on that page, then in the code and here.

This file is for whoever writes a course, a scene or a change in Practise. **The user gives only a topic.** You choose and mix the exercises yourself, with the steps below, and `python3 tools/check.py <course>` says what is off.

| In code | |
|---|---|
| `lessons/shared/ll-ex.js` | every exercise, for all places. The top of the file lists the fields of each one |
| `lessons/shared/ll-lesson.js` | the questions about the story, only in lessons (`XQ`) |
| `ll-make.js`, `ll-mix.js`, `ll-fun.js`, `ll-again.js` | make questions by themselves: one thing, several things in one, playful ones, the mistakes that come back |
| `ll-sentences.js` | the neutral sentences for Practise |
| `ll-answers.js` | the only place that says if something typed or said is right |
| `ll-pics.js` | all drawings, people, and which drawing belongs to which word |

## How to choose (a topic is enough)

1. **List what has to be learned:** per lesson the 4 words, the useful phrases, the grammar in the story. Then where a learner meets each one again: later lesson, miniscene, big scene.
2. **Ask what people really do with this topic.** Point to where it hurts, listen for a platform, pack a suitcase, recognise somebody, ask for another size. That gives the playful exercises. Look in the table "Ideas per topic".
3. **Choose for the learning first, then make it fun.** For each word: first recognise it (★), then build with it (★★), later make it yourself (★★★). For each lesson and scene: something to listen to or say, something to recall without help, and something playful.
4. **Go through the whole list below, not only the ones you know.** `python3 tools/needs.py` shows what was used least. Many exercises were built for topics that did not exist yet: use one when the topic asks for it, never force it in.
5. **Be creative: an exercise is a form, not a topic.** "Make it yourself" was a pizza; it can be a person, a room, a suitcase, a skeleton. "What did they get wrong?" can be an order, a guest list or a suitcase. Every new lesson and scene uses at least one form in a way no other one did.
6. **Try to answer without knowing Italian or the story.** Can you? Then the wrong answers are too easy: see "Never obvious".
7. Run the check, and look at it on a phone.

### Ideas per topic

| Topic | Exercises that feel real there |
|---|---|
| Eating and drinking | lista (shopping), crea (make the dish), dichi (whose plate), libero (order what you like), sbaglia (wrong order), prezzo |
| Shops | prezzo, lista, situa (which bag), sbaglia (wrong size or colour), libero, bene (questo, questa) |
| Travel | lista (what goes in the suitcase), prezzo (platform, room number, time), situa (which way), quale |
| Museums, history | storia (what happened first), situa (which painting), toccafoto, tessere, confronto, stima |
| Friends, family | chi (who is it), crea (a person), dichi (whose is it), chat, libero, traduci as a message |
| Health | lista or toccafoto (where does it hurt), detta (the appointment), sbaglia (wrong day) |
| Phone, messages | a message (traduci with `who` and `line`), detta (a number or name), quale, componi |
| Weather, nature, animals | situa (which weather), lista (what somebody saw), figure, confronto, riddle, storia |
| Work, news, science | storia (the steps of a discovery), sbaglia (wrong time), pick (all that fit), vf |

## No patterns

(User, 30 Dec 2026, after the first big scenes all opened and closed like the pizza one.) For lessons, miniscenes, big scenes and Practise:

- **An example shows how something is written, never which exercises to take or in what order.** `scenes/pizza.js` and every other finished scene or lesson is only that.
- Start from what happens in the story, not from the last thing you made. Then put its line of exercises next to the others (all scenes, all lessons of the course). Does it look like one of them? Change it.
- Vary all of it: how it opens, what comes second, where the learner speaks, where `PRACTISE` stands, how it ends. A fix that is the same everywhere is a new pattern.
- No exercise is forbidden in a place. The rules below stay: easy first, typing later, never two ★★★ in a row.
- **Checked:** no two big scenes with the same first two or the same last two exercises, no two miniscenes with the same line, at most 2 miniscenes of a course with the same opening.
- Lessons: the kinds of question and their places change from lesson to lesson, and so do the visuals. Two lessons of a course never have the same line of questions.
- Practise: every round is made anew. Never a fixed list or a fixed place for an exercise; the playful and special ones get a random place. Keep that when you change `app/round.js`.

## The mix, per place

Looser than it looks: when a story really needs something else, the story wins. The numbers in bold are checked.

**Lessons** (about the story)
- **2 questions about the story, 1 grammar spot, 1 word spot. Never two in a row, never the same exercise twice in a lesson, each at most 2 times in a course (Completa and Abbina 3).**
- **At most 1 where you write or say it all yourself** (scrivi, traduci, dillo, cosa, detta), **in the second half**, with a word or sentence that was just read. **At most 1 to listen and speak.**
- **At least half of the lessons have something playful, a third something to hear or say.**
- Ripeti: always **a phrase from `ll-core.js`** that you can use yourself. It goes to the learner's phrases (all rules for phrases: `docs/phrases.md`).
- Mistakes do not come back at the end of a lesson. A wrong word or grammar step comes back in the miniscene and in Practise. A wrong answer about the story shows the sentence from the story.

**Miniscenes**
- **6 steps: 4 of the story and 2 times `PRACTISE`** (a word, a phrase or grammar this learner needs, mistakes of the lesson first). **Not next to each other, not first.**
- **Starts with ★ or ★★, at least one ★★★ in the last two, typing only in the second half, never two ★★★ in a row, no exercise twice.**

**Big scenes**
- One real story with a small surprise. **9 to 11 steps, of which 1 `GRAMMAR` and 1 `PHRASE`; at most 2 loose exercises** (Abbina, Ascolta e abbina, Tocca, Quale va bene).
- **The first is ★. No typing in the first three. At most 5 where you say or write. One ★ in the second half. ★★★ at most 5, never two in a row, one in the last two. At least 6 different exercises, 2 to listen to.**
- A sentence from a miniscene comes back one step harder: chosen → built → said or written.

**Practise** makes its own rounds (`app/round.js`): 12 questions, one grammar step per round, few different things that come back both ways (Italian → English and English → Italian), at most two ★★★ in a row, one or two playful ones, Veloce! about once in three rounds. **Only neutral sentences**: everybody understands them, also without the lesson.

**In all scenes and rounds** the mistakes come back at the end, by themselves. First there is always a Continue; only after that tap a small fox comes in below what is on the screen (never on an empty screen of its own). It always asks the same, "Repeat your mistakes?", with two buttons: Practise and Skip (user, 31 Dec 2026). In a big scene the questions go on below, on the same long page that scrolls down; in a miniscene and in Practise they take turns on the screen, like the exercises there. The progress bar stays full and gets a yellow piece, one part per question; it never starts again. Each one comes back in a new question with a new sentence and never fewer stars; after that one more round, with the same two buttons.

## Every Italian word can be tapped

(User, 31 Dec 2026.) In every exercise a tap on an Italian word shows its meaning, also on the words that are part of the question: "le regole", "i soldi", "i lupi bianchi" in "Who talks about what?". Only where the meaning gives the answer away, as on an answer you still have to choose, the words open right after answering (`words()` in `ll-ex.js` does that by itself). A new exercise shows its Italian with `tap()`, never with `esc()`.

## Where the instruction stands

**"Say it in Italian." stands right above the sentence you have to say**, under the speech bubble of the other person, never above that bubble (user, 31 Dec 2026). The same for "Write it in Italian" and "Put the words in order": first what somebody says to you, then what to do, then your sentence. `near()` in `ll-ex.js` does this in lessons, scenes and Practise; a new exercise with `ask` uses it too.

## Never obvious

- **At least 3 answers** (forms of a word, true or false and Veloce! may have 2).
- The wrong answers are close: the same kind of word, the same length, and possible in that sentence. In a story question they come from the same story.
- **The right one is not longer than the others** and not always in the same place (the app mixes).
- Never a phrase of the day as a wrong answer: no insults. Never two phrases that mean almost the same (`CLASH` in `ll-core.js`).
- No joke answers that nobody would choose. In a scene a wrong answer may be funny, as long as somebody could really say it.
- No word that looks like its English when that is the question. No capital or full stop that gives the first or last word away (the app removes them).
- In what you listen to, the sentences differ in one thing, and that thing is what you hear.
- Only one answer is right. Say every answer aloud in the sentence to be sure.
- Easy means little to do, not easy to guess. ★ must still make you think.

## English never appears by itself

- Never write English under or next to Italian, also not after an answer or in a reaction. The learner taps the sentence (in a lesson: EN).
- English is there only when you translate from it, or when the answers are English.
- So every Italian line has its English in the file (`en`, `lineEn`, the second part of `re`): it is what the tap shows.
- `head` and `ask` never give the answer away.

## A good answer is never wrong, a typo is not a mistake

- For every sentence the learner makes, write down **all** good ways: other verbs (vorrei, prendo, posso avere, per me), un or una dropped, another order, please in front or at the end, Lei and tu. `SAID(LLAnswer.all("the best one", "(una|la) margherita" + PF, …))` in a scene, `alt:[…]` in a lesson. Take five minutes per sentence; think of what a learner and an Italian would say.
- Good for the whole app, not only this scene? Then in `MORE` in `ll-answers.js`. Words that mean the same: `SAME_IT` and `SAME_EN` there.
- `ll-answers.js` already forgives capitals, accents, punctuation, a typo, io and tu in front, please. It never forgives another word (caro, carro) or ending (borsa, borse). `python3 tools/answers.py` tests it.
- A picture to name: every normal word counts (`alt`). "Say what you like": everything normal stands in `good`; what is not known is never called wrong.
- Wrong: when you choose, the right answer comes at once with one short reason (`why`). When you write, build or speak: a hint and one more try.

## Fun

- Every scene and round has something playful, and one or two funny sentences. The joke is never the clue.
- Somebody reacts to what you really said (`re`), and then you try again.
- "Say what you like" about once per big scene.
- Something comes of it: the pizza is made, the person is drawn (`made`).

## Several things in one question

Word + form ("la borsa" → two → "le borse"), phrase + own words ("Quanto costano le scarpe?"). First each thing alone, then together. One hard thing at a time. Every part counts by itself. Good as the last question. Practise and the open steps do this by themselves (`ll-mix.js`); in a scene you write such a sentence yourself.

## All exercises

★ choose · ★★ build or work out by ear · ★★★ do it yourself. Places: L lesson, M miniscene, B big scene, P Practise. The right answer always stands **first**; the app mixes. Every item may also have `head`, `who` + `line` + `lineEn` (somebody speaks first), `en`, `why`, `re` (what they say back), `word: ["il portafoglio", "the wallet"]` (the word it is about; it comes back when it goes wrong).

| `fmt` | Name | ★ | Where | What goes in, and what to watch |
|---|---|---|---|---|
| `rispondi` | Answer somebody / Cosa dici? | ★ | M B P | `who, line, lineEn, options:[{ t, en, re:[it, en] }]`, `speak:1` = say it or tap it. Each wrong answer its own `re` |
| `completa` | Completa la frase | ★ | L M B P | `before, after, en, options:[…]`. All fit the sentence |
| `bene` | Quale va bene? | ★ | L M B P | the same, with forms of one word |
| `tocca` | Tocca la parola | ★ | L M B P | `text, ok` (from 0) and `ask` (English) or `pic` (a drawing). Another word of the same kind in the sentence |
| `abbina` | Abbina le coppie | ★ | L M B P | `pairs:[[it, en], …]`, 4 of the same kind |
| `suoni` | Ascolta e abbina | ★ | L M B P | the same, by ear. Two that sound alike. `lang:"it"` = to the Italian word |
| `figure` | Ascolta e abbina: pictures | ★ | L M B P | `pairs:[["il sale", "sale"], …]`: word and drawing. 4 of one group |
| `ascolta` | Ascolta e scegli: a word | ★ | L M B P | `line, before, after, options`. All fit, and sound alike. At most 8 words |
| `quale` | Listen and choose | ★ | L M B P | `line, options:[whole sentences]`: one word is different |
| `significa` `italiano` `quando` | What does it mean? / Come si dice? / Quando lo dici? | ★ | M P | `term, options` |
| `chat` | Parla con la volpe | ★ | L P | `turns:[{ fox:{ it, en }, opts:[{ it, en, ok:true }, …] }], end` |
| `veloce` | Veloce! | ★ | P | made by itself, only with well-known words |
| `ordina` | Metti in ordine | ★★ | L M B P | `ask` (the English), `target, extra:[2 or 3 words that almost fit]`, `alt` when another order is good too |
| `componi` | Listen and build | ★★ | M B P | `line, target, extra` |
| `errore` | Trova l'errore | ★★ | M B P | `text, ok, fix`, and `write` = write it right too (second half). The wrong word exists in Italian |
| `senti` | Ascolta: what does it mean? | ★★ | L M B P | `line, options` (English), one detail different. Sometimes all funny |
| `prezzo` | How much is it? | ★★ | M B P | `line, en, num`. Numbers that sound alike |
| `situa` | Quale immagine? | ★★ | L M B P | `line, en` or `talk:[[who, it, en]]`; `cards:[{ who:"nonna", pics:["tazza"] }, …]` or photos. Each wrong one differs in one thing |
| `chi` | Chi è? | ★★ | M B P | `clues:[…], en, people:[{ hair, long, specs, hat, beard }, …]`. Every clue leaves two people, until the last |
| `storia` | Racconta la storia | ★★ | M B P | `parts:[["Prima …", card], …]`, 3. Every order must look possible |
| `lista` | Tap what you hear | ★★ | L M B | `line, en, things:[[it, 1 or 0, drawing], …]`. Say one thing that should not be tapped |
| `crea` | Make it yourself: a person | ★★ | L M B P | `line, en, parts:[[it, { hair:"neri" }], …], want:[numbers]`. Anything else: `lista` with `kind:"crea"` and `made` (see the pizza in `scenes/pizza.js`) |
| `sbaglia` | They get it wrong | ★★ | L M B P | `mine, mineEn, who, line, lineEn, title, things:[…], ok`. After it: put it right (`dillo`) |
| `dichi` | The next table | ★★ | M B | `talk, names, things:[{ it, pic, who:0 or 1 }]` |
| `inglese` | Scrivi in inglese | ★★ | M P | `term, answer` ("car; machine") |
| `detta` | Ascolta e scrivi | ★★ | L M B P | `line, en`. Use it often |
| `scrivi` | Scrivi la parola | ★★★ | L M B P | `before, answer, after, cue, en`. The word was heard or read before |
| `cambia` | One → more | ★★★ | M B P | `from, many:1, answer, alt` |
| `cosa` | Che cos'è? | ★★★ | L M B P | `pic, answer, alt`. Say in the head that the article belongs to it |
| `traduci` | Scrivi in italiano, Send a message | ★★★ | L M B P | `ask, answer, alt`; as a message: with `who, line, lineEn` |
| `dillo` | Dillo in italiano, Answer in Italian | ★★★ | L M B P | `ask, …SAID(all good answers)`. Can't speak now? They type it |
| `libero` | Say what you like | ★★★ | M B P | `before, after` or `who, line`; `example, good:[every normal word], re` (may be a function). `speak:1`. When the choices are said in the line: `star:2` |

A drawing is a name in `LLPics.ING`; a person a name in `LLPics.PEOPLE`. Missing? Draw it there (one line), so every place can use it. How good it has to be: "Drawings" in `docs/visuals.md`.

**Only in lessons**, how to write them is in `skills/new-course/exercise-formats.md`: Scegli la risposta, Vero o falso, Indovina il numero, Chi è più grande?, Chi sono?, Fai una stima, Scopri la foto, Quale foto?, Tocca sulla foto, Choose all that fit, Ripeti a voce.

**Every exercise from the table with an L can stand in a lesson**, also when the lesson has no question of that name: `{ type:"quiz", q:"ex", cta:"Continua", ex:{ fmt:"situa", … } }`.

## The same look everywhere

× and a progress bar, one bold short English instruction, the sentence below it (not bold, no label), what it is about big and without a box, the missing word in English between brackets, one kind of blue sound button, green right, red wrong, a yellow box with why, a terracotta Continue. `ll-ex.js` and `ll-ex.css` do this. Never give an exercise its own style in a course or scene.

## A new exercise

When a topic asks for something that no exercise can do: tell the user in one or two sentences what it is and why, show it on the page above, and build it after a yes. One function in `FORM` in `ll-ex.js`, its line in `HEAD`, `STAR` (and `TYPES`, `EARS`), a row here, and what the robots answer in `tools/lib/scenes.js` and `tools/lib/round.js`.
