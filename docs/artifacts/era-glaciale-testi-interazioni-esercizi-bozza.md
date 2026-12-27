# L'era glaciale: testi, interazioni ed esercizi (bozza)

8 dic 2026 · @Elizabeth Visser

## Panoramica

The course already exists in the bundle as a «coming soon» shell (`era-glaciale`, topic natura, 5 modules with these ids and titles). I'll wire it exactly like the marketing course: one A2 and one A1 journey object per module (`IG1A2`…`IG5A1`, same JSON shape as `LVM3A2`), a wrapper like `MKW` that switches the five modules on, `patterns: true` so the app builds the Pattern page, and the course id added to the set of courses that get patterns. New story blocks become small components next to `MkSeasons` & co., registered in the same block switch.

**Same in every module**

- Hook question → answered in the text; a fox line sits right after the sentence that answers it.
- 3 story pages that run into each other (each page ends on the question the next one answers; module 3 of one ends where the next module starts).
- A2 ≈ 200 words a page with English side by side; A1 ≈ 140–160 words, present tense, everyday Italian, no English words in the Italian.
- 1 interaction per page (plus a «useful phrase» card in some), at least one practical (numbers, vocabulary, grammar or listening) per module.
- Read more pop-up in modules **2, 3, 5**; fox chat in modules **2, 4**.
- Exercises in Ripasso: 7–8 per level, easy → hard; a typed answer only for words that have already come up in two easier exercises (marked ⌨️ below).
- Every tappable word gets a gloss; names (Lyuba, Lascaux, Wrangel, La Brea…) are not tappable. Missing glosses go into one new dictionary string at the end of the list.

**Grammar per module** (used by spotlight, transform, build and the chats; the Pattern page itself is app-generated)

| Modulo | A2 | A1 |
| --- | --- | --- |
| 1 ghiaccio | g14 imperfetto | g08 c'è / ci sono |
| 2 mammut | g19 comparativi | g05 aggettivi |
| 3 smilodonte | g15 imperfetto o passato prossimo | g42 numeri |
| 4 cacciatori | g24 imperativo | g44 potere, volere, dovere |
| 5 fine | g18 futuro | g12 passato prossimo con essere |

**Before I build, please confirm**

1. A1 English: I'll keep a per-sentence English line in the data, as in the marketing A1 modules, and only write Italian in the A1 text itself. Below I show A1 in Italian only to keep this doc readable. Is that what you meant by «no English sentences»?
2. Photos: candidates are listed per module. I'll download them from Commons myself, check each licence, and swap any that turn out to be non-free or show people.
3. Anything in the facts or tone you want changed: comment right on the line.

## Modulo 1 · Il mondo sotto il ghiaccio

**Hook A2:** «Secondo te, ventimila anni fa si poteva andare a piedi da Venezia alla Croazia?» — Sì, a piedi · No, c'era il mare · Solo sul ghiaccio. *Answer:* Yes: the sea was about 120 m lower and the northern Adriatic was a plain.

**Hook A1:** «Ventimila anni fa, tra Venezia e la Croazia c'è il mare?» — Sì, c'è il mare · No, c'è una pianura · C'è solo ghiaccio. *Answer:* No: there's a big plain.

**Warm-up:** il ghiaccio, la neve, il freddo, il mare, la pianura. 🦊 intro: «Ciao! Oggi andiamo indietro di ventimila anni. Prendi una sciarpa.»

### A2 · Pagina 1 — Tre chilometri di ghiaccio

*Prima parte · il freddo*

| Italiano | English |
| --- | --- |
| Immagina di fare un salto indietro nel tempo di ventimila anni, nel momento più freddo dell'ultima era glaciale. Sopra il Canada, la Scandinavia e gran parte della Gran Bretagna c'era una calotta di ghiaccio enorme. In certi punti era spessa più di tre chilometri: sotto, intere montagne sparivano. | Imagine jumping twenty thousand years back in time, to the coldest moment of the last ice age. Over Canada, Scandinavia and most of Britain there was a huge ice sheet. In places it was more than three kilometres thick: whole mountains disappeared underneath. |

▶ **Torri di ghiaccio** (new `stack`) — «Quanto era spesso il ghiaccio? Tocca e metti una torre Eiffel sopra l'altra.» Each tap adds a tower and reads the total aloud: *una torre, trecentotrenta metri … dieci torri, tremilatrecento metri*. Done: «Dieci torri Eiffel: più di tre chilometri di ghiaccio.» *(practical: numbers, listening)*

| Italiano | English |
| --- | --- |
| Nel resto del mondo faceva più freddo di oggi, ma forse meno di quanto pensi: in media circa sei gradi in meno. Sembra poco, eppure sei gradi bastavano per cambiare tutto. | In the rest of the world it was colder than today, but maybe less than you think: on average about six degrees less. It sounds like very little, yet six degrees were enough to change everything. |
| Più a sud, dove finiva il ghiaccio, non c'erano grandi boschi ma la steppa: chilometri di erba bassa, vento e pochi alberi. D'estate l'erba cresceva in fretta e sulla steppa pascolavano cavalli, bisonti, renne e mammut. D'inverno la neve copriva tutto e la temperatura scendeva molto sotto lo zero. | Further south, where the ice ended, there were no big forests but the steppe: kilometres of short grass, wind and few trees. In summer the grass grew fast and horses, bison, reindeer and mammoths grazed on the steppe. In winter snow covered everything and the temperature fell far below zero. |
| Anche le Alpi erano diverse. I ghiacciai scendevano lungo le valli fino alla pianura: dove oggi c'è il lago di Garda, c'era una lingua di ghiaccio lunga decine di chilometri. Tutto quel ghiaccio, però, doveva venire da qualche parte. | The Alps were different too. Glaciers came down the valleys all the way to the plain: where Lake Garda is today, there was a tongue of ice dozens of kilometres long. All that ice, though, had to come from somewhere. |

💬 **Useful:** «Fa un freddo cane!» — It's freezing! *(when you step outside in January; literally «a dog's cold»)*

🦊 «Six degrees doesn't sound like much. Ask the three kilometres of ice.»

### A2 · Pagina 2 — Il mare si ritira

*Seconda parte · il mare*

| Italiano | English |
| --- | --- |
| Tutto quel ghiaccio veniva dal mare. L'acqua evaporava dagli oceani, cadeva come neve sui continenti e lì restava, anno dopo anno, senza sciogliersi. Così il livello del mare è sceso di circa centoventi metri. | All that ice came from the sea. Water evaporated from the oceans, fell as snow on the continents and stayed there, year after year, without melting. So the sea level dropped by about a hundred and twenty metres. |
| Le coste si sono spostate e sono apparse terre nuove. La Gran Bretagna non era un'isola: dalla Francia ci si arrivava a piedi. Tra la Siberia e l'Alaska c'era un ponte di terra largo centinaia di chilometri, e da lì, più tardi, i primi esseri umani sono arrivati in America. | Coastlines shifted and new lands appeared. Britain wasn't an island: you could walk there from France. Between Siberia and Alaska there was a land bridge hundreds of kilometres wide, and from there, later on, the first humans reached America. |
| E l'Italia? Il nord dell'Adriatico è poco profondo, e quando il mare si è abbassato è diventato una grande pianura, attraversata dal Po. Da Venezia si poteva camminare fino alla Croazia, tra erba, fiumi e paludi. | And Italy? The northern Adriatic is shallow, and when the sea dropped it became a large plain, crossed by the Po. From Venice you could walk all the way to Croatia, through grass, rivers and marshes. |

🦊 (right after the Venice sentence) «There's the answer to my first question: Venice to Croatia, on foot. Bring boots. It's marshy.»

▶ **Abbassa il mare** (new `sealevel`) — a simple drawn map of the Adriatic with Venezia, Trieste, Ancona and the Croatian coast. Button «Abbassa il mare» in three steps: *meno quaranta, meno ottanta, meno centoventi metri*; land grows each time and a dotted path Venezia → Croazia appears at the end. Done: «Meno centoventi metri: da Venezia alla Croazia si va a piedi.»

| Italiano | English |
| --- | --- |
| Su quella pianura vivevano cervi, cavalli e bisonti, e c'erano cacciatori che li seguivano. Oggi quella terra è in fondo al mare. Nel mare del Nord, tra l'Inghilterra e l'Olanda, i pescherecci tirano ancora su con le reti ossa di mammut. Ma come facciamo a sapere quanto faceva freddo, ventimila anni fa? | Deer, horses and bison lived on that plain, and there were hunters who followed them. Today that land is at the bottom of the sea. In the North Sea, between England and the Netherlands, fishing boats still haul up mammoth bones in their nets. But how do we know how cold it was, twenty thousand years ago? |

### A2 · Pagina 3 — Un libro di ghiaccio

*Terza parte · il ghiaccio ricorda*

| Italiano | English |
| --- | --- |
| Una parte della risposta è proprio dentro il ghiaccio. In Antartide gli scienziati scavano pozzi profondi alcuni chilometri e tirano fuori lunghi cilindri di ghiaccio: si chiamano carote. Ogni anno la neve forma un nuovo strato, come la pagina di un libro: più si scende, più si torna indietro nel tempo. | Part of the answer is right inside the ice. In Antarctica scientists drill holes several kilometres deep and pull out long cylinders of ice: they're called cores (in Italian, «carrots»). Every year the snow forms a new layer, like the page of a book: the deeper you go, the further back in time you travel. |

🦊 «Carota. Yes, like the vegetable. Don't put it in a salad.»

| Italiano | English |
| --- | --- |
| Dentro il ghiaccio ci sono anche bollicine d'aria, chiuse lì da migliaia di anni. Studiandole, gli scienziati capiscono com'era l'aria del passato e quanto faceva freddo. Le carote più profonde contengono ghiaccio di più di un milione di anni fa. | Inside the ice there are also tiny air bubbles, sealed in for thousands of years. By studying them, scientists work out what the air of the past was like and how cold it was. The deepest cores contain ice from more than a million years ago. |

