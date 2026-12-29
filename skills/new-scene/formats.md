# The 22 formats

Nr. 20 is new (29 December 2026, the user asked for harder word exercises that fit the story). The other 19 were approved one by one. They were made with the pizza course: for every new course or kind of topic, first check which ones fit and suggest changed or new ones ("Do the formats fit this topic?" in SKILL.md). Nr. 21 and 22 are the playful moments of a big scene (29 December 2026). There are 22, one set for both kinds of scenes: 18 can be in a miniscene (M), 18 in a big scene (B). **T = the learner types: only in the second half of a scene.** All 20 have the look of a lesson by themselves: do not style an exercise in a course file. `who` is a key of `P` in `scenes/play.js`: cameriere, venditore, nonna, giulia, anna, luca, signora, volpe. A new person is one line there.

| Nr | Format | What you do | In | How to write it |
|---|---|---|---|---|
| 1 | Ascolta e abbina | hear a word, tap what it means | M B | `F.match([["la strada", "the street"], …])`, always 4 words. The same exercise as in a lesson (`matchHTML` in `ll-parts.js`): sounds on the left, words on the right. "I can't listen right now": the Italian words take the place of the sounds. At most one in a big scene, after two other exercises; never first in a miniscene. A word that was hard before takes the place of the last one |
| 2 | Put in order | build the sentence | M B | `F.order(it, en, [2 or 3 wrong words], "From lesson 1" or "", [who, answer, English], title)` |
| 3 | Write the missing word | type the word, no choices | M B T | `F.gap(before, word, after, en, { who, alts })` |
| 4 | Listen and choose | whole sentences that sound alike | M | `F.choose(it, en, [3 sentences], who)` |
| 5 | Find the mistake | tap the wrong word: only that word turns into a box, where you write the right one | M T | `F.fix(sentence with the mistake, number of the word from 0, right word, en)` |
| 6 | Answer somebody | say or tap an answer, they react | M B | `F.reply(who, question, en, [{ it, en, re, reEn, no:1 }], title)`; as first exercise of a big scene with two answers and a last `1` (only to tap) |
| 7 | Answer a few people | 2 to 4 people in one chat, 3 answers each. Everything stays on the screen. No hurry: never "quickly" | M B | `F.people([[who, it, en, [[answer, English, 1 = right], …]], …], title)` |
| 8 | They get it wrong | hear the mistake and tap it; below it a new exercise: put it right | M B | `F.slip(who, it, en, { title, lines, bad, ask, en: "No, one bottle of water.", A: ANS(…), re })` |
| 9 | Read the menu | find the right line; below it a new exercise: ask for it | B | `F.menu(who, it, en, question, { title, lines, ok, then, en: "A Margherita and a bottle of water, please.", A: ANS(…), re })` |
| 10 | The next table | listen to two people: whose is it? | M B | `F.whose([[who, it, en], …], title, [2 names], [{ pic, label, who:0 or 1 }])` |
| 11 | The shopping list | listen and take the right things | M B | `F.list(who, it, en, title, [[drawing, "il sale", 1 = take it], …], [answer, English])`. Drawings: `ING` |
| 12 | Tap the pictures | the general brother of the shopping list, for every topic: somebody tells something, you tap the right pictures (one or more). No words below the pictures; the Italian words appear when the answer is right | M B | `F.pics(who, it, en, title, [[drawing, "il cappello", 1 = right], …], [answer, English])`. 6 pictures; a drawing is a name from `ING` or an `<svg viewBox="0 0 80 60">`. The title is one short question about this scene ("What is Luca packing?"). Let one wrong picture be named too, with "niente" or "non" |
| 13 | Send a message | write the English sentences in Italian; a tick shows which ones are there | M B T | `F.msg(who, it, en, [["I'm at the pizzeria.", ANS(…)], …], [answer, English])` |
| 14 | What do you think? | 2 blanks and 7 words. 4 words fit in both places, so every pair in both orders is a good sentence; 3 have the wrong ending for this noun | B | `F.opinion(who, it, en, [["buonissima", "delicious"], ["caldissimo", "very hot", 1 = trap], …], sentence, English, reaction, "why a trap does not fit")` |
| 15 | Write what you hear | type the whole sentence | M B T | `F.dict(it, en, who)` |
| 16 | Say it in Italian | see English, say it in Italian | M B | `F.say(en, ANS(…), { title, who, re })` |
| 17 | Answer in Italian | somebody asks, you say the English sentence in Italian | M B | `F.answer(who, question, en, "Yes, a little more basil, please.", ANS(…), [answer, English])` |
| 18 | How much is it? | write the price you hear. "Show the answer" gives it, and you go on | M B T | `F.price(it, en, number, who)`; harder: three prices and as last thing the title "How much is it all together?" |
| 19 | Somebody needs something | the grammar step of this learner. A small conversation: the fox (miniscene) or the waiter (big scene) speaks, you answer in your own bubble with one word missing (white, green when right), they react | M B T | `F.gram("g41.1")`, see "Grammar in a scene" in SKILL.md |
| 20 | What is it? | a game in the conversation: somebody describes 3 things, you say or write the word. No words to choose from | M B | `F.guess(who, title, [["È piccolo, e dentro ci sono i soldi.", English, ANS("il portafoglio", …), "The wallet!"], …], [last line, English])`. Describe with words of the lessons, only true things, and one answer that is clearly the best |
| 21 | Make it yourself | playful, cannot go wrong: somebody tells you what comes next, you tap it and see it land on the drawing. A wrong bowl only wiggles and says its name | B | `F.make(who, title, [["Prima, la salsa di pomodoro.", English, "salsa", how many taps], …], [names of `BOWL`], [last line, English])`. The drawing (`DOUGH`, `TOP`, `BOWL` in `play.js`) is a pizza: another topic needs its own |
| 22 | Check the bill | playful: a bill on paper with one line that is wrong. A right line is only read out | B | `F.bill(who, it, en, { ask, title, lines: [[text, price, how you say it], …], bad, fix: [text, price], total, right, re, then: [a last story line, English] })`. The sums must be right, before and after |

`ANS("the best answer", "(una|la) Margherita" + PF, …)` = the list of all good answers. `(a|b|)` is one of these or nothing, `PF` every way to say please. Capitals, accents, commas and one small typing slip in a long word do not matter.

A big scene has `cover` (the opening photo and one English sentence), `story` (what comes before which exercise: `title` = a new chapter, or a small `label`; a photo `ph`, not needed at a playful moment; one to three Italian sentences) and `steps`:

```js
SCENES["pizza/big"] = { at: "dinner", cover: { ph: […], line: "It's evening in Naples. You're hungry." },
  story: { 0: { ph: […], title: "Il tavolo", it: "Arrivi in una piccola pizzeria a Napoli.", en: "You arrive at a small pizzeria in Naples." }, 2: { … }, 4: { … } },
  steps: [ F.reply(…), LINE("Il cameriere ripete l'ordine.", "The waiter repeats the order.", F.slip(…)), … ] }
```

One part of `story`, not 0, also has `fact: [it, en]`: the surprising fact from the course. `ph` = [address, what you see, [name + licence, address], which part of the photo]. `LINE(it, en, exercise)` puts one story line above an exercise, without a photo. After `last` (the drawing and the line of the last page) comes `end: { p: [phrases], back: [title, words] }`. A miniscene has `end: { t: "one funny sentence", p: [phrases] }`.
