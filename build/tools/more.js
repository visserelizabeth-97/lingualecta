
/* ---------- "More about this rule": in-depth English explanation + extra examples for each step (24 Dec 2026).
   Shown in the pop-up behind the "More about this rule" button on every Grammar Spotlight.
   In the text, *word* marks an Italian word (shown highlighted). ---------- */
var MORE = {
 "g01.1": {
  lead:"English usually adds -s for more than one. Italian changes the last letter of the word instead.",
  points:[
   "Words ending in *-o* are usually masculine. For many, the *-o* becomes *-i*: *libro → libri*.",
   "Words ending in *-a* are usually feminine. For many, the *-a* becomes *-e*: *pizza → pizze*.",
   "Words ending in *-e* can be either. For many, the *-e* always becomes *-i*: *dente → denti*, *notte → notti*.",
   "Describing words follow the noun: *un gatto nero → due gatti neri*.",
   "Some words never change: words with an accent on the last letter (*la città → le città*) and short words from other languages (*il bar → i bar*, *il mammut → i mammut*)."
  ],
  table:{ head:["one","many"], rows:[["-o  libro","-i  libri"],["-a  casa","-e  case"],["-e  cane","-i  cani"]] },
  examples:[
   { it:"un libro, tre libri", en:"one book, three books", hl:["libri"] },
   { it:"una pizza, due pizze", en:"one pizza, two pizzas", hl:["pizze"] },
   { it:"un cane, due cani", en:"one dog, two dogs", hl:["cani"] },
   { it:"una notte, tante notti", en:"one night, many nights", hl:["notti"] },
   { it:"un caffè, due caffè", en:"one coffee, two coffees", hl:["caffè"] },
   { it:"due gatti neri", en:"two black cats", hl:["gatti","neri"] }
  ],
  tip:"A few common words are irregular: *l'uomo → gli uomini* (man → men), *l'uovo → le uova* (egg → eggs)."
 },
 "g41.1": {
  lead:"Every Italian noun is masculine or feminine, even things like bread or snow. The word for “the” changes to match.",
  points:[
   "*il* goes before most masculine words: *il pane*, *il mare*.",
   "*la* goes before feminine words: *la pasta*, *la casa*.",
   "Before a vowel, both become *l'*: *l'acqua* (the water), *l'amico* (the friend).",
   "Masculine words that start with *s* + consonant or with *z* take *lo*: *lo zaino*, *lo spuntino*.",
   "The ending is a good clue: *-o* is usually masculine, *-a* usually feminine. Words in *-e* can be either: *il sale*, *la neve*."
  ],
  table:{ head:["masculine","feminine"], rows:[["il pane","la pasta"],["lo zaino","la casa"],["l'amico","l'acqua"]] },
  examples:[
   { it:"il pomodoro", en:"the tomato", hl:["il"] },
   { it:"la mozzarella", en:"the mozzarella", hl:["la"] },
   { it:"l'olio", en:"the oil", hl:["l'"] },
   { it:"lo zucchero", en:"the sugar", hl:["lo"] },
   { it:"il sale", en:"the salt", hl:["il"] },
   { it:"la notte", en:"the night", hl:["la"] }
  ],
  tip:"Learn every new noun together with its “the”: not just *pane*, but *il pane*. A few words break the pattern: *la mano* (the hand), *il problema* (the problem)."
 },
 "g41.2": {
  lead:"When there is more than one, “the” changes too, and it keeps matching masculine or feminine.",
  points:[
   "*il* becomes *i*: *il dente → i denti*.",
   "*la* becomes *le*: *la pizza → le pizze*.",
   "*lo* and a masculine *l'* become *gli*: *lo zaino → gli zaini*, *l'amico → gli amici*.",
   "A feminine *l'* becomes *le*: *l'amica → le amiche*.",
   "When the noun itself does not change, the article is the only sign that there are many: *il mammut → i mammut*, *la città → le città*."
  ],
  table:{ head:["one","many"], rows:[["il","i"],["lo, l' (m.)","gli"],["la, l' (f.)","le"]] },
  examples:[
   { it:"i pomodori", en:"the tomatoes", hl:["i"] },
   { it:"le zanne", en:"the tusks", hl:["le"] },
   { it:"gli animali", en:"the animals", hl:["gli"] },
   { it:"gli zaini", en:"the backpacks", hl:["gli"] },
   { it:"i bar", en:"the bars", hl:["i"] },
   { it:"le città", en:"the cities", hl:["le"] }
  ],
  tip:"*gli* sounds like the “lli” in “million”: say it softly, almost like “lyee”."
 },
 "g02.1": {
  lead:"Essere (to be) and avere (to have) are the two most useful verbs in Italian. For one person or one thing, use *è* and *ha*.",
  points:[
   "*è* means is: *La pizza è calda* (The pizza is hot).",
   "*ha* means has: *Il mammut ha due zanne* (The mammoth has two tusks).",
   "The *h* in *ha* is silent, so it sounds just like “a”.",
   "Italian often uses *ha* where English uses “is”: *ha fame* (is hungry), *ha freddo* (is cold), *ha dieci anni* (is ten years old).",
   "*è* with an accent means is; *e* without an accent means and."
  ],
  examples:[
   { it:"La pasta è pronta.", en:"The pasta is ready.", hl:["è"] },
   { it:"Marco ha fame.", en:"Marco is hungry.", hl:["ha"] },
   { it:"Il gatto è nero e ha gli occhi verdi.", en:"The cat is black and has green eyes.", hl:["è","ha"] },
   { it:"Lei ha vent'anni.", en:"She is twenty.", hl:["ha"] },
   { it:"Il forno è molto caldo.", en:"The oven is very hot.", hl:["è"] },
   { it:"Napoli è bellissima.", en:"Naples is beautiful.", hl:["è"] }
  ],
  tip:"You don't need “he”, “she” or “it”: *è stanco* already means he is tired."
 },
 "g02.2": {
  lead:"For more than one person or thing, *è* becomes *sono* and *ha* becomes *hanno*.",
  points:[
   "*sono* means are: *I mammut sono grandi* (Mammoths are big).",
   "*hanno* means have: *Hanno due gatti* (They have two cats).",
   "The *h* is silent: *hanno* sounds like *anno* (year), so listen to the sentence around it.",
   "The same “have” phrases work for many: *hanno fame* (they are hungry), *hanno sete* (they are thirsty).",
   "*sono* also means I am: *io sono*. The rest of the sentence tells you which one it is."
  ],
  table:{ head:["","essere · to be","avere · to have"], rows:[["io","sono","ho"],["tu","sei","hai"],["lui, lei","è","ha"],["noi","siamo","abbiamo"],["voi","siete","avete"],["loro","sono","hanno"]] },
  examples:[
   { it:"Le pizze sono pronte.", en:"The pizzas are ready.", hl:["sono"] },
   { it:"I bambini hanno fame.", en:"The children are hungry.", hl:["hanno"] },
   { it:"Gli spaghetti sono lunghi.", en:"Spaghetti are long.", hl:["sono"] },
   { it:"I lupi hanno i denti forti.", en:"Wolves have strong teeth.", hl:["hanno"] },
   { it:"Siamo a Napoli.", en:"We are in Naples.", hl:["siamo"] },
   { it:"Ho una domanda.", en:"I have a question.", hl:["ho"] }
  ],
  tip:"*ho, hai, ha, hanno* all start with a silent *h*. It is only there in writing."
 },
 "g42.1": {
  lead:"The numbers from one to ten are the base for every other number, so they are worth knowing by heart.",
  points:[
   "*uno* changes before a noun, like “a”: *un caffè*, *una pizza*.",
   "All the other numbers never change: *due pizze*, *tre caffè*.",
   "Hold double letters a little longer: *sette*, *otto*.",
   "*sei* sounds like the English “say”. *zero* is the same as in English."
  ],
  table:{ head:["",""], rows:[["1 uno","6 sei"],["2 due","7 sette"],["3 tre","8 otto"],["4 quattro","9 nove"],["5 cinque","10 dieci"]] },
  examples:[
   { it:"Un cappuccino, per favore.", en:"One cappuccino, please.", hl:["un"] },
   { it:"Due pizze margherita.", en:"Two margherita pizzas.", hl:["due"] },
   { it:"Ho tre fratelli.", en:"I have three brothers.", hl:["tre"] },
   { it:"Cinque minuti.", en:"Five minutes.", hl:["cinque"] },
   { it:"Sono dieci euro.", en:"That's ten euros.", hl:["dieci"] },
   { it:"Sette giorni.", en:"Seven days.", hl:["sette"] }
  ],
  tip:"In a bar, raise your thumb for one: Italians count from the thumb, not the index finger."
 },
 "g42.2": {
  lead:"Eleven to twenty follow a neat pattern built from *dieci* (ten).",
  points:[
   "11 to 16 end in *-dici*: the small number comes first. *tredici* is three + ten.",
   "17 to 19 start with *dici-*: the ten comes first. *diciassette* is ten + seven.",
   "20 is *venti*, the start of the tens."
  ],
  table:{ head:["",""], rows:[["11 undici","16 sedici"],["12 dodici","17 diciassette"],["13 tredici","18 diciotto"],["14 quattordici","19 diciannove"],["15 quindici","20 venti"]] },
  examples:[
   { it:"Ho sedici anni.", en:"I am sixteen.", hl:["sedici"] },
   { it:"Quindici minuti.", en:"Fifteen minutes.", hl:["quindici"] },
   { it:"Dodici uova.", en:"Twelve eggs.", hl:["dodici"] },
   { it:"Oggi ci sono tredici gradi.", en:"It's thirteen degrees today.", hl:["tredici"] },
   { it:"Sono diciotto euro.", en:"That's eighteen euros.", hl:["diciotto"] },
   { it:"Venti persone.", en:"Twenty people.", hl:["venti"] }
  ],
  tip:"“dici” at the end means 11 to 16; “dici” at the start means 17 to 19."
 },
 "g42.3": {
  lead:"From twenty to a hundred you count in tens, and you glue the small number on the end.",
  points:[
   "The tens: *venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta*, then *cento*.",
   "Add the small number to the end, as one word: *venti + due = ventidue*.",
   "Before *uno* and *otto*, the ten drops its last vowel: *ventuno*, *trentotto*.",
   "*tre* at the end gets an accent: *ventitré*, *trentatré*."
  ],
  table:{ head:["",""], rows:[["20 venti","60 sessanta"],["30 trenta","70 settanta"],["40 quaranta","80 ottanta"],["50 cinquanta","90 novanta"]] },
  examples:[
   { it:"Ventidue euro.", en:"Twenty-two euros.", hl:["ventidue"] },
   { it:"Ha trentotto anni.", en:"She is thirty-eight.", hl:["trentotto"] },
   { it:"Quarantatré gradi!", en:"Forty-three degrees!", hl:["quarantatré"] },
   { it:"Sessantacinque chilometri.", en:"Sixty-five kilometres.", hl:["sessantacinque"] },
   { it:"Novantanove pagine.", en:"Ninety-nine pages.", hl:["novantanove"] },
   { it:"Cento grammi di farina.", en:"A hundred grams of flour.", hl:["cento"] }
  ],
  tip:"Italian writes long numbers as one word, with no hyphen: *settantasette* (77)."
 },
 "g42.4": {
  lead:"Big numbers are built like the small ones: put the pieces together in one long word.",
  points:[
   "*cento* (100) never changes: *duecento*, *trecento*.",
   "*mille* (1,000) becomes *-mila* for more than one: *duemila*, *diecimila*.",
   "A million is *un milione*, two million *due milioni*. Before a noun add *di*: *un milione di stelle*.",
   "Years are said as one big number: 1922 is *millenovecentoventidue*, 2026 is *duemilaventisei*.",
   "Italian uses a dot for thousands and a comma for decimals: 1.000 is a thousand, 2,5 is two and a half."
  ],
  examples:[
   { it:"Cento anni.", en:"A hundred years.", hl:["cento"] },
   { it:"Trecento persone.", en:"Three hundred people.", hl:["trecento"] },
   { it:"Mille grazie!", en:"Thanks a million! (a thousand thanks)", hl:["mille"] },
   { it:"Duemila euro.", en:"Two thousand euros.", hl:["duemila"] },
   { it:"Un milione di stelle.", en:"A million stars.", hl:["milione"] },
   { it:"Nel duemilaventisei.", en:"In 2026.", hl:["duemilaventisei"] }
  ],
  tip:"No “and” inside numbers: 120 is just *centoventi*."
 },
 "g03.1": {
  lead:"Many Italian verbs end in *-are* (*mangiare*, *parlare*, *cucinare*). Take off *-are* and add an ending that shows who is doing it.",
  points:[
   "For one person or thing (he, she, it), add *-a*: *mangia* (eats).",
   "For many (they), add *-ano*: *mangiano* (eat).",
   "The ending already says who it is, so Italians often leave out he, she or they: *Mangia la pizza* = He eats the pizza.",
   "The stress stays at the front in *-ano*: say MAN-gia-no, not man-gia-NO."
  ],
  table:{ head:["","parlare · to speak"], rows:[["io","parlo"],["tu","parli"],["lui, lei","parla"],["noi","parliamo"],["voi","parlate"],["loro","parlano"]] },
  examples:[
   { it:"Marco mangia la pizza.", en:"Marco eats the pizza.", hl:["mangia"] },
   { it:"I bambini mangiano il gelato.", en:"The children eat ice cream.", hl:["mangiano"] },
   { it:"Il cuoco prepara la pasta.", en:"The cook prepares the pasta.", hl:["prepara"] },
   { it:"Loro parlano italiano.", en:"They speak Italian.", hl:["parlano"] },
   { it:"Lei abita a Roma.", en:"She lives in Rome.", hl:["abita"] },
   { it:"Gli amici cantano.", en:"The friends sing.", hl:["cantano"] }
  ],
  tip:"Italian has one present tense for both “eats” and “is eating”: *mangia* covers both."
 },
 "g04.1": {
  lead:"Verbs ending in *-ere* (*scrivere*, *leggere*) and *-ire* (*dormire*, *aprire*) share the same endings for he/she and they.",
  points:[
   "For one person or thing, add *-e*: *dorme* (sleeps), *scrive* (writes).",
   "For many, add *-ono*: *dormono*, *scrivono*.",
   "Some *-ire* verbs add *-isc-*: *capire → capisce, capiscono*; *finire → finisce, finiscono*.",
   "Like the -are verbs, you can leave out he, she or they."
  ],
  table:{ head:["","scrivere","dormire"], rows:[["io","scrivo","dormo"],["tu","scrivi","dormi"],["lui, lei","scrive","dorme"],["noi","scriviamo","dormiamo"],["voi","scrivete","dormite"],["loro","scrivono","dormono"]] },
  examples:[
   { it:"Il gatto dorme.", en:"The cat is sleeping.", hl:["dorme"] },
   { it:"I bambini dormono.", en:"The children are sleeping.", hl:["dormono"] },
   { it:"Lei legge un libro.", en:"She reads a book.", hl:["legge"] },
   { it:"Loro vivono a Napoli.", en:"They live in Naples.", hl:["vivono"] },
   { it:"Il forno cuoce la pizza.", en:"The oven bakes the pizza.", hl:["cuoce"] },
   { it:"Non capisco.", en:"I don't understand.", hl:["capisco"] }
  ],
  tip:"-are verbs: *-a, -ano*. -ere and -ire verbs: *-e, -ono*."
 },
 "g42.5": {
  lead:"The Italian week starts on Monday, and the days are written with a small letter.",
  points:[
   "Monday to Friday end in *-dì*, an old word for day. The accent is on the last letter: *lunedì*.",
   "No word is needed for “on”: *Lunedì vado a Roma* = On Monday I'm going to Rome.",
   "Add *il* (or *la*) for something that happens every week: *il sabato* = on Saturdays.",
   "*domenica* is feminine (*la domenica*); the other days are masculine.",
   "Most days are named after planets: *lunedì* (the Moon), *martedì* (Mars), *mercoledì* (Mercury), *giovedì* (Jupiter), *venerdì* (Venus)."
  ],
  table:{ head:["",""], rows:[["lunedì","Monday"],["martedì","Tuesday"],["mercoledì","Wednesday"],["giovedì","Thursday"],["venerdì","Friday"],["sabato","Saturday"],["domenica","Sunday"]] },
  examples:[
   { it:"Oggi è martedì.", en:"Today is Tuesday.", hl:["martedì"] },
   { it:"Il sabato mangiamo la pizza.", en:"On Saturdays we eat pizza.", hl:["sabato"] },
   { it:"La domenica dormo tanto.", en:"On Sundays I sleep a lot.", hl:["domenica"] },
   { it:"Ci vediamo venerdì!", en:"See you on Friday!", hl:["venerdì"] },
   { it:"Che giorno è oggi?", en:"What day is it today?", hl:["giorno"] },
   { it:"Il museo è chiuso il lunedì.", en:"The museum is closed on Mondays.", hl:["lunedì"] }
  ],
  tip:"*il fine settimana* or *il weekend* means the weekend."
 },
 "g42.6": {
  lead:"Months are written with a small letter, and they are all masculine.",
  points:[
   "“In May” is *a maggio* (or *in maggio*).",
   "*a* becomes *ad* before a vowel: *ad aprile*, *ad agosto*, *ad ottobre*.",
   "Seasons: *la primavera* (spring), *l'estate* (summer), *l'autunno* (autumn), *l'inverno* (winter). “In summer” is *d'estate* or *in estate*.",
   "Many Italians take their holiday in August, around *Ferragosto* (15 August)."
  ],
  table:{ head:["",""], rows:[["gennaio","luglio"],["febbraio","agosto"],["marzo","settembre"],["aprile","ottobre"],["maggio","novembre"],["giugno","dicembre"]] },
  examples:[
   { it:"A dicembre fa freddo.", en:"In December it's cold.", hl:["dicembre"] },
   { it:"Il mio compleanno è ad aprile.", en:"My birthday is in April.", hl:["aprile"] },
   { it:"Ad agosto tutti vanno al mare.", en:"In August everyone goes to the sea.", hl:["agosto"] },
   { it:"Gennaio è il primo mese.", en:"January is the first month.", hl:["gennaio"] },
   { it:"Arrivo a luglio.", en:"I'm arriving in July.", hl:["luglio"] },
   { it:"In inverno nevica.", en:"In winter it snows.", hl:["inverno"] }
  ],
  tip:"Say the month with a small letter in writing, too: *il 5 maggio*, never *Maggio*."
 },
 "g42.7": {
  lead:"Italian dates use *il* + number + month. Where English says “the fifth of May”, Italian says “the five May”.",
  points:[
   "Use the normal number: *il tre marzo*, *il venticinque dicembre*.",
   "The first is special: *il primo maggio*.",
   "Before *otto* and *undici*, *il* becomes *l'*: *l'otto marzo*, *l'undici settembre*.",
   "No word for “on”: *Arrivo il 4 luglio* = I arrive on 4 July.",
   "For a year use *nel* (in + the): *nel 1889*. Dates are written day/month/year: 24/12/2026."
  ],
  examples:[
   { it:"Oggi è il ventiquattro dicembre.", en:"Today is the 24th of December.", hl:["il"] },
   { it:"Natale è il venticinque dicembre.", en:"Christmas is on the 25th of December.", hl:["il"] },
   { it:"Il primo gennaio è festa.", en:"The 1st of January is a holiday.", hl:["primo"] },
   { it:"L'otto marzo è la festa della donna.", en:"The 8th of March is Women's Day.", hl:["l'"] },
   { it:"La pizza Margherita è nata nel 1889.", en:"The Margherita pizza was born in 1889.", hl:["nel"] },
   { it:"Quanti ne abbiamo oggi?", en:"What's the date today?", hl:[] }
  ],
  tip:"*Quanti ne abbiamo oggi?* literally means “How many of them do we have today?”: it's how Italians ask the date."
 },
 "g42.8": {
  lead:"To tell the time, Italians say *sono le* + the hour, because they are counting *le ore* (the hours).",
  points:[
   "*Che ore sono?* = What time is it? Answer: *Sono le tre* (It's three).",
   "One o'clock, noon and midnight are singular: *è l'una*, *è mezzogiorno*, *è mezzanotte*.",
   "Add minutes with *e*: *sono le tre e dieci* (3:10). Quarter past is *e un quarto*, half past *e mezza*.",
   "Take minutes away with *meno*: *sono le quattro meno un quarto* (3:45).",
   "“At” is *alle*: *alle otto*, but *all'una* and *a mezzogiorno*. Timetables use the 24-hour clock: *alle venti* = at 8 pm."
  ],
  examples:[
   { it:"Sono le otto.", en:"It's eight o'clock.", hl:["sono","le"] },
   { it:"È l'una e mezza.", en:"It's half past one.", hl:["è","l'una"] },
   { it:"Sono le sei meno un quarto.", en:"It's a quarter to six.", hl:["meno"] },
   { it:"Ceniamo alle otto.", en:"We have dinner at eight.", hl:["alle"] },
   { it:"Il treno parte alle quindici e venti.", en:"The train leaves at 15:20.", hl:["alle"] },
   { it:"È mezzogiorno: si mangia!", en:"It's noon: time to eat!", hl:["mezzogiorno"] }
  ],
  tip:"*di mattina* (in the morning), *di pomeriggio* (in the afternoon), *di sera* (in the evening): *alle otto di sera*."
 }
};
/* clearer one-line English rules, shown on the Spotlight itself */
var RULE_EN = {
 "g42.1":"The numbers one to ten. Uno changes like “a”: un caffè, una pizza.",
 "g03.1":"Verbs in -are: for one person the ending is -a, for many it is -ano.",
 "g42.2":"Eleven to twenty. 11 to 16 end in -dici; 17 to 19 start with dici-.",
 "g04.1":"Verbs in -ere and -ire: for one person the ending is -e, for many it is -ono.",
 "g02.1":"È means is. Ha means has.",
 "g02.2":"For many: sono means are, hanno means have."
};
STEPS.forEach(function(s){ if(MORE[s.id]) s.more = MORE[s.id]; if(RULE_EN[s.id]) s.ruleEn = RULE_EN[s.id]; });