▶ **Leggi la carota** (new `icecore`) — a vertical ice core with four bands; tap from the top down, each band is read aloud: *Oggi: fa abbastanza caldo. · Diecimila anni fa: il ghiaccio si scioglieva. · Ventimila anni fa: faceva freddissimo. · Centotrentamila anni fa: faceva caldo, come oggi.* Done: «Freddo, caldo, freddo: il ghiaccio ricorda tutto.» *(practical: imperfetto, listening)*

| Italiano | English |
| --- | --- |
| E che cosa racconta questo libro? Che le ere glaciali vanno e vengono: circa centomila anni di freddo, poi un periodo caldo molto più breve. Il ritmo dipende dal viaggio della Terra intorno al Sole, che cambia lentamente nel corso dei millenni. | And what does this book tell us? That ice ages come and go: about a hundred thousand years of cold, then a much shorter warm period. The rhythm depends on the Earth's journey around the Sun, which changes slowly over thousands of years. |
| L'ultima fase fredda è finita circa dodicimila anni fa. Eppure, per gli scienziati, l'era glaciale non è finita del tutto: ai poli c'è ancora tanto ghiaccio, e noi viviamo in una pausa calda tra due fasi fredde. E nel freddo di ventimila anni fa, sulla steppa, camminava un gigante con il cappotto. | The last cold phase ended about twelve thousand years ago. And yet, for scientists, the ice age isn't completely over: there's still lots of ice at the poles, and we're living in a warm break between two cold phases. And in the cold of twenty thousand years ago, on the steppe, walked a giant wearing a coat. |

### A1 · Pagina 1 — Tanto ghiaccio

Siamo ventimila anni fa. Fa molto freddo: è l'era glaciale. Nel nord dell'Europa c'è tanto ghiaccio. Il ghiaccio copre la Scandinavia, una grande parte della Gran Bretagna e il Canada. In alcuni posti il ghiaccio è alto più di tre chilometri!

▶ **Torri di ghiaccio** (same component; the counter says *una torre, due torri… dieci torri*).

Le montagne sono sotto il ghiaccio. Nel resto del mondo fa più freddo di oggi: in media sei gradi in meno. Sei gradi non sono tanti, ma cambiano tutto.

A sud del ghiaccio c'è la steppa. Nella steppa ci sono tanta erba, tanto vento e pochi alberi. Ci sono anche tanti animali: cavalli, bisonti, renne e mammut. D'inverno c'è la neve e fa freddissimo.

Anche nelle Alpi c'è tanto ghiaccio. Il ghiaccio scende dalle montagne fino alla pianura. Dove oggi c'è il lago di Garda, c'è un grande ghiacciaio.

💬 **Useful:** «Che freddo! Hai una sciarpa?» — It's so cold! Have you got a scarf?

### A1 · Pagina 2 — Dov'è il mare?

Ma da dove viene tutto questo ghiaccio? Viene dal mare! L'acqua del mare va in cielo e cade come neve. La neve resta sulla terra e diventa ghiaccio. Così nel mare c'è meno acqua. Il mare è più basso di oggi: centoventi metri più basso!

Ci sono terre nuove. La Gran Bretagna non è un'isola: dalla Francia si va a piedi. E in Italia? Nel nord dell'Adriatico non c'è il mare. C'è una grande pianura, con l'erba, i fiumi e il Po. Da Venezia alla Croazia si va a piedi!

🦊 «There's the answer to my first question: no sea, just a big plain.»

▶ **Abbassa il mare** (same component).

Nella pianura ci sono cervi, cavalli e bisonti. E ci sono anche uomini e donne: cacciano gli animali. Oggi questa pianura è sotto il mare. Ma come sappiamo tutte queste cose?

### A1 · Pagina 3 — Il libro di ghiaccio

La risposta è nel ghiaccio! In Antartide il ghiaccio è molto vecchio. Gli scienziati fanno un buco profondo e prendono un lungo cilindro di ghiaccio. Si chiama «carota».

🦊 «Yes, carota. Like the vegetable. Don't eat it.»

Ogni anno la neve fa un nuovo strato. Il ghiaccio è come un libro: ogni strato è una pagina. Più giù, il ghiaccio è più vecchio. Nel ghiaccio ci sono piccole bolle d'aria. È aria di tanti anni fa! Gli scienziati studiano l'aria e capiscono se fa caldo o freddo.

