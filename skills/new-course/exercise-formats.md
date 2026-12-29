# Exercise formats

Open this only when you choose or write the questions of a lesson. The picture version for the user, with a phone screen per format: https://claude.ai/artifact/EXrptsmoTGMR1BY1TCENua. This file says how to build them.

## Choosing

1. Per lesson: 3 questions from this list + 1 grammar slot. Never the same format twice in a lesson, never two questions in a row.
2. The 3 questions come from at least 2 groups. At most 1 from "Listen and speak".
3. Per course: each format at most 2 times; `completa` and `abbina` at most 3.
4. Not the same format in the same place in two lessons in a row.
5. Start with the formats that the last course used least (`python3 tools/check.py <last course>` counts them).
6. Take the format that fits the content: a photo, a surprising number, a common mistake. Not the other way round.

7. The fallbacks of the grammar slot differ too: not the same format in every lesson.
8. No question that another course already asks (`check.py` tells).

`python3 tools/check.py <course>` checks rules 1 to 4 and 8.

Make a table first (lesson × place) and fill it in before writing questions. A good example, Pompei:

| Lesson | Question 1 | Question 2 | Question 3 |
|---|---|---|---|
| mattina | toccafoto | numero | abbina |
| muri | vf | tocca | ascolta |
| anfiteatro | tessere | stima | riddle |
| vesuvio | foto | confronto | scegli |
| calchi | chat | scrivi | suoni |
| scavi | ripeti | numero | abbina |

## In every format

- `ask`, `line`, `stmt` in Italian of the lesson's level; `en` / `askEn` in English.
- `fact` + `factEn`: one or two sentences that add something new. That is the reward for answering, also after a wrong answer.
- **The app mixes the answers** every time, so `ok` in the file may be in any place. Numbers are the exception: they stand from small to large. So in one course, let the right number be the smallest once, the middle once and the largest once.
- **Italian words can be tapped** after answering, also in the wrong answers. The page does it.
- `good` and `bad` are short: "Giusto!", "Quasi!", or "No: novanta secondi!". No pills or tags elsewhere.
- Everything in a question must be answerable from the story or by a good guess.
- **A guess always looks the same.** If the story has not given the answer yet, the question is in the gold card with the label "Take a guess". Only that label: no "Indovina!", no extra explanation.
  - `numero`, `stima`, `confronto` and `tessere` get the card by themselves.
  - Any other format (`vf`, `scegli`, `foto`…): add `guess:true` when the answer is not in the story before it.
  - Did the story already give the answer to a `numero`, `stima` or `confronto`? Add `guess:false`, or better: ask before you tell.

## Understand the story

### 1 · Scegli la risposta (`scegli`)

- Good for: One question about the story just read, 2–3 answers.
- Needs: Nothing special. `ok` is the number of the right answer, counted from 0.
- Avoid: A wrong answer that anyone could rule out without reading, or a right answer that is the only long one.

From `lessons/pompei/`, lesson `vesuvio`:
```js
{type:"quiz", q:"scegli", cta:"Continua", ask:"Chi racconta l'eruzione nelle sue lettere?", askEn:"Who describes the eruption in his letters?", opts:[{it:"Plinio il Giovane", en:"Pliny the Younger"}, {it:"Plinio il Vecchio", en:"Pliny the Elder"}, {it:"Un gladiatore", en:"A gladiator"}], ok:0, good:"Giusto!", bad:"Quasi!", fact:"Plinio il Giovane: le sue lettere sono il primo racconto di un'eruzione.", factEn:"Pliny the Younger: his letters are the first account of an eruption."}
```

### 2 · Vero o falso (`vf`)

- Good for: A surprising claim that corrects a common mistake.
- Needs: A fact people often get wrong. `ok` is "v" or "f".
- Avoid: Tricks with small words. Always "falso": in a course with two or more, at least one is "vero" (with a claim that sounds impossible).

From `lessons/pizza/`, lesson `pomodoro`:
```js
{type:"quiz", q:"vf", cta:"Continua", stmt:"Il pomodoro arriva in Europa dalla Cina.", en:"The tomato comes to Europe from China.", ok:"f", good:"Giusto! È falso.", bad:"No, è falso!", fact:"Arriva dall'America, sulle navi degli spagnoli, nel Cinquecento.", factEn:"It comes from America, on the Spaniards' ships, in the 1500s."}
```

## Words

