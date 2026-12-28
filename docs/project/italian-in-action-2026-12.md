# Italian in Action (28 Dec 2026)

Replaces "Practise this lesson" and "Ripassa il corso". The learner is the main character. More listening, speaking and typing than in a lesson. Colour: blue (`#2f6aa8`), and Grammar is light purple in return (user's choice, 28 Dec 2026).

- The user's page, to play and look at: https://claude.ai/artifact/9Jpfj9T1vKbhNAa4FtdGWC
- The same page in this repo: [`docs/italian-in-action/`](../italian-in-action/index.html). The code of the formats is in `formats.js` (`F`) and `play.js` (`E`).
- **Not built in the app yet.** This is the agreed design.

## Two kinds

| | Miniscene | Big scene |
|---|---|---|
| When | after each lesson, except the last one of a course | after the last lesson of a course |
| Form | only exercises, one per screen. No title page, no "Continua", no scrolling: the next one comes by itself | like a lesson: cards that move down, "Continua", photos, moving drawings |
| Length | 8 exercises, about 3 min | 11 exercises, about 7 min |
| Story | a very light one | a short line per page. The first page is already an exercise |

The fox asks after a lesson: "Ready to use the Italian you learned in this lesson in action?" (Yes, let's go! / No, thanks). What went wrong comes back once at the end ("Once more"). The progress bar never goes back.

## The 19 formats (all approved by the user)

M = miniscene, B = big scene.

| Nr | Format | What you do | In | Code |
|---|---|---|---|---|
| 1 | Match by ear | hear a word, tap what it means | M | `F.match` |
| 2 | Put in order | build the sentence, 3 words too many | M B | `F.order` |
| 3 | Write the missing word | type the word, no choices | M B | `F.gap` |
| 4 | Listen and choose | whole sentences that sound alike | M | `F.choose` |
| 5 | Find the mistake | tap the wrong word, write the right one | M | `F.fix` |
| 6 | Say it without the text | the text disappears before you speak | M B | `F.repeat` |
| 7 | Answer the waiter | say or tap an answer, he reacts | M B | `E.prenotato` |
| 8 | Quick answers | 4 people, 3 answers each | M B | `E.botta` |
| 9 | The waiter gets it wrong | hear the mistake, tap it, tell him. The order stands under the question | M B | `E.sbaglia` |
| 10 | Read the menu | find the fox's pizza and order it. The menu stands under the fox's chat | B | `E.menu` |
| 11 | The next table | listen to two people: whose pizza is it? | M B | `E.tavolo` |
| 12 | The grandmother's message | listen and take the right things | M B | `E.spesa` |
| 13 | Send a message | type a message, ticks show what to say | M B | `F.msg` |
| 14 | What do you think? | choose your opinion and say it | B | `E.tua` |
| 15 | Write what you hear | type the whole sentence | M B | `F.dict` |
| 16 | Say it in Italian | see English, say it in Italian | M B | `F.say` |
| 17 | Answer in your own words | no answers to choose from | M B | `F.answer` |
| 18 | How much is it? | write the price you hear | M B | `F.price` |
| 19 | The fox wants something | the grammar step of this learner | M B | `F.gram` |

Dropped: On the phone, The interpreter, Is that my number?, Follow the voice.

## Rules

- **Nr. 3:** the word to type has been in at least two other exercises before it in the same scene.
- "Show the answer", "I can't listen right now" and "I can't speak right now" are the same small button (`.showans` in the app).
- **Every speaking exercise has "I can't speak right now".** You then type the answer, or tap it when there are answers to choose from. It counts for the rest of that scene.
- Order on the screen: somebody speaks, then the question, then the thing to tap.
- Wrong: first a hint, then the answer, and you write it yourself.
- At least one phrase to save per scene, shown at the end.

## Where it stands

- **Italian page:** its own card under Words, Grammar and Phrases, with "See all". "Practise" belongs to those three, not to Italian in Action. The card has one flat colour, no gradient.
- **Course page:** the same card, in the place of "Ripassa il corso".
- **Home:** under "Practise Italian", a flat blue button of the same kind as Review and right above it, with a small photo of the course that is recommended first and the line "Play your next scene" (never the name of a scene). It opens the Italian in Action page.
- **Write the missing word** has a neutral background (white and cream), not light blue.
- **Italian in Action page**, from top to bottom:
  1. "Your scenes", a slim strong blue card without the fox: the number of scenes played, one thin gold line towards the next reward (no round checks: they looked like a streak) and "7 more for a streak freeze". A tap shows the rewards and all played scenes.
  2. "Recommended scenes": unplayed scenes from courses that are finished or at least one third done. At most 4, "More" shows the rest. Order: big scene of a finished course, miniscenes of lessons done, big scene of a started course, other miniscenes. Only the first one is light blue and bigger, with a big play button.
  3. "New scenes": browse by practical topic, without a search bar. Nine topics hold all scenes; each scene has one topic (`TOPICS` in `main.js`). A topic can later also hold scenes without a course. Chosen (28 December 2026): a row of topic buttons that you push sideways, with one list below it. Tapping a button changes the list on the same page, and the page remembers the topic after a scene. In a list: scenes of courses the learner knows first, played scenes last with a check.
- **Library search:** finds courses and scenes. Courses first (white, photo, tag "Course"), then scenes (blue, clapperboard, tag "Scene"), at most 3 scenes and "Show all". Italian and English words work. Inter everywhere, never the serif letter.
- **Reward:** every 10 scenes, in turn a streak freeze (10, 30, 50) and a new animal (20, 40, 60). A scene counts once; playing it again does not count. For an animal you choose 1 of 3 of the user's own drawings (`images/animals/`) that you do not have yet. It is not a Discovery and needs no page there. To settle when building: the app keeps at most 2 freezes (`llStreakInfo`), so a won freeze must come on top of those two, or it is lost.
- **Scene of a finished course:** a tap opens the scene at once, without a card. One small line on its first page: cover, "From La pizza · 7 min", "✓ Finished".
- **Before a scene of a course that is not finished:** a card with the title, the minutes, the course it belongs to and "Do the course first" if needed. No phrase to save and no number of exercises there.

## Words that come back

Usually 2 of the 8 exercises come from earlier lessons: first what went wrong last time, then words whose pause is over, then saved phrases, then the weakest grammar step. Right: one step harder and a longer pause (about 1 day, 3 days, 1 week, 3 weeks). Wrong: one step easier and back the next day.

To do in the app first:

1. All 4 lesson words join by themselves (now only after "Add to My Words").
2. Use the date that is saved with each word (`due`), which nothing reads now.
3. Save a date for phrases too.
4. Let practice after a lesson count for the words.

A native speaker still has to check the new Italian sentences.
