# The phrases: all rules in one place

For whoever writes a course, a scene, or changes Practise or the Phrases page. Decided by the user on 30 December 2026. `python3 tools/check.py` watches what is **bold**.

## Where phrases come from

| Kind | List | How a learner gets it |
|---|---|---|
| Everyday phrases: 48 in 6 situations, 24 extra | `PHRASES` in `lessons/shared/ll-core.js` | Practise brings them by itself, a few at a time. Also in "Ripeti" in a lesson, and in the phrase step of a scene |
| Useful phrases of a story | `STORY` in `ll-core.js`, and `phrases:[["costa poco", "Costa poco."]]` in the lesson | a thin green line in the story. **Only the learner adds it**, with "+ Phrase" |
| Phrases of a scene | `PHRASES` in `lessons/shared/ll-scenes.js`, and `end.p` in the scene | **added by itself, the moment the learner says, builds or writes it** |
| Phrase of the day: 60 lively, 30 funny | `DAY` in `ll-core.js` | only when the learner saves it |
| Surprise phrase after a lesson | `SURPRISE` in `ll-core.js` | only when the learner saves it |

**One phrase stands in one list only**, and no two phrases have the same English.

## In a lesson

- **1 to 6 green lines per lesson**, anywhere in the story, where the words stand already. Never add a sentence for it.
- Something you can say in a real street. Not from a sad sentence.
- A lesson never adds a green phrase by itself. ("Ripeti" does: you say that one aloud.)

## In a scene: you say it, so you get it

- **A miniscene has 1 new phrase, 2 at most. A big scene has 2 or 3**, in different exercises.
- Only a sentence that the learner says, chooses as their own answer, builds or writes. Never one that somebody else says.
- Useful outside the story: you can put another word in it ("Quanto costano i pomodori?").
- **"✓ Added to your phrases" stands right under the answer, at the moment the phrase is really added, and nowhere else.** Never on the last page. A tap opens the card, where it can be taken away again.
- Also after a mistake: then the phrase comes back sooner. Another good answer than the phrase itself? Then the phrase stands in the label.
- **Who has the phrase already sees no label**: playing again adds nothing twice.
- One phrase that the learner knows already may come back in a scene (`PHRASE` in a big scene, `PRACTISE` in a miniscene), when it is due and fits.

You write only `end.p` and the line in `PHRASES`. The player does the rest (`plus()` in `scenes/play.js`).

## Wrong answers

- **Never a phrase of the day or a surprise phrase: no insults as an answer.** Also no phrase of a story or a scene: only everyday phrases (`wrongs()` in `ll-make.js`).
- Two phrases that mean almost the same are never the right and the wrong answer in one question. They stand on one line in `CLASH` in `ll-core.js`. **A new phrase? Read `CLASH`, and add a line when it looks like another one** ("Un minuto!", "Un attimo!"). Nothing checks this for you.

## In Practise

- New everyday phrases: 1 in a round, 2 on a day.
- **Phrases the learner added come two at a time**, the oldest first, and mostly before new everyday ones. One at a time when 8 or more are on their way. The others wait (`OWN` and `WAY` in `app/round.js`).
- Taken away = really gone, also when it was asked before. Only an everyday phrase stays in Practise.

## On the Phrases page

- Learning, Started, Mastered, then **"Your phrases"**: one row per course ("From La pizza"), and "From the phrase of the day". Then "Still to come".
- A phrase remembers its course in `c`. New code that saves a phrase gives it along: `LLKnow.save(id, { c: course })`.

## The phrase of the day

- **Its own list, never a phrase to learn. Every third day a funny one**: a joke, teasing or a mild insult, nothing vulgar. **Two lively ones for every funny one.**
- An insult has a note that says so.

## A new phrase: the steps

1. Is it real, everyday Italian, and can you say it in the street? Never invent an expression.
2. Put it in the right list, with its English and the meaning of every word.
3. Look at `CLASH`.
4. `python3 tools/check.py`, and give the user the page of `python3 tools/italian.py <course>` for a native speaker.