### 3 · Completa la frase (`completa`)

- Good for: A key word of the lesson in its sentence.
- Needs: A sentence from the story and 3 words. `before` + word + `after`.
- Avoid: A second word that also fits. All three must be the same kind of word.

From `lessons/pizza/`, lesson `forno`:
```js
{type:"quiz", q:"completa", cta:"Continua", before:"Nel forno a legna la pizza è pronta in circa novanta", after:".", en:"In the wood-fired oven the pizza is ready in about ninety …", opts:["minuti", "secondi", "ore"], ok:1, good:"Giusto! Novanta secondi.", bad:"No: novanta secondi!", say:"Nel forno a legna la pizza è pronta in circa novanta secondi.", sayEn:"In the wood-fired oven the pizza is ready in about ninety seconds."}
```

### 4 · Abbina le coppie (`abbina`)

- Good for: Repeats 4 words at once.
- Needs: 4 pairs from this lesson; at least 2 not from the warm-up. `order` mixes the right-hand side.
- Avoid: Two words with nearly the same English.

From `lessons/pompei/`, lesson `mattina`:
```js
{type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi", pairs:[["il pane", "bread"], ["il fornaio", "baker"], ["la strada", "street"], ["la pietra", "stone"]], order:[2, 0, 3, 1], good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four."}
```

### 7 · Tocca la parola (`tocca`)

- Good for: Finding one word in a sentence.
- Needs: A sentence of 5–11 words in `toks`; `ok` counts from 0.
- Avoid: Words that look like the English word (too easy).

From `lessons/pompei/`, lesson `muri`:
```js
{type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «walls».", toks:["Sui", "muri", "ci", "sono", "tante", "scritte."], ok:1, en:"On the walls there's lots of writing.", good:"Giusto! Muri = walls.", bad:"No: muri = walls."}
```

### 9 · Scrivi la parola (`scrivi`)

- Good for: Typing a word the learner already met three times.
- Needs: A short word (4–8 letters) without a second possible answer. Accents do not count.
- Avoid: Early in the first lesson of a course.

From `lessons/pompei/`, lesson `calchi`:
```js
{type:"quiz", q:"scrivi", cta:"Continua", before:"Fiorelli trova dei buchi nella", after:".", word:"cenere", en:"Fiorelli finds holes in the ash.", say:"Fiorelli trova dei buchi nella cenere.", sayEn:"Fiorelli finds holes in the ash."}
```

## Listen and speak

### 6 · Ascolta e scegli (`ascolta`)

- Good for: Hearing one word in a sentence.
- Needs: A sentence of **at most 8 words** that has not been read on screen word for word just before.
- Avoid: Three words that sound nothing alike. The "I can't listen right now" button is automatic; `skipped` is its answer.

From `lessons/pompei/`, lesson `muri`:
```js
{type:"quiz", q:"ascolta", cta:"Continua", line:"Sui muri ci sono messaggi d'amore.", before:"Sui muri ci sono messaggi d'", after:".", en:"On the walls there are love messages.", opts:["amore", "acqua", "oro"], ok:0, good:"Giusto! Hai sentito bene.", bad:"No: messaggi d'amore.", skipped:"Nessun problema! Era: sui muri ci sono messaggi d'amore."}
```

### P · Ascolta e abbina (`suoni`)

- Good for: Hearing the small difference between words that sound alike. Four sound buttons on the left, four written Italian words on the right.
- Needs: 4 single words from the story of this lesson, before the question. Two pairs that sound alike: another last letter (filo / fila), one or two n's (nomi / nonni), one other sound (casa / cosa, nero / vero).
- The learner reads no English during the exercise. When all four are matched, each word stands next to its English and can be heard again. Write that English short (1 or 2 words).
- `order` mixes the right-hand side: no word right beside its own sound.
- At most once per lesson, instead of `ascolta` or `ripeti`; at most 2 per course, 1 is normal. Best late in the lesson, when the words are known.
- Avoid: Articles (il, la give it away), words that sound exactly the same (a / ha), four words that sound nothing alike, names and numbers. The title, the feedback and "I can't listen right now" are automatic: then the English takes the place of the sounds, and the learner matches the words. The same exercise is in the scenes (`lessons/shared/ll-parts.js`).

From `lessons/pompei/`, lesson `calchi`:
```js
{type:"quiz", q:"suoni", cta:"Continua", pairs:[["casa", "house"], ["oro", "gold"], ["cosa", "thing"], ["loro", "their"]], order:[1, 2, 3, 0]}
```

