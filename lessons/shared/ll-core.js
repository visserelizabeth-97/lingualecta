/* LinguaLecta: what everybody learns (lessons/shared/ll-core.js), used by the lessons, the scenes and the app.
   WORDS    the common words:  Italian|English|a short sentence with *the word*|its English|(the English of that form, when it is another form)
            One word per line, in groups:  # name of the group|level
   PHRASES  the everyday phrases:  phrase|English|what somebody says before it|its English|the meaning of every word, with ; between them
            In situations:  # id|name|English|who talks to you|how it ends|its English
   STORY    useful phrases from the stories, per course:  # course  and then  phrase|English|the meaning of every word
            In the lesson they have a thin green line. A learner gets one only by tapping "+ Phrase", never by itself.
            Where the line stands: phrases:[["costa poco", "Costa poco."]] in the lesson (course.js): the words in the story, and the phrase.
            It may also be one of the PHRASES ("Piano piano."): then it does not stand here
   DAY      the phrases of the day, only for the Italian page:  phrase|English|the meaning of every word|(a note: who you can say it to)
            Never one of the PHRASES or of a scene. In two lists: lively, and funny (jokes, teasing, insults). Every third day is a funny one,
            so for every funny phrase there are two lively ones. An insult always has a note, and nothing vulgar. check.py watches this
   SURPRISE after a lesson, at most once in 15 lessons:  course/lesson|phrase|English|what the words say (or nothing)|the meaning of every word
            It must really fit that story, be something Italians say every day, and never stand at the last lesson of a course. No good match? Then no phrase
   CLASH    phrases that could be an answer to the same question: they are never each other's wrong answer
   Add a line and it takes part everywhere: Practise, the Italian page, lessons and scenes. Numbers on the pages are counted from here.
   The sentences are ours (29 Dec 2026). A native speaker has not read them yet. */
