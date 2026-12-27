# Pasta course: module 1 in the new lesson format (20 Dec 2026, PR #35)

The old module 1 of "I segreti della pasta e della pizza" is now four short lessons on one page, built on the Ice Age lesson engine: `lessons/pasta/index.html?l=marcopolo | napoli | forme | carbonara`. The course card `pasta-pizza` opens it (`externalHref:"lessons/pasta/"`, `lessonCount:4`). Course id stays `pasta-pizza`, so the collections already tied to it (guanciale, orecchiette, scarpetta, Napoli, basilico…) unlock when the course is started.

| Lesson | Questions (* = grammar slot, fallback in brackets) | Chest |
|---|---|---|
| 1 Chi ha inventato la pasta? | 1 Scegli · slot* (3 Completa) · A Numero · 6 Ascolta | La ciotola di noodles → Museum |
| 2 I mangiamaccheroni | 2 Vero o falso · slot* (4 Abbina) · 3 Completa · C Chi sono? | Il torchio → Museum |
| 3 Perché tante forme? | I Quale foto · slot* (7 Tocca) · D Stima · 4 Abbina | La farfalla → Museum |
| 4 La carbonara (simplified recipe) | 2 Vero o falso · slot* (6 Ascolta) · E fox chat · A Numero | Carbonara → Cookbook; Course complete → Chef look |

- Chef fox look: white jacket, red neckerchief, toque. In the app: `LLLOOKS`, `LLLOOKC["Chef"]="pasta-pizza"`, `LLLOOK["Chef"]`.
- Storage: `lingualecta:pasta:<lesson>:v1`; summary `lingualecta:pasta:course` = {lessons, cur, done, t}. App helpers `llPastaSum()`, `llPastaDone()`. Home shows whichever new-format course was used last (Ice Age now writes `t` too); once the Ice Age course is finished, the pasta course is "For you".
- Grammar: lessons pass `own` examples in pasta words to `ll-grammar.js` for steps whose own sentences were about Ice Age animals (g01.1, g41.1, g41.2, g02.2, g42.1, g03.1, g42.4, g42.7).
- Facts checked: Macaroni Journal 1929 legend; al-Idrisi 1154 Trabia; Lajia noodles ~4,000 years (Nature 2005); mangiafoglia → mangiamaccheroni with the press (1600s); a king of Naples eating macaroni with his fingers at the theatre (The Spectator, 1831); 300+ shapes (italia.it, AIDEPI); ~23 kg of pasta a year each (AGI); carbonara from the 1950s, no cream.
- Same day: "Metti in ordine" got wrong tiles that look right (PR #34): phrases 2–3 extra tiles, grammar and lesson ones at least 2.
