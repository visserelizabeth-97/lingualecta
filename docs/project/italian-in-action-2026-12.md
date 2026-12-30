# Italian in Action (28 Dec 2026)

Replaces "Practise this lesson" and "Ripassa il corso". The learner is the main character. More listening, speaking and typing than in a lesson. Colour: blue (`#2f6aa8`), and Grammar is light purple in return (user's choice, 28 Dec 2026).

- The user's page, to play and look at: https://claude.ai/artifact/9Jpfj9T1vKbhNAa4FtdGWC
- The code that the app uses is in `scenes/play.js`; the design page plays the same code.
- **Built in the app on 28 December 2026**, in `scenes/` and `lessons/shared/ll-scenes.js`, with the scenes of the pizza course. The other seven courses keep the old practice until the user has played the pizza scenes on a phone and their scenes are written. When the last one is done: delete the old practice (`PRACTICE`, `practiceOffer`, `courseBank`, `prStart` and what belongs to it, `.proffer`, `.cprac`).
- How to write a scene: skill `new-scene` (`skills/new-scene/`). That is the newest version of the rules.

## The newest look (28 December 2026, chosen by the user)

The user tried five openings and chose **one long page, like a regular lesson**. This wins from anything older below.

- No photo that stays on top. It opens exactly like a lesson (photo that zooms out, text that fades in, "Azione!", scroll down). The user did not want the opening photo to shrink into a small one: the page starts with a new photo. The "Azione!" button is blue; above the title a neutral, see-through label "Italian in Action" with the same clapperboard as in the rest of the app, and the same letters and distances as the title card of a lesson: Fraunces, the English title slanted (chosen by the user on 28 December 2026).
- One normal Italian sentence sets the scene, and the first exercise is right below it, on the screen at once. That exercise is always simple, but not easy. Then you scroll down through exercises, story lines and photos. Under every later photo the exercise also follows at once, without "Continua" (asked by the user: no parts that look empty).
- It is just you, without the fox or another animal (big scene). The fox is still in the miniscenes.
- 6 minutes at most: 9 to 11 exercises. Enough repetition, most of all at the end.
- **All 20 formats have the look of a lesson, in big scenes and in miniscenes.** Smaller, calmer instructions. When you speak: the instruction above the answers, white answers on your side as in the fox chat, one wide button "Speak".
- **Typing comes in the second half**, with words the learner has already met. `check.py` watches this.
- A tap on your own green answer shows the English, just like a tap on what the other person says. A miniscene then waits a little longer before it goes on.
- Every big scene has one little surprising fact from its course, in the card "Lo sapevi?" under a photo.
- The formats come from the pizza course, and some are clearly for a restaurant. For every new course or kind of topic, Claude looks critically at the stored formats and suggests changed or new ones where that is needed or nice (asked by the user on 28 December 2026).
- No hurry: "Answer quickly" became "Listen and answer", and the question does not repeat itself after 8 seconds.
- What people say is never on top of a photo; their small round picture stays.

## After playing the pizza scenes (29 December 2026, asked by the user)

This wins from anything older on this page.

- **No waiting.** "Continua" and the waiter's answer come at once; the screen no longer waits for the voice.
- **A tapped word opens the same card as in a lesson**, and only the word, not the whole sentence.
- **"Now order it" and "Tell him" are new exercises, clearly below the one before.** "What do you think?" is harder: three words have a wrong ending.
- **The exact English sentence to translate is always there**, and all good answers are written down before.
- **An easy way in:** the first sentence of the big scene is made with loose words to put in order. Making a whole sentence without help comes only after that ("a bit daunting to put 2 writing exercises at the start").
- **"Show the answer" at a price** gives the answer and lets you go on.
- **All chats feel the same**, also the fox chat in a lesson: what you said stays above, the page scrolls down.
- **"Ascolta e abbina" is the same exercise in lessons and scenes.** "I can't listen right now": in a lesson the English takes the place of the sounds (the right side is Italian), in a scene the Italian does (the right side is English), and you finish it.
- **At most one list to match in a big scene**, after two other exercises. The pizza evening has none.
- **More repetition** of the words of the course, and every exercise is the next thing in the story.
- **The big scene has the rhythm of a lesson** (the user found lessons nicer): chapters with a big title, a bit more story, at most five moments to say or write something, one playful moment (you hear the ingredients, choose them, and see your pizza being made) and one small surprise (your pizza goes to the wrong table).
- **Every exercise practises Italian from the lessons:** a word, a phrase or a blank with grammar. Only finding a mistake on a bill "doesn't teach me Italian". At the bill you now ask "Quanto costa la mia pizza?" (lesson 2 had "Quanto costano i pomodori?").
- **Less blue:** text is dark, as in lessons. Blue is for buttons and the progress bar.
- **Speech bubbles are not all light blue:** vanilla as in lessons, and another soft colour for every next person in the scene.

## Two kinds

| | Miniscene | Big scene |
|---|---|---|
| When | after each lesson, except the last one of a course | after the last lesson of a course |
| Form | only exercises, one per screen. No title page, no "Continua", no scrolling: the next one comes by itself | one long page like a lesson, "Continua ↓", photos |
| Length | 5 exercises, 1 to 2 min (it was 8; the user: "has to genuinely be 1 to 2 minutes") | 9 to 11 exercises in 4 or 5 chapters, 6 min at most |
| Where | only at the end of its lesson | the Italian in Action page, Home, Italian, course page, search |
| Story | a very light one | an opening, one sentence that sets the scene, and short lines between the exercises |

The fox asks after a lesson: "Ready to use the Italian you learned in this lesson in action?" (Yes, let's go! / No, thanks). What went wrong comes back once at the end ("Once more"). The progress bar never goes back.

## The 20 formats (20 is new, 29 December 2026; the others are approved by the user)

"Say it without the text", "What is it?" (riddles) and "Check the bill" (tap the wrong line) were in it too. The user did not want them: do not bring them back.

M = miniscene, B = big scene.

| Nr | Format | What you do | In | Code |
|---|---|---|---|---|
| 1 | Ascolta e abbina | hear a word, tap what it means | M B | `F.match` |
| 2 | Put in order | build the sentence, 3 words too many | M B | `F.order` |
| 3 | Write the missing word | type the word, no choices | M B | `F.gap` |
| 4 | Listen and choose | whole sentences that sound alike | M | `F.choose` |
| 5 | Find the mistake | tap the wrong word: only that word turns into a box, where you write the right one | M | `F.fix` |
| 6 | Answer the waiter | say or tap an answer, he reacts | M B | `F.reply` |
| 7 | Answer a few people (was "Quick answers") | 2 to 4 people, 3 answers each | M B | `F.people` |
| 8 | The waiter gets it wrong | hear the mistake, tap it, tell him. The order stands under the question | M B | `F.slip` |
| 9 | Read the menu | find the right pizza and order it | B | `F.menu` |
| 10 | The next table | listen to two people: whose pizza is it? | M B | `F.whose` |
| 11 | The grandmother's message | listen and take the right things | M B | `F.list` |
| 12 | Tap the pictures | listen and tap the right pictures, for any topic (asked by the user, who likes the shopping list); the words appear after a right answer | M B | `F.pics` |
| 13 | Send a message | type a message, ticks show what to say | M B | `F.msg` |
| 14 | What do you think? | choose your opinion and say it | B | `F.opinion` |
| 15 | Write what you hear | type the whole sentence | M B | `F.dict` |
| 16 | Say it in Italian | see English, say it in Italian | M B | `F.say` |
| 17 | Answer in Italian | somebody asks, you say the English sentence in Italian | M B | `F.answer` |
| 18 | How much is it? | write the price you hear | M B | `F.price` |
| 19 | Somebody needs something | the grammar step of this learner, as a small conversation: somebody speaks, you answer in your own bubble with one word missing (white, green when right), they react | M B | `F.gram` |
| 20 | Make it yourself | hear the ingredients, choose them, then see the pizza being made (first it was one tap per sentence; the user wanted it more interesting) | B | `F.make` |

Dropped: On the phone, The interpreter, Is that my number?, Follow the voice.

## Rules

- **Nr. 3:** the word to type has been in at least two other exercises before it in the same scene.
- When you have to speak, "Show me what to say" stands in front of "Speak" and shows what to say. "Show the answer" is only there when you type.
- "Show the answer", "I can't listen right now" and "I can't speak right now" are the same small button (`.showans` in the app).
- **Every speaking exercise has "I can't speak right now".** You then type the answer, or tap it when there are answers to choose from; in "What do you think?" the scene just goes on, without typing (asked by the user). It counts for the rest of that scene.
- Order on the screen: somebody speaks, then the question, then the thing to tap.
- Wrong: first a hint, then the answer, and you write it yourself (a price is just given).
- One to three sentences per scene go to the phrases by themselves, when it went well (29 December: no "Save a phrase").

## Where it stands

- **Italian page:** its own card under Words, Grammar and Phrases, with the row "Scenes" (how many big scenes were ever played) and no "See all" (user, 30 Dec 2026). "Practise" belongs to those three, not to Italian in Action. The card has one flat colour, no gradient.
- **Course page:** the same card, in the place of "Ripassa il corso".
- **Home:** under "Practise Italian", a flat blue button of the same kind as Review and right above it, with a small photo of the course that is recommended first and the line "Play your next scene" (never the name of a scene). It opens the Italian in Action page.
- **Write the missing word** has a neutral background (white and cream), not light blue.
- **Italian in Action page**, from top to bottom:
  1. "Your scenes", a slim strong blue card without the fox: the number of full scenes played, one thin gold line towards the next reward (no round checks: they looked like a streak) and "3 more for a new animal". A tap shows the rewards and all played scenes.
  2. "Recommended scenes": unplayed scenes from courses that are finished or at least one third done. At most 4, "More" shows the rest. Changed later on 28 December 2026: only big scenes are on this page, on Home and in the search; miniscenes are only at the end of their lesson, and do not count for the reward. Finished courses first. Only the first one is light blue and bigger, with a big play button.
  3. "New scenes": browse by practical topic, without a search bar. Nine topics hold all big scenes; each has one topic (`TOPICS` in `ll-scenes.js`). A recommended scene is not shown here again. A topic can later also hold scenes without a course. Chosen (28 December 2026): a row of topic buttons that you push sideways, with one list below it. Tapping a button changes the list on the same page, and the page remembers the topic after a scene. In a list: scenes of courses the learner knows first, played scenes last with a check.
- **Library search:** finds courses and scenes. Courses first (white, photo, tag "Course"), then scenes (blue, clapperboard, tag "Scene"), at most 3 scenes and "Show all". Italian and English words work. Inter everywhere, never the serif letter.
- **Reward** (changed 30 December 2026): every 5 **full** scenes (the big scene of a course) an animal, until the four are won (5, 10, 15, 20: rhino, elephant, tiger, jaguar), after that a streak freeze every 5. Miniscenes do not count. A scene counts once; playing it again does not count. You choose from three at most of the user's own drawings (`images/animals/`). The animals also stand in Discoveries, with the same rule. A won freeze comes on top of the two that the streak gives. On the reward screen the three animals are greyed out until you tap one.
- **Scene of a finished course:** a tap opens the scene at once, without a card.
- **Before a scene of a course that is not finished:** a card with the title, the minutes, the course it belongs to and "Do the course first" if needed. No phrase to save and no number of exercises there.

## Words that come back

Built (`remember` and `due` in `ll-scenes.js`): a word, an exercise or a saved phrase comes back after 1 day, 3 days, 1 week and 3 weeks. Wrong: back the next day.

- "Ascolta e abbina" has 4 words and is the exercise of the lessons. A word that is due takes the place of the last one.
- A miniscene gets one exercise extra that went wrong in another scene ("From an earlier scene"), or else a saved phrase to say.
- The grammar step is the weakest one that the learner has met.

Not built yet: the words of a lesson joining "My words" by themselves, and the same dates in the Practise button.

A native speaker still has to check the new Italian sentences.