▶ **Leggi la carota** (A1 lines: *Oggi fa caldo. · Diecimila anni fa il ghiaccio va via. · Ventimila anni fa c'è tanto ghiaccio. · Centotrentamila anni fa fa caldo.*)

Il ghiaccio racconta una storia: le ere glaciali vanno e vengono. Ci sono tanti anni di freddo, poi pochi anni di caldo. L'ultima era glaciale finisce dodicimila anni fa. Ma ai poli c'è ancora tanto ghiaccio: per gli scienziati, oggi siamo in una pausa calda. E ventimila anni fa, nella steppa, c'è un animale grande grande, con un cappotto di pelo…

### Esercizi · Modulo 1

**A2** (Ripasso)

1. `pickimg` — il ghiaccio 🧊 · la neve ❄️ · il mare 🌊 · l'erba 🌱
2. `lines` — il ghiacciaio, la steppa, la pianura, lo strato, il livello del mare
3. `hearnum` — hear and pick: tre chilometri · sei gradi · centoventi metri · ventimila anni
4. `odd` — la neve, il ghiaccio, il ghiacciaio, *la spiaggia*
5. `transform` (g14) — Oggi il mare è alto → Ventimila anni fa il mare *era* basso; Oggi ci sono boschi → *c'erano* pochi alberi; Oggi l'erba cresce poco → *cresceva* in fretta
6. `gaps` (tap) — «Ventimila anni fa il mare era più \_\_\_. Il nord dell'Adriatico era una \_\_\_. Da Venezia si andava a \_\_\_ fino alla Croazia.» (basso, pianura, piedi + 2 extra)
7. `vocab/translate` ⌨️ — the ice → il ghiaccio; the snow → la neve *(both seen in 1 and 4)*

**A1**

1. `pickimg` — same four
2. `lines` — il ghiacciaio, la pianura, il fiume, la steppa, l'isola
3. `sort` (g08) — c'è / ci sono: una pianura, tanti animali, il ghiaccio, pochi alberi, la neve, i fiumi
4. `odd` — la neve, il ghiaccio, il freddo, *la spiaggia*
5. `hearnum` — tre chilometri · sei gradi · centoventi metri
6. `listenq` — hear «Il mare è più basso di oggi» → «Com'è il mare?» più basso / più alto / uguale
7. `vocab/translate` ⌨️ — il ghiaccio, la neve

**Make it yours** — A2: «Com'era il posto dove vivi, ventimila anni fa?» frames *C'era / c'erano… Faceva… Sulla steppa pascolavano…*; build: «Ventimila anni fa faceva molto freddo.» · A1: «Che tempo fa da te d'inverno?» frames *D'inverno fa… / C'è la neve? / Io porto…*; build: «D'inverno c'è la neve.»

**Per l'Atlante:** «Aria antica» — Nelle bollicine del ghiaccio antartico c'è aria di centinaia di migliaia di anni fa. · Atlas: Antartide / Alto Adriatico, 20.000 anni fa.

**Photos (Commons):** an ice-sheet edge in Greenland (hook); an ice core section (NOAA/USGS, public domain); a map of Europe at the Last Glacial Maximum (for the hook answer). No people.

## Modulo 2 · I mammut

**Hook A2:** «Secondo te, il mammut lanoso era più grande di un elefante africano?» — Molto più grande · Più o meno uguale · Grande come un cavallo. *Answer:* About the same: males reached 3 to 3.5 m at the shoulder, like a big African elephant.

**Hook A1:** «Il mammut è più grande di un elefante?» — Sì, molto più grande · No, è più o meno uguale · È piccolo come un cane. *Answer:* No, about the same size.

**Warm-up:** il pelo, le orecchie, la coda, le zanne, la proboscide. 🦊 intro: «Ciao! Oggi conosciamo un elefante che non aveva mai freddo.»

### A2 · Pagina 1 — Un elefante con il cappotto

*Prima parte · il gigante*

| Italiano | English |
| --- | --- |
| Nei film il mammut è sempre un mostro gigantesco, molto più grande di qualsiasi elefante. In realtà il mammut lanoso, quello dell'ultima era glaciale, era alto più o meno come un elefante africano: i maschi arrivavano a tre metri, tre metri e mezzo, e pesavano circa sei tonnellate. | In films the mammoth is always a gigantic monster, much bigger than any elephant. In reality the woolly mammoth, the one from the last ice age, was about as tall as an African elephant: males reached three metres, three and a half, and weighed about six tonnes. |

🦊 «First question answered: same size, more hair. The films exaggerated.»

| Italiano | English |
| --- | --- |
| La differenza vera era un'altra: il mammut era fatto per il freddo. Aveva un pelo lunghissimo, fino a un metro, e sotto un secondo strato di pelo più corto e morbido, come una lana. Sotto la pelle c'era uno strato di grasso spesso fino a otto centimetri. | The real difference was something else: the mammoth was built for the cold. It had very long hair, up to a metre, and underneath a second layer of shorter, softer hair, like wool. Under the skin there was a layer of fat up to eight centimetres thick. |

▶ **Vesti il mammut** (new `dressup`) — a bare elephant outline; tap four labels and each one changes the drawing and is read aloud as a comparison: *il pelo: più lungo · le orecchie: più piccole · la coda: più corta · il grasso: più spesso*. Done: «Ecco un mammut: un elefante pronto per l'inverno.» *(practical: vocabulary + comparatives)*

| Italiano | English |
| --- | --- |
| Anche le orecchie erano diverse: piccole, lunghe solo una trentina di centimetri, mentre quelle di un elefante africano possono superare il metro e mezzo. Orecchie piccole e coda corta volevano dire meno pelle esposta al vento, e quindi meno calore perso. | The ears were different too: small, only about thirty centimetres long, while an African elephant's can be more than a metre and a half. Small ears and a short tail meant less skin exposed to the wind, and so less heat lost. |
| E le zanne? Erano lunghe e curve, a volte quasi quattro metri. Il mammut le usava per lottare e, probabilmente, per spostare la neve e trovare l'erba sotto. Ma per capire davvero un mammut, bisogna guardarlo in bocca. | And the tusks? They were long and curved, sometimes almost four metres. The mammoth used them to fight and, probably, to push snow aside and find the grass underneath. But to really understand a mammoth, you have to look in its mouth. |

### A2 · Pagina 2 — Sei dentiere

*Seconda parte · i denti*

| Italiano | English |
| --- | --- |
| Un mammut passava quasi tutta la giornata a mangiare. Erba, fiori, rametti, muschio: un adulto ne mangiava più di cento chili al giorno. Per masticare tutto questo servivano denti speciali. | A mammoth spent almost the whole day eating. Grass, flowers, twigs, moss: an adult ate more than a hundred kilos of it a day. Chewing all that took special teeth. |
| In bocca il mammut aveva solo quattro grandi molari, uno per lato, sopra e sotto. Ogni molare era grande più o meno come una scarpa, e la superficie era piena di creste di smalto, come una grattugia. | In its mouth the mammoth had only four big molars, one on each side, top and bottom. Each molar was roughly the size of a shoe, and its surface was covered in ridges of enamel, like a grater. |

▶ **Il nastro dei denti** (new `teethbelt`) — a jaw seen from the side; tap «Avanti di dieci anni» and the worn molar drops out at the front while a new one slides in from the back. The counter reads the ordinal aloud: *il primo, il secondo … il sesto molare*. After the sixth: «Non ne arrivano altri.» *(practical: ordinal numbers)*

| Italiano | English |
| --- | --- |
| Con tutta quell'erba, però, i denti si consumavano. Il mammut aveva una soluzione: quando un molare era consumato, ne arrivava uno nuovo da dietro e spingeva fuori quello vecchio. Succedeva sei volte nella vita. Dopo il sesto non ce n'erano altri, e un mammut molto vecchio poteva morire di fame. | With all that grass, though, the teeth wore down. The mammoth had a solution: when a molar was worn out, a new one came in from behind and pushed the old one out. It happened six times in a lifetime. After the sixth there were no more, and a very old mammoth could starve. |
| Gli scienziati leggono i denti e le zanne come gli anelli di un albero: dicono quanti anni aveva l'animale e che cosa mangiava. E qualche volta, nel terreno gelato della Siberia, non si trovano solo i denti, ma il mammut intero. | Scientists read teeth and tusks like the rings of a tree: they tell how old the animal was and what it ate. And sometimes, in the frozen ground of Siberia, they don't find just the teeth, but the whole mammoth. |

🦊 «Six sets of teeth. Somewhere, a dentist is weeping with joy.»

### A2 · Pagina 3 — La piccola nel fango

*Terza parte · Lyuba*

| Italiano | English |
| --- | --- |
| Nel maggio del 2007, sulla riva di un fiume della penisola di Jamal, in Siberia, un pastore di renne ha visto qualcosa di strano nel fango. Era un cucciolo di mammut, intero, con la pelle e la proboscide. Gli scienziati l'hanno chiamata Lyuba, come la moglie del pastore. | In May 2007, on the bank of a river on the Yamal peninsula, in Siberia, a reindeer herder saw something strange in the mud. It was a baby mammoth, whole, with its skin and trunk. Scientists named her Lyuba, after the herder's wife. |
| Era una femmina di circa un mese, grande come un cane grosso. È morta circa quarantaduemila anni fa: probabilmente è caduta nel fango vicino al fiume e non è più riuscita a uscire. Il fango e poi il gelo l'hanno conservata quasi perfettamente. | She was a female about a month old, the size of a big dog. She died about forty-two thousand years ago: she probably fell into the mud near the river and couldn't get out again. The mud and then the frost preserved her almost perfectly. |

▶ **Lyuba da vicino** (`hotspots` on the photo) — tap 1–4: *la proboscide · l'orecchio · la zampa · la gobba*. *(practical: body vocabulary)*

| Italiano | English |
| --- | --- |
| Nella pancia gli scienziati hanno trovato ancora il latte della mamma. Dietro il collo aveva una piccola gobba di grasso: una riserva di energia per i giorni più freddi. Studiando i suoi denti, hanno capito anche quando era nata: in primavera. | In her stomach scientists still found her mother's milk. Behind her neck she had a little hump of fat: an energy store for the coldest days. By studying her teeth, they also worked out when she had been born: in spring. |
| Oggi Lyuba è il mammut meglio conservato del mondo, ed è stata esposta nei musei di mezzo mondo, da Chicago a Londra. Ma prima di arrivare in un museo, ha rischiato di sparire per sempre. | Today Lyuba is the best-preserved mammoth in the world, and she has been shown in museums across half the world, from Chicago to London. But before she reached a museum, she nearly vanished for good. |

**Read more · «Il mammut scomparso»** (A2, ≈150 words)

| Italiano | English |
| --- | --- |
| Il pastore non ha toccato il cucciolo: sapeva che era una scoperta importante. È andato fino al villaggio più vicino a chiamare il direttore del museo. Ma quando sono tornati insieme, in elicottero, il mammut non c'era più. Qualcuno l'aveva portato via. Il pastore ha fatto qualche domanda e ha scoperto la verità: un suo cugino aveva preso il mammut e l'aveva venduto al proprietario di un negozio. Il prezzo? Due motoslitte e il cibo per un anno. I due sono partiti subito in motoslitta e hanno trovato Lyuba appoggiata al muro del negozio, tra la gente che le faceva le foto con il telefonino. Nel frattempo dei cani randagi le avevano mangiato la coda e un orecchio. Con l'aiuto della polizia sono riusciti a riprenderla. Il resto del corpo, per fortuna, era intatto. Così il mammut più famoso del mondo ha perso un orecchio, ma ha trovato una casa. | The herder didn't touch the calf: he knew it was an important find. He went all the way to the nearest village to call the museum director. But when they came back together, by helicopter, the mammoth was gone. Someone had taken it. The herder asked around and found out the truth: a cousin of his had taken the mammoth and sold it to a shop owner. The price? Two snowmobiles and a year's food. The two set off at once by snowmobile and found Lyuba propped against the shop wall, among people taking photos of her on their phones. Meanwhile stray dogs had eaten her tail and one ear. With the police's help they managed to get her back. The rest of the body, luckily, was intact. So the world's most famous mammoth lost an ear, but found a home. |

### A1 · Pagina 1 — Un elefante con il cappotto

Questo è il mammut lanoso. Vive nell'era glaciale, nella steppa. È un parente dell'elefante. Nei film il mammut è enorme, ma in realtà è alto più o meno come un elefante africano: circa tre metri. Pesa circa sei tonnellate.

🦊 «There's the answer: same size as an African elephant. Hairier, though.»

Il mammut ha un pelo lungo, fino a un metro. Sotto ha anche un pelo corto e morbido, come la lana. Sotto la pelle c'è il grasso. Così il mammut non ha freddo.

▶ **Vesti il mammut** (A1 labels, adjectives: *il pelo lungo · le orecchie piccole · la coda corta · le zanne lunghe*)

Le orecchie del mammut sono piccole e la coda è corta. Perché? Con le orecchie piccole e la coda corta, il mammut perde meno calore. Il mammut ha anche due zanne lunghe e curve. Con le zanne sposta la neve e cerca l'erba.

### A1 · Pagina 2 — I denti del mammut

Il mammut mangia tutto il giorno. Mangia erba, fiori e piccoli rami: più di cento chili al giorno! Per mangiare, ha bisogno di denti forti. In bocca ha solo quattro grandi denti. Ogni dente è grande come una scarpa.

▶ **Il nastro dei denti** (same; *primo, secondo… sesto*)

Ma l'erba consuma i denti. Quando un dente è vecchio, arriva un dente nuovo da dietro. Succede sei volte nella vita del mammut. I denti raccontano tante cose: quanti anni ha il mammut e che cosa mangia. In Siberia, a volte, gli scienziati trovano anche un mammut intero nella terra gelata.

🦊 «Six sets of teeth. Lucky mammoth.»

### A1 · Pagina 3 — Lyuba

Nel 2007, in Siberia, un pastore di renne cammina vicino a un fiume. Nel fango vede un piccolo mammut. È intero: ha la pelle, la proboscide, le orecchie. È una femmina. Si chiama Lyuba, come la moglie del pastore. Lyuba è piccola: è grande come un cane. Ha solo un mese.

▶ **Lyuba da vicino** (same hotspots)

Lyuba muore quarantaduemila anni fa. Forse cade nel fango vicino al fiume. Il fango e il freddo conservano il suo corpo. Nella sua pancia c'è ancora il latte della mamma! Oggi Lyuba è il mammut più famoso del mondo. Va nei musei di tante città, da Chicago a Londra. Ma prima del museo, Lyuba ha una brutta avventura…

**Read more · «Dov'è Lyuba?»** (A1): Il pastore non tocca il mammut. Va a chiamare il direttore del museo. Ma quando tornano, Lyuba non c'è più! Dov'è? Un cugino del pastore prende il mammut e lo vende a un negozio. Il prezzo? Due motoslitte e cibo per un anno! Il pastore va al negozio. Lyuba è lì, davanti al negozio, e le persone fanno foto con il telefono. Ma ci sono anche dei cani: mangiano la coda e un orecchio di Lyuba! Con l'aiuto della polizia, il pastore riprende il mammut. Oggi Lyuba è al sicuro, in un museo.

### Fox chat · Modulo 2

**A2** (g19; the fox is at the museum)

1. 🦊 «Sono al museo davanti a un mammut. È più alto di un elefante?» → You: «No, è alto **come** un elefante africano.» *(di → «‘Alto di’ un elefante? Così non si dice.» · che → «‘Alto che’? Prova un'altra parola.»)*
2. 🦊 «Però ha le orecchie piccolissime. Perché?» → You: «Così perde meno **calore**.» *(denti → «Perde i denti? Solo sei volte nella vita.» · latte → «Il latte? Quello era nella pancia di Lyuba.»)*
3. 🦊 «Qui c'è scritto che mangiava più di cento chili al giorno. Mi è venuta fame. Pranziamo?» → You: «Sì, ma niente **erba**, per favore.» *(zanne → «Zanne al ristorante? Non le servono.» · neve → «La neve è gratis, ma non riempie.»)*

End: «Niente erba. Una pizza, e i nostri denti bastano.»

**A1** (g05)

1. 🦊 «Guarda, un mammut! Com'è il suo pelo?» → You: «È **lungo** e marrone.» *(lunga → «Pelo è maschile.» · lunghi → «Un pelo, singolare.»)*
2. 🦊 «E le orecchie? Sono grandi?» → You: «No, sono **piccole**.» *(piccolo · piccola → «Orecchie: femminile, plurale.»)*
3. 🦊 «E la coda?» → You: «È molto **corta**.» *(corto → «Coda è femminile.» · corti → «Una coda sola.»)*

End: «Pelo lungo, orecchie piccole, coda corta: perfetto per l'inverno.»

### Esercizi · Modulo 2

**A2**

1. `pickimg` — il dente 🦷 · l'orecchio 👂 · il latte 🥛 · l'erba 🌿
2. `lines` — le zanne, la proboscide, il pelo, l'orecchio, il dente
3. `bigger` (g19, «più / meno / come») — il mammut e l'elefante: altezza (come), orecchie (più piccole), pelo (più lungo), coda (più corta)
4. `orderpics` (listening) — Lyuba: nasce in primavera → cade nel fango → il gelo la conserva → arriva al museo
5. `odd` — il pelo, la lana, il grasso, *la grattugia*
6. `chat` — fox chat above
7. `build` — «Il mammut era alto come un elefante.»
8. `vocab/translate` ⌨️ — the tooth → il dente; the ear → l'orecchio *(seen in 1 and 2)*

**A1**

1. `pickimg` — same four
2. `lines` — le zanne, la proboscide, il pelo, l'orecchio, il dente
3. `sort` (g05) — lungo / lunga / lunghi / lunghe with il pelo, la coda, i denti, le zanne
4. `odd` — la coda, l'orecchio, la proboscide, *la scarpa*
5. `listenq` — hear «Lyuba ha solo un mese» → «Quanti anni ha Lyuba?» un mese / un anno / dieci anni
6. `chat` — fox chat above
7. `vocab/translate` ⌨️ — il dente, l'orecchio

**Make it yours** — A2: «Confronta il mammut con un animale che conosci.» frames *Il mio gatto è più… di / Ha le orecchie più… / È alto come…*; build: «Le orecchie del mammut erano più piccole.» · A1: «Descrivi un animale.» *Ha il pelo… / Le orecchie sono… / La coda è…*; build: «Il mammut ha il pelo lungo.»

**Per l'Atlante:** «Il latte di Lyuba» — Nella pancia di Lyuba, morta quarantaduemila anni fa, c'era ancora il latte della mamma. · Atlas: Penisola di Jamal, Siberia · 42.000 anni fa.

**Photos (Commons):** the life-size woolly mammoth model at the Royal BC Museum (CC BY 2.0, hook + Vesti il mammut reference); a woolly mammoth molar; Lyuba on display (for the hotspots). No visitors in frame.

## Modulo 3 · La tigre dai denti a sciabola

**Hook A2:** «Secondo te, la tigre dai denti a sciabola era una tigre?» — Sì, una tigre con i denti lunghi · No, era un altro felino · No, era un orso. *Answer:* No: it was a cat, but on a branch of its own, no closer to the tiger than to a house cat.

**Hook A1:** «La tigre dai denti a sciabola è una tigre?» — same options in the present. *Answer:* No: it's a cat, but not a tiger.

**Warm-up:** il dente, la bocca, il gatto, la trappola, il catrame. 🦊 intro: «Ciao! Oggi incontriamo un gatto che non faresti mai salire sul divano.»

### A2 · Pagina 1 — Non chiamatela tigre

*Prima parte · il nome*

| Italiano | English |
| --- | --- |
| Si chiama smilodonte, ma quasi tutti lo conoscono come «la tigre dai denti a sciabola». È un bel nome, ma è sbagliato due volte. Prima di tutto, lo smilodonte non era una tigre. Era un felino, questo sì, ma faceva parte di un ramo della famiglia dei gatti che si è staccato milioni di anni fa. Era parente della tigre tanto quanto del gatto di casa: cioè poco. | It's called Smilodon, but almost everyone knows it as «the sabre-toothed tiger». It's a nice name, but it's wrong twice over. First of all, Smilodon wasn't a tiger. It was a cat, yes, but it belonged to a branch of the cat family that split off millions of years ago. It was as closely related to the tiger as to the house cat: that is, not very. |

🦊 «That answers my first question: not a tiger. Not even a close cousin.»

▶ **Il nome giusto?** (new `nametags`) — the name split into three cards: *tigre · denti · a sciabola*. Tap each to flip: «Tigre? No: non era una tigre.» · «Denti? Sì: due canini lunghissimi.» · «A sciabola? Sì: piatti e curvi, come la lama di una sciabola.» Done: «Due parole giuste su tre.»

| Italiano | English |
| --- | --- |
| E poi le tigri vivono in Asia, mentre lo smilodonte viveva in America, dagli Stati Uniti all'Argentina. In Europa, nello stesso periodo, c'era un suo lontano cugino con i denti più corti: l'omoterio. | And then tigers live in Asia, whereas Smilodon lived in the Americas, from the United States to Argentina. In Europe, at the same time, there was a distant cousin of its with shorter teeth: Homotherium. |
| Il corpo era quello di un leone molto robusto, con le zampe davanti fortissime e la coda corta. Le specie più grandi pesavano fino a quattrocento chili. Ma la cosa più impressionante, naturalmente, erano i denti. | The body was like a very sturdy lion's, with hugely strong front legs and a short tail. The largest species weighed up to four hundred kilos. But the most striking thing, of course, was the teeth. |

### A2 · Pagina 2 — Una bocca a centoventi gradi

*Seconda parte · i denti*

| Italiano | English |
| --- | --- |
| I due canini superiori dello smilodonte erano lunghi quasi venti centimetri, piatti e curvi come la lama di una sciabola. Erano armi terribili, ma anche delicate: contro un osso potevano rompersi. Per usarli, lo smilodonte doveva aprire la bocca moltissimo: la mandibola si apriva fino a circa centoventi gradi, quasi il doppio di quella di un leone. | Smilodon's two upper canines were almost twenty centimetres long, flat and curved like the blade of a sabre. They were terrible weapons, but delicate too: against a bone they could break. To use them, Smilodon had to open its mouth extremely wide: its jaw opened to about a hundred and twenty degrees, almost twice as far as a lion's. |

▶ **Apri la bocca** (new `gape`) — drag the lower jaw of a drawn skull. At 65° a marker reads «sessantacinque gradi: un leone»; keep going to 120°: «centoventi gradi: lo smilodonte». Done: «Adesso i denti passano.» *(practical: numbers, listening)*

| Italiano | English |
| --- | --- |
| Come cacciava? Probabilmente si nascondeva tra gli alberi e aspettava. Quando passava un bisonte o un cavallo, saltava fuori, lo afferrava con le zampe davanti e lo teneva fermo. Solo allora usava i denti, con un morso preciso alla gola. Non era un corridore: era un lottatore. | How did it hunt? It probably hid among the trees and waited. When a bison or a horse came by, it leapt out, grabbed it with its front legs and held it still. Only then did it use its teeth, with a precise bite to the throat. It wasn't a runner: it was a wrestler. |
| Sappiamo tante cose sullo smilodonte grazie a un posto molto strano, nel mezzo di una grande città americana. | We know a lot about Smilodon thanks to a very strange place, in the middle of a big American city. |

🦊 «Open wide. Wider. No, wider than that.»

### A2 · Pagina 3 — La trappola di catrame

*Terza parte · La Brea*

| Italiano | English |
| --- | --- |
| A Los Angeles, tra i palazzi e i musei, ci sono delle pozze di catrame naturale: si chiamano La Brea. Il catrame esce dal terreno da decine di migliaia di anni; è nero, appiccicoso e spesso è nascosto sotto l'acqua o le foglie. | In Los Angeles, among the buildings and museums, there are pools of natural tar: they're called La Brea. Tar has been seeping out of the ground for tens of thousands of years; it's black, sticky and often hidden under water or leaves. |
| Un giorno di ventimila anni fa, un bisonte è entrato in una pozza per bere ed è rimasto incollato. Più si muoveva, più affondava. I suoi lamenti hanno attirato uno smilodonte, che vedeva un pranzo facile… ed è rimasto incollato anche lui. Scene così si sono ripetute per migliaia di anni. | One day twenty thousand years ago, a bison walked into a pool to drink and got stuck. The more it moved, the deeper it sank. Its cries drew in a Smilodon, which saw an easy lunch… and got stuck too. Scenes like this happened again and again for thousands of years. |

▶ **La trappola** (new `trap`) — four tap-to-play panels, each read aloud and each mixing the two past tenses: *Il bisonte aveva sete ed è entrato nella pozza. · Era incollato e gridava. · È arrivato lo smilodonte. · Anche lui è rimasto lì.* Done: «Per questo a La Brea ci sono più predatori che prede.» *(practical: imperfetto / passato prossimo, listening)*

| Italiano | English |
| --- | --- |
| Per questo a La Brea i predatori sono più numerosi delle loro prede. Gli scienziati hanno trovato le ossa di più di duemila smilodonti: è la collezione più grande del mondo. E quelle ossa raccontano una storia sorprendente. | That's why at La Brea there are more predators than prey. Scientists have found the bones of more than two thousand Smilodons: it's the largest collection in the world. And those bones tell a surprising story. |
| Alcuni smilodonti avevano ferite gravi: ossa rotte e poi guarite. Un animale ferito non poteva cacciare per settimane: come ha fatto a sopravvivere? Forse il gruppo lo aiutava e divideva il cibo con lui. Forse, insomma, la «tigre» non era un animale solitario come le tigri. | Some Smilodons had serious injuries: bones that had broken and then healed. An injured animal couldn't hunt for weeks: how did it survive? Maybe the group helped it and shared food with it. Maybe, in short, the «tiger» wasn't a solitary animal like tigers are. |

**Read more · «Il catrame bolle ancora»** (A2, ≈170 words)

| Italiano | English |
| --- | --- |
| Le pozze di La Brea non sono solo un ricordo del passato: il catrame esce ancora oggi e ogni tanto forma grosse bolle che scoppiano piano. Per migliaia di anni i popoli nativi della zona lo hanno usato come colla e per rendere impermeabili le canoe; poi gli spagnoli lo hanno usato per i tetti delle case. Il nome, del resto, è spagnolo: «la brea» vuol dire «il catrame». Così, quando gli americani dicono «La Brea Tar Pits», dicono in pratica «le pozze di catrame del catrame». Nel 2006, mentre costruivano un parcheggio sotterraneo per il museo d'arte vicino, gli operai hanno trovato altri sedici depositi di fossili. Per non fermare i lavori, li hanno chiusi in ventitré grandi casse di legno e li hanno spostati con una gru. Tra i resti c'era un mammut quasi completo, che i paleontologi hanno chiamato Zed. Ancora oggi i visitatori possono guardare, dietro un vetro, gli scienziati che aprono quelle casse. E ogni tanto un insetto o un uccellino resta incollato al catrame: la trappola funziona ancora. | The La Brea pools aren't just a memory of the past: tar still seeps out today and now and then forms big bubbles that slowly pop. For thousands of years the region's Native peoples used it as glue and to waterproof canoes; then the Spanish used it for roofs. The name, after all, is Spanish: «la brea» means «the tar». So when Americans say «La Brea Tar Pits», they're more or less saying «the tar tar pits». In 2006, while building an underground car park for the art museum next door, workers found sixteen more fossil deposits. So as not to stop the work, they boxed them up in twenty-three huge wooden crates and moved them with a crane. Among the remains was an almost complete mammoth, which palaeontologists named Zed. Visitors can still watch, behind glass, as scientists open those crates. And now and then an insect or a small bird gets stuck in the tar: the trap still works. |

### A1 · Pagina 1 — Non è una tigre!

Questo animale si chiama smilodonte. Molte persone lo chiamano «la tigre dai denti a sciabola». Ma è una tigre? No! È un felino, come il gatto, ma non è una tigre.

🦊 «First question answered: not a tiger.»

▶ **Il nome giusto?** (same cards, A1 lines: «Tigre? No!» · «Denti? Sì!» · «Sciabola? Sì: sono curvi come una sciabola.»)

Le tigri vivono in Asia. Lo smilodonte vive in America, nell'era glaciale. È grande come un leone, ma è più robusto. Ha le zampe davanti molto forti e la coda corta. Pesa fino a quattrocento chili. Ma la cosa più famosa sono i denti.

### A1 · Pagina 2 — Due denti lunghissimi

Lo smilodonte ha due denti molto lunghi: quasi venti centimetri! Sono piatti e curvi, come una sciabola. Sono forti, ma contro un osso si possono rompere. Per usare i denti, lo smilodonte apre la bocca molto, molto grande. Un leone apre la bocca a sessantacinque gradi. Lo smilodonte la apre a centoventi gradi!

▶ **Apri la bocca** (same)

Come caccia lo smilodonte? Aspetta tra gli alberi. Quando arriva un bisonte, salta fuori. Prende il bisonte con le zampe e lo tiene fermo. Poi usa i denti. Lo smilodonte non corre molto: è un lottatore. Oggi sappiamo tante cose sullo smilodonte grazie a un posto speciale, in America.

🦊 «Open wide. Wider. That's a hundred and twenty.»

### A1 · Pagina 3 — La trappola nera

A Los Angeles c'è un posto strano: La Brea. Lì il catrame esce dalla terra. Il catrame è nero e appiccicoso. Nell'era glaciale, un bisonte entra nel catrame per bere. Non può più uscire! Il bisonte grida. Arriva uno smilodonte: vede un pranzo facile. Ma anche lo smilodonte resta nel catrame!

▶ **La trappola** (A1 panels: *Il bisonte entra nel catrame. · Non può uscire. · Arriva lo smilodonte. · Anche lo smilodonte resta lì.*)

A La Brea gli scienziati trovano le ossa di più di duemila smilodonti. Alcuni smilodonti hanno le ossa rotte, ma guarite. Un animale ferito non può cacciare. Chi gli porta il cibo? Forse il suo gruppo! Forse lo smilodonte non vive da solo, come la tigre, ma in gruppo.

**Read more · «Il catrame c'è ancora»** (A1): A La Brea il catrame esce ancora oggi. A volte fa grandi bolle. Tanti anni fa i nativi americani lo usano come colla, anche per le barche. «Brea» in spagnolo vuol dire «catrame». Nel 2006, vicino a La Brea, gli operai costruiscono un parcheggio. Sotto la terra trovano tantissimi fossili! Mettono i fossili in ventitré grandi casse di legno. In una cassa c'è un mammut quasi intero: si chiama Zed. Ancora oggi le persone guardano gli scienziati al lavoro, dietro un vetro. E a volte un piccolo insetto resta nel catrame: la trappola funziona ancora!

### Esercizi · Modulo 3

**A2**

1. `pickimg` — la bocca 👄 · l'osso 🦴 · il gatto 🐈 · l'albero 🌳
2. `lines` — la sciabola, il catrame, la trappola, la preda, la zampa
3. `hearnum` — quasi venti centimetri · centoventi gradi · più di duemila · quattrocento chili
4. `then` (g15) — scene or event? «Il bisonte *beveva* / *ha bevuto* quando *è arrivato* / *arrivava* lo smilodonte», three items
5. `orderpics` (listening) — the trap: bisonte beve → resta incollato → arriva lo smilodonte → resta incollato anche lui
6. `odd` — il bisonte, il cavallo, il mammut, *il catrame*
7. `gaps` (tap) — «A La Brea c'è il \_\_\_ . Un bisonte è entrato per \_\_\_ ed è rimasto \_\_\_ . È arrivato uno \_\_\_ .» (catrame, bere, incollato, smilodonte + 2 extra)
8. `vocab/translate` ⌨️ — the mouth → la bocca; the bone → l'osso *(seen in 1 and 4/7)*

**A1**

1. `pickimg` — same four
2. `lines` — il dente, la bocca, la zampa, la coda, il catrame
3. `hearnum` (g42) — venti · sessantacinque · centoventi · quattrocento · duemila
4. `truefalse` — Lo smilodonte è una tigre (F) · Vive in America (V) · Ha la coda lunga (F) · Apre la bocca a centoventi gradi (V)
5. `odd` — il bisonte, il cavallo, il leone, *il catrame*
6. `listenq` — hear «Il bisonte entra nel catrame per bere» → «Perché entra?» per bere / per dormire / per giocare
7. `vocab/translate` ⌨️ — la bocca, il dente *(dente is also from module 2)*

**Make it yours** — A2: «Racconta un piccolo incidente: che cosa facevi quando è successo?» frames *Camminavo / Bevevo un caffè… quando è arrivato / è caduto…*; build: «Il bisonte beveva quando è arrivato lo smilodonte.» · A1: «Il tuo animale preferito: com'è? Quanto pesa?» *È lungo … centimetri / Pesa … chili / Ha … denti*; build: «Lo smilodonte pesa quattrocento chili.»

**Per l'Atlante:** «Il fossile della California» — Lo smilodonte è il fossile ufficiale dello stato della California. · Atlas: Los Angeles · 50.000–10.000 anni fa.

**Photos (Commons):** a Smilodon fatalis skeleton or skull from La Brea (for the hook and the jaw); the La Brea lake pit with the life-size mammoth statues (no visitors in frame).

## Modulo 4 · I cacciatori dell'era glaciale

**Hook A2:** «Secondo te, dove non c'erano alberi, con che cosa costruivano le case i cacciatori?» — Con le ossa di mammut · Con il ghiaccio · Con le pietre. *Answer:* With mammoth bones, probably covered with skins.

**Hook A1:** «Nella steppa non ci sono alberi. Con che cosa fanno le case i cacciatori?» — same options. *Answer:* With mammoth bones.

**Warm-up:** la casa, l'osso, l'ago, il fuoco, il colore. 🦊 intro: «Ciao! Oggi conosciamo i nostri antenati più freddolosi.»

### A2 · Pagina 1 — Una casa di ossa

*Prima parte · la casa*

| Italiano | English |
| --- | --- |
| Gli esseri umani come noi sono arrivati in Europa circa quarantacinquemila anni fa, in piena era glaciale. Vivevano di caccia e raccolta, e si spostavano seguendo le mandrie di renne, cavalli e bisonti. D'inverno, però, serviva un riparo. Nelle valli c'erano grotte e rocce sporgenti, ma sulle grandi pianure dell'Europa dell'est non c'erano né grotte né alberi. Come si costruisce una casa senza legno? | Humans like us reached Europe about forty-five thousand years ago, in the middle of the ice age. They lived by hunting and gathering, and moved around following the herds of reindeer, horses and bison. In winter, though, they needed shelter. In the valleys there were caves and rock overhangs, but on the great plains of Eastern Europe there were neither caves nor trees. How do you build a house without wood? |
| A Mezhyrich, in Ucraina, nel 1965 un contadino che allargava la sua cantina ha trovato una mandibola di mammut. Sotto c'erano i resti di quattro capanne rotonde, costruite quasi solo con ossa di mammut. | At Mezhyrich, in Ukraine, in 1965 a farmer who was enlarging his cellar found a mammoth jawbone. Underneath were the remains of four round huts, built almost entirely of mammoth bones. |

🦊 «There's the answer to my first question: no trees, so mammoth bones. Ice Age recycling.»

▶ **Costruisci la capanna** (new `hut`) — tap the pieces in order and the hut rises: *1 le mandibole, in cerchio · 2 le ossa lunghe, per le pareti · 3 le zanne, per la porta · 4 le pelli, per il tetto*. Wrong order: «Prima la base!» Done: «Ecco una capanna di ossa: solida, calda e un po' strana.» *(practical: vocabulary)*

| Italiano | English |
| --- | --- |
| Alla base mettevano decine di mandibole, una sopra l'altra; poi ossa lunghe e zanne, e sopra, probabilmente, delle pelli. Non tutte le ossa venivano da mammut cacciati: molte, forse, erano raccolte da animali morti da tempo. Dentro e intorno alle capanne c'erano focolari, buche piene di ossa e attrezzi di pietra. Secondo le analisi più recenti, sono state usate circa diciottomila anni fa, nel periodo più freddo dell'era glaciale. | At the base they put dozens of jawbones, one on top of another; then long bones and tusks, and on top, probably, skins. Not all the bones came from hunted mammoths: many, perhaps, were collected from animals long dead. In and around the huts there were hearths, pits full of bones and stone tools. According to the latest analyses, they were used about eighteen thousand years ago, in the coldest period of the ice age. |

### A2 · Pagina 2 — Ago e filo

*Seconda parte · gli attrezzi*

| Italiano | English |
| --- | --- |
| A meno venti gradi, i vestiti non sono un dettaglio. I cacciatori avevano bisogno di vestiti caldi, ma anche aderenti, che non facevano entrare il vento. Per questo una delle invenzioni più importanti dell'era glaciale è piccolissima: l'ago con la cruna. I più antichi, trovati in Siberia, hanno circa quarantamila anni; in Europa sono comparsi più tardi, circa ventiseimila anni fa. | At minus twenty degrees, clothes are not a detail. The hunters needed warm clothes, but close-fitting ones too, that kept the wind out. That's why one of the most important inventions of the ice age is tiny: the eyed needle. The oldest, found in Siberia, are about forty thousand years old; in Europe they appeared later, about twenty-six thousand years ago. |

▶ **Fai un ago** (new `craft`) — four steps given as orders; tap the right verb each time and the bone changes: *Prendi un osso. · Taglia una scheggia. · Leviga la punta. · Fai un buco: la cruna.* Done: «Ecco un ago. Adesso ci vuole il filo.» *(practical: imperativo)*

| Italiano | English |
| --- | --- |
| Erano d'osso, lunghi pochi centimetri, con un piccolo buco per il filo, fatto di tendini o di fibre vegetali. Con ago e filo si potevano cucire pelli di renna e di volpe in giacche, pantaloni, stivali e cappucci. | They were made of bone, a few centimetres long, with a small hole for the thread, made of sinew or plant fibres. With needle and thread you could sew reindeer and fox skins into jackets, trousers, boots and hoods. |

🦊 «Fox skins. Let's not dwell on that.»

| Italiano | English |
| --- | --- |
| L'altra grande invenzione serviva per la caccia: il propulsore. Era un bastone con un gancio in fondo: si appoggiava la lancia al gancio e la si lanciava con tutto il braccio, come una leva. Così la lancia andava molto più lontano e più veloce. Alcuni propulsori erano piccole opere d'arte, con animali scolpiti. E l'arte, per questi cacciatori, era una cosa seria. | The other great invention was for hunting: the spear-thrower. It was a stick with a hook at the end: you rested the spear against the hook and threw it with your whole arm, like a lever. That way the spear went much further and faster. Some spear-throwers were little works of art, with carved animals. And art, for these hunters, was serious business. |

### A2 · Pagina 3 — I colori della grotta

*Terza parte · l'arte*

| Italiano | English |
| --- | --- |
| Nel 1940, in Francia, quattro ragazzi si sono calati in una buca su una collina vicino a Lascaux. Dentro hanno trovato centinaia di animali dipinti: cavalli, cervi, bisonti, tori enormi. Avevano circa diciassettemila anni. | In 1940, in France, four boys climbed down into a hole on a hillside near Lascaux. Inside they found hundreds of painted animals: horses, deer, bison, enormous bulls. They were about seventeen thousand years old. |
| Come lavoravano i pittori dell'era glaciale? Il rosso e il giallo venivano dall'ocra, una terra colorata; il nero dal carbone di legna o da un minerale scuro. Macinavano i colori, li mescolavano con acqua o grasso e li stendevano con le dita, con pennelli di pelo, o soffiandoli con la bocca. | How did ice age painters work? Red and yellow came from ochre, a coloured earth; black from charcoal or a dark mineral. They ground the colours, mixed them with water or fat and spread them with their fingers, with hair brushes, or by blowing them with their mouths. |

▶ **Dipingi il cavallo** (new `paint`) — an outline horse and three pots: *ocra rossa · ocra gialla · carbone*. Tap a pot, then a part; each choice is read aloud: «Il corpo è rosso: ci vuole l'ocra.» · «La criniera è nera: ci vuole il carbone.» Done: «Un cavallo di diciassettemila anni fa, fresco di colore.» *(practical: colours, vocabulary)*

| Italiano | English |
| --- | --- |
| Lavoravano al buio, con piccole lampade di pietra piene di grasso animale, e usavano spesso le forme della roccia: una sporgenza diventava la pancia di un bisonte, una crepa la schiena di un cavallo. Anche in Italia ci sono grotte così: a Levanzo, una piccola isola vicino alla Sicilia, ci sono cervi e buoi selvatici incisi nella roccia circa undicimila anni fa. | They worked in the dark, with small stone lamps full of animal fat, and often used the shapes of the rock: a bulge became a bison's belly, a crack a horse's back. There are caves like this in Italy too: on Levanzo, a small island off Sicily, there are deer and wild cattle carved into the rock about eleven thousand years ago. |
| Perché dipingevano? Nessuno lo sa con certezza: forse per la caccia, forse per raccontare storie, forse per qualche rito. Una cosa però è sicura: molti degli animali sulle pareti oggi non esistono più. | Why did they paint? Nobody knows for sure: perhaps for hunting, perhaps to tell stories, perhaps for some ritual. One thing is certain, though: many of the animals on the walls no longer exist today. |

### A1 · Pagina 1 — Una casa di ossa

Quarantacinquemila anni fa arrivano in Europa uomini e donne come noi. È l'era glaciale e fa molto freddo. Questi uomini e queste donne sono cacciatori. Seguono gli animali: renne, cavalli e bisonti. D'inverno hanno bisogno di una casa. Ma nella steppa non ci sono alberi e non c'è legno. Come fanno?

In Ucraina gli archeologi trovano delle capanne rotonde fatte di ossa di mammut!

🦊 «There's your answer: mammoth bones. No trees? No problem.»

▶ **Costruisci la capanna** (same; A1 labels *le mandibole · le ossa lunghe · le zanne · le pelli*)

Sotto mettono le mandibole, poi le ossa lunghe e le zanne. Sopra, forse, ci sono le pelli degli animali. Dentro c'è il fuoco. Queste capanne hanno circa diciottomila anni.

### A1 · Pagina 2 — Ago e filo

Fuori fa molto freddo: meno venti gradi! I cacciatori devono avere vestiti caldi. Per fare i vestiti usano le pelli degli animali. Ma come cuciono le pelli? Con un ago! L'ago è di osso ed è piccolo, lungo pochi centimetri. Ha un piccolo buco per il filo.

▶ **Fai un ago** (A1 steps with *devi*: *Devi prendere un osso. · Devi tagliare un pezzo. · Devi fare la punta. · Devi fare un buco.*)

Con l'ago e il filo i cacciatori fanno giacche, pantaloni, stivali e cappucci.

🦊 «Fox skins too. Let's move on.»

Per cacciare usano una lancia. E per lanciare la lancia più lontano usano un bastone speciale: il propulsore. Con il propulsore la lancia va lontano e veloce.

### A1 · Pagina 3 — I colori della grotta

Nel 1940, in Francia, quattro ragazzi entrano in una grotta: Lascaux. Sulle pareti ci sono tanti animali dipinti: cavalli, cervi, bisonti e tori. Hanno diciassettemila anni! I pittori usano colori naturali. Il rosso e il giallo vengono dall'ocra, una terra colorata. Il nero viene dal carbone.

▶ **Dipingi il cavallo** (same; A1 lines *Il corpo è rosso. · La criniera è nera.*)

I pittori dipingono con le dita, con i pennelli o con la bocca: soffiano il colore sulla roccia! Nella grotta è buio. Per vedere usano piccole lampade con il grasso degli animali. Anche in Italia ci sono animali sulla roccia, per esempio a Levanzo, una piccola isola vicino alla Sicilia. Perché dipingono? Non lo sappiamo. Ma molti di questi animali oggi non ci sono più…

### Fox chat · Modulo 4

**A2** (g24; the fox is getting ready for winter)

1. 🦊 «Arriva l'inverno e io ho solo questa vecchia pelliccia. Che cosa faccio?» → You: «**Prendi** un ago e cuci una giacca!» *(Prende → «Prende? Chi? Sto parlando con te.» · Prendere → «E poi? Dimmelo come un ordine.»)*
2. 🦊 «Fatto. Ma la mia lancia non arriva mai alla renna.» → You: «Usa il **propulsore**: va più lontano.» *(pennello → «Un pennello? La renna la dipingo, non la prendo.» · filo → «Con il filo? Solo se la renna sta ferma.»)*
3. 🦊 «Presa! E con tutte queste ossa, adesso, che cosa ci faccio?» → You: «**Costruisci** una capanna!» *(Costruisce → «Lui? No, io. Cioè tu.» · Costruire → «Su, un ordine vero.»)*

End: «Giacca nuova, capanna di ossa. Quest'inverno lo passo al caldo.»

**A1** (g44)

1. 🦊 «Brr! Fa freddo. Che cosa devo fare?» → You: «**Devi** cucire una giacca calda.» *(Devo → «Devo è io. Qui parli a me.» · Deve → «Deve è lui o lei.»)*
2. 🦊 «Ma io non ho un ago!» → You: «Puoi fare un ago con un **osso**.» *(gelato → «Un ago di gelato? Si scioglie.» · fiore → «Un ago di fiore? Troppo morbido.»)*
3. 🦊 «Adesso voglio dipingere un cavallo rosso. Che cosa uso?» → You: «Puoi usare l'**ocra**.» *(carbone → «Il carbone fa il nero, non il rosso.» · neve → «Con la neve? Un cavallo bianco… e bagnato.»)*

End: «Ocra rossa, cavallo rosso. Sono un artista dell'era glaciale!»

### Esercizi · Modulo 4

**A2**

1. `pickimg` — l'ago 🪡 · il fuoco 🔥 · l'osso 🦴 · il pennello 🖌️
2. `lines` — la capanna, la pelle, la lancia, il propulsore, l'ocra
3. `sort` — per cacciare / per cucire / per dipingere: la lancia, il propulsore, l'ago, il filo, l'ocra, il pennello
4. `conj` (g24) — imperativo tu: prendere → prendi, tagliare → taglia, cucire → cuci, dipingere → dipingi
5. `orderpics` (listening) — the paint: *Macina l'ocra. → Mescola con il grasso. → Prendi un pennello. → Dipingi il cavallo.*
6. `chat` — fox chat above
7. `build` — «Prendi un ago e cuci una giacca.»
8. `vocab/translate` ⌨️ — the needle → l'ago; the fire → il fuoco *(seen in 1 and 3/5)*

**A1**

1. `pickimg` — same four
2. `lines` — la capanna, la pelle, la lancia, l'ago, il colore
3. `sort` — i colori: rosso, giallo, nero vs. le cose: l'ocra, il carbone, l'osso
4. `odd` — la renna, il cavallo, il bisonte, *il pennello*
5. `listenq` — hear «Il nero viene dal carbone» → «Da dove viene il nero?» dal carbone / dall'ocra / dalla neve
6. `chat` — fox chat above
7. `vocab/translate` ⌨️ — l'ago, l'osso *(osso also from module 3)*

**Make it yours** — A2: «Insegna a un amico a fare qualcosa.» frames *Prendi… · Metti… · Poi aggiungi… · Alla fine…*; build: «Mescola l'ocra con l'acqua.» · A1: «Che cosa devi fare quando fa freddo?» *Devo mettere… / Posso bere… / Voglio stare…*; build: «D'inverno devo mettere la giacca.»

**Per l'Atlante:** «Un ago per l'inverno» — I più antichi aghi con la cruna, trovati in Siberia, hanno circa quarantamila anni. · Atlas: Mezhyrich (Ucraina) · Lascaux (Francia) · 18.000–17.000 anni fa.

**Photos (Commons):** a museum reconstruction of a mammoth-bone hut; Palaeolithic bone needles; a Lascaux painting (public domain photo of the wall, no people); optionally a carved spear-thrower.

## Modulo 5 · La fine dei giganti

**Hook A2:** «Secondo te, quando in Egitto costruivano le piramidi, c'erano ancora mammut vivi?» — Sì, su un'isola · No, erano già scomparsi · Sì, in Egitto. *Answer:* Yes: on Wrangel Island, in the Arctic, mammoths lived until about 4,000 years ago; the Great Pyramid dates from around 2560 BC.

**Hook A1:** «Quando costruiscono le piramidi in Egitto, ci sono ancora mammut?» — same options. *Answer:* Yes, on an island.

**Warm-up:** il caldo, l'isola, il bosco, la piramide, il futuro. 🦊 intro: «Ciao! Ultima puntata. Porta un fazzoletto: finisce male, ma non subito.»

### A2 · Pagina 1 — Il grande disgelo

*Prima parte · il caldo*

| Italiano | English |
| --- | --- |
| Circa diciannovemila anni fa il clima ha cominciato a cambiare. Piano piano faceva più caldo e le grandi calotte di ghiaccio si scioglievano. L'acqua tornava al mare, e il mare saliva: in certi periodi anche più di un metro ogni cento anni. | About nineteen thousand years ago the climate began to change. Little by little it got warmer and the great ice sheets were melting. The water went back to the sea, and the sea rose: at times by more than a metre every hundred years. |

▶ **Sale il mare** (`sealevel` from module 1, run backwards) — the Adriatic map starts dry; tap «Sciogli il ghiaccio» three times: *meno ottanta, meno quaranta, zero*. The plain floods and the Venezia–Croazia path disappears. Done: «Addio, pianura. Benvenuto, Adriatico.»

| Italiano | English |
| --- | --- |
| La pianura dell'Adriatico è finita sott'acqua, la Gran Bretagna è diventata un'isola e il ponte tra la Siberia e l'Alaska è sparito. Circa dodicimila anni fa l'ultima fase fredda era finita. | The Adriatic plain ended up under water, Britain became an island and the bridge between Siberia and Alaska disappeared. About twelve thousand years ago the last cold phase was over. |
| Con il caldo arrivavano i boschi, e la steppa, il grande prato dei mammut, diventava sempre più piccola. In pochi millenni, in Europa, in Asia e in America, sono scomparsi quasi tutti i grandi animali: il mammut, il rinoceronte lanoso, lo smilodonte, il bradipo gigante. Perché? È una delle domande più discusse della paleontologia. | With the warmth came forests, and the steppe, the mammoths' great meadow, kept shrinking. Within a few thousand years, in Europe, Asia and America, almost all the big animals disappeared: the mammoth, the woolly rhino, Smilodon, the giant ground sloth. Why? It's one of the most debated questions in palaeontology. |

🦊 «Warmer weather, fewer giants. And then there's us.»

### A2 · Pagina 2 — Clima o cacciatori?

*Seconda parte · i sospettati*

| Italiano | English |
| --- | --- |
| Ci sono due sospettati principali. Il primo è il clima: con il caldo, l'ambiente dei mammut si è ridotto moltissimo, e gli animali sono rimasti in piccoli gruppi isolati. Il secondo siamo noi. Gli esseri umani erano ormai quasi dappertutto, cacciavano bene e in America sono arrivati proprio mentre i grandi animali cominciavano a sparire. | There are two main suspects. The first is the climate: with the warmth, the mammoths' habitat shrank enormously, and the animals were left in small, isolated groups. The second is us. Humans were by now almost everywhere, they hunted well, and they reached America just as the big animals were starting to disappear. |
| Una femmina di mammut aveva un piccolo ogni quattro o cinque anni: per una specie così lenta, anche poca caccia poteva essere troppa. | A female mammoth had a calf every four or five years: for such a slow species, even a little hunting could be too much. |

▶ **L'indagine** (new `suspects`) — four clue cards to drag onto «il clima» or «i cacciatori»: *La steppa diventa un bosco. · Punte di lancia vicino alle ossa. · Gruppi piccoli e isolati. · Gli animali spariscono quando arrivano gli esseri umani.* Done: «Colpevoli? Probabilmente tutti e due.»

💬 **Useful:** «Secondo me hai ragione, ma non del tutto.» — I think you're right, but not completely. *(when you half agree in a discussion)*

| Italiano | English |
| --- | --- |
| Oggi molti scienziati danno una risposta doppia: il clima ha indebolito i giganti, e la caccia ha dato il colpo finale. Lo confermano le isole lontane, dove gli esseri umani sono arrivati molto tardi. Su queste isole i mammut sono sopravvissuti molto più a lungo: sull'isola di Saint Paul, in Alaska, fino a circa cinquemilaseicento anni fa. E su un'altra isola, ancora più a nord, ancora di più. | Today many scientists give a double answer: the climate weakened the giants, and hunting dealt the final blow. Remote islands, which humans reached very late, bear this out. On those islands mammoths survived much longer: on St Paul Island, in Alaska, until about 5,600 years ago. And on another island, further north still, even longer. |

🦊 «Climate or hunters? In detective films, it's usually both.»

### A2 · Pagina 3 — Gli ultimi mammut

*Terza parte · l'ultima isola*

| Italiano | English |
| --- | --- |
| L'isola di Wrangel è un pezzo di tundra nel mar Glaciale Artico, a nord della Siberia. Circa diecimila anni fa, quando il mare è salito, un piccolo gruppo di mammut è rimasto chiuso lì. Forse erano meno di dieci. Eppure non sono scomparsi subito: in poche generazioni sono diventati qualche centinaio e sono vissuti sull'isola per altri seimila anni. Gli ultimi sono morti circa quattromila anni fa. | Wrangel Island is a piece of tundra in the Arctic Ocean, north of Siberia. About ten thousand years ago, when the sea rose, a small group of mammoths was trapped there. Maybe there were fewer than ten. And yet they didn't die out straight away: within a few generations there were a few hundred of them, and they lived on the island for another six thousand years. The last ones died about four thousand years ago. |
| Facciamo un confronto: la Grande Piramide di Giza è stata costruita intorno al 2560 avanti Cristo, circa quattromilacinquecento anni fa. Quindi, mentre in Egitto si costruivano le piramidi, a Wrangel pascolavano ancora i mammut. | Let's compare: the Great Pyramid of Giza was built around 2560 BC, about four and a half thousand years ago. So while the pyramids were going up in Egypt, mammoths were still grazing on Wrangel. |

🦊 «There's the answer to my first question: pyramids and mammoths at the same time. Just not in the same place.»

▶ **La linea del tempo** (new `timeline`) — tap four cards into place, oldest first; each is read aloud: *Lyuba: quarantaduemila anni fa · la fine dell'era glaciale: dodicimila anni fa · la Grande Piramide: quattromilacinquecento anni fa · gli ultimi mammut: quattromila anni fa*. Done: «Prima la piramide, poi l'ultimo mammut.» *(practical: big numbers, listening; recaps the course)*

| Italiano | English |
| --- | --- |
| Perché sono scomparsi anche loro? Non lo sappiamo con certezza. I loro geni non erano così rovinati come si pensava; forse è stata una malattia, forse un inverno terribile. Gli esseri umani, a quanto sembra, sono arrivati sull'isola solo dopo. E oggi c'è chi vuole riportare il mammut in vita. | Why did they disappear too? We don't know for sure. Their genes weren't as damaged as people thought; perhaps it was a disease, perhaps a terrible winter. Humans, it seems, only reached the island afterwards. And today there are people who want to bring the mammoth back to life. |

**Read more · «Il ritorno del mammut?»** (A2, ≈160 words, g18)

| Italiano | English |
| --- | --- |
| Un'azienda americana sta lavorando a un progetto incredibile: riportare in vita il mammut. Non con un mammut vero, però. Gli scienziati prendono le cellule di un elefante asiatico, il parente più stretto del mammut, e cambiano alcuni geni: quelli del pelo lungo, del grasso, delle orecchie piccole. Nel 2025 hanno già presentato un primo risultato: dei topi con un pelo lungo e morbido, quasi da mammut. Se tutto andrà bene, un'elefantessa partorirà un cucciolo «mammutizzato». La gravidanza di un elefante dura quasi due anni, e la data è già stata rimandata: prima si parlava del 2028, ora dei primi anni Trenta. Ma sarà davvero un mammut? Molti scienziati dicono di no: sarà un elefante con qualche caratteristica del mammut. E ci sono altre domande. Dove vivrà? Chi gli insegnerà a essere un mammut? Ed è giusto usare gli elefanti, che sono in pericolo, per un esperimento così? Forse lo scopriremo presto. | An American company is working on an incredible project: bringing the mammoth back to life. Not with a real mammoth, though. Scientists take cells from an Asian elephant, the mammoth's closest relative, and change some genes: those for long hair, fat, small ears. In 2025 they presented a first result: mice with long, soft, almost mammoth-like hair. If all goes well, an elephant will give birth to a «mammothified» calf. An elephant pregnancy lasts almost two years, and the date has already slipped: first it was 2028, now the early 2030s. But will it really be a mammoth? Many scientists say no: it will be an elephant with a few mammoth traits. And there are other questions. Where will it live? Who will teach it to be a mammoth? And is it right to use elephants, which are endangered, for an experiment like this? Perhaps we'll find out soon. |

### A1 · Pagina 1 — Il ghiaccio si scioglie

Diciannovemila anni fa il clima cambia. Fa più caldo e il ghiaccio si scioglie. L'acqua torna nel mare e il mare sale. La pianura dell'Adriatico va sotto il mare. La Gran Bretagna diventa un'isola.

▶ **Sale il mare** (same)

Dodicimila anni fa l'era glaciale è finita. Con il caldo arrivano i boschi. La steppa diventa piccola, e per i mammut c'è poca erba. E i grandi animali? Sono scomparsi quasi tutti: il mammut, il rinoceronte lanoso, lo smilodonte. Perché?

### A1 · Pagina 2 — Chi è stato?

Ci sono due risposte possibili. La prima: il clima. Fa troppo caldo per il mammut e c'è poca erba. La seconda: gli esseri umani. I cacciatori sono bravi e sono dappertutto. Una femmina di mammut ha un piccolo ogni quattro o cinque anni. Se i cacciatori prendono troppi mammut, i mammut finiscono.

▶ **L'indagine** (same; A1 cards *Fa caldo. · Ci sono tanti cacciatori. · C'è poca erba. · Ci sono lance vicino alle ossa.*)

Oggi molti scienziati dicono: tutti e due! Il clima e i cacciatori insieme. Ma su alcune isole lontane, senza cacciatori, i mammut sono rimasti più a lungo.

🦊 «Climate and hunters. Teamwork, the bad kind.»

💬 **Useful:** «Secondo me è il clima. E secondo te?» — I think it's the climate. What about you?

### A1 · Pagina 3 — L'ultima isola

L'isola di Wrangel è a nord della Siberia, nel mare Artico. Diecimila anni fa il mare sale e alcuni mammut restano sull'isola. Sono pochi, forse otto. Ma poi diventano tanti: alcune centinaia. Vivono sull'isola per seimila anni! Gli ultimi mammut sono morti quattromila anni fa. E la Grande Piramide d'Egitto? Ha circa quattromilacinquecento anni. Quindi, quando costruiscono la piramide, ci sono ancora mammut!

🦊 «There's the answer: yes, on an island. The pyramid is older than the last mammoth.»

▶ **La linea del tempo** (same)

Perché sono morti gli ultimi mammut? Non lo sappiamo. Forse una malattia, forse un inverno terribile. Oggi un'azienda americana vuole riportare il mammut in vita…

**Read more · «Torna il mammut?»** (A1): In America ci sono scienziati che vogliono fare un nuovo mammut. Prendono le cellule di un elefante e cambiano alcuni geni: il pelo, il grasso, le orecchie. Nel 2025 fanno un topo con il pelo lungo, come un mammut! Il piccolo «mammut» deve nascere da una mamma elefante. Ma è un vero mammut? Molti scienziati dicono di no: è un elefante con il pelo lungo. E dove vive? Con chi gioca? Tu che cosa pensi?

### Esercizi · Modulo 5

**A2**

1. `pickimg` — l'isola 🏝️ · il bosco 🌲 · il sole ☀️ · la tempesta ⛈️
2. `lines` — sciogliersi, salire, scomparire, sopravvivere, il sospettato
3. `sort` — clima / cacciatori: the four clue sentences + two new ones
4. `hearnum` — diciannovemila · dodicimila · cinquemilaseicento · quattromila
5. `transform` (g18) — presente → futuro: Il cucciolo nasce → *nascerà*; Dove vive? → *vivrà*; Gli scienziati scoprono → *scopriranno*
6. `truefalse` (course recap) — Il mammut era molto più grande di un elefante (F) · Lo smilodonte viveva in America (V) · Le capanne di Mezhyrich erano di legno (F) · Gli ultimi mammut vivevano su un'isola (V)
7. `gaps` (tap) — «A Wrangel i mammut sono \_\_\_ per seimila anni. Gli ultimi sono \_\_\_ quattromila anni fa, dopo la \_\_\_ di Giza.» (vissuti, morti, piramide + 2 extra)
8. `vocab/translate` ⌨️ — the island → l'isola; the forest → il bosco *(seen in 1 and 2/7; bosco also in the text task)*

**A1**

1. `pickimg` — same four
2. `lines` — l'isola, il bosco, il caldo, il cacciatore, la piramide
3. `then`-style choice (g12) — «L'era glaciale *è finita* / *ha finito*» · «I mammut *sono scomparsi* / *hanno scomparso*» · «Gli ultimi mammut *sono morti* / *hanno morto*»
4. `hearnum` — dodicimila · seimila · quattromila · quattromilacinquecento
5. `odd` — il mammut, il rinoceronte lanoso, lo smilodonte, *il cavallo* (still alive)
6. `listenq` — hear «Gli ultimi mammut vivono su un'isola» → «Dove vivono?» su un'isola / in Egitto / in Italia
7. `vocab/translate` ⌨️ — l'isola, il bosco

**Make it yours** — A2: «Secondo te, tra cinquant'anni vedremo un mammut? Ti piacerebbe?» frames *Tra cinquant'anni… · Secondo me il mammut vivrà… · Io andrò a vederlo / non andrò…*; build: «Forse un giorno nascerà un mammut.» · A1: «Che cosa hai imparato in questo corso?» *Sono rimasto/a sorpreso/a da… · Il mio animale preferito è…*; build: «Gli ultimi mammut sono morti su un'isola.»

**Per l'Atlante:** «Piramidi e mammut» — Quando in Egitto c'era già la Grande Piramide, sull'isola di Wrangel pascolavano ancora i mammut. · Atlas: Isola di Wrangel · 10.000–4.000 anni fa.

**Photos (Commons):** Wrangel Island tundra landscape; the Great Pyramid of Giza without tourists; a woolly rhinoceros skeleton or a museum reconstruction.
