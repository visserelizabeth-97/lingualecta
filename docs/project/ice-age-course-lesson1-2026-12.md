# Ice Age animals course – new simple design, lessons 1–4 (12–20 Dec 2026)

Repo: visserelizabeth-97/linguaviva. Lesson page `lessons/animali-era-glaciale/index.html` (one page, four lessons: `?l=mammut | smilodonte | bradipo | metalupo`); Nature course card `animali-glaciali` links to it via `externalHref` in index.html. PRs #1–#20 and #24–#28 are merged (#6: new treasure chest, three-tap ending, large next-lesson card, timeline fix; #7: tusk photo on "Le zanne", photo tiles on the coat page; #13: big tusk that stays on the chest; #24: questions; #25: polish + My Words; #26: Continua after reading; #27: redo a finished lesson; #28: "Ricomincia da capo" for a lesson in progress). Lessons 2–4 are live on main. Planning docs in `docs/`; the format is described in docs/ice-age-course-design.md. Since 13 Dec evening the user wants changes pushed straight to main (no PRs).

## Standing rule (user, 20 Dec — replaces the 14 Dec rule): warm-up words are added only when the learner chooses
- Every module/lesson starts with the four "Quattro parole" cards. Nothing is added to My Words by itself and there is no "Le trovi in My Words" message. Once a card is flipped (Italian + English), it shows a "+ My Words" button; tapped → "✓ In My Words" (green) + toast. Cards sit in a `.vcell` with the `.vadd` button beside the card button (commit dfd3c9c).
- Photo labels (spots): each label has a round + button to add that word to My Words (✓ when added).
- Apply the same to every new course/module built from now on.

## 20 Dec 2026 changes (commits dfd3c9c, 2df481a)
- Grammar Spotlight: grammar questions appear together with the spotlight (as before). Only a fox chat (format O) under a spotlight waits: the learner taps Continua, then the chat appears right under the spotlight, which stays on screen (`noteShut`, `S.nopen`).
- Matching (Abbina): a tapped word turns neutral grey (#ebe8e3, border #5f5953); matched pairs green.
- Read aloud: the word being spoken is highlighted (speech word boundaries); without boundary events the paragraph text is tinted. The old orange band behind the text is gone. Needs a check on the phone (headless Chrome has no voices).
- L2 question 4: the "Quale foto?" (tiger / Smilodon / lion) was too easy (user). Replaced by "Chi sono?" (format C): clues Sono corta · Il leone e la tigre mi hanno lunga · Sono dietro, alla fine del corpo; options la zampa / la coda / la bocca; answer la coda (Smilodon had a short tail, from the "I parenti" page).

## 14 Dec 2026: lessons 2–4
- Built on the rules of the board "Question formats for LinguaLecta lessons".
- L2 La tigre dai denti a sciabola: Los Angeles tar lake (answers L1's teaser) · not a tiger, a big cat (up to 280 kg) · teeth ~18 cm like a pencil, serrated, 120° gape vs 65° lion · tar trap, thousands of smilodons · relatives (short tail, strong front legs). Questions: 1 Scegli · K Il, la o le?* (la tigre, il lago, le zanne) · 4 Abbina · C Chi sono? (the tail; was I Quale foto). Spotlight il · la · le. Reward: drawn sabre-toothed cat → **Bestiary**.
- L3 Il bradipo gigante: today's tree sloth · Megatherium 6 m, 4 t, stood on its back legs · claws, walked on the sides of its feet · Jefferson 1797 thought it was a lion (Megalonyx jeffersonii) · lived with the mammoth (also at La Brea) · fox mentions Sid and Manny from the film *L'era glaciale* (text only). Questions: 2 Vero o falso · N Metti in ordine* (In America c'erano bradipi giganti, trap tile c'era) · C Chi sono? (the claw) · 3 Completa. Spotlight c'era · c'erano. Reward: sloth claw → **Objects**. Note: C Chi sono? is now used in L2 and L3 (max 2 per course, not in two lessons in a row would be the rule; L2 and L3 are in a row — accepted for now, change L3's if the user wants).
- L4 Il metalupo: pack at night at the tar lake · bigger than a wolf (~60 kg), ate bones · wall of 400 skulls · rivals of the sabre-toothed cat · DNA 2021: not a true wolf · Game of Thrones mention. Questions: 7 Tocca (denti) · D Stima (slider, answer more than 3,600) · O La volpe chiede* (più … di, 2 answers × 3 replies; appears after Continua under the spotlight) · 4 Abbina. Spotlight più … di. Reward: dire wolf → Bestiary, then "Course complete!!!" with the Ice Explorer fox look and "Put it on".
- Storage: lesson keys `lingualecta:iceage:v4` (L1) and `lingualecta:iceage:<id>:v1`; course summary `lingualecta:iceage:course`. Without `?l` the page opens `cur`.

## 13 Dec 2026: questions, polish, Continua, redo (PRs #24–#28)
- Formats and rules: board https://claude.ai/artifact/EXrptsmoTGMR1BY1TCENua and project doc claude/lesson-question-rules-2026-12.md.
- `quiz` step types: completa, grammar, numero, ascolta, scegli, vf, abbina, foto, riddle, ordina, tocca, stima, chat. Continua stays hidden until the learner answers; answers in `S.qa`.
- Listen buttons icon-only, accent colour; "slow". Grammar Spotlight data-driven (`LESSON.note`). Continua appears only once the end of the page has been scrolled into view. A finished lesson opens fresh; "Ricomincia da capo" restarts one in progress.

Open point: some lesson photos have no visible credit (user's wish); credits are in `PHOTOS` and docs/ice-age-course-design.md.

## Repo facts
- Built static site: one ~4.9 MB index.html (minified React bundle + hand-written sections) + images/. No source files.
- Routing in-memory; external pages link back with "../../?go=<route>".
- Lesson page and app share localStorage: "Add to My Words" writes into `linguaviva:v1`.cards; "Add to Discoveries/Bestiary" writes into the app's atlas.
- Testing: local `python3 -m http.server` + headless Chrome (/usr/bin/google-chrome via Playwright). Wikimedia Commons from the cloud shell is rate-limited.

## Format (user's feedback)
- Level A2: keep things that are hard at A2 in English. Questions must not be too easy (photo-pick was rejected).
- Hero: "Lezione N di 4", Italian title + English. No minutes, no stats.
- Italian only at first on every page; one listen button and one "EN" button per page.
- Tap a word: meaning, audio, all tenses for verbs, Add to My Words (not articles and names).
- Real photos preferred; drawings for rewards. The fox speaks by itself in chats; you answer twice.

## Facts (checked)
L1: last mammoths on Wrangel ~4,000 years ago; Lyuba 2007; ~180 kg of plants a day; tusks up to 4 m. L2: Smilodon fatalis 160–280 kg, canines ~18 cm, gape ~120°, short bobtail and strong forelimbs. L3: Megatherium ~6 m, ~4 t; Megalonyx jeffersonii. L4: dire wolves the most common mammal at La Brea (more than 3,600), wall of 400 skulls; 2021 DNA study. Italian text needs a native-speaker check.