### G · Ripeti a voce (`ripeti`)

- Good for: Saying a sentence out loud.
- Needs: A sentence of 4–6 words that sums up the lesson.
- Avoid: Names and numbers: the phone hears them badly.

From `lessons/pompei/`, lesson `scavi`:
```js
{type:"quiz", q:"ripeti", cta:"Continua", line:"Pompei resta sotto la cenere.", en:"Pompeii stays under the ash."}
```

## Story games

### A · Indovina il numero (`numero`)

- Good for: A number that surprises, 3 choices.
- Needs: One checked number. Make the choices differ about ten times.
- Avoid: Years (nobody can picture them). Choices that are close together.

From `lessons/pompei/`, lesson `mattina`:
```js
{type:"quiz", q:"numero", cta:"Continua", ask:"Quante panetterie ci sono a Pompei, più o meno?", askEn:"About how many bakeries are there in Pompeii?", opts:["3", "35", "350"], unit:"panetterie", ok:1, good:"Giusto!", bad:"Quasi!", fact:"Circa trentacinque: il pane è il cibo di tutti i giorni.", factEn:"About thirty-five: bread is everyday food."}
```

### B · Chi è più grande? (`confronto`)

- Good for: Two things side by side; the answer surprises.
- Needs: Two things that can be compared, and a small drawing (`art`, viewBox 0 0 100 80) for each. `ok` is 0 (a) or 1 (b).
- Avoid: An answer everybody knows.

From `lessons/pompei/`, lesson `vesuvio`:
```js
{type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più alto: il Vesuvio o la nuvola dell'eruzione?", askEn:"Which is taller: Vesuvius or the eruption cloud?", a:{it:"il Vesuvio", en:"Vesuvius", size:"circa 1.300 metri", art:"<svg viewBox=\"0 0 100 80\">…</svg>"}, b:{it:"la nuvola", en:"the cloud", size:"più di 30 chilometri", art:"<svg viewBox=\"0 0 100 80\">…</svg>"}, ok:1, fact:"La nuvola! Sale nel cielo per più di trenta chilometri: molto più in alto degli aerei.", factEn:"The cloud! It rises more than thirty kilometres into the sky: far higher than planes fly."}
```

### C · Chi sono? (`riddle`)

- Good for: A thing from the story talks about itself.
- Needs: 3 clues from vague to clear, 3 answers. `tag` is one word without a gender: "Perfetto!".
- Avoid: Giving the word away in the clues. The fox says "Solve the riddle." by itself.

From `lessons/pizza/`, lesson `pomodoro`:
```js
{type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something from the kitchen is talking.", clues:["Anch'io vengo dall'America.", "Cresco sotto terra.", "Con me fai le patatine fritte."], cluesEn:["I come from America too.", "I grow under the ground.", "With me you make chips."], opts:["il basilico", "la patata", "l'aglio"], ok:1, tag:"Bravissimo!", solved:"Sono la patata! Anche la patata arriva dall'America, come il pomodoro.", solvedEn:"I'm the potato! The potato comes from America too, like the tomato."}
```

### D · Fai una stima (`stima`)

- Good for: Guessing a number with a slider.
- Needs: One checked number. `truth` between `min` and `max`, not in the middle; `near` = still counts as right; `unit` = what you count (gradi, chili).
- Avoid: A long question. Keep it to about 6 words. No dots or blocks with a legend («● = 50 gradi»): only the big number and the slider.

From `lessons/pizza/`, lesson `forno`:
```js
{type:"quiz", q:"stima", cta:"Continua", ask:"Quanti gradi ci sono nel forno a legna?", askEn:"How many degrees is it in the wood-fired oven?", min:0, max:600, step:10, start:200, truth:485, near:40, unit:"gradi", pre:"circa ", aria:"Quanti gradi?", fact:"Circa 485 gradi! Il forno di casa, invece, arriva a circa 250 gradi.", factEn:"About 485 degrees! A home oven, on the other hand, only gets to about 250 degrees."}
```

### E · Parla con la volpe (`chat`)

- Good for: A short talk about the story.
- Needs: 2 fox lines, each with 2–3 replies, exactly one `ok:true`, and an `end`.
- Avoid: More than 3 turns. Replies that are only yes or no.

