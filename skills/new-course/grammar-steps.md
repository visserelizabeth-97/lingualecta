# Grammar steps

Everything about the grammar itself. What a lesson or a scene does with it: `exercise-formats.md`, "The two open spots", and the skill `new-scene`, "Grammar in a scene".

## The path now: 22 steps

`PATH` in `lessons/shared/ll-grammar.js`. Every learner walks it in this order, whatever courses they choose:

one/many · il, la · i, le · è, ha · c'è, ci sono · sono, hanno · non · describing words -o/-a · -are verbs · describing words -i/-e · numbers 1–10 · -ere/-ire verbs · I and you -o/-i · in, a · chi, dove · numbers 11–20 · days · tens · months · big numbers · dates and years · telling the time.

**Do not add steps now.** New ones come with the next level (B1), when the whole app goes there (choice of the user, 29 December 2026). Until then the 22 keep coming back, each time with sentences from another story.

## For the next level

In this order. Each becomes one or more steps. A learner who finished the 22 has met only a part of A2, so the first ones are still easy.

| Topic | Examples |
|---|---|
| Everyday irregular verbs | fa · va · dice |
| Spotting the past | era · aveva · c'era |
| Small words | a · di · in · con |
| My, your, his | il suo nido |
| Can, want, must | può · vuole · deve |
| Mi chiamo, mi alzo | si sveglia |
| How often, since when | sempre · mai · da |
| Doing it right now | sta mangiando |
| Al, del, nel | nel ghiaccio · del mare |
| Some | del pane · un po' di |
| This and that | questo · quello |
| I like | mi piace · gli piacciono |
| The past with avere | ha scoperto |
| The past with essere | è nata · sono arrivati |
| How things used to be | viveva · mangiavano |
| Which past? | era or è stato |
| It, him, her | lo · la |
| To him, to her | gli · le |
| More, less, the most | più … di |
| The future | vivrà |
| Would | vorrei · potrebbe |
| Orders and advice | Guarda! Ascolta! |

## Writing a step

In `lessons/shared/ll-grammar.js`, for all courses at once:

1. Everyday basics come before special topics. Put the id in `PATH` at the right place: a step uses only grammar from earlier steps where possible.
2. One step is one choice between two forms (`è` / `ha`), never a whole table.
3. Write in `STEPS`: `name`, `title`, `rule`, `ruleEn`, `hl`, 2 `pairs`, 2 `choices`, 2 `rows`, `order` with a wrong tile, and `chat` with 2 questions of 3 replies. Each wrong reply says in English why it is wrong.
4. Everyday sentences (home, food, travel, animals), so they fit every course. The wrong form must really be wrong in the sentence.
5. `groups`: the forms the app may blank out in story sentences. Leave it empty when the sentence alone does not show which form is right.
6. Write its `MORE` text: a lead, 5 points, a table, 6 examples and a tip.
7. A form that can be written: a step is only mastered after an answer without anything to choose from.
8. For the scenes: a short rule in `RULE` (`scenes/play.js`) and one line for every kind of place in `scenes/places.js`.

`check.py` tests all of this and the rhythm.

"Trova l'errore" in Practise has its sentences in `WRONG`: never the same wrong word twice in a row, always at another place in the sentence, and only one word that can be repaired.
