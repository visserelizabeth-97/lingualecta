# Exercise formats board (13 Dec 2026)

Canvas: https://claude.ai/artifact/EXrptsmoTGMR1BY1TCENua (26 phones, 6 rows)

## Decisions from the user's review
- Removed: "Ricorda, poi scegli" and the extra everyday-phrase cards (Fame da lupo, Freddo cane, Davvero, Vetro). Formats are renumbered 1–9.
- Ascolta e scegli: a small "I can't listen right now" button (same design as "Show the answer") skips the exercise and shows the answer.
- Tocca la parola: the sentence reads like normal text, with small gaps between the tappable words.
- Trova l'errore: no Grammar Spotlight strip on the exercise.
- Scrivi la parola: no "La parola che manca" label.
- Chi sono? (riddle): the fox says "Solve the riddle." in English. The main button is "Give me a hint" (next clue, then crosses out a wrong answer) until the right answer is chosen, then "Continua". Wrong taps say "prova ancora".
- Fai una stima: short question ("Quanto era alto un mammut?"). Only the big number and the slider, in the gold card; a moving hand shows the drag. Answer: about 3 m. No dots with a legend («● = 50 gradi»): only the big number and the slider (28 Dec 2026).
- Era o aveva: 2 sentences only.
- Quale foto: "Dov'è la casa di ossa?", with bigger, brighter photos.

## Fox chat design (E, V and O share it)
- The chat starts at the top of the screen, right under the fox.
- The user usually answers the fox only twice (sometimes 3 at most). E, V and O each have 2 answers.
- Reply options are neutral (light card, thin beige border, bubble shape on the right). Only a wrong reply turns red (and stays disabled); you try again.
- Colours (user's choice, 28 Dec 2026): the fox is vanilla (#fff3df, border #e9d8bd), replies to choose are white, the user's sent bubbles are soft sage (#e4eddf, border #ccdcc4). A right reply first flashes a stronger green (#cfe5cc). A wrong reply stays red.
- Audio: the fox speaks its first line by itself. Every reply you tap is read aloud (right or wrong), and after a right one the fox's next line follows.
- Tap any bubble (the fox's or yours) to hear it again and toggle its English. The EN button shows all translations.
- E (in a lesson): 2 options each time (the user's rule for lesson chats).
- V (everyday phrases): only for practice outside the micro-lessons, opened from Home › Practise Italian › Phrases or from the Italian page › Practise. The fox is the barista; 3 options each time; useful real-life phrases (Un caffè, per favore · No, grazie. Quanto costa?).
- O (grammar): 3 options each time; only one has correct grammar (era/erano, lunga/lunghe).

## Grammar row (separate row, no Grammar Spotlight)
- K · Il, la o le?: pick the article for 3 words (la proboscide, il mammut, le zanne).
- L · Uno o tanti? (listening): hear a sentence and tap one mammoth or many. "mammut" never changes, so il/i and -va/-vano are the clue; these light up after the answer.
- M · Cosa senti alla fine? (listening): "Le zanne erano ___." with lungo / lunga / lunghe; the answer shows the pattern.
- N · Metti in ordine: same design as format 5. "I mammut avevano le zanne lunghe." with a trap tile, "aveva".
- O · La volpe chiede: the fox chat (see above).
- Both listening phones have "I can't listen right now".
- Era o aveva (F) still sits in the "Grammar, speaking and photos" row.

## P · Ascolta e abbina (28 Dec 2026)
- The user's idea, after Duolingo's "tap the matching pairs": sound on the left, the written Italian word on the right. It stands next to 4 · Abbina (Italian and English), it does not replace it.
- Four words from the story that sound alike two by two: casa / cosa, nomi / nonni, filo / fila.
- Tapping a sound always plays it, also a wrong one. A written word is silent until it is matched, because its sound would give the answer away.
- When all are matched: the word, a line, its English. "I can't listen right now" shows the same.
- Counts as a listening question: at most 1 listening or speaking question per lesson. Normally once per course, at most 2.
- Now in metalupo, taglio (crispr), maiali, castello (dna), forme, portafoglio and calchi, each in the place of one older question. Not yet in marchi.

## Guessing (28 Dec 2026)
- When the story has not given the answer yet, the question sits in a gold card with one label: "Take a guess". No "Indovina!", no "You haven't read this yet".
- Always: Indovina il numero, Fai una stima, Chi è più grande?, Scopri la foto. Other formats only when the answer comes later (`guess:true`).
- Chosen over a version where the fox asks "Secondo te?" in a dashed card.

## Interactive cards (28 Dec 2026)
- **Interactive cards** (an eruption hour by hour, a map, a zoom, a game):
  - One big button at the bottom of the page, in the place of Continua. Green, in English, and it says what happens: "Next", "Zoom in", "Next town", "Check". It becomes Continua (in the colour of the course) when the card is finished. A small button beside it goes back.
  - No text that explains a button ("Tocca «Avanti»", "Tap the map"). Not on the card, not in the story.
  - The card stands alone in its story step, with at most a label or a title above it. The story text comes in the next step, so after the card.
  - Text in the card looks like all text: only Italian, 18px, every word tappable, also titles and names. English only after a tap on EN, never beside or below the Italian by itself.
  - How: `STEPPERS`, `ixHead` and `ixText` in `ll-lesson.js`. `check.py` finds text beside a card, texts that explain a button and words without a meaning.

## Look (matches the repo's clean type)
- Inter only, no Fraunces. Titles are 700 weight with -0.02em letter-spacing. English lines are not italic.
- Repo colours: paper #f7f2e8, card #fffcf6, ink #1f1a15, muted #7a6d60, line #e2d7c4.
- Flat buttons with no 3D bottom shadows. No separate sound toggle in the header.
- The listen button is a round sound icon only; the word "Ascolta" is gone everywhere.

On 28 Dec 2026 all screens on the board were redrawn to match the app: listen and EN in the top bar, the fox chat colours, the gold "Take a guess" card, "Show the answer", and no pill tags.