From `lessons/pizza/`, lesson `margherita`:
```js
{type:"quiz", q:"chat", cta:"Continua", turns:[{fox:{it:"Guarda la pizza della regina! Di che colore è?", en:"Look at the queen's pizza! What colour is it?"}, opts:[{it:"Rossa, bianca e verde.", en:"Red, white and green.", ok:true}, {it:"Gialla e nera.", en:"Yellow and black."}, {it:"Tutta blu.", en:"All blue."}]}, {fox:{it:"Giusto! E dove vedi questi tre colori?", en:"Right! And where do you see these three colours?"}, opts:[{it:"Sulla bandiera italiana!", en:"On the Italian flag!", ok:true}, {it:"Nel mare.", en:"In the sea."}, {it:"Sulla luna.", en:"On the moon."}]}], end:{it:"Esatto! Una pizza con i colori dell'Italia!", en:"Exactly! A pizza in Italy's colours!"}}
```

## Photos

### H · Scopri la foto (`tessere`)

- Good for: A mystery photo under 12 tiles.
- Needs: A photo with one clear thing in it (`p` = name in `PHOTOS`).
- Avoid: A photo the learner saw earlier in the lesson.

From `lessons/pompei/`, lesson `anfiteatro`:
```js
{type:"quiz", q:"tessere", cta:"Continua", p:"helmet", title:"Che cos'è?", opts:["Un elmo da gladiatore", "Una pentola", "Una lanterna"], ok:0, fact:"È un elmo da gladiatore, trovato a Pompei. La griglia protegge il viso.", factEn:"It's a gladiator's helmet, found in Pompeii. The grille protects the face."}
```

### I · Quale foto? (`foto`)

- Good for: Choosing the right one of 3 photos.
- Needs: 3 photos in `PHOTOS`, different but believable.
- Avoid: Photos where the captions give it away.

From `lessons/pompei/`, lesson `vesuvio`:
```js
{type:"quiz", q:"foto", cta:"Continua", ask:"Quale dipinto mostra l'eruzione?", askEn:"Which painting shows the eruption?", photos:["bryullov", "riot", "breadfresco"], ok:0, fact:"Questo! «L'ultimo giorno di Pompei» di Karl Brjullov, del 1833: la gente scappa mentre le case cadono.", factEn:"This one! 'The Last Day of Pompeii' by Karl Bryullov, from 1833: people flee as the houses fall."}
```

### J · Tocca sulla foto (`toccafoto`)

- Good for: Finding something on a photo.
- Needs: A photo with the thing clearly visible. `at` = [x, y] in % from the top left; `ats` when there are several; `r` = how far off still counts.
- Avoid: Anything smaller than a finger on a phone. Look at the result in the browser.

From `lessons/pompei/`, lesson `mattina`:
```js
{type:"quiz", q:"toccafoto", cta:"Continua", p:"stones", ask:"Tocca una pietra per attraversare la strada.", en:"Tap a stone for crossing the street. Hint: they're the tall blocks in the middle.", ats:[[30, 45], [50, 44], [72, 44]], at:[50, 44], r:13, label:"Una pietra alta", fact:"Le pietre alte sono tre, in fila: si cammina sopra senza toccare l'acqua.", factEn:"There are three tall stones in a row: you walk on them without touching the water."}
```

## Course specials

### Scegli gli ingredienti (`pick`)

- Good for: Choosing several right things from a tray (recipe lessons).
- Needs: 8–9 items with a drawing each: `k` is the name in `ING`; wrong ones have a `why`. Max once per course.
- Avoid: Outside recipes: use another format.

From `lessons/pizza/`, lesson `forno`:
```js
{type:"quiz", q:"pick", cta:"Continua", ask:"Quali sono i quattro ingredienti dell'impasto?", askEn:"Which are the four ingredients of the dough? Tap them.", items:[{k:"farina", it:"la farina", en:"flour", ok:1}, {k:"uova", it:"le uova", en:"eggs", why:"Niente uova! Nell'impasto della pizza non ci sono.", whyEn:"No eggs! There are none in pizza dough."}, {k:"acqua", it:"l'acqua", en:"water", ok:1}, {k:"burro", it:"il burro", en:"butter", why:"Niente burro: la pizza napoletana non lo usa.", whyEn:"No butter: Neapolitan pizza doesn't use it."}, {k:"sale", it:"il sale", en:"salt", ok:1}, {k:"latte", it:"il latte", en:"milk", why:"Niente latte: solo acqua.", whyEn:"No milk: just water."}, {k:"lievito", it:"il lievito", en:"yeast", ok:1}, {k:"zucchero", it:"lo zucchero", en:"sugar", why:"Niente zucchero! A Napoli qualcuno si arrabbia.", whyEn:"No sugar! Someone in Naples would get angry."}], fact:"Ecco i quattro ingredienti: la farina, l'acqua, il sale e il lievito. Niente di più!", factEn:"Here are the four ingredients: flour, water, salt and yeast. Nothing more!"}
```

