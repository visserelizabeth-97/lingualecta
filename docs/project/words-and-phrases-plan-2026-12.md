# Words and phrases (14–20 Dec 2026)

Board: https://claude.ai/artifact/Pdq8ab71rm7j9yUQUoKGRs ("LinguaLecta words + grammar path"). Second row "Words and phrases": Words.dc.html (built version), CoreWords.dc.html (300 words, no level labels), Phrases.dc.html (the plan; the built version differs, see below).

## Words — BUILT, pushed to main (commit da579e9, 14 Dec; 300 words in f356199, 20 Dec)
User decisions (replace the earlier 4-tile idea):
- Keep one "Words" tile in the app (Words · Grammar · Phrases).
- Words page shows "Your words" and "Core words" separately.
- Practise (on the Words page, and Italian › Practise › Words) asks: Mix, Your words or Core words.
- Practice screens must look good; exercises varied, not too much fox chat.
- Typing the word is the last step before a word is mastered.
- 20 Dec: never show A1/A2 to the learner on the Words page. Subtitle is just "The words everyone needs." 100 more useful everyday core words added (300 in all).

What was built (index.html, hand-written section "LinguaLecta: Words = your words + core words"):
- /mywords → `LWords`: orange "Practise words" button; "Your words" card (5 rows + See all; learned tick); "Core words" card ("N of 300 learned"; the 15 groups with n/20 and a progress bar, no level chip; groups that fit the learner's level come first, silently; tap a group → sheet with its 20 words, tick = learned, orange dot = learning); word detail sheet (listen, example, remove only for your own words).
- `LWordPick` sheet ("Which words?"): Mix (half your words, half core; first), Your words (disabled with "Save words in a story first" when none), Core words ("The words everyone needs").
- `LPractise` on the Italian page: Words → `LWordPick` → session. `LSession` kind "words:mix|mine|core". Review (Everything, `llMix`) uses the mix.
- Core words = `LLCORE` [it, en, group, level] + `LLCOREG` [name, level]; the level is kept only for ordering, never shown. A core word practised the first time becomes a card with `core:true` (not counted as saved; `llMine` = cards without core). Saving it in a lesson makes it yours (lesson page sets core:false). Max 5 new core words per session.
- `pqWordItems`: a word climbs at most 2 steps per session; step 4 = Scrivi (typing) is always the last step before stage 4 = learned.
- `pqVary` on every session: no format above ~30% of the session, max 2 Abbina, max 1 fox chat.

## The 300 core words (15 groups of 20; level in brackets is internal only)
(A1) Everyday verbs: essere avere fare andare venire stare dire sapere potere volere dovere vedere parlare capire mangiare bere vivere trovare prendere arrivare
(A1) More verbs: conoscere pensare credere cercare mettere lasciare aprire chiudere lavorare imparare dormire aspettare tornare uscire iniziare finire aiutare portare ricordare diventare
(A1) People and places: persona uomo donna bambino amico famiglia madre padre figlio gente casa città paese strada piazza mare montagna fiume scuola lavoro
(A1) Time: giorno notte mattina sera oggi domani ieri adesso tempo settimana mese anno volta sempre mai spesso già ancora prima dopo
(A1) Describing: grande piccolo alto basso lungo nuovo vecchio giovane bello buono facile difficile importante famoso caldo freddo forte diverso primo ultimo
(A1, new 20 Dec) Food and drink: pane acqua caffè latte vino birra carne pesce frutta verdura formaggio uovo pasta riso zucchero sale colazione pranzo cena bicchiere
(A1, new) At home: camera cucina letto tavolo sedia porta finestra bagno chiave telefono libro macchina bicicletta borsa vestito scarpa soldi regalo lettera foto
(A1, new) Body and health: testa occhio mano piede braccio gamba cuore dente orecchio naso capelli faccia schiena malato medico ospedale dolore febbre stanco salute
(A1, new) Around town: negozio mercato stazione treno autobus aereo biglietto albergo chiesa museo banca farmacia ufficio parco centro supermercato giardino spiaggia aeroporto cinema
(A1, new) Everyday words: rosso bianco nero verde blu giallo presto tardi subito insieme forse molto poco troppo tutto niente qualcosa qualcuno perché quando
(A2) Story verbs: decidere riuscire spiegare raccontare scoprire costruire creare crescere cadere ricevere seguire raggiungere proteggere esistere accadere apparire sviluppare ottenere immaginare riconoscere
(A2) Ideas: idea motivo causa risultato errore successo scelta esperienza conoscenza ricordo sogno speranza verità libertà guerra pace cambiamento scopo progetto differenza
(A2) History and society: secolo epoca passato futuro inizio fine cultura tradizione arte scienza società governo legge popolazione cittadino straniero regione confine edificio ponte
(A2) Nature: natura pianta foglia seme campo isola costa valle roccia pietra ghiaccio clima temperatura ambiente deserto oceano vulcano insetto lupo orso
(A2) Linking and judging: vero falso antico moderno possibile necessario utile strano pericoloso sicuro pesante profondo scuro raro quindi infatti invece comunque quasi almeno
English glosses come from the app's own lists `d2` (A1) and `p2` (A2).

## Phrases — BUILT, pushed to main (commits dfd3c9c and c396220, 20 Dec)
User decisions (20 Dec): the fox chat is just one of the possible exercises, not the focus. No scene count and no explanation line under "Everyday phrases". A situation's sheet has a simple "Practise" button.
- /phrases → `LPhrases`: "Practise phrases" button → `LPhPick` (Mix / Your phrases / Everyday phrases; also from Italian › Practise › Phrases). "Your phrases" card (saved, learned tick) and "Everyday phrases" card: 7 groups with n/learned bar, a "Next" badge on the next group and a tick once practised.
- `LLSIT`: 6 situations × 8 phrases (Saluti · Conoscersi · Al bar e al ristorante · In negozio · In giro · Quando non capisci) + the old 24 expressions as a 7th group "Modi di dire". Each phrase has word glosses and a fox line (`PQCUE`).
- Tap a group → its phrases (listen, save) and a plain "Practise" button (`.ph-go`): up to 6 mixed exercises; a short fox chat only about 1 in 3 times (`llSceneItems`).
- General phrase practice: chat in about half the sessions, never more than one. Everything: one phrase item, yours first, never a chat.
- Progress: `lingualecta:phprog` {phrase:{ok,no}} (learned at 3 right answers); a group counts as practised (`lingualecta:scenes`) once one of its phrases is answered right.

## Other changes on 20 Dec
- Matching exercise (app + Ice Age lessons): tapped word = neutral grey, matched pair green.
- Ice Age lessons: only a fox chat under a Grammar Spotlight waits for Continua; other grammar questions appear with the spotlight straight away.
- Warm-up "Quattro parole": no automatic adding; "+ My Words" on each flipped card. Photo labels have a + button too.
- Read aloud: word-by-word highlight (needs a check on the phone).
- Smilodon lesson Q4: "Quale foto?" → "Chi sono?" riddle, answer la coda.