(function(){
"use strict";
var WORDS = `
# Everyday verbs|A1
essere|to be|Voglio *essere* felice.|I want to be happy.
avere|to have|Vorrei *avere* un cane.|I'd like to have a dog.
fare|to do; to make|Cosa vuoi *fare* oggi?|What do you want to do today?
andare|to go|Voglio *andare* al mare.|I want to go to the sea.
venire|to come|Puoi *venire* alla festa?|Can you come to the party?
stare|to stay; to be|Oggi voglio *stare* a casa.|Today I want to stay at home.
dire|to say|Non so cosa *dire*.|I don't know what to say.
sapere|to know (something)|Voglio *sapere* il tuo nome.|I want to know your name.
potere|can, to be able to|Non *posso* venire domani.|I can't come tomorrow.|I can
volere|to want|*Voglio* un gelato!|I want an ice cream!|I want
dovere|must, to have to|*Devo* andare a casa.|I have to go home.|I have to
vedere|to see|Voglio *vedere* il museo.|I want to see the museum.
parlare|to speak|Vorrei *parlare* bene l'italiano.|I'd like to speak Italian well.
capire|to understand|Vorrei *capire* questa parola.|I'd like to understand this word.
mangiare|to eat|Andiamo a *mangiare* una pizza?|Shall we go and eat a pizza?
bere|to drink|Vorrei *bere* un po' d'acqua.|I'd like to drink some water.
vivere|to live|Voglio *vivere* in Italia.|I want to live in Italy.
trovare|to find|Non riesco a *trovare* le chiavi.|I can't find the keys.
prendere|to take|Devo *prendere* il treno.|I have to take the train.
arrivare|to arrive|Il treno sta per *arrivare*.|The train is about to arrive.
# More verbs|A1
conoscere|to know (a person)|Vorrei *conoscere* i tuoi amici.|I'd like to get to know your friends.
pensare|to think|Devo *pensare* un momento.|I have to think for a moment.
credere|to believe|Non posso *credere* a questa storia!|I can't believe this story!
cercare|to look for|Devo *cercare* un albergo.|I have to look for a hotel.
mettere|to put|Dove posso *mettere* la borsa?|Where can I put the bag?
lasciare|to leave (something)|Posso *lasciare* qui la valigia?|Can I leave the suitcase here?
aprire|to open|Puoi *aprire* la finestra?|Can you open the window?
chiudere|to close|Puoi *chiudere* la porta?|Can you close the door?
lavorare|to work|Domani devo *lavorare*.|Tomorrow I have to work.
imparare|to learn|Voglio *imparare* l'italiano.|I want to learn Italian.
dormire|to sleep|Stanotte voglio *dormire* bene.|Tonight I want to sleep well.
aspettare|to wait|Puoi *aspettare* cinque minuti?|Can you wait five minutes?
tornare|to come back; to go back|Voglio *tornare* a Roma.|I want to go back to Rome.
uscire|to go out|Stasera voglio *uscire*.|Tonight I want to go out.
iniziare|to start|Il film sta per *iniziare*.|The film is about to start.
finire|to finish|Devo *finire* questo lavoro.|I have to finish this work.
aiutare|to help|Mi puoi *aiutare*?|Can you help me?
portare|to bring|Puoi *portare* il vino?|Can you bring the wine?
ricordare|to remember|Non riesco a *ricordare* il nome.|I can't remember the name.
diventare|to become|Anna vuole *diventare* medico.|Anna wants to become a doctor.
# People and places|A1
persona|person|Anna è una *persona* simpatica.|Anna is a nice person.
uomo|man|L'*uomo* legge il giornale.|The man is reading the newspaper.
donna|woman|La *donna* beve un caffè.|The woman is drinking a coffee.
bambino|child; little boy|Il *bambino* gioca nel parco.|The child is playing in the park.
amico|friend|Luca è un mio *amico*.|Luca is a friend of mine.
famiglia|family|La mia *famiglia* è grande.|My family is big.
madre|mother|Mia *madre* cucina bene.|My mother cooks well.
padre|father|Mio *padre* lavora in banca.|My father works in a bank.
figlio|son|Hanno un *figlio* e una figlia.|They have a son and a daughter.
gente|people|In piazza c'è molta *gente*.|There are a lot of people in the square.
casa|house; home|La *casa* ha un giardino.|The house has a garden.
città|city|Roma è una *città* grande.|Rome is a big city.
paese|country; village|L'Italia è un bel *paese*.|Italy is a beautiful country.
strada|street; road|La *strada* è lunga.|The street is long.
piazza|square|Ci vediamo in *piazza*?|Shall we meet in the square?
mare|sea|D'estate andiamo al *mare*.|In summer we go to the sea.
montagna|mountain|La *montagna* è coperta di neve.|The mountain is covered in snow.
fiume|river|Il *fiume* passa per la città.|The river runs through the city.
scuola|school|I bambini vanno a *scuola*.|The children go to school.
lavoro|work; job|Il mio *lavoro* mi piace.|I like my job.
# Time|A1
giorno|day|Un *giorno* ha ventiquattro ore.|A day has twenty-four hours.
notte|night|Di *notte* la città dorme.|At night the city sleeps.
mattina|morning|La *mattina* bevo un caffè.|In the morning I drink a coffee.
sera|evening|La *sera* guardo un film.|In the evening I watch a film.
oggi|today|*Oggi* fa caldo.|Today it's hot.
domani|tomorrow|*Domani* vado al mare.|Tomorrow I'm going to the sea.
ieri|yesterday|*Ieri* ho mangiato la pizza.|Yesterday I ate pizza.
adesso|now|*Adesso* devo andare.|Now I have to go.
tempo|time; weather|Oggi non ho *tempo*.|Today I have no time.
settimana|week|Una *settimana* ha sette giorni.|A week has seven days.
mese|month|Agosto è un *mese* caldo.|August is a hot month.
anno|year|Un *anno* ha dodici mesi.|A year has twelve months.
volta|time (once, twice)|È la mia prima *volta* qui.|It's my first time here.
sempre|always|Anna è *sempre* gentile.|Anna is always kind.
mai|never|Non mangio *mai* la carne.|I never eat meat.
spesso|often|Vado *spesso* al cinema.|I often go to the cinema.
già|already|Sono *già* le otto?|Is it already eight o'clock?
ancora|still; again|Luca dorme *ancora*.|Luca is still asleep.
prima|first; before|*Prima* mangiamo, poi usciamo.|First we eat, then we go out.
dopo|after; later|Ci vediamo *dopo* cena.|See you after dinner.
# Describing|A1
grande|big|Milano è una città *grande*.|Milan is a big city.
piccolo|small|Il gatto è *piccolo*.|The cat is small.
alto|tall; high|Mio fratello è *alto*.|My brother is tall.
basso|short; low|Il tavolo è *basso*.|The table is low.
lungo|long|Il viaggio è *lungo*.|The journey is long.
nuovo|new|Ho un telefono *nuovo*.|I have a new phone.
vecchio|old|Questo libro è *vecchio*.|This book is old.
giovane|young|Il medico è *giovane*.|The doctor is young.
bello|beautiful|Il mare oggi è *bello*.|The sea is beautiful today.
buono|good|Questo pane è *buono*!|This bread is good!
facile|easy|Questo esercizio è *facile*.|This exercise is easy.
difficile|difficult|Il gioco è *difficile*.|The game is difficult.
importante|important|L'acqua è *importante*.|Water is important.
famoso|famous|Il Colosseo è *famoso*.|The Colosseum is famous.
caldo|hot; warm|Il caffè è *caldo*.|The coffee is hot.
freddo|cold|Il mare è *freddo*.|The sea is cold.
forte|strong; loud|Questo caffè è *forte*.|This coffee is strong.
diverso|different|Ogni giorno è *diverso*.|Every day is different.
primo|first (in a row)|Gennaio è il *primo* mese.|January is the first month.
ultimo|last|Questo è l'*ultimo* treno.|This is the last train.
# Story verbs|A2
decidere|to decide|Non riesco a *decidere*.|I can't decide.
riuscire|to succeed; to manage|Devi provare per *riuscire*.|You have to try in order to succeed.
spiegare|to explain|Puoi *spiegare* questa regola?|Can you explain this rule?
raccontare|to tell (a story)|Vuoi *raccontare* una storia?|Do you want to tell a story?
scoprire|to discover|Voglio *scoprire* la verità.|I want to discover the truth.
costruire|to build|Vogliono *costruire* un ponte.|They want to build a bridge.
creare|to create|Vorrei *creare* un gioco.|I'd like to create a game.
crescere|to grow|La pianta ha bisogno d'acqua per *crescere*.|The plant needs water to grow.
cadere|to fall|Qui è facile *cadere*.|It's easy to fall here.
ricevere|to receive|Vorrei *ricevere* una lettera.|I'd like to receive a letter.
seguire|to follow|Dovete *seguire* questa strada.|You have to follow this road.
raggiungere|to reach|Vogliamo *raggiungere* il castello.|We want to reach the castle.
proteggere|to protect|Dobbiamo *proteggere* gli animali.|We have to protect the animals.
esistere|to exist|I draghi possono *esistere*?|Can dragons exist?
accadere|to happen|Può *accadere* a tutti.|It can happen to everyone.
apparire|to appear|La luna sta per *apparire*.|The moon is about to appear.
sviluppare|to develop|Vogliono *sviluppare* una nuova idea.|They want to develop a new idea.
ottenere|to get, to obtain|Cosa vuoi *ottenere*?|What do you want to get?
immaginare|to imagine|Prova a *immaginare* la scena.|Try to imagine the scene.
riconoscere|to recognise|Non riesco a *riconoscere* questa voce.|I can't recognise this voice.
# Ideas|A2
idea|idea|Ho un'*idea*!|I have an idea!
motivo|reason|Qual è il *motivo*?|What is the reason?
causa|cause|Nessuno conosce la *causa*.|Nobody knows the cause.
risultato|result|Il *risultato* è una sorpresa.|The result is a surprise.
errore|mistake|Nella frase c'è un *errore*.|There is a mistake in the sentence.
successo|success|Il film è un grande *successo*.|The film is a big success.
scelta|choice|È una *scelta* difficile.|It's a difficult choice.
esperienza|experience|È una bella *esperienza*.|It's a nice experience.
conoscenza|knowledge|La *conoscenza* è importante.|Knowledge is important.
ricordo|memory (of something)|È un bel *ricordo*.|It's a nice memory.
sogno|dream|Ho fatto un *sogno* strano.|I had a strange dream.
speranza|hope|C'è ancora *speranza*.|There is still hope.
verità|truth|Dimmi la *verità*!|Tell me the truth!
libertà|freedom|La *libertà* è importante.|Freedom is important.
guerra|war|La *guerra* è finita.|The war is over.
pace|peace|Vogliamo la *pace*.|We want peace.
cambiamento|change|È un grande *cambiamento*.|It's a big change.
scopo|aim, purpose|Qual è lo *scopo* del gioco?|What is the aim of the game?
progetto|project, plan|Il nostro *progetto* è pronto.|Our project is ready.
differenza|difference|Non vedo la *differenza*.|I don't see the difference.
# History and society|A2
secolo|century|Un *secolo* dura cento anni.|A century lasts a hundred years.
epoca|era, period|Viviamo in un'*epoca* moderna.|We live in a modern era.
passato|past|Il museo racconta il *passato*.|The museum tells about the past.
futuro|future|Nessuno conosce il *futuro*.|Nobody knows the future.
inizio|beginning|L'*inizio* del film è bello.|The beginning of the film is good.
fine|end|Questa è la *fine* della storia.|This is the end of the story.
cultura|culture|Mi interessa la *cultura* italiana.|I'm interested in Italian culture.
tradizione|tradition|È una vecchia *tradizione*.|It's an old tradition.
arte|art|Mi piace l'*arte* moderna.|I like modern art.
scienza|science|La *scienza* cambia il mondo.|Science changes the world.
società|society|La *società* cambia sempre.|Society is always changing.
governo|government|Il paese ha un nuovo *governo*.|The country has a new government.
legge|law|La *legge* è uguale per tutti.|The law is the same for everyone.
popolazione|population|La *popolazione* della città cresce.|The population of the city is growing.
cittadino|citizen|Il *cittadino* paga le tasse.|The citizen pays taxes.
straniero|foreigner|Uno *straniero* chiede la strada.|A foreigner asks the way.
regione|region|La Toscana è una *regione* italiana.|Tuscany is an Italian region.
confine|border|Il *confine* è vicino.|The border is near.
edificio|building|L'*edificio* ha dieci piani.|The building has ten floors.
ponte|bridge|Il *ponte* è molto vecchio.|The bridge is very old.
# Nature|A2
natura|nature|Mi piace stare nella *natura*.|I like being in nature.
pianta|plant|La *pianta* è vicino alla finestra.|The plant is near the window.
foglia|leaf|Una *foglia* cade dall'albero.|A leaf falls from the tree.
seme|seed|Da un *seme* nasce un fiore.|A flower grows from a seed.
campo|field|Il *campo* è pieno di fiori.|The field is full of flowers.
isola|island|La Sicilia è un'*isola*.|Sicily is an island.
costa|coast|La *costa* è piena di spiagge.|The coast is full of beaches.
valle|valley|Il paese è in una *valle*.|The village is in a valley.
roccia|rock|Il castello è su una *roccia*.|The castle is on a rock.
pietra|stone|Il ponte è di *pietra*.|The bridge is made of stone.
ghiaccio|ice|Vorrei un'acqua con *ghiaccio*.|I'd like a water with ice.
clima|climate|Il *clima* qui è caldo.|The climate here is warm.
temperatura|temperature|Di notte la *temperatura* scende.|At night the temperature drops.
ambiente|environment|Dobbiamo proteggere l'*ambiente*.|We have to protect the environment.
deserto|desert|Nel *deserto* piove poco.|It doesn't rain much in the desert.
oceano|ocean|L'*oceano* è molto profondo.|The ocean is very deep.
vulcano|volcano|Il Vesuvio è un *vulcano*.|Vesuvius is a volcano.
insetto|insect|C'è un *insetto* nella mia camera!|There is an insect in my room!
lupo|wolf|Il *lupo* vive nel bosco.|The wolf lives in the woods.
orso|bear|L'*orso* mangia il pesce.|The bear is eating the fish.
# Linking and judging|A2
vero|true|No, non è *vero*!|No, it's not true!
falso|false|È vero o *falso*?|Is it true or false?
antico|ancient|Questo teatro è *antico*.|This theatre is ancient.
moderno|modern|L'albergo è nuovo e *moderno*.|The hotel is new and modern.
possibile|possible|No, non è *possibile*!|No, it's not possible!
necessario|necessary|Il passaporto è *necessario*.|The passport is necessary.
utile|useful|Questo libro è molto *utile*.|This book is very useful.
strano|strange|Che animale *strano*!|What a strange animal!
pericoloso|dangerous|Il mare oggi è *pericoloso*.|The sea is dangerous today.
sicuro|safe; sure|Questo posto è *sicuro*.|This place is safe.
pesante|heavy|La valigia è *pesante*.|The suitcase is heavy.
profondo|deep|Il lago è *profondo*.|The lake is deep.
scuro|dark|Anna porta un vestito *scuro*.|Anna is wearing a dark dress.
raro|rare|È un animale molto *raro*.|It's a very rare animal.
quindi|so, therefore|Piove, *quindi* resto a casa.|It's raining, so I'm staying at home.
infatti|in fact, indeed|Ho fame: *infatti* non ho mangiato.|I'm hungry: in fact, I haven't eaten.
invece|instead; on the other hand|Io bevo tè, Luca *invece* caffè.|I drink tea, Luca, on the other hand, coffee.
comunque|anyway|Piove, ma esco *comunque*.|It's raining, but I'm going out anyway.
quasi|almost|Il pranzo è *quasi* pronto.|Lunch is almost ready.
almeno|at least|Dormi *almeno* otto ore!|Sleep at least eight hours!
# Food and drink|A1
pane|bread|Compro il *pane* ogni mattina.|I buy bread every morning.
acqua|water|Un bicchiere d'*acqua*, per favore.|A glass of water, please.
caffè|coffee|Prendiamo un *caffè* insieme?|Shall we have a coffee together?
latte|milk|Il *latte* è nel frigo.|The milk is in the fridge.
vino|wine|Questo *vino* rosso è buono.|This red wine is good.
birra|beer|Per me una *birra* fredda.|A cold beer for me.
carne|meat|Anna non mangia la *carne*.|Anna doesn't eat meat.
pesce|fish|Al mare mangiamo il *pesce*.|At the seaside we eat fish.
frutta|fruit|Mangio la *frutta* ogni giorno.|I eat fruit every day.
verdura|vegetables|Compro la *verdura* al mercato.|I buy vegetables at the market.
formaggio|cheese|Vorrei un po' di *formaggio*.|I'd like some cheese.
uovo|egg|A colazione mangio un *uovo*.|For breakfast I eat an egg.
pasta|pasta|La *pasta* è pronta!|The pasta is ready!
riso|rice|Oggi mangiamo il *riso*.|Today we're eating rice.
zucchero|sugar|Bevo il caffè senza *zucchero*.|I drink coffee without sugar.
sale|salt|Manca un po' di *sale*.|It needs a little salt.
colazione|breakfast|La *colazione* è alle otto.|Breakfast is at eight.
pranzo|lunch|Cosa mangiamo a *pranzo*?|What are we eating for lunch?
cena|dinner|Stasera preparo io la *cena*.|Tonight I'm making dinner.
bicchiere|glass|Il *bicchiere* è vuoto.|The glass is empty.
# At home|A1
camera|room; bedroom|La *camera* ha due letti.|The room has two beds.
cucina|kitchen|La nonna è in *cucina*.|Grandma is in the kitchen.
letto|bed|Il gatto dorme sul *letto*.|The cat is sleeping on the bed.
tavolo|table|Le chiavi sono sul *tavolo*.|The keys are on the table.
sedia|chair|La giacca è sulla *sedia*.|The jacket is on the chair.
porta|door|Chiudi la *porta*, per favore.|Close the door, please.
finestra|window|Apro la *finestra*: fa caldo.|I'm opening the window: it's hot.
bagno|bathroom|Il *bagno* è a destra.|The bathroom is on the right.
chiave|key|Dov'è la *chiave* di casa?|Where is the house key?
telefono|phone|Il mio *telefono* non funziona.|My phone doesn't work.
libro|book|Leggo un *libro* prima di dormire.|I read a book before I sleep.
macchina|car|La mia *macchina* è rossa.|My car is red.
bicicletta|bicycle|Vado al lavoro in *bicicletta*.|I go to work by bicycle.
borsa|bag|La *borsa* è piena di libri.|The bag is full of books.
vestito|dress; suit|Questo *vestito* è elegante.|This dress is elegant.
scarpa|shoe|Dov'è l'altra *scarpa*?|Where is the other shoe?
soldi|money|Non ho *soldi* con me.|I have no money with me.
regalo|present, gift|Ho un *regalo* per te.|I have a present for you.
lettera|letter|Scrivo una *lettera* alla nonna.|I'm writing a letter to Grandma.
foto|photo|Facciamo una *foto*!|Let's take a photo!
# Body and health|A1
testa|head|Mi fa male la *testa*.|My head hurts.
occhio|eye|Il gatto apre un *occhio*.|The cat opens one eye.
mano|hand|Dammi la *mano*!|Give me your hand!
piede|foot|Mi fa male il *piede*.|My foot hurts.
braccio|arm|Luca ha un *braccio* rotto.|Luca has a broken arm.
gamba|leg|Il tavolo ha una *gamba* rotta.|The table has a broken leg.
cuore|heart|Il *cuore* batte forte.|The heart is beating hard.
dente|tooth|Ho un *dente* che fa male.|I have a tooth that hurts.
orecchio|ear|Il cane ha un *orecchio* nero.|The dog has one black ear.
naso|nose|Il pagliaccio ha il *naso* rosso.|The clown has a red nose.
capelli|hair|Anna ha i *capelli* lunghi.|Anna has long hair.
faccia|face|Mi lavo la *faccia*.|I wash my face.
schiena|back|Ho mal di *schiena*.|My back hurts.
malato|ill|Oggi Luca è *malato*.|Today Luca is ill.
medico|doctor|Devo andare dal *medico*.|I have to go to the doctor.
ospedale|hospital|L'*ospedale* è vicino alla stazione.|The hospital is near the station.
dolore|pain|Il *dolore* è forte.|The pain is strong.
febbre|fever|Il bambino ha la *febbre*.|The child has a fever.
stanco|tired|Luca è molto *stanco*.|Luca is very tired.
salute|health|Camminare fa bene alla *salute*.|Walking is good for your health.
# Around town|A1
negozio|shop|Il *negozio* apre alle nove.|The shop opens at nine.
mercato|market|Il *mercato* è in piazza.|The market is in the square.
stazione|station|La *stazione* è lontana.|The station is far away.
treno|train|Il *treno* è in ritardo.|The train is late.
autobus|bus|Aspetto l'*autobus* da un'ora!|I've been waiting for the bus for an hour!
aereo|plane|L'*aereo* parte a mezzogiorno.|The plane leaves at noon.
biglietto|ticket|Un *biglietto* per Firenze, per favore.|A ticket to Florence, please.
albergo|hotel|L'*albergo* è vicino al mare.|The hotel is near the sea.
chiesa|church|La *chiesa* è molto antica.|The church is very old.
museo|museum|Il *museo* è chiuso il lunedì.|The museum is closed on Mondays.
banca|bank|La *banca* chiude alle quattro.|The bank closes at four.
farmacia|pharmacy|C'è una *farmacia* qui vicino?|Is there a pharmacy near here?
ufficio|office|Il mio *ufficio* è in centro.|My office is in the centre.
parco|park|Il cane corre nel *parco*.|The dog is running in the park.
centro|centre|Andiamo in *centro* a piedi.|We're walking to the centre.
supermercato|supermarket|Il *supermercato* è aperto.|The supermarket is open.
giardino|garden|Oggi mangiamo in *giardino*.|Today we're eating in the garden.
spiaggia|beach|La *spiaggia* è piena di gente.|The beach is full of people.
aeroporto|airport|Vado all'*aeroporto* in taxi.|I'm going to the airport by taxi.
cinema|cinema|Stasera andiamo al *cinema*.|Tonight we're going to the cinema.
# Everyday words|A1
rosso|red|Il semaforo è *rosso*.|The traffic light is red.
bianco|white|Il gatto è *bianco*.|The cat is white.
nero|black|Il cane è *nero*.|The dog is black.
verde|green|L'albero è *verde*.|The tree is green.
blu|blue|Preferisco il cappello *blu*.|I prefer the blue hat.
giallo|yellow|Il limone è *giallo*.|The lemon is yellow.
presto|early; soon|Domani mi alzo *presto*.|Tomorrow I'm getting up early.
tardi|late|È *tardi*, vado a letto.|It's late, I'm going to bed.
subito|right away|Va bene, arrivo *subito*!|All right, I'm coming right away!
insieme|together|Studiamo *insieme* domani?|Shall we study together tomorrow?
forse|maybe|*Forse* domani piove.|Maybe it will rain tomorrow.
molto|very; a lot|Il film è *molto* bello.|The film is very good.
poco|little, not much|Luca parla *poco*.|Luca doesn't say much.
troppo|too; too much|Il caffè è *troppo* caldo.|The coffee is too hot.
tutto|everything; all|Va *tutto* bene?|Is everything all right?
niente|nothing|Non c'è *niente* nel frigo.|There is nothing in the fridge.
qualcosa|something|Vuoi *qualcosa* da bere?|Do you want something to drink?
qualcuno|someone|C'è *qualcuno* alla porta.|There is someone at the door.
perché|why; because|*Perché* ridi?|Why are you laughing?
quando|when|*Quando* arriva il treno?|When does the train arrive?
`, PHRASES = `
# saluti|Saluti|Hello and goodbye|a neighbour|Ciao, a presto!|Bye, see you soon!
Buonanotte!|Good night!|Sono stanca, vado a letto.|I'm tired, I'm going to bed.|good night
Buongiorno!|Good morning!|Sono le otto di mattina…|It's eight in the morning…|good morning
Buonasera!|Good evening!|Sono le sette di sera…|It's seven in the evening…|good evening
Come stai?|How are you?|Ciao, che bello vederti!|Hi, how nice to see you!|how;you are
Bene, grazie. E tu?|Fine, thanks. And you?|Come stai?|How are you?|well;thanks;and;you
Arrivederci!|Goodbye!|Allora, io vado.|Right, I'm off.|goodbye
A domani!|See you tomorrow!|Ci vediamo domani?|See you tomorrow?|until;tomorrow
Buona giornata!|Have a nice day!|Io vado al lavoro. Ciao!|I'm off to work. Bye!|good;day
# conoscersi|Conoscersi|Meeting someone|someone at a party|Piacere di conoscerti!|Nice to meet you!
Come ti chiami?|What's your name?|Ciao! Sono nuova qui.|Hi! I'm new here.|how;yourself;you call
Mi chiamo Anna.|My name is Anna.|Come ti chiami?|What's your name?|myself;I call;Anna
Piacere!|Nice to meet you!|Io mi chiamo Volpe.|My name is Fox.|pleasure
Di dove sei?|Where are you from?|Io non sono di qui.|I'm not from here.|from;where;you are
Sono di Londra.|I'm from London.|Di dove sei?|Where are you from?|I am;from;London
Abito a Milano.|I live in Milan.|E dove abiti adesso?|And where do you live now?|I live;in;Milan
Che lavoro fai?|What do you do?|Io lavoro in una libreria.|I work in a bookshop.|what;work;you do
Sto imparando l'italiano.|I'm learning Italian.|Parli molto bene!|You speak very well!|I am;learning;Italian
# bar|Al bar e al ristorante|Eating and drinking|the waiter|Ecco a te! Buon appetito.|Here you are! Enjoy.
Un tavolo per due, per favore.|A table for two, please.|Buonasera! Quante persone?|Good evening! How many people?|a;table;for;two;for;favour
Vorrei un caffè.|I'd like a coffee.|Cosa prendi?|What will you have?|I would like;a;coffee
Un'acqua naturale, per favore.|A still water, please.|E da bere?|And to drink?|a water;natural, still;for;favour
Prendo questo.|I'll have this one.|Hai deciso?|Have you decided?|I take;this one
Che cosa mi consigli?|What do you recommend?|Ecco il menù.|Here's the menu.|what;thing;to me;you recommend
È buonissimo!|It's delicious!|Com'è il tiramisù?|How is the tiramisu?|it is;very good
Il conto, per favore.|The bill, please.|Desideri altro?|Would you like anything else?|the;bill;for;favour
Posso pagare con la carta?|Can I pay by card?|Sono venti euro.|That's twenty euros.|can I;to pay;with;the;card
# negozio|In negozio|Shopping|the shop owner|Grazie a te, torna presto!|Thank you, come back soon!
Quanto costa?|How much is it?|Ti piace questa borsa?|Do you like this bag?|how much;it costs
È troppo caro.|It's too expensive.|Costa trecento euro.|It costs three hundred euros.|it is;too;expensive
Mi piace.|I like it.|Che ne dici di questo cappello?|What do you think of this hat?|to me;it pleases
Non mi piace.|I don't like it.|E questo, giallo e verde?|And this one, yellow and green?|not;to me;it pleases
Sto solo guardando, grazie.|I'm just looking, thanks.|Posso aiutarti?|Can I help you?|I am;only;looking;thanks
Posso provarlo?|Can I try it on?|È la tua taglia.|It's your size.|can I;try it on
Basta così, grazie.|That's all, thanks.|Altro?|Anything else?|enough;like this;thanks
Grazie mille!|Thanks a lot!|Ecco il tuo resto.|Here's your change.|thanks;a thousand
# giro|In giro|Finding your way|a stranger in the street|Prego! Buona passeggiata.|You're welcome! Enjoy your walk.
Scusi, dov'è la stazione?|Excuse me, where's the station?|Buongiorno! Tutto bene?|Good morning! Is everything all right?|excuse me;where is;the;station
Dov'è il bagno?|Where's the toilet?|Che cosa cerchi?|What are you looking for?|where is;the;bathroom
Come arrivo al museo?|How do I get to the museum?|Il museo? È molto bello!|The museum? It's very beautiful!|how;I arrive;at the;museum
È lontano?|Is it far?|La stazione è dopo il ponte.|The station is after the bridge.|it is;far
A destra.|On the right.|Dov'è l'uscita?|Where's the exit?|on;right
A sinistra.|On the left.|E la biglietteria?|And the ticket office?|on;left
Sempre dritto.|Straight on.|Devo girare?|Do I have to turn?|always;straight
Un biglietto per Roma, per favore.|A ticket to Rome, please.|Dove vuoi andare?|Where do you want to go?|a;ticket;for;Rome;for;favour
# capire|Quando non capisci|When you don't understand|someone who talks very fast|Va bene, adesso parlo piano!|All right, I'll speak slowly now!
Non capisco.|I don't understand.|Domani-alle-otto-davanti-al-duomo-va-bene?|Tomorrow at eight in front of the cathedral, OK?|not;I understand
Puoi ripetere?|Can you say that again?|Il-treno-parte-dal-binario-sette!|The train leaves from platform seven!|can you;repeat
Più lentamente, per favore.|More slowly, please.|Ecco-il-caffè-un-euro-e-venti-grazie!|Here's the coffee, one euro twenty, thanks!|more;slowly;for;favour
Come si dice in italiano?|How do you say it in Italian?|Cerchi una parola?|Looking for a word?|how;one;says;in;Italian
Che cosa significa?|What does it mean?|Ho tanto sonno: sbadiglio!|I'm so sleepy: I'm yawning!|what;thing;it means
Scusi!|Sorry!|Ahi! Il mio piede!|Ouch! My foot!|excuse me, sorry
Parli inglese?|Do you speak English?|Non capisci l'italiano?|Don't you understand Italian?|you speak;English
Puoi aiutarmi?|Can you help me?|C'è un problema?|Is there a problem?|can you;help me
# espressioni|Modi di dire|Everyday expressions|a friend|Perfetto! Parli come un italiano.|Perfect! You talk like an Italian.
In bocca al lupo!|Good luck!|Domani ho un esame importante…|Tomorrow I have an important exam…|in;mouth;to the;wolf
Non vedo l'ora!|I can't wait!|Sabato andiamo al mare!|On Saturday we're going to the seaside!|not;I see;the hour
Che bello!|How lovely!|Guarda: nevica!|Look: it's snowing!|how, what;beautiful
Piano piano.|Little by little.|L'italiano è difficile…|Italian is hard…|slowly;slowly
Meno male!|Thank goodness!|Ho trovato le chiavi!|I found the keys!|less;bad
Magari!|I wish! If only!|Forse vinci la lotteria!|Maybe you'll win the lottery!|if only, maybe
Ci vediamo dopo!|See you later!|Adesso vado al lavoro.|I'm off to work now.|each other;we see;later
Acqua in bocca!|Keep it secret!|Ti dico un segreto…|I'll tell you a secret…|water;in;mouth
Che peccato!|What a pity!|Il museo oggi è chiuso.|The museum is closed today.|what;sin, pity
Buon appetito!|Enjoy your meal!|Ecco la pizza!|Here's the pizza!|good;appetite
Non c'è problema.|No problem.|Scusa, sono in ritardo!|Sorry, I'm late!|not;there is;problem
Tutto a posto?|All good?|Ahi! Sono caduta…|Ouch! I fell…|everything;in;place
Un attimo!|Just a moment!|Andiamo! È tardi!|Let's go! It's late!|a;moment
Che caldo!|It's so hot!|Oggi ci sono trentotto gradi!|It's thirty-eight degrees today!|what;heat, hot
Fa freddo.|It's cold.|Perché hai la sciarpa?|Why are you wearing a scarf?|it makes;cold
Che noia!|How boring!|Il film dura quattro ore…|The film lasts four hours…|what;boredom
A presto!|See you soon!|Ciao, devo andare!|Bye, I have to go!|to, until;soon
Non lo so.|I don't know.|Dov'è la stazione?|Where's the station?|not;it;I know
Mi piace molto.|I like it a lot.|Ti piace la pizza?|Do you like pizza?|to me;it pleases;a lot
Ho tanto sonno.|I'm so sleepy.|Sono le due di notte!|It's two in the morning!|I have;so much;sleepiness
Costa un occhio della testa.|It costs an arm and a leg.|Quanto costa questa borsa?|How much is this bag?|it costs;an;eye;of the;head
Ho una fame da lupo!|I'm starving!|Hai fame?|Are you hungry?|I have;a;hunger;like a;wolf
Chi dorme non piglia pesci.|The early bird catches the worm.|Uffa, mi sono svegliato alle undici…|Ugh, I woke up at eleven…|who;sleeps;not;catches;fish
Dai, andiamo!|Come on, let's go!|Il film comincia tra cinque minuti!|The film starts in five minutes!|come on;let's go
`, STORY = `
# pizza
Costa poco.|It's cheap.|it costs;little
Attenzione!|Careful!|attention
Mi piace di più.|I like it better.|to me;it pleases;of;more
La pizza è pronta!|The pizza is ready!|the;pizza;is;ready
Lo sai?|Did you know?|it;you know
Da dove arriva?|Where does it come from?|from;where;it arrives
Voglio provare!|I want to try it!|I want;to try
Subito!|Right away!|immediately
C'è una fetta anche per me?|Is there a slice for me too?|there is;a;slice;also;for;me
È molto antico!|It's very old!|it is;very;ancient
Piace a tutti!|Everyone likes it!|it pleases;to;everyone
Ho paura!|I'm scared!|I have;fear
È una bella storia!|That's a lovely story!|it is;a;beautiful;story
Un minuto!|Just a minute!|a;minute
# animali-era-glaciale
Fa molto freddo!|It's very cold!|it makes;very;cold
Non c'è più.|It's all gone.|not;there is;any more
È troppo grande.|It's too big.|it is;too;big
Che sorpresa!|What a surprise!|what a;surprise
Tutto il giorno.|All day long.|all;the;day
Per questo!|That's why!|for;this
È molto lento.|It's very slow.|it is;very;slow
Ma no!|No, not at all!|but;no
Più grande, per favore.|A bigger one, please.|more;big;for;favour
C'è ancora latte?|Is there any milk left?|there is;still;milk
È diverso.|It's different.|it is;different
Dormo tanto.|I sleep a lot.|I sleep;a lot
È notte.|It's night-time.|it is;night
Lo stesso per me!|The same for me!|the;same;for;me
Più forte, per favore.|Louder, please.|more;strong, loud;for;favour
Quanti anni hai?|How old are you?|how many;years;you have
È facile!|It's easy!|it is;easy
# pasta
Non è vero!|That's not true!|not;it is;true
Per fortuna!|Luckily!|by;luck
Che pasta preferisci?|Which pasta do you prefer?|which;pasta;you prefer
In realtà…|Actually…|in;reality
Da tanto tempo!|For a long time now!|since;so much;time
È più facile.|It's easier.|it is;more;easy
È perfetto!|It's perfect!|it is;perfect
A volte.|Sometimes.|at;times
Sono a casa.|I'm at home.|I am;at;home
Niente di più, grazie.|Nothing more, thanks.|nothing;of;more;thanks
Quali?|Which ones?|which
Non troppo, grazie.|Not too much, thanks.|not;too much;thanks
C'è tanta gente!|It's so crowded!|there is;so much;people
Va bene!|All right!|it goes;well
# dna
Nessuno lo sa.|Nobody knows.|nobody;it;knows
Facile da ricordare!|Easy to remember!|easy;to;remember
È troppo piccolo.|It's too small.|it is;too;small
Per esempio?|For example?|for;example
Che cosa succede?|What's happening?|what;thing;it happens
Ma dove?|But where?|but;where
È vero!|That's true!|it is;true
Come lo sai?|How do you know?|how;it;you know
A che cosa serve?|What is it for?|for;what;thing;it is useful
È uguale.|It's the same.|it is;equal
Di solito, sì.|Usually, yes.|of;usual;yes
Mi fa male!|It hurts!|to me;it does;bad
Guarda!|Look!|look
Non si vede.|You can't see it.|not;one;sees
La chiave, per favore.|The key, please.|the;key;for;favour
Mi gira la testa!|My head is spinning!|to me;it turns;the;head
Uno alla volta!|One at a time!|one;at the;time
Che vuol dire?|What does that mean?|what;it wants;to say
È un'altra storia!|That's another story!|it is;another;story
Dove sono le scale?|Where are the stairs?|where;they are;the;stairs
# crispr
Sembra impossibile!|It seems impossible!|it seems;impossible
Finalmente!|At last!|finally
Come funziona?|How does it work?|how;it works
È la prima volta.|It's the first time.|it is;the;first;time
Anche io!|Me too!|also;I
Funziona!|It works!|it works
Non basta.|It's not enough.|not;it is enough
Andiamo piano.|Let's take it slowly.|let's go;slowly
È un grande problema.|It's a big problem.|it is;a;big;problem
Che strano!|How strange!|how;strange
Non trovo i miei occhiali!|I can't find my glasses!|not;I find;the;my;glasses
Facciamo una passeggiata?|Shall we go for a stroll?|we do;a;walk
Proprio lì!|Right there!|right;there
È proprio quello che voglio!|That's exactly what I want!|it is;exactly;that;which;I want
Non sempre.|Not always.|not;always
È difficile!|It's difficult!|it is;difficult
Sto male.|I feel ill.|I am, I stay;badly
È pericoloso!|It's dangerous!|it is;dangerous
Torno a casa.|I'm going home.|I return;to;home
Secondo te?|In your opinion?|according to;you
È sicuro?|Is it safe?|it is;safe
Come si fa?|How do you do it?|how;one;does
Un po'.|A little.|a;bit
Dove vuoi tu!|Wherever you like!|where;you want;you
Ho fretta!|I'm in a hurry!|I have;hurry
Dov'è l'ospedale?|Where is the hospital?|where is;the hospital
Sono d'accordo.|I agree.|I am;in agreement
Chi decide?|Who decides?|who;decides
Per tutti!|For everyone!|for;everyone
Ricordo tutto!|I remember everything!|I remember;everything
Ecco il trucco!|Here's the trick!|here is;the;trick
# crispr-chi
Non sono d'accordo.|I don't agree.|not;I am;in agreement
E tu, che cosa pensi?|And what do you think?|and;you;what;thing;you think
Per ora.|For now.|for;now
Ho un po' paura.|I'm a bit scared.|I have;a;bit;fear
Sto bene.|I'm fine.|I am, I stay;well
Non ho ancora deciso.|I haven't decided yet.|not;I have;yet;decided
Alla prossima!|See you next time!|to the;next
Che idea furba!|What a clever idea!|what a;idea;clever
Fa paura!|It's scary!|it makes;fear
Forse.|Maybe.|maybe
Non è giusto!|That's not fair!|not;it is;right, fair
Per sempre!|Forever!|for;always
È una domanda difficile.|That's a difficult question.|it is;a;question;difficult
Chi paga?|Who's paying?|who;pays
Ho la febbre.|I have a fever.|I have;the;fever
Si può?|May I?|one;can
# marchi
Ho già fame!|I'm hungry already!|I have;already;hunger
Che buon profumo!|That smells good!|what a;good;smell
Naturalmente!|Of course!|naturally
Ho bisogno di aiuto.|I need help.|I have;need;of;help
Tutti insieme!|All together!|all;together
Vai piano!|Go slowly!|go;slowly
Porta fortuna!|It brings good luck!|it brings;luck
Che rumore!|What a noise!|what a;noise
Porto gli occhiali.|I wear glasses.|I wear;the;glasses
Più tardi.|Later.|more;late
Il caffè è pronto!|The coffee is ready!|the;coffee;is;ready
C'è un caffè anche per me?|Is there a coffee for me too?|there is;a;coffee;also;for;me
È fatto a mano?|Is it handmade?|it is;made;by;hand
Quasi ogni giorno.|Almost every day.|almost;every;day
La prossima volta!|Next time!|the;next;time
È appena finito.|It has just finished.|it is;just;finished
Costa moltissimo!|It costs a fortune!|it costs;very much
Ho un'idea!|I have an idea!|I have;an idea
La domenica mattina.|On Sunday mornings.|the;Sunday;morning
Che cosa mangi a pranzo?|What do you have for lunch?|what;thing;you eat;at;lunch
Aiuto!|Help!|help
Andiamo al mare!|Let's go to the seaside!|let's go;to the;sea
Ancora una volta!|One more time!|again;one;time
Quasi sempre.|Almost always.|almost;always
Buon viaggio!|Have a good trip!|good;trip
Adesso partiamo!|We're leaving now!|now;we leave
Che gentile!|How kind!|how;kind
È il primo!|It's the first one!|it is;the;first
Non ho soldi con me.|I have no money on me.|not;I have;money;with;me
Uno o due?|One or two?|one;or;two
Che colore?|What colour?|what;colour
Dove sono i miei occhiali da sole?|Where are my sunglasses?|where;they are;the;my;glasses;for;sun
# pompei
Prendo solo il pane, grazie.|Just the bread for me, thanks.|I take;only;the;bread;thanks
Più o meno.|More or less.|more;or;less
Andiamo a vedere!|Let's go and see!|let's go;to;see
Verso mezzogiorno.|Around midday.|towards;midday
Che cosa resta?|What's left?|what;thing;it stays
Prendo il treno.|I'm taking the train.|I take;the;train
È presto!|It's early!|it is;early
Piove!|It's raining!|it rains
Fino a tardi!|Until late!|until;to;late
In fondo a destra.|At the end, on the right.|at;the end;on;right
Dall'altra parte!|On the other side!|from the other;side
Ci vediamo a mezzogiorno!|See you at midday!|each other;we see;at;midday
Senti!|Listen!|listen
È un'altra cosa.|That's something else.|it is;another;thing
Ogni anno.|Every year.|every;year
Ti aspetto!|I'll wait for you!|you;I wait for
È qui vicino?|Is it near here?|it is;here;near
Prima tu!|You first!|first;you
Cambia tutto!|It changes everything!|it changes;everything
Come noi!|Like us!|like;us
`, DAY = `
# lively
Che figata!|So cool!|what a;cool thing|Slang, among friends.
Boh!|No idea!|who knows
Mamma mia!|Oh my goodness!|mum;my
Che barba!|What a bore!|what a;beard
Figurati!|Don't mention it!|imagine
Ci sta!|Fair enough!|there;it fits
Che ne so!|How should I know!|what;of it;I know
Dai, non ci credo!|Come on, I don't believe it!|come on;not;in it;I believe
Ma va!|You're kidding!|but;go
Crepi il lupo!|Thanks for wishing me luck!|may he die;the;wolf|The answer to "In bocca al lupo!"
Non mi va.|I don't feel like it.|not;to me;it goes
Che schifo!|Yuck!|what;disgust
È acqua passata.|It's water under the bridge.|it is;water;passed
Sono al verde.|I'm broke.|I am;at the;green
Ho l'acquolina in bocca!|My mouth is watering!|I have;the little water;in;mouth
Sono a pezzi.|I'm exhausted.|I am;in;pieces
Non ne posso più!|I can't take it any more!|not;of it;I can;more
È un gioco da ragazzi.|It's child's play.|it is;a;game;for;kids
Tocca a te!|It's your turn!|it touches;to;you
Che casino!|What a mess!|what a;mess|Informal: not at work.
Facciamo due passi.|Let's go for a walk.|we do;two;steps
Facciamo quattro chiacchiere.|Let's have a chat.|we do;four;chats
Detto, fatto!|No sooner said than done!|said;done
Meglio tardi che mai.|Better late than never.|better;late;than;never
L'appetito vien mangiando.|The more you eat, the more you want.|the appetite;comes;eating
Ho un chiodo fisso.|I can't get it out of my head.|I have;a;nail;fixed
Ti voglio bene.|I care about you a lot.|to you;I want;good|For family and friends. To a partner: Ti amo.
È stato un colpo di fulmine!|It was love at first sight!|it has;been;a;stroke;of;lightning
Ho la pelle d'oca!|I've got goose bumps!|I have;the;skin;of goose
Sogni d'oro!|Sweet dreams!|dreams;of gold
Sei forte!|You're great!|you are;strong
Affare fatto!|It's a deal!|deal;done
Qua la mano!|Let's shake on it!|here;the;hand
Fuochino!|You're getting warmer!|little fire|In a guessing game. Still far away? Then it's "Acqua!" (water).
Ho una gran voglia di gelato!|I'm really craving ice cream!|I have;a;great;wish;for;ice cream
Siamo alla frutta.|We've hit rock bottom.|we are;at the;fruit
È la ciliegina sulla torta!|It's the icing on the cake!|it is;the;little cherry;on the;cake
Per un pelo!|That was close!|by;a;hair
Salute!|Bless you!|health|Also "Cheers!", with a glass in your hand.
Viva la pizza!|Long live pizza!|long live;the;pizza
Non fa una piega.|That makes perfect sense.|not;it makes;a;crease
Chi trova un amico trova un tesoro.|A good friend is worth gold.|who;finds;a;friend;finds;a;treasure
Tutto fa brodo.|Every little helps.|everything;makes;broth
Sono in alto mare.|I'm nowhere near finished.|I am;in;high;sea
Che giornata!|What a day!|what a;day
Non sto nella pelle!|I'm bursting with excitement!|not;I stay;in the;skin
Ti tengo d'occhio!|I've got my eye on you!|you;I keep;by eye
Ride bene chi ride ultimo.|He who laughs last laughs best.|laughs;well;who;laughs;last
Il mondo è piccolo!|It's a small world!|the;world;is;small
Beato te!|Lucky you!|blessed;you|To a woman: Beata te!
Su con la vita!|Cheer up!|up;with;the;life
Volere è potere.|Where there's a will, there's a way.|to want;is;to be able
Ogni promessa è debito.|A promise is a promise.|every;promise;is;debt
A tutta birra!|Full speed ahead!|at;full;beer
Non c'è due senza tre.|Good and bad things come in threes.|not;there is;two;without;three
Va a gonfie vele!|It's going brilliantly!|it goes;with;swollen;sails
Accidenti!|Darn it!|accidents
Che faccia tosta!|What a nerve!|what a;face;hard
Lascia perdere!|Forget it!|let;lose
Buonanotte al secchio!|Well, that's the end of that!|good night;to the;bucket
# funny
Sei fuori come un balcone!|You're completely crazy!|you are;out;like;a;balcony|A joke among friends.
Non rompere le scatole!|Stop bothering me!|not;break;the;boxes|Not very polite.
Che pizza!|What a drag!|what a;pizza
Sei una testa di rapa!|You're a blockhead!|you are;a;head;of;turnip|An insult: only as a joke.
Ma che cavolo dici?|What on earth are you saying?|but;what;cabbage;you say|Informal, among friends.
Hai gli occhi foderati di prosciutto!|You can't see what's right in front of you!|you have;the;eyes;lined;with;ham|Teasing, among friends.
Sei furbo come una volpe!|You're as sly as a fox!|you are;sly;as;a;fox|To a woman: Sei furba come una volpe!
Fai ridere i polli!|You're ridiculous!|you make;laugh;the;chickens|An insult: only as a joke.
Vai a quel paese!|Get lost!|go;to;that;village|Rude! Good to understand, better not to say.
Sono pieno come un uovo!|I'm stuffed!|I am;full;as;an;egg|A woman says: Sono piena come un uovo!
Non capisci un tubo!|You don't understand a thing!|not;you understand;a;pipe|Not very polite.
Dormi come un ghiro!|You sleep like a log!|you sleep;like;a;dormouse
Sei un pesce lesso!|You're so dull!|you are;a;fish;boiled|An insult: only as a joke.
Mi fai venire il latte alle ginocchia!|You bore me to tears!|to me;you make;come;the;milk;to the;knees|Not very polite.
Sei una buona forchetta!|You love your food!|you are;a;good;fork|A compliment, really.
Hai un cervello di gallina!|You're a birdbrain!|you have;a;brain;of;hen|An insult: only as a joke.
Non fare il salame!|Don't be a silly sausage!|not;do;the;salami|Teasing, among friends.
Col cavolo!|Not a chance!|with the;cabbage|Informal, among friends.
Sei lento come una lumaca!|You're as slow as a snail!|you are;slow;as;a;snail|To a woman: Sei lenta come una lumaca!
Sei un mammone!|You're a mummy's boy!|you are;a;mummy's boy|Teasing, among friends.
Hai le mani di pasta frolla!|You're a butterfingers!|you have;the;hands;of;dough;crumbly|Teasing, among friends.
Hai una faccia da schiaffi!|Your face is asking for a slap!|you have;a;face;for;slaps|An insult: only as a joke.
Parli ostrogoto?|Are you talking gibberish?|you speak;Ostrogothic|Teasing, among friends.
Vuoi la botte piena e la moglie ubriaca!|You want to have your cake and eat it!|you want;the;barrel;full;and;the;wife;drunk
Sei un rompiscatole!|You're a pain in the neck!|you are;a;box-breaker|An insult: only as a joke.
Hai la testa fra le nuvole!|You've got your head in the clouds!|you have;the;head;among;the;clouds
Non sei una cima!|You're no genius!|not;you are;a;mountain top|An insult: only as a joke.
Attaccati al tram!|Tough luck, sort it out yourself!|hold on;to the;tram|Not very polite.
Che pasticcione!|What a clumsy mess-maker!|what a;mess-maker|To a woman: Che pasticciona!
Sei brutto come la fame!|You're as ugly as sin!|you are;ugly;as;the;hunger|An insult: only as a joke. To a woman: brutta.
`, SURPRISE = `
animali-glaciali/mammut|Fa un freddo cane!|It's freezing!|It's dog cold!|it makes;a;cold;dog
pasta-pizza/napoli|Come il cacio sui maccheroni!|Just perfect!|Like cheese on macaroni!|like;the;cheese;on the;macaroni
pizza/margherita|Sei una buona forchetta!|You love your food!|You're a good fork!|you are;a;good;fork
dna/ricetta|Tale padre, tale figlio!|Like father, like son!||such;father;such;son
crispr1/memoria|Hai una memoria da elefante!|You never forget a thing!|You have an elephant's memory!|you have;a;memory;like;an elephant
crispr2/maiali|È sano come un pesce!|He's in perfect health!|He's as healthy as a fish!|he is;healthy;as;a;fish
marchi-italiani/moka|Ci prendiamo un caffè?|Shall we have a coffee?||for ourselves;we take;a;coffee
marchi-italiani/cinquecento|Chi va piano va sano e va lontano!|Slow and steady wins the race!|Who goes slowly goes safely and goes far!|who;goes;slowly;goes;safely;and;goes;far
pompei/muri|Anche i muri hanno orecchie!|Careful, somebody may be listening!|Even the walls have ears!|even;the;walls;have;ears
pompei/vesuvio|Sei un vulcano!|You're full of energy!|You're a volcano!|you are;a;volcano
`;
var CLASH = `
Buongiorno!;Buonasera!;Come stai?;Tutto a posto?;Che bello!;Piacere!;Che caldo!
Arrivederci!;A domani!;Buona giornata!;Buonanotte!;Ci vediamo dopo!;A presto!;In bocca al lupo!;Ho tanto sonno.;Grazie mille!;Non vedo l'ora!
Bene, grazie. E tu?;Ho tanto sonno.;Non lo so.;Ho una fame da lupo!
Un tavolo per due, per favore.;Vorrei un caffè.;Un'acqua naturale, per favore.;Prendo questo.;Che cosa mi consigli?;Il conto, per favore.;Basta così, grazie.;Sto solo guardando, grazie.;Grazie mille!;Posso pagare con la carta?;Posso provarlo?;Un biglietto per Roma, per favore.;Non lo so.;Un attimo!;Quanto costa?;Non c'è problema.;Ho una fame da lupo!
È buonissimo!;Mi piace.;Non mi piace.;Mi piace molto.;Che bello!;Buon appetito!;È troppo caro.;Quanto costa?;Costa un occhio della testa.;Posso provarlo?;Che noia!;Magari!
Scusi, dov'è la stazione?;Dov'è il bagno?;Come arrivo al museo?;Puoi aiutarmi?;Un biglietto per Roma, per favore.;Sto solo guardando, grazie.;Vorrei un caffè.;Non capisco.;Bene, grazie. E tu?;Di dove sei?;È lontano?
Non capisco.;Puoi ripetere?;Più lentamente, per favore.;Come si dice in italiano?;Che cosa significa?;Parli inglese?;Scusi!;Non lo so.;Piano piano.;Un attimo!;Sto imparando l'italiano.
A destra.;A sinistra.;Sempre dritto.;Non lo so.;È lontano?
Non vedo l'ora!;Che bello!;Mi piace molto.;Mi piace.;Dai, andiamo!;Un attimo!;Magari!
Che peccato!;Che noia!;Meno male!;Che caldo!;Fa freddo.;Tutto a posto?;Che bello!;Non c'è problema.
Dai, andiamo!;Un attimo!;A presto!;Scusi!;Che noia!;Ho tanto sonno.
Acqua in bocca!;Che bello!;Non capisco.
Come ti chiami?;Mi chiamo Anna.;Piacere!;Di dove sei?;Sono di Londra.;Che lavoro fai?;Abito a Milano.;Come stai?
Un minuto!;Un attimo!
Che vuol dire?;Che cosa significa?
Costa moltissimo!;È troppo caro.;Costa un occhio della testa.
Fa molto freddo!;Fa freddo.
Va bene!;Non c'è problema.;Tutto a posto?
Andiamo piano.;Vai piano!;Piano piano.;Più lentamente, per favore.
Alla prossima!;A presto!;Ci vediamo dopo!;Arrivederci!;A domani!
Ho bisogno di aiuto.;Aiuto!;Puoi aiutarmi?
Ho già fame!;Ho una fame da lupo!
Sto bene.;Bene, grazie. E tu?
`;
function groups(t){ var G = []; t.trim().split("\n").forEach(function(l){ var p = l.replace(/^# /, "").split("|"); if(l[0] === "#") G.push({ head:p, list:[] }); else G[G.length - 1].list.push(p); }); return G; }
/* the 300 words. ex = the sentence, form = the word as it stands there, cue = the English of that form */
var G = groups(WORDS).map(function(g, n){ return { n:n, name:g.head[0], level:g.head[1], words:g.list.map(function(p){ var form = /\*([^*]+)\*/.exec(p[2])[1];
  return { id:"w:" + p[0], it:p[0], en:p[1], level:g.head[1], group:n, ex:p[2].replace(/\*/g, ""), form:form, exEn:p[3], cue:p[4] || p[1] }; }) }; });
/* the order in which new words come: one of every group in turn, easy groups first. Words that look alike (pane, acqua, latte) do not come together: that mixes them up */
function turn(L){ var out = [], i, k; for(i = 0; i < 99; i++) for(k = 0; k < L.length; k++) if(L[k].words[i]) out.push(L[k].words[i]); return out; }
var ALL = turn(G.filter(function(g){ return g.level === "A1"; })).concat(turn(G.filter(function(g){ return g.level !== "A1"; })));
var W = {}; ALL.forEach(function(w){ W[w.id] = w; });
var S = groups(PHRASES).map(function(g){ var h = g.head; return { id:h[0], it:h[1], en:h[2], who:h[3], end:{ it:h[4], en:h[5] }, extra:h[0] === "espressioni",
  ph:g.list.map(function(p){ var m = p[4].split(";"); return { id:"p:" + p[0], it:p[0], en:p[1], cue:[p[2], p[3]], sit:h[0], w:p[0].split(" ").map(function(t, i){ return [t, m[i]]; }) }; }) }; });
var P = {}; S.forEach(function(s){ s.ph.forEach(function(p){ P[p.id] = p; p.clash = []; }); });
var T = {}; groups(STORY).forEach(function(g){ T[g.head[0]] = g.list.map(function(p){ var m = p[2].split(";"), i = "p:" + p[0]; if(P[i]) throw "STORY: already one of the phrases " + i;
  return P[i] = { id:i, it:p[0], en:p[1], sit:"story", clash:[], w:p[0].split(" ").map(function(t, n){ return [t, m[n]]; }) }; }); });
/* only somebody who saves a phrase of the day gets it in Practise */
var D = {}; groups(DAY).forEach(function(g){ D[g.head[0]] = g.list.map(function(p){ var m = p[2].split(";"), i = "p:" + p[0]; if(P[i]) throw "DAY: already one of the phrases " + i;
  return P[i] = { id:i, it:p[0], en:p[1], note:p[3] || "", sit:"day", clash:[], w:p[0].split(" ").map(function(t, n){ return [t, m[n]]; }) }; }); });
/* a surprise after a lesson (LLMoments): { "course/lesson": phrase }. lit = what the words say */
var U = {}; SURPRISE.trim().split("\n").forEach(function(l){ var p = l.split("|"), m = p[4].split(";"), i = "p:" + p[1];
  U[p[0]] = P[i] = P[i] || { id:i, it:p[1], en:p[2], note:"", sit:"day", clash:[], w:p[1].split(" ").map(function(t, n){ return [t, m[n]]; }) }; U[p[0]].lit = p[3]; });
/* n = the number of the day: lively, lively, funny */
function ofDay(n){ var k = Math.floor(n / 3), r = n % 3; return r === 2 ? D.funny[k % D.funny.length] : D.lively[(k * 2 + r) % D.lively.length]; }
CLASH.trim().split("\n").forEach(function(l){ var L = l.split(";").map(function(x){ return "p:" + x; }); L.forEach(function(i){ if(!P[i]) throw "CLASH: no phrase " + i; L.forEach(function(j){ if(j !== i && P[i].clash.indexOf(j) < 0) P[i].clash.push(j); }); }); });
/* GROUPS and WORDS: the common words. SITS: the situations with their phrases; the last one (extra) comes only after the others. STORY: those of the stories, per course. DAY: the phrases of the day, in no other list */
window.LLCore = { GROUPS:G, WORDS:ALL, W:W, SITS:S, P:P, STORY:T, DAY:D, SURPRISE:U, ofDay:ofDay };
})();
