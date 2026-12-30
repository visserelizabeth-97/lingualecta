/* LinguaLecta: neutral sentences for Practise and the open spots of the scenes (lessons/shared/ll-sentences.js).
   Neutral = everybody understands it, also without a lesson. Many are a bit silly on purpose: you remember those better. The joke is never the clue.
   *word* = one of the common words (ll-core.js), in its basic form, or in the form of its own sentence there (*voglio=volere*).
   Every common word stands here at least once, next to its own sentence in ll-core.js: a mistake always comes back in ANOTHER sentence. tools/check.py watches that.
   New sentence: at most 9 words, natural Italian, true or clearly a joke. Words of a course get theirs in course.js (warm: ex).
   Written 30 Dec 2026. A native speaker has not read them yet. */
(function(){
"use strict";
const LIST = `
Il gatto vuole *essere* il re della *casa*.|The cat wants to be the king of the house.
Vorrei *avere* un *orso* come *amico*.|I'd like to have a bear as a friend.
Non so *fare* la *pasta*.|I can't make pasta.
Posso *andare* in *bagno*?|Can I go to the bathroom?
Il cane vuole *venire* al *cinema*.|The dog wants to come to the cinema.
Voglio *stare* a *letto* *tutto* il *giorno*.|I want to stay in bed all day.
Non devi *dire* *niente*.|You don't have to say anything.
Voglio *sapere* la *verità*.|I want to know the truth.
*Posso=potere* *aprire* il *regalo*?|Can I open the present?
*Voglio=volere* un *caffè* *subito*!|I want a coffee right away!
*Devo=dovere* *trovare* la mia *scarpa*.|I have to find my shoe.
Il *lupo* vuole *vedere* la nonna.|The wolf wants to see Grandma.
Il mio cane non sa *parlare*.|My dog can't speak.
Non riesco a *capire* il *medico*.|I can't understand the doctor.
L'*orso* vuole *mangiare* il *pesce*.|The bear wants to eat the fish.
Voglio *bere* un *bicchiere* di *latte*.|I want to drink a glass of milk.
Un *pesce* non può *vivere* nel *deserto*.|A fish can't live in the desert.
Vuoi *prendere* l'*autobus*?|Do you want to take the bus?
Posso *arrivare* *tardi*?|Can I arrive late?
Voglio *conoscere* la tua *famiglia*.|I want to get to know your family.
*Prima* di *parlare* devi *pensare*.|Before you speak, you have to think.
Non puoi *credere* a *tutto*.|You can't believe everything.
Devo *cercare* un *lavoro* *nuovo*.|I have to look for a new job.
Non *mettere* lo *zucchero* nella *pasta*!|Don't put sugar in the pasta!
Puoi *lasciare* il cane in *giardino*.|You can leave the dog in the garden.
Devi *chiudere* il *libro* *adesso*.|You have to close the book now.
Non voglio *lavorare* di *notte*.|I don't want to work at night.
Il gatto vuole *imparare* a nuotare.|The cat wants to learn to swim.
Il *bambino* non vuole *dormire*.|The child doesn't want to sleep.
Devi *aspettare* alla *porta*.|You have to wait at the door.
Voglio *tornare* a *letto*.|I want to go back to bed.
Il gatto vuole *uscire* di nuovo.|The cat wants to go out again.
Possiamo *iniziare* senza Luca.|We can start without Luca.
Devo *finire* la *pasta* di Marco.|I have to finish Marco's pasta.
Vuoi *aiutare* il nonno in *cucina*?|Do you want to help Grandpa in the kitchen?
Puoi *portare* un *amico*.|You can bring a friend.
Devo *ricordare* il suo compleanno.|I have to remember his birthday.
Voglio *diventare* *famoso*.|I want to become famous.
Sei una *persona* *importante*.|You're an important person.
L'*uomo* ha una *borsa* *verde*.|The man has a green bag.
La *donna* ha un *vestito* *rosso*.|The woman has a red dress.
Mio *padre* dorme *sempre* in *treno*.|My father always sleeps on the train.
Mio *figlio* mangia solo *formaggio*.|My son only eats cheese.
Quanta *gente* c'è in *spiaggia*?|How many people are there at the beach?
La *città* è bella di *sera*.|The city is beautiful in the evening.
Nel mio *paese* c'è un solo *negozio*.|In my village there's only one shop.
C'è un cavallo in *strada*!|There's a horse in the street!
In *piazza* c'è un *mercato*.|There's a market in the square.
Il *mare* è *freddo* in inverno.|The sea is cold in winter.
In *montagna* il *tempo* cambia *spesso*.|In the mountains the weather often changes.
Il *fiume* è *molto* *lungo*.|The river is very long.
A *scuola* c'è un gatto.|There's a cat at school.
La *madre* di Anna è *medico*.|Anna's mother is a doctor.
Che *giorno* è *oggi*?|What day is it today?
La *mattina* il *caffè* è *necessario*.|In the morning coffee is necessary.
*Ieri* il gatto ha mangiato il mio *pranzo*.|Yesterday the cat ate my lunch.
Non ho *tempo* per la *colazione*.|I don't have time for breakfast.
Questa *settimana* mangio *sempre* *riso*.|This week I always eat rice.
Un *mese* senza cioccolato? *Mai*!|A month without chocolate? Never!
Quest'*anno* voglio una *casa* al *mare*.|This year I want a house by the sea.
Questa *volta* pago io.|This time I'm paying.
Mio *figlio* perde *spesso* il *telefono*.|My son often loses his phone.
Hai *già* fame?|Are you hungry already?
Il *bambino* dorme *ancora*.|The child is still sleeping.
*Dopo* *cena* guardiamo un film.|After dinner we watch a film.
*Domani* il *museo* è chiuso.|Tomorrow the museum is closed.
Il cane è *piccolo* ma *molto* *forte*.|The dog is small but very strong.
Il *medico* è *alto* e *giovane*.|The doctor is tall and young.
Il *tavolo* è troppo *basso*.|The table is too low.
Il mio *telefono* è *vecchio* ma *bello*.|My phone is old but beautiful.
Questo *formaggio* è *buono* ma *forte*.|This cheese is good but strong.
L'italiano è *facile*? *Quasi*!|Is Italian easy? Almost!
È *difficile* *trovare* un *bagno* qui.|It's difficult to find a bathroom here.
Il *sale* è *importante* per la *pasta*.|Salt is important for pasta.
Il mio *caffè* è *caldo*, il tuo è *freddo*.|My coffee is hot, yours is cold.
Il mio gatto è *diverso* dal tuo.|My cat is different from yours.
È il mio *primo* *giorno* di *lavoro*.|It's my first day at work.
L'*ultimo* *treno* parte a mezzanotte.|The last train leaves at midnight.
Il *letto* è *grande* come una barca.|The bed is as big as a boat.
Non riesco a *decidere*: *pasta* o *riso*?|I can't decide: pasta or rice?
Devo *riuscire* a *dormire* in *aereo*.|I have to manage to sleep on the plane.
Mi puoi *spiegare* questa *legge*?|Can you explain this law to me?
La nonna vuole *raccontare* una storia.|Grandma wants to tell a story.
Voglio *scoprire* un'*isola*.|I want to discover an island.
Vogliono *costruire* un *ponte* di *ghiaccio*.|They want to build a bridge of ice.
Voglio *creare* un gelato *nuovo*.|I want to create a new ice cream.
La *pianta* può *crescere* in *cucina*.|The plant can grow in the kitchen.
Attento, puoi *cadere* nel *fiume*!|Careful, you can fall into the river!
Voglio *ricevere* una *lettera* d'amore.|I want to receive a love letter.
Il cane vuole *seguire* l'*autobus*.|The dog wants to follow the bus.
Dobbiamo *raggiungere* la *costa*.|We have to reach the coast.
Devi *proteggere* il *naso* dal sole.|You have to protect your nose from the sun.
Può *esistere* un *lupo* *verde*?|Can a green wolf exist?
Che cosa può *accadere* *domani*?|What can happen tomorrow?
Un *orso* può *apparire* nel *parco*.|A bear can appear in the park.
La *città* vuole *sviluppare* il *centro*.|The city wants to develop the centre.
Voglio *ottenere* un buon *risultato*.|I want to get a good result.
Non posso *immaginare* la vita senza *pane*.|I can't imagine life without bread.
Non riesco a *riconoscere* quella *faccia*.|I can't recognise that face.
Il gatto ha avuto un'*idea*.|The cat has had an idea.
Qual è il *motivo* della festa?|What's the reason for the party?
Il *vino* non è la *causa*.|The wine isn't the cause.
Il mio *errore* è *piccolo*.|My mistake is small.
La torta è un *successo*!|The cake is a success!
È una *scelta* *difficile*: *mare* o *montagna*?|It's a difficult choice: sea or mountains?
Non ho *esperienza* con i bambini.|I have no experience with children.
Anna ha una grande *conoscenza* della *natura*.|Anna has a great knowledge of nature.
Ho un bel *ricordo* della *scuola*.|I have a nice memory of school.
Stanotte ho fatto un *sogno* *strano*.|Last night I had a strange dream.
C'è ancora *speranza* per la mia *pianta*.|There's still hope for my plant.
Il gatto ama la *libertà* e il *pesce*.|The cat loves freedom and fish.
*Dopo* la *guerra* arriva la *pace*.|After the war comes peace.
Ho bisogno di un *cambiamento*.|I need a change.
Il mio *scopo* è *mangiare* *tutto*.|My aim is to eat everything.
Il mio *progetto* è non *fare* *niente*.|My project is to do nothing.
C'è una *differenza* tra gatto e *lupo*.|There's a difference between a cat and a wolf.
Mia nonna ha *quasi* un *secolo*.|My grandmother is almost a century old.
In quale *epoca* vuoi *vivere*?|In which era do you want to live?
Non penso *mai* al *passato*.|I never think about the past.
Vedo il tuo *futuro* nel *caffè*.|I see your future in the coffee.
L'*inizio* del *libro* è *difficile*.|The beginning of the book is difficult.
Alla *fine* il *lupo* diventa *buono*.|In the end the wolf becomes good.
La *cultura* è *importante* come il *pane*.|Culture is as important as bread.
È una *tradizione* della mia *famiglia*.|It's a tradition in my family.
Per il gatto *dormire* è un'*arte*.|For the cat, sleeping is an art.
La *scienza* non ha paura delle domande.|Science isn't afraid of questions.
La *società* cambia ogni *anno*.|Society changes every year.
Il *governo* va in vacanza.|The government is going on holiday.
La *legge* è *importante* per la *società*.|The law is important for society.
La *popolazione* dell'*isola* cresce.|The population of the island is growing.
Ogni *cittadino* può votare.|Every citizen can vote.
Uno *straniero* cerca la *stazione*.|A foreigner is looking for the station.
In quale *regione* abiti?|Which region do you live in?
Il *fiume* è il *confine*.|The river is the border.
L'*edificio* è *antico* e *alto*.|The building is ancient and tall.
La *natura* non ha fretta.|Nature is in no hurry.
Una *foglia* è caduta nel *vino*.|A leaf fell into the wine.
Da un *seme* nasce una *pianta*.|A plant grows from a seed.
Le mucche sono nel *campo*.|The cows are in the field.
La *valle* è *verde* in primavera.|The valley is green in spring.
C'è un *insetto* nella mia *scarpa*!|There's an insect in my shoe!
La *chiesa* è sulla *roccia*.|The church is on the rock.
Questa *pietra* è *molto* *pesante*.|This stone is very heavy.
Il *clima* dell'*isola* è *caldo*.|The climate of the island is warm.
Che *temperatura* c'è in *camera*?|What's the temperature in the bedroom?
La *bicicletta* aiuta l'*ambiente*.|The bicycle helps the environment.
L'*oceano* è *profondo* e *scuro*.|The ocean is deep and dark.
Il *vulcano* dorme da un *secolo*.|The volcano has been asleep for a century.
Non è *vero*, è *falso*!|It isn't true, it's false!
Il *cinema* è *moderno*.|The cinema is modern.
È *possibile* *mangiare* la pizza a *colazione*?|Is it possible to eat pizza for breakfast?
Un ombrello è *utile* nel *deserto*?|Is an umbrella useful in the desert?
È *pericoloso* svegliare un *orso*.|It's dangerous to wake a bear.
Questo *ponte* è *sicuro*?|Is this bridge safe?
Questo fiore è *raro*.|This flower is rare.
Ho fame, *quindi* mangio.|I'm hungry, so I eat.
Il gatto ha fame, *infatti* mangia *tutto*.|The cat is hungry, in fact it's eating everything.
Luca va al *mare*, io *invece* dormo.|Luca is going to the sea; I'm sleeping instead.
Piove, ma usciamo *comunque*.|It's raining, but we're going out anyway.
Devi *bere* *almeno* un litro d'*acqua*.|You have to drink at least a litre of water.
Una *birra* per il nonno, un *latte* per me.|A beer for Grandpa, a milk for me.
Non mangio *carne*, ma mangio *pesce*.|I don't eat meat, but I eat fish.
La *frutta* è sul *tavolo*.|The fruit is on the table.
Il *bambino* non mangia la *verdura*.|The child doesn't eat vegetables.
C'è un *uovo* nella mia *borsa*!|There's an egg in my bag!
La *sedia* ha solo tre gambe.|The chair has only three legs.
Un uccello è entrato dalla *finestra*.|A bird came in through the window.
La *chiave* è sotto la *pietra*.|The key is under the stone.
La mia *macchina* parla con me.|My car talks to me.
La *bicicletta* è più veloce dell'*autobus*.|The bicycle is faster than the bus.
Con questi *soldi* compro *tutto*.|With this money I'm buying everything.
C'è un *regalo* sul *letto*.|There's a present on the bed.
Il cane è in ogni *foto*.|The dog is in every photo.
Hai una *foglia* sulla *testa*.|You have a leaf on your head.
Ho *qualcosa* nell'*occhio*.|I have something in my eye.
Ho un *libro* in ogni *mano*.|I have a book in each hand.
Il mio *piede* è più *grande* della *scarpa*.|My foot is bigger than the shoe.
Il *medico* guarda il mio *braccio*.|The doctor is looking at my arm.
Una *gamba* del *tavolo* è corta.|One leg of the table is short.
Il *cuore* non dorme *mai*.|The heart never sleeps.
Il *bambino* ha perso un *dente*.|The child has lost a tooth.
Ho dell'*acqua* nell'*orecchio*.|I have some water in my ear.
Hai un po' di gelato sul *naso*.|You have a bit of ice cream on your nose.
Mia nonna ha i *capelli* *blu*.|My grandmother has blue hair.
Un *insetto* cammina sulla mia *schiena*.|An insect is walking on my back.
Il cane è *malato* e non mangia.|The dog is ill and isn't eating.
C'è un *ospedale* vicino alla *stazione*.|There's a hospital near the station.
Ho un *dolore* alla *schiena*.|I have a pain in my back.
Con la *febbre* devi *stare* a *letto*.|With a fever you have to stay in bed.
Il lunedì mio *padre* è *sempre* *stanco*.|On Mondays my father is always tired.
La *frutta* fa bene alla *salute*.|Fruit is good for your health.
Il *negozio* vende solo cappelli.|The shop only sells hats.
L'*aereo* è in ritardo.|The plane is late.
In questo *albergo* c'è un fantasma.|There's a ghost in this hotel.
Nella *chiesa* c'è silenzio.|There's silence in the church.
La *banca* è chiusa per *pranzo*.|The bank is closed for lunch.
In *farmacia* non vendono gelati.|They don't sell ice cream at the pharmacy.
Dormo meglio in *ufficio*.|I sleep better at the office.
Al *supermercato* compro *sempre* *troppo*.|At the supermarket I always buy too much.
L'*aeroporto* è lontano dal *centro*.|The airport is far from the centre.
Il gatto *nero* dorme sul *vestito* *bianco*.|The black cat is sleeping on the white dress.
Il cielo è *blu*, il limone è *giallo*.|The sky is blue, the lemon is yellow.
*Insieme* siamo forti.|Together we are strong.
*Forse* il *lupo* ha freddo.|Maybe the wolf is cold.
Mangi *poco*, ma parli *molto*.|You eat little, but you talk a lot.
*Qualcuno* ha mangiato il mio panino!|Somebody has eaten my sandwich!
*Perché* il cane porta un cappello?|Why is the dog wearing a hat?
*Quando* arriva il *biglietto*?|When does the ticket arrive?
È *presto*, dormiamo *ancora*!|It's early, let's sleep some more!
Devi *aprire* la *finestra* di *notte*?|Do you have to open the window at night?`;

/* a sentence with *marks* → { it, en, at: { id: [where, how long] } } */
function parse(t, en, own){ const at = {}; let it = "", i = 0; t.replace(/\*([^*=]+)(?:=([^*]+))?\*/g, (m, form, base, k) => { it += t.slice(i, k); const id = own || "w:" + (base || form).toLowerCase(); at[id] = [it.length, form.length]; it += form; i = k + m.length; }); it += t.slice(i); return { it, en, at }; }
const ALL = LIST.trim().split("\n").map(l => { const p = l.split("|"); return parse(p[0], p[1]); });
window.LLSentences = { ALL, parse };
/* the meaning of the words in these sentences, and of all common words: for the words you can tap (wd in ll-parts.js). What ll-words.js has already stays as it is */
if (typeof GLOSS !== "undefined") { const add = (w, en) => { if (en && !/\s/.test(w) && !Object.prototype.hasOwnProperty.call(GLOSS, w)) GLOSS[w] = en; };
  Object.entries({"so":"I know", "devi":"you have to", "riesco":"I manage to", "nuotare":"to swim", "nonno":"grandpa", "compleanno":"birthday", "mangiato":"eaten", "pago":"I pay", "mezzanotte":"midnight", "barca":"boat", "gelato":"ice cream", "attento":"careful", "dobbiamo":"we have to", "avuto":"had", "festa":"party", "stanotte":"tonight", "penso":"I think", "abiti":"you live", "caduta":"fallen", "mucche":"cows", "primavera":"spring", "ombrello":"umbrella", "svegliare":"to wake up", "fiore":"flower", "dormo":"I sleep", "usciamo":"we go out", "litro":"litre", "entrato":"gone in", "perso":"lost", "cappelli":"hats", "ritardo":"delay", "fantasma":"ghost", "gelati":"ice creams", "meglio":"better", "limone":"lemon", "parli":"you speak", "dormiamo":"we sleep", "felice":"happy", "amici":"friends", "letti":"beds", "semaforo":"traffic light", "giornale":"newspaper", "fratello":"brother", "prendiamo":"we take", "dammi":"give me", "lontana":"far away", "gioca":"he or she plays", "chiavi":"keys", "giacca":"jacket", "rotto":"broken", "aspetto":"I wait", "valigia":"suitcase", "apro":"I open", "batte":"beats", "alzo":"I lift, I get up", "figlia":"daughter", "molta":"a lot of", "pagliaccio":"clown", "studiamo":"we study", "esercizio":"exercise", "leggo":"I read", "chiude":"closes", "lavo":"I wash", "mal":"pain", "estate":"summer", "aperto":"open", "preparo":"I prepare", "scrivo":"I write", "taxi":"taxi", "ridi":"you laugh", "vuoto":"empty", "camminare":"to walk", "viviamo":"we live", "moderna":"modern", "conosce":"knows", "cade":"falls", "passaporto":"passport", "interessa":"interests", "spiagge":"beaches", "dovete":"you have to", "dimmi":"tell me", "draghi":"dragons", "tasse":"taxes", "toscana":"Tuscany", "esco":"I go out", "scena":"scene", "piani":"floors, plans", "dormi":"you sleep", "banana":"banana", "bambina":"little girl", "giocano":"they play", "tetto":"roof", "chiese":"churches, he or she asked", "simpatici":"nice", "caro":"dear, expensive", "sorella":"sister", "strette":"narrow", "stanchi":"tired", "corrono":"they run", "abito":"I live", "abita":"he or she lives", "weekend":"weekend", "nato":"born", "orologio":"clock, watch", "neri":"black", "grigi":"grey", "biondi":"blond", "rossi":"red", "castani":"brown", "corti":"short", "lunghi":"long", "capelli":"hair", "occhiali":"glasses"}).forEach(([w, en]) => add(w, en));
  window.LLCore.WORDS.forEach(w => { add(w.form.toLowerCase(), w.cue); add(window.LLKnow.bare(w.it), w.en); }); }
})();