## The grammar slot (`slot`)

Every lesson has exactly one, after the story card that shows the pattern best. **Grammar follows the learner, not the course.** When a lesson opens, the app looks up which step this learner is at and fills the slot. You never choose the grammar for a lesson, and a course is never chosen for its grammar.

The rhythm, for every learner:

| Turn | What | Looks like |
|---|---|---|
| 1 | a new step: the next one in `PATH` | Grammar Spotlight + "Quale va bene?", with sentences from this story if they contain the step's words |
| 2 | the same step again | fox "Ricordi?" + "Grammar Spotlight: Refresher" + Metti in ordine |
| 3 | an older step: the one with the lowest score | the Refresher card + La volpe chiede |

Then turn 1 again, with the next new step.

- About 7 in 10 lessons get grammar (65 to 75%). The others show the `fallback`.
- A step counts only when all its questions are answered. If not, it comes back in the next lesson.
- Practice in the app also changes the score, so weak steps come back sooner.

The path (22 steps, `PATH` in `lessons/shared/ll-grammar.js`): one/many · il, la · i, le · è, ha · c'è, ci sono · sono, hanno · non · describing words -o/-a · -are verbs · describing words -i/-e · numbers 1–10 · -ere/-ire verbs · I and you -o/-i · in, a · chi, dove · numbers 11–20 · days · tens · months · big numbers · dates and years · telling the time.

You do write:

- `fallback`: a normal question for learners who get no grammar this time. A format that this lesson does not use yet; best `completa`, `scegli`, `vf` or `tocca`.
- `own`: the examples of the grammar steps in words of this course. Written once per course (`PG` in `lessons/pizza/course.js`) and passed to every slot. Copy that block and replace every sentence. Needed for g01.1, g41.1, g41.2, g02.2, g42.1, g03.1, g42.4 and g42.7: without `own` the learner gets mammoth sentences there. The other steps have everyday sentences that fit every course.

```js
{ type:"quiz", q:"slot", cta:"Continua", own:PG, fallback:{ type:"quiz", q:"completa", cta:"Continua", … } }
```

Rules in Spotlights are in English with the Italian forms highlighted.

### A new grammar step

In `lessons/shared/ll-grammar.js`, for all courses at once:

1. Everyday basics come before special topics. Put the id in `PATH` at the right place: a step uses only grammar from earlier steps where possible.
2. One step is one choice between two forms (`è` / `ha`), never a whole table.
3. Write in `STEPS`: `name`, `title`, `rule`, `ruleEn`, `hl`, 2 `pairs`, 2 `choices`, 2 `rows`, `order` with a wrong tile, and `chat` with 2 questions of 3 replies. Each wrong reply says in English why it is wrong.
4. Everyday sentences (home, food, travel, animals), so they fit every course. The wrong form must really be wrong in the sentence.
5. `groups`: the forms the app may blank out in story sentences. Leave it empty when the sentence alone does not show which form is right.
6. Write its `MORE` text: a lead, 5 points, a table, 6 examples and a tip.

`check.py` tests all of this and the rhythm. Next to write: common irregular verbs, then `era` / `aveva`.

## Only for practice, not in lessons

"Al bar con la volpe" (V), "Trova l'errore" (8), "Era o aveva" (F), "Il, la o le?" (K), "Uno o tanti?" (L), "Cosa senti alla fine?" (M).

**"Trova l'errore" never has the same wrong word twice in a row.** The sentences are in `ll-grammar.js` (`WRONG`). A new one: another wrong word than the ones that are there, in another place in the sentence, and only one word that can be repaired.

## A new format

Only if the user asks for one, or agrees to one. Show it as a picture first. Then `XQ.name = { done(st, a), html(st, i) }` in the course's `course.js`; if a second course uses it, move it to `lessons/shared/ll-lesson.js`. Add it here with a real example, and to the board.
