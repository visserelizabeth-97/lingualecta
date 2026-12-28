# The 19 formats

All approved by the user. They were made with the pizza course: for every new course or kind of topic, first check which ones fit and suggest changed or new ones ("Do the formats fit this topic?" in SKILL.md). There are 19, one set for both kinds of scenes: 17 can be in a miniscene (M), 17 in a big scene (B). **T = the learner types: only in the second half of a scene.** All 19 have the look of a lesson by themselves: do not style an exercise in a course file. `who` is a key of `P` in `scenes/play.js`: cameriere, venditore, nonna, giulia, anna, luca, signora, volpe. A new person is one line there.

| Nr | Format | What you do | In | How to write it |
|---|---|---|---|---|
| 1 | Match by ear | hear a word, tap what it means | M B | `F.match([["la strada", "the street"], …])`, always 4 words, in 2 columns: loudspeakers and meanings. The Italian word is never next to the loudspeaker: after a right answer it takes its place. When all are found, each meaning slides next to its word with a small line between them, as in the lessons. A word that was hard before takes the place of the last one |
| 2 | Put in order | build the sentence | M B | `F.order(it, en, [3 wrong words], "From lesson 1", [who, answer, English])` |
| 3 | Write the missing word | type the word, no choices | M B T | `F.gap(before, word, after, en, { who, alts })` |
| 4 | Listen and choose | whole sentences that sound alike | M | `F.choose(it, en, [3 sentences], who)` |
| 5 | Find the mistake | tap the wrong word: only that word turns into a box, where you write the right one | M T | `F.fix(sentence with the mistake, number of the word from 0, right word, en)` |
| 6 | Answer somebody | say or tap an answer, they react | M B | `F.reply(who, question, en, [{ it, en, re, reEn, no:1 }], title)`; as first exercise of a big scene with two answers and a last `1` (only to tap) |
| 7 | Answer a few people | 2 to 4 people, one after the other, 3 answers each. No hurry: never "quickly" | M B | `F.people([[who, it, en, [[answer, English, 1 = right], …]], …])` |
| 8 | They get it wrong | hear the mistake, tap it, say it right | M B | `F.slip(who, it, en, { title, lines, bad, it, en, test, help, re })` |
| 9 | Read the menu | find the right line and ask for it | B | `F.menu(who, it, en, question, { title, lines, ok, then, it, en, test, help, re })` |
| 10 | The next table | listen to two people: whose is it? | M B | `F.whose([[who, it, en], …], title, [2 names], [{ pic, label, who:0 or 1 }])` |
| 11 | The shopping list | listen and take the right things | M B | `F.list(who, it, en, title, [[drawing, "il sale", 1 = take it], …], [answer, English])`. Drawings: `ING` |
| 12 | Tap the pictures | the general brother of the shopping list, for every topic: somebody tells something, you tap the right pictures (one or more). No words below the pictures; the Italian words appear when the answer is right | M B | `F.pics(who, it, en, title, [[drawing, "il cappello", 1 = right], …], [answer, English])`. 6 pictures; a drawing is a name from `ING` or an `<svg viewBox="0 0 80 60">`. The title is one short question about this scene ("What is Luca packing?"). Let one wrong picture be named too, with "niente" or "non" |
| 13 | Send a message | type a message, ticks show what to say | M B T | `F.msg(who, it, en, [[what to say, /pattern/], …], example, en, [answer, English])` |
| 14 | What do you think? | the sentence has 2 blanks and one list of 5 words. Every word fits in both places, so every pair in both orders has to be a good sentence | B | `F.opinion(who, it, en, list, sentence, English, reaction)` |
| 15 | Write what you hear | type the whole sentence | M B T | `F.dict(it, en, who)` |
| 16 | Say it in Italian | see English, say it in Italian | M B | `F.say(en, it, { alts, who, re })` |
| 17 | Answer in your own words | no answers to choose from | M B | `F.answer(who, question, en, { cue, it, en, has:[/pattern/], help, re })` |
| 18 | How much is it? | write the price you hear | M B T | `F.price(it, en, number, who)`; harder: three prices and as last thing the title "How much is it all together?" |
| 19 | Somebody needs something | the grammar step of this learner. A small conversation: the fox (miniscene) or the waiter (big scene) speaks, you answer in your own bubble with one word missing (white, green when right), they react | M B T | `F.gram("g41.1")`, see "Grammar in a scene" in SKILL.md |

Patterns are tested on small letters without accents and without commas and points: `/perche non vien/`.

A big scene has `cover` (the opening photo and one English sentence), `story` (before which exercise comes a photo with a label and one Italian line) and `steps`:

```js
SCENES["pizza/big"] = { at: "dinner", cover: { ph: […], line: "It's evening in Naples. You're hungry." },
  story: { 0: { ph: […], label: "Napoli, la sera", it: "Arrivi in una piccola pizzeria a Napoli.", en: "You arrive at a small pizzeria in Naples." }, 2: { … }, 4: { … } },
  steps: [ F.reply(…), LINE("Il cameriere ripete l'ordine.", "The waiter repeats the order.", F.slip(…)), … ] }
```

One part of `story`, not 0, also has `fact: [it, en]`: the surprising fact from the course. `ph` = [address, what you see, [name + licence, address], which part of the photo]. `LINE(it, en, exercise)` puts one story line above an exercise, without a photo. After `last` (the drawing and the line of the last page) comes `end: { p: [phrases], back: [title, words] }`. A miniscene has `end: { t: "one funny sentence", p: [phrases] }`.
