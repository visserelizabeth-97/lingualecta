# The 19 formats

All approved by the user. M = miniscene, B = big scene. `who` is a key of `P` in `scenes/play.js`: cameriere, venditore, nonna, giulia, anna, luca, signora, volpe. A new person is one line there.

| Nr | Format | What you do | In | How to write it |
|---|---|---|---|---|
| 1 | Match by ear | hear a word, tap what it means | M | `F.match([["la pizza", "pizza"], …])`, 5 words. A word that was hard before joins by itself |
| 2 | Put in order | build the sentence | M B | `F.order(it, en, [3 wrong words], "From lesson 1", [who, answer, English])` |
| 3 | Write the missing word | type the word, no choices | M B | `F.gap(before, word, after, en, { who, alts })` |
| 4 | Listen and choose | whole sentences that sound alike | M | `F.choose(it, en, [3 sentences], who)` |
| 5 | Find the mistake | tap the wrong word, write the right one | M | `F.fix(sentence with the mistake, number of the word from 0, right word, en)` |
| 6 | Say it without the text | the text goes away before you speak | M B | `F.repeat(it, en, who)` |
| 7 | Answer somebody | say or tap an answer, they react | M B | `F.reply(who, question, en, [{ it, en, re, reEn, no:1 }], title)` |
| 8 | Quick answers | 4 people, 3 answers each | M B | `F.quick([[who, it, en, [[answer, English, 1 = right], …]], …])` |
| 9 | They get it wrong | hear the mistake, tap it, say it right | M B | `F.slip(who, it, en, { title, lines, bad, it, en, test, help, re })` |
| 10 | Read the menu | find the right line and ask for it | B | `F.menu(who, it, en, question, { title, lines, ok, then, it, en, test, help, re })` |
| 11 | The next table | listen to two people: whose is it? | M B | `F.whose([[who, it, en], …], title, [2 names], [{ pic, label, who:0 or 1 }])` |
| 12 | The shopping list | listen and take the right things | M B | `F.list(who, it, en, title, [[drawing, "il sale", 1 = take it], …], [answer, English])`. Drawings: `ING` |
| 13 | Send a message | type a message, ticks show what to say | M B | `F.msg(who, it, en, [[what to say, /pattern/], …], example, en, [answer, English])` |
| 14 | What do you think? | choose your opinion and say it | B | `F.opinion(who, it, en, list, list, sentence, English, reaction)` |
| 15 | Write what you hear | type the whole sentence | M B | `F.dict(it, en, who)` |
| 16 | Say it in Italian | see English, say it in Italian | M B | `F.say(en, it, { alts, who, re })` |
| 17 | Answer in your own words | no answers to choose from | M B | `F.answer(who, question, en, { cue, it, en, has:[/pattern/], help, re })` |
| 18 | How much is it? | write the price you hear | M B | `F.price(it, en, number, who)` |
| 19 | The fox wants something | the grammar step of this learner | M B | `F.gram("g41.1")`, see "Grammar in a scene" in SKILL.md |

Patterns are tested on small letters without accents and without commas and points: `/perche non vien/`.

A big scene is a list of functions: `async p => { p.html(PARA(it, en) + PHO(…)); await F.reply(…)(p); }`. After `last` (the drawing and the line of the last page) comes `end: { p: [phrases], back: [title, words] }`. A miniscene has `end: { t: "one funny sentence", p: [phrases] }`.
