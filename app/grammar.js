/* The grammar patterns: explanations, examples and practice questions. */
(function(LLAPP){
var {He}=LLAPP.react;
var yx=[{id:"p01",it:"Mi chiamo\u2026, come stai?",en:"Introducing yourself",table:[["io","mi {chiamo} Anna","{sono} di Roma","{sto} bene"],["tu","come ti {chiami}?","di dove {sei}?","come {stai}?"]],detect:He("mi chiamo","ti chiami","si chiama","come stai","sto bene","piacere","di dove sei"),sets:[["chiamo","chiami","chiama"]],examples:[{it:"Ciao, mi {chiamo} Anna. E tu, come ti {chiami}?",en:"Hi, my name is Anna. And you, what's your name?"},{it:"Come {stai}? {Sto} bene, grazie.",en:"How are you? I'm fine, thanks."},{it:"{Sono} di Napoli. E tu, di dove {sei}?",en:"I'm from Naples. And you, where are you from?"}],bank:`
Ciao! Mi ___ Marco. | chiamo | chiami;chiama | Hi! My name is Marco. |
Come ti ___? | chiami | chiamo;chiama | What's your name? |
Lei si ___ Giulia. | chiama | chiamo;chiami | Her name is Giulia. |
Come ___? Bene, grazie. | stai | sto;sta | How are you? Fine, thanks. |
___ bene, grazie. E tu? | Sto | Stai;Sta | I'm fine, thanks. And you? |
Di dove ___? Sono di Napoli. | sei | sono;\xE8 | Where are you from? I'm from Naples. |
Io ___ di Milano. | Sono | Sei;\xC8 | I'm from Milan. |
Piacere di ___! | conoscerti | conosci;conosco | Nice to meet you! |
`},{id:"p02",it:"Sono, sei, \xE8",en:"Saying who or what something is",table:[["|essere|to be", "io|{sono}|I am", "tu|{sei}|you are", "lui, lei|{\u00e8}|he, she is"]],detect:He("sono","sei","\xE8"),sets:[["sono","sei","\xE8"]],examples:[{it:"Io {sono} Marco.",en:"I'm Marco."},{it:"Tu {sei} italiano?",en:"Are you Italian?"},{it:"Roma {\xE8} una citt\xE0 bellissima.",en:"Rome is a beautiful city."}],bank:`
Io ___ Luca. | sono | sei;\xE8 | I'm Luca. |
Tu ___ di Roma? | sei | sono;\xE8 | Are you from Rome? |
Anna ___ una studentessa. | \xE8 | sono;sei | Anna is a student. |
Il caff\xE8 ___ buono. | \xE8 | sono;sei | The coffee is good. |
Io ___ stanco. | sono | \xE8;sei | I'm tired. |
Tu ___ molto gentile. | sei | \xE8;sono | You're very kind. |
Questa ___ mia madre. | \xE8 | sono;sei | This is my mother. |
Il museo ___ aperto. | \xE8 | sono;sei | The museum is open. |
`},{id:"p03",it:"Un libro, una storia",en:"Indefinite articles: un, uno, una",table:[["a / an","masculine|{un} libro","masc. + vowel|{un} amico","z, s + cons.|{uno} zaino","z, s + cons.|{uno} studente","feminine|{una} storia","fem. + vowel|{un'}amica"]],detect:He("un","uno","una","un'"),sets:[["un","una","uno"]],examples:[{it:"Ho {un} cane e {una} gatta.",en:"I have a dog and a cat."},{it:"C'\xE8 {uno} studente nuovo.",en:"There's a new student."},{it:"Ho {un'}idea!",en:"I have an idea!"}],bank:`
Ho ___ cane. | un | una;uno | I have a dog. |
Vorrei ___ pizza. | una | un;uno | I'd like a pizza. |
C'\xE8 ___ studente nuovo. | uno | un;una | There's a new student. |
Ho ___ domanda. | una | un;uno | I have a question. |
Prendo ___ caff\xE8. | un | una;uno | I'll have a coffee. |
\xC8 ___ zaino rosso. | uno | un;una | It's a red backpack. |
Roma \xE8 ___ citt\xE0 antica. | una | un;uno | Rome is an ancient city. |
Ho ___ amico a Napoli. | un | una;uno | I have a friend in Naples. |
`},{id:"p04",it:"Il libro, la citt\xE0",en:"Definite articles: il, lo, la, l'",table:[["the","masculine|{il} libro","z, s + cons.|{lo} zaino","masc. + vowel|{l'}amico","feminine|{la} citt\xE0","fem. + vowel|{l'}idea"]],detect:He("il","lo","la","l'"),sets:[["il","lo","la"]],examples:[{it:"{Il} libro \xE8 sul tavolo.",en:"The book is on the table."},{it:"Dov'\xE8 {la} stazione?",en:"Where's the station?"},{it:"{Lo} zaino \xE8 di Marco.",en:"The backpack is Marco's."}],bank:`
___ libro \xE8 sul tavolo. | Il | Lo;La | The book is on the table. |
___ citt\xE0 \xE8 bellissima. | La | Il;Lo | The city is beautiful. |
Dov'\xE8 ___ zaino? | lo | il;la | Where's the backpack? |
___ pizza \xE8 buona. | La | Il;Lo | The pizza is good. |
Apro ___ porta. | la | il;lo | I open the door. |
Prendo ___ treno. | il | lo;la | I take the train. |
___ studente legge. | Lo | Il;La | The student is reading. |
Dov'\xE8 ___ stazione? | la | il;lo | Where's the station? |
`},{id:"p05",it:"Non sono, non ho",en:"Making sentences negative",formula:[["non","not"],["+ verb","sono, ho, capisco\u2026"]],detect:He("non"),examples:[{it:"{Non} sono stanco.",en:"I'm not tired."},{it:"{Non} ho tempo.",en:"I don't have time."},{it:"Scusa, {non} capisco.",en:"Sorry, I don't understand."}],bank:`
___ ho fame. | Non | No;N\xE9 | I'm not hungry. |
Io ___ capisco. | non | no;n\xE9 | I don't understand. |
Marco ___ \xE8 a casa. | non | no;n\xE9 | Marco isn't at home. |
Hai sete? No, ___ ho sete. | non | no;n\xE9 | Are you thirsty? No, I'm not. |
Sei stanco? ___, non sono stanco. | No | Non;N\xE9 | Are you tired? No, I'm not tired. |
Oggi ___ lavoro. | non | no;n\xE9 | I'm not working today. |
___ c'\xE8 problema! | Non | No;N\xE9 | No problem! |
Anna ___ parla inglese. | non | no;n\xE9 | Anna doesn't speak English. |
`,legacy:["g43"]},{id:"p06",it:"Chi \xE8? Che cos'\xE8?",en:"Asking who and what",table:[["chi?","{Chi} \xE8?","\xC8 Marco."],["che cosa?","{Che cos'}\xE8?","\xC8 un libro."]],detect:He("chi","che cos'\xE8","che cosa","cosa"),examples:[{it:"{Chi} \xE8? \xC8 mia sorella.",en:"Who is it? It's my sister."},{it:"{Che cos'}\xE8? \xC8 una chiave.",en:"What is it? It's a key."},{it:"{Cosa} mangi? Una pizza.",en:"What are you eating? A pizza."}],bank:`
___ \xE8? \xC8 mia sorella. | Chi | Cosa;Dove | Who is it? It's my sister. |
___ cos'\xE8? \xC8 un museo. | Che | Chi;Dove | What is it? It's a museum. |
___ \xE8 quella ragazza? \xC8 Anna. | Chi | Cosa;Quando | Who's that girl? It's Anna. |
___ fai stasera? Studio. | Cosa | Chi;Dove | What are you doing tonight? I'm studying. |
___ mangi? Una pizza. | Cosa | Chi;Come | What are you eating? A pizza. |
___ parla italiano qui? Io! | Chi | Cosa;Quale | Who speaks Italian here? Me! |
Che cos'\xE8? ___ una chiave. | \xC8 | Sono;Chi | What is it? It's a key. |
Chi \xE8? ___ Marco. | \xC8 | Sono;Ha | Who is it? It's Marco. |
`},{id:"p07",it:"Ho, hai, ha",en:"Saying what someone has",table:[["|avere|to have", "io|{ho}|I have", "tu|{hai}|you have", "lui, lei|{ha}|he, she has"]],detect:/(?<![\p{L}'’])(ho|hai|ha)(?![\p{L}])(?!\s+\p{L}+(?:at|ut|it|tt|st|es|ert|ess|olt|ors|ost|is|ers|os|unt|ent|int|uss|iss)[oaie](?![\p{L}]))/iu,sets:[["ho","hai","ha"]],examples:[{it:"{Ho} un gatto.",en:"I have a cat."},{it:"Quanti anni {hai}?",en:"How old are you?"},{it:"Marco {ha} due sorelle.",en:"Marco has two sisters."}],bank:`
Io ___ un gatto. | ho | hai;ha | I have a cat. |
Tu ___ una penna? | hai | ho;ha | Do you have a pen? |
Marco ___ due sorelle. | ha | ho;hai | Marco has two sisters. |
Io ___ fame! Mangiamo? | Ho | Hai;Ha | I'm hungry! Shall we eat? |
Anna ___ i capelli lunghi. | ha | ho;hai | Anna has long hair. |
Quanti anni ___? | hai | ho;ha | How old are you? |
Il libro ___ cento pagine. | ha | ho;hai | The book has a hundred pages. |
Io non ___ tempo. | ho | hai;ha | I don't have time. |
`},{id:"p08",it:"Mi piace, mi piacciono",en:"Expressing likes and interests",table:[["one thing","mi {piace} la pizza","mi {piace} leggere"],["many things","mi {piacciono} i gatti"]],detect:He("piace","piacciono"),sets:[["piace","piacciono"]],examples:[{it:"Mi {piace} la pizza.",en:"I like pizza."},{it:"Mi {piacciono} i gatti.",en:"I like cats."},{it:"Ti {piace} leggere?",en:"Do you like reading?"}],bank:`
Mi ___ la pizza. | piace | piacciono;piaci | I like pizza. |
Mi ___ i gatti. | piacciono | piace;piaci | I like cats. |
Ti ___ leggere? | piace | piacciono;piaci | Do you like reading? |
Non mi ___ il caff\xE8. | piace | piacciono;piaci | I don't like coffee. |
Mi ___ molto le canzoni italiane. | piacciono | piace;piaci | I really like Italian songs. |
Ti ___ gli spaghetti? | piacciono | piace;piaci | Do you like spaghetti? |
A Marco ___ il calcio. | piace | piacciono;piaci | Marco likes football. |
Mi ___ cucinare. | piace | piacciono;piaci | I like cooking. |
`,legacy:["g50"]},{id:"p09",it:"Ho vent'anni",en:"Saying how old you are",table:[["1\u201310","uno, due, tre","quattro, cinque","sei, sette, otto","nove, dieci"],["\u2026","venti, trenta","cento, mille","Ho {vent'anni}."]],detect:He("due","tre","quattro","cinque","sette","otto","nove","dieci","undici","dodici","venti","trenta","quaranta","cinquanta","cento","mille","duemila","ventimila","milioni","miliardi","anni"),examples:[{it:"Ho {venticinque} anni.",en:"I'm twenty-five."},{it:"Una settimana ha {sette} giorni.",en:"A week has seven days."},{it:"Il biglietto costa {dieci} euro.",en:"The ticket costs ten euros."}],bank:`
Ho ___ anni. (25) | venticinque | ventiquattro;trentacinque | I'm twenty-five. |
Quanti anni hai? Ho ___ anni. (30) | trenta | tredici;tre | How old are you? I'm thirty. |
Due pi\xF9 due fa ___. | quattro | cinque;tre | Two plus two is four. |
Una settimana ha ___ giorni. | sette | sei;otto | A week has seven days. |
Un anno ha ___ mesi. | dodici | dieci;undici | A year has twelve months. |
Ho ___ fratelli. (2) | due | dieci;dodici | I have two brothers. |
Il biglietto costa ___ euro. (15) | quindici | cinque;cinquanta | The ticket costs fifteen euros. |
Mio nonno ha ___ anni. (80) | ottanta | otto;diciotto | My grandfather is eighty. |
`,legacy:["g42"]},{id:"p10",it:"\xC8 alto, \xE8 alta",en:"Adjectives: describing people and things",table:[["-o","il libro ross{o}","la casa ross{a}","i libri ross{i}","le case ross{e}"],["-e","il libro grand{e}","la casa grand{e}","le case grand{i}"]],detect:He(...["ross","bianc","ner","giall","piccol","lung","nuov","vecchi","bell","buon","alt","bass","famos","lontan","picc"].flatMap(e=>[`${e}o`,`${e}a`,`${e}i`,`${e}e`]),"grande","grandi","verde","verdi","piccole","piccoli","lunghe","lunghi"),sets:[["piccolo","piccola","piccoli","piccole"],["rosso","rossa","rossi","rosse"],["nuovo","nuova","nuovi","nuove"],["bello","bella","belli","belle"],["buono","buona","buoni","buone"],["lungo","lunga","lunghi","lunghe"],["famoso","famosa","famosi","famose"],["nero","nera","neri","nere"],["bianco","bianca","bianchi","bianche"]],examples:[{it:"La casa \xE8 {rossa}.",en:"The house is red."},{it:"Ho un gatto {nero}.",en:"I have a black cat."},{it:"Le pizze sono {buone}.",en:"The pizzas are good."}],bank:`
La casa \xE8 ___. | rossa | rosso;rossi | The house is red. |
Il gatto \xE8 ___. | nero | nera;neri | The cat is black. |
I fiori sono ___. | gialli | giallo;gialla | The flowers are yellow. |
Ho una macchina ___. | nuova | nuovo;nuove | I have a new car. |
Marco \xE8 ___. | alto | alta;alti | Marco is tall. |
Anna \xE8 ___. | alta | alto;alte | Anna is tall. |
Le pizze sono ___. | buone | buona;buoni | The pizzas are good. |
Le case sono ___. | bianche | bianca;bianchi | The houses are white. |
`,legacy:["g05"]},{id:"p11",it:"Un libro, due libri",en:"Talking about one thing or several",table:[["-o \u2192 -i","libr{o} \u2192 libr{i}"],["-a \u2192 -e","cas{a} \u2192 cas{e}"],["-e \u2192 -i","fior{e} \u2192 fior{i}"],["no change","citt\xE0 \u2192 citt\xE0"]],detect:/(?<![\p{L}'])(i|gli|le|due|tre|quattro|molti|molte)\s+\p{L}+[ie](?![\p{L}])/iu,examples:[{it:"Un libro, due {libri}.",en:"One book, two books."},{it:"Una casa, tre {case}.",en:"One house, three houses."},{it:"Un fiore, molti {fiori}.",en:"One flower, many flowers."}],bank:`
Un libro, due ___. | libri | | One book, two books. | -o \u2192 -i.
Una casa, tre ___. | case | | One house, three houses. | -a \u2192 -e.
Un fiore, molti ___. | fiori | | One flower, many flowers. | -e \u2192 -i.
Una citt\xE0, due ___. | citt\xE0 | | One city, two cities. | No change.
Un gatto, quattro ___. | gatti | | One cat, four cats. |
Una notte, due ___. | notti | | One night, two nights. |
Una mela, cinque ___. | mele | | One apple, five apples. |
Un amico, due ___. | amici | | One friend, two friends. |
`,legacy:["g01"]},{id:"p12",it:"E, ma, perch\xE9",en:"Connecting ideas into longer sentences",table:[["e","and"],["ma","but"],["perch\xE9","because \xB7 why?"]],detect:He("e","ma","perch\xE9"),examples:[{it:"Ho un cane {e} un gatto.",en:"I have a dog and a cat."},{it:"\xC8 piccolo, {ma} forte.",en:"It's small, but strong."},{it:"Non esco {perch\xE9} piove.",en:"I'm not going out because it's raining."}],bank:`
Ho un cane ___ un gatto. | e | ma;perch\xE9 | I have a dog and a cat. |
\xC8 piccolo, ___ forte. | ma | perch\xE9;e | It's small, but strong. |
Non esco ___ piove. | perch\xE9 | ma;e | I'm not going out because it's raining. |
___ studi l'italiano? | Perch\xE9 | Ma;E | Why are you studying Italian? |
Mi piace il caff\xE8, ___ non il t\xE8. | ma | perch\xE9;e | I like coffee, but not tea. |
Sono felice ___ \xE8 sabato! | perch\xE9 | ma;e | I'm happy because it's Saturday! |
Marco ___ Anna sono amici. | e | ma;perch\xE9 | Marco and Anna are friends. |
Non vengo ___ sono malato. | perch\xE9 | ma;e | I'm not coming because I'm ill. |
`},{id:"p13",it:"C'\xE8 un castello, ci sono tre torri",en:"Saying what exists",table:[["one","{c'\xE8} un castello"],["many","{ci sono} tre torri"]],detect:He("c'\xE8","ci sono"),sets:[["c'\xE8","ci sono"]],examples:[{it:"In piazza {c'\xE8} una fontana.",en:"In the square there's a fountain."},{it:"{Ci sono} molti turisti.",en:"There are lots of tourists."},{it:"{C'\xE8} una farmacia qui vicino?",en:"Is there a pharmacy near here?"}],bank:`
Nel frigo ___ il latte. | c'\xE8 | ci sono | There's milk in the fridge. |
In piazza ___ tre bar. | ci sono | c'\xE8 | There are three bars in the square. |
___ un problema. | C'\xE8 | Ci sono | There's a problem. |
Qui ___ molti turisti. | ci sono | c'\xE8 | There are lots of tourists here. |
___ una farmacia qui vicino? | C'\xE8 | Ci sono | Is there a pharmacy near here? |
Nella stanza ___ due finestre. | ci sono | c'\xE8 | There are two windows in the room. |
Non ___ tempo! | c'\xE8 | ci sono | There's no time! |
Nel parco ___ molti alberi. | ci sono | c'\xE8 | There are lots of trees in the park. |
`,legacy:["g08"]},{id:"p14",it:"Siamo, siete, sono",en:"Talking about ourselves and others",table:[["|essere|to be", "noi|{siamo}|we are", "voi|{siete}|you (pl.) are", "loro|{sono}|they are"], ["|avere|to have", "noi|{abbiamo}|we have", "voi|{avete}|you (pl.) have", "loro|{hanno}|they have"]],detect:He("siamo","siete","abbiamo","avete","hanno"),sets:[["siamo","siete"],["abbiamo","avete","hanno"]],examples:[{it:"Noi {siamo} italiani.",en:"We're Italian."},{it:"Voi {siete} di Roma?",en:"Are you from Rome?"},{it:"Marco e Anna {hanno} una casa al mare.",en:"Marco and Anna have a house by the sea."}],bank:`
Noi ___ italiani. | siamo | siete;sono | We're Italian. |
Voi ___ di Roma? | siete | siamo;sono | Are you (all) from Rome? |
Marco e Anna ___ amici. | sono | siamo;siete | Marco and Anna are friends. |
Noi ___ in ritardo! | siamo | siete;sono | We're late! |
Voi ___ stanchi? | siete | siamo;sono | Are you (all) tired? |
I bambini ___ al parco. | sono | siamo;siete | The children are at the park. |
Noi ___ due fratelli. | abbiamo | avete;hanno | We have two brothers. |
Loro ___ una casa al mare. | hanno | abbiamo;avete | They have a house by the sea. |
`},{id:"p15",it:"Dove, come, quando, perch\xE9",en:"Asking useful questions",table:[["dove?","where?"],["come?","how?"],["quando?","when?"],["perch\xE9?","why?"],["quanto?","how much?"]],detect:/(?<![\p{L}])(dove|dov'|come|quando|perché|quanto|quanti|quante)(?![\p{L}])[^.!]*\?/iu,examples:[{it:"{Dove} abiti?",en:"Where do you live?"},{it:"{Quando} parti?",en:"When are you leaving?"},{it:"{Quanto} costa?",en:"How much is it?"}],bank:`
___ abiti? A Torino. | Dove | Come;Quando | Where do you live? In Turin. |
___ ti chiami? Luca. | Come | Dove;Quando | What's your name? Luca. |
___ parti? Domani. | Quando | Dove;Come | When are you leaving? Tomorrow. |
___ costa? Dieci euro. | Quanto | Quando;Dove | How much is it? Ten euros. |
___ sei triste? Perch\xE9 piove. | Perch\xE9 | Come;Dove | Why are you sad? Because it's raining. |
___ si trova la stazione? | Dove | Quando;Quanto | Where's the station? |
___ stai? Bene! | Come | Dove;Quanto | How are you? Fine! |
___ comincia il film? Alle nove. | Quando | Dove;Come | When does the film start? At nine. |
`,legacy:["g43"]},{id:"p16",it:"Parlo, parli, parliamo",en:"Talking about everyday actions",table:[["|parlare|to speak", "io|parl{o}|I speak", "tu|parl{i}|you speak", "lui, lei|parl{a}|he, she speaks", "noi|parl{iamo}|we speak", "voi|parl{ate}|you (pl.) speak", "loro|parl{ano}|they speak"]],detect:/(?<![\p{L}])(parl|abit|lavor|studi|mangi|cerc|port|guard|ascolt|cucin|compr|aspett|arriv|torn|chiam|trov|pens|ricord|cambi|copi|imparan|impar|gioc|usan|us|pag|entr|camminan)(o|i|a|iamo|amo|ate|ano)(?![\p{L}])/iu,verbs:{tense:["Indicativo","Presente"],list:["parlare","abitare","lavorare","studiare","mangiare","cercare","portare","guardare","ascoltare","cucinare","comprare","aspettare","arrivare","tornare","chiamare","trovare","pensare","ricordare","cambiare","copiare","imparare","giocare","usare","pagare","entrare"]},examples:[{it:"{Parlo} un po' di italiano.",en:"I speak a little Italian."},{it:"Dove {abiti}?",en:"Where do you live?"},{it:"Noi {mangiamo} alle otto.",en:"We eat at eight."}],bank:`
Io ___ italiano. (parlare) | parlo | parli;parla | I speak Italian. |
Tu ___ a Roma? (abitare) | abiti | abito;abita | Do you live in Rome? |
Anna ___ in un bar. (lavorare) | lavora | lavoro;lavori | Anna works in a bar. |
Noi ___ la pizza. (mangiare) | mangiamo | mangiate;mangiano | We eat pizza. |
Voi ___ la musica? (ascoltare) | ascoltate | ascoltiamo;ascoltano | Do you (all) listen to music? |
I ragazzi ___ a calcio. (giocare) | giocano | giochiamo;gioca | The boys play football. |
Io ___ l'autobus. (aspettare) | aspetto | aspetti;aspetta | I'm waiting for the bus. |
Tu ___ le chiavi? (cercare) | cerchi | cerco;cerca | Are you looking for the keys? |
`,legacy:["g03"]},{id:"p17",it:"Vorrei un caff\xE8, voglio partire",en:"Asking politely and saying what you want",table:[["polite","{vorrei} un caff\xE8","{vorrei} pagare"],["volere","io|{voglio}","tu|{vuoi}","lui, lei|{vuole}"]],detect:He("vorrei","voglio","vuoi","vuole","vogliamo","volete","vogliono"),verbs:{tense:["Indicativo","Presente"],list:["volere"]},examples:[{it:"{Vorrei} un caff\xE8, per favore.",en:"I'd like a coffee, please."},{it:"{Voglio} imparare l'italiano.",en:"I want to learn Italian."},{it:"{Vuoi} venire con me?",en:"Do you want to come with me?"}],bank:`
___ un caff\xE8, per favore. | Vorrei | Vuoi;Vuole | I'd like a coffee, please. |
Tu ___ venire con me? | vuoi | voglio;vuole | Do you want to come with me? |
Io ___ imparare l'italiano. | voglio | vuoi;vuole | I want to learn Italian. |
Marco ___ partire domani. | vuole | voglio;vuoi | Marco wants to leave tomorrow. |
Noi ___ mangiare fuori. | vogliamo | volete;vogliono | We want to eat out. |
Che cosa ___ fare stasera? (tu) | vuoi | voglio;vuole | What do you want to do tonight? |
___ un tavolo per due, per favore. | Vorrei | Vuoi;Vuole | I'd like a table for two, please. |
Loro ___ visitare Roma. | vogliono | vogliamo;volete | They want to visit Rome. |
`},{id:"p18",it:"Prendo, vivo, scrivo",en:"Verbs in -ere",table:[["|prendere|to take", "io|prend{o}|I take", "tu|prend{i}|you take", "lui, lei|prend{e}|he, she takes", "noi|prend{iamo}|we take", "voi|prend{ete}|you (pl.) take", "loro|prend{ono}|they take"], ["|dormire|to sleep", "io|dorm{o}|I sleep", "tu|dorm{i}|you sleep", "lui, lei|dorm{e}|he, she sleeps", "noi|dorm{iamo}|we sleep", "voi|dorm{ite}|you (pl.) sleep", "loro|dorm{ono}|they sleep"]],detect:/(?<![\p{L}])(prend|legg|scriv|ved|viv|mett|chied|cred|rispond|vend|dorm|part|sent|apr|offr|segu|conosc|perd|corr)(o|i|e|iamo|ete|ite|ono)(?![\p{L}])|(?<![\p{L}])(capisc|finisc|preferisc|pulisc)(o|i|e|ono)(?![\p{L}])/iu,verbs:{tense:["Indicativo","Presente"],list:["prendere","leggere","scrivere","vedere","vivere","mettere","chiedere","credere","rispondere","vendere","dormire","partire","sentire","aprire","offrire","capire","finire","preferire","pulire","seguire","conoscere","perdere","correre","contenere","decidere","crescere"]},examples:[{it:"{Prendo} un caff\xE8.",en:"I'll have a coffee."},{it:"Anna {dorme} fino alle nove.",en:"Anna sleeps until nine."},{it:"Non {capisco}.",en:"I don't understand."}],bank:`
Io ___ un caff\xE8. (prendere) | prendo | prendi;prende | I'll have a coffee. |
Tu ___ molto? (leggere) | leggi | leggo;legge | Do you read a lot? |
Anna ___ fino alle nove. (dormire) | dorme | dormo;dormi | Anna sleeps until nine. |
Noi ___ a Bologna. (vivere) | viviamo | vivete;vivono | We live in Bologna. |
Voi ___ domani? (partire) | partite | partiamo;partono | Are you (all) leaving tomorrow? |
Loro non ___ l'inglese. (capire) | capiscono | capisce;capisci | They don't understand English. |
Io ___ la pizza. (preferire) | preferisco | preferisci;preferisce | I prefer pizza. |
Tu ___ una lettera. (scrivere) | scrivi | scrivo;scrive | You're writing a letter. |
`,legacy:["g04"]},{id:"p19",it:"Posso, devo + verb",en:"Saying what you can and must do",formula:[["posso, puoi, pu\xF2","can"],["devo, devi, deve","must, have to"],["+ verb","entrare, andare\u2026"]],detect:He("posso","puoi","pu\xF2","possiamo","potete","possono","devo","devi","deve","dobbiamo","dovete","devono"),verbs:{tense:["Indicativo","Presente"],list:["potere"]},examples:[{it:"{Posso} entrare?",en:"Can I come in?"},{it:"{Puoi} ripetere, per favore?",en:"Can you repeat, please?"},{it:"{Devo} andare, ciao!",en:"I have to go, bye!"}],bank:`
___ entrare? (io) | Posso | Puoi;Pu\xF2 | Can I come in? |
___ ripetere, per favore? (tu) | Puoi | Posso;Pu\xF2 | Can you repeat, please? |
Marco non ___ venire. | pu\xF2 | posso;puoi | Marco can't come. |
Noi ___ pagare con la carta? | possiamo | potete;possono | Can we pay by card? |
Voi ___ aiutarmi? | potete | possiamo;possono | Can you (all) help me? |
I bambini ___ giocare qui. | possono | possiamo;potete | The children can play here. |
Io non ___ dormire. | posso | puoi;pu\xF2 | I can't sleep. |
Tu ___ parlare pi\xF9 lentamente? | puoi | posso;pu\xF2 | Can you speak more slowly? |
Io ___ andare, ciao! | Devo | Devi;Deve | I have to go, bye! |
Tu ___ studiare di pi\xF9. | devi | devo;deve | You have to study more. |
Anna ___ lavorare oggi. | deve | devo;devi | Anna has to work today. |
Noi ___ partire presto. | dobbiamo | dovete;devono | We have to leave early. |
Voi ___ prendere il treno. | dovete | dobbiamo;devono | You (all) have to take the train. |
I ragazzi ___ fare i compiti. | devono | dobbiamo;dovete | The kids have to do their homework. |
Io ___ comprare il pane. | devo | devi;deve | I have to buy bread. |
Che cosa ___ fare? (tu) | devi | devo;deve | What do you have to do? |
`},{id:"p21",it:"Tu o Lei?",en:"Speaking informally and politely",table:[["tu \xB7 friends","come {stai}?","{scusa}","come ti {chiami}?"],["Lei \xB7 polite","come {sta}?","{scusi}","come si {chiama}?"]],detect:/(?<![\p{L}])([Ss]cusi|[Ss]ignora|[Ss]ignore|Lei|ArrivederLa|stai|[Ss]cusa|ti chiami)(?![\p{L}])/u,examples:[{it:"Ciao Marco, come {stai}?",en:"Hi Marco, how are you?"},{it:"Buongiorno signora, come {sta}?",en:"Good morning, madam, how are you?"},{it:"{Scusi}, dov'\xE8 la stazione?",en:"Excuse me, where's the station?"}],bank:`
(a un amico) Come ___? | stai | sta;sto | (to a friend) How are you? |
(a una signora) Come ___? | sta | stai;sto | (to a lady) How are you? |
(a un amico) ___, dov'\xE8 il bagno? | Scusa | Scusi;Scusate | (to a friend) Sorry, where's the toilet? |
(al cameriere) ___, il conto per favore. | Scusi | Scusa;Scusate | (to the waiter) Excuse me, the bill please. |
(a un professore) Lei ___ italiano? | parla | parli;parlo | (to a teacher) Do you speak Italian? |
(a un bambino) Come ti ___? | chiami | chiama;chiamo | (to a child) What's your name? |
(a un signore) Come si ___? | chiama | chiami;chiamo | (to a gentleman) What's your name? |
(a un'amica) ___ un caff\xE8? | Vuoi | Vuole;Voglio | (to a friend) Do you want a coffee? |
`},{id:"p22",it:"Vivo a Roma, vado in Italia",en:"Little words, part 1: a and in",table:[["a + city","vivo {a} Roma","vado {a} Napoli"],["in + country","vivo {in} Italia","vado {in} Toscana"]],detect:/(?<![\p{L}])(a|in)\s+(?=\p{Lu})/u,gaps:[{re:/(?<![\p{L}])(a|in)\s+(?=\p{Lu}\p{Ll})/u,choices:e=>[e.toLowerCase()==="a"?"in":"a"]}],examples:[{it:"Vivo {a} Roma.",en:"I live in Rome."},{it:"Vado {in} Italia.",en:"I'm going to Italy."},{it:"Studio {a} Firenze, {in} Toscana.",en:"I study in Florence, in Tuscany."}],bank:`
Vivo ___ Roma. | a | in | I live in Rome. |
Vado ___ Italia. | in | a | I'm going to Italy. |
Abito ___ Milano. | a | in | I live in Milan. |
Studio ___ Francia. | in | a | I study in France. |
Andiamo ___ Sicilia. | in | a | We're going to Sicily. |
Lavoro ___ Firenze. | a | in | I work in Florence. |
Torno ___ Spagna. | in | a | I'm going back to Spain. |
Sono ___ Napoli. | a | in | I'm in Naples. |
`},{id:"p23",it:"Faccio, fai, fa",en:"Talking about doing and making",table:[["|fare|to do, to make", "io|{faccio}|I do", "tu|{fai}|you do", "lui, lei|{fa}|he, she does", "noi|{facciamo}|we do", "voi|{fate}|you (pl.) do", "loro|{fanno}|they do"]],detect:He("faccio","fai","fa","facciamo","fate","fanno"),verbs:{tense:["Indicativo","Presente"],list:["fare"]},examples:[{it:"{Faccio} colazione alle otto.",en:"I have breakfast at eight."},{it:"Che cosa {fai} stasera?",en:"What are you doing tonight?"},{it:"Oggi {fa} caldo!",en:"It's hot today!"}],bank:`
Io ___ colazione alle otto. | faccio | fai;fa | I have breakfast at eight. |
Che cosa ___ stasera? (tu) | fai | faccio;fa | What are you doing tonight? |
Anna ___ una torta. | fa | faccio;fai | Anna is making a cake. |
Noi ___ una passeggiata. | facciamo | fate;fanno | We're going for a walk. |
Voi ___ sport? | fate | facciamo;fanno | Do you (all) do sport? |
Loro ___ la spesa. | fanno | facciamo;fate | They're doing the shopping. |
Oggi ___ caldo! | fa | fai;faccio | It's hot today! |
Io ___ una foto. | faccio | fai;fa | I'm taking a photo. |
`,legacy:["g10"]},{id:"p24",it:"Un libro di\u2026, vengo da\u2026, con te",en:"Little words, part 2: di, da, con, su, per",table:[["di \xB7 of","il libro {di} Marco","un bicchiere {d'}acqua"],["da \xB7 from","vengo {da} Roma","{da} dove vieni?"],["con \xB7 with","vado {con} Anna","un caff\xE8 {con} latte"],["su \xB7 on, about","un libro {su} Roma","un film {su} Napoli"],["per \xB7 for","un regalo {per} te","studio {per} l'esame"]],detect:/(?<![\p{L}'’])(di(?![\p{L}])|da(?![\p{L}])|d['’](?=\p{L}))/iu,examples:[{it:"\xC8 il libro {di} Marco.",en:"It's Marco's book."},{it:"Un bicchiere {d'}acqua, per favore.",en:"A glass of water, please."},{it:"Vengo {da} Torino.",en:"I come from Turin."}],bank:`
Un bicchiere ___ acqua. | di | da;a | A glass of water. |
La casa ___ mia nonna. | di | da;a | My grandmother's house. |
Vengo ___ Madrid. | da | di;a | I come from Madrid. |
Il professore ___ italiano. | di | da;a | The Italian teacher. |
Lui viene ___ Berlino. | da | di;a | He comes from Berlin. |
Un chilo ___ pane. | di | da;a | A kilo of bread. |
Da dove vieni? Vengo ___ Torino. | da | di;a | Where do you come from? I come from Turin. |
Un piatto ___ pasta. | di | da;a | A plate of pasta. |
Vado al cinema ___ Anna. | con | per;da | I go to the cinema with Anna. |
Un caff\xE8 ___ latte. | con | di;su | Coffee with milk. |
Un libro ___ Roma. | su | con;da | A book about Rome. |
Un regalo ___ te. | per | con;su | A present for you. |
Parlo ___ mia madre. | con | per;su | I talk with my mother. |
Un film ___ Napoli. | su | con;per | A film about Naples. |
Studio ___ l'esame. | per | con;da | I study for the exam. |
`},{id:"p25",it:"Al, nel, alla, nella",en:"Little words with the, part 1: a and in + the",table:[["+ il","a|{al}","in|{nel}","di|{del}","da|{dal}","su|{sul}"],["+ la","a|{alla}","in|{nella}","di|{della}","da|{dalla}","su|{sulla}"]],detect:He("al","allo","alla","ai","agli","alle","all'","nel","nello","nella","nei","negli","nelle","nell'","del","dello","della","dei","degli","delle","dell'","dal","dallo","dalla","dai","dagli","dalle","dall'","sul","sulla","sui","sulle"),sets:[["nel","nella","nei","nelle"],["del","della","dei","degli","delle"],["al","alla","ai","agli","alle"],["dal","dalla","dai","dalle"],["sul","sulla","sui","sulle"]],examples:[{it:"Il gatto \xE8 {nel} giardino.",en:"The cat is in the garden."},{it:"Vado {alla} stazione.",en:"I'm going to the station."},{it:"Il libro {del} professore.",en:"The teacher's book."}],bank:`
Il gatto \xE8 ___ giardino. | nel | nella;nei | The cat is in the garden. |
Vado ___ stazione. | alla | al;ai | I'm going to the station. |
Il libro ___ professore. | del | della;dei | The teacher's book. |
Torno ___ mare. | dal | dalla;dai | I'm coming back from the seaside. |
Le chiavi sono ___ tavolo. | sul | sulla;sui | The keys are on the table. |
Il treno parte ___ binario tre. | dal | dalla;dai | The train leaves from platform three. |
La chiave \xE8 ___ borsa. | nella | nel;nelle | The key is in the bag. |
Andiamo ___ cinema. | al | alla;ai | Let's go to the cinema. |
`,legacy:["g07"]},{id:"p26",it:"Del pane, un po' di",en:"Asking for some of something",table:[["some","{del} pane","{della} pasta","{dei} biscotti","{delle} mele"],["a little","{un po' di} acqua","{un po' di} tempo"]],detect:/(?<![\p{L}'’])(un po['’] d['’](?=\p{L})|un po['’] di(?![\p{L}])|(?<=(?:vorrei|compro|compra|prendo|prende|mangio|mangia|bevo|beve|c['’]è|ci sono|aggiungi|aggiungo|metti|metto)\s)(?:del|della|dei|delle|dello|degli)(?![\p{L}]))/iu,examples:[{it:"Vorrei {del} pane, per favore.",en:"I'd like some bread, please."},{it:"Compro {delle} mele.",en:"I'm buying some apples."},{it:"Vuoi {un po' d'}acqua?",en:"Do you want a little water?"}],bank:`
Vorrei ___ pane, per favore. | del | della;dei | I'd like some bread, please. |
Compro ___ mele. | delle | dei;della | I'm buying some apples. |
Vuoi un po' ___ zucchero? | di | da;a | Do you want a little sugar? |
Prendo ___ biscotti. | dei | delle;del | I'll take some biscuits. |
Bevo ___ latte. | del | della;dei | I drink some milk. |
Vorrei ___ pasta. | della | del;delle | I'd like some pasta. |
Mangiamo ___ olive. | delle | dei;della | Let's eat some olives. |
Un po' ___ pane, per favore. | di | da;a | A little bread, please. |
`,legacy:["g48"]},{id:"p27",it:"La mia casa, il tuo libro",en:"My and your: possessives, part 1",table:[["maschile","il {mio} libro","il {tuo} libro","il {suo} libro","il {nostro} libro"],["femminile","la {mia} casa","la {tua} casa","la {sua} casa","la {nostra} casa"]],detect:He("mio","mia","miei","mie","tuo","tua","tuoi","tue","suo","sua","suoi","sue","nostro","nostra","nostri","nostre","vostro","vostra"),sets:[["mio","mia","miei","mie"],["tuo","tua","tuoi","tue"],["suo","sua","suoi","sue"],["nostro","nostra","nostri","nostre"]],examples:[{it:"Questa \xE8 la {mia} casa.",en:"This is my house."},{it:"Dov'\xE8 il {tuo} telefono?",en:"Where's your phone?"},{it:"{Mia} madre \xE8 medico.",en:"My mother is a doctor."}],bank:`
Questa \xE8 la ___ casa. (my) | mia | mio;miei | This is my house. |
Dov'\xE8 il ___ telefono? (your) | tuo | tua;tue | Where's your phone? |
Anna ama il ___ cane. (her) | suo | sua;suoi | Anna loves her dog. |
La ___ citt\xE0 \xE8 bellissima. (our) | nostra | nostro;nostri | Our city is beautiful. |
I ___ amici sono qui. (my) | miei | mio;mie | My friends are here. |
___ madre \xE8 medico. (my) | Mia | Mio;Miei | My mother is a doctor. |
Le ___ scarpe sono nuove. (your) | tue | tua;tuoi | Your shoes are new. |
Il ___ libro \xE8 sul tavolo. (his) | suo | sua;suoi | His book is on the table. |
`,legacy:["g09"]},{id:"p28",it:"Questo libro, quella citt\xE0",en:"Pointing out things",table:[["this","{questo} libro","{questa} casa","{questi} libri","{queste} case"],["that","{quel} libro","{quella} casa","{quei} libri","{quelle} case"]],detect:He("questo","questa","questi","queste","quel","quello","quella","quei","quegli","quelle","quell'"),skip:/(?<![\p{L}])(per questo|questo è|quello che|questa volta)(?![\p{L}])/iu,sets:[["questo","questa","questi","queste"],["quel","quella","quei","quelle"]],examples:[{it:"{Questo} libro \xE8 mio.",en:"This book is mine."},{it:"{Quella} casa \xE8 bellissima.",en:"That house is beautiful."},{it:"Ti piacciono {queste} scarpe?",en:"Do you like these shoes?"}],bank:`
___ libro \xE8 mio. | Questo | Questa;Questi | This book is mine. |
___ ragazza \xE8 mia sorella. | Questa | Questo;Queste | This girl is my sister. |
Ti piacciono ___ scarpe? | queste | questi;questa | Do you like these shoes? |
___ casa l\xE0 \xE8 bellissima. | Quella | Quel;Quelle | That house over there is beautiful. |
Chi \xE8 ___ signore? | quel | quella;quei | Who's that man? |
___ ragazzi sono simpatici. | Questi | Queste;Questo | These boys are nice. |
Prendo ___ pizza. | questa | questo;queste | I'll take this pizza. |
Vedi ___ montagne? | quelle | quella;quei | Can you see those mountains? |
`,legacy:["g49"]},{id:"p29",it:"Sempre, mai, alle due",en:"Talking about when and how often",table:[["how often","{sempre}","{spesso}","{a volte}","non\u2026 {mai}"],["what time","{alle} due","{all'}una","{a} mezzogiorno"]],detect:He("sempre","spesso","mai","a volte","ogni","alle","all'una","a mezzogiorno"),examples:[{it:"Bevo {sempre} un caff\xE8 la mattina.",en:"I always have a coffee in the morning."},{it:"Non mangio {mai} la carne.",en:"I never eat meat."},{it:"Il film comincia {alle} nove.",en:"The film starts at nine."}],bank:`
Non mangio ___ la carne. | mai | sempre;spesso | I never eat meat. |
Il film comincia ___ nove. | alle | a;le | The film starts at nine. |
Bevo ___ un caff\xE8 la mattina. | sempre | mai;alle | I always have a coffee in the morning. |
Pranzo a ___. (12:00) | mezzogiorno | mezzanotte;mezza | I have lunch at midday. |
Il negozio apre ___ otto. | alle | a;le | The shop opens at eight. |
Non vado ___ in palestra. | mai | sempre;spesso | I never go to the gym. |
Che ore sono? ___ le tre. | Sono | \xC8;Alle | What time is it? It's three o'clock. |
Ci vediamo ___ cinque! | alle | a;le | See you at five! |
`,legacy:["g45"]},{id:"p30",it:"Ho visto, \xE8 nato",en:"Recognising the past in stories",table:[["now","vedo","fa","nasce","c'\xE8"],["in the past","{ho visto}","{ha fatto}","{\xE8 nato}","{c'era}"]],detect:/(?<![\p{L}])((ho|hai|ha|abbiamo|avete|hanno)\s+\p{L}+(ato|uto|ito|atto|isto|etto|eso|itto|erto|esso)|(è|sono)\s+(nat|mort|stat|andat|arrivat|tornat|partit|venut|diventat)[oaie]|c'era|c'erano)(?![\p{L}])/iu,examples:[{it:"Ieri {ho visto} un bel film.",en:"Yesterday I saw a good film."},{it:"Leonardo {\xE8 nato} nel 1452.",en:"Leonardo was born in 1452."},{it:"{C'era} una volta un re.",en:"Once upon a time there was a king."}],bank:`
Ieri ___ un bel film. | ho visto | vedo;vedr\xF2 | Yesterday I saw a good film. |
Leonardo ___ nel 1452. | \xE8 nato | nasce;nascer\xE0 | Leonardo was born in 1452. |
Rosalind Franklin ___ una foto famosa. | ha fatto | fa;far\xE0 | Rosalind Franklin took a famous photo. |
Ieri sera ___ la pizza. | ho mangiato | mangio;manger\xF2 | Last night I ate pizza. |
___ una volta un re. | C'era | C'\xE8;Ci sar\xE0 | Once upon a time there was a king. |
Mia nonna ___ nel 1950. | \xE8 nata | nasce;nascer\xE0 | My grandmother was born in 1950. |
L'anno scorso ___ a Roma. | sono andato | vado;andr\xF2 | Last year I went to Rome. |
Ieri Marco ___ un libro. | ha letto | legge;legger\xE0 | Yesterday Marco read a book. |
`,legacy:["g47"]}];
var sT="(?:ato|ata|ati|ate|uto|uta|uti|ute|ito|ita|iti|ite|atto|atta|isto|ista|etto|etta|eso|esa|itto|itta|erto|erta|esso|essa|olto|olta|orso|osto)",wx=new RegExp(`(?<![\\p{L}])(ho|hai|ha|abbiamo|avete|hanno)\\s+(?=\\p{L}+${sT}(?![\\p{L}]))`,"iu"),kx=new RegExp("(?<![\\p{L}])(sono|sei|\xE8|siamo|siete)\\s+(?=(?:andat|arrivat|partit|tornat|uscit|restat|venut|nat|mort|diventat|entrat|stat|cadut|salit|sces|vissut)[oaie](?![\\p{L}]))","iu"),lT=new RegExp(wx.source.replace("\\s+(?=","\\s+(?:"),"iu"),cT=new RegExp(kx.source.replace("\\s+(?=","\\s+(?:"),"iu"),dT={sono:"ho",sei:"hai",\u00E8:"ha",siamo:"abbiamo",siete:"avete"},pT=["ho","hai","ha","abbiamo","avete","hanno"],xx=[{id:"p31",it:"Ho mangiato, ieri ho visitato",en:"Talking about completed actions and when they happened",table:[["ho + \u2026","mangi{ato}","vend{uto}","dorm{ito}"],["when","{ieri}","due giorni {fa}","la settimana {scorsa}"]],detect:lT,gaps:[{re:wx,choices:e=>pT.filter(a=>a!==e.toLowerCase()).slice(0,2)}],examples:[{it:"Ieri {ho visitato} il museo.",en:"Yesterday I visited the museum."},{it:"{Hai mangiato}?",en:"Have you eaten?"},{it:"Due giorni fa {abbiamo comprato} una bici.",en:"Two days ago we bought a bike."}],bank:`
Ieri ___ visitato il museo. (io) | ho | hai;ha | Yesterday I visited the museum. |
Tu ___ mangiato? | hai | ho;ha | Have you eaten? |
Anna ___ comprato il pane. | ha | ho;hai | Anna bought the bread. |
Noi ___ lavorato molto. | abbiamo | avete;hanno | We worked a lot. |
Ieri ho ___ la pizza. (mangiare) | mangiato | mangiare;mangio | Yesterday I ate pizza. |
Hai ___ il libro? (finire) | finito | finire;finisci | Have you finished the book? |
Due giorni ___ ho visto Marco. | fa | scorso;prima | Two days ago I saw Marco. |
La settimana ___ abbiamo giocato a calcio. | scorsa | fa;scorso | Last week we played football. |
`,legacy:["g11"]},{id:"p32",it:"Sono andato, siamo arrivati",en:"Talking about where people went",table:[["essere + \u2026","sono andat{o} / andat{a}","siamo arrivat{i} / arrivat{e}"],["verbs","andare, venire","partire, arrivare","tornare, uscire","nascere, restare"]],detect:cT,gaps:[{re:kx,choices:e=>{var a;return[(a=dT[e.toLowerCase()])!=null?a:"ha"]}}],examples:[{it:"Ieri {sono andato} al cinema.",en:"Yesterday I went to the cinema."},{it:"Anna {\xE8 partita} stamattina.",en:"Anna left this morning."},{it:"{Siamo arrivati} tardi.",en:"We arrived late."}],bank:`
Ieri ___ andato al cinema. (io) | sono | ho;\xE8 | Yesterday I went to the cinema. |
Anna ___ partita stamattina. | \xE8 | ha;sono | Anna left this morning. |
Noi ___ arrivati tardi. | siamo | abbiamo;sono | We arrived late. |
Le ragazze sono ___ alle otto. (uscire) | uscite | usciti;uscita | The girls went out at eight. |
Marco \xE8 ___ a casa. (tornare) | tornato | tornata;tornati | Marco went back home. |
Mia sorella \xE8 ___ a Parigi. (andare) | andata | andato;andati | My sister went to Paris. |
Voi ___ restati a casa? | siete | avete;sono | Did you (all) stay at home? |
Dante ___ nato a Firenze. | \xE8 | ha;era | Dante was born in Florence. |
`,legacy:["g12"]},{id:"p33",it:"Ho fatto, ho visto, ho detto",en:"Common irregular past forms",table:[["verb|past|English","fare|ho {fatto}|I did, I made","vedere|ho {visto}|I saw","dire|ho {detto}|I said","prendere|ho {preso}|I took","scrivere|ho {scritto}|I wrote","leggere|ho {letto}|I read","mettere|ho {messo}|I put","aprire|ho {aperto}|I opened"]],detect:He("fatto","fatta","visto","vista","detto","preso","presa","scritto","scritta","letto","messo","aperto","scoperto","scoperta","chiesto","risposto","rimasto","nato","morto"),examples:[{it:"Ieri ho {fatto} una foto.",en:"Yesterday I took a photo."},{it:"Hai {visto} il film?",en:"Have you seen the film?"},{it:"Che cosa ha {detto}?",en:"What did he say?"}],bank:`
Ieri ho ___ una foto. (fare) | fatto | | Yesterday I took a photo. |
Hai ___ il film? (vedere) | visto | | Have you seen the film? |
Che cosa ha ___? (dire) | detto | | What did he say? |
Ho ___ il treno. (prendere) | preso | | I took the train. |
Abbiamo ___ una lettera. (scrivere) | scritto | | We wrote a letter. |
Hai ___ questo libro? (leggere) | letto | | Have you read this book? |
Dove hai ___ le chiavi? (mettere) | messo | | Where did you put the keys? |
Chi ha ___ la finestra? (aprire) | aperto | | Who opened the window? |
`,legacy:["g11"]},{id:"p34",it:"Mi \xE8 piaciuto, mi \xE8 piaciuta",en:"Saying what you liked",table:[["one","mi \xE8 {piaciuto} il film","mi \xE8 {piaciuta} la pizza"],["many","mi sono {piaciuti} i musei","mi sono {piaciute} le foto"]],detect:He("piaciuto","piaciuta","piaciuti","piaciute"),sets:[["piaciuto","piaciuta","piaciuti","piaciute"]],examples:[{it:"Mi \xE8 {piaciuto} il film.",en:"I liked the film."},{it:"Ti \xE8 {piaciuta} la pizza?",en:"Did you like the pizza?"},{it:"Mi sono {piaciuti} i musei.",en:"I liked the museums."}],bank:`
Mi \xE8 ___ il film. | piaciuto | piaciuta;piaciuti | I liked the film. |
Ti \xE8 ___ la pizza? | piaciuta | piaciuto;piaciute | Did you like the pizza? |
Mi sono ___ i musei. | piaciuti | piaciuto;piaciute | I liked the museums. |
Ci sono ___ le canzoni. | piaciute | piaciuta;piaciuti | We liked the songs. |
Ti ___ piaciuto il libro? | \xE8 | sono;ha | Did you like the book? |
Mi ___ piaciute le foto. | sono | \xE8;ho | I liked the photos. |
Non mi \xE8 ___ il viaggio. | piaciuto | piaciuta;piaciuti | I didn't like the trip. |
Vi \xE8 ___ la citt\xE0? | piaciuta | piaciuto;piaciuti | Did you (all) like the city? |
`},{id:"p35",it:"Mi alzo, mi vesto, mi preparo",en:"Reflexive verbs: mi, ti, si + verb",table:[["|alzarsi|to get up", "io|{mi} alzo|I get up", "tu|{ti} alzi|you get up", "lui, lei|{si} alza|he, she gets up", "noi|{ci} alziamo|we get up", "voi|{vi} alzate|you (pl.) get up", "loro|{si} alzano|they get up"]],detect:/(?<![\p{L}])(mi|ti|si|ci|vi)\s+(alz|svegli|vest|lav|prepar|chiam|addorment|divert|ripos|sied|sent|trov|muov|ferm|ved)\p{L}*/iu,examples:[{it:"La mattina {mi alzo} alle sette.",en:"In the morning I get up at seven."},{it:"Anna {si veste} in fretta.",en:"Anna gets dressed in a hurry."},{it:"{Ci vediamo} domani!",en:"See you tomorrow!"}],bank:`
La mattina ___ alzo alle sette. | mi | ti;si | In the morning I get up at seven. |
Tu ___ svegli presto? | ti | mi;si | Do you wake up early? |
Marco ___ lava i denti. | si | mi;ti | Marco brushes his teeth. |
Noi ___ vestiamo in fretta. | ci | vi;si | We get dressed in a hurry. |
Voi ___ divertite? | vi | ci;si | Are you (all) having fun? |
I bambini ___ addormentano tardi. | si | ci;vi | The children fall asleep late. |
Io mi ___ prima di colazione. (lavarsi) | lavo | lavi;lava | I wash before breakfast. |
Anna si ___ per la festa. (prepararsi) | prepara | preparo;prepari | Anna gets ready for the party. |
`,legacy:["g13"]},{id:"p36",it:"Mi sono svegliato, si \xE8 alzata",en:"Reflexive verbs in the past: mi sono, si \xE8",table:[["|svegliarsi|to wake up", "io|{mi sono} svegliat{o}/{a}|I woke up", "tu|{ti sei} svegliat{o}/{a}|you woke up", "lui, lei|{si \u00e8} svegliat{o}/{a}|he, she woke up", "noi|{ci siamo} svegliat{i}/{e}|we woke up"]],detect:/(?<![\p{L}])(mi sono|ti sei|si è|ci siamo|vi siete|si sono)\s+\p{L}+(at|ut|it)[oaie](?![\p{L}])/iu,examples:[{it:"Stamattina {mi sono svegliato} tardi.",en:"This morning I woke up late."},{it:"Anna {si \xE8 alzata} alle sei.",en:"Anna got up at six."},{it:"{Ci siamo divertiti} alla festa.",en:"We had fun at the party."}],bank:`
Stamattina mi ___ svegliato tardi. | sono | ho;\xE8 | This morning I woke up late. |
Anna si ___ alzata alle sei. | \xE8 | ha;sono | Anna got up at six. |
Ci ___ divertiti alla festa. | siamo | abbiamo;sono | We had fun at the party. |
Ieri Marco si \xE8 ___ presto. (alzarsi) | alzato | alzata;alzati | Yesterday Marco got up early. |
Le ragazze si sono ___ bene. (vestirsi) | vestite | vestiti;vestita | The girls dressed nicely. |
Ti ___ riposato? | sei | hai;\xE8 | Did you get some rest? |
Mi sono ___ di tutto! (dimenticarsi) | dimenticato | dimenticare;dimentico | I forgot everything! |
Vi siete ___? (perdersi) | persi | perso;perse | Did you (all) get lost? |
`},{id:"p37",it:"Ero giovane, stavo bene",en:"Describing how things used to be",table:[["|essere|to be", "io|{ero}|I was", "tu|{eri}|you were", "lui, lei|{era}|he, she was", "noi|{eravamo}|we were", "loro|{erano}|they were"], ["|avere|to have", "io|{avevo}|I had", "tu|{avevi}|you had", "lui, lei|{aveva}|he, she had", "noi|{avevamo}|we had", "loro|{avevano}|they had"]],detect:He("ero","eri","era","eravamo","eravate","erano","avevo","avevi","aveva","avevamo","avevano","stavo","stava"),sets:[["ero","eri","era","eravamo","erano"],["avevo","avevi","aveva","avevamo","avevano"]],examples:[{it:"Da bambino {ero} molto timido.",en:"As a child I was very shy."},{it:"La casa {era} grande e luminosa.",en:"The house was big and bright."},{it:"Mio nonno {aveva} un cane nero.",en:"My grandfather had a black dog."}],bank:`
Da bambino ___ molto timido. (io) | ero | eri;era | As a child I was very shy. |
La casa ___ grande e luminosa. | era | ero;erano | The house was big and bright. |
Tu ___ felice in Italia? | eri | ero;era | Were you happy in Italy? |
Noi ___ stanchi ma contenti. | eravamo | eravate;erano | We were tired but happy. |
Mio nonno ___ un cane nero. | aveva | avevo;avevi | My grandfather had a black dog. |
Ieri ___ male. (io, stare) | stavo | stava;stavi | Yesterday I was feeling ill. |
I miei genitori ___ giovani. | erano | eravamo;era | My parents were young. |
Quando ___ dieci anni, abitavo a Bari. | avevo | aveva;avevi | When I was ten, I lived in Bari. |
`,legacy:["g14"]},{id:"p38",it:"Andavo, vivevo, facevo",en:"Talking about past habits and situations",table:[["-are \xB7 -ere \xB7 -ire","io|and{avo} \xB7 viv{evo} \xB7 dorm{ivo}","tu|and{avi} \xB7 viv{evi} \xB7 dorm{ivi}","lui, lei|and{ava} \xB7 viv{eva} \xB7 dorm{iva}","loro|and{avano} \xB7 viv{evano} \xB7 dorm{ivano}"]],detect:/(?<![\p{L}])(?!(?:arriv|deriv|coltiv|attiv|motiv|lav|scav|lev|sollev|allev|osserv|conserv|serv|ottiv|ricev|dev|bev)(?:ano|a|o|i|e|ono)(?![\p{L}]))\p{L}{2,}(avo|avi|ava|avamo|avate|avano|evo|evi|eva|evamo|evate|evano|ivo|ivi|iva|ivamo|ivate|ivano)(?![\p{L}])/iu,verbs:{tense:["Indicativo","Imperfetto"],list:["andare","fare","vivere","mangiare","lavorare","giocare","abitare","leggere","dormire","usare","costruire","scrivere","portare","pensare","credere","vendere","preparare","cucinare"]},examples:[{it:"Da bambino {andavo} al mare ogni estate.",en:"As a child I used to go to the seaside every summer."},{it:"Mia nonna {faceva} il pane in casa.",en:"My grandmother used to make bread at home."},{it:"I Romani {mangiavano} molto pane.",en:"The Romans ate a lot of bread."}],bank:`
Da bambino ___ al mare ogni estate. (andare) | andavo | andava;andavi | As a child I went to the seaside every summer. |
Mia nonna ___ il pane in casa. (fare) | faceva | facevo;facevi | My grandmother used to make bread at home. |
Noi ___ in un piccolo paese. (vivere) | vivevamo | vivevate;vivevano | We lived in a small village. |
Ogni sera ___ un libro. (io, leggere) | leggevo | leggeva;leggevi | Every evening I read a book. |
Tu ___ a calcio da piccolo? (giocare) | giocavi | giocavo;giocava | Did you play football as a child? |
I Romani ___ molto pane. (mangiare) | mangiavano | mangiavamo;mangiava | The Romans ate a lot of bread. |
Prima ___ a Milano. (io, lavorare) | lavoravo | lavorava;lavoravi | I used to work in Milan. |
Voi ___ la TV la sera? (guardare) | guardavate | guardavamo;guardavano | Did you (all) watch TV in the evening? |
`,legacy:["g14"]},{id:"p39",it:"C'era un castello, c'erano molte persone",en:"Describing places and situations in the past",table:[["one","{c'era} un castello"],["many","{c'erano} molte persone"]],detect:He("c'era","c'erano"),sets:[["c'era","c'erano"]],examples:[{it:"{C'era} una volta un re.",en:"Once upon a time there was a king."},{it:"Nella piazza {c'erano} molte persone.",en:"There were lots of people in the square."},{it:"Non {c'era} nessuno.",en:"There was nobody there."}],bank:`
Una volta ___ un re. | c'era | c'erano | Once there was a king. |
Nella piazza ___ molte persone. | c'erano | c'era | There were lots of people in the square. |
___ una volta una principessa. | C'era | C'erano | Once upon a time there was a princess. |
Al mercato ___ tanti colori. | c'erano | c'era | There were so many colours at the market. |
Nella stanza ___ un tavolo. | c'era | c'erano | There was a table in the room. |
Ieri ___ troppa gente. | c'era | c'erano | There were too many people yesterday. |
In citt\xE0 ___ due teatri. | c'erano | c'era | There were two theatres in the town. |
Non ___ nessuno. | c'era | c'erano | There was nobody there. |
`},{id:"p40",it:"Ho visitato o visitavo?",en:"Telling events apart from background descriptions",table:[["background","{era} tardi","{dormivo}","ogni giorno {andavo}"],["event","{\xE8 arrivato}","{ho sentito} un rumore","ieri {sono andato}"]],detect:/(?<![\p{L}'’])((?:ho|hai|ha|abbiamo|avete|hanno)\s+\p{L}+(?:at[oaie]|ut[oaie]|it[oaie]|tt[oaie]|st[oaie])|(?:sono|sei|è|siamo|siete)\s+(?:andat|arrivat|partit|tornat|uscit|restat|venut|nat|mort|diventat|entrat|stat|cadut|salit|suonat|successo)[oaie]?|c['’]era|c['’]erano|era|erano|ero|eri|(?!(?:arriv|deriv|coltiv|attiv|motiv|lav|scav|lev|sollev|allev|osserv|conserv|serv|ottiv|ricev|dev|bev)(?:ano|a|o|i|e|ono)(?![\p{L}]))\p{L}+(?:avo|avi|ava|avamo|avate|avano|evo|evi|eva|evamo|evano|ivo|ivi|iva|ivamo|ivano))(?![\p{L}])/iu,examples:[{it:"Mentre {dormivo}, {\xE8 suonato} il telefono.",en:"While I was sleeping, the phone rang."},{it:"{Era} una bella giornata e {siamo andati} al mare.",en:"It was a lovely day and we went to the seaside."},{it:"Ieri {ho visitato} il Colosseo.",en:"Yesterday I visited the Colosseum."}],bank:`
Mentre ___, \xE8 suonato il telefono. (dormire) | dormivo | ho dormito;dormir\xF2 | While I was sleeping, the phone rang. |
Ieri ___ il Colosseo. (visitare) | ho visitato | visitavo;visiter\xF2 | Yesterday I visited the Colosseum. |
Da piccolo ___ sempre al parco. (giocare) | giocavo | ho giocato;giocher\xF2 | As a child I always played in the park. |
Era tardi quando Marco ___. (arrivare) | \xE8 arrivato | arrivava;arriver\xE0 | It was late when Marco arrived. |
Ogni domenica ___ dalla nonna. (andare) | andavo | sono andato;andr\xF2 | Every Sunday I used to go to my grandmother's. |
___ una bella giornata e il sole splendeva. (essere) | Era | \xC8 stata;Sar\xE0 | It was a lovely day and the sun was shining. |
Ieri sera ___ una pizza. (mangiare) | ho mangiato | mangiavo;manger\xF2 | Last night I ate a pizza. |
Mentre leggevo, mio fratello ___. (entrare) | \xE8 entrato | entrava;entrer\xE0 | While I was reading, my brother came in. |
`,legacy:["g15"]},{id:"p41",it:"Mentre, di solito, ogni tanto",en:"Describing habits and actions happening at the same time",table:[["same time","{mentre}"],["how often","{di solito}","{ogni tanto}","{ogni} giorno"]],detect:He("mentre","di solito","ogni tanto","ogni giorno","ogni volta"),examples:[{it:"{Mentre} cucino, ascolto la radio.",en:"While I cook, I listen to the radio."},{it:"{Di solito} mi alzo alle sette.",en:"I usually get up at seven."},{it:"Vado al cinema {ogni tanto}.",en:"I go to the cinema now and then."}],bank:`
___ cucino, ascolto la radio. | Mentre | Di solito;Ogni tanto | While I cook, I listen to the radio. |
___ mi alzo alle sette. | Di solito | Mentre;Ogni | I usually get up at seven. |
Vado al cinema ___, non spesso. | ogni tanto | mentre;di solito | I go to the cinema now and then, not often. |
___ io leggevo, lui dormiva. | Mentre | Ogni tanto;Di solito | While I was reading, he was sleeping. |
La domenica ___ dormo fino a tardi. | di solito | mentre;ogni | On Sundays I usually sleep late. |
Ci vediamo ___. | ogni tanto | mentre;di solito | We see each other now and then. |
Lavoro ___ giorno. | ogni | tutti;mentre | I work every day. |
___ camminavamo, parlavamo. | Mentre | Di solito;Ogni tanto | While we were walking, we were talking. |
`},{id:"p42",it:"Lo vedo, la conosco",en:"Referring to people and things without repeating their names",table:[["him \xB7 it","Marco? {Lo} vedo.","Il libro? {Lo} leggo."],["her \xB7 it","Anna? {La} conosco.","La pizza? {La} mangio."]],detect:/(?<![\p{L}'’])(lo|la|l['’])\s*(?=(?:conosc|ved|vist|prend|mangi|compr|legg|bev|sent|guard|cerc|trov|port|chiam|aspett|facci|fai|vogl|uso|usi|ho|hai|ha|abbiamo|avete|hanno)\p{L}*)/iu,examples:[{it:"Il libro? {Lo} leggo stasera.",en:"The book? I'll read it tonight."},{it:"Conosci Anna? S\xEC, {la} conosco.",en:"Do you know Anna? Yes, I know her."},{it:"Il caff\xE8 {lo} prendo senza zucchero.",en:"I take my coffee without sugar."}],bank:`
Il libro? ___ leggo stasera. | Lo | La;Li | The book? I'll read it tonight. |
La pizza? ___ mangio subito. | La | Lo;Le | The pizza? I'll eat it straight away. |
Conosci Marco? S\xEC, ___ conosco. | lo | la;li | Do you know Marco? Yes, I know him. |
Vedi Anna? S\xEC, ___ vedo. | la | lo;le | Can you see Anna? Yes, I can see her. |
Il caff\xE8 ___ prendo senza zucchero. | lo | la;li | I take my coffee without sugar. |
Dov'\xE8 la chiave? Non ___ trovo. | la | lo;le | Where's the key? I can't find it. |
Ascolti la radio? S\xEC, ___ ascolto. | la | lo;li | Do you listen to the radio? Yes, I do. |
Il film? ___ guardo domani. | Lo | La;Le | The film? I'll watch it tomorrow. |
`,legacy:["g16"]},{id:"p43",it:"Li compro, le leggo",en:"Referring to several things",table:[["them \xB7 m.","I biscotti? {Li} compro io."],["them \xB7 f.","Le lettere? {Le} leggo stasera."]],detect:/(?<![\p{L}])(li|le)\s+(?=(?:conosc|ved|vist|prend|mangi|compr|legg|bev|sent|guard|cerc|trov|port|chiam|aspett|vogl|ho|hai|ha|abbiamo|avete|hanno)\p{L}*)/iu,examples:[{it:"I biscotti? {Li} compro io.",en:"The biscuits? I'll buy them."},{it:"Le mele? {Le} mangio ogni giorno.",en:"Apples? I eat them every day."},{it:"Conosci i miei amici? S\xEC, {li} conosco.",en:"Do you know my friends? Yes, I know them."}],bank:`
I biscotti? ___ compro io. | Li | Le;Lo | The biscuits? I'll buy them. |
Le mele? ___ mangio ogni giorno. | Le | Li;La | Apples? I eat them every day. |
Conosci i miei amici? S\xEC, ___ conosco. | li | le;lo | Do you know my friends? Yes, I know them. |
Le lettere? ___ scrivo stasera. | Le | Li;La | The letters? I'll write them tonight. |
Dove sono le chiavi? Non ___ trovo. | le | li;la | Where are the keys? I can't find them. |
I libri ___ leggo in treno. | li | le;lo | I read books on the train. |
Le foto? ___ guardo dopo. | Le | Li;Lo | The photos? I'll look at them later. |
Gli spaghetti ___ cucino io. | li | le;gli | I'll cook the spaghetti. |
`,legacy:["g16"]},{id:"p44",it:"L'ho visto, l'ho comprata",en:"Using pronouns with the past",table:[["lo \xB7 la","l'ho vist{o}","l'ho comprat{a}"],["li \xB7 le","li ho vist{i}","le ho comprat{e}"]],detect:/(?<![\p{L}])(l'ho|l'hai|l'ha|l'abbiamo|li ho|le ho|li hai|le hai|li ha|le ha)\s+\p{L}+/iu,examples:[{it:"Il film? {L'ho visto}.",en:"The film? I've seen it."},{it:"La torta? {L'ho fatta} io.",en:"The cake? I made it."},{it:"Le chiavi? {Le ho perse}!",en:"The keys? I've lost them!"}],bank:`
Il film? L'ho ___. (vedere) | visto | vista;visti | The film? I've seen it. |
La torta? L'ho ___ io. (fare) | fatta | fatto;fatte | The cake? I made it. |
I libri? Li ho ___. (leggere) | letti | letto;lette | The books? I've read them. |
Le chiavi? Le ho ___. (perdere) | perse | perso;persi | The keys? I've lost them. |
La lettera? L'ho ___ ieri. (scrivere) | scritta | scritto;scritte | The letter? I wrote it yesterday. |
Marco? ___ visto ieri. | L'ho | Gli ho;Lo | Marco? I saw him yesterday. |
Anna? L'ho ___ al bar. (incontrare) | incontrata | incontrato;incontrati | Anna? I met her at the caf\xE9. |
Gli spaghetti? Li ho ___ io. (cucinare) | cucinati | cucinato;cucinate | The spaghetti? I cooked them. |
`,legacy:["g16"]},{id:"p45",it:"Mi ha detto, ti ho scritto",en:"Saying who receives something",table:[["to \u2026","me|{mi}","you|{ti}","him|{gli}","her|{le}","us|{ci}","them|{gli}"]],detect:/(?<![\p{L}])(mi|ti|gli|le|ci|vi)\s+(?=(?:ha|ho|hai|abbiamo|hanno)\s+(?:detto|scritto|dato|mandato|regalato|chiesto|portato|spiegato|raccontato|telefonato)|(?:telefon|scriv|dic|dà|do|dai|mand|regal|chied|spieg|raccont|rispond)\p{L}*)/iu,examples:[{it:"Marco {mi} ha scritto una lettera.",en:"Marco wrote me a letter."},{it:"{Gli} telefono stasera.",en:"I'll call him tonight."},{it:"Che cosa {ti} ha detto?",en:"What did he tell you?"}],bank:`
Marco ___ ha scritto una lettera. (to me) | mi | ti;gli | Marco wrote me a letter. |
___ telefono stasera. (to him) | Gli | Le;Mi | I'll call him tonight. |
Anna? ___ regalo un libro. (to her) | Le | Gli;La | Anna? I'm giving her a book. |
Che cosa ___ ha detto? (to you) | ti | mi;gli | What did he tell you? |
___ mando un messaggio. (to her) | Le | Gli;La | I'm sending her a message. |
Ai bambini ___ racconto una storia. | gli | le;li | I tell the children a story. |
La mamma ___ prepara la cena. (to us) | ci | vi;gli | Mum is making dinner for us. |
___ ho chiesto aiuto. (to him) | Gli | Le;Lo | I asked him for help. |
`,legacy:["g17"]},{id:"p46",it:"Ne ho due, ne voglio un po'",en:"Talking about quantities without repeating the noun",formula:[["ne","of it, of them"],["+ number","ne ho due \xB7 ne voglio un po'"]],detect:He("ne"),examples:[{it:"Quanti fratelli hai? {Ne} ho due.",en:"How many brothers do you have? I have two."},{it:"Vuoi della torta? S\xEC, {ne} voglio un po'.",en:"Do you want some cake? Yes, I'd like a little."},{it:"Quante lingue parli? {Ne} parlo tre.",en:"How many languages do you speak? I speak three."}],bank:`
Quanti fratelli hai? ___ ho due. | Ne | Li;Ci | How many brothers do you have? I have two. |
Vuoi della torta? S\xEC, ___ voglio un po'. | ne | la;ci | Do you want some cake? Yes, I'd like a little. |
Quante mele compri? ___ compro cinque. | Ne | Le;Ci | How many apples are you buying? Five. |
Hai dei libri italiani? S\xEC, ___ ho tre. | ne | li;ci | Do you have any Italian books? Yes, I have three. |
Quanti caff\xE8 bevi? ___ bevo due al giorno. | Ne | Li;Lo | How many coffees do you drink? Two a day. |
Hai delle domande? No, non ___ ho. | ne | le;ci | Do you have any questions? No, I don't. |
Quanto pane vuoi? ___ voglio un chilo. | Ne | Lo;Ci | How much bread do you want? A kilo. |
Quante lingue parli? ___ parlo tre. | Ne | Le;Ci | How many languages do you speak? Three. |
`},{id:"p47",it:"Ci vado, ci sono stato",en:"Referring to places without repeating them",formula:[["ci","there"],["+ verb","ci vado \xB7 ci sono stato"]],detect:/(?<![\p{L}])ci\s+(vado|vai|va|andiamo|andate|vanno|sono stat|sei stat|è stat|torno|abito|vengo)/iu,examples:[{it:"Vai a Roma? S\xEC, {ci} vado domani.",en:"Are you going to Rome? Yes, I'm going tomorrow."},{it:"Sei mai stato a Napoli? S\xEC, {ci} sono stato.",en:"Have you ever been to Naples? Yes, I have."},{it:"Andiamo al mare? S\xEC, {ci} andiamo!",en:"Shall we go to the seaside? Yes, let's go!"}],bank:`
Vai a Roma? S\xEC, ___ vado domani. | ci | ne;lo | Are you going to Rome? Yes, I'm going tomorrow. |
Sei mai stato a Napoli? S\xEC, ___ sono stato. | ci | ne;lo | Have you ever been to Naples? Yes, I have. |
Andiamo al mare? S\xEC, ___ andiamo! | ci | ne;la | Shall we go to the seaside? Yes, let's! |
Vieni alla festa? No, non ___ vengo. | ci | ne;la | Are you coming to the party? No, I'm not. |
Quando vai in Italia? ___ vado a giugno. | Ci | Ne;La | When are you going to Italy? In June. |
Abiti a Milano? S\xEC, ___ abito da due anni. | ci | ne;lo | Do you live in Milan? Yes, for two years. |
Torni in ufficio? S\xEC, ___ torno dopo pranzo. | ci | ne;lo | Are you going back to the office? Yes, after lunch. |
Sei stato al museo? No, non ___ sono mai stato. | ci | ne;lo | Have you been to the museum? No, never. |
`},{id:"p48",it:"Pi\xF9 grande di, meno caro di",en:"Comparing people, places and things",formula:[["pi\xF9 / meno","more / less"],["+ word + di","pi\xF9 grande di Firenze"]],detect:/(?<![\p{L}])(più|meno)\s+\p{L}+\s+(di|del|della|dei|delle|dello|degli|dell')(?![\p{L}])/iu,examples:[{it:"Roma \xE8 {pi\xF9 grande di} Firenze.",en:"Rome is bigger than Florence."},{it:"Una bici \xE8 {meno veloce di} una macchina.",en:"A bike is slower than a car."},{it:"La Luna \xE8 {pi\xF9 piccola della} Terra.",en:"The Moon is smaller than the Earth."}],bank:`
Roma \xE8 ___ grande di Firenze. | pi\xF9 | meno;molto | Rome is bigger than Florence. |
L'elefante \xE8 pi\xF9 grande ___ topo. | del | di;che | The elephant is bigger than the mouse. |
Marco \xE8 pi\xF9 alto ___ Luca. | di | del;che | Marco is taller than Luca. |
Una bici \xE8 ___ veloce di una macchina. | meno | pi\xF9;molto | A bike is slower than a car. |
La Luna \xE8 pi\xF9 piccola ___ Terra. | della | di;del | The Moon is smaller than the Earth. |
Un'auto \xE8 ___ veloce di una bici. | pi\xF9 | meno;molto | A car is faster than a bike. |
Mia sorella \xE8 pi\xF9 giovane ___ me. | di | del;che | My sister is younger than me. |
Anna \xE8 ___ alta di Marco: 1,60 contro 1,80. | meno | pi\xF9;molto | Anna is shorter than Marco: 1.60 against 1.80. |
`,legacy:["g19"]},{id:"p49",it:"Il pi\xF9 bello, il migliore",en:"Expressing superlatives and preferences",table:[["the most","il {pi\xF9} bello","la {pi\xF9} alta"],["the best \xB7 worst","il {migliore}","il {peggiore}"],["very","bell{issimo}","buon{issimo}"]],detect:/(?<![\p{L}])(il|la|i|le|lo|gli)\s+(?:\p{L}+\s+)?(più|meno)\s+\p{L}+|(?<![\p{L}])(migliore|migliori|peggiore|\p{L}+issim[oaie])(?![\p{L}])/iu,examples:[{it:"Roma \xE8 la citt\xE0 {pi\xF9 famosa} d'Italia.",en:"Rome is the most famous city in Italy."},{it:"Questa pizza \xE8 la {migliore}!",en:"This pizza is the best!"},{it:"Il gelato \xE8 {buonissimo}!",en:"The ice cream is delicious!"}],bank:`
\xC8 il libro ___ bello che ho letto. | pi\xF9 | molto;tanto | It's the most beautiful book I've read. |
Roma \xE8 la citt\xE0 ___ famosa d'Italia. | pi\xF9 | molto;tanto | Rome is the most famous city in Italy. |
Questa pizza \xE8 la ___! (best) | migliore | buona;meglio | This pizza is the best! |
\xC8 il giorno ___ della mia vita! (worst) | peggiore | brutto;peggio | It's the worst day of my life! |
Il gelato \xE8 ___! (very good) | buonissimo | pi\xF9 buono;migliore | The ice cream is delicious! |
L'Everest \xE8 la montagna pi\xF9 alta ___ mondo. | del | di;nel | Everest is the highest mountain in the world. |
Marco \xE8 il ___ della classe. (best) | migliore | meglio;pi\xF9 bene | Marco is the best in the class. |
\xC8 un film ___. (very beautiful) | bellissimo | il pi\xF9;migliore | It's a very beautiful film. |
`,legacy:["g19"]},{id:"p50",it:"Sto leggendo, stiamo aspettando",en:"Talking about what's happening right now",table:[["|stare|+ -ando / -endo", "io|{sto}|I am \u2026-ing", "tu|{stai}|you are \u2026-ing", "lui, lei|{sta}|he, she is \u2026-ing", "noi|{stiamo}|we are \u2026-ing", "loro|{stanno}|they are \u2026-ing"], ["+ -ando / -endo", "parl{ando}", "legg{endo}", "dorm{endo}"]],detect:/(?<![\p{L}])(sto|stai|sta|stiamo|state|stanno|stavo|stava)\s+\p{L}+(ando|endo)(?![\p{L}])/iu,gaps:[{re:/(?<![\p{L}])(sto|stai|sta|stiamo|state|stanno)\s+(?=\p{L}+(?:ando|endo)(?![\p{L}]))/iu,choices:e=>["sto","stai","sta","stiamo","state","stanno"].filter(a=>a!==e.toLowerCase()).slice(0,2)}],examples:[{it:"Che cosa {stai facendo}?",en:"What are you doing?"},{it:"{Sto leggendo} un libro.",en:"I'm reading a book."},{it:"{Stiamo aspettando} il treno.",en:"We're waiting for the train."}],bank:`
Che cosa ___ facendo? (tu) | stai | sto;sta | What are you doing? |
___ leggendo un libro. (io) | Sto | Stai;Sta | I'm reading a book. |
Anna sta ___. (dormire) | dormendo | dormire;dorme | Anna is sleeping. |
Noi ___ aspettando il treno. | stiamo | state;stanno | We're waiting for the train. |
I bambini stanno ___. (giocare) | giocando | giocare;giocano | The children are playing. |
Voi ___ studiando? | state | stiamo;stanno | Are you (all) studying? |
Sto ___ la cena. (preparare) | preparando | preparare;preparo | I'm making dinner. |
Marco sta ___ al telefono. (parlare) | parlando | parla;parlato | Marco is talking on the phone. |
`,legacy:["g46"]},{id:"p51",it:"Sto per partire, ho appena finito",en:"Talking about immediate plans and recent actions",table:[["about to","{sto per} partire"],["just done","ho {appena} finito"]],detect:He("sto per","stai per","sta per","stiamo per","stanno per","appena"),examples:[{it:"Il treno {sta per} partire!",en:"The train is about to leave!"},{it:"Ho {appena} finito di mangiare.",en:"I've just finished eating."},{it:"Anna \xE8 {appena} uscita.",en:"Anna has just gone out."}],bank:`
Il treno ___ per partire! | sta | \xE8;ha | The train is about to leave! |
Ho ___ finito di mangiare. | appena | ancora;mai | I've just finished eating. |
Sto ___ uscire, ti chiamo dopo. | per | da;a | I'm about to go out, I'll call you later. |
Siamo ___ arrivati. | appena | ancora;per | We've just arrived. |
Il film sta per ___. (cominciare) | cominciare | cominciato;comincia | The film is about to start. |
Anna \xE8 appena ___. (uscire) | uscita | uscire;esce | Anna has just gone out. |
Stavo ___ dormire quando hai chiamato. | per | a;da | I was about to go to sleep when you called. |
Ho appena ___ la mamma. (sentire) | sentito | sentire;sento | I've just spoken to Mum. |
`},{id:"p52",it:"Andr\xF2, far\xF2, tra due giorni",en:"Talking about the future and making plans",table:[["|-r\u00f2 \u2026|future", "io|parle{r\u00f2}|I will speak", "tu|parle{rai}|you will speak", "lui, lei|parle{r\u00e0}|he, she will speak", "noi|parle{remo}|we will speak", "loro|parle{ranno}|they will speak"], ["short", "andare \u2192 {andr\u00f2}", "fare \u2192 {far\u00f2}", "essere \u2192 {sar\u00f2}", "avere \u2192 {avr\u00f2}"]],detect:/(?<![\p{L}])\p{L}{2,}(rò|rai|rà|remo|rete|ranno)(?![\p{L}])|(?<![\p{L}])(tra|fra) (?:poco|un po'|(?:un|una|due|tre|quattro|cinque|dieci|qualche) (?:minut[oi]|or[ae]|giorn[oi]|settiman[ae]|mes[ei]|ann[oi]))/iu,verbs:{tense:["Indicativo","Futuro semplice"],list:["andare","fare","essere","avere","vedere","venire","potere","dovere","parlare","mangiare","partire","tornare","diventare","cambiare","vivere","cominciare"]},examples:[{it:"Domani {andr\xF2} a Roma.",en:"Tomorrow I'll go to Rome."},{it:"Che cosa {farai} stasera?",en:"What will you do tonight?"},{it:"{Tra due giorni} {cominceranno} le vacanze.",en:"The holidays start in two days."}],bank:`
Domani ___ a Roma. (io, andare) | andr\xF2 | vado;andavo | Tomorrow I'll go to Rome. |
Che cosa ___ stasera? (tu, fare) | farai | fai;facevi | What will you do tonight? |
L'anno prossimo Anna ___ in Italia. (vivere) | vivr\xE0 | vive;viveva | Next year Anna will live in Italy. |
Tra due giorni ___ le vacanze. (cominciare) | cominceranno | cominciano;cominciavano | The holidays start in two days. |
Noi ___ a casa alle otto. (essere) | saremo | siamo;eravamo | We'll be home at eight. |
Voi ___ tempo domani? (avere) | avrete | avete;avevate | Will you (all) have time tomorrow? |
Domani ___ bel tempo. (fare) | far\xE0 | fa;faceva | The weather will be nice tomorrow. |
Ti ___ appena arrivo. (chiamare) | chiamer\xF2 | chiamo;chiamavo | I'll call you as soon as I arrive. |
`,legacy:["g18"]},{id:"p53",it:"Se piove, resto a casa",en:"Expressing simple conditions",formula:[["se + \u2026","se piove"],["\u2026","resto a casa"]],detect:He("se"),examples:[{it:"{Se} piove, resto a casa.",en:"If it rains, I'll stay at home."},{it:"{Se} vuoi, puoi venire con noi.",en:"If you want, you can come with us."},{it:"{Se} sei stanco, dormi!",en:"If you're tired, sleep!"}],bank:`
___ piove, resto a casa. | Se | Ma;Perch\xE9 | If it rains, I'll stay at home. |
Se ho tempo, ___ al cinema. (io, andare) | vado | vai;va | If I have time, I'll go to the cinema. |
Se ___ stanco, dormi! | sei | sono;\xE8 | If you're tired, sleep! |
Se domani fa bel tempo, ___ al mare. (noi, andare) | andiamo | andate;vanno | If the weather's nice tomorrow, we'll go to the seaside. |
Se vuoi, ___ venire con noi. (tu, potere) | puoi | posso;pu\xF2 | If you want, you can come with us. |
___ non studi, non impari. | Se | Ma;Perch\xE9 | If you don't study, you don't learn. |
Se Marco ___, cominciamo. (arrivare) | arriva | arrivo;arrivi | If Marco arrives, we'll start. |
Se avete domande, ___ pure! (voi, chiedere) | chiedete | chiediamo;chiedono | If you have questions, go ahead and ask! |
`},{id:"p54",it:"Vorrei, potresti, mi piacerebbe",en:"Making wishes and polite requests",table:[["polite","{vorrei}","{potresti}?","{potrebbe}?"],["wishes","mi {piacerebbe}","{sarebbe} bello"]],detect:/(?<![\p{L}])\p{L}{2,}(rei|resti|rebbe|remmo|reste|rebbero)(?![\p{L}])/iu,examples:[{it:"{Vorrei} un bicchiere d'acqua, per favore.",en:"I'd like a glass of water, please."},{it:"{Potresti} aiutarmi?",en:"Could you help me?"},{it:"Mi {piacerebbe} visitare Venezia.",en:"I'd love to visit Venice."}],bank:`
___ un bicchiere d'acqua, per favore. (polite) | Vorrei | Voglio;Volevo | I'd like a glass of water, please. |
___ aiutarmi? (tu) | Potresti | Potrei;Potrebbe | Could you help me? |
Mi ___ visitare Venezia. | piacerebbe | piace;piaceva | I'd love to visit Venice. |
___ chiudere la finestra, per favore? (Lei) | Potrebbe | Potresti;Potrei | Could you close the window, please? |
Al tuo posto, ___ di pi\xF9. (io, studiare) | studierei | studio;studiavo | In your place, I'd study more. |
Ci ___ venire con voi. | piacerebbe | piaceva;piace | We'd love to come with you. |
___ sapere a che ora parte il treno. (polite) | Vorrei | Voglio;Vorresti | I'd like to know what time the train leaves. |
Tu ___ un caff\xE8? (prendere) | prenderesti | prenderei;prenderebbe | Would you have a coffee? |
`,legacy:["g23"]},{id:"p55",it:"Vai, guarda, ascolta!",en:"Giving instructions and directions",table:[["tu!","guard{a}!","prend{i}!","sent{i}!","vieni!","va'!"]],detect:/(?:^|[.!?]\s+)(guarda|ascolta|vieni|vai|va'|prendi|senti|gira|aspetta|scusa|dimmi|leggi|apri|chiudi|metti)(?![\p{L}])/iu,examples:[{it:"{Guarda}! Che bello!",en:"Look! How beautiful!"},{it:"{Gira} a destra e poi {vai} dritto.",en:"Turn right and then go straight on."},{it:"{Aspetta} un momento!",en:"Wait a moment!"}],bank:`
___ qui, per favore! (venire, tu) | Vieni | Vengo;Viene | Come here, please! |
___ a destra! (girare, tu) | Gira | Giri;Giro | Turn right! |
___ attentamente! (ascoltare, tu) | Ascolta | Ascolti;Ascolto | Listen carefully! |
___ la finestra! (aprire, tu) | Apri | Apro;Aprivi | Open the window! |
Ragazzi, ___ il libro! (leggere, voi) | leggete | leggi;leggono | Kids, read the book! |
___ dritto e poi a sinistra. (andare, tu) | Vai / Va' | Vado;Andava | Go straight on and then left. |
___ questo! (guardare, tu) | Guarda | Guardi;Guardo | Look at this! |
___ un momento! (aspettare, tu) | Aspetta | Aspetti;Aspetto | Wait a moment! |
`,legacy:["g24"]},{id:"p56",it:"Non andare, non toccare!",en:"Giving warnings and negative instructions",formula:[["non","don't"],["+ -are / -ere / -ire","non toccare! non correre!"]],detect:/(?<![\p{L}])(non\s+(?:\p{L}+(?:are|ere|ire)(?![\p{L}])|\p{L}+(?:ate|ete|ite)(?=\s*!)))/iu,examples:[{it:"{Non toccare}! \xC8 caldo.",en:"Don't touch! It's hot."},{it:"{Non avere} paura.",en:"Don't be afraid."},{it:"Ragazzi, {non correte}!",en:"Kids, don't run!"}],bank:`
Non ___! \xC8 caldo. (toccare, tu) | toccare | tocca;tocchi | Don't touch! It's hot. |
Non ___ tardi! (tornare, tu) | tornare | torna;torni | Don't come back late! |
Non ___ paura! (avere, tu) | avere | hai;avevi | Don't be afraid! |
Ragazzi, non ___! (correre, voi) | correte | correre;corri | Kids, don't run! |
Non ___ niente a nessuno! (dire, tu) | dire | dici;dice | Don't say anything to anyone! |
Non ___ la porta! (aprire, tu) | aprire | apri;apre | Don't open the door! |
Ragazzi, non ___ troppo! (mangiare, voi) | mangiate | mangiare;mangia | Kids, don't eat too much! |
Non ti ___! (preoccuparsi, tu) | preoccupare | preoccupi;preoccupa | Don't worry! |
`,legacy:["g24"]},{id:"p57",it:"Che, dove, quando",en:"Adding information about people, places and events",table:[["che","il libro {che} leggo"],["dove","la citt\xE0 {dove} abito"],["quando","il giorno {quando}\u2026 / in cui\u2026"]],detect:/(?<=(?<![\p{L}])\p{L}{3,}\s)(?<!(?:volta|penso|pensi|pensa|credo|crede|dice|dicono|sai|so|sa|sembra|spiega|vero|più|meno|così|tanto|prima|dopo|ora|cosa|chiaro|certo|ecco|anche)\s)(che|dove|in cui|di cui)(?=\s+\p{L})/iu,examples:[{it:"Il libro {che} leggo \xE8 bellissimo.",en:"The book I'm reading is wonderful."},{it:"La citt\xE0 {dove} abito \xE8 piccola.",en:"The town where I live is small."},{it:"Il ragazzo {che} parla \xE8 mio fratello.",en:"The boy who's speaking is my brother."}],bank:`
Il libro ___ leggo \xE8 bellissimo. | che | dove;quando | The book I'm reading is wonderful. |
La citt\xE0 ___ abito \xE8 piccola. | dove | che;quando | The town where I live is small. |
Ricordo il giorno ___ ci siamo conosciuti. | quando | che;dove | I remember the day we met. |
Il ragazzo ___ parla \xE8 mio fratello. | che | dove;quando | The boy who's speaking is my brother. |
\xC8 il ristorante ___ mangiamo sempre. | dove | che;quando | It's the restaurant where we always eat. |
La ragazza ___ vedi \xE8 Anna. | che | dove;quando | The girl you can see is Anna. |
\xC8 il paese ___ \xE8 nata mia madre. | dove | che;quando | It's the village where my mother was born. |
Il film ___ abbiamo visto \xE8 vecchio. | che | dove;quando | The film we saw is old. |
`},{id:"p58",it:"Qualcuno, niente, troppo, abbastanza",en:"Talking about quantities and unnamed things",table:[["people","{qualcuno}","non\u2026 {nessuno}"],["things","{qualcosa}","non\u2026 {niente}"],["amount","{troppo}","{abbastanza}"]],detect:He("qualcuno","qualcosa","niente","nulla","nessuno","troppo","troppa","troppi","troppe","abbastanza"),examples:[{it:"C'\xE8 {qualcuno} alla porta.",en:"There's someone at the door."},{it:"Non ho mangiato {niente}.",en:"I haven't eaten anything."},{it:"Non ho {abbastanza} tempo.",en:"I don't have enough time."}],bank:`
C'\xE8 ___ alla porta. | qualcuno | qualcosa;niente | There's someone at the door. |
Non ho mangiato ___. | niente | qualcuno;troppo | I haven't eaten anything. |
Vuoi ___ da bere? | qualcosa | qualcuno;niente | Would you like something to drink? |
Ho mangiato ___: sto male! | troppo | abbastanza;niente | I ate too much: I feel ill! |
Non ho ___ soldi per il biglietto. | abbastanza | troppo;qualcuno | I don't have enough money for the ticket. |
Non c'\xE8 ___ in casa. | nessuno | niente;qualcuno | There's nobody at home. |
Ho ___ da dirti. | qualcosa | qualcuno;nessuno | I have something to tell you. |
C'\xE8 ___ gente al mercato! | troppa | troppo;abbastanza | There are too many people at the market! |
`},{id:"p59",it:"Secondo me, penso di s\xEC, credo di\u2026",en:"Sharing opinions and beliefs",table:[["opinion","{secondo me}","{penso che}\u2026","{credo che}\u2026"],["yes \xB7 no","{penso di s\xEC}","{credo di no}"]],detect:He("secondo me","secondo te","penso","pensi","credo","credi","mi sembra","d'accordo"),examples:[{it:"{Secondo me}, \xE8 una buona idea.",en:"In my opinion, it's a good idea."},{it:"Viene anche Marco? {Penso di s\xEC}.",en:"Is Marco coming too? I think so."},{it:"Che ne {pensi}?",en:"What do you think?"}],bank:`
___ me, \xE8 una buona idea. | Secondo | Penso;Credo | In my opinion, it's a good idea. |
Viene anche Marco? Penso ___ s\xEC. | di | che;a | Is Marco coming too? I think so. |
Credo ___ no. | di | che;a | I don't think so. |
___ di s\xEC. (I think so) | Penso | Secondo;Per | I think so. |
Secondo ___, chi vince? (you) | te | tu;ti | Who do you think will win? |
Sono ___ con te. | d'accordo | accordo;secondo | I agree with you. |
Che ne ___? (pensare, tu) | pensi | penso;pensa | What do you think? |
Credo ___ partire domani. | di | che;a | I think I'll leave tomorrow. |
`},{id:"p60",it:"Prima, poi, dopo, alla fine",en:"Telling a complete story in sequence",table:[["in order","{prima}","{poi}","{dopo}","{alla fine}"]],detect:He("prima","poi","dopo","alla fine","infine"),examples:[{it:"{Prima} mangiamo, {poi} usciamo.",en:"First we eat, then we go out."},{it:"{Dopo} pranzo facciamo una passeggiata.",en:"After lunch we go for a walk."},{it:"{Alla fine} il treno \xE8 arrivato.",en:"In the end the train arrived."}],bank:`
___ mangiamo, poi usciamo. | Prima | Dopo;Alla fine | First we eat, then we go out. |
Prima studio, ___ guardo un film. | poi | prima;mai | First I study, then I watch a film. |
___ pranzo facciamo una passeggiata. | Dopo | Poi;Prima | After lunch we go for a walk. |
Abbiamo aspettato tanto e ___ il treno \xE8 arrivato. | alla fine | prima;dopo di | We waited a long time and in the end the train arrived. |
___ di uscire, chiudo la finestra. | Prima | Dopo;Poi | Before going out, I close the window. |
Ci vediamo ___ la lezione. | dopo | poi;prima | See you after the lesson. |
___ tutto, grazie a tutti! | Prima di | Dopo di;Poi | First of all, thank you all! |
Mangio e ___ mi lavo i denti. | poi | prima;dopo di | I eat and then I brush my teeth. |
`}];
var PNEW=[{id:"p61",it:"Rosso, giallo, blu",en:"Colours",table:[["cambiano: -o, -a, -i, -e|", "|rosso|red", "|giallo|yellow", "|bianco|white", "|nero|black", "|grigio|grey", "|azzurro|light blue"], ["non cambiano|", "|verde|green", "|blu|blue", "|arancione|orange", "|rosa|pink", "|viola|purple", "|marrone|brown"]],detect:He("rosso","rossa","rossi","rosse","giallo","gialla","gialli","gialle","bianco","bianca","bianchi","bianche","nero","nera","neri","nere","grigio","grigia","grigi","azzurro","azzurra","azzurri","azzurre","verde","verdi","blu","arancione","arancioni","rosa","viola","marrone"),sets:[["rosso", "rossa", "rossi", "rosse"], ["giallo", "gialla", "gialli", "gialle"], ["bianco", "bianca", "bianchi", "bianche"], ["nero", "nera", "neri", "nere"], ["verde", "blu", "rosa", "viola"]],examples:[{"it": "La bandiera italiana \u00e8 verde, bianca e {rossa}.", "en": "The Italian flag is green, white and red."}, {"it": "Il cielo \u00e8 {azzurro}.", "en": "The sky is light blue."}, {"it": "Ho una maglia {blu}.", "en": "I have a blue top."}],bank:`
La bandiera italiana \u00e8 verde, bianca e ___. | rossa | rosso;rosse | The Italian flag is green, white and red. | Bandiera is feminine, so rossa.
Il cielo \u00e8 ___. | azzurro | azzurra;azzurri | The sky is light blue. | 
La neve \u00e8 ___. | bianca | bianco;bianche | Snow is white. | 
Il carbone \u00e8 ___. | nero | nera;neri | Coal is black. | 
La banana \u00e8 ___. | gialla | giallo;gialle | The banana is yellow. | 
Il limone \u00e8 ___. | giallo | gialla;gialli | The lemon is yellow. | 
Il pomodoro \u00e8 ___. | rosso | rossa;rossi | The tomato is red. | 
Le rose sono ___. | rosse | rosso;rossa | The roses are red. | 
I mattoncini sono ___. | gialli | giallo;gialla | The bricks are yellow. | 
Ho una maglia ___. | blu | blua;blui | I have a blue top. | Blu never changes.
L'erba \u00e8 ___. | verde | verda;verdo | The grass is green. | Verde ends in -e: verde, verdi.
Il gatto \u00e8 ___. (black) | nero | nera;neri | The cat is black. | 
La casa \u00e8 ___. (white) | bianca | bianco;bianchi | The house is white. | 
Il mare \u00e8 ___. (blue) | blu / azzurro |  | The sea is blue. | 
Le arance sono ___. (orange) | arancioni | arancione;arancia | The oranges are orange. | Arancione adds -i in the plural.
`},
{id:"p62",it:"Uno, due, tre",en:"Numbers, part 1: 0 to 20",table:[["0\u201310|", "|zero|0", "|uno|1", "|due|2", "|tre|3", "|quattro|4", "|cinque|5", "|sei|6", "|sette|7", "|otto|8", "|nove|9", "|dieci|10"], ["11\u201320|", "|undici|11", "|dodici|12", "|tredici|13", "|quattordici|14", "|quindici|15", "|sedici|16", "|diciassette|17", "|diciotto|18", "|diciannove|19", "|venti|20"]],detect:He("zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove","venti"),sets:[["uno", "due", "tre", "quattro", "cinque"], ["sei", "sette", "otto", "nove", "dieci"], ["undici", "dodici", "tredici", "quattordici", "quindici"], ["sedici", "diciassette", "diciotto", "diciannove", "venti"]],examples:[{"it": "Ho {due} fratelli.", "en": "I have two brothers."}, {"it": "Ci sono {dodici} mesi in un anno.", "en": "There are twelve months in a year."}, {"it": "Un mattoncino ha {otto} bottoncini.", "en": "A brick has eight studs."}],bank:`
Uno, due, ___. | tre | tra;tri | One, two, three. | 
Una settimana ha ___ giorni. | sette | sei;otto | A week has seven days. | 
Un anno ha ___ mesi. | dodici | dieci;undici | A year has twelve months. | 
Ho ___ dita nelle mani. | dieci | otto;dodici | I have ten fingers. | 
Un mattoncino LEGO 2\u00d74 ha ___ bottoncini. | otto | sette;nove | A 2\u00d74 brick has eight studs. | 
Un triangolo ha ___ lati. | tre | due;quattro | A triangle has three sides. | 
Un quadrato ha ___ lati. | quattro | tre;cinque | A square has four sides. | 
Dopo dodici viene ___. | tredici | quattordici;undici | After twelve comes thirteen. | 
Cinque pi\u00f9 cinque fa ___. | dieci | dodici;nove | Five plus five is ten. | 
Quindici meno cinque fa ___. | dieci | undici;nove | Fifteen minus five is ten. | 
Una squadra di calcio ha ___ giocatori. | undici | dieci;dodici | A football team has eleven players. | 
0 = ___ | zero |  | 0 | 
13 = ___ | tredici |  | 13 | Tre + dici.
16 = ___ | sedici |  | 16 | 
17 = ___ | diciassette |  | 17 | 
19 = ___ | diciannove |  | 19 | Dici + annove: dicia-nnove.
20 = ___ | venti |  | 20 | 
`},
{id:"p63",it:"Venti, trenta, quaranta",en:"Numbers, part 2: 21 to 100",table:[["le decine|", "|venti|20", "|trenta|30", "|quaranta|40", "|cinquanta|50", "|sessanta|60", "|settanta|70", "|ottanta|80", "|novanta|90", "|cento|100"], ["si uniscono|", "|ventuno|21", "|ventidue|22", "|ventotto|28", "|trentatr\u00e9|33", "|quarantacinque|45", "|novantanove|99"]],detect:/(?<![\p{L}'\u2019])((?:vent|trent|quarant|cinquant|sessant|settant|ottant|novant)(?:i|a|uno|un|due|tre|tr\u00e9|quattro|cinque|sei|sette|otto|nove)?|cento)(?![\p{L}])/iu,sets:[["venti", "trenta", "quaranta", "cinquanta"], ["sessanta", "settanta", "ottanta", "novanta"]],examples:[{"it": "Un'ora ha {sessanta} minuti.", "en": "An hour has sixty minutes."}, {"it": "Mia nonna ha {ottantotto} anni.", "en": "My grandmother is eighty-eight."}, {"it": "Un secolo ha {cento} anni.", "en": "A century has a hundred years."}],bank:`
30 = ___ | trenta |  | 30 | 
40 = ___ | quaranta |  | 40 | 
50 = ___ | cinquanta |  | 50 | 
70 = ___ | settanta |  | 70 | 
90 = ___ | novanta |  | 90 | 
21 = ___ | ventuno |  | 21 | The ten loses its last vowel before uno and otto.
28 = ___ | ventotto |  | 28 | The ten loses its last vowel before uno and otto.
33 = ___ | trentatr\u00e9 | trentatre | 33 | With tre at the end, the accent goes on the \u00e9.
45 = ___ | quarantacinque |  | 45 | 
56 = ___ | cinquantasei |  | 56 | 
99 = ___ | novantanove |  | 99 | 
100 = ___ | cento |  | 100 | 
Un'ora ha ___ minuti. | sessanta | cinquanta;settanta | An hour has sixty minutes. | 
Un secolo ha ___ anni. | cento | mille;novanta | A century has a hundred years. | 
Dopo ottanta viene ottant___. (81) | uno | un;una | 81 | Drop the final vowel only for the ten: ottantuno.
Quanti anni hai? Ho ___. (35) | trentacinque |  | How old are you? I'm thirty-five. | 
`},
{id:"p64",it:"Cento, mille, un milione",en:"Numbers, part 3: hundreds, thousands, prices and years",table:[["le centinaia|", "|cento|100", "|duecento|200", "|trecento|300", "|cinquecento|500", "|novecento|900"], ["le migliaia|", "|mille|1.000", "|duemila|2.000", "|diecimila|10.000", "|un milione|1.000.000"], ["i prezzi|", "|un euro e venti|1,20 \u20ac", "|due euro e cinquanta|2,50 \u20ac", "|quindici euro|15 \u20ac"]],detect:/(?<![\p{L}'\u2019])(\p{L}*(?:cento|mille|mila|milione|milioni)|euro)(?![\p{L}])/iu,sets:[["cento", "duecento", "trecento", "cinquecento"], ["mille", "duemila", "tremila", "diecimila"]],examples:[{"it": "Il caff\u00e8 costa {un euro} e venti.", "en": "The coffee costs one euro twenty."}, {"it": "Il mattoncino \u00e8 nato nel {millenovecentocinquantotto}.", "en": "The brick was born in 1958."}, {"it": "Il Colosseo ha quasi {duemila} anni.", "en": "The Colosseum is nearly two thousand years old."}],bank:`
100 = ___ | cento |  | 100 | 
200 = ___ | duecento |  | 200 | 
500 = ___ | cinquecento |  | 500 | 
1.000 = ___ | mille |  | 1,000 | 
2.000 = ___ | duemila |  | 2,000 | Mille becomes mila in the plural: duemila, tremila.
3.000 = ___ | tremila |  | 3,000 | 
10.000 = ___ | diecimila |  | 10,000 | 
1.000.000 = ___ | un milione |  | 1,000,000 | 
Il caff\u00e8 costa 1,20 \u20ac: un euro e ___. | venti | dodici;ventesimo | The coffee costs 1.20. | 
Il gelato costa 2,50 \u20ac: due euro e ___. | cinquanta | quindici;cinque | The ice cream costs 2.50. | 
Il biglietto costa 15 \u20ac: ___ euro. | quindici | cinquanta;cinque | The ticket costs 15 euros. | 
Un millennio ha ___ anni. | mille | cento;diecimila | A millennium has a thousand years. | 
Nel 2000: nel ___. | duemila | duecento;mila | In the year 2000. | 
1958 = millenovecento___. | cinquantotto | cinquantaotto;cinquanta otto | 1958 | Say the year as one long number.
Un euro e ___ centesimi: 1,05 \u20ac. | cinque | quinto;quindici | 1.05 | 
`},
{id:"p65",it:"Luned\u00ec, marted\u00ec, mercoled\u00ec",en:"Days of the week",table:[["i giorni|", "|luned\u00ec|Monday", "|marted\u00ec|Tuesday", "|mercoled\u00ec|Wednesday", "|gioved\u00ec|Thursday", "|venerd\u00ec|Friday", "|sabato|Saturday", "|domenica|Sunday"], ["come si dice|", "|domenica|on Sunday", "|il sabato|every Saturday", "|oggi \u00e8 luned\u00ec|today is Monday"]],detect:He("luned\u00ec","marted\u00ec","mercoled\u00ec","gioved\u00ec","venerd\u00ec","sabato","domenica"),sets:[["luned\u00ec", "marted\u00ec", "mercoled\u00ec", "gioved\u00ec", "venerd\u00ec", "sabato", "domenica"]],examples:[{"it": "{Luned\u00ec} vado a scuola.", "en": "On Monday I go to school."}, {"it": "La {domenica} non lavoro.", "en": "On Sundays I don't work."}, {"it": "Il {sabato} giochiamo a calcio.", "en": "Every Saturday we play football."}],bank:`
Dopo luned\u00ec viene ___. | marted\u00ec | mercoled\u00ec;gioved\u00ec | After Monday comes Tuesday. | 
Prima di domenica c'\u00e8 ___. | sabato | venerd\u00ec;luned\u00ec | Before Sunday is Saturday. | 
Il giorno dopo mercoled\u00ec \u00e8 ___. | gioved\u00ec | marted\u00ec;venerd\u00ec | The day after Wednesday is Thursday. | 
Il weekend \u00e8 sabato e ___. | domenica | venerd\u00ec;luned\u00ec | The weekend is Saturday and Sunday. | 
In Italia la settimana comincia di ___. | luned\u00ec | domenica;sabato | In Italy the week starts on Monday. | 
Oggi \u00e8 luned\u00ec, domani \u00e8 ___. | marted\u00ec | mercoled\u00ec;domenica | Today is Monday, tomorrow is Tuesday. | 
Ieri era venerd\u00ec, oggi \u00e8 ___. | sabato | gioved\u00ec;domenica | Yesterday was Friday, today is Saturday. | 
Quanti giorni ha la settimana? ___. | sette | sei;otto | How many days in a week? Seven. | 
Wednesday = ___ | mercoled\u00ec |  | Wednesday | The accent is on the last letter.
Thursday = ___ | gioved\u00ec |  | Thursday | 
Friday = ___ | venerd\u00ec |  | Friday | 
Tuesday = ___ | marted\u00ec |  | Tuesday | 
Saturday = ___ | sabato |  | Saturday | 
___ non lavoro, resto a casa. (on Sundays) | La domenica | Domenica \u00e8;In domenica | On Sundays I don't work, I stay home. | la domenica = every Sunday.
`},
{id:"p66",it:"Gennaio, febbraio, marzo",en:"Months of the year",table:[["i mesi (1)|", "|gennaio|January", "|febbraio|February", "|marzo|March", "|aprile|April", "|maggio|May", "|giugno|June"], ["i mesi (2)|", "|luglio|July", "|agosto|August", "|settembre|September", "|ottobre|October", "|novembre|November", "|dicembre|December"]],detect:He("gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"),sets:[["gennaio", "febbraio", "marzo", "aprile"], ["maggio", "giugno", "luglio", "agosto"], ["settembre", "ottobre", "novembre", "dicembre"]],examples:[{"it": "Il mio compleanno \u00e8 in {maggio}.", "en": "My birthday is in May."}, {"it": "{Agosto} \u00e8 un mese caldo.", "en": "August is a hot month."}, {"it": "Il Natale \u00e8 a {dicembre}.", "en": "Christmas is in December."}],bank:`
Dopo gennaio viene ___. | febbraio | marzo;dicembre | After January comes February. | 
Il mese prima di marzo \u00e8 ___. | febbraio | aprile;gennaio | The month before March is February. | 
Il primo mese dell'anno \u00e8 ___. | gennaio | febbraio;dicembre | The first month is January. | 
L'ultimo mese dell'anno \u00e8 ___. | dicembre | novembre;gennaio | The last month is December. | 
Il Natale \u00e8 a ___. | dicembre | novembre;gennaio | Christmas is in December. | 
Ferragosto \u00e8 ad ___. | agosto | aprile;ottobre | Ferragosto is in August. | Use ad before a vowel: ad agosto, ad aprile.
Dopo giugno viene ___. | luglio | agosto;maggio | After June comes July. | 
Aprile, giugno, settembre e ___ hanno trenta giorni. | novembre | ottobre;dicembre | April, June, September and November have 30 days. | 
Il mio compleanno \u00e8 ___ maggio. (in) | a | di;da | My birthday is in May. | a maggio or in maggio.
March = ___ | marzo |  | March | 
May = ___ | maggio |  | May | Two g's, one o at the end.
June = ___ | giugno |  | June | 
July = ___ | luglio |  | July | 
Quanti mesi ha un anno? ___. | dodici | dieci;undici | How many months in a year? Twelve. | 
`},
{id:"p67",it:"La primavera, l'estate",en:"Seasons",table:[["le stagioni|", "|la primavera|spring", "|l'estate|summer", "|l'autunno|autumn", "|l'inverno|winter"], ["quando?|", "|in primavera|in spring", "|d'estate / in estate|in summer", "|in autunno|in autumn", "|in inverno|in winter"]],detect:He("primavera","estate","autunno","inverno","stagione","stagioni"),sets:[["primavera", "estate", "autunno", "inverno"]],examples:[{"it": "In {primavera} i fiori sono belli.", "en": "In spring the flowers are beautiful."}, {"it": "D'{estate} fa molto caldo.", "en": "In summer it is very hot."}, {"it": "In {inverno} nevica.", "en": "In winter it snows."}],bank:`
In ___ nevica. | inverno | estate;primavera | In winter it snows. | 
In ___ fa molto caldo. | estate | inverno;autunno | In summer it is very hot. | 
La stagione dopo l'inverno \u00e8 la ___. | primavera | estate;autunno | After winter comes spring. | 
La stagione prima dell'inverno \u00e8 l'___. | autunno | estate;primavera | Before winter comes autumn. | 
Le foglie cadono in ___. | autunno | primavera;estate | Leaves fall in autumn. | 
Le vacanze al mare sono d'___. | estate | inverno;autunno | Beach holidays are in summer. | 
Il Natale \u00e8 in ___. | inverno | estate;primavera | Christmas is in winter. | 
Quante stagioni ci sono? ___. | quattro | tre;cinque | How many seasons are there? Four. | 
Spring = ___ | primavera |  | Spring | 
Summer = ___ | estate |  | Summer | Estate is feminine: l'estate.
Autumn = ___ | autunno |  | Autumn | 
Winter = ___ | inverno |  | Winter | 
D'estate o in estate: tutti e due vanno ___. | bene | male;mai | Both d'estate and in estate are fine. | 
`},
{id:"p68",it:"Che giorno \u00e8 oggi? \u00c8 il cinque maggio",en:"Saying the date",table:[["la data|", "|il cinque maggio|the 5th of May", "|il due aprile|2 April", "|il ventuno giugno|21 June", "|il primo gennaio|1 January"], ["le domande|", "|Che giorno \u00e8 oggi?|What's the date today?", "|Quanti ne abbiamo oggi?|What's the date?", "|Quando \u00e8 il tuo compleanno?|When is your birthday?"]],detect:/(?<![\p{L}'\u2019])(il\s+(?:primo|[\p{L}]+)\s+(?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre))(?![\p{L}])/iu,sets:[],examples:[{"it": "Oggi \u00e8 {il dieci} novembre.", "en": "Today is the tenth of November."}, {"it": "Il mio compleanno \u00e8 {il tre} luglio.", "en": "My birthday is the third of July."}, {"it": "{Il primo} gennaio \u00e8 Capodanno.", "en": "The first of January is New Year's Day."}],bank:`
___ gennaio \u00e8 Capodanno. (1st) | Il primo | L'uno;Il uno | The 1st of January is New Year's Day. | Only the first of the month uses primo.
Natale \u00e8 il ___ dicembre. (25th) | venticinque | venticinquesimo;primo | Christmas is on the 25th of December. | 
Il mio compleanno \u00e8 il ___ maggio. (3rd) | tre | terzo;tri | My birthday is on the 3rd of May. | After the first, use normal numbers: il tre, il dieci.
Che giorno \u00e8 oggi? Oggi ___ luned\u00ec. | \u00e8 | sono;ha | What's the date today? Today is Monday. | 
Quanti ne abbiamo oggi? Ne abbiamo ___. (12) | dodici | dodicesimo;dieci | What's the date? The 12th. | 
Sono nato ___ 1990. | nel | in;a | I was born in 1990. | 
Il ___ ottobre \u00e8 il mio compleanno. (8th) | otto | ottavo;ottantotto | The 8th of October is my birthday. | 
Oggi \u00e8 ___ cinque marzo. | il | lo;l' | Today is the 5th of March. | 
___ sette giugno vado al mare. (On the 7th) | Il | Nel;Al | On the 7th of June I go to the sea. | 
Il giorno dell'Epifania \u00e8 il ___ gennaio. (6th) | sei | sesto;sessanta | Epiphany is on the 6th of January. | 
Oggi \u00e8 il quindici agosto: Ferragosto \u00e8 ___. | oggi | ieri;mai | Today is the 15th of August: Ferragosto is today. | 
`},
{id:"p69",it:"Che ore sono? Sono le tre",en:"Telling the time",table:[["che ore sono?|", "|\u00c8 l'una|It's one o'clock", "|Sono le due|It's two", "|Sono le tre e un quarto|3:15", "|Sono le tre e mezza|3:30", "|Sono le quattro meno un quarto|3:45", "|\u00c8 mezzogiorno|It's noon", "|\u00c8 mezzanotte|It's midnight"], ["a che ora?|", "|Alle otto|at eight", "|All'una|at one", "|A mezzogiorno|at noon", "|Alle sette e mezza|at 7:30"]],detect:He("sono le","\u00e8 l'una","all'una","mezzogiorno","mezzanotte","e mezza","un quarto","che ore sono","a che ora"),sets:[["mezzogiorno", "mezzanotte"]],examples:[{"it": "{Sono le} nove.", "en": "It's nine o'clock."}, {"it": "La lezione comincia {alle} dieci.", "en": "The lesson starts at ten."}, {"it": "Pranzo a {mezzogiorno}.", "en": "I have lunch at noon."}],bank:`
Che ore sono? ___ le tre. | Sono | \u00c8;Ha | What time is it? It's three. | 
Che ore sono? ___ l'una. | \u00c8 | Sono;Sei | What time is it? It's one. | 
La lezione comincia ___ nove. | alle | a le;le | The lesson starts at nine. | 
Il treno parte ___ una e mezza. | all' | alle;a l' | The train leaves at half past one. | One o'clock is singular: all'una.
Sono le tre e ___. (3:30) | mezza | mezzo;met\u00e0 | It's half past three. | 
Sono le tre e un ___. (3:15) | quarto | quinto;terzo | It's a quarter past three. | 
Sono le sette ___ un quarto. (6:45) | meno | e;pi\u00f9 | It's a quarter to seven. | Meno = minus.
A ___ si pranza. (noon) | mezzogiorno | mezzanotte;mezza | We have lunch at noon. | 
A ___ si dorme. (midnight) | mezzanotte | mezzogiorno;mezza | We sleep at midnight. | 
Il negozio apre ___ nove. (at) | alle | a;in | The shop opens at nine. | 
A che ora mangi? ___ una. (at one) | All' | Alle;A l' | At what time do you eat? At one. | 
2:00 = ___ due. | Sono le | \u00c8 le;Sono l' | It's two o'clock. | 
`},
{id:"p70",it:"Il suo libro, la nostra casa",en:"His, her, our and their",table:[["suo|", "|il suo libro|his / her book", "|la sua casa|his / her house", "|i suoi libri|", "|le sue case|"], ["nostro|", "|il nostro libro|our book", "|la nostra casa|", "|i nostri libri|", "|le nostre case|"], ["vostro|", "|il vostro libro|your (pl.) book", "|la vostra casa|", "|i vostri libri|", "|le vostre case|"], ["loro|", "|il loro libro|their book", "|la loro casa|", "|i loro libri|", "|le loro case|"]],detect:He("suo","sua","suoi","sue","nostro","nostra","nostri","nostre","vostro","vostra","vostri","vostre","loro"),sets:[["suo", "sua", "suoi", "sue"], ["nostro", "nostra", "nostri", "nostre"], ["vostro", "vostra", "vostri", "vostre"]],examples:[{"it": "{Il suo} nome \u00e8 Marco.", "en": "His name is Marco."}, {"it": "{La nostra} citt\u00e0 \u00e8 bella.", "en": "Our town is beautiful."}, {"it": "{Il loro} cane \u00e8 grande.", "en": "Their dog is big."}],bank:`
Marco ha un libro. ___ libro \u00e8 rosso. | Il suo | La sua;I suoi | Marco has a book. His book is red. | 
Anna ha una casa. ___ casa \u00e8 grande. | La sua | Il suo;Le sue | Anna has a house. Her house is big. | 
Noi abbiamo un gatto. ___ gatto \u00e8 nero. | Il nostro | La nostra;I nostri | We have a cat. Our cat is black. | 
Noi abbiamo una macchina. ___ macchina \u00e8 nuova. | La nostra | Il nostro;Le nostre | We have a car. Our car is new. | 
Voi avete due figli. ___ figli sono simpatici. | I vostri | Il vostro;Le vostre | You have two kids. Your kids are nice. | 
Loro hanno una casa. ___ casa \u00e8 bella. | La loro | La lora;Il loro | They have a house. Their house is beautiful. | Loro never changes.
Maria ama ___ fratello. (her) | suo | sua;il suo | Maria loves her brother. | No article with a singular family member.
I ragazzi amano ___ professori. (their) | i loro | loro;le loro | The boys love their teachers. | 
Mi piace la ___ citt\u00e0. (our) | nostra | nostro;nostre | I like our town. | 
Dov'\u00e8 ___ casa? (your, pl.) | la vostra | il vostro;le vostre | Where is your house? | 
Il ___ cane \u00e8 simpatico. (his) | suo | sua;sui | His dog is friendly. | 
Sono ___ amici. (their) | i loro | gli loro;le loro | They are their friends. | 
`},
{id:"p71",it:"Del, sul, dal",en:"Little words with the, part 2: di, su, da + the",table:[["di + the", "di + il|del", "di + la|della", "di + i|dei", "di + le|delle"], ["su + the", "sul", "sulla", "sui", "sulle"], ["da + the", "dal", "dalla", "dai", "dalle"]],detect:He("del","della","dello","dei","degli","delle","sul","sulla","sullo","sui","sulle","dal","dalla","dallo","dai","dalle"),sets:[["del", "della", "dei", "delle"], ["sul", "sulla", "sui", "sulle"], ["dal", "dalla", "dai", "dalle"]],examples:[{"it": "Il libro {del} professore \u00e8 nuovo.", "en": "The teacher's book is new."}, {"it": "Il gatto \u00e8 {sul} tavolo.", "en": "The cat is on the table."}, {"it": "Vengo {dalla} stazione.", "en": "I'm coming from the station."}],bank:`
Il libro ___ professore. (of the) | del | dello;di il | The teacher's book. | 
La casa ___ nonna. (of the) | della | del;dalla | Grandma's house. | 
I giocattoli ___ bambini. (of the) | dei | dai;del | The children's toys. | 
Il gatto \u00e8 ___ tavolo. (on the) | sul | nel;dal | The cat is on the table. | 
La borsa \u00e8 ___ sedia. (on the) | sulla | nella;dalla | The bag is on the chair. | 
Vengo ___ stazione. (from the) | dalla | della;sulla | I'm coming from the station. | 
Torno ___ lavoro. (from the) | dal | del;sul | I'm coming back from work. | 
Le chiavi ___ macchina. (of the) | della | dalla;sulla | The car keys. | 
I fiori sono ___ tavolo. (on the) | sul | del;dal | The flowers are on the table. | 
Il treno parte ___ binario tre. (from the) | dal | del;sul | The train leaves from platform three. | 
Le foto ___ gladiatori. (of the) | dei | dai;sui | The photos of the gladiators. | 
I libri sono ___ scaffale. (on the) | sullo | sul;sulla | The books are on the shelf. | Scaffale takes lo (s + consonant): sullo scaffale.
Il libro ___ studente. (of the) | dello | del;della | The student's book. | Lo goes before s + consonant: dello studente.
`},
{id:"p72",it:"Dormo, apro, finisco",en:"Verbs in -ire",table:[["|dormire|to sleep", "io|dormo|I sleep", "tu|dormi|you sleep", "lui/lei|dorme|he, she sleeps", "noi|dormiamo|we sleep", "voi|dormite|you (pl.) sleep", "loro|dormono|they sleep"], ["|finire (-isc-)|to finish", "io|finisco|I finish", "tu|finisci|you finish", "lui/lei|finisce|he, she finishes", "noi|finiamo|we finish", "voi|finite|you (pl.) finish", "loro|finiscono|they finish"]],detect:/(?<![\p{L}'\u2019])((?:dorm|part|apr|sent|vest|serv|segu)(?:o|i|e|iamo|ite|ono)|(?:fin|prefer|cap|pul|costru)(?:isco|isci|isce|iamo|ite|iscono))(?![\p{L}])/iu,sets:[["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"], ["parto", "parti", "parte", "partiamo", "partite", "partono"], ["apro", "apri", "apre", "apriamo", "aprite", "aprono"], ["finisco", "finisci", "finisce", "finiamo", "finite", "finiscono"]],examples:[{"it": "{Dormo} otto ore.", "en": "I sleep eight hours."}, {"it": "Il film {finisce} alle dieci.", "en": "The film ends at ten."}, {"it": "I fornai {aprono} i forni.", "en": "The bakers open the ovens."}],bank:`
Io ___ (dormire) otto ore. | dormo | dorme;dormi | I sleep eight hours. | 
Tu ___ (partire) domani? | parti | parte;partono | Are you leaving tomorrow? | 
Lei ___ (finire) il lavoro. | finisce | finiscono;finisci | She finishes the work. | Finire adds -isc- except for noi and voi.
Noi ___ (aprire) la porta. | apriamo | aprite;aprono | We open the door. | 
Voi ___ (capire)? | capite | capiamo;capisce | Do you understand? | Capire is like finire, but noi/voi have no -isc-.
Loro ___ (finire) alle sei. | finiscono | finiono;finisce | They finish at six. | 
Io ___ (preferire) il caff\u00e8. | preferisco | preferisce;preferio | I prefer coffee. | 
Il treno ___ (partire) alle otto. | parte | parto;parti | The train leaves at eight. | 
Tu ___ (dormire) bene? | dormi | dorme;dormo | Do you sleep well? | 
Marco ___ (sentire) la musica. | sente | sento;senti | Marco hears the music. | 
Noi ___ (dormire) poco. | dormiamo | dormimo;dormite | We sleep little. | 
Loro ___ (aprire) il negozio. | aprono | aprano;aprite | They open the shop. | 
Io ___ (finire) di mangiare. | finisco | finio;finisce | I finish eating. | 
Voi ___ (partire) con il treno. | partite | partete;partono | You leave by train. | 
`},
{id:"p73",it:"Vengo, dico, esco",en:"Three irregular verbs: venire, dire, uscire",table:[["|venire|to come", "io|vengo|I come", "tu|vieni|you come", "lui/lei|viene|he, she comes", "noi|veniamo|we come", "voi|venite|you (pl.) come", "loro|vengono|they come"], ["|dire|to say", "io|dico|I say", "tu|dici|you say", "lui/lei|dice|he, she says", "noi|diciamo|we say", "voi|dite|you (pl.) say", "loro|dicono|they say"], ["|uscire|to go out", "io|esco|I go out", "tu|esci|you go out", "lui/lei|esce|he, she goes out", "noi|usciamo|we go out", "voi|uscite|you (pl.) go out", "loro|escono|they go out"]],detect:He("vengo","vieni","viene","veniamo","venite","vengono","dico","dici","dice","diciamo","dite","dicono","esco","esci","esce","usciamo","uscite","escono"),sets:[["vengo", "vieni", "viene", "veniamo", "venite", "vengono"], ["dico", "dici", "dice", "diciamo", "dite", "dicono"], ["esco", "esci", "esce", "usciamo", "uscite", "escono"]],examples:[{"it": "{Vengo} da Roma.", "en": "I come from Rome."}, {"it": "Che cosa {dici}?", "en": "What do you say?"}, {"it": "Stasera {esco} con gli amici.", "en": "Tonight I'm going out with friends."}],bank:`
Io ___ da Milano. (venire) | vengo | viene;vieni | I come from Milan. | 
Tu ___ alla festa? (venire) | vieni | viene;vengo | Are you coming to the party? | 
Lui ___ domani. (venire) | viene | vieni;vengono | He's coming tomorrow. | 
Noi ___ dalla Spagna. (venire) | veniamo | venite;vengono | We come from Spain. | 
Loro ___ in treno. (venire) | vengono | veniamo;viene | They come by train. | 
Io ___ la verit\u00e0. (dire) | dico | dici;dice | I tell the truth. | 
Che cosa ___ tu? (dire) | dici | dico;dice | What do you say? | 
Lei ___ di s\u00ec. (dire) | dice | dici;dicono | She says yes. | 
Noi ___ grazie. (dire) | diciamo | dite;dicono | We say thank you. | 
Loro ___ che \u00e8 vero. (dire) | dicono | dicano;dice | They say it's true. | 
Io ___ alle otto. (uscire) | esco | usco;esce | I go out at eight. | Uscire changes its stem: esco, esci, esce, but usciamo, uscite.
Tu ___ stasera? (uscire) | esci | usci;esce | Are you going out tonight? | 
Noi ___ insieme. (uscire) | usciamo | escamo;uscite | We go out together. | 
Voi ___ presto. (uscire) | uscite | escite;escono | You go out early. | 
`},
{id:"p74",it:"La madre, il fratello, la nonna",en:"Family",table:[["maschile|", "|il padre|father", "|il fratello|brother", "|il nonno|grandfather", "|lo zio|uncle", "|il figlio|son", "|il cugino|cousin (m.)"], ["femminile|", "|la madre|mother", "|la sorella|sister", "|la nonna|grandmother", "|la zia|aunt", "|la figlia|daughter", "|la cugina|cousin (f.)"]],detect:He("madre","padre","fratello","fratelli","sorella","sorelle","nonno","nonna","nonni","zio","zia","zii","figlio","figlia","figli","cugino","cugina","genitori","nipote","marito","moglie"),sets:[["madre", "padre", "fratello", "sorella"], ["nonno", "nonna", "zio", "zia"], ["figlio", "figlia", "cugino", "cugina"]],examples:[{"it": "Mia {madre} si chiama Anna.", "en": "My mother is called Anna."}, {"it": "Ho un {fratello} e due sorelle.", "en": "I have a brother and two sisters."}, {"it": "I miei {nonni} abitano a Roma.", "en": "My grandparents live in Rome."}],bank:`
Il padre di mio padre \u00e8 mio ___. | nonno | zio;cugino | My father's father is my grandfather. | 
La sorella di mia madre \u00e8 mia ___. | zia | cugina;nonna | My mother's sister is my aunt. | 
Il figlio di mio zio \u00e8 mio ___. | cugino | fratello;nipote | My uncle's son is my cousin. | 
Mia madre e mio padre sono i miei ___. | genitori | nonni;figli | My mum and dad are my parents. | 
Ho un fratello e una ___. | sorella | sorello;fratella | I have a brother and a sister. | 
La madre di mia madre \u00e8 mia ___. | nonna | zia;sorella | My mother's mother is my grandmother. | 
Il figlio di mio fratello \u00e8 mio ___. | nipote | cugino;zio | My brother's son is my nephew. | Nipote also means grandchild.
Io sono la ___ dei miei genitori. (daughter) | figlia | figlio;sorella | I am my parents' daughter. | 
___ madre si chiama Anna. (My) | Mia | La mia;Mio | My mother is called Anna. | No article with singular family members: mia madre.
I miei ___ abitano a Napoli. (grandparents) | nonni | nonne;zii | My grandparents live in Naples. | 
Mio ___ si chiama Paolo. (uncle) | zio | zia;cugina | My uncle is called Paolo. | 
Lei \u00e8 la mia ___. (sister) | sorella | fratello;madre | She is my sister. | 
`},
{id:"p75",it:"Un caff\u00e8, per favore",en:"Ordering food and drink",table:[["al bar|", "|Un caff\u00e8, per favore.|A coffee, please.", "|Che cosa prende?|What will you have?", "|Vorrei un cornetto.|I'd like a croissant.", "|Il conto, per favore.|The bill, please."], ["al ristorante|", "|Il men\u00f9, per favore.|The menu, please.", "|Un tavolo per due.|A table for two.", "|Da bere?|Anything to drink?", "|Buon appetito!|Enjoy your meal!"]],detect:He("caff\u00e8","conto","men\u00f9","tavolo","cornetto","cameriere","cameriera","da bere","buon appetito","per favore","prende"),sets:[["caff\u00e8", "cornetto", "panino", "gelato"], ["acqua", "vino", "birra", "succo"]],examples:[{"it": "{Un caff\u00e8}, per favore.", "en": "A coffee, please."}, {"it": "{Il conto}, per favore.", "en": "The bill, please."}, {"it": "Per me {la pasta} al pomodoro.", "en": "For me, pasta with tomato."}],bank:`
___ un caff\u00e8, per favore. | Vorrei | Voglio;Prendi | I'd like a coffee, please. | Vorrei is the polite way to ask.
Il ___, per favore. (the bill) | conto | conte;costo | The bill, please. | 
Un tavolo ___ due. | per | di;da | A table for two. | 
___ appetito! | Buon | Buono;Bene | Enjoy your meal! | 
Che cosa ___ da bere? (formal) | prende | prendi;prendo | What will you have to drink? | Prende is the polite form.
Acqua ___ o naturale? (sparkling) | frizzante | piccante;fresca | Sparkling or still water? | 
Vorrei il ___, per favore. (menu) | men\u00f9 | meno;mondo | I'd like the menu, please. | 
Una birra, ___ favore. | per | di;da | A beer, please. | 
Per ___, un caff\u00e8. (me) | me | mi;io | For me, a coffee. | 
Posso avere il ___? (the bill) | conto | costo;conte | Can I have the bill? | 
La pizza \u00e8 ___ buona! (very) | molto | molti;molta | The pizza is very good. | 
Scusi, ___ un cornetto, per favore. (I'd like) | vorrei | vuole;vorrebbe | Excuse me, I'd like a croissant, please. | 
`},
{id:"p76",it:"Dov'\u00e8 la stazione?",en:"Places and directions",table:[["i luoghi|", "|la stazione|station", "|la farmacia|pharmacy", "|il mercato|market", "|la piazza|square", "|la banca|bank", "|l'ospedale|hospital", "|il museo|museum"], ["le direzioni|", "|a destra|to the right", "|a sinistra|to the left", "|sempre dritto|straight on", "|vicino a|near", "|lontano da|far from", "|accanto a|next to", "|di fronte a|opposite"]],detect:He("stazione","farmacia","piazza","museo","banca","ospedale","dritto","destra","sinistra","vicino","lontano","accanto","dov'\u00e8","dove sono"),sets:[["destra", "sinistra", "dritto"], ["vicino", "lontano", "accanto"]],examples:[{"it": "Dov'{\u00e8} la stazione?", "en": "Where is the station?"}, {"it": "Vai {sempre dritto}, poi a destra.", "en": "Go straight on, then right."}, {"it": "La farmacia \u00e8 {vicino} alla piazza.", "en": "The pharmacy is near the square."}],bank:`
Dov'___ la stazione? | \u00e8 | sono;ha | Where is the station? | 
Dove ___ i bagni? | sono | \u00e8;ha | Where are the toilets? | 
Vai sempre ___. (straight) | dritto | destra;sinistra | Go straight on. | 
Gira ___ destra. | a | in;da | Turn right. | 
Il museo \u00e8 ___ alla piazza. (near) | vicino | lontano;dritto | The museum is near the square. | 
La banca \u00e8 ___. (to the left) | a sinistra | a destra;dritto | The bank is on the left. | 
Il bar \u00e8 ___ alla farmacia. (next to) | accanto | contro;verso | The caf\u00e9 is next to the pharmacy. | 
Scusi, ___ il mercato? (where is) | dov'\u00e8 | dove;dove sono | Excuse me, where is the market? | 
L'ospedale \u00e8 ___ da qui. (far) | lontano | vicino;dritto | The hospital is far from here. | 
La stazione \u00e8 ___ alla piazza. (opposite) | di fronte | dietro;sopra | The station is opposite the square. | 
Per andare in piazza, giri ___ sinistra. | a | in;su | To get to the square, turn left. | 
`},
{id:"p77",it:"Mi fa male la testa",en:"Body and health",table:[["il corpo|", "|la testa|head", "|il braccio|arm", "|la mano|hand", "|la gamba|leg", "|il piede|foot", "|la schiena|back", "|lo stomaco|stomach", "|il naso|nose"], ["stare male|", "|Mi fa male la testa.|My head hurts.", "|Mi fanno male i piedi.|My feet hurt.", "|Ho mal di testa.|I have a headache.", "|Ho la febbre.|I have a fever.", "|Sto male.|I feel unwell."]],detect:He("testa","braccio","braccia","mano","mani","gamba","gambe","piede","piedi","schiena","stomaco","pancia","naso","febbre","mal di","mi fa male","mi fanno male","sto male","medico"),sets:[["testa", "braccio", "mano", "gamba", "piede"]],examples:[{"it": "Mi {fa} male la testa.", "en": "My head hurts."}, {"it": "Mi {fanno} male i piedi.", "en": "My feet hurt."}, {"it": "Ho la {febbre}.", "en": "I have a fever."}],bank:`
Mi ___ male la testa. | fa | fanno;ho | My head hurts. | Fa for one thing, fanno for several.
Mi ___ male i piedi. | fanno | fa;fai | My feet hurt. | 
Ho mal ___ testa. | di | da;a | I have a headache. | 
Ho la ___. (fever) | febbre | febre;fame | I have a fever. | 
Sto ___. (I feel unwell) | male | mal;malato | I feel unwell. | 
Ho mal di ___. (stomach) | pancia | piedi;mano | I have a stomach ache. | 
Uso le ___ per scrivere. | mani | piedi;gambe | I use my hands to write. | 
Cammino con le ___. | gambe | braccia;mani | I walk with my legs. | 
Ho due occhi, un ___ e una bocca. | naso | piede;mano | I have two eyes, a nose and a mouth. | 
Vado dal ___. (doctor) | medico | marito;mercato | I'm going to the doctor. | 
Mi fanno male le ___. (legs) | gambe | gamba;gambi | My legs hurt. | 
`},
{id:"p78",it:"Quanto costa? Cerco una giacca",en:"Clothes and shopping",table:[["i vestiti|", "|la maglia|top, jumper", "|i pantaloni|trousers", "|la gonna|skirt", "|le scarpe|shoes", "|la giacca|jacket", "|il cappello|hat", "|la camicia|shirt"], ["al negozio|", "|Quanto costa?|How much is it?", "|Quanto costano?|How much are they?", "|Cerco una giacca.|I'm looking for a jacket.", "|Che taglia \u00e8?|What size is it?", "|Lo prendo.|I'll take it.", "|Posso provarlo?|Can I try it on?"]],detect:He("maglia","pantaloni","gonna","scarpe","giacca","cappello","camicia","vestito","quanto costa","quanto costano","taglia","cerco"),sets:[["maglia", "gonna", "giacca", "camicia"], ["pantaloni", "scarpe", "calze"]],examples:[{"it": "{Quanto costa} questa giacca?", "en": "How much does this jacket cost?"}, {"it": "{Cerco} una camicia bianca.", "en": "I'm looking for a white shirt."}, {"it": "Le scarpe {sono} belle.", "en": "The shoes are nice."}],bank:`
___ costa questa giacca? | Quanto | Quanti;Quale | How much is this jacket? | 
Quanto ___ le scarpe? | costano | costa;costo | How much are the shoes? | Singular costa, plural costano.
Cerco ___ giacca nera. | una | un;uno | I'm looking for a black jacket. | 
Le scarpe ___ belle. | sono | \u00e8;ha | The shoes are nice. | 
___ prendo! (I'll take it, m.) | Lo | La;Li | I'll take it! | 
La ___ \u00e8 rossa. (skirt) | gonna | scarpa;maglia | The skirt is red. | 
Porto un ___ in testa. (hat) | cappello | pantalone;vestito | I wear a hat on my head. | 
I ___ sono lunghi. (trousers) | pantaloni | giacche;gonne | The trousers are long. | 
Che ___ porta? (size) | taglia | tagli;taglio | What size do you wear? | 
Posso ___ la maglia? (try on) | provare | provo;provi | Can I try on the top? | 
`},
{id:"p79",it:"Che tempo fa? Piove, fa freddo",en:"The weather",table:[["fa \u2026|", "|fa caldo|it's hot", "|fa freddo|it's cold", "|fa bel tempo|the weather is nice", "|fa brutto tempo|the weather is bad"], ["verbi|", "|piove|it's raining", "|nevica|it's snowing", "|tira vento|it's windy", "|c'\u00e8 il sole|it's sunny", "|c'\u00e8 la nebbia|it's foggy"]],detect:He("piove","nevica","fa caldo","fa freddo","bel tempo","brutto tempo","vento","sole","nebbia","nuvoloso","pioggia","neve","che tempo fa"),sets:[["piove", "nevica", "tira vento"], ["caldo", "freddo"]],examples:[{"it": "Oggi {piove}.", "en": "Today it's raining."}, {"it": "D'estate {fa caldo}.", "en": "In summer it's hot."}, {"it": "In montagna {nevica}.", "en": "In the mountains it snows."}],bank:`
Che tempo ___? | fa | \u00e8;ha | What's the weather like? | 
Oggi ___ freddo. | fa | \u00e8;c'\u00e8 | Today it's cold. | 
Piove: prendo l'___. | ombrello | cappello;sole | It's raining: I take the umbrella. | 
In inverno ___. (it snows) | nevica | piove;tira | In winter it snows. | 
C'\u00e8 il ___. (sun) | sole | pioggia;vento | It's sunny. | 
Fa ___ caldo! (very) | molto | molti;molta | It's very hot! | 
Oggi c'\u00e8 la ___. (fog) | nebbia | neve;nuvola | Today there's fog. | 
Quando ___ prendo l'ombrello. (it rains) | piove | pioggia;piovere | When it rains I take the umbrella. | 
Fa ___ tempo. (nice) | bel | buono;bella | The weather is nice. | Bel tempo, brutto tempo.
Tira ___. (wind) | vento | ventoso;venti | It's windy. | 
`},
{id:"p80",it:"Sono italiano, faccio l'insegnante",en:"Jobs and nationalities",table:[["lavori|", "|il medico|doctor", "|l'insegnante|teacher", "|il cuoco / la cuoca|cook", "|l'ingegnere|engineer", "|il fornaio|baker", "|l'archeologo|archaeologist", "|lo studente|student"], ["nazionalit\u00e0|", "|italiano / italiana|Italian", "|francese|French", "|spagnolo / spagnola|Spanish", "|inglese|English", "|americano / americana|American", "|tedesco / tedesca|German", "|cinese|Chinese"]],detect:He("medico","insegnante","cuoco","cuoca","ingegnere","fornaio","archeologo","studente","studentessa","italiano","italiana","francese","spagnolo","spagnola","inglese","americano","americana","tedesco","tedesca","cinese","che lavoro","di dove"),sets:[["italiano", "italiana", "italiani", "italiane"], ["spagnolo", "spagnola", "spagnoli", "spagnole"]],examples:[{"it": "{Sono} italiano, di Roma.", "en": "I'm Italian, from Rome."}, {"it": "Che lavoro {fai}?", "en": "What do you do for a living?"}, {"it": "Anna \u00e8 {francese}.", "en": "Anna is French."}],bank:`
Anna \u00e8 ___. (Italian, f.) | italiana | italiano;italiani | Anna is Italian. | 
Marco \u00e8 ___. (Italian, m.) | italiano | italiana;italiane | Marco is Italian. | 
Pierre \u00e8 ___. (French) | francese | francesa;francesi | Pierre is French. | Francese ends in -e, so it's the same for m. and f.
Maria \u00e8 spagnola, ma Juan \u00e8 ___. (Spanish, m.) | spagnolo | spagnola;spagnoli | Maria is Spanish, but Juan is Spanish too. | 
Che lavoro ___? | fai | fa;faccio | What do you do for a living? | 
Io ___ il medico. | faccio | fai;fa | I'm a doctor. | 
Lui ___ l'insegnante. | fa | fai;faccio | He's a teacher. | 
Di ___ sei? | dove | cosa;chi | Where are you from? | 
Sono di Roma, quindi sono ___. | romano | romana;romani | I'm from Rome, so I'm Roman. | 
La ___ lavora in ospedale. (doctor, f.) | dottoressa | dottore;medici | The doctor works in the hospital. | 
Lei \u00e8 ___. (American, f.) | americana | americano;americane | She is American. | 
`}];
var AO=["p01", "p02", "p03", "p04", "p05", "p06", "p07", "p08", "p62", "p09", "p61", "p10", "p11", "p12", "p13", "p14", "p15", "p16", "p17", "p18", "p72", "p19", "p21", "p22", "p23", "p73", "p24", "p25", "p71", "p26", "p27", "p70", "p74", "p28", "p63", "p65", "p66", "p67", "p68", "p69", "p29", "p64", "p75", "p76", "p77", "p78", "p79", "p80", "p30"],$n=[...AO.map(e=>[...yx,...PNEW].find(a=>a.id===e)).map(e=>({...e,lv:"A1"})),...xx.map(e=>({...e,lv:"A2"}))].map((e,a,l)=>({...e,n:l.slice(0,a).filter(r=>r.lv===e.lv).length+1,level:e.lv})),Di=Object.fromEntries($n.map(e=>[e.id,e])),yv=e=>!!e&&e in Di;
var uT=[["g01","A1","Nouns, gender and plurals","Nomi: genere e plurale","Every Italian noun is masculine or feminine. Nouns in -o are usually masculine (il forno), nouns in -a usually feminine (la casa), nouns in -e can be either (il pane, la notte). Plurals: -o \u2192 -i, -a \u2192 -e, -e \u2192 -i: forni, case, pani, notti.","Il fornaio prepara il pane per le case della citt\xE0.","The baker prepares bread for the houses of the town.",["Masculine and feminine","From one to many: plurals"]],["g41","A1","Definite and indefinite articles","Articoli determinativi e indeterminativi","The: il, lo, l', i, gli (masculine) and la, l', le (feminine). A/an: un, uno, una, un'. Lo, gli and uno go before s + consonant, z, gn, ps (lo studente, gli zaini); l' and un' before a vowel.","Una cellula ha un nucleo, e nel nucleo c'\xE8 il DNA.","A cell has a nucleus, and in the nucleus there is DNA.",["The: il, lo, la, l', i, gli, le","A, an: un, uno, una, un'"]],["g02","A1","Essere and avere","Essere e avere","The two most important verbs. Essere (to be): sono, sei, \xE8, siamo, siete, sono. Avere (to have): ho, hai, ha, abbiamo, avete, hanno. Italian uses avere for age and many expressions: ho fame, ho trent'anni.","Il DNA \xE8 un libro di istruzioni e ha quattro lettere.","DNA is an instruction book and it has four letters.",["Essere: who and what something is","Avere, and expressions like ho fame"]],["g42","A1","Numbers, time and dates","Numeri, ore e date","Numbers: uno, due, tre\u2026 venti, trenta, cento, mille, duemila. Time: che ore sono? Sono le tre; \xE8 l'una; \xE8 mezzogiorno. Dates: il 25 aprile, nel 1953 (in + the year: nel), il primo maggio.","Nel 1953 Watson e Crick hanno costruito un modello.","In 1953 Watson and Crick built a model.",["Numbers from 1 to 1,000,000","Times, days and dates"]],["g03","A1","Present tense of -are verbs","Presente dei verbi in -are","Drop -are and add -o, -i, -a, -iamo, -ate, -ano: parlo, parli, parla, parliamo, parlate, parlano. Subject pronouns are usually left out because the ending already tells you who acts.","Gli scienziati studiano il DNA e cercano risposte.","Scientists study DNA and look for answers.",["Regular -are verbs","Spelling: cercare \u2192 cerchi, mangiare \u2192 mangi"]],["g04","A1","Present tense of -ere and -ire verbs","Presente dei verbi in -ere e -ire","-ere: leggo, leggi, legge, leggiamo, leggete, leggono. -ire: dormo, dormi, dorme, dormiamo, dormite, dormono. Many -ire verbs add -isc- in the singular and 3rd plural: capisco, capisci, capisce, capiamo, capite, capiscono.","La citt\xE0 dorme, ma il fornaio accende il forno.","The town sleeps, but the baker lights the oven.",["-ere verbs","-ire verbs, and the -isc- verbs"]],["g10","A1","Common irregular verbs","Verbi irregolari frequenti","Learn these by heart: andare (vado, vai, va, andiamo, andate, vanno), fare (faccio, fai, fa, facciamo, fate, fanno), venire (vengo, vieni, viene, veniamo, venite, vengono), stare (sto, stai, sta\u2026), dire (dico, dici, dice\u2026), uscire (esco, esci, esce\u2026).","La sera usciamo e andiamo a mangiare una pizza.","In the evening we go out and go and eat a pizza.",["Andare and venire","Fare and stare","Dire and uscire"]],["g43","A1","Questions and negation","Domande e negazione","To ask a yes/no question, keep the word order and raise your voice: Parli italiano? Question words: chi, che cosa, dove, quando, come, perch\xE9, quanto. To say no, put non before the verb: non mangio la carne; non\u2026 mai = never.","Chi ha inventato la pasta? Non lo sa nessuno.","Who invented pasta? Nobody knows.",["Question words: chi, dove, quando, perch\xE9\u2026","Non, and non\u2026 mai, niente, nessuno"]],["g05","A1","Adjective agreement and position","Accordo e posizione dell'aggettivo","Adjectives agree with the noun in gender and number: un piatto buono, una pizza buona, piatti buoni, pizze buone. Adjectives in -e have two forms: grande, grandi. Most go after the noun; a few common ones (bello, buono, grande, piccolo) often go before.","La pasta secca \xE8 pratica, la pasta fresca \xE8 buona.","Dried pasta is practical, fresh pasta is good.",["Four forms, two forms","Before or after the noun?"]],["g08","A1","C'\xE8 and ci sono","C'\xE8 e ci sono","C'\xE8 (there is) takes a singular noun, ci sono (there are) a plural one. To ask: c'\xE8 un panificio? ci sono negozi? Negative: non c'\xE8, non ci sono.","Nella strada c'\xE8 un panificio e ci sono molte botteghe.","In the street there is a bakery and there are many shops.",["There is, there are"]],["g06","A1","Simple prepositions","Preposizioni semplici","di (of), a (to/at), da (from/by/at someone's place), in (in), con (with), su (on), per (for), tra/fra (between). A goes with cities (a Roma), in with countries and regions (in Italia), da with people (dal medico).","Marco Polo \xE8 tornato a Venezia dalla Cina.","Marco Polo came back to Venice from China.",["Di, a, da","In, con, su, per, tra","Places: a Roma, in Italia, da Maria"]],["g09","A1","Possessives","Aggettivi possessivi","Possessives agree with the thing owned and usually take the article: il mio libro, la sua casa, i nostri amici. With singular family nouns the article drops: mia madre, suo fratello (but i miei fratelli).","Il mio piatto preferito \xE8 la pasta di mia nonna.","My favourite dish is my grandmother's pasta.",["Mio, tuo, suo\u2026","Family: mia madre, i miei genitori"]],["g44","A1","Modal verbs: potere, volere, dovere","Verbi modali: potere, volere, dovere","Potere (can), volere (want), dovere (must) + an infinitive: posso entrare? voglio imparare, devo partire. Forms: posso, puoi, pu\xF2, possiamo, potete, possono; voglio, vuoi, vuole, vogliamo, volete, vogliono; devo, devi, deve, dobbiamo, dovete, devono.","Posso avere un po' di pane, per favore?","Could I have some bread, please?",["Potere and volere","Dovere, and polite requests"]],["g13","A1","Reflexive verbs in the present","Verbi riflessivi al presente","Reflexive verbs carry a pronoun that matches the subject: mi, ti, si, ci, vi, si. Mi chiamo Luca, ti svegli presto, si lava. The pronoun goes before the verb.","La mattina mi sveglio presto e mi preparo un caff\xE8.","In the morning I wake up early and make myself a coffee.",["Mi chiamo, ti svegli: the daily routine","Ci vediamo! Reflexives with each other"]],["g45","A1","Frequency words and present + da","Avverbi di frequenza e presente + da","How often: sempre, spesso, a volte, raramente, mai (non\u2026 mai). For something that started in the past and is still going on, Italian uses the present + da: abito qui da tre anni (I've lived here for three years).","Studio l'italiano da sei mesi e leggo spesso storie.","I've been studying Italian for six months and I often read stories.",["Sempre, spesso, mai and present + da"]],["g46","A1","Stare + gerund","Stare + gerundio","An action happening right now: stare + gerund. Gerund: -are \u2192 -ando, -ere/-ire \u2192 -endo: sto mangiando, stai leggendo, sta dormendo. Irregular: fare \u2192 facendo, dire \u2192 dicendo, bere \u2192 bevendo.","Cosa stai facendo? Sto cucinando la pasta.","What are you doing? I'm cooking pasta.",["Right now: sto mangiando"]],["g47","A1","Past phrases to recognise","Il passato da riconoscere","Before you learn the past tenses, recognise a few very common forms in stories: \xE8 nato/nata (was born), \xE8 morto (died), ha scoperto (discovered), ha fatto (made, did), era (was), c'era (there was).","C'era una volta un fornaio: \xE8 nato a Pompei.","Once upon a time there was a baker: he was born in Pompeii.",["\xC8 nato, ha scoperto, c'era"]],["g07","A2","Articulated prepositions","Preposizioni articolate","di, a, da, in, su merge with the definite article: di + il = del, a + la = alla, in + i = nei, su + lo = sullo, da + le = dalle. Con and per normally stay separate.","Il pane esce dal forno e va sulla tavola.","The bread comes out of the oven and goes onto the table.",["Del, al, dal, nel, sul","With every article: dello, alla, nei, sulle\u2026"]],["g48","A2","The partitive: some","Il partitivo: del pane, un po' di","Some / any: di + article (del pane, della pizza, dei libri, delle olive), or un po' di for things you can't count: un po' di acqua. In questions and negatives you often drop it: hai pane? non ho pane.","Vorrei del pane e un po' di olio, per favore.","I'd like some bread and a little oil, please.",["Del pane, delle olive, un po' di acqua"]],["g49","A2","Demonstratives: questo and quello","Questo e quello","Questo (this) has four forms: questo, questa, questi, queste. Quello (that) changes like the article: quel piatto, quello zaino, quell'albero, quella casa, quei libri, quegli amici, quelle case.","Questa pasta \xE8 fresca, quella \xE8 secca.","This pasta is fresh, that one is dried.",["This and that: questo, quello"]],["g50","A2","Piacere and similar verbs","Piacere e verbi simili","Mi piace (I like) literally means 'it pleases me': the thing you like is the subject. Mi piace la pizza, mi piacciono gli spaghetti. With a person: a Luca piace, gli piace, le piace. Similar: mi serve, mi manca, mi interessa.","Mi piacciono gli spaghetti, ma mi piace di pi\xF9 la pizza.","I like spaghetti, but I like pizza more.",["Mi piace, mi piacciono","Gli piace, le piace; mi serve, mi manca"]],["g11","A2","Passato prossimo with avere","Passato prossimo con avere","Completed past actions: present of avere + past participle. Regular participles: -are \u2192 -ato, -ere \u2192 -uto, -ire \u2192 -ito (ho parlato, ho creduto, ho finito). Many are irregular: fatto, preso, scritto, visto, letto, scoperto.","Rosalind Franklin ha fatto una foto famosa.","Rosalind Franklin took a famous photo.",["Regular participles: -ato, -uto, -ito","Irregular participles: fatto, visto, letto\u2026","Time words: ieri, fa, gi\xE0, non\u2026 ancora"]],["g12","A2","Passato prossimo with essere","Passato prossimo con essere","Verbs of movement and change of state (andare, venire, partire, arrivare, nascere, morire, diventare, restare) use essere, and the participle agrees with the subject: \xE8 nato, \xE8 nata, sono nati, sono nate. Reflexive verbs always take essere: mi sono alzato, ci siamo incontrati.","Marco Polo \xE8 tornato in Italia nel 1295.","Marco Polo came back to Italy in 1295.",["Essere verbs: andare, venire, nascere\u2026","Agreement: \xE8 andato, \xE8 andata, sono andati","Reflexives: mi sono alzato, ci siamo incontrati"]],["g14","A2","The imperfect","L'imperfetto","Used for description, habits and ongoing situations in the past. Endings: -avo, -avi, -ava, -avamo, -avate, -avano (and -evo, -ivo\u2026). Essere is irregular: ero, eri, era, eravamo, eravate, erano.","Ogni mattina il fornaio preparava il pane.","Every morning the baker used to prepare the bread.",["Forms: -avo, -evo, -ivo; ero","Habits and descriptions"]],["g15","A2","Passato prossimo vs imperfetto","Passato prossimo o imperfetto?","The imperfetto sets the scene or describes what was going on; the passato prossimo tells you what happened, a finished event. Era una notte calda (scene) quando \xE8 scoppiato l'incendio (event).","Mentre la citt\xE0 dormiva, il fornaio ha acceso il forno.","While the town was sleeping, the baker lit the oven.",["Scene and event","Mentre and quando","Telling a story: both together"]],["g16","A2","Direct object pronouns","Pronomi diretti","lo, la, li, le (him/it, her/it, them) and mi, ti, ci, vi stand for the direct object and go before the conjugated verb: la vedo. In the passato prossimo the participle agrees with lo/la/li/le: l'ho vista, li ho visti.","La pasta? La mangio tutti i giorni.","Pasta? I eat it every day.",["Lo, la, li, le","L'ho vista: agreement in the past"]],["g17","A2","Indirect object pronouns","Pronomi indiretti","gli (to him / to them), le (to her), Le (to you, formal), mi, ti, ci, vi replace a + person. They go before the verb: gli scrivo (I write to him), Le consiglio la pasta (I recommend the pasta to you).","Che cosa mi consiglia? Le consiglio le orecchiette.","What do you recommend to me? I recommend the orecchiette to you.",["Mi, ti, gli, le, Le","With dare, dire, consigliare, telefonare"]],["g19","A2","Comparatives and superlatives","Comparativi e superlativi","pi\xF9 / meno \u2026 di (than): gli spaghetti sono pi\xF9 lunghi delle penne. Superlative: il pi\xF9 famoso, la pi\xF9 buona. Absolute superlative with -issimo: buonissimo. Irregular: migliore, peggiore.","La pasta \xE8 uno dei piatti pi\xF9 famosi del mondo.","Pasta is one of the most famous dishes in the world.",["Pi\xF9 \u2026 di, meno \u2026 di","Il pi\xF9 \u2026, and -issimo"]],["g18","A2","The simple future","Il futuro semplice","Endings: -r\xF2, -rai, -r\xE0, -remo, -rete, -ranno (parler\xF2, scriver\xF2, partir\xF2). Some stems contract: andr\xF2, avr\xF2, sar\xF2, potr\xF2, vedr\xF2, verr\xF2, vorr\xF2. Also used to make guesses: saranno le otto.","Domani visiteremo Pompei e vedremo le case.","Tomorrow we'll visit Pompeii and see the houses.",["Regular future","Irregular stems: sar\xF2, avr\xF2, andr\xF2\u2026"]],["g23","A2","The present conditional","Il condizionale presente","Would: -rei, -resti, -rebbe, -remmo, -reste, -rebbero, on the same stem as the future: parlerei, sarei, avrei. The everyday polite forms: vorrei (I'd like), potrei (could I), mi piacerebbe (I'd love to).","Vorrei un piatto di spaghetti, per favore.","I'd like a plate of spaghetti, please.",["Vorrei, potrei: polite requests","Wishes and advice: mi piacerebbe, dovresti"]],["g24","A2","The imperative","L'imperativo","Commands. Tu: parla, prendi, senti (negative: non parlare). Voi: parlate. The formal Lei uses other endings: parli, prenda, senta (scusi! senta!). Pronouns attach to tu/voi forms: guardalo! but go before the Lei form: lo guardi.","Senta, scusi: mi porti il conto, per favore.","Excuse me: bring me the bill, please.",["Tu and voi: mangia! mangiate!","Formal Lei: scusi, senta, prenda","With pronouns: dimmi, portamelo, mi dica"]],["g21","B1","Relative pronouns che and cui","Pronomi relativi che e cui","Che links clauses as subject or direct object (il ponte che vedi). After a preposition use cui (la citt\xE0 in cui vivo).","La strada su cui camminiamo ha duemila anni.","The road we are walking on is two thousand years old.",[]],["g22","B1","The pluperfect","Il trapassato prossimo","An action before another past action: imperfect of avere/essere + participle (avevo visto, era partito).","Quando Annibale arriv\xF2, i Romani avevano gi\xE0 preparato l'esercito.","When Hannibal arrived, the Romans had already prepared the army.",[]],["g25","B1","Combined pronouns","Pronomi combinati","Mi, ti, ci, vi become me, te, ce, ve before lo/la/li/le/ne, and gli/le become glie-: me lo dai, glielo dico.","Il senato voleva il potere, ma Cesare non glielo lasci\xF2.","The senate wanted power, but Caesar didn't leave it to them.",[]],["g26","B1","The passato remoto","Il passato remoto","The historic past of written narrative: parl\xF2, fu, ebbe, fece, nacque, mor\xEC.","Romolo fond\xF2 Roma nel 753 a.C.","Romulus founded Rome in 753 BC.",[]],["g27","B1","The present subjunctive","Il congiuntivo presente","After verbs of opinion, wish, doubt and emotion: penso che sia, voglio che venga.","Molti pensano che Nerone sia colpevole.","Many think that Nero is guilty.",[]],["g29","B1","The passive voice","La forma passiva","Essere + past participle + da for the agent: il ponte fu costruito dai Romani.","Il Colosseo fu inaugurato da Tito nell'80 d.C.","The Colosseum was inaugurated by Titus in 80 AD.",[]],["g31","B2","The past and imperfect subjunctive","Congiuntivo passato e imperfetto","Penso che abbia vinto; volevo che venisse.","Il papa voleva che Michelangelo dipingesse la volta.","The pope wanted Michelangelo to paint the ceiling.",[]],["g33","B2","Hypothetical sentences","Il periodo ipotetico","Se avessi tempo, viaggerei; se fossi partito, avrei visto.","Se fossi a Firenze, visiterei gli Uffizi.","If I were in Florence, I would visit the Uffizi.",[]],["g36","B2","Reported speech","Il discorso indiretto","'Vengo domani' \u2192 disse che sarebbe venuto il giorno dopo.","Galileo disse che la Terra girava intorno al Sole.","Galileo said that the Earth went round the Sun.",[]],["g38","C1","Past hypotheses and literary register","Congiuntivo trapassato e registro letterario","Se Colombo non fosse partito, la storia sarebbe stata diversa.","Venni, vidi, vinsi: cos\xEC Cesare riassunse la sua vittoria.","I came, I saw, I conquered: thus Caesar summed up his victory.",[]]],Vo=["A1","A2"],_x=$n.map(e=>({id:e.id,n:e.n,level:e.level,title:e.en,it:e.it,summary:"",example:{it:e.examples[0].it.replace(/[{}]/g,""),en:e.examples[0].en},parts:[]})),mT=uT.map(([e,a,i,t,o,n,r,s],l)=>({id:e,n:100+l,level:a,title:i,it:t,summary:o,example:{it:n,en:r},parts:s,legacy:!0,comingSoon:!Vo.includes(a)})),hT=[..._x,...mT],Ni=_x,Ys=Object.fromEntries(hT.map(e=>[e.id,e])),Ks={A1:"Beginner",A2:"Elementary",B1:"Intermediate",B2:"Upper intermediate",C1:"Advanced"},fo=80,Ix=20;
function Ux(e){return e.trim().split(`
`).map(a=>a.trim()).filter(Boolean).map(a=>{let[i,t]=a.split("|").map(o=>o.trim());return{it:i,en:t}})}
function Lt(e){let a=e.ex.map(i=>i.length===3?{kind:"fill",prompt:i[0],answer:i[1].split(" / ")[0],alt:i[1].split(" / ").slice(1),explain:i[2]}:{kind:"choice",prompt:i[0],options:i[1],answer:i[2],explain:i[3]});return{explanation:e.gx,examples:Ux(e.eg),exercises:a}}
var RX_PC={"crispr/dna@A2|p31":{"turns":[{"fox":{"it":"Ieri ho letto un articolo sul DNA. E tu, che cosa hai fatto?","en":"Yesterday I read an article about DNA. And you, what did you do?"},"pick":{"before":"Ieri ho ","after":" un video sul DNA.","words":[{"it":"guardato"},{"it":"guardo","why":"Yesterday: ho guardato."},{"it":"guardare","why":"After ho: guardato."}],"en":"Yesterday I watched a video about DNA."}},{"fox":{"it":"Due giorni fa ho studiato la biologia. E tu?","en":"Two days ago I studied biology. And you?"},"pick":{"before":"Io ho ","after":" la chimica.","words":[{"it":"studiato"},{"it":"studio","why":"Two days ago: ho studiato."},{"it":"studiare","why":"After ho: studiato."}],"en":"I studied chemistry."}},{"fox":{"it":"Hai imparato qualcosa di nuovo sul DNA?","en":"Did you learn something new about DNA?"},"pick":{"before":"Sì, ho ","after":" che il DNA ha quattro lettere.","words":[{"it":"imparato"},{"it":"imparo","why":"Past: ho imparato."},{"it":"imparare","why":"After ho: imparato."}],"en":"Yes, I learned that DNA has four letters."}}],"end":{"it":"Bravo: ora conosci il DNA!","en":"Well done: now you know DNA!"}},"crispr/piante@A2|p34":{"turns":[{"fox":{"it":"Ho mangiato un pomodoro GABA. Mi è piaciuto molto! E tu?","en":"I ate a GABA tomato. I liked it a lot! And you?"},"pick":{"before":"Mi è ","after":" il pomodoro.","words":[{"it":"piaciuto"},{"it":"piaciuta","why":"Pomodoro is masculine."},{"it":"piaciuti","why":"One tomato: piaciuto."}],"en":"I liked the tomato."}},{"fox":{"it":"E la banana? Ti è piaciuta?","en":"And the banana? Did you like it?"},"pick":{"before":"Sì, mi è ","after":" molto.","words":[{"it":"piaciuta"},{"it":"piaciuto","why":"Banana is feminine."},{"it":"piaciute","why":"One banana: piaciuta."}],"en":"Yes, I liked it a lot."}},{"fox":{"it":"Al mercato ho comprato dei pomodori. Ti sono piaciuti?","en":"At the market I bought some tomatoes. Did you like them?"},"pick":{"before":"Sì, mi sono ","after":" tantissimo.","words":[{"it":"piaciuti"},{"it":"piaciuto","why":"Several tomatoes: piaciuti."},{"it":"piaciuta","why":"Pomodori is masculine plural."}],"en":"Yes, I liked them very much."}}],"end":{"it":"Che buoni!","en":"How tasty!"}},"crispr/embrioni@A2|p37":{"turns":[{"fox":{"it":"Da bambina ero molto curiosa. E tu, com'eri da bambino?","en":"As a child I was very curious. And you, what were you like as a child?"},"pick":{"before":"Io ","after":" molto timido.","words":[{"it":"ero"},{"it":"sono","why":"Now: sono. As a child: ero."},{"it":"era","why":"That's «he» or «she»."}],"en":"I was very shy."}},{"fox":{"it":"Mio nonno stava bene fino a ottant'anni. E tuo nonno?","en":"My grandfather was well until he was eighty. And your grandfather?"},"pick":{"before":"Mio nonno ","after":" bene.","words":[{"it":"stava"},{"it":"sta","why":"Now: sta. Then: stava."},{"it":"stavo","why":"That's «I»."}],"en":"My grandfather was well."}},{"fox":{"it":"Quando eravamo piccoli, io e mia sorella eravamo sempre insieme. E voi?","en":"When we were little, my sister and I were always together. And you?"},"pick":{"before":"Noi ","after":" sempre insieme.","words":[{"it":"eravamo"},{"it":"siamo","why":"Now: siamo. Then: eravamo."},{"it":"erano","why":"That's «they»."}],"en":"We were always together."}}],"end":{"it":"Che bei ricordi di famiglia!","en":"What lovely family memories!"}},"crispr/dna@A1|p01":{"turns":[{"fox":{"it":"Ciao! Io mi chiamo Volpe e studio il DNA. E tu, come ti chiami?","en":"Hi! My name is Fox and I study DNA. And you, what's your name?"},"pick":{"before":"Mi ","after":" Anna.","words":[{"it":"chiamo"},{"it":"chiami","why":"That's «you»."},{"it":"chiama","why":"That's «he» or «she»."}],"en":"My name is Anna."}},{"fox":{"it":"Piacere, Anna! Il DNA è un libro molto lungo. Come stai?","en":"Nice to meet you, Anna! DNA is a very long book. How are you?"},"pick":{"before":"","after":" bene, grazie!","words":[{"it":"Sto"},{"it":"Stai","why":"That's «you»."},{"it":"Sta","why":"That's «he» or «she»."}],"en":"I'm fine, thanks!"}},{"fox":{"it":"Io sono di Roma, e il mio laboratorio è a Roma. E tu, di dove sei?","en":"I'm from Rome, and my lab is in Rome. And you, where are you from?"},"pick":{"before":"","after":" di Milano.","words":[{"it":"Sono"},{"it":"Sei","why":"That's «you»."},{"it":"È","why":"That's «he» or «she»."}],"en":"I'm from Milan."}}],"end":{"it":"Piacere di conoscerti!","en":"Nice to meet you!"}},"crispr/piante@A1|p04":{"turns":[{"fox":{"it":"Al mercato mi piace il pomodoro. E a te?","en":"At the market I like the tomato. And you?"},"pick":{"before":"Mi piace ","after":" banana.","words":[{"it":"la"},{"it":"il","why":"Banana is feminine."},{"it":"lo","why":"Lo only before s + consonant, z…"}],"en":"I like the banana."}},{"fox":{"it":"Mangio l'arancia ogni mattina. E tu?","en":"I eat an orange every morning. And you?"},"pick":{"before":"Io mangio ","after":" pane.","words":[{"it":"il"},{"it":"la","why":"Pane is masculine."},{"it":"lo","why":"Lo only before s + consonant, z…"}],"en":"I eat bread."}},{"fox":{"it":"Metto lo zucchero nel caffè. E tu?","en":"I put sugar in my coffee. And you?"},"pick":{"before":"Io metto ","after":" latte.","words":[{"it":"il"},{"it":"la","why":"Latte is masculine."},{"it":"lo","why":"Lo only before s + consonant, z…"}],"en":"I put in milk."}}],"end":{"it":"Ottimo!","en":"Great!"}},"crispr/embrioni@A1|p07":{"turns":[{"fox":{"it":"Io ho due figli. E tu?","en":"I have two children. And you?"},"pick":{"before":"Io ","after":" un fratello.","words":[{"it":"ho"},{"it":"hai","why":"That's «you»."},{"it":"ha","why":"That's «he» or «she»."}],"en":"I have a brother."}},{"fox":{"it":"Mia figlia ha gli occhi azzurri. E tuo fratello?","en":"My daughter has blue eyes. And your brother?"},"pick":{"before":"Mio fratello ","after":" gli occhi verdi.","words":[{"it":"ha"},{"it":"ho","why":"That's «I»."},{"it":"hai","why":"That's «you»."}],"en":"My brother has green eyes."}},{"fox":{"it":"Anna e Marco hanno una figlia. E tu?","en":"Anna and Marco have a daughter. And you?"},"pick":{"before":"Io ","after":" due cugini.","words":[{"it":"ho"},{"it":"ha","why":"That's «he» or «she»."},{"it":"hai","why":"That's «you»."}],"en":"I have two cousins."}}],"end":{"it":"Che bella famiglia!","en":"What a lovely family!"}}};
var Ku={g01:Lt({gx:"Every Italian noun is masculine or feminine, and the article in front of it shows which. Nouns in -o are usually masculine (il libro), nouns in -a usually feminine (la casa), nouns in -e can be either (il fiume, la gente), so learn them with their article. The definite article ('the') is il before most masculine nouns, lo before z, gn, ps and s + consonant (lo stadio), l' before a vowel (l'anfiteatro, l'arte), and la for feminine nouns. In the plural: il \u2192 i, lo and l' (masc.) \u2192 gli, la and l' (fem.) \u2192 le. The indefinite article ('a') is un (masc.), uno (before z, s + consonant), una (fem.) and un' (fem. before a vowel).",eg:`
il tempio, i templi | the temple, the temples
lo studente, gli studenti | the student, the students
l'artista, la citt\xE0, le citt\xE0 | the artist, the city, the cities
un pittore, uno scultore, una chiesa, un'isola | a painter, a sculptor, a church, an island`,ex:[["___ citt\xE0 \xE8 molto antica. (the)","la / La","Citt\xE0 is feminine (it ends in an accented -\xE0, from the old form cittade), so the article is la."],["Roma ha ___ fiume: il Tevere. (a)","un","Fiume ends in -e but is masculine: un fiume."],["Michelangelo \xE8 ___ scultore. (a)",["un","uno","una"],"uno","Masculine nouns starting with s + consonant take uno."],["Nel foro ci sono molti templi: ___ templi sono di marmo. (the)",["i","gli","le"],"i","Tempio \u2192 templi is masculine plural and starts with a consonant, so i."],["___ arte del Rinascimento \xE8 famosa. (the)","l' / L'","Arte is feminine and starts with a vowel: l'arte."],["Firenze ha molte chiese: ___ chiese sono belle. (the)",["i","gli","le"],"le","Chiesa \u2192 chiese is feminine plural: le."]]}),g02:Lt({gx:"Essere (to be) and avere (to have) are the two most important Italian verbs, and both are irregular. Essere: io sono, tu sei, lui/lei \xE8, noi siamo, voi siete, loro sono. Avere: io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno. The h of ho, hai, ha, hanno is silent; it only tells them apart from o (or), ai (to the), a (to) and anno (year). Italian uses avere where English uses 'to be' in many expressions: ho fame (I'm hungry), ho paura (I'm afraid), ho vent'anni (I'm twenty).",eg:`
Roma \xE8 la capitale d'Italia. | Rome is the capital of Italy.
I Romani hanno molti d\xE8i. | The Romans have many gods.
Io sono di Firenze e ho trent'anni. | I'm from Florence and I'm thirty.`,ex:[["Il Colosseo ___ a Roma.","\xE8","Il Colosseo is third person singular: \xE8 (with an accent; e without it means 'and')."],["Noi ___ studenti di italiano.",["siamo","abbiamo","sono"],"siamo","Essere, first person plural: siamo."],["Leonardo ___ molte idee.",["\xE8","ha","hai"],"ha","Avere, third person singular: ha, with a silent h."],["I gladiatori ___ paura? (avere)","hanno","Avere, third person plural: hanno. Avere paura = to be afraid."],["Tu ___ di Roma? (essere)","sei","Essere, second person singular: sei."],["Io ___ vent'anni.",["sono","ho","ha"],"ho","Age takes avere in Italian: ho vent'anni (I'm twenty)."]]}),g03:Lt({gx:"Most Italian verbs end in -are, and they all follow one pattern. Take off -are and add: -o (io), -i (tu), -a (lui/lei), -iamo (noi), -ate (voi), -ano (loro): parlo, parli, parla, parliamo, parlate, parlano. You usually leave out the subject pronoun, because the ending already says who is acting: parlo italiano = I speak Italian. Verbs in -care and -gare add an h to keep the hard sound (cerchi, paghiamo); verbs in -iare do not double the i (studi, mangi). The stress in the loro form falls on the same syllable as in io: lavoro, lavorano.",eg:`
I Romani costruiscono strade e portano l'acqua in citt\xE0. | The Romans build roads and bring water into the city.
Lorenzo ama l'arte e aiuta gli artisti. | Lorenzo loves art and helps artists.
Oggi visitiamo il Pantheon. | Today we visit the Pantheon.`,ex:[["I turisti ___ (visitare) il Colosseo.","visitano","Loro form of an -are verb: visit- + -ano."],["Io ___ (parlare) un po' di italiano.","parlo","Io form: parl- + -o."],["Noi ___ (cercare) la piazza.",["cerchiamo","cerciamo","cercamo"],"cerchiamo","-care verbs add h before i to keep the hard c: cerchiamo."],["Lorenzo ___ (amare) la poesia.","ama","Lui/lei form: am- + -a."],["Tu ___ (studiare) la storia di Roma?",["studii","studi","studia"],"studi","-iare verbs keep only one i in the tu form: studi."],["Voi ___ (lavorare) a Firenze?","lavorate","Voi form: lavor- + -ate."]]}),g04:Lt({gx:"Verbs in -ere and -ire have their own endings. -ere: -o, -i, -e, -iamo, -ete, -ono (scrivo, scrivi, scrive, scriviamo, scrivete, scrivono). -ire: the same, except voi -ite (dormo, dormi, dorme, dormiamo, dormite, dormono). Many -ire verbs add -isc- in the io, tu, lui/lei and loro forms: capisco, capisci, capisce, capiamo, capite, capiscono; finire, preferire and costruire work the same way. Spelling follows the sound: leggo has a hard g, leggi a soft one.",eg:`
Il Tevere scorre vicino al foro. | The Tiber flows near the forum.
Leonardo scrive da destra a sinistra. | Leonardo writes from right to left.
Gli operai finiscono la cupola. | The workers finish the dome.`,ex:[["Leonardo ___ (scrivere) nei suoi quaderni.","scrive","-ere verb, lui/lei form: scriv- + -e."],["I Romani ___ (vivere) in case piccole.","vivono","-ere verb, loro form: viv- + -ono."],["Io ___ (capire) la lezione.",["capo","capisco","capiamo"],"capisco","Capire adds -isc- in the io form: capisco."],["Noi ___ (partire) per Firenze domani.","partiamo","-ire verb, noi form: part- + -iamo."],["Voi ___ (leggere) il libro di Machiavelli?",["leggete","leggite","leggiamo"],"leggete","-ere verbs have -ete in the voi form; -ite is for -ire verbs."],["Gli operai ___ (costruire) un ponte.","costruiscono","Costruire takes -isc- in the loro form: costruiscono."]]}),g05:Lt({gx:"Adjectives agree with their noun in gender and number. Adjectives in -o have four forms: un tempio antico, una strada antica, templi antichi, strade antiche. Adjectives in -e have only two, singular -e and plural -i: un ponte grande, una piazza grande, ponti grandi, piazze grandi. Most adjectives come after the noun (una citt\xE0 ricca); a few short common ones usually go before it (un bel giardino, una grande citt\xE0, un piccolo paese). Adjectives in -co and -go often add h in the plural: antichi, lunghe.",eg:`
Il Colosseo \xE8 un edificio enorme. | The Colosseum is an enormous building.
Le strade romane sono lunghe e dritte. | Roman roads are long and straight.
Botticelli dipinge donne eleganti. | Botticelli paints elegant women.`,ex:[["Roma \xE8 una citt\xE0 ___ (antico).","antica","Citt\xE0 is feminine singular: antica."],["I muri sono ___ (alto).","alti","Muri is masculine plural: alti."],["Le colonne sono ___.",["bianchi","bianche","bianca"],"bianche","Colonne is feminine plural; -ca adjectives add h: bianche."],["Firenze ha molte piazze ___ (grande).","grandi","Adjectives in -e have one plural form, -i, for both genders."],["Il David \xE8 una statua ___.",["famoso","famosa","famose"],"famosa","Statua is feminine singular, even though David is a man."],["Le strade romane sono ___ (lungo).","lunghe","Feminine plural of lungo, with h to keep the hard g: lunghe."]]}),g06:Lt({gx:"The simple prepositions are di (of, from), a (to, at, in), da (from, by, at someone's place), in (in, into), con (with), su (on, about), per (for, through, in order to) and tra or fra (between, among, in). With cities use a: abito a Roma, vado a Firenze. With countries, regions and large islands use in: in Italia, in Toscana, in Sicilia. Di + city tells where someone comes from: sono di Napoli. Di becomes d' before a vowel (d'oro), and a can become ad before a vowel (ad Atene).",eg:`
Leonardo va a Milano. | Leonardo goes to Milan.
Molti artisti lavorano in Toscana. | Many artists work in Tuscany.
Michelangelo \xE8 di Caprese, un paese tra Firenze e Arezzo. | Michelangelo is from Caprese, a village between Florence and Arezzo.`,ex:[["Augusto vive ___ Roma.",["a","in","di"],"a","With a city, use a: a Roma."],["Pompei \xE8 ___ Campania.",["a","in","su"],"in","With a region, use in: in Campania."],["Il ritratto \xE8 ___ Raffaello. (by)","di","Di shows who made something: un ritratto di Raffaello."],["Cesare parla ___ i senatori. (with)","con","Con = with."],["Questo libro \xE8 ___ te. (for)","per","Per = for."],["Firenze \xE8 ___ Pisa e Arezzo. (between)","tra / fra","Tra and fra both mean 'between'."]]}),g07:Lt({gx:"When di, a, da, in and su come before a definite article, they join it into one word. di + il = del, a + il = al, da + il = dal, in + il = nel, su + il = sul. The same happens with every article: della, alla, nella (+ la); dello, allo, nello (+ lo); dell', all', nell' (+ l'); dei, ai, nei (+ i); degli, agli, negli (+ gli); delle, alle, nelle (+ le). Notice that in becomes ne-. Con and per normally stay separate (con il, per la).",eg:`
Il Pantheon \xE8 nel centro della citt\xE0. | The Pantheon is in the centre of the city.
I gladiatori combattono nell'arena davanti al pubblico. | The gladiators fight in the arena in front of the audience.
La Gioconda \xE8 al Louvre, non agli Uffizi. | The Mona Lisa is in the Louvre, not in the Uffizi.`,ex:[["La cupola ___ Duomo \xE8 enorme. (di + il)","del","di + il = del."],["I Romani vanno ___ terme. (a + le)","alle","a + le = alle."],["Le statue sono ___ museo. (in + il)",["in il","nel","nello"],"nel","in + il = nel; in becomes ne-."],["Il ritratto ___ duca \xE8 famoso. (of the)",["del","dello","della"],"del","Duca is masculine and starts with a plain consonant, so the article is il, and di + il = del."],["Leonardo arriva a Milano ___ 1482. (in + il)","nel","Years take nel (in + il): nel 1482. The city itself takes plain a."],["Molte persone parlano ___ arte di Botticelli. (di + l')","dell'","di + l' = dell'."]]}),g08:Lt({gx:"C'\xE8 (there is) and ci sono (there are) say that something exists or is somewhere. C'\xE8 takes a singular noun, ci sono a plural one: a Roma c'\xE8 il Colosseo; a Firenze ci sono molti musei. To ask, keep the same words and raise your voice: c'\xE8 una fontana? To say no, put non in front: non c'\xE8 tempo. C'\xE8 is short for ci \xE8, and ci here means 'there'.",eg:`
Nel foro c'\xE8 un tempio. | In the forum there is a temple.
Nella cappella ci sono tanti affreschi. | In the chapel there are many frescoes.
Oggi non c'\xE8 nessuno al museo. | Today there is nobody at the museum.`,ex:[["A Pompei ___ molte case antiche.",["c'\xE8","ci sono","\xE8"],"ci sono","Case is plural: ci sono."],["Nel Pantheon ___ un grande buco nel tetto.",["c'\xE8","ci sono","ha"],"c'\xE8","Un buco is singular: c'\xE8."],["___ un museo qui vicino? (Is there)","c'\xE8 / C'\xE8","A question uses the same words: c'\xE8...?"],["Nella piazza ___ due statue.","ci sono","Due statue is plural: ci sono."],["Oggi ___ gladiatori nell'arena. (there are no)","non ci sono","Non goes before ci sono."],["In Toscana ___ tante citt\xE0 d'arte.",["c'\xE8","ci sono"],"ci sono","Citt\xE0 is plural here (tante citt\xE0), so ci sono."]]}),g09:Lt({gx:"Possessives (my, your, his...) agree with the thing owned, not with the owner, and usually come after the article: il mio libro, la mia casa, i miei libri, le mie case. The forms are mio, tuo, suo (his, her, its, and formal your), nostro, vostro and loro (their, which never changes). So 'his house' and 'her house' are both la sua casa. With a single family member the article drops: mia madre, suo fratello. It comes back in the plural (i suoi figli) and with loro (il loro padre).",eg:`
Augusto e sua moglie Livia vivono sul Palatino. | Augustus and his wife Livia live on the Palatine.
Lorenzo apre il suo palazzo agli artisti. | Lorenzo opens his palace to artists.
I Medici e i loro amici amano la filosofia. | The Medici and their friends love philosophy.`,ex:[["Questa \xE8 ___ casa. (my)",["il mio","la mia","mia"],"la mia","Casa is feminine and not a family member: la mia casa."],["Cesare ama ___ citt\xE0. (his)","la sua","Citt\xE0 is feminine: la sua citt\xE0. Suo agrees with the city, not with Cesare."],["Lorenzo e ___ fratello Giuliano. (his)",["il suo","suo","sua"],"suo","A single family member drops the article: suo fratello."],["Leonardo scrive nei ___ quaderni. (his)",["suoi","sui","sue"],"suoi","Quaderni is masculine plural: i suoi, so nei suoi quaderni."],["I Romani e ___ d\xE8i. (their)","i loro","Loro never changes and always keeps the article: i loro d\xE8i."],["Dove sono ___ amiche? (your, tu)","le tue","Amiche is feminine plural: le tue."]]}),g10:Lt({gx:"A handful of very common verbs are irregular in the present and are best learnt as words. Andare (to go): vado, vai, va, andiamo, andate, vanno. Fare (to do, make): faccio, fai, fa, facciamo, fate, fanno. Venire (to come): vengo, vieni, viene, veniamo, venite, vengono. Stare (to stay, be): sto, stai, sta, stiamo, state, stanno. Dare (to give): do, dai, d\xE0, diamo, date, danno. Dire (to say): dico, dici, dice, diciamo, dite, dicono. Volere, potere and dovere (want, can, must) are followed by an infinitive: voglio vedere, posso entrare, devo partire.",eg:`
Molti pellegrini vengono a Roma e vanno a San Pietro. | Many pilgrims come to Rome and go to St Peter's.
Michelangelo fa una statua e dice: \xAB\xC8 finita!\xBB | Michelangelo makes a statue and says: "It's finished!"
Voglio vedere la Cappella Sistina, ma devo prenotare. | I want to see the Sistine Chapel, but I must book.`,ex:[["I turisti ___ (andare) al Colosseo.","vanno","Andare, loro form: vanno."],["Io ___ (fare) una foto della cupola.","faccio","Fare, io form: faccio."],["Leonardo ___ (venire) da Vinci.",["vena","viene","vengono"],"viene","Venire, lui/lei form: viene."],["Noi ___ (volere) visitare gli Uffizi.",["vogliamo","voliamo","volemo"],"vogliamo","Volere, noi form: vogliamo. (Voliamo means 'we fly'!)"],["Cosa ___ (dire) Machiavelli nel suo libro?","dice","Dire, lui/lei form: dice."],["Tu ___ (potere) entrare nel Pantheon gratis.",["puoi","poi","possi"],"puoi","Potere, tu form: puoi."]]})};
var G_={g01:`
Il plurale di \xABil libro\xBB: i ___ | libri | | the books | -o \u2192 -i.
Il plurale di \xABla casa\xBB: le ___ | case | | the houses | -a \u2192 -e.
Il plurale di \xABil pane\xBB: i ___ | pani | | the loaves | -e \u2192 -i, for masculine and feminine.
Il plurale di \xABla notte\xBB: le ___ | notti | | the nights | -e \u2192 -i, also for feminine nouns.
Il plurale di \xABil forno\xBB: i ___ | forni | | the ovens | -o \u2192 -i.
Il plurale di \xABla pizza\xBB: le ___ | pizze | | the pizzas | -a \u2192 -e.
Il plurale di \xABla citt\xE0\xBB: le ___ | citt\xE0 | | the cities | Nouns ending in an accented vowel don't change.
Il plurale di \xABil caff\xE8\xBB: i ___ | caff\xE8 | | the coffees | Accented endings don't change.
Il plurale di \xABil film\xBB: i ___ | film | | the films | Words from other languages don't change.
Il plurale di \xABl'amico\xBB: gli ___ | amici | | the friends | amico \u2192 amici (the c becomes soft).
Il plurale di \xABl'amica\xBB: le ___ | amiche | | the (female) friends | amica \u2192 amiche: add h to keep the hard sound.
Il plurale di \xABil problema\xBB: i ___ | problemi | | the problems | Some -a nouns are masculine: il problema, i problemi.
Il plurale di \xABl'uovo\xBB: le ___ | uova | | the eggs | Irregular: un uovo, due uova.
Il plurale di \xABla mano\xBB: le ___ | mani | | the hands | Irregular: la mano is feminine, le mani.
\xABPane\xBB \xE8\u2026 | maschile | femminile | bread | Il pane: masculine. Nouns in -e can be either: learn them with the article.
\xABNotte\xBB \xE8\u2026 | femminile | maschile | night | La notte: feminine.
\xABMare\xBB \xE8\u2026 | maschile | femminile | sea | Il mare.
\xABChiave\xBB \xE8\u2026 | femminile | maschile | key | La chiave.
\xABProblema\xBB \xE8\u2026 | maschile | femminile | problem | Il problema: masculine, even though it ends in -a.
\xABFoto\xBB \xE8\u2026 | femminile | maschile | photo | La foto (short for la fotografia): le foto.
\xABMano\xBB \xE8\u2026 | femminile | maschile | hand | La mano: feminine, even though it ends in -o.
\xABLezione\xBB \xE8\u2026 | femminile | maschile | lesson | Nouns in -zione are feminine: la lezione.
\xABFiore\xBB \xE8\u2026 | maschile | femminile | flower | Il fiore.
Quale parola \xE8 plurale? | strade | strada;pane;caff\xE8 | roads | Strada \u2192 strade.
Quale parola \xE8 plurale? | cellule | cellula;nucleo;libro | cells | Cellula \u2192 cellule.
Il femminile di \xABil ragazzo\xBB: la ___ | ragazza | | the girl | -o \u2192 -a for people.
Il femminile di \xABil cuoco\xBB: la ___ | cuoca | | the (female) cook | Cuoco \u2192 cuoca.
Il femminile di \xABlo studente\xBB: la ___ | studentessa | | the (female) student | Some nouns add -essa.
`,g41:`
___ pane (the) | il | lo;la;l' | the bread | Masculine, before a consonant: il.
___ zaino (the) | lo | il;la;l' | the backpack | Before z: lo.
___ studente (the) | lo | il;l';la | the student | Before s + consonant: lo.
___ amico (the) | l' | il;lo;la | the friend | Before a vowel: l'.
___ pizza (the) | la | il;lo;le | the pizza | Feminine singular: la.
___ acqua (the) | l' | la;il;lo | the water | Feminine before a vowel: l'.
___ libri (the) | i | gli;le;il | the books | Masculine plural before a consonant: i.
___ amici (the) | gli | i;le;l' | the friends | Masculine plural before a vowel: gli.
___ zii (the) | gli | i;le;lo | the uncles | Before z: gli.
___ case (the) | le | i;gli;la | the houses | Feminine plural: le.
___ scienziati (the) | gli | i;le;lo | the scientists | Before s + consonant: gli.
___ uova (the) | le | gli;i;l' | the eggs | Uova is feminine plural: le uova.
___ piatto (a) | un | uno;una;un' | a plate | Masculine: un.
___ zucchero (a, some) | uno | un;una;un' | a sugar | Before z: uno.
___ forchetta (a) | una | un;uno;un' | a fork | Feminine: una.
___ arancia (a) | un' | una;un;uno | an orange | Feminine before a vowel: un'.
___ amico (a) | un | un';uno;una | a (male) friend | Masculine before a vowel: un, without apostrophe.
___ amica (a) | un' | un;una;uno | a (female) friend | Feminine before a vowel: un'.
___ studente (a) | uno | un;una;un' | a student | Before s + consonant: uno.
___ psicologo (a) | uno | un;una;un' | a psychologist | Before ps: uno.
Vorrei ___ caff\xE8, per favore. (a) | un | uno;una;il | I'd like a coffee, please. | Un caff\xE8.
Ho ___ idea! (an) | un'idea / un' | | I've got an idea! | Feminine before a vowel: un'idea.
Dov'\xE8 ___ stazione? (the) | la | il;lo;una | Where is the station? | La stazione.
___ gnocchi sono buonissimi. (the) | gli | i;le;lo | Gnocchi are delicious. | Before gn: gli.
Mi passi ___ sale? (the) | il | lo;la;l' | Can you pass me the salt? | Il sale.
C'\xE8 ___ ospedale qui vicino? (a) | un | un';uno;una | Is there a hospital nearby? | L'ospedale is masculine: un ospedale.
`,g02:`
Io ___ italiano. (essere) | sono | ho;\xE8;sei | I'm Italian. | Essere: io sono.
Tu ___ stanco? (essere) | sei | hai;\xE8;sono | Are you tired? | Tu sei.
Il DNA ___ un libro di istruzioni. (essere) | \xE8 | ha;e;sono | DNA is an instruction book. | Lui/lei/esso \xE8 (with an accent!).
Noi ___ a Napoli. (essere) | siamo | abbiamo;sono;siete | We're in Naples. | Noi siamo.
Voi ___ amici? (essere) | siete | avete;siamo;sono | Are you friends? | Voi siete.
Le pizze ___ pronte. (essere) | sono | hanno;\xE8;siamo | The pizzas are ready. | Loro sono.
Io ___ fame. (avere) | ho | sono;hai;ha | I'm hungry. | Avere fame = to be hungry.
Quanti anni ___? (avere, tu) | hai | sei;ha;ho | How old are you? | Age uses avere: quanti anni hai?
Marco ___ trent'anni. (avere) | ha | \xE8;a;hanno | Marco is thirty. | Ha (with h) = has; a = to.
Noi ___ sete. (avere) | abbiamo | siamo;avete;hanno | We're thirsty. | Avere sete = to be thirsty.
Voi ___ un tavolo per due? (avere) | avete | siete;abbiamo;hanno | Do you have a table for two? | Voi avete.
Gli scienziati ___ una domanda. (avere) | hanno | sono;anno;ha | The scientists have a question. | Hanno (with h); anno = year.
Io ___ freddo. (avere) | ho | sono;fa;ha | I'm cold. | Avere freddo / caldo.
Lei ___ ragione. (avere) | ha | \xE8;ho;a | She's right. | Avere ragione = to be right.
Tu ___ paura? (avere) | hai | sei;ha;ho | Are you scared? | Avere paura = to be afraid.
Io ___ di Roma. (essere) | sono | ho;\xE8;siamo | I'm from Rome. | Essere di = to be from.
Che ore ___? (essere) | sono | \xE8;hanno;ha | What time is it? | Che ore sono? Sono le tre.
Questa pasta ___ buonissima! (essere) | \xE8 | ha;e;sono | This pasta is delicious! | La pasta \xE8.
Io ___ fretta. (avere) | ho | sono;ha;hai | I'm in a hurry. | Avere fretta.
Voi ___ stanchi? (essere) | siete | avete;sono;siamo | Are you (all) tired? | Voi siete.
`,g42:`
3 + 4 = ___ (in lettere) | sette | | seven | Uno, due, tre, quattro, cinque, sei, sette.
10 + 1 = ___ | undici | | eleven | Undici, dodici, tredici\u2026
Come si dice 20? | venti | vent;ventuno;dodici | twenty | Venti.
Come si dice 21? | ventuno | ventiuno;venti uno;ventino | twenty-one | Venti + uno = ventuno: the vowel drops.
Come si dice 28? | ventotto | ventiotto;venti otto;ventuotto | twenty-eight | Venti + otto = ventotto.
Come si dice 100? | cento | mille;cent;centi | a hundred | Cento.
Come si dice 1000? | mille | cento;milla;mila | a thousand | Mille, but duemila (2,000).
Come si dice 2000? | duemila | due mille;duemille;dumila | two thousand | Mille \u2192 -mila in the plural: duemila.
Sono ___ tre. (3:00) | le | la;il;l' | It's three o'clock. | Sono le + hour.
\xC8 ___ una. (1:00) | l' | la;le;il | It's one o'clock. | \xC8 l'una: one o'clock is singular.
Che ore sono? (12:00, giorno) | \xC8 mezzogiorno | Sono le mezzogiorno;\xC8 mezzanotte;Sono dodici | It's midday. | Mezzogiorno = midday, mezzanotte = midnight.
Sono le otto e ___ (8:30) | mezza | met\xE0;mezzo;trenta minuti | It's half past eight. | E mezza = half past.
Sono le cinque e un ___ (5:15) | quarto | terzo;mezzo;quindici | It's quarter past five. | Un quarto = a quarter.
Watson e Crick: ___ 1953. | nel | in;il;al | In 1953. | In + the year: nel 1953.
Il mio compleanno \xE8 ___ 3 maggio. | il | nel;al;in | My birthday is on 3 May. | Dates take il: il 3 maggio.
Il ___ maggio \xE8 festa. (1st) | primo | uno;prima;primi | The 1st of May is a holiday. | The 1st is il primo; other days are plain numbers.
Il giorno dopo luned\xEC \xE8\u2026 | marted\xEC | mercoled\xEC;domenica;sabato | Tuesday | Luned\xEC, marted\xEC, mercoled\xEC, gioved\xEC, venerd\xEC, sabato, domenica.
Il mese dopo marzo \xE8\u2026 | aprile | maggio;febbraio;giugno | April | Gennaio, febbraio, marzo, aprile\u2026
A che ora apre il forno? ___ sei. | Alle | A;Le;Al | At six. | At + hour: alle sei; all'una.
La pizzeria chiude ___ mezzanotte. | a | alle;la;al | The pizzeria closes at midnight. | A mezzanotte, a mezzogiorno (no article).
Quanto costa? ___ euro. (15) | Quindici | Cinquanta;Quattordici;Quindi | Fifteen euros. | 15 = quindici; 50 = cinquanta.
Il DNA ha circa tre ___ di lettere. (billion) | miliardi | milioni;mille;mila | about three billion letters | Un milione, un miliardo; plural milioni, miliardi.
`,g43:`
___ ha inventato la pasta? | Chi | Che;Dove;Quando | Who invented pasta? | Chi = who.
___ abiti? A Napoli. | Dove | Quando;Chi;Come | Where do you live? In Naples. | Dove = where.
___ arriva il treno? Alle otto. | Quando | Dove;Come;Chi | When does the train arrive? At eight. | Quando = when.
___ ti chiami? Mi chiamo Luca. | Come | Chi;Cosa;Quale | What's your name? | Come ti chiami? (literally: how do you call yourself?)
___ studi l'italiano? Perch\xE9 amo l'Italia. | Perch\xE9 | Quando;Come;Chi | Why do you study Italian? | Perch\xE9 = why, and because.
___ costa la pizza? Otto euro. | Quanto | Quanti;Come;Che | How much is the pizza? | Quanto costa? How much does it cost?
___ anni hai? | Quanti | Quanto;Quante;Che | How old are you? | Quanti + masculine plural noun (anni).
___ cosa mangi? | Che | Chi;Come;Quale | What are you eating? | Che cosa, cosa, or che = what.
___ pizza preferisci? | Quale | Chi;Come;Quanto | Which pizza do you prefer? | Quale = which.
Io ___ mangio la carne. (not) | non | no;nessuno;mai | I don't eat meat. | Non goes right before the verb.
Non bevo ___ il caff\xE8. (never) | mai | non;niente;nessuno | I never drink coffee. | Non\u2026 mai = never.
Non ho ___ fame. (no, not at all) | per niente / niente | | I'm not hungry at all. | Non\u2026 per niente = not at all.
Non c'\xE8 ___ in casa. (nobody) | nessuno | niente;mai;non | There's nobody at home. | Non\u2026 nessuno = nobody.
Non mangio ___. (nothing) | niente / nulla | | I'm not eating anything. | Non\u2026 niente = nothing.
Hai fame? ___, grazie. | No | Non;Nessuno;Mai | Are you hungry? No, thanks. | No answers a question; non negates a verb.
Quale frase \xE8 giusta? | Non parlo tedesco. | No parlo tedesco.;Parlo non tedesco.;Non parlo no tedesco. | I don't speak German. | Non + verb.
Quale frase \xE8 giusta? | Non ho mai visto Roma. | Ho non mai visto Roma.;Mai non ho visto Roma.;No ho mai visto Roma. | I've never seen Rome. | Non + verb \u2026 mai.
Quale domanda \xE8 giusta? | Dove \xE8 il bagno? | Dove il bagno \xE8?;Il bagno dove?;\xC8 dove il bagno? | Where is the toilet? | Also: dov'\xE8 il bagno?
___ di voi parla inglese? | Chi | Che;Quale;Quanto | Who among you speaks English? | Chi = who.
Scusi, a che ___ apre il museo? | ora | ore;tempo;volta | Excuse me, what time does the museum open? | A che ora? = at what time?
`,g05:`
una pizza ___ (buono) | buona | buono;buone;buoni | a good pizza | Feminine singular: -a.
gli spaghetti ___ (lungo) | lunghi | lunghe;lunghie;lungi | long spaghetti | Masculine plural: lungo \u2192 lunghi (h keeps the hard g).
le strade ___ (antico) | antiche | antichi;antica;anticae | ancient roads | Feminine plural: antica \u2192 antiche.
un sugo ___ (leggero) | leggero | leggera;leggeri;leggere | a light sauce | Masculine singular: -o.
le penne ___ (corto) | corte | corti;corta;corto | short penne | Feminine plural: -e.
una citt\xE0 ___ (grande) | grande | granda;grandi;grando | a big city | Adjectives in -e: grande (singular), grandi (plural).
i forni ___ (caldo) | caldi | calde;caldo;calda | the hot ovens | Masculine plural: -i.
due pizze ___ (grande) | grandi | grande;grandie;grando | two big pizzas | -e adjectives: plural -i for both genders.
la pasta ___ (italiano) | italiana | italiano;italiane;italiani | Italian pasta | Feminine singular.
le ragazze ___ (simpatico) | simpatiche | simpatici;simpatica;simpatico | the nice girls | Simpatica \u2192 simpatiche.
i ragazzi ___ (simpatico) | simpatici | simpatiche;simpaticchi;simpatico | the nice boys | Simpatico \u2192 simpatici (soft c!).
Quale \xE8 giusto? | un vino rosso | un rosso vino;una vino rossa;un vino rossa | a red wine | Colours go after the noun and agree.
Quale \xE8 giusto? | una bella giornata | una giornata bello;un bella giornata;una bello giornata | a beautiful day | Bello often goes before the noun.
Quale \xE8 giusto? | una casa piccola | una piccola casa piccola;una casa piccolo;un casa piccola | a small house | Una piccola casa is also fine; piccolo agrees.
Le farfalle sono ___ (bello) | belle | belli;bella;bello | The farfalle are beautiful. | Feminine plural.
Il caff\xE8 \xE8 ___ (caldo) | caldo | calda;caldi;calde | The coffee is hot. | Il caff\xE8: masculine singular.
La minestra \xE8 ___ (freddo) | fredda | freddo;freddi;fredde | The soup is cold. | Feminine singular.
I panini sono ___ (fresco) | freschi | fresci;fresche;fresco | The rolls are fresh. | Fresco \u2192 freschi (h for the hard sound).
Le olive sono ___ (verde) | verdi | verde;verdie;verda | The olives are green. | -e adjectives: plural -i.
Un piatto ___ (tipico) | tipico | tipica;tipici;tipiche | a typical dish | Masculine singular.
`,g08:`
In cucina ___ un forno. | c'\xE8 | ci sono;\xE8;ci | In the kitchen there's an oven. | One thing: c'\xE8.
In citt\xE0 ___ molti panifici. | ci sono | c'\xE8;sono;ci \xE8 | In town there are many bakeries. | More than one: ci sono.
___ una farmacia qui vicino? | C'\xE8 | Ci sono;\xC8;Ci | Is there a pharmacy near here? | To ask: c'\xE8\u2026?
Scusi, ___ posti liberi? | ci sono | c'\xE8;sono;ci \xE8 | Excuse me, are there free seats? | Plural: ci sono.
Nel nucleo ___ 46 cromosomi. | ci sono | c'\xE8;sono;ha | In the nucleus there are 46 chromosomes. | Plural.
Nel frigo non ___ niente. | c'\xE8 | ci sono;\xE8;ce | There's nothing in the fridge. | Non c'\xE8 niente.
Oggi non ___ lezioni. | ci sono | c'\xE8;sono;ce | There are no lessons today. | Non ci sono + plural.
Sul tavolo ___ il pane e l'acqua. | ci sono | c'\xE8;\xE8;sono | On the table there's the bread and the water. | Two things: ci sono.
In questa pizza ___ il basilico? | c'\xE8 | ci sono;\xE8;ce | Is there basil in this pizza? | Singular.
Quante persone ___ nel ristorante? | ci sono | c'\xE8;sono;ce | How many people are there in the restaurant? | Ci sono.
A Pompei ___ un anfiteatro. | c'\xE8 | ci sono;\xE8;ce | In Pompeii there's an amphitheatre. | Singular.
Nella strada ___ tre botteghe. | ci sono | c'\xE8;sono;hanno | In the street there are three shops. | Plural.
"C'\xE8 Marco?" "No, non ___." | c'\xE8 | ci sono;\xE8;ce | "Is Marco there?" "No, he isn't." | C'\xE8 also asks whether someone is in.
Quale frase \xE8 giusta? | Ci sono due bagni. | C'\xE8 due bagni.;Ci \xE8 due bagni.;Sono ci due bagni. | There are two bathrooms. | Ci sono + plural.
Quale frase \xE8 giusta? | C'\xE8 un problema. | Ci sono un problema.;Ce un problema.;C'\xE8 problemi. | There's a problem. | C'\xE8 + singular.
`,g06:`
Vado ___ Roma. | a | in;da;di | I'm going to Rome. | Cities: a.
Abito ___ Italia. | in | a;da;di | I live in Italy. | Countries: in.
Vengo ___ Napoli. | da | di;a;in | I'm coming from Naples. | Da = from (movement).
Sono ___ Napoli. (I'm from) | di | da;a;in | I'm from Naples. | Essere di = to be from.
Vado ___ medico. (to the doctor's) | dal | al;del;nel | I'm going to the doctor's. | Da + person = to someone's place: da + il = dal.
Il libro ___ Marco. (Marco's book) | di | da;a;per | Marco's book | Di = of, possession.
Un caff\xE8 ___ latte. (with milk) | con | di;in;a | a coffee with milk | Con = with.
Questo regalo \xE8 ___ te. | per | a;di;con | This present is for you. | Per = for.
Il gatto \xE8 ___ tavolo. (on the) | sul | su;nel;al | The cat is on the table. | Su + il = sul.
Viaggio ___ treno. | in | con;a;per | I travel by train. | Means of transport: in treno, in macchina (but a piedi).
Vado ___ piedi. | a | in;con;da | I'm going on foot. | A piedi.
Torno ___ due ore. | tra | per;in;da | I'll be back in two hours. | Tra / fra = in (time from now).
Studio l'italiano ___ un anno. | da | per;di;a | I've been studying Italian for a year. | Present + da.
La pizza ___ Napoli \xE8 famosa. | di | da;a;in | The pizza of Naples is famous. | Di = of.
Vado ___ casa. | a | in;da;di | I'm going home. | A casa = (at) home.
Lavoro ___ banca. | in | a;da;di | I work in a bank. | In banca, in ufficio, in cucina.
Siamo ___ ristorante. (at the) | al | a;in;da | We're at the restaurant. | A + il = al.
Parto ___ Milano domani. | per | a;da;in | I'm leaving for Milan tomorrow. | Partire per = to leave for.
Il treno ___ Roma ___ Firenze (from \u2026 to) | da \u2026 a | di \u2026 a;a \u2026 da;da \u2026 per | the train from Rome to Florence | Da \u2026 a = from \u2026 to.
Una tazza ___ t\xE8. (a cup of tea) | di | da;con;a | a cup of tea | Di = of.
`,g09:`
___ madre \xE8 di Napoli. (my) | Mia | La mia;Mio;Mie | My mother is from Naples. | Singular family nouns drop the article: mia madre.
___ genitori sono simpatici. (my) | I miei | Miei;Le mie;Mio | My parents are nice. | Plural family nouns keep it: i miei genitori.
___ libro \xE8 sul tavolo. (my) | Il mio | Mio;La mia;Il miei | My book is on the table. | Il mio libro.
Dov'\xE8 ___ casa? (your, tu) | la tua | tua;il tuo;le tue | Where's your house? | La tua casa.
Marco e ___ sorella. (his) | sua | la sua;suo;sue | Marco and his sister | Suo/sua = his or her; family: sua sorella.
Anna e ___ fratello. (her) | suo | sua;il suo;suoi | Anna and her brother | It agrees with fratello (masculine), not with Anna.
___ amici sono italiani. (our) | I nostri | Nostri;Le nostre;Il nostro | Our friends are Italian. | I nostri amici.
\xC8 ___ macchina? (your, voi) | la vostra | vostra;il vostro;le vostre | Is it your car? | La vostra macchina.
___ nonna fa la pasta in casa. (my) | Mia | La mia;Mio;Miei | My grandmother makes pasta at home. | Mia nonna.
___ nonni abitano a Bari. (my) | I miei | Miei;Mie;Mio | My grandparents live in Bari. | Plural: i miei nonni.
Il ___ piatto preferito \xE8 la carbonara. (my) | mio | mia;miei;mie | My favourite dish is carbonara. | Il mio piatto.
Le ___ chiavi sono qui. (your, tu) | tue | tuoi;tua;tuo | Your keys are here. | Le tue chiavi.
Signora, \xE8 ___ borsa? (your, formal) | la Sua | la tua;sua;il Suo | Madam, is this your bag? | Formal your = Suo/Sua, often with a capital.
Il loro ristorante \xE8 famoso. Che cosa vuol dire \xABloro\xBB? | their | his;our;your | Their restaurant is famous. | Loro = their, and it never changes: la loro casa, i loro figli.
___ padre \xE8 medico. (my) | Mio | Il mio;Mia;Miei | My father is a doctor. | Mio padre.
Quale \xE8 giusto? | il mio fratellino | mio fratellino;la mia fratellino;miei fratellino | my little brother | With a modified family noun (fratellino, mamma) the article comes back.
`,g44:`
___ avere un po' di pane, per favore? (io, potere) | Posso | Puoi;Pu\xF2;Voglio | Could I have some bread, please? | Potere: io posso.
Tu ___ venire stasera? (potere) | puoi | posso;pu\xF2;potete | Can you come tonight? | Tu puoi.
Lei ___ ripetere, per favore? (potere, formal) | Pu\xF2 / pu\xF2 | | Could you repeat, please? | Formal Lei = third person: pu\xF2.
Noi ___ entrare? (potere) | possiamo | potiamo;posso;possono | Can we come in? | Noi possiamo.
Io ___ un caff\xE8. (volere) | voglio | volo;vuole;vuoi | I want a coffee. | Volere: io voglio.
Tu ___ una pizza? (volere) | vuoi | voglio;vuole;voi | Do you want a pizza? | Tu vuoi (voi = you all!).
I bambini ___ il gelato. (volere) | vogliono | vogliamo;vuole;volono | The children want ice cream. | Loro vogliono.
Domani ___ lavorare. (io, dovere) | devo | debbo;deve;dovo | Tomorrow I have to work. | Io devo.
Tu ___ studiare di pi\xF9. (dovere) | devi | deve;devo;dovi | You must study more. | Tu devi.
Noi ___ partire presto. (dovere) | dobbiamo | doviamo;devono;dobbiate | We have to leave early. | Noi dobbiamo.
Voi ___ pagare alla cassa. (dovere) | dovete | devete;dobbiamo;devono | You have to pay at the till. | Voi dovete.
Loro non ___ venire. (potere) | possono | potono;posso;possiamo | They can't come. | Loro possono.
Quale frase \xE8 giusta? | Voglio mangiare la pasta. | Voglio di mangiare la pasta.;Voglio a mangiare la pasta.;Voglio mangio la pasta. | I want to eat pasta. | Modal + infinitive, no preposition.
Quale frase \xE8 pi\xF9 gentile al bar? | Vorrei un caff\xE8. | Voglio un caff\xE8.;Dammi un caff\xE8.;Caff\xE8! | I'd like a coffee. | Vorrei (I'd like) is the polite form of volere.
Scusi, ___ fare una foto? (posso / devo) | posso | devo;voglio;so | Excuse me, may I take a photo? | Posso\u2026? asks for permission.
Lei ___ pagare in contanti o con la carta. (potere) | pu\xF2 | puoi;posso;possono | You can pay in cash or by card. | Formal Lei: pu\xF2.
`,g13:`
Come ti ___? (chiamarsi) | chiami | chiama;chiamo;chiamate | What's your name? | Ti chiami.
Io mi ___ Luca. (chiamarsi) | chiamo | chiami;chiama;chiamano | My name is Luca. | Mi chiamo.
La mattina ___ alzo alle sette. | mi | ti;si;ci | In the morning I get up at seven. | Io \u2192 mi.
Tu ___ svegli presto? | ti | mi;si;vi | Do you wake up early? | Tu \u2192 ti.
Marco ___ lava le mani. | si | se;mi;ci | Marco washes his hands. | Lui \u2192 si.
Noi ___ vediamo domani! | ci | si;vi;ne | See you tomorrow! (We'll see each other) | Noi \u2192 ci.
Voi ___ divertite? | vi | ci;si;ti | Are you having fun? | Voi \u2192 vi.
I bambini ___ addormentano tardi. | si | ci;vi;se | The children fall asleep late. | Loro \u2192 si.
Io mi ___ alle otto. (vestirsi) | vesto | vesti;veste;vestiamo | I get dressed at eight. | Mi vesto.
Noi ci ___ la sera. (riposarsi) | riposiamo | riposate;riposano;riposa | We rest in the evening. | Ci riposiamo.
Loro si ___ al bar. (incontrarsi) | incontrano | incontra;incontriamo;incontrate | They meet at the bar. | Si incontrano.
Quale frase \xE8 giusta? | Mi lavo i denti. | Lavo i denti mi.;Io lavo me i denti.;Mi lava i denti. | I brush my teeth. | The pronoun goes before the verb.
Tu ti ___ in fretta. (preparare) | prepari | prepara;preparo;preparate | You get ready in a hurry. | Ti prepari.
Lei si ___ Anna. (chiamarsi) | chiama | chiami;chiamo;chiamano | Her name is Anna. | Si chiama.
`,g45:`
Vado ___ in palestra: tutti i giorni. | sempre | mai;raramente;a volte | I always go to the gym: every day. | Sempre = always.
Non mangio ___ la carne: sono vegetariano. | mai | sempre;spesso;a volte | I never eat meat: I'm vegetarian. | Non\u2026 mai.
Mangio la pizza ___: una volta al mese. | a volte / qualche volta | | I sometimes eat pizza: once a month. | A volte, qualche volta = sometimes.
Abito a Roma ___ cinque anni. | da | per;fa;tra | I've lived in Rome for five years. | Present + da: still true now.
Studio l'italiano ___ gennaio. | da | per;di;a | I've been studying Italian since January. | Da = since / for.
___ quanto tempo studi l'italiano? | Da | Per;Fa;Tra | How long have you been studying Italian? | Da quanto tempo\u2026? + present.
Lo conosco ___ anni. | da | per;fa;tra | I've known him for years. | Present + da.
Come si dice \xABI've lived here for two years\xBB? | Abito qui da due anni. | Ho abitato qui per due anni.;Abito qui per due anni.;Abito qui due anni fa. | I've lived here for two years. | Still true now \u2192 present + da.
Bevo ___ il caff\xE8: tre al giorno! | spesso | mai;raramente;quasi mai | I often drink coffee: three a day! | Spesso = often.
Vado al cinema ___: quasi mai. | raramente | spesso;sempre;ogni giorno | I rarely go to the cinema. | Raramente = rarely.
Quale frase \xE8 giusta? | Non vado mai al mare. | Mai non vado al mare.;Non mai vado al mare.;Vado non mai al mare. | I never go to the seaside. | Non + verb + mai.
Lavoro qui ___ 2020. | dal | da;nel;per | I've worked here since 2020. | Da + il = dal 2020.
`,g47:`
\xABRosalind Franklin \xE8 nata a Londra.\xBB Che cosa vuol dire \xAB\xE8 nata\xBB? | was born | is born;died;lives | Rosalind Franklin was born in London. | \xC8 nato / \xE8 nata = was born.
\xABMiescher ha scoperto una sostanza nuova.\xBB \xABHa scoperto\xBB = | discovered | discovers;will discover;covered | Miescher discovered a new substance. | Ha scoperto = discovered.
\xABC'era un fornaio.\xBB \xABC'era\xBB = | there was | there is;there will be;he was | There was a baker. | C'era = there was; c'\xE8 = there is.
\xABLa citt\xE0 era piena di gente.\xBB \xABEra\xBB = | was | is;will be;has been born | The town was full of people. | Era = was.
\xABHa fatto una foto famosa.\xBB \xABHa fatto\xBB = | took / made | does;will make;is doing | She took a famous photo. | Ha fatto = made, did.
\xABFranklin \xE8 morta nel 1958.\xBB \xAB\xC8 morta\xBB = | died | was born;is dead;dies | Franklin died in 1958. | \xC8 morto / \xE8 morta = died.
\xABC'erano molte botteghe.\xBB = | There were many shops. | There are many shops.;There will be many shops.;There was one shop. | There were many shops. | C'erano = there were.
\xABMarco Polo \xE8 tornato nel 1295.\xBB \xAB\xC8 tornato\xBB = | came back | comes back;will come back;turned | Marco Polo came back in 1295. | \xC8 tornato = came back.
\xABHanno costruito un modello.\xBB = | They built a model. | They build a model.;They will build a model.;They are building a model. | They built a model. | Hanno costruito = they built.
\xABC'era una volta\u2026\xBB = | Once upon a time\u2026 | There is a time\u2026;One more time\u2026;It was time\u2026 | Once upon a time\u2026 | The opening of every fairy tale.
Quale forma parla del passato? | \xE8 nato | nasce;nascer\xE0;nascere | was born | \xC8 nato is a past form.
Quale forma parla del passato? | c'era | c'\xE8;ci sar\xE0;ci sono | there was | C'era: past.
`};
var B_={g07:`
Il pane esce ___ forno. (da + il) | dal | dallo;dalla;del | The bread comes out of the oven. | Da + il = dal.
Metto il piatto ___ tavola. (su + la) | sulla | sul;sullo;nella | I put the plate on the table. | Su + la = sulla.
Il libro ___ studente. (di + lo) | dello | del;della;degli | the student's book | Di + lo = dello.
Vado ___ mare. (a + il) | al | allo;alla;nel | I'm going to the seaside. | A + il = al.
Il latte \xE8 ___ frigo. (in + il) | nel | nello;al;sul | The milk is in the fridge. | In + il = nel.
Telefono ___ amici. (a + gli) | agli | ai;alle;all' | I phone my friends. | A + gli = agli.
I biscotti sono ___ scatola. (in + la) | nella | nel;alla;sulla | The biscuits are in the box. | In + la = nella.
Il profumo ___ rose. (di + le) | delle | dei;degli;della | the scent of the roses | Di + le = delle.
Torno ___ universit\xE0 alle sei. (da + l') | dall' | dalla;dal;dell' | I'm coming back from the university at six. | Da + l' = dall'.
Le chiavi sono ___ zaino. (in + lo) | nello | nel;nella;allo | The keys are in the backpack. | In + lo = nello.
La storia ___ pasta \xE8 antica. (di + la) | della | del;dello;delle | The history of pasta is old. | Di + la = della.
Vado ___ stazione. (a + la) | alla | al;allo;nella | I'm going to the station. | A + la = alla.
Il gatto dorme ___ letto. (su + il) | sul | sullo;sulla;nel | The cat sleeps on the bed. | Su + il = sul.
Il men\xF9 ___ giorno (di + il) | del | dello;della;di | the menu of the day | Di + il = del.
Parlo ___ ospiti. (con) | con gli | cogli;agli;dagli | I'm talking with the guests. | Con stays separate: con gli ospiti.
Arrivo ___ aeroporto alle nove. (a + l') | all' | al;alla;nell' | I arrive at the airport at nine. | A + l' = all'.
Il treno parte ___ binario 3. (da + il) | dal | del;al;nel | The train leaves from platform 3. | Da + il = dal.
I nomi ___ forme di pasta (di + le) | delle | dei;della;degli | the names of the pasta shapes | Di + le = delle.
Il DNA \xE8 ___ nucleo ___ cellula. | nel \u2026 della | nel \u2026 dalla;al \u2026 della;nello \u2026 del | DNA is in the nucleus of the cell. | In + il = nel; di + la = della.
Quale \xE8 giusto? | ai bambini | a i bambini;agli bambini;alle bambini | to the children | A + i = ai.
`,g48:`
Vorrei ___ pane. (some) | del | dello;della;dei | I'd like some bread. | Di + il = del pane.
Compro ___ olive. (some) | delle | dei;degli;della | I'm buying some olives. | Di + le = delle.
Ci sono ___ studenti in classe. (some) | degli | dei;delle;dello | There are some students in class. | Di + gli = degli.
Posso avere un po' ___ acqua? | di / d' | | Can I have a little water? | Un po' di + noun (un po' d'acqua is also fine).
Metti ___ sale nella pasta! (some) | del | dello;della;un po' | Put some salt in the pasta! | Del sale, or un po' di sale.
Abbiamo ___ amici a Napoli. (some) | degli | dei;delle;dell' | We have some friends in Naples. | Di + gli = degli.
Mangio ___ frutta ogni giorno. (some) | della | del;delle;dei | I eat some fruit every day. | Di + la = della.
Vuoi ___ caff\xE8? (some) | del | dello;della;dei | Would you like some coffee? | Del caff\xE8.
Al mercato compro ___ pomodori. (some) | dei | degli;delle;del | At the market I buy some tomatoes. | Di + i = dei.
Quale frase \xE8 pi\xF9 naturale? (I don't have any bread.) | Non ho pane. | Non ho del pane nessuno.;Non ho di pane.;Non ho dei pane. | I don't have any bread. | In negatives you usually drop the partitive: non ho pane.
Quale frase \xE8 pi\xF9 naturale? | Posso avere un po' di pane? | Posso avere un po' del pane?;Posso avere di pane?;Posso avere pane un po'? | Could I have some bread? | Un po' di + noun.
Vorrei ___ zucchero nel caff\xE8. (some) | dello / un po' di | | I'd like some sugar in my coffee. | Di + lo = dello zucchero.
Ci sono ___ uova nel frigo? (any) | delle | degli;dei;della | Are there any eggs in the fridge? | Le uova (feminine plural): delle uova.
Prendo ___ spaghetti. (some) | degli | dei;delle;dello | I'll have some spaghetti. | Gli spaghetti \u2192 degli spaghetti.
`,g49:`
___ pasta \xE8 fresca. (this) | Questa | Questo;Queste;Quella | This pasta is fresh. | Questa + feminine singular.
___ spaghetti sono lunghi. (these) | Questi | Queste;Questo;Quegli | These spaghetti are long. | Questi + masculine plural.
___ penne sono corte. (these) | Queste | Questi;Questa;Quelle | These penne are short. | Queste + feminine plural.
Vorrei ___ piatto. (that) | quel | quello;quella;quell' | I'd like that dish. | Quel + consonant (like il).
Chi \xE8 ___ ragazzo? (that) | quel | quello;quella;questo | Who's that boy? | Quel ragazzo.
Guarda ___ zaino! (that) | quello | quel;quell';quella | Look at that backpack! | Quello + z, s + consonant (like lo).
Mi piace ___ albero. (that) | quell' | quel;quello;quella | I like that tree. | Quell' + vowel (like l').
___ case sono antiche. (those) | Quelle | Quei;Quegli;Quella | Those houses are old. | Quelle + feminine plural.
Conosci ___ ragazzi? (those) | quei | quegli;quelli;quelle | Do you know those boys? | Quei + consonant (like i).
Chi sono ___ studenti? (those) | quegli | quei;quelli;quelle | Who are those students? | Quegli + s + consonant or vowel (like gli).
Quale pizza vuoi? ___ con le olive. (that one) | Quella | Quel;Quello;Questa | Which pizza do you want? That one with the olives. | On its own, quello has four forms: quello, quella, quelli, quelle.
Questo libro \xE8 mio, ___ \xE8 tuo. (that one) | quello | quel;quell';quella | This book is mine, that one is yours. | Standing alone: quello.
___ anno vado in Italia. (this) | Quest' / Questo | | This year I'm going to Italy. | Quest'anno: questo/questa can drop the vowel before another vowel.
Quale \xE8 giusto? | quegli amici | quei amici;quelli amici;quelle amici | those friends | Before a vowel: quegli.
`,g50:`
Mi ___ la pizza. (piacere) | piace | piacciono;piaccio;piaci | I like pizza. | One thing: piace.
Mi ___ gli spaghetti. (piacere) | piacciono | piace;piaciono;piacciamo | I like spaghetti. | More than one thing: piacciono.
Ti ___ viaggiare? (piacere) | piace | piacciono;piaci;piaccio | Do you like travelling? | With an infinitive: piace.
A Luca ___ il calcio. (piacere) | piace | piacciono;piacere;piaccio | Luca likes football. | A + person + piace.
___ piace il caff\xE8. (to him) | Gli | Le;Lo;Li | He likes coffee. | Gli = to him.
___ piace il t\xE8. (to her) | Le | Gli;La;Lei | She likes tea. | Le = to her.
A noi ___ le olive. (piacere) | piacciono | piace;piacciamo;piacete | We like olives. | Plural: piacciono.
Ci ___ molto questa citt\xE0. (piacere) | piace | piacciono;piaciamo;piacete | We really like this city. | Ci = to us; one city: piace.
Non mi ___ i funghi. (piacere) | piacciono | piace;piaccio;piacciano | I don't like mushrooms. | Plural: piacciono.
Mi ___ un coltello, per favore. (servire) | serve | servono;servo;servi | I need a knife, please. | Mi serve = I need (it serves me).
Mi ___ i miei amici. (mancare) | mancano | manca;manco;manchi | I miss my friends. | Mi mancano: the friends are the subject.
Ti ___ la storia? (interessare) | interessa | interessano;interessi;interesso | Are you interested in history? | Mi interessa, like piace.
Quale frase \xE8 giusta? | Mi piacciono le farfalle. | Mi piace le farfalle.;Io piaccio le farfalle.;Mi piacciono la farfalla. | I like farfalle. | Plural noun \u2192 piacciono.
Quale frase \xE8 giusta? | A Maria piace cucinare. | Maria piace cucinare.;A Maria piacciono cucinare.;Maria le piace cucinare. | Maria likes cooking. | A + person.
Ai bambini ___ il gelato. (piacere) | piace | piacciono;piaciono;piacere | Children like ice cream. | Il gelato: one thing.
`,g11:`
Ieri ___ una pizza. (io, mangiare) | ho mangiato | sono mangiato;mangiavo;ho mangiata | Yesterday I ate a pizza. | Avere + participle.
Hai ___ il film? (vedere) | visto | veduto;vedito;vista | Did you see the film? | Vedere \u2192 visto (irregular).
Abbiamo ___ la pasta in casa. (fare) | fatto | fato;faciuto;fatta | We made pasta at home. | Fare \u2192 fatto.
Che cosa ___ (tu, leggere)? | hai letto | hai leggiuto;sei letto;hai legguto | What did you read? | Leggere \u2192 letto.
Lei ___ una lettera. (scrivere) | ha scritto | ha scrivuto;\xE8 scritta;ha scrito | She wrote a letter. | Scrivere \u2192 scritto.
Loro ___ la verit\xE0. (dire) | hanno detto | hanno dito;sono detti;hanno dicuto | They told the truth. | Dire \u2192 detto.
Ho ___ il treno delle otto. (prendere) | preso | prenduto;presso;prendito | I caught the eight o'clock train. | Prendere \u2192 preso.
Non ho ___ niente. (capire) | capito | capiuto;capisco;caputo | I didn't understand anything. | -ire \u2192 -ito.
Avete ___ la cena? (finire) | finito | finuto;finisco;finita | Have you finished dinner? | Finire \u2192 finito.
Ho ___ un caff\xE8 al bar. (bere) | bevuto | buto;bevito;beuto | I had a coffee at the bar. | Bere \u2192 bevuto.
Miescher ___ una sostanza nuova. (scoprire) | ha scoperto | ha scoprito;\xE8 scoperto;ha scopriuto | Miescher discovered a new substance. | Scoprire \u2192 scoperto.
Quanto ___ (tu, spendere)? | hai speso | hai spenduto;sei speso;hai spendito | How much did you spend? | Spendere \u2192 speso.
Ho ___ la porta. (aprire) | aperto | aprito;apruto;aperta | I opened the door. | Aprire \u2192 aperto.
Abbiamo ___ due ore. (aspettare) | aspettato | aspetto;aspettuto;aspettati | We waited two hours. | -are \u2192 -ato.
Ho visto Marco due giorni ___. | fa | da;prima;scorso | I saw Marco two days ago. | Tempo + fa = ago.
Hai ___ mangiato? S\xEC, ho mangiato alle dodici. | gi\xE0 | ancora;mai;fa | Have you already eaten? | Gi\xE0 = already.
Non ho ___ finito. | ancora | gi\xE0;mai;fa | I haven't finished yet. | Non\u2026 ancora = not yet.
___ sera ho cucinato per gli amici. (last night) | Ieri | Domani;Stasera;Oggi | Last night I cooked for my friends. | Ieri sera = last night.
La settimana ___ ho visitato Napoli. | scorsa | scorso;passato;prossima | Last week I visited Naples. | La settimana scorsa, il mese scorso.
Quale frase \xE8 giusta? | Abbiamo letto il libro. | Siamo letto il libro.;Abbiamo leggiuto il libro.;Abbiamo letti il libro. | We read the book. | Avere + letto.
`,g12:`
Ieri Maria ___ al mare. (andare) | \xE8 andata | ha andato;\xE8 andato;ha andata | Yesterday Maria went to the seaside. | Essere + participle agreeing: andata.
Marco Polo ___ in Italia nel 1295. (tornare) | \xE8 tornato | ha tornato;\xE8 tornata;sono tornato | Marco Polo came back to Italy in 1295. | Tornare takes essere.
Noi ___ alle otto. (partire) | siamo partiti | abbiamo partito;siamo partito;sono partiti | We left at eight. | Noi (mixed or male group): partiti.
Le ragazze ___ tardi. (arrivare) | sono arrivate | hanno arrivato;sono arrivati;sono arrivata | The girls arrived late. | Feminine plural: arrivate.
Rosalind Franklin ___ a Londra. (nascere) | \xE8 nata | ha nato;\xE8 nato;\xE8 nasciuta | Rosalind Franklin was born in London. | Nascere \u2192 nato, with essere.
Lui ___ medico. (diventare) | \xE8 diventato | ha diventato;\xE8 diventata;\xE8 diventuto | He became a doctor. | Diventare takes essere.
Tu ___ a casa ieri sera? (restare, a woman) | sei restata / sei rimasta | | Did you stay at home last night? | Restare / rimanere take essere.
Che cosa ___? (succedere) | \xE8 successo | ha successo;ha succeduto;\xE8 succeduto | What happened? | Succedere \u2192 successo, with essere.
Stamattina mi ___ alle sette. (alzarsi, a man) | sono alzato | ho alzato;sono alzata;mi alzato | This morning I got up at seven. | Reflexives take essere.
Anna si ___ presto. (svegliarsi) | \xE8 svegliata | ha svegliata;\xE8 svegliato;si svegliata | Anna woke up early. | Reflexive + essere: \xE8 svegliata.
Ci ___ al bar. (incontrarsi) | siamo incontrati | abbiamo incontrati;siamo incontrato;ci incontrati | We met at the bar. | Ci siamo incontrati.
Vi ___ in vacanza? (divertirsi) | siete divertiti | avete divertiti;siete divertito;vi divertiti | Did you have fun on holiday? | Vi siete divertiti.
Quale verbo vuole \xABessere\xBB? | andare | mangiare;leggere;fare | to go | Movement and change take essere.
Quale verbo vuole \xABavere\xBB? | mangiare | partire;arrivare;nascere | to eat | Verbs with a direct object usually take avere.
Il film ___ alle nove. (cominciare) | \xE8 cominciato | ha cominciato;\xE8 cominciata;sono cominciato | The film started at nine. | Without an object, cominciare takes essere.
Quale frase \xE8 giusta? | Siamo stati a Roma. | Abbiamo stati a Roma.;Siamo stato a Roma.;Siamo essuti a Roma. | We've been to Rome. | Essere \u2192 stato, with essere.
`,g14:`
Da bambino ___ molto. (io, giocare) | giocavo | giocai;ho giocato;giocava | As a child I used to play a lot. | Habits in the past: imperfetto.
Ogni mattina il fornaio ___ il pane. (preparare) | preparava | ha preparato;preparavo;prepar\xF2 | Every morning the baker used to prepare the bread. | -are \u2192 -ava.
La citt\xE0 ___ piena di gente. (essere) | era | \xE8 stata;erava;fu | The town was full of people. | Essere: era.
Noi ___ in una casa piccola. (abitare) | abitavamo | abitavano;abbiamo abitato;abitiamo | We used to live in a small house. | -avamo.
I Romani ___ alle terme ogni giorno. (andare) | andavano | andarono;andavamo;vanno | The Romans went to the baths every day. | -avano.
Tu ___ sempre il latte. (bere) | bevevi | bevi;bevavi;hai bevuto | You always used to drink milk. | Bere: bevevo, bevevi\u2026
Che cosa ___? (voi, fare) | facevate | faciavate;fate;avete fatto | What were you doing? | Fare: facevo, facevi\u2026
Fuori ___ e faceva freddo. (piovere) | pioveva | \xE8 piovuto;piove;piovava | Outside it was raining and it was cold. | Weather in the past: imperfetto.
Lei ___ i capelli lunghi. (avere) | aveva | avava;ha avuto;avevo | She had long hair. | Descriptions: imperfetto.
Io ___ stanco. (essere) | ero | era;sono stato;er\xF2 | I was tired. | Essere: ero, eri, era\u2026
Mentre ___, il telefono ha suonato. (io, dormire) | dormivo | ho dormito;dormevo;dormito | While I was sleeping, the phone rang. | Ongoing action: imperfetto.
A Napoli ___ gli spaghetti con le mani. (loro, mangiare) | mangiavano | hanno mangiato;mangiarono;mangiavamo | In Naples they used to eat spaghetti with their hands. | -avano.
Da piccola ___ (io, dire) sempre \xABno\xBB. | dicevo | dissi;dicavo;dico | As a little girl I always said 'no'. | Dire: dicevo.
Quale frase descrive un'abitudine? | Andavo sempre al mare. | Sono andato al mare.;Andr\xF2 al mare.;Vado al mare domani. | I always used to go to the seaside. | Imperfetto + sempre.
`,g15:`
Mentre ___ (io, cucinare), \xE8 arrivato Marco. | cucinavo | ho cucinato;cucinai;cucino | While I was cooking, Marco arrived. | Background: imperfetto.
Ieri ___ (io, comprare) un libro. | ho comprato | compravo;compro;comprai | Yesterday I bought a book. | One finished action: passato prossimo.
Quando ero piccolo, ___ (io, andare) spesso dai nonni. | andavo | sono andato;andr\xF2;vado | When I was little, I often went to my grandparents'. | A habit: imperfetto.
Era una bella giornata e ___ (fare) caldo. | faceva | ha fatto;fa;far\xE0 | It was a beautiful day and it was hot. | Description: imperfetto.
All'improvviso ___ (cominciare) a piovere. | \xE8 cominciato / ha cominciato | | Suddenly it started to rain. | All'improvviso: an event, passato prossimo.
Leggevo un libro quando ___ (suonare) il telefono. | ha suonato | suonava;suona;suoner\xE0 | I was reading a book when the phone rang. | The event that interrupts: passato prossimo.
Nel 1953 Watson e Crick ___ (costruire) un modello. | hanno costruito | costruivano;costruiscono;costruirono | In 1953 Watson and Crick built a model. | A dated event: passato prossimo.
Nel Cinquecento i napoletani ___ (mangiare) soprattutto verdura. | mangiavano | hanno mangiato;mangiano;mangiarono | In the 1500s Neapolitans mainly ate vegetables. | A situation over a long time: imperfetto.
Ieri ___ (io, essere) stanco, quindi sono rimasto a casa. | ero | sono stato;sar\xF2;sono | Yesterday I was tired, so I stayed home. | A state: imperfetto.
Ho studiato per tre ore, poi ___ (io, uscire). | sono uscito | uscivo;esco;uscir\xF2 | I studied for three hours, then I went out. | A sequence of events: passato prossimo.
Quale frase \xE8 giusta? | Mentre mangiavamo, \xE8 entrato il cameriere. | Mentre abbiamo mangiato, entrava il cameriere.;Mentre mangiamo, entrava il cameriere.;Mentre mangiavamo, entrava il cameriere. | While we were eating, the waiter came in. | Scene (imperfetto) + event (passato prossimo).
Quale frase \xE8 giusta? | Ogni estate andavamo in Puglia. | Ogni estate siamo andati in Puglia una volta.;Ogni estate andiamo stati in Puglia.;Ogni estate andammo in Puglia ieri. | Every summer we used to go to Puglia. | Ogni estate = habit: imperfetto.
`,g16:`
La pasta? ___ mangio tutti i giorni. | La | Lo;Le;Gli | Pasta? I eat it every day. | La pasta \u2192 la.
Il pane? ___ compro dal fornaio. | Lo | La;Li;Gli | Bread? I buy it at the baker's. | Il pane \u2192 lo.
Gli spaghetti? ___ cucino con il pomodoro. | Li | Le;Lo;Gli | Spaghetti? I cook them with tomato. | Masculine plural \u2192 li.
Le olive? ___ metto nella pizza. | Le | Li;La;Gli | Olives? I put them on the pizza. | Feminine plural \u2192 le.
Conosci Marco? S\xEC, ___ conosco. | lo | gli;la;li | Do you know Marco? Yes, I know him. | Him (direct) \u2192 lo.
Vedi Anna stasera? S\xEC, ___ vedo. | la | le;lo;gli | Are you seeing Anna tonight? Yes, I'm seeing her. | Her (direct) \u2192 la.
Mi chiami domani? S\xEC, ___ chiamo. | ti | mi;ti ti;lo | Will you call me tomorrow? Yes, I'll call you. | You \u2192 ti.
Hai visto la foto? S\xEC, ___ vista. | l'ho | la ho;lo ho;l'hai | Did you see the photo? Yes, I saw it. | La + ho = l'ho, and the participle agrees: vista.
Hai comprato i biscotti? S\xEC, li ho ___. | comprati | comprato;comprate;comprata | Did you buy the biscuits? Yes, I bought them. | Li \u2192 comprati.
Hai mangiato le orecchiette? S\xEC, le ho ___. | mangiate | mangiato;mangiati;mangiata | Did you eat the orecchiette? Yes, I ate them. | Le \u2192 mangiate.
Dove sono le chiavi? Non ___ trovo. | le | li;la;gli | Where are the keys? I can't find them. | Non + pronoun + verb.
Quale frase \xE8 giusta? | La voglio comprare. | Voglio la comprare.;Voglio comprare la.;La voglio comprarla. | I want to buy it. | Before the modal, or attached: voglio comprarla.
Quale frase \xE8 giusta? | Voglio comprarla. | Voglio comprare la.;Voglio la comprare.;Comprarla voglio la. | I want to buy it. | With an infinitive the pronoun can attach to it.
`,g17:`
Che cosa ___ consiglia? (to me) | mi | ti;le;gli | What do you recommend (to me)? | Mi = to me.
___ consiglio le orecchiette, signora. (to you, formal) | Le | La;Gli;Ti | I recommend the orecchiette to you, madam. | Formal Le = to you.
Telefono a Marco: ___ telefono stasera. | gli | lo;le;li | I'm calling Marco: I'll call him tonight. | Telefonare a \u2192 gli (to him).
Scrivo a Giulia: ___ scrivo una lettera. | le | la;gli;lo | I'm writing to Giulia: I'm writing her a letter. | A + woman \u2192 le.
Che cosa ___ porto? (to you, tu) | ti | te;mi;le | What shall I bring you? | Ti = to you.
Il cameriere ___ porta il men\xF9. (to us) | ci | vi;ne;gli | The waiter brings us the menu. | Ci = to us.
___ do il mio numero. (to you, voi) | Vi | Ci;Li;Gli | I'll give you (all) my number. | Vi = to you (plural).
Ai bambini? ___ racconto una storia. (to them) | Gli | Li;Le;Loro | The children? I tell them a story. | In everyday Italian gli also means 'to them'.
Mi ___ il sale, per favore? (passare, tu) | passi | passa;passate;passo | Can you pass me the salt, please? | Mi passi\u2026? A very common request.
Quale frase \xE8 giusta? | Gli ho dato il libro. | Lo ho dato il libro a lui.;Le ho dato il libro a Marco.;Gli ho dato a il libro. | I gave him the book. | Gli = to him.
Lo o gli? Vedo Marco e ___ parlo. | gli | lo;la;le | I see Marco and talk to him. | Parlare a qualcuno \u2192 gli.
Lo o gli? Vedo Marco e ___ saluto. | lo | gli;le;la | I see Marco and greet him. | Salutare qualcuno (direct) \u2192 lo.
`,g19:`
Gli spaghetti sono ___ lunghi delle penne. | pi\xF9 | meno;molto;tanto | Spaghetti are longer than penne. | Pi\xF9 + adjective + di.
Roma \xE8 pi\xF9 grande ___ Napoli. | di | che;come;da | Rome is bigger than Naples. | Pi\xF9 \u2026 di + a name.
La pizza \xE8 pi\xF9 buona ___ pasta? | della | che la;di;dalla | Is pizza better than pasta? | Di + la = della.
Il treno \xE8 meno caro ___ aereo. | dell' | del;che l';dall' | The train is cheaper than the plane. | Di + l' = dell'.
Questa pasta \xE8 ___ (very good, one word)! | buonissima | buonissimo;pi\xF9 buona;molto buonissima | This pasta is delicious! | Buono \u2192 buonissimo, buonissima.
Il film \xE8 ___ (very long, one word). | lunghissimo | lunghisimo;lungissimo;pi\xF9 lungo | The film is very long. | Lungo \u2192 lunghissimo (keep the h).
\xC8 il piatto ___ famoso d'Italia. | pi\xF9 | meno di;molto;pi\xF9 di | It's the most famous dish in Italy. | Il + noun + pi\xF9 + adjective.
\xC8 la pizza pi\xF9 buona ___ Napoli. | di | in;da;che | It's the best pizza in Naples. | The most \u2026 in: di.
Questo vino \xE8 ___ di quello. (better) | migliore | pi\xF9 buono di;meglio;il migliore | This wine is better than that one. | Migliore = better (pi\xF9 buono is also used).
Mangiare \xE8 pi\xF9 bello ___ cucinare. | che | di;come;del | Eating is nicer than cooking. | Two verbs: pi\xF9 \u2026 che.
Ci sono pi\xF9 ___ 350 tipi di pasta. | di | che;da;del | There are more than 350 kinds of pasta. | Pi\xF9 di + a number.
Le penne sono ___ lunghe degli spaghetti. | meno | pi\xF9;molto;tanto | Penne are less long than spaghetti. | Meno \u2026 di.
Quale frase \xE8 giusta? | Marco \xE8 alto come Luca. | Marco \xE8 alto che Luca.;Marco \xE8 come alto Luca.;Marco \xE8 alto di come Luca. | Marco is as tall as Luca. | Come = as.
Quale frase \xE8 giusta? | Questa \xE8 la citt\xE0 pi\xF9 bella del mondo. | Questa \xE8 la pi\xF9 citt\xE0 bella del mondo.;Questa \xE8 la citt\xE0 pi\xF9 bella che il mondo.;Questa \xE8 citt\xE0 la pi\xF9 bella del mondo. | This is the most beautiful city in the world. | La citt\xE0 pi\xF9 bella del mondo.
`,g18:`
Domani ___ a Roma. (io, andare) | andr\xF2 | ander\xF2;vado;andavo | Tomorrow I'll go to Rome. | Andare \u2192 andr\xF2 (contracted).
L'anno prossimo ___ l'italiano. (noi, studiare) | studieremo | studiaremo;studiamo;studiavamo | Next year we'll study Italian. | -are \u2192 -er\xF2: studieremo.
Stasera ___ la pizza. (loro, mangiare) | mangeranno | mangiaranno;mangiano;mangierano | Tonight they'll eat pizza. | Mangiare \u2192 manger\xF2 (the i drops).
Quando ___ (tu, arrivare)? | arriverai | arrivarai;arrivi;arriveresti | When will you arrive? | Arriverai.
Domani ___ bel tempo. (fare) | far\xE0 | fara;fa;faresti | Tomorrow the weather will be nice. | Fare \u2192 far\xF2, far\xE0.
___ a casa alle otto. (io, essere) | Sar\xF2 | Er\xF2;Sono;Sarei | I'll be home at eight. | Essere \u2192 sar\xF2.
Avete fame? ___ (voi, avere) fame pi\xF9 tardi. | Avrete | Averete;Avete;Avreste | Are you hungry? You'll be hungry later. | Avere \u2192 avr\xF2, avrete.
Non so chi \xE8. ___ un turista. (essere) | Sar\xE0 | \xC8;Era;Sarebbe | I don't know who he is. He's probably a tourist. | The future can express a guess.
Ti ___ domani. (io, telefonare) | telefoner\xF2 | telefonar\xF2;telefono;telefonerei | I'll call you tomorrow. | Telefoner\xF2.
___ venire anche voi? (potere) | Potrete | Poterete;Potete;Potreste | Will you be able to come too? | Potere \u2192 potr\xF2.
Dopo la cena ___ (noi, vedere) un film. | vedremo | vederemo;vediamo;vedevamo | After dinner we'll watch a film. | Vedere \u2192 vedr\xF2.
Quando ___ (io, finire), ti chiamo. | finir\xF2 | finer\xF2;finisco;finirei | When I've finished, I'll call you. | -ire \u2192 -ir\xF2.
`,g23:`
___ un caff\xE8, per favore. (io, volere) | Vorrei | Voglio;Volerei;Vorr\xF2 | I'd like a coffee, please. | The polite form: vorrei.
___ avere il conto? (io, potere) | Potrei | Posso;Poterei;Potr\xF2 | Could I have the bill? | Potrei: even more polite than posso.
Mi ___ visitare Napoli. (piacere) | piacerebbe | piacerei;piace;piacer\xE0 | I'd love to visit Naples. | Mi piacerebbe = I'd like to.
Tu ___ studiare di pi\xF9. (dovere) | dovresti | doveresti;devi;dovrai | You should study more. | Dovresti = you should (advice).
Noi ___ un tavolo per quattro. (volere) | vorremmo | vorremo;vogliamo;volremmo | We'd like a table for four. | Vorremmo (two m!) \u2260 vorremo (future).
Lei ___ ripetere, per favore? (potere) | potrebbe | potrebbero;pu\xF2;potresti | Could you repeat, please? | Formal Lei: potrebbe.
Al posto tuo, io ___ la pasta. (prendere) | prenderei | prendrei;prendo;prender\xF2 | In your place, I'd have the pasta. | Prenderei.
Che cosa ___ (tu, fare) con un milione di euro? | faresti | farei;fai;farai | What would you do with a million euros? | Fare \u2192 farei, faresti.
Quale frase \xE8 pi\xF9 gentile? | Potrebbe portarmi un bicchiere d'acqua? | Portami un bicchiere d'acqua.;Voglio un bicchiere d'acqua.;Un bicchiere d'acqua. | Could you bring me a glass of water? | The conditional makes requests polite.
Sarebbe bello! (essere) Che cosa vuol dire? | It would be nice! | It was nice!;It will be nice!;It is nice! | It would be nice! | Sarebbe = it would be.
`,g24:`
___ la pasta! \xC8 pronta! (tu, mangiare) | Mangia | Mangi;Mangiate;Mangiare | Eat the pasta! It's ready! | Tu, -are verbs: -a.
___ qui, bambini! (voi, venire) | Venite | Vieni;Vengono;Venga | Come here, children! | Voi: same as the present.
Non ___ ! (tu, parlare) | parlare | parla;parli;parlate | Don't speak! | Negative tu: non + infinitive.
___ , dov'\xE8 la stazione? (Lei, scusare) | Scusi | Scusa;Scusate;Scusare | Excuse me, where is the station? | Formal Lei: scusi.
___ , signore! Ha dimenticato l'ombrello. (Lei, sentire) | Senta | Senti;Sente;Sentite | Excuse me, sir! You've forgotten your umbrella. | Formal: senta.
___ pure, signora! (Lei, entrare) | Entri | Entra;Entrate;Entrare | Please come in, madam! | -are verbs, formal: -i.
___ il libro e leggi! (tu, aprire) | Apri | Apre;Aprite;Apra | Open the book and read! | Tu, -ire verbs: -i.
Mi ___ il conto, per favore. (Lei, portare) | porti | porta;portate;porto | Bring me the bill, please. | Formal: (mi) porti.
___ ! (tu, dire \u2192 tell me) | Dimmi | Dimi;Di' mi;Dici mi | Tell me! | Di' + mi = dimmi (double m).
Mi ___ ! (Lei, dire \u2192 tell me, formal) | dica | dice;dici;di' | Tell me! / How can I help? | The shop assistant's 'Mi dica!'
___ attenzione! (tu, fare) | Fa' / Fai | | Be careful! | Fare: fa' or fai.
Andiamo! Che cosa vuol dire? | Let's go! | We go!;Go!;We went! | Let's go! | Noi imperative = let's.
Quale frase \xE8 giusta? | Guardalo! | Lo guarda!;Guarda lo!;Guardilo! | Look at it! | Tu imperative + pronoun attached.
Quale frase \xE8 giusta per un cliente? | Prenda pure un posto. | Prendi pure un posto.;Prendete pure un posto, signore.;Prende pure un posto. | Do take a seat. | Formal Lei: prenda.
`};
var H_={g41:`
___ olio (the) | l' | il;lo;la | the oil | Before a vowel: l'.
___ spaghetti (the) | gli | i;le;lo | the spaghetti | Before s + consonant: gli.
___ orecchiette (the) | le | gli;i;la | the orecchiette | Feminine plural: le.
___ men\xF9, per favore. (the) | Il | Lo;La;L' | The menu, please. | Il men\xF9.
Vorrei ___ bicchiere d'acqua. (a) | un | uno;una;un' | I'd like a glass of water. | Un bicchiere.
`,g42:`
Come si dice 16? | sedici | sessanta;sei;diciasei | sixteen | Undici, dodici, tredici, quattordici, quindici, sedici.
Come si dice 17? | diciassette | diciasette;settedici;diciotto | seventeen | Diciassette, diciotto, diciannove.
Come si dice 50? | cinquanta | quindici;cinquecento;cinque | fifty | Trenta, quaranta, cinquanta, sessanta\u2026
Come si dice 500? | cinquecento | cinquanta;cinquemila;cinque cento | five hundred | Cento, duecento\u2026 cinquecento.
Come si dice 33? | trentatr\xE9 | trentatre;tre e trenta;trentra | thirty-three | Numbers ending in -tre take an accent: trentatr\xE9.
Sono le due e ___ (2:45 = 3:00 \u2212 15) | Sono le tre meno un quarto | Sono le due e quarto;Sono le tre e un quarto;\xC8 l'una e mezza | It's quarter to three. | Meno un quarto = quarter to.
Il giorno prima di domenica \xE8\u2026 | sabato | luned\xEC;venerd\xEC;gioved\xEC | Saturday | Sabato, domenica: the weekend.
Il primo mese dell'anno \xE8\u2026 | gennaio | febbraio;giugno;dicembre | January | Gennaio.
`,g43:`
___ \xE8 quel signore? | Chi | Che;Cosa;Dove | Who is that man? | Chi.
___ vai in vacanza? Ad agosto. | Quando | Dove;Come;Quanto | When are you going on holiday? In August. | Quando.
Da ___ vieni? Dalla Spagna. | dove | chi;come;quando | Where do you come from? From Spain. | Da dove?
___ stai? Bene, grazie. | Come | Cosa;Chi;Quale | How are you? Fine, thanks. | Come stai?
___ fratelli hai? | Quanti | Quanto;Quante;Che | How many brothers do you have? | Quanti + masculine plural.
___ sorelle hai? | Quante | Quanti;Quanto;Quale | How many sisters do you have? | Quante + feminine plural.
Non ho ___ capito. (nothing) | niente | nessuno;mai;non | I didn't understand anything. | Non\u2026 niente.
Non vado ___ in discoteca. (never) | mai | niente;nessuno;non | I never go clubbing. | Non\u2026 mai.
Non conosco ___ qui. (nobody) | nessuno | niente;mai;nulla | I don't know anybody here. | Non\u2026 nessuno.
Quale frase \xE8 giusta? | Perch\xE9 non vieni? | Perch\xE9 non vieni no?;Perch\xE9 vieni non?;Non perch\xE9 vieni? | Why aren't you coming? | Non before the verb.
Il bagno, ___? (where is) | dov'\xE8 | dove;dov';dove sono | Where's the toilet? | Dove + \xE8 = dov'\xE8.
`,g10:`
Io ___ al mare. (andare) | vado | ando;va;vai | I'm going to the seaside. | Andare: vado.
Che cosa ___ stasera? (tu, fare) | fai | fa;faci;fate | What are you doing tonight? | Fare: fai.
Noi ___ la spesa il sabato. (fare) | facciamo | faciamo;fammo;fanno | We do the shopping on Saturdays. | Fare: facciamo.
Loro ___ dalla Sicilia. (venire) | vengono | venono;vieneno;veniamo | They come from Sicily. | Venire: vengono.
Come ___? (Lei, stare) | sta | stai;sto;stia | How are you? (formal) | Formal Lei: come sta?
Io ___ sempre la verit\xE0. (dire) | dico | dice;dici;diro | I always tell the truth. | Dire: dico.
Stasera ___ con gli amici. (io, uscire) | esco | usco;esce;uscio | Tonight I'm going out with friends. | Uscire: esco, esci, esce, usciamo, uscite, escono.
Voi ___ a cena da noi? (venire) | venite | vienete;vengete;vengono | Are you coming to dinner at our place? | Venire: venite.
`,g05:`
due pizze ___ (napoletano) | napoletane | napoletani;napoletana;napoletano | two Neapolitan pizzas | Feminine plural.
i libri ___ (interessante) | interessanti | interessante;interessanto;interessanta | the interesting books | -e adjectives: plural -i.
una ragazza ___ (inglese) | inglese | inglesa;inglesi;ingleso | an English girl | -e adjectives: one form for the singular.
Quale \xE8 giusto? | un bel ragazzo | un bello ragazzo;un ragazzo bel;un bella ragazzo | a handsome boy | Before a noun, bello changes like the article: bel, bello, bell', bei, begli.
Quale \xE8 giusto? | un buon caff\xE8 | un buono caff\xE8;un caff\xE8 buon;una buon caff\xE8 | a good coffee | Before a masculine noun, buono \u2192 buon.
Quale \xE8 giusto? | una grande citt\xE0 | una granda citt\xE0;un grande citt\xE0;una grandi citt\xE0 | a big city | Grande: one form for the singular.
`,g08:`
Scusi, ___ un bagno qui? | c'\xE8 | ci sono;\xE8;ci | Excuse me, is there a toilet here? | C'\xE8.
Nel men\xF9 ___ tre tipi di pasta. | ci sono | c'\xE8;sono;ci \xE8 | On the menu there are three kinds of pasta. | Plural.
Oggi ___ il sole. | c'\xE8 | ci sono;\xE8;ci | Today the sun is out. | C'\xE8 il sole.
Ci sono ___ problemi? | dei / problemi? | | Are there any problems? | Ci sono (dei) problemi?
Quante pizze ___ nel forno? | ci sono | c'\xE8;sono;ha | How many pizzas are there in the oven? | Ci sono.
Non ___ pi\xF9 pane. | c'\xE8 | ci sono;\xE8;ce | There's no bread left. | Non c'\xE8 pi\xF9 = there's no more.
"Ci sono le olive?" "S\xEC, ___." | ci sono | c'\xE8;sono;ci | "Are there olives?" "Yes, there are." | Answer with the same form.
In Italia ___ venti regioni. | ci sono | c'\xE8;sono;ha | In Italy there are twenty regions. | Plural.
Nel bicchiere ___ acqua. | c'\xE8 | ci sono;\xE8;ce | In the glass there's water. | Singular.
Quale frase \xE8 giusta? | Ci sono molti turisti. | C'\xE8 molti turisti.;Ci sono molto turisti.;C'\xE8 molto turisti. | There are many tourists. | Ci sono + molti + plural.
`,g06:`
Il regalo \xE8 ___ mia madre. | per | a;di;da | The present is for my mother. | Per = for.
Esco ___ i miei amici. | con | per;a;di | I'm going out with my friends. | Con = with.
Abito ___ Sicilia. | in | a;da;di | I live in Sicily. | Regions: in.
Studio ___ biblioteca. | in | a;da;di | I study in the library. | In biblioteca.
Vado ___ farmacia. | in | a;da;di | I'm going to the pharmacy. | In farmacia, in banca, in centro.
`,g09:`
\xC8 ___ (my) prima volta in Italia. | la mia | mia;il mio;le mie | It's my first time in Italy. | La mia prima volta.
___ (your, tu) amici sono simpatici. | I tuoi | Tuoi;Le tue;Il tuo | Your friends are nice. | I tuoi amici.
___ (our) citt\xE0 \xE8 bellissima. | La nostra | Nostra;Il nostro;Le nostre | Our city is beautiful. | La nostra citt\xE0.
Come si chiama ___ (your, tu) sorella? | tua | la tua;tuo;tue | What's your sister's name? | Singular family noun: tua sorella.
Questi sono ___ (my) figli. | i miei | miei;le mie;mio | These are my children. | Plural family: i miei figli.
Dove sono ___ (my) chiavi? | le mie | mie;i miei;la mia | Where are my keys? | Le mie chiavi.
Marco ama ___ (his) lavoro. | il suo | suo;la sua;i suoi | Marco loves his job. | Il suo lavoro.
Anna e ___ (her) amici. | i suoi | suoi;le sue;il suo | Anna and her friends | I suoi amici: agrees with amici.
`,g45:`
Vado ___ al mercato il sabato: quasi tutti i sabati. | spesso | mai;raramente;una volta l'anno | I often go to the market on Saturdays. | Spesso.
Non bevo ___ alcol. | mai | sempre;spesso;a volte | I never drink alcohol. | Non\u2026 mai.
Lavoro in questo ristorante ___ due anni. | da | per;fa;tra | I've worked in this restaurant for two years. | Present + da.
Conosco Anna ___ quando ero bambino. | da | per;di;fa | I've known Anna since I was a child. | Da quando = since.
___ quanto tempo abiti qui? | Da | Per;Fa;Di | How long have you lived here? | Da quanto tempo + present.
La domenica mangio ___ la pasta: \xE8 una tradizione. | sempre | mai;raramente;quasi mai | On Sundays I always eat pasta: it's a tradition. | Sempre.
Faccio sport ___: una o due volte al mese. | a volte | sempre;ogni giorno;mai | I do sport sometimes: once or twice a month. | A volte.
Quale frase \xE8 giusta? | Aspetto l'autobus da venti minuti. | Ho aspettato l'autobus da venti minuti.;Aspetto l'autobus per venti minuti fa.;Aspetto l'autobus venti minuti da. | I've been waiting for the bus for twenty minutes. | Still waiting \u2192 present + da.
Ogni ___ faccio colazione al bar. | mattina | mattine;mattino;mattinate | Every morning I have breakfast at a caf\xE9. | Ogni + singular noun.
Quale frase \xE8 giusta? | Di solito ceno alle otto. | Di solito ho cenato alle otto ieri.;Di solito cener\xF2 alle otto.;Di solito ceno ieri alle otto. | I usually have dinner at eight. | Di solito = usually + present.
Quante volte ___ settimana vai in palestra? | alla | la;a;per | How many times a week do you go to the gym? | Alla settimana, al giorno, al mese.
Mangio frutta ___ giorni. | tutti i | ogni i;tutto il;tutti | I eat fruit every day. | Tutti i giorni = ogni giorno.
Non vado ___ al cinema. (almost never) | quasi mai | quasi sempre;spesso;sempre | I almost never go to the cinema. | Quasi mai.
Sono vegetariano ___ dieci anni. | da | per;fa;tra | I've been vegetarian for ten years. | Present + da.
Da quanto tempo studi l'italiano? Quale risposta \xE8 giusta? | Da un anno. | Un anno fa.;Per un anno fa.;Tra un anno. | Since a year ago / for a year. | Answer with da.
Bevo il caff\xE8 ___ senza zucchero. | sempre | mai;niente;nessuno | I always drink coffee without sugar. | Sempre.
Ci vediamo ___! (often) | spesso | mai;raramente;niente | We see each other often! | Spesso.
Non mangio ___ la carne a cena. | quasi mai | quasi sempre;spesso;ogni giorno | I almost never eat meat at dinner. | Non\u2026 quasi mai.
`,g46:`
Che cosa stai ___? (fare) | facendo | fando;faccendo;fatto | What are you doing? | Fare \u2192 facendo (irregular).
Cosa stai ___? (dire) | dicendo | dirando;diciendo;detto | What are you saying? | Dire \u2192 dicendo.
Non posso parlare, sto ___. (guidare) | guidando | guidendo;guidato;guido | I can't talk, I'm driving. | -are \u2192 -ando.
Sta ___ (piovere). | piovendo | piovando;pioggia;piovuto | It's raining. | -ere \u2192 -endo.
Il bambino sta ___ (dormire). | dormendo | dormando;dormito;dorme | The child is sleeping. | -ire \u2192 -endo.
Stiamo ___ (bere) un caff\xE8. | bevendo | berendo;bevando;bendo | We're having a coffee. | Bere \u2192 bevendo.
Quale frase dice \xABadesso\xBB? | Sto mangiando. | Mangio sempre.;Ho mangiato.;Manger\xF2. | I'm eating (right now). | Stare + gerund = right now.
Che cosa ___ facendo i ragazzi? | stanno | stano;sta;stiamo | What are the boys doing? | Stare: stanno.
Voi ___ studiando? | state | stati;stanno;stiamo | Are you studying? | Stare: state.
Io ___ arrivando! | sto | sta;stai;sono | I'm coming! / I'm on my way! | Sto arrivando: a very useful phrase.
`,g47:`
\xAB\xC8 nato a Napoli.\xBB = | He was born in Naples. | He is born in Naples.;He will be born in Naples.;He lives in Naples. | He was born in Naples. | \xC8 nato.
\xABHo fatto colazione.\xBB = | I had breakfast. | I'm having breakfast.;I'll have breakfast.;I make breakfast. | I had breakfast. | Ho fatto = I did/made/had.
\xABC'era molta gente.\xBB = | There were a lot of people. | There are a lot of people.;There will be a lot of people.;There's a man. | There were a lot of people. | C'era + molta gente (singular).
\xABEra molto bello.\xBB = | It was very beautiful. | It is very beautiful.;It will be very beautiful.;It has been born. | It was very beautiful. | Era = was.
\xABHo visto il Colosseo.\xBB = | I saw the Colosseum. | I see the Colosseum.;I'll see the Colosseum.;I'm seeing the Colosseum. | I saw the Colosseum. | Ho visto = I saw.
\xABSono andato a Roma.\xBB = | I went to Rome. | I go to Rome.;I'll go to Rome.;I'm in Rome. | I went to Rome. | Sono andato = I went.
\xABAbbiamo mangiato bene.\xBB = | We ate well. | We eat well.;We'll eat well.;We are eating well. | We ate well. | Abbiamo mangiato = we ate.
\xABChe cosa \xE8 successo?\xBB = | What happened? | What is happening?;What will happen?;Who succeeded? | What happened? | \xC8 successo = happened.
\xABLa nonna era una brava cuoca.\xBB = | Grandma was a good cook. | Grandma is a good cook.;Grandma will be a good cook.;Grandma cooked well yesterday. | Grandma was a good cook. | Era = was (a description).
\xABHo studiato l'italiano.\xBB = | I studied Italian. | I study Italian.;I'll study Italian.;I'm studying Italian. | I studied Italian. | Ho studiato = I studied.
Quale forma parla del passato? | abbiamo visto | vediamo;vedremo;vedere | we saw | Avere + participle.
Quale forma parla del passato? | era | \xE8;sar\xE0;essere | was | Era.
\xABSono nato nel 1990.\xBB = | I was born in 1990. | I'm born in 1990.;I'll be born in 1990.;I live since 1990. | I was born in 1990. | Sono nato = I was born.
\xABHanno scoperto il DNA.\xBB = | They discovered DNA. | They discover DNA.;They'll discover DNA.;They covered DNA. | They discovered DNA. | Hanno scoperto.
\xABAvevo fame.\xBB = | I was hungry. | I'm hungry.;I'll be hungry.;I've eaten. | I was hungry. | Avevo = I had (imperfetto of avere).
\xABDove sei stato?\xBB = | Where have you been? | Where are you?;Where will you be?;Where do you stay? | Where have you been? | Sei stato = you have been.
\xABIeri ha piovuto.\xBB = | It rained yesterday. | It rains yesterday.;It'll rain tomorrow.;It's raining. | It rained yesterday. | Ha piovuto.
\xABHo capito!\xBB = | I've got it! / I understood! | I understand later!;I'll understand!;I don't understand! | I've got it! | Ho capito: a very useful phrase.
\xABMi \xE8 piaciuto molto.\xBB = | I liked it a lot. | I like it a lot.;I'll like it a lot.;I don't like it. | I liked it a lot. | \xC8 piaciuto = liked (past of piacere).
`,g48:`
Vorrei ___ acqua frizzante. (some) | dell' | della;del;dello | I'd like some sparkling water. | Di + l' = dell'.
Mi dai ___ di formaggio? (a little) | un po' | un poco di;poco;pochi | Can you give me a bit of cheese? | Un po' di.
Abbiamo comprato ___ biscotti. (some) | dei | degli;delle;del | We bought some biscuits. | Di + i = dei.
Vuoi ___ latte nel caff\xE8? (some) | del / un po' di | | Do you want some milk in your coffee? | Del latte.
C'\xE8 ___ gente al bar. (some) | della | del;delle;dei | There are some people at the bar. | Gente is feminine singular: della gente.
Prendo ___ insalata. (some) | dell' | della;del;degli | I'll have some salad. | Di + l' = dell'.
Ci sono ___ zucchine nel frigo. (some) | delle | degli;dei;della | There are some courgettes in the fridge. | Le zucchine \u2192 delle.
Posso avere ___ ghiaccio? (some) | del | dello;della;un | Can I have some ice? | Il ghiaccio \u2192 del ghiaccio.
Per la pasta ci vuole ___ sale. (a little) | un po' di | un po';poco di;del po' | Pasta needs a little salt. | Un po' di sale.
Ho incontrato ___ amici. (some) | degli | dei;delle;del | I met some friends. | Gli amici \u2192 degli amici.
Vorrei ___ spaghetti e ___ vino. | degli \u2026 del | dei \u2026 dello;delle \u2026 del;degli \u2026 dello | I'd like some spaghetti and some wine. | Degli spaghetti, del vino.
Compro ___ uova al mercato. | delle | degli;dei;delle uova degli | I buy some eggs at the market. | Le uova \u2192 delle uova.
Hai ___ pane? (any) | del | dello;della;dei | Do you have any bread? | Del pane (or simply: hai pane?).
Mangio ___ frutta e ___ verdura. | della \u2026 della | del \u2026 del;delle \u2026 delle;dei \u2026 dei | I eat some fruit and some vegetables. | Feminine singular: della.
Quale frase \xE8 giusta? | Vorrei un po' di formaggio. | Vorrei un po' del formaggio.;Vorrei un poco formaggio.;Vorrei di formaggio. | I'd like some cheese. | Un po' di.
Vuole ___ pepe? (some, waiter to a client) | del | dello;della;dei | Would you like some pepper? | Il pepe \u2192 del pepe.
`,g49:`
___ ristorante \xE8 caro. (this) | Questo | Questa;Questi;Quel | This restaurant is expensive. | Questo + masculine singular.
Prendo ___ pizza. (this) | questa | questo;queste;quella | I'll take this pizza. | Questa.
___ olive sono buonissime. (these) | Queste | Questi;Questa;Quelle | These olives are delicious. | Queste + feminine plural.
Ti piace ___ vestito? (that) | quel | quello;quella;quei | Do you like that dress? | Quel + consonant.
Vedi ___ uomo? (that) | quell' | quel;quello;quella | Do you see that man? | Quell' + vowel.
Ricordi ___ estate? (that) | quell' | quella;quel;quello | Do you remember that summer? | Quell' + vowel (feminine too).
Chi sono ___ signori? (those) | quei | quegli;quelli;quelle | Who are those gentlemen? | Quei + consonant.
___ gnocchi sembrano buoni. (those) | Quegli | Quei;Quelli;Quelle | Those gnocchi look good. | Quegli + gn.
Quali scarpe preferisci? ___ rosse. (those) | Quelle | Quei;Quegli;Quella | Which shoes do you prefer? The red ones. | Standing alone: quelle.
Questi spaghetti sono miei, ___ sono tuoi. (those) | quelli | quei;quegli;quelle | These spaghetti are mine, those are yours. | Standing alone: quelli.
___ sera andiamo al cinema. (this) | Questa / Stasera | | This evening we're going to the cinema. | Questa sera = stasera.
Quale \xE8 giusto? | quello studente | quel studente;quell studente;quello studenti | that student | Before s + consonant: quello.
Quale \xE8 giusto? | quei bambini | quegli bambini;quelli bambini;quel bambini | those children | Before a consonant: quei.
Quale \xE8 giusto? | quegli spaghetti | quei spaghetti;quelli spaghetti;quelle spaghetti | that spaghetti | Before s + consonant: quegli.
Che cos'\xE8 ___? (this, pointing) | questo | questa;questi;quel | What's this? | Che cos'\xE8 questo?
Quanto costa ___ borsa? (that) | quella | quel;quello;quell' | How much is that bag? | Quella.
`,g50:`
Mi ___ molto Napoli. (piacere) | piace | piacciono;piaci;piaccio | I really like Naples. | One city: piace.
Ti ___ le orecchiette? (piacere) | piacciono | piace;piaci;piacciano | Do you like orecchiette? | Plural: piacciono.
A mio padre non ___ il pesce. (piacere) | piace | piacciono;piaccio;piacere | My father doesn't like fish. | Il pesce: piace.
Vi ___ ballare? (piacere) | piace | piacciono;piacete;piaci | Do you (all) like dancing? | With an infinitive: piace.
___ piacciono i fumetti. (to them) | Gli | Le;Li;Loro | They like comics. | Gli = to them, in everyday Italian.
Mi ___ due euro. (mancare) | mancano | manca;manco;manchi | I'm two euros short. | Mi mancano due euro.
Ci ___ un tavolo per sei. (servire) | serve | servono;serviamo;servi | We need a table for six. | Ci serve.
Mi ___ le lingue. (interessare) | interessano | interessa;interessi;interessiamo | I'm interested in languages. | Plural: interessano.
A Giulia ___ i film italiani. (piacere) | piacciono | piace;piaciono;piacere | Giulia likes Italian films. | Plural: piacciono.
Ti ___ la casa? (mancare) | manca | mancano;manchi;manco | Do you miss home? | One thing: manca.
Quale frase \xE8 giusta? | Mi piace molto il gelato. | Io piaccio molto il gelato.;Mi piaccio molto il gelato.;Mi piacciono molto il gelato. | I like ice cream a lot. | Mi piace + singular.
Quale frase \xE8 giusta? | Le piacciono i fiori. | La piacciono i fiori.;Le piace i fiori.;Lei piacciono i fiori. | She likes flowers. | Le = to her.
Non mi ___ per niente! (piacere) | piace | piacciono;piaccio;piacere | I don't like it at all! | Non mi piace per niente.
Ai miei genitori ___ viaggiare. (piacere) | piace | piacciono;piaciono;piacere | My parents like travelling. | Infinitive \u2192 piace.
Quale vuol dire \xABI need a fork\xBB? | Mi serve una forchetta. | Io servo una forchetta.;Mi servono una forchetta.;Ho servito una forchetta. | I need a fork. | Mi serve.
`,g15:`
Quando ___ (io, essere) bambino, abitavo a Bari. | ero | sono stato;sar\xF2;sono | When I was a child, I lived in Bari. | Description: imperfetto.
Ieri sera ___ (noi, mangiare) in un ristorante nuovo. | abbiamo mangiato | mangiavamo;mangiamo;mangeremo | Last night we ate in a new restaurant. | One event: passato prossimo.
Il ristorante ___ (essere) pieno e c'era molto rumore. | era | \xE8 stato;\xE8;sar\xE0 | The restaurant was full and it was very noisy. | Scene: imperfetto.
Mentre aspettavamo, ___ (noi, ordinare) il vino. | abbiamo ordinato | ordinavamo;ordiniamo;ordineremo | While we were waiting, we ordered the wine. | Event: passato prossimo.
Da giovane mia nonna ___ (fare) la pasta ogni giorno. | faceva | ha fatto;fa;far\xE0 | When she was young, my grandmother made pasta every day. | Habit: imperfetto.
Una volta ___ (io, provare) la pizza con l'ananas. | ho provato | provavo;provo;prover\xF2 | Once I tried pizza with pineapple. | Una volta = one time: passato prossimo.
Quando sono arrivato, Marco ___ (dormire). | dormiva | ha dormito;dorme;dormir\xE0 | When I arrived, Marco was sleeping. | Ongoing: imperfetto.
Fuori ___ (piovere), cos\xEC siamo rimasti a casa. | pioveva | \xE8 piovuto;piove;piover\xE0 | It was raining outside, so we stayed home. | Background: imperfetto.
Ho chiamato Anna, ma non ___ (rispondere). | ha risposto | rispondeva;risponde;risponder\xE0 | I called Anna, but she didn't answer. | Event: passato prossimo.
Ieri ___ (io, vedere) un film bellissimo. | ho visto | vedevo;vedo;vedr\xF2 | Yesterday I watched a beautiful film. | Event: passato prossimo.
Il film ___ (durare) tre ore. | \xE8 durato | durava;dura;durer\xE0 | The film lasted three hours. | A closed period: passato prossimo.
Tutti i giorni ___ (noi, andare) a scuola a piedi. | andavamo | siamo andati;andiamo;andremo | Every day we used to walk to school. | Habit: imperfetto.
Quale frase \xE8 giusta? | Avevo fame, cos\xEC ho mangiato un panino. | Ho avuto fame, cos\xEC mangiavo un panino.;Avevo fame, cos\xEC mangiavo un panino ieri alle due.;Ho fame, cos\xEC ho mangiato un panino ieri. | I was hungry, so I ate a sandwich. | State (imperfetto) + event (passato prossimo).
Quale frase \xE8 giusta? | Era tardi e i negozi erano chiusi. | \xC8 stato tardi e i negozi sono stati chiusi.;Era tardi e i negozi sono stati chiusi.;\xC8 tardi e i negozi erano chiusi. | It was late and the shops were closed. | Description: imperfetto.
`,g16:`
Il caff\xE8? ___ prendo senza zucchero. | Lo | La;Li;Gli | Coffee? I take it without sugar. | Il caff\xE8 \u2192 lo.
La pizza? ___ ordiniamo adesso. | La | Lo;Le;Gli | The pizza? We'll order it now. | La pizza \u2192 la.
I biglietti? ___ ho gi\xE0 comprati. | Li | Le;Lo;Gli | The tickets? I've already bought them. | Masculine plural \u2192 li.
Le chiavi? Non ___ trovo! | le | li;la;gli | The keys? I can't find them! | Feminine plural \u2192 le.
Il conto? ___ porto subito. | Glielo / Lo | | The bill? I'll bring it right away. | Lo = it (the waiter may also say glielo).
Hai visto Marco? S\xEC, l'ho ___ ieri. | visto | vista;visti;viste | Have you seen Marco? Yes, I saw him yesterday. | L'ho visto: masculine.
Hai chiamato le tue amiche? S\xEC, le ho ___. | chiamate | chiamato;chiamati;chiamata | Did you call your friends? Yes, I called them. | Le \u2192 chiamate.
Mi aiuti? S\xEC, ___ aiuto volentieri. | ti | mi;lo;ti ti | Will you help me? Yes, I'll gladly help you. | Ti = you.
Ci accompagni? S\xEC, ___ accompagno. | vi | ci;li;le | Will you come with us? Yes, I'll go with you. | Vi = you (all).
Signora, ___ ringrazio! (you, formal) | La | Le;Lo;Ti | Madam, thank you! | Formal direct: La.
Il vino? Non ___ bevo. | lo | la;li;gli | Wine? I don't drink it. | Non + lo + verb.
Le farfalle? ___ cucino con il pesto. | Le | Li;La;Gli | Farfalle? I cook them with pesto. | Feminine plural.
Quale frase \xE8 giusta? | L'ho comprata ieri. (la borsa) | L'ho comprato ieri.;La ho comprato ieri.;Lo ho comprata ieri. | I bought it yesterday. (the bag) | La + ho = l'ho, participle agrees: comprata.
Quale frase \xE8 giusta? | Li ho mangiati tutti. (gli spaghetti) | Le ho mangiati tutti.;Li ho mangiato tutti.;Gli ho mangiati tutti. | I ate them all. | Li + mangiati.
Mangi la pasta? S\xEC, ___ mangio. | la | lo;le;li | Do you eat pasta? Yes, I eat it. | La pasta \u2192 la.
Compri i pomodori? S\xEC, ___ compro. | li | le;lo;gli | Are you buying the tomatoes? Yes, I'm buying them. | I pomodori \u2192 li.
Inviti Maria? S\xEC, ___ invito. | la | le;lo;gli | Are you inviting Maria? Yes, I'm inviting her. | Maria (direct) \u2192 la.
`,g17:`
___ telefoni stasera? (to me) | Mi | Ti;Gli;Le | Will you call me tonight? | Mi = to me.
Che cosa ___ regali per il compleanno? (to him) | gli | lo;le;li | What are you giving him for his birthday? | Regalare a lui \u2192 gli.
Che cosa ___ regali? (to her) | le | la;gli;li | What are you giving her? | Regalare a lei \u2192 le.
Scusi, ___ posso fare una domanda? (to you, formal) | Le | La;Ti;Gli | Excuse me, may I ask you a question? | Formal: Le.
Il professore ___ spiega la grammatica. (to us) | ci | vi;ne;gli | The teacher explains the grammar to us. | Ci = to us.
___ scrivo domani! (to you, tu) | Ti | Te;Mi;Le | I'll write to you tomorrow! | Ti = to you.
Marco ___ ha dato un consiglio. (to me) | mi | me;ti;gli | Marco gave me some advice. | Mi.
Ho visto Anna e ___ ho detto ciao. | le | la;gli;lo | I saw Anna and said hi to her. | Dire a lei \u2192 le.
Quale frase \xE8 giusta? | Le consiglio questo vino. | La consiglio questo vino.;Gli consiglio questo vino a lei.;Lei consiglio questo vino. | I recommend this wine to you (formal). | Formal Le.
Quale frase \xE8 giusta? | Mi pu\xF2 portare il men\xF9? | Me pu\xF2 portare il men\xF9?;Pu\xF2 portare mi il men\xF9?;Mi puoi portare il men\xF9, signore? | Can you bring me the menu? | Mi + pu\xF2 (formal).
Gli o le? Telefono a mia nonna: ___ telefono ogni domenica. | le | gli;la;lo | I call my grandmother every Sunday. | A + woman \u2192 le.
Gli o le? Rispondo a Luca: ___ rispondo subito. | gli | le;lo;la | I'll answer Luca right away. | A + man \u2192 gli.
Ci porta ___ acqua, per favore? (pick the word) | dell' | della;del;un' | Could you bring us some water, please? | Ci porta = bring (to) us.
`,g19:`
Il caff\xE8 italiano \xE8 ___ forte del caff\xE8 americano. | pi\xF9 | meno di;molto;tanto | Italian coffee is stronger than American coffee. | Pi\xF9 \u2026 di.
L'acqua \xE8 pi\xF9 sana ___ vino. | del | che il;di;dal | Water is healthier than wine. | Di + il = del.
\xC8 la citt\xE0 ___ bella d'Italia! | pi\xF9 | pi\xF9 di;la pi\xF9;molto | It's the most beautiful city in Italy! | La citt\xE0 pi\xF9 bella.
Questa torta \xE8 ___ (very sweet). | dolcissima | dolcissimo;pi\xF9 dolce;molto dolcissima | This cake is very sweet. | Dolce \u2192 dolcissimo/a.
Il ristorante \xE8 ___ (very expensive). | carissimo | carisimo;pi\xF9 caro;molto carissimo | The restaurant is very expensive. | Caro \u2192 carissimo.
Oggi fa ___ caldo di ieri. | pi\xF9 | meno di;molto;tanto | Today it's hotter than yesterday. | Pi\xF9 caldo di ieri.
La pizza margherita \xE8 ___ semplice della pizza capricciosa. | pi\xF9 | molto;pi\xF9 di;tanto | Margherita pizza is simpler than capricciosa pizza. | Pi\xF9 semplice.
Il mio piatto preferito \xE8 ___ di tutti! (the best) | il migliore | il pi\xF9 migliore;migliore;il meglio | My favourite dish is the best of all! | Il migliore = the best.
Questo gelato \xE8 ___ (better) di quello. | migliore / pi\xF9 buono | | This ice cream is better than that one. | Migliore, or pi\xF9 buono.
Le orecchiette sono ___ piccole dei paccheri. | pi\xF9 | meno;molto;tanto | Orecchiette are smaller than paccheri. | Pi\xF9 piccole dei paccheri.
Quale frase \xE8 giusta? | \xC8 il pi\xF9 bel giorno della mia vita. | \xC8 il giorno pi\xF9 bello che mia vita.;\xC8 pi\xF9 bel giorno della mia vita.;\xC8 il giorno bellissimo della mia vita pi\xF9. | It's the best day of my life. | Il pi\xF9 bel giorno = il giorno pi\xF9 bello.
Quale frase \xE8 giusta? | Sono stanchissimo. | Sono molto stanchissimo.;Sono pi\xF9 stanchissimo.;Sono stanchisimo. | I'm exhausted. | -issimo already means very: no molto.
`,g24:`
___ ! (tu, ascoltare) | Ascolta | Ascolti;Ascoltate;Ascoltare | Listen! | Tu, -are verbs: -a.
___ ! (voi, ascoltare) | Ascoltate | Ascolta;Ascoltano;Ascoltiate | Listen! (all) | Voi: -ate.
___ qui, per favore. (Lei, firmare) | Firmi | Firma;Firmate;Firme | Sign here, please. | Formal -are: -i.
Non ___ ! (tu, preoccuparsi) | preoccuparti / ti preoccupare | | Don't worry! | Negative tu: non + infinitive (with the pronoun).
___ a destra! (Lei, girare) | Giri | Gira;Girate;Gire | Turn right! | Formal: giri.
___ la seconda strada a sinistra. (Lei, prendere) | Prenda | Prendi;Prende;Prendete | Take the second street on the left. | Formal -ere: -a.
`,g03:`
Quale forma \xE8 giusta? (tu, cercare) | cerchi | cerci;cercchi;cerca | you look for | Add h to keep the hard sound: cerchi.
Quale forma \xE8 giusta? (noi, mangiare) | mangiamo | mangiiamo;mangamo;mangiano | we eat | Mangiare: one i only.
Quale forma \xE8 giusta? (tu, pagare) | paghi | pagi;paga;paghe | you pay | Add h: paghi.
Quale forma \xE8 giusta? (voi, cominciare) | cominciate | comincate;cominciiate;cominciano | you start | Cominciate.
`,g04:`
Quale forma \xE8 giusta? (loro, capire) | capiscono | capono;capiscano;capisciono | they understand | -isc- in loro: capiscono.
Quale forma \xE8 giusta? (noi, capire) | capiamo | capisciamo;capiscamo;capiano | we understand | No -isc- in noi and voi.
Quale forma \xE8 giusta? (io, leggere) | leggo | leggio;lego;legge | I read | Leggo (hard g).
Quale forma \xE8 giusta? (lui, finire) | finisce | fine;finise;finisca | he finishes | -isc-: finisce.
`,g07:`
Vado ___ dentista. (da + il) | dal | al;del;dallo | I'm going to the dentist's. | Da + il = dal.
Ci vediamo ___ otto. (a + le) | alle | ai;agli;alla | See you at eight. | A + le = alle.
Le foto ___ vacanze. (di + le) | delle | dei;della;degli | the holiday photos | Di + le = delle.
La chiesa \xE8 ___ centro. (in + il) | nel | in;al;del | The church is in the centre. | In + il = nel.
`},V_={g24:`
(tu) ___ la porta, per favore! (chiudere) | chiudi | chiude;chiudete;chiudo | Close the door, please! | Tu, -ere verb: chiudi.
(voi) ___ qui! (aspettare) | aspettate | aspetta;aspettano;aspetti | Wait here! | Voi: same as the present, aspettate.
(tu) ___ piano, per favore! (parlare) | parla | parli;parlate;parlo | Speak slowly, please! | Tu, -are verb: parla (not parli).
(Lei) ___ pure! (entrare) | entri | entra;entrate;entro | Do come in! | Lei, -are verb: entri.
(tu) Non ___ ! (preoccuparsi) | preoccuparti / ti preoccupare | preoccupati;ti preoccupi;preoccupa | Don't worry! | Negative tu: non + infinitive.
(tu) ___ qui! (venire) | vieni | viene;venite;venga | Come here! | Venire, tu: vieni.
(tu) ___ attenzione! (fare) | fai / fa' | fa;fate;faccia | Pay attention! | Fare, tu: fai or fa'.
(voi) ___ zitti! (stare) | state | stai;stanno;sta | Be quiet! | Stare, voi: state.
(tu) ___ la verit\xE0! (dire) | di' / dici | dica;dite;dice | Tell the truth! | Dire, tu: di'.
(tu) ___ il secondo a destra. (prendere) | prendi | prende;prenda;prendete | Take the second on the right. | Tu, -ere: prendi.
(Lei) ___ sempre dritto. (andare) | vada | va;vai;andate | Go straight on. | Andare, Lei: vada.
(voi) ___ i compiti! (finire) | finite | finisci;finiscono;finisca | Finish your homework! | Voi: finite.
`,g09:`
___ (our) casa \xE8 piccola. | la nostra | nostra;il nostro;le nostre | Our house is small. | La nostra casa.
___ (my) fratello si chiama Luca. | mio | il mio;mia;miei | My brother is called Luca. | Singular family member: no article.
___ (your, tu) amici sono simpatici. | i tuoi | tuoi;le tue;il tuo | Your friends are nice. | Plural: i tuoi amici.
Questa \xE8 ___ (his) macchina. | la sua | sua;il suo;la tua | This is his car. | Suo/sua agrees with the thing, not the owner.
___ (their) figli studiano a Roma. | i loro | loro;le loro;i suoi | Their children study in Rome. | Loro never changes, but keeps the article.
Come sta ___ (your, Lei) madre? | Sua | la Sua;Suo;tua | How is your mother? | Polite form, family member: Sua madre.
___ (my) sorelle abitano a Milano. | le mie | mie;i miei;mia | My sisters live in Milan. | Plural family members keep the article.
`,g07:`
Il gatto \xE8 ___ tavolo. (sotto + il) | sotto il | sotto al;sul;nel | The cat is under the table. | Sotto does not join the article.
Metto il latte ___ frigo. (in + il) | nel | in;al;del | I put the milk in the fridge. | In + il = nel.
Il libro \xE8 ___ sedia. (su + la) | sulla | sul;su;nella | The book is on the chair. | Su + la = sulla.
Torno ___ ufficio alle sei. (da + l') | dall' | dal;dallo;all' | I come back from the office at six. | Da + l' = dall'.
Il treno ___ undici. (di + le) | delle | dei;della;alle | the eleven o'clock train | Di + le = delle.
Parlo ___ ragazzi. (a + i) | ai | agli;alle;al | I'm talking to the boys. | A + i = ai.
`,g08:`
___ un bancomat qui vicino? | C'\xE8 | Ci sono;\xC8;Ci | Is there a cash machine near here? | Singular: c'\xE8.
Non ___ posti liberi. | ci sono | c'\xE8;sono;\xE8 | There are no free seats. | Plural: ci sono.
In frigo ___ due uova. | ci sono | c'\xE8;sono;ce | There are two eggs in the fridge. | Plural: ci sono.
Scusi, ___ il bagno? | dov'\xE8 | c'\xE8;ci sono;dove sono | Excuse me, where's the toilet? | Dov'\xE8 for a specific thing.
Oggi non ___ nessuno in ufficio. | c'\xE8 | ci sono;\xE8;sono | There's nobody in the office today. | Nessuno is singular: c'\xE8.
`,g06:`
Parto ___ Roma alle otto. | da | di;a;in | I'm leaving from Rome at eight. | Da = from.
Il treno arriva ___ Firenze. | a | in;da;di | The train arrives in Florence. | Cities: a.
Torno ___ due settimane. | tra | da;per;a | I'll be back in two weeks. | Tra (or fra) = in, for future time.
Un caff\xE8 ___ latte, per favore. | con | di;a;per | A coffee with milk, please. | Con = with.
Il libro \xE8 ___ Marco. | di | da;a;per | The book is Marco's. | Di = of, belonging to.
`,g05:`
una camera ___ (grande) | grande | grando;granda;grandi | a big room | -e adjectives: grande for both genders.
due bambini ___ (stanco) | stanchi | stanci;stanche;stanco | two tired children | Stanco \u2192 stanchi.
una ___ idea (buono) | buona | buon;buono;bella | a good idea | Buona before a feminine noun.
le strade ___ (lungo) | lunghe | lunge;lunghi;lunga | the long streets | Lunga \u2192 lunghe.
un ___ amico (vecchio) | vecchio | vecchia;vecchi;vecchie | an old friend | Masculine singular.
`,g17:`
___ telefono stasera. (to her) | Le | La;Gli;Lo | I'll phone her tonight. | Telefonare a: indirect, le.
Cosa ___ regalo? (to you, tu) | ti | te;tu;vi | What shall I give you? | A te = ti.
___ piace il mare? (to them) | Gli | Le;Loro;Li | Do they like the sea? | A loro = gli in speech.
Mi ___ il sale, per favore? (passare, tu) | passi | passa;passate;passo | Can you pass me the salt? | Mi passi\u2026?
Scrivo ___ una cartolina. (to you, voi) | vi | ci;li;gli | I'm writing you a postcard. | A voi = vi.
`,g15:`
Mentre ___ , \xE8 suonato il telefono. (cucinare, io) | cucinavo | ho cucinato;cucino;cucinai | While I was cooking, the phone rang. | Background action: imperfetto.
Da bambino ___ sempre al parco. (giocare, io) | giocavo | ho giocato;gioco;giocato | As a child I always played in the park. | Habit: imperfetto.
Ieri ___ due ore. (camminare, noi) | abbiamo camminato | camminavamo;camminiamo;camminavano | Yesterday we walked for two hours. | Closed time span: passato prossimo.
___ bel tempo, cos\xEC siamo usciti. (fare) | Faceva | Ha fatto;Fa;Facevo | The weather was nice, so we went out. | Description: imperfetto.
`,g19:`
Il treno \xE8 ___ veloce dell'autobus. | pi\xF9 | meno di;tanto;molto di | The train is faster than the bus. | Pi\xF9 \u2026 di.
Roma \xE8 ___ grande citt\xE0 d'Italia. | la pi\xF9 | pi\xF9;la meno;il pi\xF9 | Rome is the biggest city in Italy. | La pi\xF9 + adjective.
Questa pizza \xE8 ___ ! (buona, very) | buonissima | molto buonissima;pi\xF9 buona;buonissimo | This pizza is very good! | -issimo agrees: buonissima.
Il caff\xE8 \xE8 ___ caro del vino. | meno | meno di;pi\xF9 di;tanto | Coffee is cheaper than wine. | Meno \u2026 di.
`,g01:`
una mela, due ___ | mele | meli;mela;melle | one apple, two apples | -a \u2192 -e.
un amico, due ___ | amici | amichi;amice;amiche | one friend, two friends | Amico \u2192 amici.
un caff\xE8, due ___ | caff\xE8 | caff\xE8i;caffe;caffi | one coffee, two coffees | Words ending in an accent don't change.
`,g18:`
L'anno prossimo ___ in Spagna. (andare, noi) | andremo | andiamo;anderemo;andavamo | Next year we'll go to Spain. | Andare: andr-.
Domani ___ bel tempo. (fare) | far\xE0 | fa;fara;faceva | Tomorrow the weather will be nice. | Fare: far-.
`};
LLAPP.grammar={$n,B_,Di,G_,H_,Ix,Ks,Ku,Ni,RX_PC,V_,Ys,fo,yv};
})(window.LLAPP=window.LLAPP||{});
