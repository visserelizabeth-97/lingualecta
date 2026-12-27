/* The dictionary: every Italian word the app can explain. One word per line: form|lemma|meaning|kind. */
(function(LLAPP){
function ie(e){return Object.fromEntries(e.trim().split(`
`).filter(a=>a.trim()&&!a.startsWith("//")).map(a=>a.trim().split("|")).map(([a,i,t,o,n,r])=>[a,{lemma:i==="="?a.replace(/@.*$/,""):i,en:t,pos:o,infl:n||void 0,role:r||void 0}]))}
var C_=`
a|=|to, at, in|prep
a.c.|avanti Cristo|BC (before Christ)|abbr
abbandonato|abbandonare|abandoned|v pp m s
abbia|avere|has, have|v cong pres 3s
abbiano|avere|have|v cong pres 3p
abilit\xE0|=|skill|n f s
abita|abitare|lives|v pres 3s
abitavano|abitare|lived|v impf 3p
abiti|abito|clothes, garments|n m pl
accett\xF2|accettare|accepted|v pr 3s
accompagnava|accompagnare|accompanied|v impf 3s
accordo|=|agreement (d'accordo = in agreement)|n m s
acqua|=|water|n f s
acquedotti|acquedotto|aqueducts|n m pl
ad|a|to, at (before a vowel)|prep
adamo|Adamo|Adam|propn
adatti|adatto|suitable, right|adj m pl
addormenta|addormentarsi|falls asleep (si addormenta)|v pres 3s
adoravano|adorare|adored|v impf 3p
adulti|adulto|adults, grown-up|n m pl
aerea|aereo|aerial|adj f s
affari|affare|business deals|n m pl
affatto|=|at all (non... affatto)|adv
affianc\xF2|affiancare|put alongside, paired with|v pr 3s
affidasse|affidare|entrusted|v congimpf 3s
affitto|=|rent|n m s
affondata|affondare|sunk|v pp f s
affreschi|affresco|frescoes|n m pl
affrettati|affrettarsi|hurry!|v imp 2s
africa|Africa|Africa|propn
aggiunse|aggiungere|added|v pr 3s
agli|a + gli|to the, at the|prep+art m pl
agostin|Agostin|Agostin (Venetian for Agostino)|propn
agosto|=|August|n m s
ai|a + i|to the, at the|prep+art m pl
aiutanti|aiutante|assistants|n m pl
aiuto|=|help|n m s
al|a + il|to the, at the|prep+art m s
alba|=|dawn|n f s
albergaccio|Albergaccio|the Albergaccio (Machiavelli's farmhouse)|propn
alcune|alcuno|some|det f pl
alcuni|alcuno|some, a few; some people|det m pl
aldo|Aldo|Aldus (Manutius)|propn
all'|a + l'|to the, at the|prep+art s
alla|a + la|to the, at the|prep+art f s
allatt\xF2|allattare|suckled, nursed|v pr 3s
alle|a + le|to the, at the|prep+art f pl
allenano|allenarsi|exercise, train (si allenano)|v pres 3p
allo|a + lo|to the, at the|prep+art m s
allora|=|then, at that time|adv
alpi|Alpi|the Alps|propn
altare|=|altar|n m s
alti|alto|high, tall|adj m pl
alto|=|high, tall (in alto = up high)|adj m s
altra|altro|other, another|adj f s
altre|altro|other|adj f pl
altri|altro|other; others|adj m pl
altro|=|other|adj m s
alza|alzare|raise, lift!|v imp 2s
ama|amare|loves|v pres 3s
amato|amare|loved|v pp m s
amava|amare|loved|v impf 3s
ambasciatore|=|ambassador|n m s
ambizioso|=|ambitious|adj m s
amboise|Amboise|Amboise (town in France)|propn
america|America|America|propn
amici|amico|friends|n m pl
amico|=|friend|n m s
amicus|=|friend (Latin)|n m s: Latin
amilcare|Amilcare|Hamilcar (Hannibal's father)|propn
ammiravano|ammirare|admired|v impf 3p
amore|=|love|n m s
ampio|=|wide, broad|adj m s
amulio|Amulio|Amulius|propn
anatomia|=|anatomy|n f s
anche|=|also, too, even|adv
ancora|=|still, yet, again|adv
andarci|andare + ci|to go there|v inf
andarono|andare|went (andarono perduti = were lost)|v pr 3p
andarsene|andarsene|to go away, leave|v inf
andati|andare|gone|v pp m pl
andato|andare|gone|v pp m s
andava|andare|went, used to go|v impf 3s
andrai|andare|you will go|v fut 2s
anfiteatro|=|amphitheatre|n m s
animali|animale|animals|n m pl
animazione|=|animation|n f s
anni|anno|years|n m pl
annibale|Annibale|Hannibal|propn
anno|=|year|n m s
antica|antico|ancient, old|adj f s
antiche|antico|ancient|adj f pl
antichi|antico|ancient; the ancients|adj m pl
antichit\xE0|=|antiquity|n f s
antico|=|ancient, old|adj m s
antonio|Antonio|Antony|propn
anziani|anziano|elderly, older|adj m pl
aperto|aprire|open (a cielo aperto = open-air)|adj m s
apertura|=|opening|n f s
apparire|=|to appear, look|v inf
apparteneva|appartenere|belonged|v impf 3s
appartenga|appartenere|belongs|v cong pres 3s
appese|appendere|hung (up)|v pr 3s
appia|Appia|Appian (Via Appia)|propn
appoggio|=|support, backing|n m s
approvato|approvare|approved|v pp m s
appunti|appunto|notes|n m pl
aprile|=|April|n m s
aprilo|aprire + lo|open it!|v imp 2s
aqua|=|water (Latin)|n f s: Latin
ara|=|altar (Latin)|n f s: Latin
arabo|=|Arabic|n m s
archeologi|archeologo|archaeologists|n m pl
archi|arco|arches|n m pl
arco|=|bow; arch|n m s
arena|=|arena|n f s
armato|armare|armed (carro armato = tank)|adj m s
armature|armatura|wooden frameworks (centring)|n f pl
arrende|arrendersi|surrenders (si arrende)|v pres 3s
arriva|arrivare|arrives|v pres 3s
arrivassero|arrivare|reached, arrived|v congimpf 3p
arrivata|arrivare|arrived|v pp f s
arrivino|arrivare|arrive|v cong pres 3p
arriv\xF2|arrivare|arrived|v pr 3s
arrogante|=|arrogant|adj s
arte|=|art; guild|n f s
artificiale|=|artificial|adj s
artigiano|=|craftsman|n m s
artisti|artista|artists|n m pl
ascensori|ascensore|lifts, elevators|n m pl
ascolta|ascoltare|listen (to)!|v imp 2s
ascolterebbe|ascoltare|would listen to|v cond 3s
aspettare|=|to wait (for)|v inf
aspettava|aspettare|was waiting for|v impf 3s
atrio|=|atrium, hall|n m s
attaccarono|attaccare|attacked|v pr 3p
attacco|=|attack|n m s
attenzione|=|attention; careful!|n f s
attimo|=|instant, moment|n m s
attraversa|attraversare|crosses|v pres 3s
attraversato|attraversare|crossed|v pp m s
attraverso|=|across, through|prep
attravers\xF2|attraversare|crossed|v pr 3s
augusto|Augusto|Augustus|propn
augustolo|Augustolo|Augustulus|propn
aurea|=|golden (Latin: Domus Aurea)|adj f s: Latin
autobus|=|bus|n m
autori|autore|authors|n m pl
autunno|=|autumn|n m s
avere|=|to have|v inf
avesse|avere|had|v congimpf 3s
aveste|avere|you had|v congimpf 2p
aveva|avere|had|v impf 3s
avevano|avere|had|v impf 3p
avrebbe|avere|would have|v cond 3s
avrebbero|avere|would have|v cond 3p
avremmo|avere|we would have|v cond 1p
avreste|avere|you would have|v cond 2p
avuto|avere|had|v pp m s
avvenuta|avvenire|happened, which occurred|v pp f s
azio|Azio|Actium|propn
azioni|azione|actions|n f pl
azzurro|=|blue, sky-blue|adj m s
bagnate|bagnato|wet|adj f pl
bagno|=|bath (fare il bagno = to bathe)|n m s
bambini|bambino|children, babies|n m pl
bambino|=|child (da bambino = as a child)|n m s
banche|banca|banks; banking|n f pl
banchieri|banchiere|bankers|n m pl
band\xEC|bandire|announced (a competition)|v pr 3s
barche|barca|boats|n f pl
basalto|=|basalt|n m s
basano|basarsi|are based (si basano)|v pres 3p
basava|basarsi|was based (si basava)|v impf 3s
bastati|bastare|been enough|v pp m pl
battaglia|=|battle|n f s
battaglie|battaglia|battles|n f pl
battistero|=|baptistery|n m s
bella|bello|beautiful|adj f s
bellezza|=|beauty|n f s
bellissimi|bello|very beautiful|adj m pl sup
bello|=|beautiful, handsome|adj m s
belve|belva|wild beasts|n f pl
bene|=|well|adv
biografo|=|biographer|n m s
bordi|bordo|edges|n m pl
bosco|=|wood, woods|n m s
bottega|=|workshop, shop|n f s
botteghe|bottega|workshops|n f pl
botticelli|Botticelli|Botticelli|propn
bramante|Bramante|Bramante (architect)|propn
bravissimi|bravo|extremely skilled|adj m pl sup
brindisi|Brindisi|Brindisi (port in Apulia)|propn
bruciare|=|to burn|v inf
bruciato|bruciare|burned|v pp m s
brunelleschi|Brunelleschi|Brunelleschi|propn
brute|Brutus|Brutus (Latin, addressing him)|propn: Latin
bruto|Bruto|Brutus|propn
buco|=|hole|n m s
bui|buio|dark|adj m pl
buon|buono|good|adj m s
buona|buono|good|adj f s
buono|=|good|adj m s
butta|buttare|throws|v pres 3s
buttano|buttare|throw|v pres 3p
buttare|=|to throw (buttare gi\xF9 = to throw down)|v inf
c'|ci|there (c'\xE8 = there is, c'era = there was)|part
cacce|caccia|hunts|n f pl
cacciato|cacciare|driven out|v pp m s
cacci\xF2|cacciare|drove out|v pr 3s
cadaveri|cadavere|corpses|n m pl
cadono|cadere|fall|v pres 3p
caduta|=|fall|n f s
calchi|calco|casts (plaster)|n m pl
calcola|calcolare|is estimated (si calcola)|v pres 3s
calda|caldo|hot, warm|adj f s
caldo|=|hot; heat (fa caldo = it's hot)|adj m s
calendario|=|calendar|n m s
calma|=|calm (con calma = calmly)|n f s
cambi\xF2|cambiare|changed|v pr 3s
cammina|camminare|walk!|v imp 2s
cammineremo|camminare|we will walk|v fut 1p
campagna|=|countryside|n f s
campo|=|square (in Venice); field|n m s
canal|canale|canal (Canal Grande)|n m s
canale|=|channel, canal|n m s
canne|Canne|Cannae|propn
cantiere|=|building site|n m s
capirebbe|capire|would understand|v cond 3s
capisce|capire|understands (si capisce = you understand)|v pres 3s
capitale|=|capital|n f s
capito|capire|understood, worked out|v pp m s
capolavoro|=|masterpiece|n m s
cappella|=|chapel|n f s
cappello|=|hat|n m s
carattere|=|typeface; character|n m s
carica|=|office (in carica = in office)|n f s
cariche|carico|loaded, laden|adj f pl
carro|=|cart (carro armato = tank)|n m s
cartagine|Cartagine|Carthage|propn
carte|carta|playing cards; papers|n f pl
cartello|=|sign, notice|n m s
casa|=|house, home|n f s
case|casa|houses, homes|n f pl
caso|=|chance (non a caso = not by chance)|n m s
cattedrali|cattedrale|cathedrals|n f pl
catturare|=|to capture|v inf
cava|=|quarry|n f s
cavaliere|=|knight|n m s
ce|ci|to us (before lo, la, ne)|pron
cedette|cedere|gave in|v pr 3s
cemento|=|concrete|n m s
cena|=|dinner|n f s
cenere|=|ash|n f s
centimetri|centimetro|centimetres|n m pl
cento|=|a hundred|num
centro|=|centre|n m s
cercavano|cercare|looked for|v impf 3p
certezza|=|certainty|n f s
certo|=|certain; of course|adj m s
cesare|Cesare|Caesar|propn
cesta|=|basket|n f s
che|=|that, who, which; than; what|conj
chi|=|who; whoever, those who|pron
chiama|chiamare|calls (si chiama = is called)|v pres 3s
chiamava|chiamare|called|v impf 3s
chiamavano|chiamare|called|v impf 3p
chiamiamo|chiamare|we call|v pres 1p
chiam\xF2|chiamare|called, summoned|v pr 3s
chiede|chiedere|asks|v pres 3s
chiedono|chiedere|ask|v pres 3p
chiese|chiedere|asked|v pr 3s
chiesero|chiedere|asked for, demanded|v pr 3p
chilometri|chilometro|kilometres|n m pl
chilometro|=|kilometre|n m s
chiss\xE0|=|who knows|adv
chiunque|=|whoever, anyone who|pron
chiusa|chiudere|closed|v pp f s
ci|=|there; us, to us; about it|pron
cibi|cibo|foods|n m pl
cicerone|Cicerone|Cicero|propn
cielo|=|sky; heaven|n m s
cinquantamila|=|fifty thousand|num
cinquecento|=|five hundred; the 1500s (il Cinquecento)|num
cio\xE8|=|that is, namely|adv
citt\xE0|=|city, town|n f
civile|=|civil|adj s
classe|=|class|n f s
cleopatra|Cleopatra|Cleopatra|propn
clienti|cliente|clients|n m pl
codici|codice|codes (of law)|n m pl
colle|=|hill|n m s
colli|colle|hills|n m pl
colombo|Colombo|Columbus|propn
colonna|=|column|n f s
colori|colore|colours, pigments|n m pl
colosseo|Colosseo|the Colosseum|propn
colpi|colpo|blows|n m pl
com'|come|how, as (before \xE8)|adv
comandante|=|commander|n m s
comando|=|command|n m s
combattevano|combattere|fought|v impf 3p
combattono|combattere|fight|v pres 3p
combattuto|combattere|fought|v pp m s
come|=|how; like, as|adv
cominci|cominciare|begins|v cong pres 3s
comincia|cominciare|begins|v pres 3s
cominciata|cominciare|begun|v pp f s
cominci\xF2|cominciare|began (si cominci\xF2 = people began)|v pr 3s
commissionato|commissionare|commissioned|v pp m s
completato|completare|completed|v pp m s
composto|comporre|composed, written|v pp m s
compravano|comprare|were bought (si compravano)|v impf 3p
comprensibile|=|understandable|adj s
computer|=|computer|n m
con|=|with|prep
conchiglia|=|shell|n f s
concludevano|concludere|were closed (deals)|v impf 3p
concorso|=|competition|n m s
confermi|confermare|confirms|v cong pres 3s
congiura|=|conspiracy, plot|n f s
congiurati|congiurato|conspirators|n m pl
conobbe|conoscere|met, got to know|v pr 3s
conosceva|conoscere|knew|v impf 3s
conquistare|=|to conquer, win|v inf
conquistato|conquistare|conquered|v pp m s
consegnare|=|to hand over|v inf
consegn\xF2|consegnare|handed over|v pr 3s
considera|considerare|considers|v pres 3s
considerandola|considerare + la|considering it|v ger
considerata|considerare|considered|v pp f s
considerate|considerare|considered|v pp f pl
considerava|considerare|considered|v impf 3s
consideravano|considerare|considered|v impf 3p
consigli|consiglio|pieces of advice|n m pl
consiglio|=|advice; I advise (ti consiglio)|n m s
consoli|console|consuls|n m pl
contemporanei|contemporaneo|contemporaries|n m pl
contenere|=|to hold, contain|v inf
continua|continuare|continues|v pres 3s
continuando|continuare|continuing|v ger
contro|=|against|prep
controllare|=|to check, supervise|v inf
controllava|controllare|controlled|v impf 3s
controvoglia|=|reluctantly|adv
convento|=|convent, monastery|n m s
convincerli|convincere + li|to convince them|v inf
convinti|convinto|convinced|adj m pl
coperte|coprire|covered|v pp f pl
coperto|coprire|covered|v pp m s
copie|copia|copies|n f pl
coppia|=|pair|n f s
coprirla|coprire + la|to cover it|v inf
coraggiosi|coraggioso|brave|adj m pl
corpo|=|body|n m s
corridoi|corridoio|corridors|n m pl
corsivo|=|italics|n m s
corte|=|court|n f s
corti|corte|courts|n f pl
cortile|=|courtyard|n m s
cosa|=|thing; what (che cosa)|n f s
cose|cosa|things|n f pl
costantinopoli|Costantinopoli|Constantinople|propn
costavano|costare|cost|v impf 3p
costosi|costoso|expensive|adj m pl
costruire|=|to build|v inf
costruita|costruire|built|v pp f s
costruite|costruire|built|v pp f pl
costruiti|costruire|built|v pp m pl
costruito|costruire|built|v pp m s
costruttori|costruttore|builders|n m pl
costruzione|=|construction|n f s
cos\xEC|=|so, thus, like this|adv
creato|creare|created|v pp m s
creazione|=|creation|n f s
crebbe|crescere|raised, brought up|v pr 3s
crede|credere|believes|v pres 3s
credere|=|to believe|v inf
credono|credere|believe|v pres 3p
cresciuti|crescere|grown up|v pp m pl
crocifiggere|=|to crucify|v inf
crollata|crollare|collapsed|v pp f s
crudele|=|cruel|adj s
cucinava|cucinare|people cooked (si cucinava)|v impf 3s
cugino|=|cousin|n m s
cui|=|which, whom (after a preposition)|rel
cultura|=|culture|n f s
cupa|cupo|dark, gloomy|adj f s
cupola|=|dome|n f s
cupole|cupola|domes|n f pl
curiali|curiale|courtly|adj pl
curiosit\xE0|=|curiosity|n f
d'|di|of (before a vowel)|prep
d.c.|dopo Cristo|AD (after Christ)|abbr
da|=|from, by; since; at (someone's)|prep
dado|=|die (dice)|n m s
dagli|da + gli|from the, by the|prep+art m pl
dai|da + i|from the, by the|prep+art m pl
dal|da + il|from the, by the; since|prep+art m s
dall'|da + l'|from the, by the|prep+art s
dalla|da + la|from the, by the|prep+art f s
daniele|Daniele|Daniele (da Volterra)|propn
dante|Dante|Dante (Alighieri)|propn
dato|dare|given|v pp m s
davanti|=|in front, before|adv
davvero|=|really, actually|adv
de|=|on, about (Latin)|prep: Latin
de'|dei|of the (old form, in names: de' Medici)|prep+art m pl
dea|=|goddess|n f s
debba|dovere|must, has to|v cong pres 3s
debitori|debitore|debtors|n m pl
debole|=|weak|adj s
decine|decina|tens (decine di = dozens of)|n f pl
decisero|decidere|decided|v pr 3p
decisiva|decisivo|decisive|adj f s
decorate|decorare|decorated|v pp f pl
dedicarlo|dedicare + lo|to dedicate it|v inf
dedicati|dedicare|dedicated|v pp m pl
dedicato|dedicare|dedicated|v pp m s
dedic\xF2|dedicare|dedicated|v pr 3s
defin\xEC|definire|called, defined|v pr 3s
deformato|deformare|deformed, bent out of shape|v pp m s
degli|di + gli|of the|prep+art m pl
degne|degno|worthy|adj f pl
dei|di + i|of the; some|prep+art m pl
del|di + il|of the|prep+art m s
delfino|=|dolphin|n m s
delicatamente|=|gently|adv
dell'|di + l'|of the|prep+art s
della|di + la|of the|prep+art f s
delle|di + le|of the; some|prep+art f pl
deluso|=|disappointed|adj m s
denaro|=|money|n m s
dentro|=|inside|prep
descrisse|descrivere|described|v pr 3s
descrivere|=|to describe|v inf
desiderasse|desiderare|wished, wanted|v congimpf 3s
desiderava|desiderare|wished, wanted|v impf 3s
desse|dare|gave|v congimpf 3s
destra|=|right (side)|n f s
dettagli|dettaglio|details|n m pl
detto|dire|said|v pp m s
deve|dovere|must, has to|v pres 3s
di|=|of; from; than; about|prep
diametro|=|diameter|n m s
dice|dire|says (si dice = people say)|v pres 3s
dicembre|=|December|n m s
diceva|dire|said, used to say|v impf 3s
diciassette|=|seventeen|num
diciotto|=|eighteen|num
diede|dare|gave|v pr 3s
dietro|=|behind|prep
difficile|=|difficult|adj s
diffusa|diffuso|widespread|adj f s
dimenticare|=|to forget|v inf
dimenticati|dimenticare|forgotten|v pp m pl
dimostrare|=|to show, prove|v inf
dio|=|god; God|n m s
dipende|dipendere|it depends|v pres 3s
dipendevano|dipendere|depended|v impf 3p
dipingendo|dipingere|painting|v ger
dipingere|=|to paint|v inf
dipingeva|dipingere|people painted (si dipingeva)|v impf 3s
dipinse|dipingere|painted|v pr 3s
dipinto|dipingere|painted|v pp m s
diplomatica|diplomatico|diplomatic|adj f s
diplomazia|=|diplomacy|n f s
dire|=|to say|v inf
diritti|diritto|rights|n m pl
diritto|=|law (as a system); right|n m s
discuteva|discutere|people debated (si discuteva)|v impf 3s
discutevano|discutere|discussed, debated|v impf 3p
discutono|discutere|argue, debate|v pres 3p
disegnato|disegnare|drawn, designed|v pp m s
disegni|disegno|drawings|n m pl
disegn\xF2|disegnare|drew|v pr 3s
disposti|disporre|laid out, arranged|v pp m pl
disse|dire|said|v pr 3s
distrutto|distruggere|destroyed|v pp m s
dita|dito|fingers|n f pl
dittatore|=|dictator|n m s
divenne|divenire|became|v pr 3s
diventa|diventare|becomes|v pres 3s
diventare|=|to become|v inf
diventata|diventare|become|v pp f s
diventati|diventare|having become (diventati adulti = once grown up)|v pp m pl
diventato|diventare|become|v pp m s
diventi|diventare|becomes|v cong pres 3s
diverse|diverso|different|adj f pl
diverte|divertirsi|has fun (si diverte)|v pres 3s
dobbiamo|dovere|we must, we owe|v pres 1p
documenti|documento|documents|n m pl
documento|=|document|n m s
dodici|=|twelve|num
doman|domani|tomorrow (poetic)|adv
domandare|=|to ask|v inf
domani|=|tomorrow|adv
domin\xF2|dominare|dominated|v pr 3s
domus|=|town house (Latin)|n f: Latin
donna|=|woman|n f s
donne|donna|women|n f pl
dopo|=|after; later|prep
dorate|dorato|gilded, golden|adj f pl
dove|=|where|adv
doveva|dovere|was to, had to|v impf 3s
dovrebbe|dovere|should, ought to|v cond 3s
dovuto|dovere|had to|v pp m s
dritte|dritto|straight|adj f pl
dritto|=|straight, upright|adj m s
due|=|two|num
duemila|=|two thousand|num
duomo|=|cathedral|n m s
dura|durare|lasts|v pres 3s
durante|=|during|prep
duravano|durare|lasted|v impf 3p
durer\xE0|durare|will last|v fut 3s
d\xE0|dare|gives|v pres 3s
e|=|and|conj
ebbe|avere|had|v pr 3s
ed|e|and (before a vowel)|conj
efficace|=|effective|adj s
egitto|Egitto|Egypt|propn
elefanti|elefante|elephants|n m pl
elenc\xF2|elencare|listed|v pr 3s
eletti|eleggere|elected|v pp m pl
eliminarlo|eliminare + lo|to eliminate him|v inf
enorme|=|huge|adj s
enormi|enorme|huge|adj pl
entra|entrare|go in, enter!|v imp 2s
entrambe|entrambi|both|pron f pl
entrare|=|to enter, go in|v inf
entrasse|entrare|came in|v congimpf 3s
entrava|entrare|was entering, used to enter|v impf 3s
entravano|entrare|came in|v impf 3p
entreremo|entrare|we will go in|v fut 1p
episodio|=|episode|n m s
epoca|=|era, age, time|n f s
eppure|=|and yet|conj
equilibrio|=|balance|n m s
era|essere|was|v impf 3s
erano|essere|were|v impf 3p
erede|=|heir|n m s
eredit\xE0|=|legacy, inheritance|n f
eroe|=|hero|n m s
eruzione|=|eruption|n f s
esce|uscire|comes out, rises|v pres 3s
esempio|=|example (per esempio = for example)|n m s
eserciti|esercito|armies|n m pl
esercito|=|army|n m s
esilio|=|exile|n m s
esiste|esistere|exists|v pres 3s
esistono|esistere|exist|v pres 3p
esitato|esitare|hesitated|v pp m s
esitava|esitare|hesitated|v impf 3s
esotici|esotico|exotic|adj m pl
esperti|esperto|experts|n m pl
esser|essere|to be (poetic short form)|v inf
essere|=|to be|v inf
et|=|and (Latin)|conj: Latin
eterna|eterno|eternal|adj f s
eterno|=|eternal|adj m s
et\xE0|=|age|n f
europa|Europa|Europe|propn
europea|europeo|European|adj f s
facendo|fare|doing, making|v ger
facessero|fare|made, did|v congimpf 3p
faceva|fare|did, made (faceva caldo = it was hot)|v impf 3s
fallisse|fallire|failed|v congimpf 3s
fal\xF2|=|bonfire|n m
famiglia|=|family|n f s
famiglie|famiglia|families|n f pl
famosa|famoso|famous|adj f s
famosi|famoso|famous|adj m pl
famoso|=|famous|adj m s
fango|=|mud|n m s
far|fare|to make (short form)|v inf
farla|fare + la|to make it/her|v inf
farlo|fare + lo|to make it/him (farlo buttare = have him thrown)|v inf
far\xE0|fare|will do (far\xE0 caldo = it will be hot)|v fut 3s
far\xF2|fare|I will make, I'll have (done)|v fut 1s
fast|=|fast (English: fast food)|adj: English
fatica|=|effort, strain|n f s
fatto|fare|done, made|v pp m s
fauno|=|faun|n m s
faustolo|Faustolo|Faustulus|propn
fece|fare|made, did (fece uccidere = had killed)|v pr 3s
fedeli|fedele|loyal|adj pl
felici|felice|happy|adj pl
femminile|=|female, feminine|adj s
ferito|=|wounded|adj m s
fermati|fermarsi|stop!|v imp 2s
fermato|fermare|stopped|v pp m s
fermava|fermarsi|stopped (si fermava)|v impf 3s
fermentato|=|fermented|adj m s
ferm\xF2|fermarsi|stopped (si ferm\xF2)|v pr 3s
festina|=|hurry (Latin)|v imp 2s: Latin
`;
var S_=`
figli|figlio|sons, children|n m pl
figlio|=|son|n m s
figure|figura|figures|n f pl
filippo|Filippo|Filippo, Philip|propn
filosofia|=|philosophy|n f s
filosofico|=|philosophical|adj m s
fine|=|end (la fine); aim (il fine)|n s
finisce|finire|ends|v pres 3s
finisse|finire|finished|v congimpf 3s
finita|finire|finished|v pp f s
finito|finire|finished|v pp m s
fino|=|until, as far as (fino a)|prep
finse|fingere|pretended|v pr 3s
fin\xEC|finire|ended|v pr 3s
fiorentini|fiorentino|Florentines|n m pl
fiorito|=|flowered, flowery|adj m s
firenze|Firenze|Florence|propn
fiume|=|river|n m s
flavio|Flavio|Flavian|propn
flotta|=|fleet|n f s
folla|=|crowd|n f s
fondare|=|to found|v inf
fondatore|=|founder|n m s
fontana|=|fountain|n f s
fonte|=|source|n f s
fonti|fonte|sources|n f pl
food|=|food (English: fast food)|n: English
fori|foro|forums; holes|n m pl
formato|=|format, size|n m s
forni|forno|ovens|n m pl
forse|=|perhaps, maybe|adv
forte|=|strong|adj s
forti|forte|strong|adj pl
fortuna|=|luck (per fortuna = luckily)|n f s
fosse|essere|was, were|v congimpf 3s
fossero|essere|were|v congimpf 3p
fossi|essere|were (se fossi = if you were)|v congimpf 2s
francesco|Francesco|Francesco|propn
francese|=|French|n m s
francia|Francia|France|propn
frase|=|sentence, phrase|n f s
frate|=|friar|n m s
fratelli|fratello|brothers|n m pl
fratello|=|brother|n m s
fredda|freddo|cold|adj f s
freddo|=|cold|n m s
fresca|fresco|fresh, cool|adj f s
fretta|=|hurry (in fretta = quickly)|n f s
fu|essere|was|v pr 3s
fuggire|=|to escape, flee|v inf
fugg\xEC|fuggire|fled|v pr 3s
funzionato|funzionare|worked|v pp m s
funzionava|funzionare|worked, functioned|v impf 3s
furono|essere|were|v pr 3p
gabbia|=|cage|n f s
gaio|Gaio|Gaius|propn
gallia|Gallia|Gaul|propn
garum|=|garum, fish sauce (Latin)|n m: Latin
gas|=|gas, gases|n m
gemelli|gemello|twins|n m pl
generale|=|general|n m s
generoso|=|generous, kind|adj m s
genio|=|genius|n m s
gennaio|=|January|n m s
gente|=|people|n f s
gerusalemme|Gerusalemme|Jerusalem|propn
gettarli|gettare + li|to throw them|v inf
ghiberti|Ghiberti|Ghiberti|propn
ghiri|ghiro|dormice|n m pl
giocava|giocare|played (si giocava = people played)|v impf 3s
giochi|gioco|games|n m pl
gioconda|Gioconda|the Mona Lisa (La Gioconda)|propn
giornata|=|day (its duration)|n f s
giorni|giorno|days|n m pl
giorno|=|day|n m s
giovane|=|young|adj s
giovinezza|=|youth|n f s
giro|=|turn (prendere in giro = to make fun of)|n m s
girolamo|Girolamo|Girolamo, Jerome|propn
giudici|giudice|judges|n m pl
giudizio|=|judgement, verdict|n m s
giuliano|Giuliano|Giuliano|propn
giulio|Giulio|Julius|propn
giunio|Giunio|Junius|propn
giurato|giurare|sworn|v pp m s
giustifica|giustificare|justifies|v pres 3s
giustizia|=|justice|n f s
gi\xE0|=|already|adv
gi\xF9|=|down|adv
gladiatori|gladiatore|gladiators|n m pl
gli|=|the (masc. pl.); to him, to them|art m pl
glielo|gli + lo|it to him / to her / to them|pron
godere|=|to enjoy|v inf
godevano|godere|enjoyed|v impf 3p
governato|governare|governed|v pp m s
govern\xF2|governare|ruled, governed|v pr 3s
gradini|gradino|steps|n m pl
graffiti|graffito|graffiti|n m pl
grande|=|big, great|adj s
grandi|grande|big, great|adj pl
grandissime|grande|enormous, very big|adj f pl sup
grano|=|grain, wheat|n m s
gratuito|=|free (of charge)|adj m s
gravit\xE0|=|gravity|n f
grazie|=|thanks (grazie a = thanks to)|interj
greci|greco|Greek|adj m pl
greco|=|Greek|n m s
gridava|gridare|shouted|v impf 3s
gruppi|gruppo|groups|n m pl
gruppo|=|group|n m s
guarda|guardare|look!|v imp 2s
guardando|guardare|looking at, watching|v ger
guardarlo|guardare + lo|to look at it|v inf
guardava|guardare|people looked (si guardava)|v impf 3s
guardiamo|guardare|we look at|v pres 1p
guerra|=|war|n f s
guerre|guerra|wars|n f pl
guida|=|guide; leader|n f s
ha|avere|has|v pres 3s
hanno|avere|have|v pres 3p
ho|avere|I have|v pres 1s
i|il|the|art m pl
idea|=|idea|n f s
idee|idea|ideas|n f pl
idi|=|Ides (Idi di marzo = Ides of March)|n f pl
ii|=|II (the second)|num
iii|=|III (third)|num
il|=|the|art m s
immagina|immaginare|imagine!|v imp 2s
immaginato|immaginare|imagined|v pp m s
immaginiamo|immaginare|let's imagine|v pres 1p
immensa|immenso|immense|adj f s
impalcatura|=|scaffolding|n f s
impalcature|impalcatura|scaffoldings, frameworks|n f pl
imparava|imparare|people learned (si imparava)|v impf 3s
impar\xF2|imparare|learned|v pr 3s
impaziente|=|impatient|adj s
imperatore|=|emperor|n m s
impero|=|empire|n m s
importante|=|important|adj s
impressione|=|impression|n f s
in|=|in, into, to|prep
inaugurata|inaugurare|inaugurated, unveiled|v pp f s
inaugurato|inaugurare|inaugurated|v pp m s
incarico|=|commission, post|n m s
incendio|=|fire, blaze|n m s
inchiostro|=|ink|n m s
incidere|=|to engrave, cut|v inf
inclinate|inclinato|slanted|adj f pl
inclinato|=|sloping|adj m s
incompiute|incompiuto|unfinished|adj f pl
incontra|incontrare|meets|v pres 3s
indica|indicare|indicates (si indica = is meant)|v pres 3s
indietro|=|back, backwards (all'indietro)|adv
indossava|indossare|put on, wore|v impf 3s
infatti|=|in fact, indeed|adv
infine|=|finally|adv
infinita|infinito|endless, infinite|adj f s
ingegnere|=|engineer|n m s
ingegneri|ingegnere|engineers|n m pl
ingegneria|=|engineering|n f s
ingiusto|=|unfair|adj m s
inglese|=|English|n m s
ingresso|=|entry, entrance|n m s
iniziata|iniziare|begun|v pp f s
inizio|=|beginning (all'inizio = at first)|n m s
insieme|=|together|adv
insulae|=|apartment blocks (Latin)|n f pl: Latin
insulti|insulto|insults|n m pl
intelligente|=|intelligent|adj s
intelligenza|=|intelligence|n f s
intende|intendere|means (si intende = is meant)|v pres 3s
interno|=|inner, internal|adj m s
intorno|=|around (intorno a)|adv
invasa|invadere|invaded|v pp f s
invece|=|instead; on the other hand|adv
invent\xF2|inventare|invented|v pr 3s
invenzioni|invenzione|inventions|n f pl
invitava|invitare|urged, invited|v impf 3s
io|=|I|pron
ipogeo|=|hypogeum (underground area)|n m s
ironica|ironico|ironic|adj f s
ispirato|ispirare|inspired (si \xE8 ispirato = drew inspiration)|v pp m s
istituzioni|istituzione|institutions|n f pl
italia|Italia|Italy|propn
italiani|italiano|Italian|adj m pl
italiano|=|Italian|n m s
iv|=|IV (fourth)|num
l'|il / la|the; him, her, it (before a vowel)|art s
la|=|the (fem. sing.); her, it|art f s
labirinto|=|maze|n m s
laboratorio|=|laboratory|n m s
lago|=|lake|n m s
lamentava|lamentarsi|complained (si lamentava)|v impf 3s
lana|=|wool|n f s
lanterna|=|lantern|n f s
larga|largo|wide|adj f s
lasciando|lasciare|leaving|v ger
lasciato|lasciare|left|v pp m s
lasciava|lasciare|left|v impf 3s
lascio|lasciare|I leave|v pres 1s
lasci\xF2|lasciare|left|v pr 3s
latina|latino|Latin|adj f s
latini|latino|Latin|adj m pl
latino|=|Latin|n m s
latte|=|milk|n m s
lava|lavare|washes (si lava = washes himself)|v pres 3s
lavorando|lavorare|working|v ger
lavorare|=|to work|v inf
lavorassero|lavorare|worked|v congimpf 3p
lavorava|lavorare|worked|v impf 3s
lavorerebbe|lavorare|would work|v cond 3s
lavori|lavoro|works (building works)|n m pl
lavoro|=|work, job|n m s
lavor\xF2|lavorare|worked|v pr 3s
lazio|Lazio|Latium (region around Rome)|propn
le|=|the (fem. pl.); to her; them|art f pl
legge|=|law|n f s
leggenda|=|legend|n f s
leggere|=|to read|v inf
leggeremo|leggere|we will read|v fut 1p
leggerlo|leggere + lo|to read him/it|v inf
leggermente|=|slightly|adv
leggero|=|light|adj m s
leggeva|leggere|people read (si leggeva)|v impf 3s
leggevano|leggere|read|v impf 3p
leggi|legge|laws|n f pl
legno|=|wood|n m s
lei|=|her, she|pron
lentamente|=|slowly|adv
lente|=|slowly (Latin: festina lente)|adv: Latin
leonardo|Leonardo|Leonardo|propn
leone|=|lion|n m s
leoni|leone|lions|n m pl
lettera|=|letter|n f s
lettere|lettera|letters|n f pl
letti|letto|beds; dining couches|n m pl
letto|leggere|read|v pp m s
lettori|lettore|readers|n m pl
lettura|=|reading|n f s
li|=|them|pron m pl
libri|libro|books|n m pl
libro|=|book|n m s
lieto|=|glad, happy|adj m s
lingua|=|language|n f s
lingue|lingua|languages|n f pl
litigato|litigare|quarrelled|v pp m s
litigava|litigare|squabbled|v impf 3s
livia|Livia|Livia|propn
lo|=|the (masc. sing.); him, it|art m s
longa|Longa|Longa (Alba Longa)|propn
lontano|=|far (da lontano = from a distance)|adv
lorenzo|Lorenzo|Lorenzo|propn
loro|=|their; them|poss
lottato|lottare|fought, struggled|v pp m s
luce|=|light|n f s
lucio|Lucio|Lucius|propn
lucrezia|Lucrezia|Lucretia|propn
ludovico|Ludovico|Ludovico (Sforza)|propn
luglio|=|July|n m s
lui|=|him, he|pron
luminoso|=|bright|adj m s
lunga|lungo|long|adj f s
lungo|=|long (a lungo = for a long time)|adj m s
luogo|=|place|n m s
lupa|=|she-wolf|n f s
lupi|lupo|wolves|n m pl
lusso|=|luxury|n m s
l\xEC|=|there|adv
ma|=|but|conj
macchine|macchina|machines|n f pl
macellaio|=|butcher|n m s
machiavelli|Machiavelli|Machiavelli|propn
macinavano|macinare|were ground (pigments)|v impf 3p
maestri|maestro|masters|n m pl
maggior|maggiore|greater (la maggior parte = most)|adj s
magia|=|magic|n f s
magnifico|=|magnificent|adj m s
mai|=|ever; never (non... mai)|adv
malato|=|ill|adj m s
mancava|mancare|was missing|v impf 3s
mancavano|mancare|were missing|v impf 3p
mangiano|mangiare|eat|v pres 3p
mangiava|mangiare|people ate (si mangiava)|v impf 3s
mani|mano|hands|n f pl
manoscritti|manoscritto|manuscripts|n m pl
mantello|=|cloak|n m s
mantenendo|mantenere|maintaining|v ger
mantenerlo|mantenere + lo|to keep it|v inf
manuzio|Manuzio|Manutius|propn
marci\xF2|marciare|marched|v pr 3s
marco|Marco|Mark, Marcus|propn
mare|=|sea|n m s
marmo|=|marble|n m s
marte|Marte|Mars (god of war)|propn
marzo|=|March|n m s
materiale|=|material|n m s
materiali|materiale|materials|n m pl
mattina|=|morning|n f s
mattoni|mattone|bricks|n m pl
meccanico|=|mechanical|adj m s
medici|Medici|the Medici (family)|propn
medicina|=|medicine|n f s
medioevo|Medioevo|the Middle Ages|propn
mediterraneo|Mediterraneo|the Mediterranean|propn
meglio|=|better, best|adv
membro|=|member|n m s
meno|=|less|adv comp
mente|=|mind|n f s
mentre|=|while|conj
mercanti|mercante|merchants|n m pl
merito|=|credit, merit|n m s
mese|=|month|n m s
mesi|mese|months|n m pl
messa|=|Mass (church service)|n f s
messaggi|messaggio|messages|n m pl
messaggio|=|message|n m s
mestiere|=|craft, trade|n m s
metodo|=|method|n m s
metri|metro|metres|n m pl
mette|mettere|puts|v pres 3s
mettere|=|to put|v inf
metteva|mettere|was put (si metteva)|v impf 3s
met\xE0|=|half|n f
mezzi|mezzo|means|n m pl
mezzogiorno|=|midday, noon|n m s
michelangelo|Michelangelo|Michelangelo|propn
miele|=|honey|n m s
migliaia|migliaio|thousands|n f pl
migliori|migliore|best|adj pl sup
milano|Milano|Milan|propn
milioni|milione|millions|n m pl
militari|militare|military|adj pl
mille|=|a thousand|num
minacci\xF2|minacciare|threatened|v pr 3s
minima|minimo|minimal, tiny|adj f s
minuti|minuto|minutes|n m pl
mio|=|my|poss m s
miracolo|=|miracle|n m s
miseno|Miseno|Misenum (naval base)|propn
modella|=|model (for an artist)|n f s
moderni|moderno|modern|adj m pl
moderno|=|modern|adj m s
modesta|modesto|modest|adj f s
moglie|=|wife|n f s
molte|molto|many|det f pl
molti|molto|many; many people|det m pl
moltissimo|molto|a great deal, very much|adv sup
molto|=|very; a lot|adv
monasteri|monastero|monasteries|n m pl
mondo|=|world|n m s
moneta|=|coin|n f s
monete|moneta|coins|n f pl
montagne|montagna|mountains|n f pl
monumentale|=|monumental|adj s
monumenti|monumento|monuments|n m pl
morire|=|to die|v inf
morirono|morire|died|v pr 3p
moro|Moro|il Moro (Ludovico Sforza's nickname)|propn
morte|=|death|n f s
morto|morire|died, dead|v pp m s
mor\xEC|morire|died|v pr 3s
mosaici|mosaico|mosaics|n m pl
motori|motore|engines, motors|n m pl
motto|=|motto|n m s
mugnaio|=|miller|n m s
muoiono|morire|die|v pres 3p
muri|muro|walls|n m pl
muro|=|wall|n m s
museo|=|museum|n m s
nacque|nascere|was born|v pr 3s
napoli|Napoli|Naples|propn
nasce|nascere|is born, begins|v pres 3s
nascita|=|birth|n f s
nasconda|nascondere|hides|v cong pres 3s
nascosti|nascondere|hidden|v pp m pl
nascosto|nascondere|hidden|v pp m s
nati|nascere|born|v pp m pl
nato|nascere|born|v pp m s
natura|=|nature|n f s
navi|nave|ships|n f pl
ne|=|of it, of them; about it|pron
necessario|=|necessary|adj m s
negli|in + gli|in the|prep+art m pl
nei|in + i|in the|prep+art m pl
nel|in + il|in the|prep+art m s
nell'|in + l'|in the|prep+art s
nella|in + la|in the|prep+art f s
nelle|in + le|in the|prep+art f pl
nemico|=|enemy|n m s
neonati|neonato|newborns|n m pl
neoplatonici|neoplatonico|Neoplatonists|n m pl
nerone|Nerone|Nero|propn
nessun|nessuno|no (before a noun)|det m s
nessuno|=|nobody, no one|pron
neve|=|snow|n f s
niccol\xF2|Niccol\xF2|Niccol\xF2, Nicholas|propn
nipote|=|nephew; grandson|n m s
no|=|no|adv
nobile|=|noble|adj s
noi|=|we, us|pron
nome|=|name|n m s
non|=|not|adv
nord|=|north|n m
notte|=|night|n f s
novanta|=|ninety (gli anni Novanta = the nineties)|num
nove|=|nine|num
nude|nudo|naked, nude|adj f pl
nudo|=|nude|n m s
nuova|nuovo|new|adj f s
nuove|nuovo|new|adj f pl
nuovi|nuovo|new|adj m pl
nuovo|=|new (di nuovo = again)|adj m s
nutriti|nutrire|fed|v pp m pl
o|=|or|conj
obiettivo|=|aim, goal|n m s
occhi|occhio|eyes|n m pl
occidente|Occidente|the West|propn
oculo|=|oculus (round opening)|n m s
odiato|odiare|hated|v pp m s
odio|=|hatred|n m s
offese|offendere|wronged, offended|v pr 3s
offre|offrire|offers|v pres 3s
offr\xEC|offrire|offered|v pr 3s
oggetti|oggetto|objects|n m pl
oggi|=|today|adv
ogni|=|every, each|det
opera|=|work (of art); works committee (Opera del Duomo)|n f s
opere|opera|works|n f pl
ora|=|now|adv
orafo|=|goldsmith|n m s
ordin\xF2|ordinare|ordered|v pr 3s
ore|ora|hours|n f pl
organizz\xF2|organizzare|organised|v pr 3s
orgoglio|=|pride|n m s
orgoglioso|=|proud|adj m s
oriente|Oriente|the East|propn
originali|originale|originals; original|n m pl
orsi|orso|bears|n m pl
oscurando|oscurare|darkening, blotting out|v ger
ospedale|=|hospital|n m s
ospiti|ospite|guests|n m pl
osserva|osservare|look at, observe!|v imp 2s
osservando|osservare|observing|v ger
osserv\xF2|osservare|watched, observed|v pr 3s
osteria|=|tavern, inn|n f s
ostinazione|=|stubbornness|n f s
ottanta|=|eighty|num
ottaviano|Ottaviano|Octavian|propn
ottavo|=|octavo (small book format)|n m s
ottenere|=|to obtain, get|v inf
ottenne|ottenere|obtained|v pr 3s
ottennero|ottenere|obtained|v pr 3p
ottenuto|ottenere|obtained|v pp m s
ottobre|=|October|n m s
pace|=|peace|n f s
pacis|=|of peace (Latin: Ara Pacis)|n f s: Latin
padre|=|father|n m s
padrone|=|master (padrone di casa = master of the house)|n m s
paese|=|town, village; country|n m s
pagati|pagare|paid (for)|v pp m pl
pagava|pagare|was paid (si pagava)|v impf 3s
pagine|pagina|pages|n f pl
palatino|Palatino|the Palatine (hill)|propn
palazzi|palazzo|palaces; buildings|n m pl
palazzo|=|palace; building|n m s
palestra|=|gym|n f s
palla|=|ball|n f s
pane|=|bread|n m s
panis|=|bread (Latin)|n m s: Latin
pantheon|Pantheon|the Pantheon|propn
papa|=|pope|n m s
papi|papa|popes|n m pl
paracadute|=|parachute|n m
paradiso|=|Paradise|n m s
parco|=|park|n m s
pareti|parete|walls (inside)|n f pl
parla|parlare|talks, speaks|v pres 3s
parlano|parlare|talk, speak|v pres 3p
parlare|=|to talk, speak|v inf
parlato|=|spoken|adj m s
parola|=|word|n f s
parole|parola|words|n f pl
parte|=|part (la maggior parte = most); also: leaves (partire)|n f s
partiremo|partire|we will leave|v fut 1p
part\xEC|partire|left, set off|v pr 3s
passando|passare|moving, passing|v ger
passare|=|to pass, go through|v inf
passeggiando|passeggiare|strolling|v ger
passerei|passare|I would spend|v cond 1s
pass\xF2|passare|passed|v pr 3s
pasto|=|meal|n m s
pastore|=|shepherd|n m s
pastori|pastore|shepherds|n m pl
paura|=|fear (avere paura = to be afraid)|n f s
pavimento|=|floor|n m s
pax|=|peace (Latin)|n f s: Latin
pazzi|Pazzi|the Pazzi (family)|propn
pazzo|=|mad; madman|adj m s
pendenza|=|slope, gradient|n f s
pennello|=|paintbrush|n m s
pensa|pensare|thinks|v pres 3s
pensano|pensare|think|v pres 3p
pensare|=|to think|v inf
pensasse|pensare|thought|v congimpf 3s
pensavano|pensare|thought|v impf 3p
per|=|for; through; in order to|prep
perch\xE9|=|because; why; so that|conj
perde|perdere|loses|v pres 3s
perdere|=|to lose; to waste|v inf
perdono|perdere|get lost (si perdono)|v pres 3p
perdon\xF2|perdonare|forgave|v pr 3s
perduti|perduto|lost|adj m pl
perfino|=|even|adv
pericolo|=|danger|n m s
periodo|=|period|n m s
perse|perdere|lost|v pr 3s
perso|perdere|lost|v pp m s
personale|=|personal|adj s
persone|persona|people|n f pl
perugino|Perugino|Perugino (painter)|propn
per\xF2|=|however, but|conj
pesce|=|fish|n m s
peso|=|weight|n m s
piacciono|piacere|are liked (gli piacciono = he likes)|v pres 3p
piacerebbe|piacere|would please (gli piacerebbe = he would like)|v cond 3s
piacque|piacere|pleased (non gli piacque = he didn't like)|v pr 3s
piani|piano|floors, storeys|n m pl
pianse|piangere|wept|v pr 3s
piatti|piatto|dishes|n m pl
piazza|=|square|n f s
piazze|piazza|squares|n f pl
piccoli|piccolo|small|adj m pl
piccolo|=|small|adj m s
piedi|piede|feet (in piedi = standing; ai piedi di = at the foot of)|n m pl
piegata|piegare|bent|v pp f s
pieno|=|full|adj m s
pierfrancesco|Pierfrancesco|Pierfrancesco|propn
piero|Piero|Piero|propn
pietra|=|stone|n f s
pietre|pietra|stones|n f pl
piove|piovere|it rains|v pres 3s
pirati|pirata|pirates|n m pl
pittore|=|painter|n m s
pittori|pittore|painters|n m pl
pittura|=|painting|n f s
piuttosto|=|rather|adv
pi\xF9|=|more; most|adv comp
platone|Platone|Plato|propn
plebe|=|the common people (plebs)|n f s
plebei|plebeo|plebeians|n m pl
plinio|Plinio|Pliny|propn
pochi|poco|few|det m pl
pochissimo|poco|very little|adv sup
poco|=|little (a poco a poco = little by little)|adv
poesia|=|poem; poetry|n f s
poesie|poesia|poems|n f pl
poeta|=|poet|n m s
poi|=|then, later|adv
politica|=|politics|n f s
politici|politico|politicians|n m pl
poliziano|Poliziano|Poliziano (poet)|propn
pomeriggio|=|afternoon|n m s
pompei|Pompei|Pompeii|propn
pompeo|Pompeo|Pompey|propn
ponte|=|bridge|n m s
popoli|popolo|peoples|n m pl
popolo|=|the people|n m s
porge|porgere|holds out, offers|v pres 3s
porta|portare|brings, takes, bears; also: door, gate (la porta)|v pres 3s
portare|=|to carry, bring|v inf
portati|portare|taken, brought|v pp m pl
portato|portare|carried, taken|v pp m s
portavano|portare|brought|v impf 3p
porte|porta|doors, gates|n f pl
porterete|portare|you will bring|v fut 2p
portoghese|=|Portuguese|n m s
port\xF2|portare|took, brought|v pr 3s
possa|potere|can|v cong pres 3s
possibile|=|possible|adj s
posti|posto|seats, places|n m pl
potente|=|powerful|adj s
potenze|potenza|powers (states)|n f pl
potere|=|power; to be able|n m s
potessero|potere|could|v congimpf 3p
poteva|potere|could|v impf 3s
potresti|potere|you could|v cond 2s
povere|povero|poor|adj f pl
poveri|povero|poor; the poor|adj m pl
pranzo|=|lunch|n m s
precipitata|precipitare|plunged|v pp f s
precisione|=|precision|n f s
predicava|predicare|preached|v impf 3s
preferito|preferire|preferred|v pp m s
prende|prendere|takes|v pres 3s
prenderemo|prendere|we will take|v fut 1p
prenderlo|prendere + lo|to take him (prenderlo in giro = to mock him)|v inf
prendi|prendere|take!|v imp 2s
preoccuparti|preoccuparsi|worry (non preoccuparti = don't worry)|v inf
preparando|preparare|preparing|v ger
preparavano|preparare|were prepared (si preparavano)|v impf 3p
prese|prendere|took|v pr 3s
presentarlo|presentare + lo|to present it|v inf
preso|prendere|taken|v pp m s
`;
var A_=`
presto|=|early; soon; quickly|adv
preziosi|prezioso|precious|adj m pl
prima|=|before; first; earlier|adv
prime|primo|first|adj f pl
primo|=|first|adj m s
principatibus|=|principalities (Latin: De principatibus = On Principalities)|n: Latin
principe|=|prince|n m s
principessa|=|princess|n f s
priore|=|prior (head of a convent)|n m s
probabile|=|likely, probable|adj s
probabilmente|=|probably|adv
prodotto|produrre|produced|v pp m s
progettato|progettare|designed|v pp m s
progetto|=|project; plan|n m s
progett\xF2|progettare|designed|v pr 3s
progressi|progresso|progress, advances|n m pl
promise|promettere|promised|v pr 3s
pronti|pronto|ready (cibi pronti = ready-made food)|adj m pl
propose|proporre|proposed|v pr 3s
proprio|=|exactly, precisely; own|adv
prossima|prossimo|next|adj f s
protegge|proteggere|protects|v pres 3s
proteggeva|proteggere|protected|v impf 3s
protesse|proteggere|protected|v pr 3s
protestarono|protestare|protested|v pr 3p
prudente|=|cautious, prudent|adj s
prudenti|prudente|cautious|adj pl
pubblica|pubblico|public|adj f s
pubblicato|pubblicare|published|v pp m s
pubblicit\xE0|=|advertisements|n f
pubblico|=|public, audience, crowd|n m s
publica|=|public (Latin: res publica)|adj f s: Latin
pugnalarono|pugnalare|stabbed|v pr 3p
pulita|pulito|clean|adj f s
puniche|punico|Punic (Carthaginian)|adj f pl
punta|=|tip, point|n f s
punto|=|point (a un certo punto = at one point)|n m s
puoi|potere|you can|v pres 2s
pu\xF2|potere|can|v pres 3s
quaderni|quaderno|notebooks|n m pl
quadri|quadro|paintings|n m pl
quadro|=|painting|n m s
qualcuno|=|someone, anyone|pron
quale|=|which (il quale = who, which)|rel
quali|quale|which (i quali / le quali = who, which)|rel
quando|=|when|conj
quanto|=|how much (di quanto = than)|adv
quarant'|quaranta|forty (quarant'anni = forty years)|num
quaranta|=|forty|num
quarantatr\xE9|=|forty-three|num
quasi|=|almost|adv
quattro|=|four|num
quattrocento|=|four hundred; the 1400s (il Quattrocento)|num
quegli|quello|those|det m pl
quel|quello|that|det m s
quella|quello|that; the one|det f s
quelle|quello|those; the ones|det f pl
questa|questo|this|det f s
queste|questo|these|det f pl
questo|=|this|det m s
qui|=|here|adv
quindici|=|fifteen|num
rabbia|=|anger|n f s
racconta|raccontare|is told (si racconta = the story goes)|v pres 3s
raccontano|raccontare|tell|v pres 3p
raccontarono|raccontare|told|v pr 3p
racconto|=|account, story|n m s
raccont\xF2|raccontare|told|v pr 3s
ragioni|ragione|reasons|n f pl
rapito|rapire|kidnapped|v pp m s
rappresentanti|rappresentante|representatives|n m pl
re|=|king|n m
rea|Rea|Rhea (Silvia)|propn
reale|=|royal|adj s
reali|reale|regal, royal|adj pl
realizz\xF2|realizzare|made, created|v pr 3s
realt\xE0|=|reality|n f
recenti|recente|recent|adj pl
regalata|regalare|given (as a gift)|v pp f s
regalo|=|gift|n m s
regina|=|queen|n f s
relativa|relativo|relative|adj f s
religiosa|religioso|religious|adj f s
religioso|=|religious|adj m s
remo|Remo|Remus|propn
repubblica|=|republic|n f s
res|=|thing (Latin: res publica)|n f s: Latin
respirando|respirare|breathing|v ger
responsabili|responsabile|those in charge|n m pl
restava|restare|stayed, remained|v impf 3s
restavano|restare|stayed, remained|v impf 3p
rete|=|network|n f s
rialto|Rialto|Rialto (district and bridge in Venice)|propn
riassumere|=|to sum up|v inf
ricca|ricco|rich|adj f s
ricche|ricco|rich|adj f pl
ricchezza|=|wealth|n f s
ricchi|ricco|rich; the rich|adj m pl
ricco|=|rich|adj m s
riceve|ricevere|receives|v pres 3s
riconoscere|=|to recognise|v inf
riconoscerebbe|riconoscere|would recognise|v cond 3s
ricorda|ricordare|remember!|v imp 2s
ricordati|ricordarsi|remember!|v imp 2s
riemp\xEC|riempire|filled|v pr 3s
rilassano|rilassarsi|relax (si rilassano)|v pres 3p
rimane|rimanere|remains|v pres 3s
rimase|rimanere|remained|v pr 3s
rimasero|rimanere|remained|v pr 3p
rinascere|=|to be reborn|v inf
rinascimento|Rinascimento|the Renaissance|propn
riscatto|=|ransom|n m s
rischiava|rischiare|was risked (si rischiava)|v impf 3s
riscoprirono|riscoprire|were rediscovered (si riscoprirono)|v pr 3p
risparmiare|=|to save|v inf
rispettavano|rispettare|respected|v impf 3p
risponderesti|rispondere|you would reply|v cond 2s
rispose|rispondere|replied|v pr 3s
risposta|=|answer|n f s
risultato|=|result|n m s
risvegli\xF2|risvegliarsi|woke up (si risvegli\xF2)|v pr 3s
ritocc\xF2|ritoccare|retouched|v pr 3s
ritorner\xE0|ritornare|will come back|v fut 3s
ritorno|=|return|n m s
ritrarrebbe|ritrarre|supposedly portrays|v cond 3s
ritrovato|ritrovare|found, recovered|v pp m s
riuscito|riuscire|managed, succeeded|v pp m s
riusc\xEC|riuscire|managed|v pr 3s
rivale|=|rival|n m s
rivali|rivale|rival; rivals|adj pl
rivoluzionaria|rivoluzionario|revolutionary|adj f s
rivoluzione|=|revolution|n f s
roma|Roma|Rome|propn
romana|romano|Roman|adj f s
romani|romano|Romans; Roman|n m pl
romano|=|Roman|adj m s
romolo|Romolo|Romulus|propn
rose|rosa|roses|n f pl
rovina|=|ruin (in rovina = in ruins)|n f s
rovinassero|rovinare|damaged, ruined|v congimpf 3p
rovine|rovina|ruins|n f pl
rubato|rubare|stolen|v pp m s
rubicone|Rubicone|the Rubicon (river)|propn
rumeno|=|Romanian|n m s
sagrestia|=|sacristy|n f s
sai|sapere|you know|v pres 2s
salendo|salire|climbing|v ger
sali|salire|climb, go up!|v imp 2s
salsa|=|sauce|n f s
salt\xF2|saltare|jumped over|v pr 3s
salvare|=|to save, rescue|v inf
salvata|salvare|saved (si \xE8 salvata = survived)|v pp f s
sal\xEC|salire|rose, went up|v pr 3s
sandro|Sandro|Sandro (Alessandro)|propn
sant'|santo|Saint|adj
sapeva|sapere|knew; could (knew how to)|v impf 3s
sappiamo|sapere|we know|v pres 1p
sapremmo|sapere|we would know|v cond 1p
saputo|sapere|known (avreste saputo = you would have known how)|v pp m s
sarebbe|essere|would be; supposedly is|v cond 3s
sar\xE0|essere|will be|v fut 3s
savonarola|Savonarola|Savonarola|propn
scandalose|scandaloso|scandalous|adj f pl
scavando|scavare|digging|v ger
scavi|scavo|excavations|n m pl
scelse|scegliere|chose|v pr 3s
scelto|scegliere|chosen|v pp m s
scenografie|scenografia|stage sets, scenery|n f pl
scherzava|scherzare|joked|v impf 3s
schiacci\xF2|schiacciare|crushed|v pr 3s
schiavo|=|slave|n m s
schierato|schierare|deployed|v pp m s
schier\xF2|schierarsi|took sides (si schier\xF2)|v pr 3s
scipione|Scipione|Scipio|propn
scolpire|=|to sculpt|v inf
sconfigge|sconfiggere|defeats|v pres 3s
scoperta|scoprire|uncovered, unveiled|v pp f s
scoperte|scoperta|discoveries, finds|n f pl
scoprirebbe|scoprire|would discover|v cond 3s
scorreva|scorrere|flowed|v impf 3s
scrisse|scrivere|wrote|v pr 3s
scritte|scrivere|written|v pp f pl
scrivendo|scrivere|writing|v ger
scriveva|scrivere|wrote|v impf 3s
scrivi|scrivere|you write|v pres 2s
scultore|=|sculptor|n m s
sdraiano|sdraiarsi|lie down (si sdraiano)|v pres 3p
sdraiati|sdraiato|lying down|adj m pl
se|=|if; whether|conj
secoli|secolo|centuries|n m pl
secolo|=|century|n m s
seconda|secondo|second|adj f s
secondo|=|according to; second|prep
sedevano|sedere|sat|v impf 3p
seguace|=|follower|n m s
sei|essere|you are (tu sei); also: six|v pres 2s
sembra|sembrare|seems (sembra di = it feels like)|v pres 3s
sembrano|sembrare|seem|v pres 3p
sembravano|sembrare|seemed|v impf 3p
semplice|=|simple|adj s
semplici|semplice|simple|adj pl
sempre|=|always|adv
senato|=|senate|n m s
senatore|=|senator|n m s
senatori|senatore|senators|n m pl
sentisse|sentirsi|felt (si sentisse)|v congimpf 3s
sentivano|sentirsi|felt (si sentivano)|v impf 3p
senza|=|without|prep
sepolta|seppellire|buried|v pp f s
sera|=|evening|n f s
sereno|=|serene, calm|adj m s
servivano|servire|were served (si servivano)|v impf 3p
sessant'|sessanta|sixty (sessant'anni = sixty years)|num
sesto|Sesto|Sextus|propn
seta|=|silk|n f s
sete|seta|silks|n f pl
settant'|settanta|seventy (settant'anni = seventy years)|num
sezionando|sezionare|dissecting|v ger
sfida|=|challenge|n f s
sfugg\xEC|sfuggire|escaped|v pr 3s
sgradevole|=|unpleasant|adj s
shakespeare|Shakespeare|Shakespeare|propn
si|=|himself, herself, themselves; one, people (impersonal)|pron
sia|essere|is, be|v cong pres 3s
siano|essere|are, be|v cong pres 3p
sicuri|sicuro|safe, sure|adj m pl
signore|=|lord, ruler; sir|n m s
silvia|Silvia|Silvia|propn
simbolo|=|symbol, emblem|n m s
simonetta|Simonetta|Simonetta|propn
sinistra|=|left (side)|n f s
sistina|Sistina|Sistine|propn
sisto|Sisto|Sixtus|propn
smog|=|smog|n m
sociale|=|social|adj s
solco|=|furrow|n m s
soldati|soldato|soldiers|n m pl
soldi|soldo|money, coins|n m pl
sole|=|sun|n m s
soli|solo|alone (da soli = by themselves)|adj m pl
solide|solido|solid, sturdy|adj f pl
sollevare|=|to lift|v inf
sollevate|sollevare|lifted, raised|v pp f pl
solo|=|only; alone|adv
soltanto|=|only|adv
sono|essere|are; am|v pres 3p
soprannome|=|nickname|n m s
soprattutto|=|above all, mainly|adv
sorprende|sorprendere|surprises|v pres 3s
sostenevano|sostenersi|held themselves up (si sostenevano)|v impf 3p
sotto|=|under, below|prep
spagna|Spagna|Spain|propn
spagnolo|=|Spanish|n m s
spaventare|=|to frighten|v inf
spazio|=|space|n m s
specchio|=|mirror|n m s
speciale|=|special|adj s
sperando|sperare|hoping|v ger
sperava|sperare|hoped|v impf 3s
spesa|=|shopping (fare la spesa = to do the shopping)|n f s
spesso|=|often|adv
spettacoli|spettacolo|shows|n m pl
spettatori|spettatore|spectators|n m pl
spezie|spezia|spices|n f pl
spiaggia|=|beach|n f s
spiega|spiegare|explains|v pres 3s
spieg\xF2|spiegare|explained|v pr 3s
spina|=|spine (a spina di pesce = herringbone)|n f s
spinta|spingere|pushed, blown|v pp f s
spogliano|spogliarsi|undress (si spogliano)|v pres 3p
sporchi|sporco|dirty|adj m pl
spostati|spostare|moved|v pp m pl
stabia|Stabia|Stabiae|propn
stampa|=|printing; the press|n f s
stanchi|stanco|tired|adj m pl
stanno|stare|are (stanno continuando = are continuing)|v pres 3p
stanze|stanza|rooms|n f pl
stare|=|to stay, to be (far stare in piedi = to make stand)|v inf
stata|essere|been|v pp f s
stati|stato|states|n m pl
stato|essere|been|v pp m s
statue|statua|statues|n f pl
stava|stare|was (stava lavorando = was working)|v impf 3s
stessa|stesso|same|adj f s
stessi|stesso|same|adj m pl
stesso|=|same; himself (lui stesso)|adj m s
storia|=|history; story|n f s
storici|storico|historians|n m pl
storico|=|historian|n m s
strada|=|road, street|n f s
strade|strada|roads, streets|n f pl
strani|strano|strange|adj m pl
stranieri|straniero|foreign|adj m pl
strano|=|strange|adj m s
strati|strato|layers|n m pl
struttura|=|structure|n f s
studenti|studente|students|n m pl
studi|studio|studies|n m pl
studiando|studiare|studying|v ger
studiare|=|to study|v inf
studiato|studiare|studied|v pp m s
studio|=|studio; study|n m s
studiosi|studioso|scholars|n m pl
su|=|on; about|prep
sua|suo|his, her, its|poss f s
sue|suo|his, her, its|poss f pl
suggeriscono|suggerire|suggest|v pres 3p
sui|su + i|on the|prep+art m pl
sul|su + il|on the|prep+art m s
sulla|su + la|on the|prep+art f s
sulle|su + le|on the|prep+art f pl
suo|=|his, her, its|poss m s
suoi|suo|his, her, its|poss m pl
superbo|=|proud, haughty|adj m s
sveglia|svegliarsi|wakes up (si sveglia)|v pres 3s
svolto|svolgere|carried out|v pp m s
s\xE9|=|oneself (con s\xE9 = with him)|pron
tabernae|=|shops, taverns (Latin)|n f pl: Latin
tacito|Tacito|Tacitus|propn
taglialegna|=|woodcutters|n m
tardi|=|late (pi\xF9 tardi = later)|adv
tarquinio|Tarquinio|Tarquin|propn
tasca|=|pocket|n f s
tascabili|tascabile|pocket-sized; paperbacks|adj pl
tattiche|tattica|tactics|n f pl
tavole|tavola|tablets; wooden panels|n f pl
tavolo|=|table|n m s
tedesco|=|German|n m s
telo|=|awning, sheet of cloth|n m s
temevano|temere|feared|v impf 3p
tempi|tempo|times (dai tempi di = since the days of)|n m pl
templi|tempio|temples|n m pl
tempo|=|time; weather|n m s
temuto|temere|feared|v pp m s
tentarono|tentare|tried|v pr 3p
tenuti|tenere|kept|v pp m pl
terme|=|public baths|n f pl
tesoro|=|treasure|n m s
testa|=|head|n f s
tevere|Tevere|the Tiber|propn
thermopolia|=|street-food counters (Latin)|n n pl: Latin
ti|=|you, to you|pron
tifo|=|cheering (fare il tifo = to cheer)|n m s
tipografia|=|printing house|n f s
tipografie|tipografia|printing houses|n f pl
tito|Tito|Titus|propn
titolo|=|title|n m s
toccano|toccarsi|touch (si toccano = touch each other)|v pres 3p
toccare|=|to touch|v inf
toccasse|toccare|was up to (toccare a = to be someone's turn)|v congimpf 3s
toglieva|togliersi|took off (si toglieva)|v impf 3s
tolomeo|Tolomeo|Ptolemy|propn
tomba|=|tomb|n f s
tornarci|tornare + ci|to come back there|v inf
tornati|tornare|returned, gone back|v pp m pl
tornato|tornare|back, having returned|v pp m s
torneremo|tornare|we will return|v fut 1p
torn\xF2|tornare|returned|v pr 3s
tra|=|between, among|prep
tracci\xF2|tracciare|traced, ploughed|v pr 3s
tradizione|=|tradition|n f s
trappola|=|trap|n f s
trappole|trappola|traps|n f pl
trattato|=|treatise|n m s
tratto|trarre|drawn, cast (il dado \xE8 tratto = the die is cast)|v pp m s
travertino|=|travertine (stone)|n m s
tre|=|three|num
trecento|=|three hundred|num
treno|=|train|n m s
trenta|=|thirty|num
trentasette|=|thirty-seven|num
trevi|Trevi|Trevi (fountain)|propn
tribuni|tribuno|tribunes|n m pl
triclinio|=|dining couch|n m s
triste|=|sad|adj s
trono|=|throne|n m s
troppo|=|too much|adv
trova|trovare|finds (si trova = is found)|v pres 3s
trovato|trovare|found|v pp m s
troverebbe|trovare|would find|v cond 3s
troverete|trovare|you will find|v fut 2p
troviamo|trovare|we find|v pres 1p
trov\xF2|trovare|found|v pr 3s
tu|=|you|pron
turco|=|Turkish|n m s
turisti|turista|tourists|n m pl
tutti|tutto|everyone, all|pron m pl
tutto|=|everything; all|pron m s
uccelli|uccello|birds|n m pl
uccidere|=|to kill|v inf
uccise|uccidere|killed|v pr 3s
ucciso|uccidere|killed|v pp m s
ufficialmente|=|officially|adv
uffizi|Uffizi|the Uffizi (gallery)|propn
ulteriormente|=|further|adv
ultima|ultimo|last|adj f s
ultimo|=|last|adj m s
umanista|=|humanist|n s
umanisti|umanista|humanists|n m pl
umano|=|human|adj m s
un|uno|a, an; one|art m s
un'|una|a, an (before a vowel)|art f s
una|uno|a, an; one|art f s
undici|=|eleven|num
unica|unico|only, sole|adj f s
uniti|unire|joined, united|v pp m pl
universale|=|universal (Giudizio Universale = Last Judgement)|adj s
universit\xE0|=|universities|n f
uno|=|one; a|num
uomini|uomo|men|n m pl
uomo|=|man; humankind|n m s
uovo|=|egg|n m s
usa|usare|uses|v pres 3s
usato|usare|used|v pp m s
usavano|usare|were used (si usavano)|v impf 3p
usc\xEC|uscire|came out|v pr 3s
us\xF2|usare|used|v pr 3s
va|andare|goes|v pres 3s
valore|=|value|n m s
vanit\xE0|=|vanity|n f
vanno|andare|go|v pres 3p
vasari|Vasari|Vasari (biographer of artists)|propn
vecchio|=|old|adj m s
vedere|=|to see|v inf
vediamo|vedere|we see|v pres 1p
vedrebbe|vedere|would see|v cond 3s
vedremo|vedere|we will see|v fut 1p
vedresti|vedere|you would see|v cond 2s
velario|=|velarium (awning)|n m s
veli|velo|veils, drapery|n m pl
velocit\xE0|=|speed|n f
vendetta|=|revenge|n f s
venerabile|=|venerable|adj s
venere|Venere|Venus|propn
venezia|Venezia|Venice|propn
veneziano|=|Venetian|n m s
vengono|venire|come; are (passive: vengono eletti = are elected)|v pres 3p
venivano|venire|were (passive: venivano tenuti = were kept)|v impf 3p
venne|venire|came; was (passive: venne usato = was used)|v pr 3s
vennero|venire|were (passive)|v pr 3p
vent'|venti|twenty (vent'anni = twenty years)|num
venti|vento|winds; also: twenty|n m pl
ventinove|=|twenty-nine|num
ventitr\xE9|=|twenty-three|num
verde|=|green|adj s
vergognava|vergognarsi|was ashamed (si vergognava)|v impf 3s
vero|=|true; real|adj m s
verrocchio|Verrocchio|Verrocchio (painter, sculptor)|propn
versi|verso|lines of poetry, verses|n m pl
verso|=|towards; around (time)|prep
vespasiano|Vespasiano|Vespasian|propn
vespucci|Vespucci|Vespucci|propn
veste|vestirsi|gets dressed (si veste)|v pres 3s
vestiti|vestito|clothes|n m pl
vesuvio|Vesuvio|Vesuvius|propn
vetri|vetro|glassware|n m pl
vettori|Vettori|Vettori|propn
vi|=|you, to you (pl.); there|pron
via|=|road, way; away (portare via = to take away)|n f s
viaggio|=|journey, trip|n m s
vicino|=|near (vicino a)|adv
viene|venire|comes|v pres 3s
villa|=|villa, country house|n f s
villaggi|villaggio|villages|n m pl
vinci|Vinci|Vinci (town)|propn
vinse|vincere|won|v pr 3s
vinto|vincere|won|v pp m s
virgilio|Virgilio|Virgil|propn
visita|visitare|visits|v pres 3s
visitare|=|to visit|v inf
visitata|visitare|visited|v pp f s
visitato|visitare|visited|v pp m s
visitatori|visitatore|visitors|n m pl
viso|=|face|n m s
visse|vivere|lived, experienced|v pr 3s
vista|=|eyesight; view|n f s
visto|vedere|seen|v pp m s
vita|=|life (a vita = for life)|n f s
vite|=|screw (vite aerea = aerial screw)|n f s
vittime|vittima|victims|n f pl
vittorie|vittoria|victories|n f pl
vivesse|vivere|lived, were alive|v congimpf 3s
viveva|vivere|lived|v impf 3s
voce|=|voice|n f s
voglia|volere|wants|v cong pres 3s
volanti|volante|flying|adj pl
volere|=|wish, will (per volere di = at the wish of)|n m s
volesse|volere|wanted|v congimpf 3s
voleva|volere|wanted|v impf 3s
volo|=|flight|n m s
volpe|=|fox|n f s
volta|=|time (una volta = once); vaulted ceiling|n f s
volte|volta|times|n f pl
volterra|Volterra|Volterra (town)|propn
voluta|volere|wanted|v pp f s
voluto|volere|wanted|v pp m s
vulcano|=|volcano|n m s
vuol|volere|wants (short form)|v pres 3s
vuole|volere|wants|v pres 3s
zama|Zama|Zama|propn
\xE0ncora|=|anchor (not ancora = still)|n f s
\xE8|essere|is|v pres 3s
`;
var N_=`
abitanti|abitante|inhabitants|n m pl
accademia|Accademia|Academy (Galleria dell'Accademia, a museum in Florence)|propn
accetta|accettare|accepts|v pres 3s
adottivo|=|adopted|adj m s
alta|alto|tall, high|adj f s
alte|alto|high, tall|adj f pl
appartamenti|appartamento|flats, apartments|n m pl
applaude|applaudire|applauds|v pres 3s
apre|aprire|opens|v pres 3s
architetto|=|architect|n m s
armi|arma|weapons|n f pl
arno|Arno|the Arno (the river of Florence)|propn
arrivano|arrivare|arrive, reach|v pres 3p
artigiani|artigiano|craftsmen, artisans|n m pl
ascoltano|ascoltare|listen to|v pres 3p
assemblee|assemblea|assemblies|n f pl
attuale|=|present-day, current|adj s
augusta|Augusta|Augustan (Pax Augusta = the Augustan peace)|propn
banca|=|bank|n f s
barca|=|boat|n f s
base|=|basis, base|n f s
battute|battuta|jokes|n f pl
belle|bello|beautiful|adj f pl
bellissimo|bello|very beautiful|adj m s sup
bevono|bere|drink|v pres 3p
biblioteche|biblioteca|libraries|n f pl
bisogno|=|need (avere bisogno di = to need; c'\xE8 bisogno di = you need)|n m s
blocco|=|block|n m s
bruges|Bruges|Bruges (a city in Flanders)|propn
buonarroti|Buonarroti|Buonarroti (Michelangelo's surname)|propn
calcestruzzo|=|concrete|n m s
camminare|=|to walk|v inf
campi|campo|fields|n m pl
canali|canale|canals|n m pl
capelli|capello|hair|n m pl
capi|capo|leaders, heads|n m pl
capo|=|leader, head|n m s
capolavori|capolavoro|masterpieces|n m pl
caprese|Caprese|Caprese (a village in Tuscany, now Caprese Michelangelo)|propn
casciano|Casciano|Casciano (San Casciano, a town near Florence)|propn
cattedrale|=|cathedral|n f s
cattivo|=|bad, wicked|adj m s
cenacolo|Cenacolo|the Last Supper (Leonardo's mural in Milan)|propn
chiamano|chiamare|call|v pres 3p
cima|=|top, summit|n f s
circa|=|about, around|adv
circola|circolare|circulates|v pres 3s
colonne|colonna|columns|n f pl
combatte|combattere|fights|v pres 3s
cominciano|cominciare|begin, start|v pres 3p
commercio|=|trade, commerce|n m s
controllo|=|control|n m s
copre|coprire|covers|v pres 3s
coprire|=|to cover|v inf
cosimo|Cosimo|Cosimo|propn
costruisce|costruire|builds|v pres 3s
costruiscono|costruire|build|v pres 3p
cresce|crescere|grows|v pres 3s
crescono|crescere|grow, grow up|v pres 3p
curia|Curia|the Curia (the senate house)|propn
dalle|da + le|from the|prep+art f pl
david|David|the David (Michelangelo's statue)|propn
dipinge|dipingere|paints|v pres 3s
diplomatico|=|diplomat|n m s
disegna|disegnare|draws, designs|v pres 3s
disegno|=|drawing; design, pattern|n m s
diventano|diventare|become|v pres 3p
diversi|diverso|different|adj m pl
doge|=|doge (the elected ruler of Venice)|n m s
domanda|=|question|n f s
doppia|doppio|double|adj f s
dorme|dormire|sleeps|v pres 3s
durano|durare|last|v pres 3p
dure|duro|hard, harsh|adj f pl
edifici|edificio|buildings|n m pl
edificio|=|building|n m s
eleganti|elegante|elegant|adj pl
erutta|eruttare|erupts|v pres 3s
escono|uscire|go out, leave|v pres 3p
esempi|esempio|examples|n m pl
europee|europeo|European|adj f pl
fa|fare|does, makes (fa freddo = it is cold)|v pres 3s
facili|facile|easy|adj pl
fanno|fare|do, make (fare il bagno = to bathe; fare foto = to take photos)|v pres 3p
fare|=|to do, to make|v inf
feroci|feroce|wild, fierce|adj pl
figura|=|figure|n f s
fiorentina|fiorentino|Florentine|adj f s
fiorentino|=|Florentine|adj m s
fiori|fiore|flowers|n m pl
fiorino|=|florin (the gold coin of Florence)|n m s
fontane|fontana|fountains|n f pl
formaggio|=|cheese|n m s
foro|=|forum, the main square of a Roman city|n m s
foto|=|photo, photos|n f
fredde|freddo|cold|adj f pl
frutta|=|fruit|n f s
fuggono|fuggire|flee, run away|v pres 3p
gabbie|gabbia|cages|n f pl
galleria|=|gallery|n f s
geniale|=|brilliant, ingenious|adj s
germania|Germania|Germany|propn
giardini|giardino|gardens|n m pl
giardino|=|garden|n m s
giovani|giovane|young|adj pl
gondola|=|gondola|n f s
governa|governare|governs, rules|v pres 3s
gratuiti|gratuito|free (of charge)|adj m pl
grida|gridare|shouts|v pres 3s
guide|guida|guides|n f pl
gusci|guscio|shells|n m pl
imparano|imparare|learn|v pres 3p
importanti|importante|important|adj pl
incontrano|incontrare|meet|v pres 3p
ingressi|ingresso|entrances|n m pl
invenzione|=|invention|n f s
isola|=|island|n f s
laguna|=|lagoon|n f s
lancia|lanciare|throws|v pres 3s
lanciano|lanciare|throw|v pres 3p
latine|latino|Latin|adj f pl
lato|=|side|n m s
lavora|lavorare|works|v pres 3s
lavorano|lavorare|work|v pres 3p
leggono|leggere|read|v pres 3p
liberare|=|to free|v inf
linee|linea|lines|n f pl
litigano|litigare|quarrel|v pres 3p
londra|Londra|London|propn
louvre|Louvre|the Louvre (a museum in Paris)|propn
lunghi|lungo|long|adj m pl
mantenere|=|to keep, to maintain|v inf
meravigliosa|meraviglioso|wonderful|adj f s
mercato|=|market|n m s
moderne|moderno|modern|adj f pl
monumento|=|monument|n m s
morbide|morbido|soft|adj f pl
muore|morire|dies|v pres 3s
murano|Murano|Murano (an island of Venice, famous for glass)|propn
musicista|=|musician|n s
negozi|negozio|shops|n m pl
nemiche|nemico|enemies (feminine: Rome and Carthage)|n f pl
nemici|nemico|enemies|n m pl
ninfa|=|nymph|n f s
nomi|nome|names|n m pl
nostro|=|our|poss m s
novant'|novanta|ninety|num
nuvola|=|cloud|n f s
olive|oliva|olives|n f pl
operai|operaio|workers|n m pl
opinioni|opinione|opinions|n f pl
oro|=|gold|n m s
oscuro|=|dark|adj m s
otto|=|eight|num
paga|pagare|pays|v pres 3s
palestre|palestra|gyms|n f pl
parigi|Parigi|Paris|propn
passano|passare|pass, go by|v pres 3p
paziente|=|patient|adj s
pesanti|pesante|heavy|adj pl
piano|=|slowly, gently|adv
piante|pianta|plants|n f pl
piccola|piccolo|small, little|adj f s
pieni|pieno|full|adj m pl
poche|poco|few|det f pl
politico|=|politician|n m s
ponti|ponte|bridges|n m pl
portano|portare|bring, carry|v pres 3p
porti|porto|ports, harbours|n m pl
possiamo|potere|we can|v pres 1p
possono|potere|can|v pres 3p
potenti|potente|powerful; the powerful|adj pl
prendono|prendere|take|v pres 3p
prigione|=|prison|n f s
primavera|Primavera|Primavera, "Spring" (a painting by Botticelli)|propn
principale|=|main|adj s
principi|principe|princes|n m pl
problema|=|problem|n m s
proteste|protesta|protests|n f pl
qualche|=|some, a few|det
ragazzi|ragazzo|boys, young people|n m pl
ragazzo|=|boy (da ragazzo = as a boy)|n m s
realistiche|realistico|realistic|adj f pl
relazioni|relazione|reports|n f pl
restano|restare|stay, remain|v pres 3p
risposte|risposta|answers|n f pl
romane|romano|Roman|adj f pl
sa|sapere|knows|v pres 3s
salgono|salire|climb, go up|v pres 3p
san|santo|Saint (before a name)|adj m s
scienziato|=|scientist|n m s
sciopero|=|strike (refusing to work)|n m s
scompare|scomparire|disappears|v pres 3s
scorre|scorrere|flows|v pres 3s
scrive|scrivere|writes|v pres 3s
scultura|=|sculpture|n f s
sedici|=|sixteen|num
segretario|=|secretary|n m s
settecento|Settecento|the eighteenth century (the 1700s)|n m s
settimana|=|week|n f s
soffiano|soffiare|blow|v pres 3p
sorriso|=|smile|n m s
specie|=|kind, sort|n f s
speranza|=|hope|n f s
statua|=|statue|n f s
studia|studiare|studies|v pres 3s
studiano|studiare|study|v pres 3p
successo|=|success (avere successo = to succeed)|n m s
sull'|su + l'|on the|prep+art s
tante|tanto|many, so many|det f pl
teatri|teatro|theatres|n m pl
tempio|=|temple|n m s
tigri|tigre|tigers|n f pl
tipi|tipo|kinds, types|n m pl
tipografo|=|printer|n m s
torna|tornare|comes back, returns|v pres 3s
tornano|tornare|come back, return|v pres 3p
toscana|Toscana|Tuscany|propn
trovo|trovare|I find|v pres 1s
tutta|tutto|all, the whole|det f s
uccide|uccidere|kills|v pres 3s
uffici|ufficio|offices|n m pl
usano|usare|use|v pres 3p
veneziane|veneziano|Venetian|adj f pl
ventisei|=|twenty-six|num
vento|=|wind|n m s
vetro|=|glass|n m s
viaggia|viaggiare|travels|v pres 3s
viaggiano|viaggiare|travel|v pres 3p
vicina|vicino|close, near|adj f s
vince|vincere|wins, defeats|v pres 3s
vino|=|wine|n m s
vive|vivere|lives|v pres 3s
vivono|vivere|live|v pres 3p
vogliono|volere|want|v pres 3p
volano|volare|fly|v pres 3p
vota|votare|votes|v pres 3s
`;
var T_=`
an|An|An (English: \xABa\xBB; part of a book title)|propn
asia|Asia|Asia|propn
aulo|Aulo|Aulus (a Roman first name)|propn
collector|Collector|Collector (English, part of a set name)|propn
dragons|Dragons|Dragons (English, part of a book title)|propn
eiffel|Eiffel|Eiffel (the Eiffel Tower)|propn
ercolano|Ercolano|Herculaneum (a Roman town near Pompeii)|propn
est|=|east|n m s
falcon|Falcon|Falcon (the Millennium Falcon, a Star Wars ship)|propn
giava|Giava|Java (an island of Indonesia)|propn
gira|girare|turn! (giri / gira = you turn)|v imp 2s
hobbit|Hobbit|The Hobbit (a novel by Tolkien)|propn
indonesia|Indonesia|Indonesia|propn
instinct|Instinct|Instinct (English, part of a book title)|propn
marinetti|Marinetti|Marinetti (Futurist poet)|propn
mi|=|myself, me|pron
millennium|Millennium|Millennium (the Millennium Falcon)|propn
nello|in + lo|in the|prep+art m s
nera|nero|black (la Morte Nera = the Death Star)|adj f s
scauro|Scauro|Scaurus (a garum maker in Pompeii)|propn
schiacci|schiacciare|you squash, you crush|v pres 2s
series|Series|Series (English, part of a set name)|propn
shinkai|Shinkai|Shinkai (a Japanese research submarine)|propn
smaug|Smaug|Smaug (the dragon in The Hobbit)|propn
sud|=|south|n m s
tolkien|Tolkien|Tolkien (author of The Hobbit)|propn
torre|=|tower|n f s
ultimate|Ultimate|Ultimate (English, part of a set name)|propn
umbricio|Umbricio|Umbricius (a Roman family name)|propn
abbiamo|avere|we have|v pres 1p
aggiungi|aggiungere|you add|v pres 2s
albero|=|tree|n m s
alcol|=|alcohol|n m s
amano|amare|they love|v pres 3p
amavano|amare|they loved|v impf 3p
analizzato|analizzare|analysed|v pp
angeli|angelo|angels|n m pl
antenati|antenato|ancestors|n m pl
aperta|aperto|open|adj f s
apri|aprire|you open|v pres 2s
avanzati|avanzato|left over|adj m pl
bianca|bianco|white|adj f s
bianco|=|white|adj m s
brevettati|brevettare|patented|v pp m pl
brillare|=|to shine|v inf
bronzo|=|bronze|n m s
cadi|cadere|you fall|v pres 2s
calcoli|calcolo|calculations, plans|n m pl
caserma|=|barracks|n f s
chiesto|chiedere|asked|v pp
chili|chilo|kilos|n m pl
coagularsi|coagulare|to clot|v inf
cobra|=|cobra(s)|n m
conviene|convenire|it's wise, it pays|v pres 3s
costruzioni|costruzione|constructions, buildings|n f pl
costume|=|costume|n m s
crollato|crollare|collapsed|v pp
cromosoma|=|chromosome|n m s
cucina|=|kitchen|n f s
dello|di + lo|of the|prep+art m s
detersivo|=|detergent, washing-up liquid|n m s
dimentica|dimenticare|forgets|v pres 3s
dimenticarlo|dimenticare + lo|to forget it|v inf
disegnati|disegnare|designed|v pp m pl
divini|divino|divine|adj m pl
elmo|=|helmet|n m s
eruzioni|eruzione|eruptions|n f pl
esamina|esaminare|examines|v pres 3s
esperimento|=|experiment|n m s
esseri|essere|beings|n m pl
fai|fare|you do, you make|v pres 2s
felice|=|happy|adj
for|For|for (English, part of a book title)|propn
fragola|=|strawberry|n f s
fragole|fragola|strawberries|n f pl
fuori|=|out, outside|adv
futuristi|futurista|Futurists (an art movement)|n m pl
giapponese|=|Japanese|adj
gigante|=|giant|adj
giganti|gigante|giant|adj pl
gladiatore|=|gladiator|n m s
griglia|=|grille, grid|n f s
imparato|imparare|learned|v pp
impedisce|impedire|prevents|v pres 3s
incredibile|=|incredible|adj
islandese|=|Icelandic|n m s
istinto|=|instinct|n m s
ladro|=|thief|n m s
lasciare|=|to leave|v inf
lenti|lento|slow|adj m pl
liquamen|=|liquamen (Latin: fish sauce)|n
lucidavano|lucidare|they polished|v impf 3p
mandano|mandare|they send|v pres 3p
manifesto|=|manifesto|n m s
meraviglio|meravigliarsi|(I) am amazed|v pres 1s
miglior|migliore|best|adj
mirmillone|=|murmillo (a type of gladiator)|n m s
mix|=|mix|n m s
mosaico|=|mosaic|n m s
nave|=|ship|n f s
n\u0101ga|=|naga (a serpent being from South and Southeast Asian myth)|n m
nostra|nostro|our|det f s
noiose|noioso|boring|adj f pl
noioso|=|boring|adj m s
occhio|=|eye (a occhio nudo = with the naked eye)|n m s
pastasciutta|=|pasta (served with sauce)|n f s
perfette|perfetto|perfect|adj f pl
pericolosi|pericoloso|dangerous|adj m pl
pesa|pesare|weighs|v pres 3s
piena|pieno|full|adj f s
pliniane|pliniano|Plinian (named after Pliny)|adj f pl
po'|poco|a little (un po' di = a bit of)|adv
produttore|=|producer, maker|n m s
progetti|progetto|projects, designs|n m pl
proporre|=|to propose|v inf
quattordici|=|fourteen|num
regola|=|rule|n f s
rendeva|rendere|made (it made them\u2026)|v impf 3s
risposto|rispondere|answered|v pp
ruote|ruota|wheels|n f pl
sale|=|salt (but \xABil DNA sale\xBB = the DNA rises, from salire)|n m s
sapevano|sapere|they knew|v impf 3p
sapone|=|soap|n m s
scavatori|scavatore|diggers, excavators|n m pl
scritto|scrivere|written|v pp
semi|=|half- (semi-divini = half-divine)|pref
serpenti|serpente|snakes|n m pl
sindaco|=|mayor|n m s
sito|=|website|n m s
smesso|smettere|stopped|v pp
smette|smettere|stops|v pres 3s
sopra|=|over, on top|adv
sorride|sorridere|smiles|v pres 3s
sostenitori|sostenitore|supporters|n m pl
sottomarino|=|submarine|n m s
squalo|=|shark|n m s
studiava|studiare|studied, used to study|v impf 3s
succede|succedere|happens|v pres 3s
te|=|you|pron
tengono|tenere|hold|v pres 3p
terzo|=|third|n m s
tesa|=|brim|n f s
testimone|=|witness|n m s
tetto|=|roof|n m s
tipo|=|type, kind|n m s
tirare|=|to pull|v inf
trovano|trovare|are found (si trovano = they are found)|v pres 3p
tuo|=|your|det m s
tuoi|tuo|your|det m pl
umani|umano|humans|n m pl
unico|=|only|adj m s
vedi|vedere|you see|v pres 2s
veleno|=|venom, poison|n m s
vermicelli|=|vermicelli (thin spaghetti)|n m pl
visiera|=|visor|n f s
vivo|=|alive|adj m s
vulcanologi|vulcanologo|volcanologists|n m pl
`;
var MK_=`
abitudini|abitudine|habits|n f pl
agenzia|=|agency|n f s
ami|amare|you love|v pres 2s
anelli|anello|rings|n m pl
anello|=|ring|n m s
apparso|apparire|appeared|v pp m s
attrici|attrice|actresses|n f pl
auguri|augurio|best wishes, congratulations|n m pl
azienda|=|company|n f s
basso|=|low|adj m s
bibita|=|soft drink|n f s
brava|bravo|good, talented (f)|adj f s
bravo|=|good, talented|adj m s
cartellone|=|billboard|n m s
cassaforte|=|safe (for valuables)|n f s
cliente|=|customer|n m s
collegava|collegare|linked, connected|v impf 3s
colorate|colorato|coloured|adj f pl
colpa|=|fault, blame (per colpa di = because of)|n f s
compito|=|task, job|n m s
completa|completare|complete|v imp 2s
complimenti|complimento|congratulations|n m pl
consigliava|consigliare|advised, recommended|v impf 3s
controlla|controllare|controls|v pres 3s
controllato|controllare|controlled|v pp m s
copywriter|=|copywriter (writes advertising text)|n m
costosa|costoso|expensive|adj f s
crisi|=|crisis|n f s
diamante|=|diamond|n m s
diamanti|diamante|diamonds|n m pl
durare|=|to last|v inf
ecco|=|here is, here's the thing|adv
economica|economico|economic|adj f s
economico|=|cheap, economical|adj m s
esatto|=|exactly, correct|adj m s
eventi|evento|events|n m pl
falso|=|false|adj m s
famose|famoso|famous|adj f pl
fidanzamento|=|engagement|n m s
filadelfia|Filadelfia|Philadelphia|propn
frances|Frances|Frances (a name)|propn
funziona|funzionare|works, functions|v pres 3s
gerety|Gerety|Gerety (surname)|propn
ayer|Ayer|Ayer (name of the agency)|propn
beers|Beers|Beers (as in De Beers)|propn
gioielli|gioiello|jewellery, jewels|n m pl
gioiello|=|jewel|n m s
giornali|giornale|newspapers|n m pl
giuste|giusto|right, correct|adj f pl
giusto|=|right, correct|adj m s
guadagna|guadagnare|earns|v pres 3s
guadagno|guadagnare|I earn|v pres 1s
immagini|immagine|pictures, images|n f pl
internet|=|the internet|n m
marketing|=|marketing|n m
metti|mettere|put|v imp 2s
miniere|miniera|mines|n f pl
mmm|=|hmm|interj
mondiale|=|world, global|adj m s
numeri|numero|numbers|n m pl
numero|=|number|n m s
ordine|=|order|n m s
ottima|ottimo|excellent|adj f s
ottimo|=|excellent|adj m s
paio|=|pair|n m s
panino|=|sandwich, roll|n m s
perfetto|=|perfect|adj m s
periodi|periodo|periods|n m pl
perla|=|pearl|n f s
perle|perla|pearls|n f pl
persona|=|person|n f s
prezzo|=|price|n m s
profumo|=|perfume|n m s
quarantamila|=|forty thousand|num
quattromila|=|four thousand|num
quello|=|that|pron
raccontalo|raccontare|tell it|v imp 2s
raccontato|raccontare|told|v pp m s
ragione|=|reason (avere ragione = to be right)|n f s
rara|raro|rare|adj f s
rari|raro|rare|adj m pl
rarissima|raro|extremely rare|adj f s
rarissimi|raro|extremely rare|adj m pl
raro|=|rare|adj m s
regala|regalare|gives (as a gift)|v pres 3s
regalano|regalare|give (as a gift)|v pres 3p
riga|=|line, row|n f s
rimasto|rimanere|stayed, remained|v pp m s
rispondi|rispondere|answer|v imp 2s
rivista|=|magazine|n f s
riviste|rivista|magazines|n f pl
scegli|scegliere|choose|v imp 2s
sede|=|headquarters, base|n f s
serve|servire|is useful, serves|v pres 3s
slogan|=|slogan|n m
spendere|=|to spend|v inf
speso|spendere|spent|v pp m s
sposarmi|sposare|to marry me|v inf
stipendio|=|salary|n m s
strategia|=|strategy|n f s
sudafrica|Sudafrica|South Africa|propn
televisione|=|television|n f s
teneva|tenere|kept, held|v impf 3s
tiene|tenere|keeps, holds|v pres 3s
testi|testo|texts|n m pl
testo|=|text|n m s
trucco|=|trick|n m s
tutte|tutto|all, everyone|adj f pl
vendite|vendita|sales|n f pl
presenta|presentare|presents|v pres 3s
acceso|accendere|lit|v pp
ammalano|ammalarsi|fall ill|v pres 3p
ammalati|ammalarsi|fallen ill|v pp m pl
attore|=|actor|n m s
attori|attore|actors|n m pl
basta|bastare|enough!, stop!|v pres 3s
camice|=|white coat (a doctor's coat)|n m s
camminano|camminare|walk|v pres 3p
cancro|=|cancer|n m s
causa|causare|causes|v pres 3s
cavalli|cavallo|horses|n m pl
cavallo|=|horse|n m s
confermato|confermare|confirmed|v pp
cowboy|=|cowboy|n m s
crea|creare|create!|v imp 2s
cresciute|crescere|grown|v pp f pl
deciso|decidere|decided|v pp
delicata|delicato|mild, delicate|adj f s
dispiace|dispiacere|minds (ti dispiace se…? = do you mind if…?)|v pres 3s
diversa|diverso|different|adj f s
elegante|=|elegant|adj s
esperto|=|expert|n m s
felicità|=|happiness|n f s
fiaccole|fiaccola|torches|n f pl
fiducia|=|trust|n f s
fuma|fumare|smokes|v pres 3s
fumano|fumare|smoke|v pres 3p
fumare|=|to smoke|v inf
fumate|fumare|(you all) smoke|v pres 2p
fumato|fumare|smoked|v pp
fumava|fumare|smoked, used to smoke|v impf 3s
fumavano|fumare|smoked, used to smoke|v impf 3p
fumo|=|smoke; smoking|n m s
furbi|furbo|clever, cunning|adj m pl
giornale|=|newspaper|n m s
governo|=|government|n m s
influencer|=|influencer|n m s
interpretavano|interpretare|played (a role)|v impf 3p
ispirava|ispirare|inspired|v impf 3s
accendino|=|lighter|n m s
immagine|=|image|n f s
lanciato|lanciare|launched|v pp
libero|=|free|adj m s
libertà|=|freedom|n f s
marca|=|brand|n f s
moderna|moderno|modern|adj f s
modo|=|way|n m s
normale|=|normal|adj s
ovunque|=|everywhere|adv
pasqua|=|Easter|n f s
passo|=|step|n m s
peccato|=|shame, pity|n m s
pericoloso|=|dangerous|adj m s
pioniere|=|pioneer|n m s
polmoni|polmone|lungs|n m pl
presentava|presentare|presented|v impf 3s
prometteva|promettere|promised|v impf 3s
provoca|provocare|causes|v pres 3s
pubbliche|pubblico|public|adj f pl
puzza|puzzare|stinks|v pres 3s
qualsiasi|=|any|adj
rapporto|=|report|n m s
regalato|regalare|given (as a present)|v pp
respira|respirare|breathe!|v imp 2s
salotto|=|living room|n m s
salute|=|health|n f s
scandalo|=|scandal|n m s
scopriamo|scoprire|we find out|v pres 1p
sembrava|sembrare|seemed|v impf 3s
sfilata|=|parade|n f s
sigaretta|=|cigarette|n f s
sigarette|sigaretta|cigarettes|n f pl
sorprendente|=|surprising|adj s
stecca|=|carton (of cigarettes)|n f s
tabacco|=|tobacco|n m s
tantissimo|=|enormously, very much|adv
trasformarla|trasformare|to turn it (into)|v inf
trucchi|trucco|tricks|n m pl
vieta|vietare|bans|v pres 3s
vietare|=|to ban|v inf
vietata|vietato|banned, forbidden|adj f s
vietato|=|forbidden, banned|adj m s
cielo|=|sky|n m s
spedito|spedire|sent|v pp
gioielliere|=|jeweller|n m s
carati|carato|carats|n m pl
rocce|roccia|rocks|n f pl
`;
var PV_=`
abbastanza|abbastanza|enough, fairly|adverb||
abbiamo|avere|we have|verb|presente, 1st person plural|
abita|abitare|he/she lives|verb|presente, 3rd person singular|
abitando|abitare|living|verb|gerundio|
abitano|abitare|they live|verb|presente, 3rd person plural|
abitare|abitare|to live|verb|infinitive|
abitata|abitare|lived|verb (past participle)|feminine singular|
abitate|abitare|you all live|verb|presente, 2nd person plural|
abitati|abitare|lived|verb (past participle)|masculine plural|
abitato|abitare|lived|verb (past participle)|masculine singular|
abitava|abitare|he/she used to live|verb|imperfetto, 3rd person singular|
abitavamo|abitare|we used to live|verb|imperfetto, 1st person plural|
abitavano|abitare|they used to live|verb|imperfetto, 3rd person plural|
abitavate|abitare|you all used to live|verb|imperfetto, 2nd person plural|
abitavi|abitare|you used to live|verb|imperfetto, 2nd person singular|
abitavo|abitare|I used to live|verb|imperfetto, 1st person singular|
abiterai|abitare|you will live|verb|futuro semplice, 2nd person singular|
abiteranno|abitare|they will live|verb|futuro semplice, 3rd person plural|
abiterebbe|abitare|he/she would live|verb|condizionale presente, 3rd person singular|
abiterebbero|abitare|they would live|verb|condizionale presente, 3rd person plural|
abiterei|abitare|I would live|verb|condizionale presente, 1st person singular|
abiteremmo|abitare|we would live|verb|condizionale presente, 1st person plural|
abiteremo|abitare|we will live|verb|futuro semplice, 1st person plural|
abitereste|abitare|you all would live|verb|condizionale presente, 2nd person plural|
abiteresti|abitare|you would live|verb|condizionale presente, 2nd person singular|
abiterete|abitare|you all will live|verb|futuro semplice, 2nd person plural|
abiter\u00e0|abitare|he/she will live|verb|futuro semplice, 3rd person singular|
abiter\u00f2|abitare|I will live|verb|futuro semplice, 1st person singular|
abiti|abitare|you live|verb|presente, 2nd person singular|
abitiamo|abitare|we live|verb|presente, 1st person plural|
abito|abitare|I live|verb|presente, 1st person singular|
accanto|accanto|next to|adverb||
addormenta|addormentarsi|he/she falls asleep|verb (reflexive)|presente, 3rd person singular|
addormentando|addormentarsi|falling asleep|verb|gerundio|
addormentano|addormentarsi|they fall asleep|verb (reflexive)|presente, 3rd person plural|
addormentarsi|addormentarsi|to fall asleep|verb|infinitive|
addormentata|addormentarsi|fell asleep|verb (past participle)|feminine singular|
addormentate|addormentarsi|you all fall asleep|verb (reflexive)|presente, 2nd person plural|
addormentati|addormentarsi|fell asleep|verb (past participle)|masculine plural|
addormentato|addormentarsi|fell asleep|verb (past participle)|masculine singular|
addormentava|addormentarsi|he/she used to fall asleep|verb (reflexive)|imperfetto, 3rd person singular|
addormentavamo|addormentarsi|we used to fall asleep|verb (reflexive)|imperfetto, 1st person plural|
addormentavano|addormentarsi|they used to fall asleep|verb (reflexive)|imperfetto, 3rd person plural|
addormentavate|addormentarsi|you all used to fall asleep|verb (reflexive)|imperfetto, 2nd person plural|
addormentavi|addormentarsi|you used to fall asleep|verb (reflexive)|imperfetto, 2nd person singular|
addormentavo|addormentarsi|I used to fall asleep|verb (reflexive)|imperfetto, 1st person singular|
addormenterai|addormentarsi|you will fall asleep|verb (reflexive)|futuro semplice, 2nd person singular|
addormenteranno|addormentarsi|they will fall asleep|verb (reflexive)|futuro semplice, 3rd person plural|
addormenterebbe|addormentarsi|he/she would fall asleep|verb (reflexive)|condizionale presente, 3rd person singular|
addormenterebbero|addormentarsi|they would fall asleep|verb (reflexive)|condizionale presente, 3rd person plural|
addormenterei|addormentarsi|I would fall asleep|verb (reflexive)|condizionale presente, 1st person singular|
addormenteremmo|addormentarsi|we would fall asleep|verb (reflexive)|condizionale presente, 1st person plural|
addormenteremo|addormentarsi|we will fall asleep|verb (reflexive)|futuro semplice, 1st person plural|
addormentereste|addormentarsi|you all would fall asleep|verb (reflexive)|condizionale presente, 2nd person plural|
addormenteresti|addormentarsi|you would fall asleep|verb (reflexive)|condizionale presente, 2nd person singular|
addormenterete|addormentarsi|you all will fall asleep|verb (reflexive)|futuro semplice, 2nd person plural|
addormenter\u00e0|addormentarsi|he/she will fall asleep|verb (reflexive)|futuro semplice, 3rd person singular|
addormenter\u00f2|addormentarsi|I will fall asleep|verb (reflexive)|futuro semplice, 1st person singular|
addormenti|addormentarsi|you fall asleep|verb (reflexive)|presente, 2nd person singular|
addormentiamo|addormentarsi|we fall asleep|verb (reflexive)|presente, 1st person plural|
addormento|addormentarsi|I fall asleep|verb (reflexive)|presente, 1st person singular|
agosto|agosto|August|noun|masculine singular|
aiuta|aiutare|he/she helps|verb|presente, 3rd person singular|
aiutando|aiutare|helping|verb|gerundio|
aiutano|aiutare|they help|verb|presente, 3rd person plural|
aiutare|aiutare|to help|verb|infinitive|
aiutarmi|aiutare + mi|to help me|verb + pronoun|infinitive|
aiutata|aiutare|helped|verb (past participle)|feminine singular|
aiutate|aiutare|you all help|verb|presente, 2nd person plural|
aiutati|aiutare|helped|verb (past participle)|masculine plural|
aiutato|aiutare|helped|verb (past participle)|masculine singular|
aiutava|aiutare|he/she used to help|verb|imperfetto, 3rd person singular|
aiutavamo|aiutare|we used to help|verb|imperfetto, 1st person plural|
aiutavano|aiutare|they used to help|verb|imperfetto, 3rd person plural|
aiutavate|aiutare|you all used to help|verb|imperfetto, 2nd person plural|
aiutavi|aiutare|you used to help|verb|imperfetto, 2nd person singular|
aiutavo|aiutare|I used to help|verb|imperfetto, 1st person singular|
aiuterai|aiutare|you will help|verb|futuro semplice, 2nd person singular|
aiuteranno|aiutare|they will help|verb|futuro semplice, 3rd person plural|
aiuterebbe|aiutare|he/she would help|verb|condizionale presente, 3rd person singular|
aiuterebbero|aiutare|they would help|verb|condizionale presente, 3rd person plural|
aiuterei|aiutare|I would help|verb|condizionale presente, 1st person singular|
aiuteremmo|aiutare|we would help|verb|condizionale presente, 1st person plural|
aiuteremo|aiutare|we will help|verb|futuro semplice, 1st person plural|
aiutereste|aiutare|you all would help|verb|condizionale presente, 2nd person plural|
aiuteresti|aiutare|you would help|verb|condizionale presente, 2nd person singular|
aiuterete|aiutare|you all will help|verb|futuro semplice, 2nd person plural|
aiuter\u00e0|aiutare|he/she will help|verb|futuro semplice, 3rd person singular|
aiuter\u00f2|aiutare|I will help|verb|futuro semplice, 1st person singular|
aiuti|aiutare|you help|verb|presente, 2nd person singular|
aiutiamo|aiutare|we help|verb|presente, 1st person plural|
aiuto|aiutare|I help|verb|presente, 1st person singular|
alberi|albero|trees|noun|masculine plural|
albero|albero|tree|noun|masculine singular|
all'una|all'una|at one o'clock|preposition + article||
alza|alzarsi|he/she gets up|verb (reflexive)|presente, 3rd person singular|
alzando|alzarsi|getting up|verb|gerundio|
alzano|alzarsi|they get up|verb (reflexive)|presente, 3rd person plural|
alzarsi|alzarsi|to get up|verb|infinitive|
alzata|alzarsi|got up|verb (past participle)|feminine singular|
alzate|alzarsi|you all get up|verb (reflexive)|presente, 2nd person plural|
alzati|alzarsi|got up|verb (past participle)|masculine plural|
alzato|alzarsi|got up|verb (past participle)|masculine singular|
alzava|alzarsi|he/she used to get up|verb (reflexive)|imperfetto, 3rd person singular|
alzavamo|alzarsi|we used to get up|verb (reflexive)|imperfetto, 1st person plural|
alzavano|alzarsi|they used to get up|verb (reflexive)|imperfetto, 3rd person plural|
alzavate|alzarsi|you all used to get up|verb (reflexive)|imperfetto, 2nd person plural|
alzavi|alzarsi|you used to get up|verb (reflexive)|imperfetto, 2nd person singular|
alzavo|alzarsi|I used to get up|verb (reflexive)|imperfetto, 1st person singular|
alzerai|alzarsi|you will get up|verb (reflexive)|futuro semplice, 2nd person singular|
alzeranno|alzarsi|they will get up|verb (reflexive)|futuro semplice, 3rd person plural|
alzerebbe|alzarsi|he/she would get up|verb (reflexive)|condizionale presente, 3rd person singular|
alzerebbero|alzarsi|they would get up|verb (reflexive)|condizionale presente, 3rd person plural|
alzerei|alzarsi|I would get up|verb (reflexive)|condizionale presente, 1st person singular|
alzeremmo|alzarsi|we would get up|verb (reflexive)|condizionale presente, 1st person plural|
alzeremo|alzarsi|we will get up|verb (reflexive)|futuro semplice, 1st person plural|
alzereste|alzarsi|you all would get up|verb (reflexive)|condizionale presente, 2nd person plural|
alzeresti|alzarsi|you would get up|verb (reflexive)|condizionale presente, 2nd person singular|
alzerete|alzarsi|you all will get up|verb (reflexive)|futuro semplice, 2nd person plural|
alzer\u00e0|alzarsi|he/she will get up|verb (reflexive)|futuro semplice, 3rd person singular|
alzer\u00f2|alzarsi|I will get up|verb (reflexive)|futuro semplice, 1st person singular|
alzi|alzarsi|you get up|verb (reflexive)|presente, 2nd person singular|
alziamo|alzarsi|we get up|verb (reflexive)|presente, 1st person plural|
alzo|alzarsi|I get up|verb (reflexive)|presente, 1st person singular|
americana|americano|American|adjective|feminine singular|
americane|americano|American|adjective|feminine plural|
americani|americano|American|adjective|masculine plural|
americano|americano|American|adjective|masculine singular|
amica|amica|friend (f.)|noun|feminine singular|
amiche|amica|friends (f.)|noun|feminine plural|
amici|amico|friends|noun|masculine plural|
amico|amico|friend|noun|masculine singular|
andando|andare|going|verb|gerundio|
andare|andare|to go|verb|infinitive|
andata|andare|gone|verb (past participle)|feminine singular|
andate|andare|you all go|verb|presente, 2nd person plural|
andati|andare|gone|verb (past participle)|masculine plural|
andato|andare|gone|verb (past participle)|masculine singular|
andava|andare|he/she used to go|verb|imperfetto, 3rd person singular|
andavamo|andare|we used to go|verb|imperfetto, 1st person plural|
andavano|andare|they used to go|verb|imperfetto, 3rd person plural|
andavate|andare|you all used to go|verb|imperfetto, 2nd person plural|
andavi|andare|you used to go|verb|imperfetto, 2nd person singular|
andavo|andare|I used to go|verb|imperfetto, 1st person singular|
andiamo|andare|we go|verb|presente, 1st person plural|
andrai|andare|you will go|verb|futuro semplice, 2nd person singular|
andranno|andare|they will go|verb|futuro semplice, 3rd person plural|
andrebbe|andare|he/she would go|verb|condizionale presente, 3rd person singular|
andrebbero|andare|they would go|verb|condizionale presente, 3rd person plural|
andrei|andare|I would go|verb|condizionale presente, 1st person singular|
andremmo|andare|we would go|verb|condizionale presente, 1st person plural|
andremo|andare|we will go|verb|futuro semplice, 1st person plural|
andreste|andare|you all would go|verb|condizionale presente, 2nd person plural|
andresti|andare|you would go|verb|condizionale presente, 2nd person singular|
andrete|andare|you all will go|verb|futuro semplice, 2nd person plural|
andr\u00e0|andare|he/she will go|verb|futuro semplice, 3rd person singular|
andr\u00f2|andare|I will go|verb|futuro semplice, 1st person singular|
anna|anna|Anna (name)|proper noun||
anno|anno|year|noun|masculine singular|
aperta|aprire|opened|verb (past participle)|feminine singular|
aperte|aprire|opened|verb (past participle)|feminine plural|
aperti|aprire|opened|verb (past participle)|masculine plural|
aperto|aprire|opened|verb (past participle)|masculine singular|
appena|appena|just, as soon as|adverb||
appetito|appetito|appetite|noun|masculine singular|
aprano|aprire|(that) they open|verb|congiuntivo|
apre|aprire|he/she opens|verb|presente, 3rd person singular|
aprendo|aprire|opening|verb|gerundio|
apri|aprire|you open|verb|presente, 2nd person singular|
apriamo|aprire|we open|verb|presente, 1st person plural|
aprile|aprile|April|noun|masculine singular|
aprirai|aprire|you will open|verb|futuro semplice, 2nd person singular|
apriranno|aprire|they will open|verb|futuro semplice, 3rd person plural|
aprire|aprire|to open|verb|infinitive|
aprirebbe|aprire|he/she would open|verb|condizionale presente, 3rd person singular|
aprirebbero|aprire|they would open|verb|condizionale presente, 3rd person plural|
aprirei|aprire|I would open|verb|condizionale presente, 1st person singular|
apriremmo|aprire|we would open|verb|condizionale presente, 1st person plural|
apriremo|aprire|we will open|verb|futuro semplice, 1st person plural|
aprireste|aprire|you all would open|verb|condizionale presente, 2nd person plural|
apriresti|aprire|you would open|verb|condizionale presente, 2nd person singular|
aprirete|aprire|you all will open|verb|futuro semplice, 2nd person plural|
aprir\u00e0|aprire|he/she will open|verb|futuro semplice, 3rd person singular|
aprir\u00f2|aprire|I will open|verb|futuro semplice, 1st person singular|
aprite|aprire|you all open|verb|presente, 2nd person plural|
apriva|aprire|he/she used to open|verb|imperfetto, 3rd person singular|
aprivamo|aprire|we used to open|verb|imperfetto, 1st person plural|
aprivano|aprire|they used to open|verb|imperfetto, 3rd person plural|
aprivate|aprire|you all used to open|verb|imperfetto, 2nd person plural|
aprivi|aprire|you used to open|verb|imperfetto, 2nd person singular|
aprivo|aprire|I used to open|verb|imperfetto, 1st person singular|
apro|aprire|I open|verb|presente, 1st person singular|
aprono|aprire|they open|verb|presente, 3rd person plural|
arance|arancia|oranges|noun|feminine plural|
arancia|arancia|orange (fruit)|noun|feminine singular|
arancione|arancione|orange|adjective|masculine singular|
arancioni|arancione|orange|adjective|masculine plural|
archeologi|archeologo|archaeologists|noun|masculine plural|
archeologo|archeologo|archaeologist|noun|masculine singular|
arriva|arrivare|he/she arrives|verb|presente, 3rd person singular|
arrivando|arrivare|arriving|verb|gerundio|
arrivano|arrivare|they arrive|verb|presente, 3rd person plural|
arrivare|arrivare|to arrive|verb|infinitive|
arrivata|arrivare|arrived|verb (past participle)|feminine singular|
arrivate|arrivare|you all arrive|verb|presente, 2nd person plural|
arrivati|arrivare|arrived|verb (past participle)|masculine plural|
arrivato|arrivare|arrived|verb (past participle)|masculine singular|
arrivava|arrivare|he/she used to arrive|verb|imperfetto, 3rd person singular|
arrivavamo|arrivare|we used to arrive|verb|imperfetto, 1st person plural|
arrivavano|arrivare|they used to arrive|verb|imperfetto, 3rd person plural|
arrivavate|arrivare|you all used to arrive|verb|imperfetto, 2nd person plural|
arrivavi|arrivare|you used to arrive|verb|imperfetto, 2nd person singular|
arrivavo|arrivare|I used to arrive|verb|imperfetto, 1st person singular|
arriverai|arrivare|you will arrive|verb|futuro semplice, 2nd person singular|
arriveranno|arrivare|they will arrive|verb|futuro semplice, 3rd person plural|
arriverebbe|arrivare|he/she would arrive|verb|condizionale presente, 3rd person singular|
arriverebbero|arrivare|they would arrive|verb|condizionale presente, 3rd person plural|
arriverei|arrivare|I would arrive|verb|condizionale presente, 1st person singular|
arriveremmo|arrivare|we would arrive|verb|condizionale presente, 1st person plural|
arriveremo|arrivare|we will arrive|verb|futuro semplice, 1st person plural|
arrivereste|arrivare|you all would arrive|verb|condizionale presente, 2nd person plural|
arriveresti|arrivare|you would arrive|verb|condizionale presente, 2nd person singular|
arriverete|arrivare|you all will arrive|verb|futuro semplice, 2nd person plural|
arriver\u00e0|arrivare|he/she will arrive|verb|futuro semplice, 3rd person singular|
arriver\u00f2|arrivare|I will arrive|verb|futuro semplice, 1st person singular|
arrivi|arrivare|you arrive|verb|presente, 2nd person singular|
arriviamo|arrivare|we arrive|verb|presente, 1st person plural|
arrivo|arrivare|I arrive|verb|presente, 1st person singular|
ascolta|ascoltare|he/she listens|verb|presente, 3rd person singular|
ascoltando|ascoltare|listening|verb|gerundio|
ascoltano|ascoltare|they listen|verb|presente, 3rd person plural|
ascoltare|ascoltare|to listen|verb|infinitive|
ascoltata|ascoltare|listened|verb (past participle)|feminine singular|
ascoltate|ascoltare|you all listen|verb|presente, 2nd person plural|
ascoltati|ascoltare|listened|verb (past participle)|masculine plural|
ascoltato|ascoltare|listened|verb (past participle)|masculine singular|
ascoltava|ascoltare|he/she used to listen|verb|imperfetto, 3rd person singular|
ascoltavamo|ascoltare|we used to listen|verb|imperfetto, 1st person plural|
ascoltavano|ascoltare|they used to listen|verb|imperfetto, 3rd person plural|
ascoltavate|ascoltare|you all used to listen|verb|imperfetto, 2nd person plural|
ascoltavi|ascoltare|you used to listen|verb|imperfetto, 2nd person singular|
ascoltavo|ascoltare|I used to listen|verb|imperfetto, 1st person singular|
ascolterai|ascoltare|you will listen|verb|futuro semplice, 2nd person singular|
ascolteranno|ascoltare|they will listen|verb|futuro semplice, 3rd person plural|
ascolterebbe|ascoltare|he/she would listen|verb|condizionale presente, 3rd person singular|
ascolterebbero|ascoltare|they would listen|verb|condizionale presente, 3rd person plural|
ascolterei|ascoltare|I would listen|verb|condizionale presente, 1st person singular|
ascolteremmo|ascoltare|we would listen|verb|condizionale presente, 1st person plural|
ascolteremo|ascoltare|we will listen|verb|futuro semplice, 1st person plural|
ascoltereste|ascoltare|you all would listen|verb|condizionale presente, 2nd person plural|
ascolteresti|ascoltare|you would listen|verb|condizionale presente, 2nd person singular|
ascolterete|ascoltare|you all will listen|verb|futuro semplice, 2nd person plural|
ascolter\u00e0|ascoltare|he/she will listen|verb|futuro semplice, 3rd person singular|
ascolter\u00f2|ascoltare|I will listen|verb|futuro semplice, 1st person singular|
ascolti|ascoltare|you listen|verb|presente, 2nd person singular|
ascoltiamo|ascoltare|we listen|verb|presente, 1st person plural|
ascolto|ascoltare|I listen|verb|presente, 1st person singular|
aspetta|aspettare|he/she waits|verb|presente, 3rd person singular|
aspettando|aspettare|waiting|verb|gerundio|
aspettano|aspettare|they wait|verb|presente, 3rd person plural|
aspettare|aspettare|to wait|verb|infinitive|
aspettata|aspettare|waited|verb (past participle)|feminine singular|
aspettate|aspettare|you all wait|verb|presente, 2nd person plural|
aspettati|aspettare|waited|verb (past participle)|masculine plural|
aspettato|aspettare|waited|verb (past participle)|masculine singular|
aspettava|aspettare|he/she used to wait|verb|imperfetto, 3rd person singular|
aspettavamo|aspettare|we used to wait|verb|imperfetto, 1st person plural|
aspettavano|aspettare|they used to wait|verb|imperfetto, 3rd person plural|
aspettavate|aspettare|you all used to wait|verb|imperfetto, 2nd person plural|
aspettavi|aspettare|you used to wait|verb|imperfetto, 2nd person singular|
aspettavo|aspettare|I used to wait|verb|imperfetto, 1st person singular|
aspetterai|aspettare|you will wait|verb|futuro semplice, 2nd person singular|
aspetteranno|aspettare|they will wait|verb|futuro semplice, 3rd person plural|
aspetterebbe|aspettare|he/she would wait|verb|condizionale presente, 3rd person singular|
aspetterebbero|aspettare|they would wait|verb|condizionale presente, 3rd person plural|
aspetterei|aspettare|I would wait|verb|condizionale presente, 1st person singular|
aspetteremmo|aspettare|we would wait|verb|condizionale presente, 1st person plural|
aspetteremo|aspettare|we will wait|verb|futuro semplice, 1st person plural|
aspettereste|aspettare|you all would wait|verb|condizionale presente, 2nd person plural|
aspetteresti|aspettare|you would wait|verb|condizionale presente, 2nd person singular|
aspetterete|aspettare|you all will wait|verb|futuro semplice, 2nd person plural|
aspetter\u00e0|aspettare|he/she will wait|verb|futuro semplice, 3rd person singular|
aspetter\u00f2|aspettare|I will wait|verb|futuro semplice, 1st person singular|
aspetti|aspettare|you wait|verb|presente, 2nd person singular|
aspettiamo|aspettare|we wait|verb|presente, 1st person plural|
aspetto|aspettare|I wait|verb|presente, 1st person singular|
attentamente|attentamente|carefully|adverb||
auto|auto|car|noun|feminine singular|
autunno|autunno|autumn|noun|masculine singular|
avendo|avere|having|verb|gerundio|
avere|avere|to have|verb|infinitive|
avete|avere|you all have|verb|presente, 2nd person plural|
aveva|avere|he/she used to have|verb|imperfetto, 3rd person singular|
avevamo|avere|we used to have|verb|imperfetto, 1st person plural|
avevano|avere|they used to have|verb|imperfetto, 3rd person plural|
avevate|avere|you all used to have|verb|imperfetto, 2nd person plural|
avevi|avere|you used to have|verb|imperfetto, 2nd person singular|
avevo|avere|I used to have|verb|imperfetto, 1st person singular|
avrai|avere|you will have|verb|futuro semplice, 2nd person singular|
avranno|avere|they will have|verb|futuro semplice, 3rd person plural|
avrebbe|avere|he/she would have|verb|condizionale presente, 3rd person singular|
avrebbero|avere|they would have|verb|condizionale presente, 3rd person plural|
avrei|avere|I would have|verb|condizionale presente, 1st person singular|
avremmo|avere|we would have|verb|condizionale presente, 1st person plural|
avremo|avere|we will have|verb|futuro semplice, 1st person plural|
avreste|avere|you all would have|verb|condizionale presente, 2nd person plural|
avresti|avere|you would have|verb|condizionale presente, 2nd person singular|
avrete|avere|you all will have|verb|futuro semplice, 2nd person plural|
avr\u00e0|avere|he/she will have|verb|futuro semplice, 3rd person singular|
avr\u00f2|avere|I will have|verb|futuro semplice, 1st person singular|
avuta|avere|had|verb (past participle)|feminine singular|
avute|avere|had|verb (past participle)|feminine plural|
avuti|avere|had|verb (past participle)|masculine plural|
avuto|avere|had|verb (past participle)|masculine singular|
azzurra|azzurro|light blue|adjective|feminine singular|
azzurre|azzurro|light blue|adjective|feminine plural|
azzurri|azzurro|light blue|adjective|masculine plural|
azzurro|azzurro|light blue|adjective|masculine singular|
bagni|bagno|bathrooms|noun|masculine plural|
bagno|bagno|bathroom|noun|masculine singular|
banana|banana|banana|noun|feminine singular|
banane|banana|bananas|noun|feminine plural|
bandiera|bandiera|flag|noun|feminine singular|
bandiere|bandiera|flags|noun|feminine plural|
bar|bar|caf\u00e9, bar|noun|masculine singular|
bari|bari|Bari|proper noun||
bel|bello|beautiful (before a noun)|adjective|masculine singular|
bella|bello|beautiful|adjective|feminine singular|
belle|bello|beautiful|adjective|feminine plural|
belli|bello|beautiful|adjective|masculine plural|
bellissima|bellissimo|very beautiful|adjective|feminine singular|
bello|bello|beautiful|adjective|masculine singular|
bere|bere|to drink|verb|infinitive|
berlino|berlino|Berlin|proper noun||
berrai|bere|you will drink|verb|futuro semplice, 2nd person singular|
berranno|bere|they will drink|verb|futuro semplice, 3rd person plural|
berrebbe|bere|he/she would drink|verb|condizionale presente, 3rd person singular|
berrebbero|bere|they would drink|verb|condizionale presente, 3rd person plural|
berrei|bere|I would drink|verb|condizionale presente, 1st person singular|
berremmo|bere|we would drink|verb|condizionale presente, 1st person plural|
berremo|bere|we will drink|verb|futuro semplice, 1st person plural|
berreste|bere|you all would drink|verb|condizionale presente, 2nd person plural|
berresti|bere|you would drink|verb|condizionale presente, 2nd person singular|
berrete|bere|you all will drink|verb|futuro semplice, 2nd person plural|
berr\u00e0|bere|he/she will drink|verb|futuro semplice, 3rd person singular|
berr\u00f2|bere|I will drink|verb|futuro semplice, 1st person singular|
beve|bere|he/she drinks|verb|presente, 3rd person singular|
bevendo|bere|drinking|verb|gerundio|
bevete|bere|you all drink|verb|presente, 2nd person plural|
beveva|bere|he/she used to drink|verb|imperfetto, 3rd person singular|
bevevamo|bere|we used to drink|verb|imperfetto, 1st person plural|
bevevano|bere|they used to drink|verb|imperfetto, 3rd person plural|
bevevate|bere|you all used to drink|verb|imperfetto, 2nd person plural|
bevevi|bere|you used to drink|verb|imperfetto, 2nd person singular|
bevevo|bere|I used to drink|verb|imperfetto, 1st person singular|
bevi|bere|you drink|verb|presente, 2nd person singular|
beviamo|bere|we drink|verb|presente, 1st person plural|
bevo|bere|I drink|verb|presente, 1st person singular|
bevono|bere|they drink|verb|presente, 3rd person plural|
bevuta|bere|drunk|verb (past participle)|feminine singular|
bevute|bere|drunk|verb (past participle)|feminine plural|
bevuti|bere|drunk|verb (past participle)|masculine plural|
bevuto|bere|drunk|verb (past participle)|masculine singular|
bianca|bianco|white|adjective|feminine singular|
biance|bianco|white|adjective|feminine plural|
bianche|bianco|white|adjective|feminine plural|
bianchi|bianco|white|adjective|masculine plural|
bianci|bianco|white|adjective|masculine plural|
bianco|bianco|white|adjective|masculine singular|
bicchiere|bicchiere|glass|noun|masculine singular|
bicchieri|bicchiere|glasses|noun|masculine plural|
bici|bici|bike|noun|feminine singular|
biglietti|biglietto|tickets|noun|masculine plural|
biglietto|biglietto|ticket|noun|masculine singular|
binari|binario|platforms|noun|masculine plural|
binario|binario|platform, track|noun|masculine singular|
birra|birra|beer|noun|feminine singular|
biscotti|biscotto|biscuits|noun|masculine plural|
biscotto|biscotto|biscuit, cookie|noun|masculine singular|
blu|blu|blue|adjective|masculine singular|
bocca|bocca|mouth|noun|feminine singular|
bocche|bocca|mouths|noun|feminine plural|
bologna|bologna|Bologna|proper noun||
borsa|borsa|bag|noun|feminine singular|
bottoncini|bottoncini|little buttons|noun|masculine plural|
braccia|braccio|arms|noun|masculine plural|
braccio|braccio|arm|noun|masculine singular|
brutta|brutto|ugly, bad|adjective|feminine singular|
brutte|brutto|ugly, bad|adjective|feminine plural|
brutti|brutto|ugly, bad|adjective|masculine plural|
brutto|brutto|ugly, bad|adjective|masculine singular|
buona|buono|good|adjective|feminine singular|
buone|buono|good|adjective|feminine plural|
buongiorno|buongiorno|good morning|interjection||
buoni|buono|good|adjective|masculine plural|
buonissimo|buonissimo|very good|adjective|masculine singular|
buono|buono|good|adjective|masculine singular|
c'era|esserci|there was|verb|imperfetto|
c'erano|esserci|there were|verb|imperfetto|
c'\u00e8|esserci|there is|verb|presente|
caff\u00e8|caff\u00e8|coffee|noun|masculine singular|
calcio|calcio|football|noun|masculine singular|
camberai|cambiare|you will change|verb|futuro semplice, 2nd person singular|
camberanno|cambiare|they will change|verb|futuro semplice, 3rd person plural|
camberebbe|cambiare|he/she would change|verb|condizionale presente, 3rd person singular|
camberebbero|cambiare|they would change|verb|condizionale presente, 3rd person plural|
camberei|cambiare|I would change|verb|condizionale presente, 1st person singular|
camberemmo|cambiare|we would change|verb|condizionale presente, 1st person plural|
camberemo|cambiare|we will change|verb|futuro semplice, 1st person plural|
cambereste|cambiare|you all would change|verb|condizionale presente, 2nd person plural|
camberesti|cambiare|you would change|verb|condizionale presente, 2nd person singular|
camberete|cambiare|you all will change|verb|futuro semplice, 2nd person plural|
camber\u00e0|cambiare|he/she will change|verb|futuro semplice, 3rd person singular|
camber\u00f2|cambiare|I will change|verb|futuro semplice, 1st person singular|
cambi|cambiare|you change|verb|presente, 2nd person singular|
cambia|cambiare|he/she changes|verb|presente, 3rd person singular|
cambiamo|cambiare|we change|verb|presente, 1st person plural|
cambiando|cambiare|changing|verb|gerundio|
cambiano|cambiare|they change|verb|presente, 3rd person plural|
cambiare|cambiare|to change|verb|infinitive|
cambiata|cambiare|changed|verb (past participle)|feminine singular|
cambiate|cambiare|you all change|verb|presente, 2nd person plural|
cambiati|cambiare|changed|verb (past participle)|masculine plural|
cambiato|cambiare|changed|verb (past participle)|masculine singular|
cambiava|cambiare|he/she used to change|verb|imperfetto, 3rd person singular|
cambiavamo|cambiare|we used to change|verb|imperfetto, 1st person plural|
cambiavano|cambiare|they used to change|verb|imperfetto, 3rd person plural|
cambiavate|cambiare|you all used to change|verb|imperfetto, 2nd person plural|
cambiavi|cambiare|you used to change|verb|imperfetto, 2nd person singular|
cambiavo|cambiare|I used to change|verb|imperfetto, 1st person singular|
cambio|cambiare|I change|verb|presente, 1st person singular|
cameriere|cameriere|waiter|noun|masculine singular|
camerieri|cameriere|waiters|noun|masculine plural|
camicia|camicia|shirt|noun|feminine singular|
camminavamo|camminare|we used to walk|verb|imperfetto, 1st person plural|
cammino|camminare|I walk|verb|presente, 1st person singular|
cane|cane|dog|noun|masculine singular|
cani|cane|dogs|noun|masculine plural|
canzoni|canzone|songs|noun|feminine plural|
capendo|capire|understanding|verb|gerundio|
capiamo|capire|we understand|verb|presente, 1st person plural|
capirai|capire|you will understand|verb|futuro semplice, 2nd person singular|
capiranno|capire|they will understand|verb|futuro semplice, 3rd person plural|
capire|capire|to understand|verb|infinitive|
capirebbe|capire|he/she would understand|verb|condizionale presente, 3rd person singular|
capirebbero|capire|they would understand|verb|condizionale presente, 3rd person plural|
capirei|capire|I would understand|verb|condizionale presente, 1st person singular|
capiremmo|capire|we would understand|verb|condizionale presente, 1st person plural|
capiremo|capire|we will understand|verb|futuro semplice, 1st person plural|
capireste|capire|you all would understand|verb|condizionale presente, 2nd person plural|
capiresti|capire|you would understand|verb|condizionale presente, 2nd person singular|
capirete|capire|you all will understand|verb|futuro semplice, 2nd person plural|
capir\u00e0|capire|he/she will understand|verb|futuro semplice, 3rd person singular|
capir\u00f2|capire|I will understand|verb|futuro semplice, 1st person singular|
capisce|capire|he/she understands|verb|presente, 3rd person singular|
capisci|capire|you understand|verb|presente, 2nd person singular|
capisco|capire|I understand|verb|presente, 1st person singular|
capiscono|capire|they understand|verb|presente, 3rd person plural|
capita|capire|understood|verb (past participle)|feminine singular|
capite|capire|you all understand|verb|presente, 2nd person plural|
capiti|capire|understood|verb (past participle)|masculine plural|
capito|capire|understood|verb (past participle)|masculine singular|
capiva|capire|he/she used to understand|verb|imperfetto, 3rd person singular|
capivamo|capire|we used to understand|verb|imperfetto, 1st person plural|
capivano|capire|they used to understand|verb|imperfetto, 3rd person plural|
capivate|capire|you all used to understand|verb|imperfetto, 2nd person plural|
capivi|capire|you used to understand|verb|imperfetto, 2nd person singular|
capivo|capire|I used to understand|verb|imperfetto, 1st person singular|
capodanno|capodanno|New Year's Day|noun|masculine singular|
carbone|carbone|coal|noun|masculine singular|
carne|carne|meat|noun|feminine singular|
carta|carta|paper, card|noun|feminine singular|
castello|castello|castle|noun|masculine singular|
centesimi|centesimo|cents|noun|masculine plural|
centinaia|centinaia|hundreds|noun|feminine plural|
cento|cento|100|number||
cerca|cercare|he/she looks for|verb|presente, 3rd person singular|
cercando|cercare|looking for|verb|gerundio|
cercano|cercare|they look for|verb|presente, 3rd person plural|
cercare|cercare|to look for|verb|infinitive|
cercata|cercare|looked for|verb (past participle)|feminine singular|
cercate|cercare|you all look for|verb|presente, 2nd person plural|
cercati|cercare|looked for|verb (past participle)|masculine plural|
cercato|cercare|looked for|verb (past participle)|masculine singular|
cercava|cercare|he/she used to look for|verb|imperfetto, 3rd person singular|
cercavamo|cercare|we used to look for|verb|imperfetto, 1st person plural|
cercavano|cercare|they used to look for|verb|imperfetto, 3rd person plural|
cercavate|cercare|you all used to look for|verb|imperfetto, 2nd person plural|
cercavi|cercare|you used to look for|verb|imperfetto, 2nd person singular|
cercavo|cercare|I used to look for|verb|imperfetto, 1st person singular|
cercherai|cercare|you will look for|verb|futuro semplice, 2nd person singular|
cercheranno|cercare|they will look for|verb|futuro semplice, 3rd person plural|
cercherebbe|cercare|he/she would look for|verb|condizionale presente, 3rd person singular|
cercherebbero|cercare|they would look for|verb|condizionale presente, 3rd person plural|
cercherei|cercare|I would look for|verb|condizionale presente, 1st person singular|
cercheremmo|cercare|we would look for|verb|condizionale presente, 1st person plural|
cercheremo|cercare|we will look for|verb|futuro semplice, 1st person plural|
cerchereste|cercare|you all would look for|verb|condizionale presente, 2nd person plural|
cercheresti|cercare|you would look for|verb|condizionale presente, 2nd person singular|
cercherete|cercare|you all will look for|verb|futuro semplice, 2nd person plural|
cercher\u00e0|cercare|he/she will look for|verb|futuro semplice, 3rd person singular|
cercher\u00f2|cercare|I will look for|verb|futuro semplice, 1st person singular|
cerchi|cercare|you look for|verb|presente, 2nd person singular|
cerchiamo|cercare|we look for|verb|presente, 1st person plural|
cerco|cercare|I look for|verb|presente, 1st person singular|
chiama|chiamare|he/she calls|verb|presente, 3rd person singular|
chiamando|chiamare|calling|verb|gerundio|
chiamano|chiamare|they call|verb|presente, 3rd person plural|
chiamare|chiamare|to call|verb|infinitive|
chiamata|chiamare|called|verb (past participle)|feminine singular|
chiamate|chiamare|you all call|verb|presente, 2nd person plural|
chiamati|chiamare|called|verb (past participle)|masculine plural|
chiamato|chiamare|called|verb (past participle)|masculine singular|
chiamava|chiamare|he/she used to call|verb|imperfetto, 3rd person singular|
chiamavamo|chiamare|we used to call|verb|imperfetto, 1st person plural|
chiamavano|chiamare|they used to call|verb|imperfetto, 3rd person plural|
chiamavate|chiamare|you all used to call|verb|imperfetto, 2nd person plural|
chiamavi|chiamare|you used to call|verb|imperfetto, 2nd person singular|
chiamavo|chiamare|I used to call|verb|imperfetto, 1st person singular|
chiamerai|chiamare|you will call|verb|futuro semplice, 2nd person singular|
chiameranno|chiamare|they will call|verb|futuro semplice, 3rd person plural|
chiamerebbe|chiamare|he/she would call|verb|condizionale presente, 3rd person singular|
chiamerebbero|chiamare|they would call|verb|condizionale presente, 3rd person plural|
chiamerei|chiamare|I would call|verb|condizionale presente, 1st person singular|
chiameremmo|chiamare|we would call|verb|condizionale presente, 1st person plural|
chiameremo|chiamare|we will call|verb|futuro semplice, 1st person plural|
chiamereste|chiamare|you all would call|verb|condizionale presente, 2nd person plural|
chiameresti|chiamare|you would call|verb|condizionale presente, 2nd person singular|
chiamerete|chiamare|you all will call|verb|futuro semplice, 2nd person plural|
chiamer\u00e0|chiamare|he/she will call|verb|futuro semplice, 3rd person singular|
chiamer\u00f2|chiamare|I will call|verb|futuro semplice, 1st person singular|
chiami|chiamare|you call|verb|presente, 2nd person singular|
chiamiamo|chiamare|we call|verb|presente, 1st person plural|
chiamo|chiamare|I call|verb|presente, 1st person singular|
chiave|chiave|key|noun|feminine singular|
chiavi|chiave|keys|noun|feminine plural|
chiede|chiedere|he/she asks|verb|presente, 3rd person singular|
chiedendo|chiedere|asking|verb|gerundio|
chiederai|chiedere|you will ask|verb|futuro semplice, 2nd person singular|
chiederanno|chiedere|they will ask|verb|futuro semplice, 3rd person plural|
chiedere|chiedere|to ask|verb|infinitive|
chiederebbe|chiedere|he/she would ask|verb|condizionale presente, 3rd person singular|
chiederebbero|chiedere|they would ask|verb|condizionale presente, 3rd person plural|
chiederei|chiedere|I would ask|verb|condizionale presente, 1st person singular|
chiederemmo|chiedere|we would ask|verb|condizionale presente, 1st person plural|
chiederemo|chiedere|we will ask|verb|futuro semplice, 1st person plural|
chiedereste|chiedere|you all would ask|verb|condizionale presente, 2nd person plural|
chiederesti|chiedere|you would ask|verb|condizionale presente, 2nd person singular|
chiederete|chiedere|you all will ask|verb|futuro semplice, 2nd person plural|
chieder\u00e0|chiedere|he/she will ask|verb|futuro semplice, 3rd person singular|
chieder\u00f2|chiedere|I will ask|verb|futuro semplice, 1st person singular|
chiedete|chiedere|you all ask|verb|presente, 2nd person plural|
chiedeva|chiedere|he/she used to ask|verb|imperfetto, 3rd person singular|
chiedevamo|chiedere|we used to ask|verb|imperfetto, 1st person plural|
chiedevano|chiedere|they used to ask|verb|imperfetto, 3rd person plural|
chiedevate|chiedere|you all used to ask|verb|imperfetto, 2nd person plural|
chiedevi|chiedere|you used to ask|verb|imperfetto, 2nd person singular|
chiedevo|chiedere|I used to ask|verb|imperfetto, 1st person singular|
chiedi|chiedere|you ask|verb|presente, 2nd person singular|
chiediamo|chiedere|we ask|verb|presente, 1st person plural|
chiedo|chiedere|I ask|verb|presente, 1st person singular|
chiedono|chiedere|they ask|verb|presente, 3rd person plural|
chiesta|chiedere|asked|verb (past participle)|feminine singular|
chieste|chiedere|asked|verb (past participle)|feminine plural|
chiesti|chiedere|asked|verb (past participle)|masculine plural|
chiesto|chiedere|asked|verb (past participle)|masculine singular|
chilo|chilo|kilo|noun|masculine singular|
chiude|chiudere|he/she closes|verb|presente, 3rd person singular|
chiudendo|chiudere|closing|verb|gerundio|
chiuderai|chiudere|you will close|verb|futuro semplice, 2nd person singular|
chiuderanno|chiudere|they will close|verb|futuro semplice, 3rd person plural|
chiudere|chiudere|to close|verb|infinitive|
chiuderebbe|chiudere|he/she would close|verb|condizionale presente, 3rd person singular|
chiuderebbero|chiudere|they would close|verb|condizionale presente, 3rd person plural|
chiuderei|chiudere|I would close|verb|condizionale presente, 1st person singular|
chiuderemmo|chiudere|we would close|verb|condizionale presente, 1st person plural|
chiuderemo|chiudere|we will close|verb|futuro semplice, 1st person plural|
chiudereste|chiudere|you all would close|verb|condizionale presente, 2nd person plural|
chiuderesti|chiudere|you would close|verb|condizionale presente, 2nd person singular|
chiuderete|chiudere|you all will close|verb|futuro semplice, 2nd person plural|
chiuder\u00e0|chiudere|he/she will close|verb|futuro semplice, 3rd person singular|
chiuder\u00f2|chiudere|I will close|verb|futuro semplice, 1st person singular|
chiudete|chiudere|you all close|verb|presente, 2nd person plural|
chiudeva|chiudere|he/she used to close|verb|imperfetto, 3rd person singular|
chiudevamo|chiudere|we used to close|verb|imperfetto, 1st person plural|
chiudevano|chiudere|they used to close|verb|imperfetto, 3rd person plural|
chiudevate|chiudere|you all used to close|verb|imperfetto, 2nd person plural|
chiudevi|chiudere|you used to close|verb|imperfetto, 2nd person singular|
chiudevo|chiudere|I used to close|verb|imperfetto, 1st person singular|
chiudi|chiudere|you close|verb|presente, 2nd person singular|
chiudiamo|chiudere|we close|verb|presente, 1st person plural|
chiudo|chiudere|I close|verb|presente, 1st person singular|
chiudono|chiudere|they close|verb|presente, 3rd person plural|
chiusa|chiudere|closed|verb (past participle)|feminine singular|
chiuse|chiudere|closed|verb (past participle)|feminine plural|
chiusi|chiudere|closed|verb (past participle)|masculine plural|
chiuso|chiudere|closed|verb (past participle)|masculine singular|
ciao|ciao|hi, bye|interjection||
cinema|cinema|cinema|noun|masculine singular|
cinese|cinese|Chinese|adjective|masculine singular|
cinesi|cinese|Chinese|adjective|masculine plural|
cinquanta|cinquanta|50|number||
cinquantacinque|cinquantacinque|55|number||
cinquantadue|cinquantadue|52|number||
cinquantanove|cinquantanove|59|number||
cinquantaotto|cinquantaotto|58 (written cinquantotto)|number||
cinquantaquattro|cinquantaquattro|54|number||
cinquantasei|cinquantasei|56|number||
cinquantasette|cinquantasette|57|number||
cinquantatre|cinquantatre|53|number||
cinquantatr\u00e9|cinquantatr\u00e9|53|number||
cinquantotto|cinquantotto|58|number||
cinquantuno|cinquantuno|51|number||
cinque|cinque|5|number||
cinquecento|cinquecento|500|number||
colazione|colazione|breakfast|noun|feminine singular|
comincerai|cominciare|you will start|verb|futuro semplice, 2nd person singular|
cominceranno|cominciare|they will start|verb|futuro semplice, 3rd person plural|
comincerebbe|cominciare|he/she would start|verb|condizionale presente, 3rd person singular|
comincerebbero|cominciare|they would start|verb|condizionale presente, 3rd person plural|
comincerei|cominciare|I would start|verb|condizionale presente, 1st person singular|
cominceremmo|cominciare|we would start|verb|condizionale presente, 1st person plural|
cominceremo|cominciare|we will start|verb|futuro semplice, 1st person plural|
comincereste|cominciare|you all would start|verb|condizionale presente, 2nd person plural|
cominceresti|cominciare|you would start|verb|condizionale presente, 2nd person singular|
comincerete|cominciare|you all will start|verb|futuro semplice, 2nd person plural|
comincer\u00e0|cominciare|he/she will start|verb|futuro semplice, 3rd person singular|
comincer\u00f2|cominciare|I will start|verb|futuro semplice, 1st person singular|
cominci|cominciare|you start|verb|presente, 2nd person singular|
comincia|cominciare|he/she starts|verb|presente, 3rd person singular|
cominciamo|cominciare|we start|verb|presente, 1st person plural|
cominciando|cominciare|starting|verb|gerundio|
cominciano|cominciare|they start|verb|presente, 3rd person plural|
cominciare|cominciare|to start|verb|infinitive|
cominciata|cominciare|started|verb (past participle)|feminine singular|
cominciate|cominciare|you all start|verb|presente, 2nd person plural|
cominciati|cominciare|started|verb (past participle)|masculine plural|
cominciato|cominciare|started|verb (past participle)|masculine singular|
cominciava|cominciare|he/she used to start|verb|imperfetto, 3rd person singular|
cominciavamo|cominciare|we used to start|verb|imperfetto, 1st person plural|
cominciavano|cominciare|they used to start|verb|imperfetto, 3rd person plural|
cominciavate|cominciare|you all used to start|verb|imperfetto, 2nd person plural|
cominciavi|cominciare|you used to start|verb|imperfetto, 2nd person singular|
cominciavo|cominciare|I used to start|verb|imperfetto, 1st person singular|
comincio|cominciare|I start|verb|presente, 1st person singular|
compiti|compiti|homework|noun|masculine plural|
compleanno|compleanno|birthday|noun|masculine singular|
compra|comprare|he/she buys|verb|presente, 3rd person singular|
comprando|comprare|buying|verb|gerundio|
comprano|comprare|they buy|verb|presente, 3rd person plural|
comprare|comprare|to buy|verb|infinitive|
comprata|comprare|bought|verb (past participle)|feminine singular|
comprate|comprare|you all buy|verb|presente, 2nd person plural|
comprati|comprare|bought|verb (past participle)|masculine plural|
comprato|comprare|bought|verb (past participle)|masculine singular|
comprava|comprare|he/she used to buy|verb|imperfetto, 3rd person singular|
compravamo|comprare|we used to buy|verb|imperfetto, 1st person plural|
compravano|comprare|they used to buy|verb|imperfetto, 3rd person plural|
compravate|comprare|you all used to buy|verb|imperfetto, 2nd person plural|
compravi|comprare|you used to buy|verb|imperfetto, 2nd person singular|
compravo|comprare|I used to buy|verb|imperfetto, 1st person singular|
comprerai|comprare|you will buy|verb|futuro semplice, 2nd person singular|
compreranno|comprare|they will buy|verb|futuro semplice, 3rd person plural|
comprerebbe|comprare|he/she would buy|verb|condizionale presente, 3rd person singular|
comprerebbero|comprare|they would buy|verb|condizionale presente, 3rd person plural|
comprerei|comprare|I would buy|verb|condizionale presente, 1st person singular|
compreremmo|comprare|we would buy|verb|condizionale presente, 1st person plural|
compreremo|comprare|we will buy|verb|futuro semplice, 1st person plural|
comprereste|comprare|you all would buy|verb|condizionale presente, 2nd person plural|
compreresti|comprare|you would buy|verb|condizionale presente, 2nd person singular|
comprerete|comprare|you all will buy|verb|futuro semplice, 2nd person plural|
comprer\u00e0|comprare|he/she will buy|verb|futuro semplice, 3rd person singular|
comprer\u00f2|comprare|I will buy|verb|futuro semplice, 1st person singular|
compri|comprare|you buy|verb|presente, 2nd person singular|
compriamo|comprare|we buy|verb|presente, 1st person plural|
compro|comprare|I buy|verb|presente, 1st person singular|
conosce|conoscere|he/she knows|verb|presente, 3rd person singular|
conoscendo|conoscere|knowing|verb|gerundio|
conoscerai|conoscere|you will know (a person)|verb|futuro semplice, 2nd person singular|
conosceranno|conoscere|they will know (a person)|verb|futuro semplice, 3rd person plural|
conoscere|conoscere|to know (a person)|verb|infinitive|
conoscerebbe|conoscere|he/she would know (a person)|verb|condizionale presente, 3rd person singular|
conoscerebbero|conoscere|they would know (a person)|verb|condizionale presente, 3rd person plural|
conoscerei|conoscere|I would know (a person)|verb|condizionale presente, 1st person singular|
conosceremmo|conoscere|we would know (a person)|verb|condizionale presente, 1st person plural|
conosceremo|conoscere|we will know (a person)|verb|futuro semplice, 1st person plural|
conoscereste|conoscere|you all would know (a person)|verb|condizionale presente, 2nd person plural|
conosceresti|conoscere|you would know (a person)|verb|condizionale presente, 2nd person singular|
conoscerete|conoscere|you all will know (a person)|verb|futuro semplice, 2nd person plural|
conoscerti|conoscere + ti|to meet you, to get to know you|verb + pronoun|infinitive|
conoscer\u00e0|conoscere|he/she will know (a person)|verb|futuro semplice, 3rd person singular|
conoscer\u00f2|conoscere|I will know (a person)|verb|futuro semplice, 1st person singular|
conoscete|conoscere|you all know (a person)|verb|presente, 2nd person plural|
conosceva|conoscere|he/she used to know (a person)|verb|imperfetto, 3rd person singular|
conoscevamo|conoscere|we used to know (a person)|verb|imperfetto, 1st person plural|
conoscevano|conoscere|they used to know (a person)|verb|imperfetto, 3rd person plural|
conoscevate|conoscere|you all used to know (a person)|verb|imperfetto, 2nd person plural|
conoscevi|conoscere|you used to know (a person)|verb|imperfetto, 2nd person singular|
conoscevo|conoscere|I used to know (a person)|verb|imperfetto, 1st person singular|
conosci|conoscere|you know (a person)|verb|presente, 2nd person singular|
conosciamo|conoscere|we know (a person)|verb|presente, 1st person plural|
conosciuta|conoscere|known|verb (past participle)|feminine singular|
conosciute|conoscere|known|verb (past participle)|feminine plural|
conosciuti|conoscere|known|verb (past participle)|masculine plural|
conosciuto|conoscere|known|verb (past participle)|masculine singular|
conosco|conoscere|I know (a person)|verb|presente, 1st person singular|
conoscono|conoscere|they know (a person)|verb|presente, 3rd person plural|
contenta|contento|happy|adjective|feminine singular|
contente|contento|happy|adjective|feminine plural|
contenti|contento|happy|adjective|masculine plural|
contento|contento|happy|adjective|masculine singular|
conto|conto|bill; I count|noun|masculine singular|
cornetto|cornetto|croissant|noun|masculine singular|
corre|correre|he/she runs|verb|presente, 3rd person singular|
corregge|correggere|he/she corrects|verb|presente, 3rd person singular|
correggendo|correggere|correcting|verb|gerundio|
correggerai|correggere|you will correct|verb|futuro semplice, 2nd person singular|
correggeranno|correggere|they will correct|verb|futuro semplice, 3rd person plural|
correggere|correggere|to correct|verb|infinitive|
correggerebbe|correggere|he/she would correct|verb|condizionale presente, 3rd person singular|
correggerebbero|correggere|they would correct|verb|condizionale presente, 3rd person plural|
correggerei|correggere|I would correct|verb|condizionale presente, 1st person singular|
correggeremmo|correggere|we would correct|verb|condizionale presente, 1st person plural|
correggeremo|correggere|we will correct|verb|futuro semplice, 1st person plural|
correggereste|correggere|you all would correct|verb|condizionale presente, 2nd person plural|
correggeresti|correggere|you would correct|verb|condizionale presente, 2nd person singular|
correggerete|correggere|you all will correct|verb|futuro semplice, 2nd person plural|
corregger\u00e0|correggere|he/she will correct|verb|futuro semplice, 3rd person singular|
corregger\u00f2|correggere|I will correct|verb|futuro semplice, 1st person singular|
correggete|correggere|you all correct|verb|presente, 2nd person plural|
correggeva|correggere|he/she used to correct|verb|imperfetto, 3rd person singular|
correggevamo|correggere|we used to correct|verb|imperfetto, 1st person plural|
correggevano|correggere|they used to correct|verb|imperfetto, 3rd person plural|
correggevate|correggere|you all used to correct|verb|imperfetto, 2nd person plural|
correggevi|correggere|you used to correct|verb|imperfetto, 2nd person singular|
correggevo|correggere|I used to correct|verb|imperfetto, 1st person singular|
correggi|correggere|you correct|verb|presente, 2nd person singular|
correggiamo|correggere|we correct|verb|presente, 1st person plural|
correggo|correggere|I correct|verb|presente, 1st person singular|
correggono|correggere|they correct|verb|presente, 3rd person plural|
correndo|correre|running|verb|gerundio|
correrai|correre|you will run|verb|futuro semplice, 2nd person singular|
correranno|correre|they will run|verb|futuro semplice, 3rd person plural|
correre|correre|to run|verb|infinitive|
correrebbe|correre|he/she would run|verb|condizionale presente, 3rd person singular|
correrebbero|correre|they would run|verb|condizionale presente, 3rd person plural|
correrei|correre|I would run|verb|condizionale presente, 1st person singular|
correremmo|correre|we would run|verb|condizionale presente, 1st person plural|
correremo|correre|we will run|verb|futuro semplice, 1st person plural|
correreste|correre|you all would run|verb|condizionale presente, 2nd person plural|
correresti|correre|you would run|verb|condizionale presente, 2nd person singular|
correrete|correre|you all will run|verb|futuro semplice, 2nd person plural|
correr\u00e0|correre|he/she will run|verb|futuro semplice, 3rd person singular|
correr\u00f2|correre|I will run|verb|futuro semplice, 1st person singular|
correte|correre|you all run|verb|presente, 2nd person plural|
corretta|correggere|corrected|verb (past participle)|feminine singular|
corrette|correggere|corrected|verb (past participle)|feminine plural|
corretti|correggere|corrected|verb (past participle)|masculine plural|
corretto|correggere|corrected|verb (past participle)|masculine singular|
correva|correre|he/she used to run|verb|imperfetto, 3rd person singular|
correvamo|correre|we used to run|verb|imperfetto, 1st person plural|
correvano|correre|they used to run|verb|imperfetto, 3rd person plural|
correvate|correre|you all used to run|verb|imperfetto, 2nd person plural|
correvi|correre|you used to run|verb|imperfetto, 2nd person singular|
correvo|correre|I used to run|verb|imperfetto, 1st person singular|
corri|correre|you run|verb|presente, 2nd person singular|
corriamo|correre|we run|verb|presente, 1st person plural|
corro|correre|I run|verb|presente, 1st person singular|
corrono|correre|they run|verb|presente, 3rd person plural|
corsa|correre|run|verb (past participle)|feminine singular|
corse|correre|run|verb (past participle)|feminine plural|
corsi|correre|run|verb (past participle)|masculine plural|
corso|correre|run|verb (past participle)|masculine singular|
cos'|cosa|what (before a vowel)|pronoun||
cos'\u00e8|cos'\u00e8|what is|pronoun + verb||
costa|costare|he/she costs|verb|presente, 3rd person singular|
costando|costare|costing|verb|gerundio|
costano|costare|they cost|verb|presente, 3rd person plural|
costare|costare|to cost|verb|infinitive|
costata|costare|cost|verb (past participle)|feminine singular|
costate|costare|you all cost|verb|presente, 2nd person plural|
costati|costare|cost|verb (past participle)|masculine plural|
costato|costare|cost|verb (past participle)|masculine singular|
costava|costare|he/she used to cost|verb|imperfetto, 3rd person singular|
costavamo|costare|we used to cost|verb|imperfetto, 1st person plural|
costavano|costare|they used to cost|verb|imperfetto, 3rd person plural|
costavate|costare|you all used to cost|verb|imperfetto, 2nd person plural|
costavi|costare|you used to cost|verb|imperfetto, 2nd person singular|
costavo|costare|I used to cost|verb|imperfetto, 1st person singular|
costerai|costare|you will cost|verb|futuro semplice, 2nd person singular|
costeranno|costare|they will cost|verb|futuro semplice, 3rd person plural|
costerebbe|costare|he/she would cost|verb|condizionale presente, 3rd person singular|
costerebbero|costare|they would cost|verb|condizionale presente, 3rd person plural|
costerei|costare|I would cost|verb|condizionale presente, 1st person singular|
costeremmo|costare|we would cost|verb|condizionale presente, 1st person plural|
costeremo|costare|we will cost|verb|futuro semplice, 1st person plural|
costereste|costare|you all would cost|verb|condizionale presente, 2nd person plural|
costeresti|costare|you would cost|verb|condizionale presente, 2nd person singular|
costerete|costare|you all will cost|verb|futuro semplice, 2nd person plural|
coster\u00e0|costare|he/she will cost|verb|futuro semplice, 3rd person singular|
coster\u00f2|costare|I will cost|verb|futuro semplice, 1st person singular|
costi|costare|you cost|verb|presente, 2nd person singular|
costiamo|costare|we cost|verb|presente, 1st person plural|
costo|costare|I cost|verb|presente, 1st person singular|
crede|credere|he/she believes|verb|presente, 3rd person singular|
credendo|credere|believing|verb|gerundio|
crederai|credere|you will believe|verb|futuro semplice, 2nd person singular|
crederanno|credere|they will believe|verb|futuro semplice, 3rd person plural|
credere|credere|to believe|verb|infinitive|
crederebbe|credere|he/she would believe|verb|condizionale presente, 3rd person singular|
crederebbero|credere|they would believe|verb|condizionale presente, 3rd person plural|
crederei|credere|I would believe|verb|condizionale presente, 1st person singular|
crederemmo|credere|we would believe|verb|condizionale presente, 1st person plural|
crederemo|credere|we will believe|verb|futuro semplice, 1st person plural|
credereste|credere|you all would believe|verb|condizionale presente, 2nd person plural|
crederesti|credere|you would believe|verb|condizionale presente, 2nd person singular|
crederete|credere|you all will believe|verb|futuro semplice, 2nd person plural|
creder\u00e0|credere|he/she will believe|verb|futuro semplice, 3rd person singular|
creder\u00f2|credere|I will believe|verb|futuro semplice, 1st person singular|
credete|credere|you all believe|verb|presente, 2nd person plural|
credeva|credere|he/she used to believe|verb|imperfetto, 3rd person singular|
credevamo|credere|we used to believe|verb|imperfetto, 1st person plural|
credevano|credere|they used to believe|verb|imperfetto, 3rd person plural|
credevate|credere|you all used to believe|verb|imperfetto, 2nd person plural|
credevi|credere|you used to believe|verb|imperfetto, 2nd person singular|
credevo|credere|I used to believe|verb|imperfetto, 1st person singular|
credi|credere|you believe|verb|presente, 2nd person singular|
crediamo|credere|we believe|verb|presente, 1st person plural|
credo|credere|I believe|verb|presente, 1st person singular|
credono|credere|they believe|verb|presente, 3rd person plural|
creduta|credere|believed|verb (past participle)|feminine singular|
credute|credere|believed|verb (past participle)|feminine plural|
creduti|credere|believed|verb (past participle)|masculine plural|
creduto|credere|believed|verb (past participle)|masculine singular|
cucina|cucinare|he/she cooks|verb|presente, 3rd person singular|
cucinando|cucinare|cooking|verb|gerundio|
cucinano|cucinare|they cook|verb|presente, 3rd person plural|
cucinare|cucinare|to cook|verb|infinitive|
cucinata|cucinare|cooked|verb (past participle)|feminine singular|
cucinate|cucinare|you all cook|verb|presente, 2nd person plural|
cucinati|cucinare|cooked|verb (past participle)|masculine plural|
cucinato|cucinare|cooked|verb (past participle)|masculine singular|
cucinava|cucinare|he/she used to cook|verb|imperfetto, 3rd person singular|
cucinavamo|cucinare|we used to cook|verb|imperfetto, 1st person plural|
cucinavano|cucinare|they used to cook|verb|imperfetto, 3rd person plural|
cucinavate|cucinare|you all used to cook|verb|imperfetto, 2nd person plural|
cucinavi|cucinare|you used to cook|verb|imperfetto, 2nd person singular|
cucinavo|cucinare|I used to cook|verb|imperfetto, 1st person singular|
cucinerai|cucinare|you will cook|verb|futuro semplice, 2nd person singular|
cucineranno|cucinare|they will cook|verb|futuro semplice, 3rd person plural|
cucinerebbe|cucinare|he/she would cook|verb|condizionale presente, 3rd person singular|
cucinerebbero|cucinare|they would cook|verb|condizionale presente, 3rd person plural|
cucinerei|cucinare|I would cook|verb|condizionale presente, 1st person singular|
cucineremmo|cucinare|we would cook|verb|condizionale presente, 1st person plural|
cucineremo|cucinare|we will cook|verb|futuro semplice, 1st person plural|
cucinereste|cucinare|you all would cook|verb|condizionale presente, 2nd person plural|
cucineresti|cucinare|you would cook|verb|condizionale presente, 2nd person singular|
cucinerete|cucinare|you all will cook|verb|futuro semplice, 2nd person plural|
cuciner\u00e0|cucinare|he/she will cook|verb|futuro semplice, 3rd person singular|
cuciner\u00f2|cucinare|I will cook|verb|futuro semplice, 1st person singular|
cucini|cucinare|you cook|verb|presente, 2nd person singular|
cuciniamo|cucinare|we cook|verb|presente, 1st person plural|
cucino|cucinare|I cook|verb|presente, 1st person singular|
cugina|cugina|cousin (f.)|noun|feminine singular|
cugine|cugina|cousins (f.)|noun|feminine plural|
cugini|cugino|cousins|noun|masculine plural|
cugino|cugino|cousin|noun|masculine singular|
cuoca|cuoca|cook (f.)|noun|feminine singular|
cuoche|cuoca|cooks (f.)|noun|feminine plural|
cuochi|cuoco|cooks|noun|masculine plural|
cuoco|cuoco|cook (m.)|noun|masculine singular|
dai|dare|you give|verb|presente, 2nd person singular|
dando|dare|giving|verb|gerundio|
danno|dare|they give|verb|presente, 3rd person plural|
darai|dare|you will give|verb|futuro semplice, 2nd person singular|
daranno|dare|they will give|verb|futuro semplice, 3rd person plural|
dare|dare|to give|verb|infinitive|
darebbe|dare|he/she would give|verb|condizionale presente, 3rd person singular|
darebbero|dare|they would give|verb|condizionale presente, 3rd person plural|
darei|dare|I would give|verb|condizionale presente, 1st person singular|
daremmo|dare|we would give|verb|condizionale presente, 1st person plural|
daremo|dare|we will give|verb|futuro semplice, 1st person plural|
dareste|dare|you all would give|verb|condizionale presente, 2nd person plural|
daresti|dare|you would give|verb|condizionale presente, 2nd person singular|
darete|dare|you all will give|verb|futuro semplice, 2nd person plural|
dar\u00e0|dare|he/she will give|verb|futuro semplice, 3rd person singular|
dar\u00f2|dare|I will give|verb|futuro semplice, 1st person singular|
dati|dare|given|verb (past participle)|masculine plural|
dato|dare|given|verb (past participle)|masculine singular|
dava|dare|he/she used to give|verb|imperfetto, 3rd person singular|
davamo|dare|we used to give|verb|imperfetto, 1st person plural|
davano|dare|they used to give|verb|imperfetto, 3rd person plural|
davate|dare|you all used to give|verb|imperfetto, 2nd person plural|
davi|dare|you used to give|verb|imperfetto, 2nd person singular|
davo|dare|I used to give|verb|imperfetto, 1st person singular|
dente|dente|tooth|noun|masculine singular|
denti|dente|teeth|noun|masculine plural|
detta|dire|said|verb (past participle)|feminine singular|
dette|dire|said|verb (past participle)|feminine plural|
detti|dire|said|verb (past participle)|masculine plural|
detto|dire|said|verb (past participle)|masculine singular|
deve|dovere|he/she must|verb|presente, 3rd person singular|
devi|dovere|you must|verb|presente, 2nd person singular|
devo|dovere|I must|verb|presente, 1st person singular|
devono|dovere|they must|verb|presente, 3rd person plural|
diamo|dare|we give|verb|presente, 1st person plural|
dicano|dire|(that) they say|verb|congiuntivo|
dice|dire|he/she says|verb|presente, 3rd person singular|
dicembre|dicembre|December|noun|masculine singular|
dicendo|dire|saying|verb|gerundio|
diceva|dire|he/she used to say|verb|imperfetto, 3rd person singular|
dicevamo|dire|we used to say|verb|imperfetto, 1st person plural|
dicevano|dire|they used to say|verb|imperfetto, 3rd person plural|
dicevate|dire|you all used to say|verb|imperfetto, 2nd person plural|
dicevi|dire|you used to say|verb|imperfetto, 2nd person singular|
dicevo|dire|I used to say|verb|imperfetto, 1st person singular|
dici|dire|you say|verb|presente, 2nd person singular|
diciamo|dire|we say|verb|presente, 1st person plural|
diciannove|diciannove|19|number||
diciassette|diciassette|17|number||
diciotto|diciotto|18|number||
dico|dire|I say|verb|presente, 1st person singular|
dicono|dire|they say|verb|presente, 3rd person plural|
dieci|dieci|10|number||
diecimila|diecimila|10000|number||
dimentica|dimenticare|he/she forgets|verb|presente, 3rd person singular|
dimenticando|dimenticare|forgetting|verb|gerundio|
dimenticano|dimenticare|they forget|verb|presente, 3rd person plural|
dimenticare|dimenticare|to forget|verb|infinitive|
dimenticarsi|dimenticarsi|to forget|verb|infinitive|
dimenticata|dimenticare|forgotten|verb (past participle)|feminine singular|
dimenticate|dimenticare|you all forget|verb|presente, 2nd person plural|
dimenticati|dimenticare|forgotten|verb (past participle)|masculine plural|
dimenticato|dimenticare|forgotten|verb (past participle)|masculine singular|
dimenticava|dimenticare|he/she used to forget|verb|imperfetto, 3rd person singular|
dimenticavamo|dimenticare|we used to forget|verb|imperfetto, 1st person plural|
dimenticavano|dimenticare|they used to forget|verb|imperfetto, 3rd person plural|
dimenticavate|dimenticare|you all used to forget|verb|imperfetto, 2nd person plural|
dimenticavi|dimenticare|you used to forget|verb|imperfetto, 2nd person singular|
dimenticavo|dimenticare|I used to forget|verb|imperfetto, 1st person singular|
dimenticherai|dimenticare|you will forget|verb|futuro semplice, 2nd person singular|
dimenticheranno|dimenticare|they will forget|verb|futuro semplice, 3rd person plural|
dimenticherebbe|dimenticare|he/she would forget|verb|condizionale presente, 3rd person singular|
dimenticherebbero|dimenticare|they would forget|verb|condizionale presente, 3rd person plural|
dimenticherei|dimenticare|I would forget|verb|condizionale presente, 1st person singular|
dimenticheremmo|dimenticare|we would forget|verb|condizionale presente, 1st person plural|
dimenticheremo|dimenticare|we will forget|verb|futuro semplice, 1st person plural|
dimentichereste|dimenticare|you all would forget|verb|condizionale presente, 2nd person plural|
dimenticheresti|dimenticare|you would forget|verb|condizionale presente, 2nd person singular|
dimenticherete|dimenticare|you all will forget|verb|futuro semplice, 2nd person plural|
dimenticher\u00e0|dimenticare|he/she will forget|verb|futuro semplice, 3rd person singular|
dimenticher\u00f2|dimenticare|I will forget|verb|futuro semplice, 1st person singular|
dimentichi|dimenticare|you forget|verb|presente, 2nd person singular|
dimentichiamo|dimenticare|we forget|verb|presente, 1st person plural|
dimentico|dimenticare|I forget|verb|presente, 1st person singular|
dirai|dire|you will say|verb|futuro semplice, 2nd person singular|
diranno|dire|they will say|verb|futuro semplice, 3rd person plural|
dire|dire|to say|verb|infinitive|
direbbe|dire|he/she would say|verb|condizionale presente, 3rd person singular|
direbbero|dire|they would say|verb|condizionale presente, 3rd person plural|
direi|dire|I would say|verb|condizionale presente, 1st person singular|
diremmo|dire|we would say|verb|condizionale presente, 1st person plural|
diremo|dire|we will say|verb|futuro semplice, 1st person plural|
direste|dire|you all would say|verb|condizionale presente, 2nd person plural|
diresti|dire|you would say|verb|condizionale presente, 2nd person singular|
direte|dire|you all will say|verb|futuro semplice, 2nd person plural|
direzioni|direzione|directions|noun|feminine plural|
dirti|dire + ti|to tell you|verb + pronoun|infinitive|
dir\u00e0|dire|he/she will say|verb|futuro semplice, 3rd person singular|
dir\u00f2|dire|I will say|verb|futuro semplice, 1st person singular|
dite|dire|you all say|verb|presente, 2nd person plural|
diverte|divertirsi|he/she has fun|verb (reflexive)|presente, 3rd person singular|
divertendo|divertirsi|having fun|verb|gerundio|
diverti|divertirsi|you have fun|verb (reflexive)|presente, 2nd person singular|
divertiamo|divertirsi|we have fun|verb (reflexive)|presente, 1st person plural|
divertirai|divertirsi|you will have fun|verb (reflexive)|futuro semplice, 2nd person singular|
divertiranno|divertirsi|they will have fun|verb (reflexive)|futuro semplice, 3rd person plural|
divertirebbe|divertirsi|he/she would have fun|verb (reflexive)|condizionale presente, 3rd person singular|
divertirebbero|divertirsi|they would have fun|verb (reflexive)|condizionale presente, 3rd person plural|
divertirei|divertirsi|I would have fun|verb (reflexive)|condizionale presente, 1st person singular|
divertiremmo|divertirsi|we would have fun|verb (reflexive)|condizionale presente, 1st person plural|
divertiremo|divertirsi|we will have fun|verb (reflexive)|futuro semplice, 1st person plural|
divertireste|divertirsi|you all would have fun|verb (reflexive)|condizionale presente, 2nd person plural|
divertiresti|divertirsi|you would have fun|verb (reflexive)|condizionale presente, 2nd person singular|
divertirete|divertirsi|you all will have fun|verb (reflexive)|futuro semplice, 2nd person plural|
divertirsi|divertirsi|to have fun|verb|infinitive|
divertir\u00e0|divertirsi|he/she will have fun|verb (reflexive)|futuro semplice, 3rd person singular|
divertir\u00f2|divertirsi|I will have fun|verb (reflexive)|futuro semplice, 1st person singular|
divertita|divertirsi|had fun|verb (past participle)|feminine singular|
divertite|divertirsi|you all have fun|verb (reflexive)|presente, 2nd person plural|
divertiti|divertirsi|had fun|verb (past participle)|masculine plural|
divertito|divertirsi|had fun|verb (past participle)|masculine singular|
divertiva|divertirsi|he/she used to have fun|verb (reflexive)|imperfetto, 3rd person singular|
divertivamo|divertirsi|we used to have fun|verb (reflexive)|imperfetto, 1st person plural|
divertivano|divertirsi|they used to have fun|verb (reflexive)|imperfetto, 3rd person plural|
divertivate|divertirsi|you all used to have fun|verb (reflexive)|imperfetto, 2nd person plural|
divertivi|divertirsi|you used to have fun|verb (reflexive)|imperfetto, 2nd person singular|
divertivo|divertirsi|I used to have fun|verb (reflexive)|imperfetto, 1st person singular|
diverto|divertirsi|I have fun|verb (reflexive)|presente, 1st person singular|
divertono|divertirsi|they have fun|verb (reflexive)|presente, 3rd person plural|
do|dare|I give|verb|presente, 1st person singular|
dobbiamo|dovere|we must|verb|presente, 1st person plural|
dodicesimo|dodicesimo|twelfth|number|ordinal|
dodici|dodici|12|number||
domande|domanda|questions|noun|feminine plural|
domenica|domenica|Sunday|noun|feminine singular|
dorme|dormire|he/she sleeps|verb|presente, 3rd person singular|
dormendo|dormire|sleeping|verb|gerundio|
dormi|dormire|you sleep|verb|presente, 2nd person singular|
dormiamo|dormire|we sleep|verb|presente, 1st person plural|
dormirai|dormire|you will sleep|verb|futuro semplice, 2nd person singular|
dormiranno|dormire|they will sleep|verb|futuro semplice, 3rd person plural|
dormire|dormire|to sleep|verb|infinitive|
dormirebbe|dormire|he/she would sleep|verb|condizionale presente, 3rd person singular|
dormirebbero|dormire|they would sleep|verb|condizionale presente, 3rd person plural|
dormirei|dormire|I would sleep|verb|condizionale presente, 1st person singular|
dormiremmo|dormire|we would sleep|verb|condizionale presente, 1st person plural|
dormiremo|dormire|we will sleep|verb|futuro semplice, 1st person plural|
dormireste|dormire|you all would sleep|verb|condizionale presente, 2nd person plural|
dormiresti|dormire|you would sleep|verb|condizionale presente, 2nd person singular|
dormirete|dormire|you all will sleep|verb|futuro semplice, 2nd person plural|
dormir\u00e0|dormire|he/she will sleep|verb|futuro semplice, 3rd person singular|
dormir\u00f2|dormire|I will sleep|verb|futuro semplice, 1st person singular|
dormita|dormire|slept|verb (past participle)|feminine singular|
dormite|dormire|you all sleep|verb|presente, 2nd person plural|
dormiti|dormire|slept|verb (past participle)|masculine plural|
dormito|dormire|slept|verb (past participle)|masculine singular|
dormiva|dormire|he/she used to sleep|verb|imperfetto, 3rd person singular|
dormivamo|dormire|we used to sleep|verb|imperfetto, 1st person plural|
dormivano|dormire|they used to sleep|verb|imperfetto, 3rd person plural|
dormivate|dormire|you all used to sleep|verb|imperfetto, 2nd person plural|
dormivi|dormire|you used to sleep|verb|imperfetto, 2nd person singular|
dormivo|dormire|I used to sleep|verb|imperfetto, 1st person singular|
dormo|dormire|I sleep|verb|presente, 1st person singular|
dormono|dormire|they sleep|verb|presente, 3rd person plural|
dottore|dottore|doctor (m.)|noun|masculine singular|
dottoressa|dottoressa|doctor (f.)|noun|feminine singular|
dottoresse|dottoressa|doctors (f.)|noun|feminine plural|
dottori|dottore|doctors|noun|masculine plural|
dov'|dove|where (before a vowel)|adverb||
dov'\u00e8|dov'\u00e8|where is|adverb + verb||
dovendo|dovere|having to|verb|gerundio|
dovere|dovere|to must|verb|infinitive|
dovete|dovere|you all must|verb|presente, 2nd person plural|
doveva|dovere|he/she used to must|verb|imperfetto, 3rd person singular|
dovevamo|dovere|we used to must|verb|imperfetto, 1st person plural|
dovevano|dovere|they used to must|verb|imperfetto, 3rd person plural|
dovevate|dovere|you all used to must|verb|imperfetto, 2nd person plural|
dovevi|dovere|you used to must|verb|imperfetto, 2nd person singular|
dovevo|dovere|I used to must|verb|imperfetto, 1st person singular|
dovrai|dovere|you will must|verb|futuro semplice, 2nd person singular|
dovranno|dovere|they will must|verb|futuro semplice, 3rd person plural|
dovrebbe|dovere|he/she would must|verb|condizionale presente, 3rd person singular|
dovrebbero|dovere|they would must|verb|condizionale presente, 3rd person plural|
dovrei|dovere|I would must|verb|condizionale presente, 1st person singular|
dovremmo|dovere|we would must|verb|condizionale presente, 1st person plural|
dovremo|dovere|we will must|verb|futuro semplice, 1st person plural|
dovreste|dovere|you all would must|verb|condizionale presente, 2nd person plural|
dovresti|dovere|you would must|verb|condizionale presente, 2nd person singular|
dovrete|dovere|you all will must|verb|futuro semplice, 2nd person plural|
dovr\u00e0|dovere|he/she will must|verb|futuro semplice, 3rd person singular|
dovr\u00f2|dovere|I will must|verb|futuro semplice, 1st person singular|
dovuta|dovere|had to|verb (past participle)|feminine singular|
dovute|dovere|had to|verb (past participle)|feminine plural|
dovuti|dovere|had to|verb (past participle)|masculine plural|
dovuto|dovere|had to|verb (past participle)|masculine singular|
due|due|2|number||
duecento|duecento|200|number||
d\u00e0|dare|he/she gives|verb|presente, 3rd person singular|
elefante|elefante|elephant|noun|masculine singular|
elefanti|elefante|elephants|noun|masculine plural|
entra|entrare|he/she enters|verb|presente, 3rd person singular|
entrando|entrare|entering|verb|gerundio|
entrano|entrare|they enter|verb|presente, 3rd person plural|
entrare|entrare|to enter|verb|infinitive|
entrata|entrare|entered|verb (past participle)|feminine singular|
entrate|entrare|you all enter|verb|presente, 2nd person plural|
entrati|entrare|entered|verb (past participle)|masculine plural|
entrato|entrare|entered|verb (past participle)|masculine singular|
entrava|entrare|he/she used to enter|verb|imperfetto, 3rd person singular|
entravamo|entrare|we used to enter|verb|imperfetto, 1st person plural|
entravano|entrare|they used to enter|verb|imperfetto, 3rd person plural|
entravate|entrare|you all used to enter|verb|imperfetto, 2nd person plural|
entravi|entrare|you used to enter|verb|imperfetto, 2nd person singular|
entravo|entrare|I used to enter|verb|imperfetto, 1st person singular|
entrerai|entrare|you will enter|verb|futuro semplice, 2nd person singular|
entreranno|entrare|they will enter|verb|futuro semplice, 3rd person plural|
entrerebbe|entrare|he/she would enter|verb|condizionale presente, 3rd person singular|
entrerebbero|entrare|they would enter|verb|condizionale presente, 3rd person plural|
entrerei|entrare|I would enter|verb|condizionale presente, 1st person singular|
entreremmo|entrare|we would enter|verb|condizionale presente, 1st person plural|
entreremo|entrare|we will enter|verb|futuro semplice, 1st person plural|
entrereste|entrare|you all would enter|verb|condizionale presente, 2nd person plural|
entreresti|entrare|you would enter|verb|condizionale presente, 2nd person singular|
entrerete|entrare|you all will enter|verb|futuro semplice, 2nd person plural|
entrer\u00e0|entrare|he/she will enter|verb|futuro semplice, 3rd person singular|
entrer\u00f2|entrare|I will enter|verb|futuro semplice, 1st person singular|
entri|entrare|you enter|verb|presente, 2nd person singular|
entriamo|entrare|we enter|verb|presente, 1st person plural|
entro|entrare|I enter|verb|presente, 1st person singular|
epifania|epifania|Epiphany (6 January)|noun|feminine singular|
era|essere|he/she used to be|verb|imperfetto, 3rd person singular|
erano|essere|they used to be|verb|imperfetto, 3rd person plural|
eravamo|essere|we used to be|verb|imperfetto, 1st person plural|
eravate|essere|you all used to be|verb|imperfetto, 2nd person plural|
erba|erba|grass|noun|feminine singular|
eri|essere|you used to be|verb|imperfetto, 2nd person singular|
ero|essere|I used to be|verb|imperfetto, 1st person singular|
esame|esame|exam|noun|masculine singular|
esce|uscire|he/she goes out|verb|presente, 3rd person singular|
esci|uscire|you go out|verb|presente, 2nd person singular|
esco|uscire|I go out|verb|presente, 1st person singular|
escono|uscire|they go out|verb|presente, 3rd person plural|
essendo|essere|being|verb|gerundio|
essere|essere|to be|verb|infinitive|
estate|estate|summer|noun|feminine singular|
euro|euro|euro|noun|masculine singular|
everest|everest|Everest|proper noun||
fa|fare|he/she does / makes|verb|presente, 3rd person singular|
facciamo|fare|we do / make|verb|presente, 1st person plural|
faccio|fare|I do / make|verb|presente, 1st person singular|
facendo|fare|doing / making|verb|gerundio|
faceva|fare|he/she used to do / make|verb|imperfetto, 3rd person singular|
facevamo|fare|we used to do / make|verb|imperfetto, 1st person plural|
facevano|fare|they used to do / make|verb|imperfetto, 3rd person plural|
facevate|fare|you all used to do / make|verb|imperfetto, 2nd person plural|
facevi|fare|you used to do / make|verb|imperfetto, 2nd person singular|
facevo|fare|I used to do / make|verb|imperfetto, 1st person singular|
fai|fare|you do / make|verb|presente, 2nd person singular|
fame|fame|hunger|noun|feminine singular|
fanno|fare|they do / make|verb|presente, 3rd person plural|
farai|fare|you will do / make|verb|futuro semplice, 2nd person singular|
faranno|fare|they will do / make|verb|futuro semplice, 3rd person plural|
fare|fare|to do / make|verb|infinitive|
farebbe|fare|he/she would do / make|verb|condizionale presente, 3rd person singular|
farebbero|fare|they would do / make|verb|condizionale presente, 3rd person plural|
farei|fare|I would do / make|verb|condizionale presente, 1st person singular|
faremmo|fare|we would do / make|verb|condizionale presente, 1st person plural|
faremo|fare|we will do / make|verb|futuro semplice, 1st person plural|
fareste|fare|you all would do / make|verb|condizionale presente, 2nd person plural|
faresti|fare|you would do / make|verb|condizionale presente, 2nd person singular|
farete|fare|you all will do / make|verb|futuro semplice, 2nd person plural|
farmacia|farmacia|pharmacy|noun|feminine singular|
far\u00e0|fare|he/she will do / make|verb|futuro semplice, 3rd person singular|
far\u00f2|fare|I will do / make|verb|futuro semplice, 1st person singular|
fate|fare|you all do / make|verb|presente, 2nd person plural|
fatta|fare|done / made|verb (past participle)|feminine singular|
fatte|fare|done / made|verb (past participle)|feminine plural|
fatti|fare|done / made|verb (past participle)|masculine plural|
fatto|fare|done / made|verb (past participle)|masculine singular|
favore|favore|favour|noun|masculine singular|
febbraio|febbraio|February|noun|masculine singular|
febbre|febbre|fever|noun|feminine singular|
ferragosto|ferragosto|15 August holiday|noun|masculine singular|
festa|festa|party, holiday|noun|feminine singular|
figli|figlio|sons / children|noun|masculine plural|
figlia|figlia|daughter|noun|feminine singular|
figlie|figlia|daughters|noun|feminine plural|
figlio|figlio|son|noun|masculine singular|
film|film|film|noun|masculine singular|
finendo|finire|finishing|verb|gerundio|
finestra|finestra|window|noun|feminine singular|
finestre|finestra|windows|noun|feminine plural|
finiamo|finire|we finish|verb|presente, 1st person plural|
finirai|finire|you will finish|verb|futuro semplice, 2nd person singular|
finiranno|finire|they will finish|verb|futuro semplice, 3rd person plural|
finire|finire|to finish|verb|infinitive|
finirebbe|finire|he/she would finish|verb|condizionale presente, 3rd person singular|
finirebbero|finire|they would finish|verb|condizionale presente, 3rd person plural|
finirei|finire|I would finish|verb|condizionale presente, 1st person singular|
finiremmo|finire|we would finish|verb|condizionale presente, 1st person plural|
finiremo|finire|we will finish|verb|futuro semplice, 1st person plural|
finireste|finire|you all would finish|verb|condizionale presente, 2nd person plural|
finiresti|finire|you would finish|verb|condizionale presente, 2nd person singular|
finirete|finire|you all will finish|verb|futuro semplice, 2nd person plural|
finir\u00e0|finire|he/she will finish|verb|futuro semplice, 3rd person singular|
finir\u00f2|finire|I will finish|verb|futuro semplice, 1st person singular|
finisce|finire|he/she finishes|verb|presente, 3rd person singular|
finisci|finire|you finish|verb|presente, 2nd person singular|
finisco|finire|I finish|verb|presente, 1st person singular|
finiscono|finire|they finish|verb|presente, 3rd person plural|
finita|finire|finished|verb (past participle)|feminine singular|
finite|finire|you all finish|verb|presente, 2nd person plural|
finiti|finire|finished|verb (past participle)|masculine plural|
finito|finire|finished|verb (past participle)|masculine singular|
finiva|finire|he/she used to finish|verb|imperfetto, 3rd person singular|
finivamo|finire|we used to finish|verb|imperfetto, 1st person plural|
finivano|finire|they used to finish|verb|imperfetto, 3rd person plural|
finivate|finire|you all used to finish|verb|imperfetto, 2nd person plural|
finivi|finire|you used to finish|verb|imperfetto, 2nd person singular|
finivo|finire|I used to finish|verb|imperfetto, 1st person singular|
fiore|fiore|flower|noun|masculine singular|
fiori|fiore|flowers|noun|masculine plural|
foglie|foglia|leaves|noun|feminine plural|
fornai|fornaio|bakers|noun|masculine plural|
fornaio|fornaio|baker|noun|masculine singular|
francese|francese|French|adjective|masculine singular|
francesi|francese|French|adjective|masculine plural|
franklin|franklin|Franklin (name)|proper noun||
fratelli|fratello|brothers / siblings|noun|masculine plural|
fratello|fratello|brother|noun|masculine singular|
frigo|frigo|fridge|noun|masculine singular|
frizzante|frizzante|sparkling|adjective|singular|
fronte|fronte|front|noun||
gamba|gamba|leg|noun|feminine singular|
gambe|gamba|legs|noun|feminine plural|
gatta|gatta|cat (f.)|noun|feminine singular|
gatte|gatta|cats|noun|feminine plural|
gatti|gatto|cats|noun|masculine plural|
gatto|gatto|cat|noun|masculine singular|
gelato|gelato|ice cream|noun|masculine singular|
genitori|genitore|parents|noun|masculine plural|
gennaio|gennaio|January|noun|masculine singular|
gentile|gentile|kind|adjective|masculine singular|
gentili|gentile|kind|adjective|masculine plural|
giacca|giacca|jacket|noun|feminine singular|
giacche|giacca|jackets|noun|feminine plural|
gialla|giallo|yellow|adjective|feminine singular|
gialle|giallo|yellow|adjective|feminine plural|
gialli|giallo|yellow|adjective|masculine plural|
giallo|giallo|yellow|adjective|masculine singular|
gioca|giocare|he/she plays|verb|presente, 3rd person singular|
giocando|giocare|playing|verb|gerundio|
giocano|giocare|they play|verb|presente, 3rd person plural|
giocare|giocare|to play|verb|infinitive|
giocata|giocare|played|verb (past participle)|feminine singular|
giocate|giocare|you all play|verb|presente, 2nd person plural|
giocati|giocare|played|verb (past participle)|masculine plural|
giocato|giocare|played|verb (past participle)|masculine singular|
giocatore|giocatore|player|noun|masculine singular|
giocatori|giocatore|players|noun|masculine plural|
giocattoli|giocattolo|toys|noun|masculine plural|
giocava|giocare|he/she used to play|verb|imperfetto, 3rd person singular|
giocavamo|giocare|we used to play|verb|imperfetto, 1st person plural|
giocavano|giocare|they used to play|verb|imperfetto, 3rd person plural|
giocavate|giocare|you all used to play|verb|imperfetto, 2nd person plural|
giocavi|giocare|you used to play|verb|imperfetto, 2nd person singular|
giocavo|giocare|I used to play|verb|imperfetto, 1st person singular|
giocherai|giocare|you will play|verb|futuro semplice, 2nd person singular|
giocheranno|giocare|they will play|verb|futuro semplice, 3rd person plural|
giocherebbe|giocare|he/she would play|verb|condizionale presente, 3rd person singular|
giocherebbero|giocare|they would play|verb|condizionale presente, 3rd person plural|
giocherei|giocare|I would play|verb|condizionale presente, 1st person singular|
giocheremmo|giocare|we would play|verb|condizionale presente, 1st person plural|
giocheremo|giocare|we will play|verb|futuro semplice, 1st person plural|
giochereste|giocare|you all would play|verb|condizionale presente, 2nd person plural|
giocheresti|giocare|you would play|verb|condizionale presente, 2nd person singular|
giocherete|giocare|you all will play|verb|futuro semplice, 2nd person plural|
giocher\u00e0|giocare|he/she will play|verb|futuro semplice, 3rd person singular|
giocher\u00f2|giocare|I will play|verb|futuro semplice, 1st person singular|
giochi|giocare|you play|verb|presente, 2nd person singular|
giochiamo|giocare|we play|verb|presente, 1st person plural|
gioco|giocare|I play|verb|presente, 1st person singular|
gioved\u00ec|gioved\u00ec|Thursday|noun|masculine singular|
gira|girare|he/she turns|verb|presente, 3rd person singular|
girando|girare|turning|verb|gerundio|
girano|girare|they turn|verb|presente, 3rd person plural|
girare|girare|to turn|verb|infinitive|
girata|girare|turned|verb (past participle)|feminine singular|
girate|girare|you all turn|verb|presente, 2nd person plural|
girati|girare|turned|verb (past participle)|masculine plural|
girato|girare|turned|verb (past participle)|masculine singular|
girava|girare|he/she used to turn|verb|imperfetto, 3rd person singular|
giravamo|girare|we used to turn|verb|imperfetto, 1st person plural|
giravano|girare|they used to turn|verb|imperfetto, 3rd person plural|
giravate|girare|you all used to turn|verb|imperfetto, 2nd person plural|
giravi|girare|you used to turn|verb|imperfetto, 2nd person singular|
giravo|girare|I used to turn|verb|imperfetto, 1st person singular|
girerai|girare|you will turn|verb|futuro semplice, 2nd person singular|
gireranno|girare|they will turn|verb|futuro semplice, 3rd person plural|
girerebbe|girare|he/she would turn|verb|condizionale presente, 3rd person singular|
girerebbero|girare|they would turn|verb|condizionale presente, 3rd person plural|
girerei|girare|I would turn|verb|condizionale presente, 1st person singular|
gireremmo|girare|we would turn|verb|condizionale presente, 1st person plural|
gireremo|girare|we will turn|verb|futuro semplice, 1st person plural|
girereste|girare|you all would turn|verb|condizionale presente, 2nd person plural|
gireresti|girare|you would turn|verb|condizionale presente, 2nd person singular|
girerete|girare|you all will turn|verb|futuro semplice, 2nd person plural|
girer\u00e0|girare|he/she will turn|verb|futuro semplice, 3rd person singular|
girer\u00f2|girare|I will turn|verb|futuro semplice, 1st person singular|
giri|girare|you turn|verb|presente, 2nd person singular|
giriamo|girare|we turn|verb|presente, 1st person plural|
giro|girare|I turn|verb|presente, 1st person singular|
giugno|giugno|June|noun|masculine singular|
giulia|giulia|Giulia (name)|proper noun||
gonna|gonna|skirt|noun|feminine singular|
gonne|gonna|skirts|noun|feminine plural|
grigia|grigio|grey|adjective|feminine singular|
grigie|grigio|grey|adjective|feminine plural|
grigii|grigio|grey|adjective|masculine plural|
grigio|grigio|grey|adjective|masculine singular|
guarda|guardare|he/she looks at|verb|presente, 3rd person singular|
guardando|guardare|looking at|verb|gerundio|
guardano|guardare|they look at|verb|presente, 3rd person plural|
guardare|guardare|to look at|verb|infinitive|
guardata|guardare|looked at|verb (past participle)|feminine singular|
guardate|guardare|you all look at|verb|presente, 2nd person plural|
guardati|guardare|looked at|verb (past participle)|masculine plural|
guardato|guardare|looked at|verb (past participle)|masculine singular|
guardava|guardare|he/she used to look at|verb|imperfetto, 3rd person singular|
guardavamo|guardare|we used to look at|verb|imperfetto, 1st person plural|
guardavano|guardare|they used to look at|verb|imperfetto, 3rd person plural|
guardavate|guardare|you all used to look at|verb|imperfetto, 2nd person plural|
guardavi|guardare|you used to look at|verb|imperfetto, 2nd person singular|
guardavo|guardare|I used to look at|verb|imperfetto, 1st person singular|
guarderai|guardare|you will look at|verb|futuro semplice, 2nd person singular|
guarderanno|guardare|they will look at|verb|futuro semplice, 3rd person plural|
guarderebbe|guardare|he/she would look at|verb|condizionale presente, 3rd person singular|
guarderebbero|guardare|they would look at|verb|condizionale presente, 3rd person plural|
guarderei|guardare|I would look at|verb|condizionale presente, 1st person singular|
guarderemmo|guardare|we would look at|verb|condizionale presente, 1st person plural|
guarderemo|guardare|we will look at|verb|futuro semplice, 1st person plural|
guardereste|guardare|you all would look at|verb|condizionale presente, 2nd person plural|
guarderesti|guardare|you would look at|verb|condizionale presente, 2nd person singular|
guarderete|guardare|you all will look at|verb|futuro semplice, 2nd person plural|
guarder\u00e0|guardare|he/she will look at|verb|futuro semplice, 3rd person singular|
guarder\u00f2|guardare|I will look at|verb|futuro semplice, 1st person singular|
guardi|guardare|you look at|verb|presente, 2nd person singular|
guardiamo|guardare|we look at|verb|presente, 1st person plural|
guardo|guardare|I look at|verb|presente, 1st person singular|
ha|avere|he/she has|verb|presente, 3rd person singular|
hai|avere|you have|verb|presente, 2nd person singular|
hanno|avere|they have|verb|presente, 3rd person plural|
ho|avere|I have|verb|presente, 1st person singular|
idea|idea|idea|noun|feminine singular|
ieri|ieri|yesterday|adverb||
impara|imparare|he/she learns|verb|presente, 3rd person singular|
imparando|imparare|learning|verb|gerundio|
imparano|imparare|they learn|verb|presente, 3rd person plural|
imparare|imparare|to learn|verb|infinitive|
imparata|imparare|learned|verb (past participle)|feminine singular|
imparate|imparare|you all learn|verb|presente, 2nd person plural|
imparati|imparare|learned|verb (past participle)|masculine plural|
imparato|imparare|learned|verb (past participle)|masculine singular|
imparava|imparare|he/she used to learn|verb|imperfetto, 3rd person singular|
imparavamo|imparare|we used to learn|verb|imperfetto, 1st person plural|
imparavano|imparare|they used to learn|verb|imperfetto, 3rd person plural|
imparavate|imparare|you all used to learn|verb|imperfetto, 2nd person plural|
imparavi|imparare|you used to learn|verb|imperfetto, 2nd person singular|
imparavo|imparare|I used to learn|verb|imperfetto, 1st person singular|
imparerai|imparare|you will learn|verb|futuro semplice, 2nd person singular|
impareranno|imparare|they will learn|verb|futuro semplice, 3rd person plural|
imparerebbe|imparare|he/she would learn|verb|condizionale presente, 3rd person singular|
imparerebbero|imparare|they would learn|verb|condizionale presente, 3rd person plural|
imparerei|imparare|I would learn|verb|condizionale presente, 1st person singular|
impareremmo|imparare|we would learn|verb|condizionale presente, 1st person plural|
impareremo|imparare|we will learn|verb|futuro semplice, 1st person plural|
imparereste|imparare|you all would learn|verb|condizionale presente, 2nd person plural|
impareresti|imparare|you would learn|verb|condizionale presente, 2nd person singular|
imparerete|imparare|you all will learn|verb|futuro semplice, 2nd person plural|
imparer\u00e0|imparare|he/she will learn|verb|futuro semplice, 3rd person singular|
imparer\u00f2|imparare|I will learn|verb|futuro semplice, 1st person singular|
impari|imparare|you learn|verb|presente, 2nd person singular|
impariamo|imparare|we learn|verb|presente, 1st person plural|
imparo|imparare|I learn|verb|presente, 1st person singular|
incontra|incontrare|he/she meets|verb|presente, 3rd person singular|
incontrando|incontrare|meeting|verb|gerundio|
incontrano|incontrare|they meet|verb|presente, 3rd person plural|
incontrare|incontrare|to meet|verb|infinitive|
incontrarsi|incontrarsi|to meet|verb|infinitive|
incontrata|incontrare|met|verb (past participle)|feminine singular|
incontrate|incontrare|you all meet|verb|presente, 2nd person plural|
incontrati|incontrare|met|verb (past participle)|masculine plural|
incontrato|incontrare|met|verb (past participle)|masculine singular|
incontrava|incontrare|he/she used to meet|verb|imperfetto, 3rd person singular|
incontravamo|incontrare|we used to meet|verb|imperfetto, 1st person plural|
incontravano|incontrare|they used to meet|verb|imperfetto, 3rd person plural|
incontravate|incontrare|you all used to meet|verb|imperfetto, 2nd person plural|
incontravi|incontrare|you used to meet|verb|imperfetto, 2nd person singular|
incontravo|incontrare|I used to meet|verb|imperfetto, 1st person singular|
incontrerai|incontrare|you will meet|verb|futuro semplice, 2nd person singular|
incontreranno|incontrare|they will meet|verb|futuro semplice, 3rd person plural|
incontrerebbe|incontrare|he/she would meet|verb|condizionale presente, 3rd person singular|
incontrerebbero|incontrare|they would meet|verb|condizionale presente, 3rd person plural|
incontrerei|incontrare|I would meet|verb|condizionale presente, 1st person singular|
incontreremmo|incontrare|we would meet|verb|condizionale presente, 1st person plural|
incontreremo|incontrare|we will meet|verb|futuro semplice, 1st person plural|
incontrereste|incontrare|you all would meet|verb|condizionale presente, 2nd person plural|
incontreresti|incontrare|you would meet|verb|condizionale presente, 2nd person singular|
incontrerete|incontrare|you all will meet|verb|futuro semplice, 2nd person plural|
incontrer\u00e0|incontrare|he/she will meet|verb|futuro semplice, 3rd person singular|
incontrer\u00f2|incontrare|I will meet|verb|futuro semplice, 1st person singular|
incontri|incontrare|you meet|verb|presente, 2nd person singular|
incontriamo|incontrare|we meet|verb|presente, 1st person plural|
incontro|incontrare|I meet|verb|presente, 1st person singular|
ingegnere|ingegnere|engineer|noun|masculine or feminine|
inglese|inglese|English|adjective|masculine singular|
inglesi|inglese|English|adjective|masculine plural|
insegnante|insegnante|teacher|noun|masculine or feminine|
inverno|inverno|winter|noun|masculine singular|
italiana|italiano|Italian|adjective|feminine singular|
italiane|italiano|Italian|adjective|feminine plural|
italiani|italiano|Italian|adjective|masculine plural|
italiano|italiano|Italian|adjective|masculine singular|
juan|juan|Juan (name)|proper noun||
l'ho|lo + avere|I have it|pronoun + verb||
lati|lato|sides|noun|masculine plural|
lava|lavare|he/she washes|verb|presente, 3rd person singular|
lavando|lavare|washing|verb|gerundio|
lavano|lavare|they wash|verb|presente, 3rd person plural|
lavare|lavare|to wash|verb|infinitive|
lavarsi|lavarsi|to wash (oneself)|verb|infinitive|
lavata|lavare|washed|verb (past participle)|feminine singular|
lavate|lavare|you all wash|verb|presente, 2nd person plural|
lavati|lavare|washed|verb (past participle)|masculine plural|
lavato|lavare|washed|verb (past participle)|masculine singular|
lavava|lavare|he/she used to wash|verb|imperfetto, 3rd person singular|
lavavamo|lavare|we used to wash|verb|imperfetto, 1st person plural|
lavavano|lavare|they used to wash|verb|imperfetto, 3rd person plural|
lavavate|lavare|you all used to wash|verb|imperfetto, 2nd person plural|
lavavi|lavare|you used to wash|verb|imperfetto, 2nd person singular|
lavavo|lavare|I used to wash|verb|imperfetto, 1st person singular|
laverai|lavare|you will wash|verb|futuro semplice, 2nd person singular|
laveranno|lavare|they will wash|verb|futuro semplice, 3rd person plural|
laverebbe|lavare|he/she would wash|verb|condizionale presente, 3rd person singular|
laverebbero|lavare|they would wash|verb|condizionale presente, 3rd person plural|
laverei|lavare|I would wash|verb|condizionale presente, 1st person singular|
laveremmo|lavare|we would wash|verb|condizionale presente, 1st person plural|
laveremo|lavare|we will wash|verb|futuro semplice, 1st person plural|
lavereste|lavare|you all would wash|verb|condizionale presente, 2nd person plural|
laveresti|lavare|you would wash|verb|condizionale presente, 2nd person singular|
laverete|lavare|you all will wash|verb|futuro semplice, 2nd person plural|
laver\u00e0|lavare|he/she will wash|verb|futuro semplice, 3rd person singular|
laver\u00f2|lavare|I will wash|verb|futuro semplice, 1st person singular|
lavi|lavare|you wash|verb|presente, 2nd person singular|
laviamo|lavare|we wash|verb|presente, 1st person plural|
lavo|lavare|I wash|verb|presente, 1st person singular|
lavora|lavorare|he/she works|verb|presente, 3rd person singular|
lavorando|lavorare|working|verb|gerundio|
lavorano|lavorare|they work|verb|presente, 3rd person plural|
lavorare|lavorare|to work|verb|infinitive|
lavorata|lavorare|worked|verb (past participle)|feminine singular|
lavorate|lavorare|you all work|verb|presente, 2nd person plural|
lavorati|lavorare|worked|verb (past participle)|masculine plural|
lavorato|lavorare|worked|verb (past participle)|masculine singular|
lavorava|lavorare|he/she used to work|verb|imperfetto, 3rd person singular|
lavoravamo|lavorare|we used to work|verb|imperfetto, 1st person plural|
lavoravano|lavorare|they used to work|verb|imperfetto, 3rd person plural|
lavoravate|lavorare|you all used to work|verb|imperfetto, 2nd person plural|
lavoravi|lavorare|you used to work|verb|imperfetto, 2nd person singular|
lavoravo|lavorare|I used to work|verb|imperfetto, 1st person singular|
lavorerai|lavorare|you will work|verb|futuro semplice, 2nd person singular|
lavoreranno|lavorare|they will work|verb|futuro semplice, 3rd person plural|
lavorerebbe|lavorare|he/she would work|verb|condizionale presente, 3rd person singular|
lavorerebbero|lavorare|they would work|verb|condizionale presente, 3rd person plural|
lavorerei|lavorare|I would work|verb|condizionale presente, 1st person singular|
lavoreremmo|lavorare|we would work|verb|condizionale presente, 1st person plural|
lavoreremo|lavorare|we will work|verb|futuro semplice, 1st person plural|
lavorereste|lavorare|you all would work|verb|condizionale presente, 2nd person plural|
lavoreresti|lavorare|you would work|verb|condizionale presente, 2nd person singular|
lavorerete|lavorare|you all will work|verb|futuro semplice, 2nd person plural|
lavorer\u00e0|lavorare|he/she will work|verb|futuro semplice, 3rd person singular|
lavorer\u00f2|lavorare|I will work|verb|futuro semplice, 1st person singular|
lavori|lavorare|you work|verb|presente, 2nd person singular|
lavoriamo|lavorare|we work|verb|presente, 1st person plural|
lavoro|lavorare|I work|verb|presente, 1st person singular|
legge|leggere|he/she reads|verb|presente, 3rd person singular|
leggendo|leggere|reading|verb|gerundio|
leggerai|leggere|you will read|verb|futuro semplice, 2nd person singular|
leggeranno|leggere|they will read|verb|futuro semplice, 3rd person plural|
leggere|leggere|to read|verb|infinitive|
leggerebbe|leggere|he/she would read|verb|condizionale presente, 3rd person singular|
leggerebbero|leggere|they would read|verb|condizionale presente, 3rd person plural|
leggerei|leggere|I would read|verb|condizionale presente, 1st person singular|
leggeremmo|leggere|we would read|verb|condizionale presente, 1st person plural|
leggeremo|leggere|we will read|verb|futuro semplice, 1st person plural|
leggereste|leggere|you all would read|verb|condizionale presente, 2nd person plural|
leggeresti|leggere|you would read|verb|condizionale presente, 2nd person singular|
leggerete|leggere|you all will read|verb|futuro semplice, 2nd person plural|
legger\u00e0|leggere|he/she will read|verb|futuro semplice, 3rd person singular|
legger\u00f2|leggere|I will read|verb|futuro semplice, 1st person singular|
leggete|leggere|you all read|verb|presente, 2nd person plural|
leggeva|leggere|he/she used to read|verb|imperfetto, 3rd person singular|
leggevamo|leggere|we used to read|verb|imperfetto, 1st person plural|
leggevano|leggere|they used to read|verb|imperfetto, 3rd person plural|
leggevate|leggere|you all used to read|verb|imperfetto, 2nd person plural|
leggevi|leggere|you used to read|verb|imperfetto, 2nd person singular|
leggevo|leggere|I used to read|verb|imperfetto, 1st person singular|
leggi|leggere|you read|verb|presente, 2nd person singular|
leggiamo|leggere|we read|verb|presente, 1st person plural|
leggo|leggere|I read|verb|presente, 1st person singular|
leggono|leggere|they read|verb|presente, 3rd person plural|
lego|legare|I tie|verb|presente, 1st person singular|
letta|leggere|read|verb (past participle)|feminine singular|
lette|leggere|read|verb (past participle)|feminine plural|
letti|leggere|read|verb (past participle)|masculine plural|
letto|leggere|read|verb (past participle)|masculine singular|
lezione|lezione|lesson|noun|feminine singular|
limone|limone|lemon|noun|masculine singular|
limoni|limone|lemons|noun|masculine plural|
lora|lora|the hour|noun|feminine singular|
luca|luca|Luca (name)|proper noun||
luglio|luglio|July|noun|masculine singular|
luminosa|luminoso|bright|adjective|feminine singular|
luminose|luminoso|bright|adjective|feminine plural|
luminosi|luminoso|bright|adjective|masculine plural|
luminoso|luminoso|bright|adjective|masculine singular|
luna|luna|moon|noun|feminine singular|
luned\u00ec|luned\u00ec|Monday|noun|masculine singular|
luoghi|luogo|places|noun|masculine plural|
l\u00e0|l\u00e0|there|adverb||
macchina|macchina|car|noun|feminine singular|
madre|madre|mother|noun|feminine singular|
madri|madre|mothers|noun|feminine plural|
madrid|madrid|Madrid|proper noun||
maggio|maggio|May|noun|masculine singular|
maglia|maglia|top, jumper|noun|feminine singular|
mal|mal|ache (mal di testa = headache)|noun|masculine singular|
malattia|malattia|illness|noun|feminine singular|
male|male|badly; ache|adverb||
mamma|mamma|mum, mom|noun|feminine singular|
manda|mandare|he/she sends|verb|presente, 3rd person singular|
mandando|mandare|sending|verb|gerundio|
mandano|mandare|they send|verb|presente, 3rd person plural|
mandare|mandare|to send|verb|infinitive|
mandata|mandare|sent|verb (past participle)|feminine singular|
mandate|mandare|you all send|verb|presente, 2nd person plural|
mandati|mandare|sent|verb (past participle)|masculine plural|
mandato|mandare|sent|verb (past participle)|masculine singular|
mandava|mandare|he/she used to send|verb|imperfetto, 3rd person singular|
mandavamo|mandare|we used to send|verb|imperfetto, 1st person plural|
mandavano|mandare|they used to send|verb|imperfetto, 3rd person plural|
mandavate|mandare|you all used to send|verb|imperfetto, 2nd person plural|
mandavi|mandare|you used to send|verb|imperfetto, 2nd person singular|
mandavo|mandare|I used to send|verb|imperfetto, 1st person singular|
manderai|mandare|you will send|verb|futuro semplice, 2nd person singular|
manderanno|mandare|they will send|verb|futuro semplice, 3rd person plural|
manderebbe|mandare|he/she would send|verb|condizionale presente, 3rd person singular|
manderebbero|mandare|they would send|verb|condizionale presente, 3rd person plural|
manderei|mandare|I would send|verb|condizionale presente, 1st person singular|
manderemmo|mandare|we would send|verb|condizionale presente, 1st person plural|
manderemo|mandare|we will send|verb|futuro semplice, 1st person plural|
mandereste|mandare|you all would send|verb|condizionale presente, 2nd person plural|
manderesti|mandare|you would send|verb|condizionale presente, 2nd person singular|
manderete|mandare|you all will send|verb|futuro semplice, 2nd person plural|
mander\u00e0|mandare|he/she will send|verb|futuro semplice, 3rd person singular|
mander\u00f2|mandare|I will send|verb|futuro semplice, 1st person singular|
mandi|mandare|you send|verb|presente, 2nd person singular|
mandiamo|mandare|we send|verb|presente, 1st person plural|
mando|mandare|I send|verb|presente, 1st person singular|
mangerai|mangiare|you will eat|verb|futuro semplice, 2nd person singular|
mangeranno|mangiare|they will eat|verb|futuro semplice, 3rd person plural|
mangerebbe|mangiare|he/she would eat|verb|condizionale presente, 3rd person singular|
mangerebbero|mangiare|they would eat|verb|condizionale presente, 3rd person plural|
mangerei|mangiare|I would eat|verb|condizionale presente, 1st person singular|
mangeremmo|mangiare|we would eat|verb|condizionale presente, 1st person plural|
mangeremo|mangiare|we will eat|verb|futuro semplice, 1st person plural|
mangereste|mangiare|you all would eat|verb|condizionale presente, 2nd person plural|
mangeresti|mangiare|you would eat|verb|condizionale presente, 2nd person singular|
mangerete|mangiare|you all will eat|verb|futuro semplice, 2nd person plural|
manger\u00e0|mangiare|he/she will eat|verb|futuro semplice, 3rd person singular|
manger\u00f2|mangiare|I will eat|verb|futuro semplice, 1st person singular|
mangi|mangiare|you eat|verb|presente, 2nd person singular|
mangia|mangiare|he/she eats|verb|presente, 3rd person singular|
mangiamo|mangiare|we eat|verb|presente, 1st person plural|
mangiando|mangiare|eating|verb|gerundio|
mangiano|mangiare|they eat|verb|presente, 3rd person plural|
mangiare|mangiare|to eat|verb|infinitive|
mangiata|mangiare|eaten|verb (past participle)|feminine singular|
mangiate|mangiare|you all eat|verb|presente, 2nd person plural|
mangiati|mangiare|eaten|verb (past participle)|masculine plural|
mangiato|mangiare|eaten|verb (past participle)|masculine singular|
mangiava|mangiare|he/she used to eat|verb|imperfetto, 3rd person singular|
mangiavamo|mangiare|we used to eat|verb|imperfetto, 1st person plural|
mangiavano|mangiare|they used to eat|verb|imperfetto, 3rd person plural|
mangiavate|mangiare|you all used to eat|verb|imperfetto, 2nd person plural|
mangiavi|mangiare|you used to eat|verb|imperfetto, 2nd person singular|
mangiavo|mangiare|I used to eat|verb|imperfetto, 1st person singular|
mangio|mangiare|I eat|verb|presente, 1st person singular|
mani|mano|hands|noun|feminine plural|
mano|mano|hand|noun|feminine singular|
maria|maria|Maria (name)|proper noun||
mariti|marito|husbands|noun|masculine plural|
marito|marito|husband|noun|masculine singular|
marrone|marrone|brown|adjective|masculine singular|
marroni|marrone|brown|adjective|masculine plural|
marted\u00ec|marted\u00ec|Tuesday|noun|masculine singular|
marzo|marzo|March|noun|masculine singular|
maschile|maschile|masculine|adjective|singular|
mattoncini|mattoncino|bricks (toy)|noun|masculine plural|
mattoncino|mattoncino|brick (toy)|noun|masculine singular|
medici|medico|doctors|noun|masculine plural|
medico|medico|doctor|noun|masculine singular|
mela|mela|apple|noun|feminine singular|
mele|mela|apples|noun|feminine plural|
men\u00f9|men\u00f9|menu|noun|masculine singular|
mercoled\u00ec|mercoled\u00ec|Wednesday|noun|masculine singular|
messo|mettere|put|verb (past participle)|masculine singular|
mezza|mezzo|half|adjective|feminine singular|
mezzanotte|mezzanotte|midnight|noun|feminine singular|
mezzo|mezzo|half|adjective|masculine singular|
mia|mio|my|possessive|feminine singular|
mie|mio|my|possessive|feminine plural|
miei|mio|my|possessive|masculine plural|
migliore|migliore|better, best|adjective|singular or plural|
mila|mila|thousand (plural)|number||
milione|milione|million|number||
mille|mille|1000|number||
millennio|millennio|millennium|number||
millenovecento|millenovecento|1900|number||
millenovecentocinquantotto|millenovecentocinquantotto|1958|number||
molta|molto|a lot of, much|determiner|feminine singular|
momento|momento|moment|noun|masculine singular|
montagna|montagna|mountain|noun|feminine singular|
musei|museo|museums|noun|masculine plural|
museo|museo|museum|noun|masculine singular|
musica|musica|music|noun|feminine singular|
nasce|nascere|he/she is born|verb|presente, 3rd person singular|
nascendo|nascere|being born|verb|gerundio|
nascerai|nascere|you will be born|verb|futuro semplice, 2nd person singular|
nasceranno|nascere|they will be born|verb|futuro semplice, 3rd person plural|
nascere|nascere|to be born|verb|infinitive|
nascerebbe|nascere|he/she would be born|verb|condizionale presente, 3rd person singular|
nascerebbero|nascere|they would be born|verb|condizionale presente, 3rd person plural|
nascerei|nascere|I would be born|verb|condizionale presente, 1st person singular|
nasceremmo|nascere|we would be born|verb|condizionale presente, 1st person plural|
nasceremo|nascere|we will be born|verb|futuro semplice, 1st person plural|
nascereste|nascere|you all would be born|verb|condizionale presente, 2nd person plural|
nasceresti|nascere|you would be born|verb|condizionale presente, 2nd person singular|
nascerete|nascere|you all will be born|verb|futuro semplice, 2nd person plural|
nascer\u00e0|nascere|he/she will be born|verb|futuro semplice, 3rd person singular|
nascer\u00f2|nascere|I will be born|verb|futuro semplice, 1st person singular|
nascete|nascere|you all be born|verb|presente, 2nd person plural|
nasceva|nascere|he/she used to be born|verb|imperfetto, 3rd person singular|
nascevamo|nascere|we used to be born|verb|imperfetto, 1st person plural|
nascevano|nascere|they used to be born|verb|imperfetto, 3rd person plural|
nascevate|nascere|you all used to be born|verb|imperfetto, 2nd person plural|
nascevi|nascere|you used to be born|verb|imperfetto, 2nd person singular|
nascevo|nascere|I used to be born|verb|imperfetto, 1st person singular|
nasci|nascere|you be born|verb|presente, 2nd person singular|
nasciamo|nascere|we be born|verb|presente, 1st person plural|
nasco|nascere|I be born|verb|presente, 1st person singular|
nascono|nascere|they be born|verb|presente, 3rd person plural|
nasi|naso|noses|noun|masculine plural|
naso|naso|nose|noun|masculine singular|
nata|nascere|born|verb (past participle)|feminine singular|
natale|natale|Christmas|noun|masculine singular|
nate|nascere|born|verb (past participle)|feminine plural|
nati|nascere|born|verb (past participle)|masculine plural|
nato|nascere|born|verb (past participle)|masculine singular|
naturale|naturale|still (water), natural|adjective|masculine singular|
naturali|naturale|still (water), natural|adjective|masculine plural|
nazionalit\u00e0|nazionalit\u00e0|nationality|noun|feminine singular|
nebbia|nebbia|fog|noun|feminine singular|
negozio|negozio|shop|noun|masculine singular|
nera|nero|black|adjective|feminine singular|
nere|nero|black|adjective|feminine plural|
neri|nero|black|adjective|masculine plural|
nero|nero|black|adjective|masculine singular|
nevica|nevicare|it snows|verb|presente, 3rd person singular|
niente|niente|nothing|adverb||
nonna|nonna|grandmother|noun|feminine singular|
nonne|nonna|grandmothers|noun|feminine plural|
nonni|nonno|grandparents (or grandfathers)|noun|masculine plural|
nonno|nonno|grandfather|noun|masculine singular|
nostre|nostro|our|possessive|feminine plural|
nostri|nostro|our|possessive|masculine plural|
notti|notte|nights|noun|feminine plural|
novanta|novanta|90|number||
novantacinque|novantacinque|95|number||
novantadue|novantadue|92|number||
novantanove|novantanove|99|number||
novantaquattro|novantaquattro|94|number||
novantasei|novantasei|96|number||
novantasette|novantasette|97|number||
novantatre|novantatre|93|number||
novantatr\u00e9|novantatr\u00e9|93|number||
novantotto|novantotto|98|number||
novantuno|novantuno|91|number||
nove|nove|9|number||
novecento|novecento|900|number||
novembre|novembre|November|noun|masculine singular|
n\u00e9|n\u00e9|nor|adverb||
ombrello|ombrello|umbrella|noun|masculine singular|
ora|ora|hour, now|noun|feminine singular|
ottanta|ottanta|80|number||
ottantacinque|ottantacinque|85|number||
ottantadue|ottantadue|82|number||
ottantanove|ottantanove|89|number||
ottantaquattro|ottantaquattro|84|number||
ottantasei|ottantasei|86|number||
ottantasette|ottantasette|87|number||
ottantatre|ottantatre|83|number||
ottantatr\u00e9|ottantatr\u00e9|83|number||
ottantotto|ottantotto|88|number||
ottantuno|ottantuno|81|number||
otto|otto|8|number||
ottobre|ottobre|October|noun|masculine singular|
padre|padre|father|noun|masculine singular|
padri|padre|fathers|noun|masculine plural|
paga|pagare|he/she pays|verb|presente, 3rd person singular|
pagando|pagare|paying|verb|gerundio|
pagano|pagare|they pay|verb|presente, 3rd person plural|
pagare|pagare|to pay|verb|infinitive|
pagata|pagare|paid|verb (past participle)|feminine singular|
pagate|pagare|you all pay|verb|presente, 2nd person plural|
pagati|pagare|paid|verb (past participle)|masculine plural|
pagato|pagare|paid|verb (past participle)|masculine singular|
pagava|pagare|he/she used to pay|verb|imperfetto, 3rd person singular|
pagavamo|pagare|we used to pay|verb|imperfetto, 1st person plural|
pagavano|pagare|they used to pay|verb|imperfetto, 3rd person plural|
pagavate|pagare|you all used to pay|verb|imperfetto, 2nd person plural|
pagavi|pagare|you used to pay|verb|imperfetto, 2nd person singular|
pagavo|pagare|I used to pay|verb|imperfetto, 1st person singular|
pagherai|pagare|you will pay|verb|futuro semplice, 2nd person singular|
pagheranno|pagare|they will pay|verb|futuro semplice, 3rd person plural|
pagherebbe|pagare|he/she would pay|verb|condizionale presente, 3rd person singular|
pagherebbero|pagare|they would pay|verb|condizionale presente, 3rd person plural|
pagherei|pagare|I would pay|verb|condizionale presente, 1st person singular|
pagheremmo|pagare|we would pay|verb|condizionale presente, 1st person plural|
pagheremo|pagare|we will pay|verb|futuro semplice, 1st person plural|
paghereste|pagare|you all would pay|verb|condizionale presente, 2nd person plural|
pagheresti|pagare|you would pay|verb|condizionale presente, 2nd person singular|
pagherete|pagare|you all will pay|verb|futuro semplice, 2nd person plural|
pagher\u00e0|pagare|he/she will pay|verb|futuro semplice, 3rd person singular|
pagher\u00f2|pagare|I will pay|verb|futuro semplice, 1st person singular|
paghi|pagare|you pay|verb|presente, 2nd person singular|
paghiamo|pagare|we pay|verb|presente, 1st person plural|
pago|pagare|I pay|verb|presente, 1st person singular|
pancia|pancia|belly, stomach|noun|feminine singular|
pantalone|pantalone|trouser|noun|masculine singular|
pantaloni|pantalone|trousers|noun|masculine plural|
paolo|paolo|Paolo (name)|proper noun||
parla|parlare|he/she speaks|verb|presente, 3rd person singular|
parlando|parlare|speaking|verb|gerundio|
parlano|parlare|they speak|verb|presente, 3rd person plural|
parlare|parlare|to speak|verb|infinitive|
parlata|parlare|spoken|verb (past participle)|feminine singular|
parlate|parlare|you all speak|verb|presente, 2nd person plural|
parlati|parlare|spoken|verb (past participle)|masculine plural|
parlato|parlare|spoken|verb (past participle)|masculine singular|
parlava|parlare|he/she used to speak|verb|imperfetto, 3rd person singular|
parlavamo|parlare|we used to speak|verb|imperfetto, 1st person plural|
parlavano|parlare|they used to speak|verb|imperfetto, 3rd person plural|
parlavate|parlare|you all used to speak|verb|imperfetto, 2nd person plural|
parlavi|parlare|you used to speak|verb|imperfetto, 2nd person singular|
parlavo|parlare|I used to speak|verb|imperfetto, 1st person singular|
parlerai|parlare|you will speak|verb|futuro semplice, 2nd person singular|
parleranno|parlare|they will speak|verb|futuro semplice, 3rd person plural|
parlerebbe|parlare|he/she would speak|verb|condizionale presente, 3rd person singular|
parlerebbero|parlare|they would speak|verb|condizionale presente, 3rd person plural|
parlerei|parlare|I would speak|verb|condizionale presente, 1st person singular|
parleremmo|parlare|we would speak|verb|condizionale presente, 1st person plural|
parleremo|parlare|we will speak|verb|futuro semplice, 1st person plural|
parlereste|parlare|you all would speak|verb|condizionale presente, 2nd person plural|
parleresti|parlare|you would speak|verb|condizionale presente, 2nd person singular|
parlerete|parlare|you all will speak|verb|futuro semplice, 2nd person plural|
parler\u00e0|parlare|he/she will speak|verb|futuro semplice, 3rd person singular|
parler\u00f2|parlare|I will speak|verb|futuro semplice, 1st person singular|
parli|parlare|you speak|verb|presente, 2nd person singular|
parliamo|parlare|we speak|verb|presente, 1st person plural|
parlo|parlare|I speak|verb|presente, 1st person singular|
parte|partire|he/she leaves|verb|presente, 3rd person singular|
partendo|partire|leaving|verb|gerundio|
parti|partire|you leave|verb|presente, 2nd person singular|
partiamo|partire|we leave|verb|presente, 1st person plural|
partirai|partire|you will leave|verb|futuro semplice, 2nd person singular|
partiranno|partire|they will leave|verb|futuro semplice, 3rd person plural|
partire|partire|to leave|verb|infinitive|
partirebbe|partire|he/she would leave|verb|condizionale presente, 3rd person singular|
partirebbero|partire|they would leave|verb|condizionale presente, 3rd person plural|
partirei|partire|I would leave|verb|condizionale presente, 1st person singular|
partiremmo|partire|we would leave|verb|condizionale presente, 1st person plural|
partiremo|partire|we will leave|verb|futuro semplice, 1st person plural|
partireste|partire|you all would leave|verb|condizionale presente, 2nd person plural|
partiresti|partire|you would leave|verb|condizionale presente, 2nd person singular|
partirete|partire|you all will leave|verb|futuro semplice, 2nd person plural|
partir\u00e0|partire|he/she will leave|verb|futuro semplice, 3rd person singular|
partir\u00f2|partire|I will leave|verb|futuro semplice, 1st person singular|
partite|partire|you all leave|verb|presente, 2nd person plural|
partiti|partire|left|verb (past participle)|masculine plural|
partito|partire|left|verb (past participle)|masculine singular|
partiva|partire|he/she used to leave|verb|imperfetto, 3rd person singular|
partivamo|partire|we used to leave|verb|imperfetto, 1st person plural|
partivano|partire|they used to leave|verb|imperfetto, 3rd person plural|
partivate|partire|you all used to leave|verb|imperfetto, 2nd person plural|
partivi|partire|you used to leave|verb|imperfetto, 2nd person singular|
partivo|partire|I used to leave|verb|imperfetto, 1st person singular|
parto|partire|I leave|verb|presente, 1st person singular|
partono|partire|they leave|verb|presente, 3rd person plural|
passeggiata|passeggiata|walk|noun|feminine singular|
pasta|pasta|pasta|noun|feminine singular|
peggio|peggio|worse|adverb||
peggiore|peggiore|worse, worst|adjective|singular or plural|
penna|penna|pen|noun|feminine singular|
pensa|pensare|he/she thinks|verb|presente, 3rd person singular|
pensando|pensare|thinking|verb|gerundio|
pensano|pensare|they think|verb|presente, 3rd person plural|
pensare|pensare|to think|verb|infinitive|
pensata|pensare|thought|verb (past participle)|feminine singular|
pensate|pensare|you all think|verb|presente, 2nd person plural|
pensati|pensare|thought|verb (past participle)|masculine plural|
pensato|pensare|thought|verb (past participle)|masculine singular|
pensava|pensare|he/she used to think|verb|imperfetto, 3rd person singular|
pensavamo|pensare|we used to think|verb|imperfetto, 1st person plural|
pensavano|pensare|they used to think|verb|imperfetto, 3rd person plural|
pensavate|pensare|you all used to think|verb|imperfetto, 2nd person plural|
pensavi|pensare|you used to think|verb|imperfetto, 2nd person singular|
pensavo|pensare|I used to think|verb|imperfetto, 1st person singular|
penserai|pensare|you will think|verb|futuro semplice, 2nd person singular|
penseranno|pensare|they will think|verb|futuro semplice, 3rd person plural|
penserebbe|pensare|he/she would think|verb|condizionale presente, 3rd person singular|
penserebbero|pensare|they would think|verb|condizionale presente, 3rd person plural|
penserei|pensare|I would think|verb|condizionale presente, 1st person singular|
penseremmo|pensare|we would think|verb|condizionale presente, 1st person plural|
penseremo|pensare|we will think|verb|futuro semplice, 1st person plural|
pensereste|pensare|you all would think|verb|condizionale presente, 2nd person plural|
penseresti|pensare|you would think|verb|condizionale presente, 2nd person singular|
penserete|pensare|you all will think|verb|futuro semplice, 2nd person plural|
penser\u00e0|pensare|he/she will think|verb|futuro semplice, 3rd person singular|
penser\u00f2|pensare|I will think|verb|futuro semplice, 1st person singular|
pensi|pensare|you think|verb|presente, 2nd person singular|
pensiamo|pensare|we think|verb|presente, 1st person plural|
penso|pensare|I think|verb|presente, 1st person singular|
perde|perdersi|he/she gets lost|verb (reflexive)|presente, 3rd person singular|
perdendo|perdersi|getting lost|verb|gerundio|
perderai|perdersi|you will get lost|verb (reflexive)|futuro semplice, 2nd person singular|
perderanno|perdersi|they will get lost|verb (reflexive)|futuro semplice, 3rd person plural|
perderebbe|perdersi|he/she would get lost|verb (reflexive)|condizionale presente, 3rd person singular|
perderebbero|perdersi|they would get lost|verb (reflexive)|condizionale presente, 3rd person plural|
perderei|perdersi|I would get lost|verb (reflexive)|condizionale presente, 1st person singular|
perderemmo|perdersi|we would get lost|verb (reflexive)|condizionale presente, 1st person plural|
perderemo|perdersi|we will get lost|verb (reflexive)|futuro semplice, 1st person plural|
perdereste|perdersi|you all would get lost|verb (reflexive)|condizionale presente, 2nd person plural|
perderesti|perdersi|you would get lost|verb (reflexive)|condizionale presente, 2nd person singular|
perderete|perdersi|you all will get lost|verb (reflexive)|futuro semplice, 2nd person plural|
perdersi|perdersi|to get lost|verb|infinitive|
perder\u00e0|perdersi|he/she will get lost|verb (reflexive)|futuro semplice, 3rd person singular|
perder\u00f2|perdersi|I will get lost|verb (reflexive)|futuro semplice, 1st person singular|
perdete|perdersi|you all get lost|verb (reflexive)|presente, 2nd person plural|
perdeva|perdersi|he/she used to get lost|verb (reflexive)|imperfetto, 3rd person singular|
perdevamo|perdersi|we used to get lost|verb (reflexive)|imperfetto, 1st person plural|
perdevano|perdersi|they used to get lost|verb (reflexive)|imperfetto, 3rd person plural|
perdevate|perdersi|you all used to get lost|verb (reflexive)|imperfetto, 2nd person plural|
perdevi|perdersi|you used to get lost|verb (reflexive)|imperfetto, 2nd person singular|
perdevo|perdersi|I used to get lost|verb (reflexive)|imperfetto, 1st person singular|
perdi|perdersi|you get lost|verb (reflexive)|presente, 2nd person singular|
perdiamo|perdersi|we get lost|verb (reflexive)|presente, 1st person plural|
perdo|perdersi|I get lost|verb (reflexive)|presente, 1st person singular|
perdono|perdersi|they get lost|verb (reflexive)|presente, 3rd person plural|
persa|perdersi|got lost|verb (past participle)|feminine singular|
perse|perdersi|got lost|verb (past participle)|feminine plural|
persi|perdersi|got lost|verb (past participle)|masculine plural|
perso|perdersi|got lost|verb (past participle)|masculine singular|
piacciamo|piacere|we like|verb|presente, 1st person plural|
piaccio|piacere|I like|verb|presente, 1st person singular|
piacciono|piacere|they like|verb|presente, 3rd person plural|
piace|piacere|he/she likes|verb|presente, 3rd person singular|
piacendo|piacere|liking|verb|gerundio|
piacerai|piacere|you will like|verb|futuro semplice, 2nd person singular|
piaceranno|piacere|they will like|verb|futuro semplice, 3rd person plural|
piacere|piacere|to like|verb|infinitive|
piacerebbe|piacere|he/she would like|verb|condizionale presente, 3rd person singular|
piacerebbero|piacere|they would like|verb|condizionale presente, 3rd person plural|
piacerei|piacere|I would like|verb|condizionale presente, 1st person singular|
piaceremmo|piacere|we would like|verb|condizionale presente, 1st person plural|
piaceremo|piacere|we will like|verb|futuro semplice, 1st person plural|
piacereste|piacere|you all would like|verb|condizionale presente, 2nd person plural|
piaceresti|piacere|you would like|verb|condizionale presente, 2nd person singular|
piacerete|piacere|you all will like|verb|futuro semplice, 2nd person plural|
piacer\u00e0|piacere|he/she will like|verb|futuro semplice, 3rd person singular|
piacer\u00f2|piacere|I will like|verb|futuro semplice, 1st person singular|
piacete|piacere|you all like|verb|presente, 2nd person plural|
piaceva|piacere|he/she used to like|verb|imperfetto, 3rd person singular|
piacevamo|piacere|we used to like|verb|imperfetto, 1st person plural|
piacevano|piacere|they used to like|verb|imperfetto, 3rd person plural|
piacevate|piacere|you all used to like|verb|imperfetto, 2nd person plural|
piacevi|piacere|you used to like|verb|imperfetto, 2nd person singular|
piacevo|piacere|I used to like|verb|imperfetto, 1st person singular|
piaci|piacere|you like|verb|presente, 2nd person singular|
piaciuta|piacere|liked|verb (past participle)|feminine singular|
piaciute|piacere|liked|verb (past participle)|feminine plural|
piaciuti|piacere|liked|verb (past participle)|masculine plural|
piaciuto|piacere|liked|verb (past participle)|masculine singular|
piatto|piatto|plate, dish|noun|masculine singular|
piccante|piccante|spicy|adjective|masculine singular|
piccanti|piccante|spicy|adjective|masculine plural|
piede|piede|foot|noun|masculine singular|
piedi|piede|feet|noun|masculine plural|
pierre|pierre|Pierre (name)|proper noun||
pioggia|pioggia|rain|noun|feminine singular|
piovere|piovere|to rain|verb|infinitive|
pizza|pizza|pizza|noun|feminine singular|
pizze|pizza|pizzas|noun|feminine plural|
pomodori|pomodoro|tomatoes|noun|masculine plural|
pomodoro|pomodoro|tomato|noun|masculine singular|
porto|porto|port; I wear|noun|masculine singular|
possiamo|potere|we can|verb|presente, 1st person plural|
posso|potere|I can|verb|presente, 1st person singular|
possono|potere|they can|verb|presente, 3rd person plural|
posto|posto|place, seat|noun|masculine singular|
potendo|potere|being able to|verb|gerundio|
potere|potere|to can|verb|infinitive|
potete|potere|you all can|verb|presente, 2nd person plural|
poteva|potere|he/she used to can|verb|imperfetto, 3rd person singular|
potevamo|potere|we used to can|verb|imperfetto, 1st person plural|
potevano|potere|they used to can|verb|imperfetto, 3rd person plural|
potevate|potere|you all used to can|verb|imperfetto, 2nd person plural|
potevi|potere|you used to can|verb|imperfetto, 2nd person singular|
potevo|potere|I used to can|verb|imperfetto, 1st person singular|
potrai|potere|you will can|verb|futuro semplice, 2nd person singular|
potranno|potere|they will can|verb|futuro semplice, 3rd person plural|
potrebbe|potere|he/she would can|verb|condizionale presente, 3rd person singular|
potrebbero|potere|they would can|verb|condizionale presente, 3rd person plural|
potrei|potere|I would can|verb|condizionale presente, 1st person singular|
potremmo|potere|we would can|verb|condizionale presente, 1st person plural|
potremo|potere|we will can|verb|futuro semplice, 1st person plural|
potreste|potere|you all would can|verb|condizionale presente, 2nd person plural|
potresti|potere|you would can|verb|condizionale presente, 2nd person singular|
potrete|potere|you all will can|verb|futuro semplice, 2nd person plural|
potr\u00e0|potere|he/she will can|verb|futuro semplice, 3rd person singular|
potr\u00f2|potere|I will can|verb|futuro semplice, 1st person singular|
potuta|potere|been able to|verb (past participle)|feminine singular|
potute|potere|been able to|verb (past participle)|feminine plural|
potuti|potere|been able to|verb (past participle)|masculine plural|
potuto|potere|been able to|verb (past participle)|masculine singular|
pranza|pranzare|he/she has lunch|verb|presente, 3rd person singular|
pranzando|pranzare|having lunch|verb|gerundio|
pranzano|pranzare|they have lunch|verb|presente, 3rd person plural|
pranzare|pranzare|to have lunch|verb|infinitive|
pranzata|pranzare|had lunch|verb (past participle)|feminine singular|
pranzate|pranzare|you all have lunch|verb|presente, 2nd person plural|
pranzati|pranzare|had lunch|verb (past participle)|masculine plural|
pranzato|pranzare|had lunch|verb (past participle)|masculine singular|
pranzava|pranzare|he/she used to have lunch|verb|imperfetto, 3rd person singular|
pranzavamo|pranzare|we used to have lunch|verb|imperfetto, 1st person plural|
pranzavano|pranzare|they used to have lunch|verb|imperfetto, 3rd person plural|
pranzavate|pranzare|you all used to have lunch|verb|imperfetto, 2nd person plural|
pranzavi|pranzare|you used to have lunch|verb|imperfetto, 2nd person singular|
pranzavo|pranzare|I used to have lunch|verb|imperfetto, 1st person singular|
pranzerai|pranzare|you will have lunch|verb|futuro semplice, 2nd person singular|
pranzeranno|pranzare|they will have lunch|verb|futuro semplice, 3rd person plural|
pranzerebbe|pranzare|he/she would have lunch|verb|condizionale presente, 3rd person singular|
pranzerebbero|pranzare|they would have lunch|verb|condizionale presente, 3rd person plural|
pranzerei|pranzare|I would have lunch|verb|condizionale presente, 1st person singular|
pranzeremmo|pranzare|we would have lunch|verb|condizionale presente, 1st person plural|
pranzeremo|pranzare|we will have lunch|verb|futuro semplice, 1st person plural|
pranzereste|pranzare|you all would have lunch|verb|condizionale presente, 2nd person plural|
pranzeresti|pranzare|you would have lunch|verb|condizionale presente, 2nd person singular|
pranzerete|pranzare|you all will have lunch|verb|futuro semplice, 2nd person plural|
pranzer\u00e0|pranzare|he/she will have lunch|verb|futuro semplice, 3rd person singular|
pranzer\u00f2|pranzare|I will have lunch|verb|futuro semplice, 1st person singular|
pranzi|pranzare|you have lunch|verb|presente, 2nd person singular|
pranziamo|pranzare|we have lunch|verb|presente, 1st person plural|
pranzo|pranzare|I have lunch|verb|presente, 1st person singular|
preferendo|preferire|preferring|verb|gerundio|
preferiamo|preferire|we prefer|verb|presente, 1st person plural|
preferirai|preferire|you will prefer|verb|futuro semplice, 2nd person singular|
preferiranno|preferire|they will prefer|verb|futuro semplice, 3rd person plural|
preferire|preferire|to prefer|verb|infinitive|
preferirebbe|preferire|he/she would prefer|verb|condizionale presente, 3rd person singular|
preferirebbero|preferire|they would prefer|verb|condizionale presente, 3rd person plural|
preferirei|preferire|I would prefer|verb|condizionale presente, 1st person singular|
preferiremmo|preferire|we would prefer|verb|condizionale presente, 1st person plural|
preferiremo|preferire|we will prefer|verb|futuro semplice, 1st person plural|
preferireste|preferire|you all would prefer|verb|condizionale presente, 2nd person plural|
preferiresti|preferire|you would prefer|verb|condizionale presente, 2nd person singular|
preferirete|preferire|you all will prefer|verb|futuro semplice, 2nd person plural|
preferir\u00e0|preferire|he/she will prefer|verb|futuro semplice, 3rd person singular|
preferir\u00f2|preferire|I will prefer|verb|futuro semplice, 1st person singular|
preferisce|preferire|he/she prefers|verb|presente, 3rd person singular|
preferisci|preferire|you prefer|verb|presente, 2nd person singular|
preferisco|preferire|I prefer|verb|presente, 1st person singular|
preferiscono|preferire|they prefer|verb|presente, 3rd person plural|
preferita|preferire|preferred|verb (past participle)|feminine singular|
preferite|preferire|you all prefer|verb|presente, 2nd person plural|
preferiti|preferire|preferred|verb (past participle)|masculine plural|
preferito|preferire|preferred|verb (past participle)|masculine singular|
preferiva|preferire|he/she used to prefer|verb|imperfetto, 3rd person singular|
preferivamo|preferire|we used to prefer|verb|imperfetto, 1st person plural|
preferivano|preferire|they used to prefer|verb|imperfetto, 3rd person plural|
preferivate|preferire|you all used to prefer|verb|imperfetto, 2nd person plural|
preferivi|preferire|you used to prefer|verb|imperfetto, 2nd person singular|
preferivo|preferire|I used to prefer|verb|imperfetto, 1st person singular|
prende|prendere|he/she takes|verb|presente, 3rd person singular|
prendendo|prendere|taking|verb|gerundio|
prenderai|prendere|you will take|verb|futuro semplice, 2nd person singular|
prenderanno|prendere|they will take|verb|futuro semplice, 3rd person plural|
prendere|prendere|to take|verb|infinitive|
prenderebbe|prendere|he/she would take|verb|condizionale presente, 3rd person singular|
prenderebbero|prendere|they would take|verb|condizionale presente, 3rd person plural|
prenderei|prendere|I would take|verb|condizionale presente, 1st person singular|
prenderemmo|prendere|we would take|verb|condizionale presente, 1st person plural|
prenderemo|prendere|we will take|verb|futuro semplice, 1st person plural|
prendereste|prendere|you all would take|verb|condizionale presente, 2nd person plural|
prenderesti|prendere|you would take|verb|condizionale presente, 2nd person singular|
prenderete|prendere|you all will take|verb|futuro semplice, 2nd person plural|
prender\u00e0|prendere|he/she will take|verb|futuro semplice, 3rd person singular|
prender\u00f2|prendere|I will take|verb|futuro semplice, 1st person singular|
prendete|prendere|you all take|verb|presente, 2nd person plural|
prendeva|prendere|he/she used to take|verb|imperfetto, 3rd person singular|
prendevamo|prendere|we used to take|verb|imperfetto, 1st person plural|
prendevano|prendere|they used to take|verb|imperfetto, 3rd person plural|
prendevate|prendere|you all used to take|verb|imperfetto, 2nd person plural|
prendevi|prendere|you used to take|verb|imperfetto, 2nd person singular|
prendevo|prendere|I used to take|verb|imperfetto, 1st person singular|
prendi|prendere|you take|verb|presente, 2nd person singular|
prendiamo|prendere|we take|verb|presente, 1st person plural|
prendo|prendere|I take|verb|presente, 1st person singular|
prendono|prendere|they take|verb|presente, 3rd person plural|
preoccupa|preoccuparsi|he/she worries|verb (reflexive)|presente, 3rd person singular|
preoccupando|preoccuparsi|worrying|verb|gerundio|
preoccupano|preoccuparsi|they worry|verb (reflexive)|presente, 3rd person plural|
preoccupare|preoccupare|to worry|verb|infinitive|
preoccuparsi|preoccuparsi|to worry|verb|infinitive|
preoccupata|preoccuparsi|worried|verb (past participle)|feminine singular|
preoccupate|preoccuparsi|you all worry|verb (reflexive)|presente, 2nd person plural|
preoccupati|preoccuparsi|worried|verb (past participle)|masculine plural|
preoccupato|preoccuparsi|worried|verb (past participle)|masculine singular|
preoccupava|preoccuparsi|he/she used to worry|verb (reflexive)|imperfetto, 3rd person singular|
preoccupavamo|preoccuparsi|we used to worry|verb (reflexive)|imperfetto, 1st person plural|
preoccupavano|preoccuparsi|they used to worry|verb (reflexive)|imperfetto, 3rd person plural|
preoccupavate|preoccuparsi|you all used to worry|verb (reflexive)|imperfetto, 2nd person plural|
preoccupavi|preoccuparsi|you used to worry|verb (reflexive)|imperfetto, 2nd person singular|
preoccupavo|preoccuparsi|I used to worry|verb (reflexive)|imperfetto, 1st person singular|
preoccuperai|preoccuparsi|you will worry|verb (reflexive)|futuro semplice, 2nd person singular|
preoccuperanno|preoccuparsi|they will worry|verb (reflexive)|futuro semplice, 3rd person plural|
preoccuperebbe|preoccuparsi|he/she would worry|verb (reflexive)|condizionale presente, 3rd person singular|
preoccuperebbero|preoccuparsi|they would worry|verb (reflexive)|condizionale presente, 3rd person plural|
preoccuperei|preoccuparsi|I would worry|verb (reflexive)|condizionale presente, 1st person singular|
preoccuperemmo|preoccuparsi|we would worry|verb (reflexive)|condizionale presente, 1st person plural|
preoccuperemo|preoccuparsi|we will worry|verb (reflexive)|futuro semplice, 1st person plural|
preoccupereste|preoccuparsi|you all would worry|verb (reflexive)|condizionale presente, 2nd person plural|
preoccuperesti|preoccuparsi|you would worry|verb (reflexive)|condizionale presente, 2nd person singular|
preoccuperete|preoccuparsi|you all will worry|verb (reflexive)|futuro semplice, 2nd person plural|
preoccuper\u00e0|preoccuparsi|he/she will worry|verb (reflexive)|futuro semplice, 3rd person singular|
preoccuper\u00f2|preoccuparsi|I will worry|verb (reflexive)|futuro semplice, 1st person singular|
preoccupi|preoccuparsi|you worry|verb (reflexive)|presente, 2nd person singular|
preoccupiamo|preoccuparsi|we worry|verb (reflexive)|presente, 1st person plural|
preoccupo|preoccuparsi|I worry|verb (reflexive)|presente, 1st person singular|
prepara|preparare|he/she prepares|verb|presente, 3rd person singular|
preparando|preparare|preparing|verb|gerundio|
preparano|preparare|they prepare|verb|presente, 3rd person plural|
preparare|preparare|to prepare|verb|infinitive|
prepararsi|prepararsi|to get ready|verb|infinitive|
preparata|preparare|prepared|verb (past participle)|feminine singular|
preparate|preparare|you all prepare|verb|presente, 2nd person plural|
preparati|preparare|prepared|verb (past participle)|masculine plural|
preparato|preparare|prepared|verb (past participle)|masculine singular|
preparava|preparare|he/she used to prepare|verb|imperfetto, 3rd person singular|
preparavamo|preparare|we used to prepare|verb|imperfetto, 1st person plural|
preparavano|preparare|they used to prepare|verb|imperfetto, 3rd person plural|
preparavate|preparare|you all used to prepare|verb|imperfetto, 2nd person plural|
preparavi|preparare|you used to prepare|verb|imperfetto, 2nd person singular|
preparavo|preparare|I used to prepare|verb|imperfetto, 1st person singular|
preparerai|preparare|you will prepare|verb|futuro semplice, 2nd person singular|
prepareranno|preparare|they will prepare|verb|futuro semplice, 3rd person plural|
preparerebbe|preparare|he/she would prepare|verb|condizionale presente, 3rd person singular|
preparerebbero|preparare|they would prepare|verb|condizionale presente, 3rd person plural|
preparerei|preparare|I would prepare|verb|condizionale presente, 1st person singular|
prepareremmo|preparare|we would prepare|verb|condizionale presente, 1st person plural|
prepareremo|preparare|we will prepare|verb|futuro semplice, 1st person plural|
preparereste|preparare|you all would prepare|verb|condizionale presente, 2nd person plural|
prepareresti|preparare|you would prepare|verb|condizionale presente, 2nd person singular|
preparerete|preparare|you all will prepare|verb|futuro semplice, 2nd person plural|
preparer\u00e0|preparare|he/she will prepare|verb|futuro semplice, 3rd person singular|
preparer\u00f2|preparare|I will prepare|verb|futuro semplice, 1st person singular|
prepari|preparare|you prepare|verb|presente, 2nd person singular|
prepariamo|preparare|we prepare|verb|presente, 1st person plural|
preparo|preparare|I prepare|verb|presente, 1st person singular|
presa|prendere|taken|verb (past participle)|feminine singular|
prese|prendere|taken|verb (past participle)|feminine plural|
presi|prendere|taken|verb (past participle)|masculine plural|
preso|prendere|taken|verb (past participle)|masculine singular|
prezzi|prezzo|prices|noun|masculine plural|
primavera|primavera|spring|noun|feminine singular|
primo|primo|first|number|ordinal|
professore|professore|professor, teacher|noun|masculine singular|
professori|professore|professors|noun|masculine plural|
prossimo|prossimo|next|adjective|masculine singular|
prova|provare|he/she tries|verb|presente, 3rd person singular|
provando|provare|trying|verb|gerundio|
provano|provare|they try|verb|presente, 3rd person plural|
provare|provare|to try|verb|infinitive|
provarlo|provare + lo|to try it on|verb + pronoun|infinitive|
provata|provare|tried|verb (past participle)|feminine singular|
provate|provare|you all try|verb|presente, 2nd person plural|
provati|provare|tried|verb (past participle)|masculine plural|
provato|provare|tried|verb (past participle)|masculine singular|
provava|provare|he/she used to try|verb|imperfetto, 3rd person singular|
provavamo|provare|we used to try|verb|imperfetto, 1st person plural|
provavano|provare|they used to try|verb|imperfetto, 3rd person plural|
provavate|provare|you all used to try|verb|imperfetto, 2nd person plural|
provavi|provare|you used to try|verb|imperfetto, 2nd person singular|
provavo|provare|I used to try|verb|imperfetto, 1st person singular|
proverai|provare|you will try|verb|futuro semplice, 2nd person singular|
proveranno|provare|they will try|verb|futuro semplice, 3rd person plural|
proverebbe|provare|he/she would try|verb|condizionale presente, 3rd person singular|
proverebbero|provare|they would try|verb|condizionale presente, 3rd person plural|
proverei|provare|I would try|verb|condizionale presente, 1st person singular|
proveremmo|provare|we would try|verb|condizionale presente, 1st person plural|
proveremo|provare|we will try|verb|futuro semplice, 1st person plural|
provereste|provare|you all would try|verb|condizionale presente, 2nd person plural|
proveresti|provare|you would try|verb|condizionale presente, 2nd person singular|
proverete|provare|you all will try|verb|futuro semplice, 2nd person plural|
prover\u00e0|provare|he/she will try|verb|futuro semplice, 3rd person singular|
prover\u00f2|provare|I will try|verb|futuro semplice, 1st person singular|
provi|provare|you try|verb|presente, 2nd person singular|
proviamo|provare|we try|verb|presente, 1st person plural|
provo|provare|I try|verb|presente, 1st person singular|
puoi|potere|you can|verb|presente, 2nd person singular|
pure|pure|also, even|adverb||
pu\u00f2|potere|he/she can|verb|presente, 3rd person singular|
quadrato|quadrato|square|noun|masculine singular|
qualcosa|qualcosa|something|adverb||
quante|quanto|how many|determiner|feminine plural|
quanti|quanto|how many|determiner|masculine plural|
quaranta|quaranta|40|number||
quarantacinque|quarantacinque|45|number||
quarantadue|quarantadue|42|number||
quarantanove|quarantanove|49|number||
quarantaquattro|quarantaquattro|44|number||
quarantasei|quarantasei|46|number||
quarantasette|quarantasette|47|number||
quarantatre|quarantatre|43|number||
quarantatr\u00e9|quarantatr\u00e9|43|number||
quarantotto|quarantotto|48|number||
quarantuno|quarantuno|41|number||
quarto|quarto|fourth, quarter|number|ordinal|
quattordici|quattordici|14|number||
quattro|quattro|4|number||
quattrocento|quattrocento|400|number||
quei|quel|those|determiner|masculine plural|
questi|questo|these|pronoun / determiner|masculine plural|
quindi|quindi|so, therefore|adverb||
quindici|quindici|15|number||
quinto|quinto|fifth|number|ordinal|
radio|radio|radio|noun|feminine singular|
ragazza|ragazza|girl|noun|feminine singular|
ragazze|ragazza|girls|noun|feminine plural|
resta|restare|he/she stays|verb|presente, 3rd person singular|
restando|restare|staying|verb|gerundio|
restano|restare|they stay|verb|presente, 3rd person plural|
restare|restare|to stay|verb|infinitive|
restata|restare|stayed|verb (past participle)|feminine singular|
restate|restare|you all stay|verb|presente, 2nd person plural|
restati|restare|stayed|verb (past participle)|masculine plural|
restato|restare|stayed|verb (past participle)|masculine singular|
restava|restare|he/she used to stay|verb|imperfetto, 3rd person singular|
restavamo|restare|we used to stay|verb|imperfetto, 1st person plural|
restavano|restare|they used to stay|verb|imperfetto, 3rd person plural|
restavate|restare|you all used to stay|verb|imperfetto, 2nd person plural|
restavi|restare|you used to stay|verb|imperfetto, 2nd person singular|
restavo|restare|I used to stay|verb|imperfetto, 1st person singular|
resterai|restare|you will stay|verb|futuro semplice, 2nd person singular|
resteranno|restare|they will stay|verb|futuro semplice, 3rd person plural|
resterebbe|restare|he/she would stay|verb|condizionale presente, 3rd person singular|
resterebbero|restare|they would stay|verb|condizionale presente, 3rd person plural|
resterei|restare|I would stay|verb|condizionale presente, 1st person singular|
resteremmo|restare|we would stay|verb|condizionale presente, 1st person plural|
resteremo|restare|we will stay|verb|futuro semplice, 1st person plural|
restereste|restare|you all would stay|verb|condizionale presente, 2nd person plural|
resteresti|restare|you would stay|verb|condizionale presente, 2nd person singular|
resterete|restare|you all will stay|verb|futuro semplice, 2nd person plural|
rester\u00e0|restare|he/she will stay|verb|futuro semplice, 3rd person singular|
rester\u00f2|restare|I will stay|verb|futuro semplice, 1st person singular|
resti|restare|you stay|verb|presente, 2nd person singular|
restiamo|restare|we stay|verb|presente, 1st person plural|
resto|restare|I stay|verb|presente, 1st person singular|
ricorda|ricordare|he/she remembers|verb|presente, 3rd person singular|
ricordando|ricordare|remembering|verb|gerundio|
ricordano|ricordare|they remember|verb|presente, 3rd person plural|
ricordare|ricordare|to remember|verb|infinitive|
ricordata|ricordare|remembered|verb (past participle)|feminine singular|
ricordate|ricordare|you all remember|verb|presente, 2nd person plural|
ricordati|ricordare|remembered|verb (past participle)|masculine plural|
ricordato|ricordare|remembered|verb (past participle)|masculine singular|
ricordava|ricordare|he/she used to remember|verb|imperfetto, 3rd person singular|
ricordavamo|ricordare|we used to remember|verb|imperfetto, 1st person plural|
ricordavano|ricordare|they used to remember|verb|imperfetto, 3rd person plural|
ricordavate|ricordare|you all used to remember|verb|imperfetto, 2nd person plural|
ricordavi|ricordare|you used to remember|verb|imperfetto, 2nd person singular|
ricordavo|ricordare|I used to remember|verb|imperfetto, 1st person singular|
ricorderai|ricordare|you will remember|verb|futuro semplice, 2nd person singular|
ricorderanno|ricordare|they will remember|verb|futuro semplice, 3rd person plural|
ricorderebbe|ricordare|he/she would remember|verb|condizionale presente, 3rd person singular|
ricorderebbero|ricordare|they would remember|verb|condizionale presente, 3rd person plural|
ricorderei|ricordare|I would remember|verb|condizionale presente, 1st person singular|
ricorderemmo|ricordare|we would remember|verb|condizionale presente, 1st person plural|
ricorderemo|ricordare|we will remember|verb|futuro semplice, 1st person plural|
ricordereste|ricordare|you all would remember|verb|condizionale presente, 2nd person plural|
ricorderesti|ricordare|you would remember|verb|condizionale presente, 2nd person singular|
ricorderete|ricordare|you all will remember|verb|futuro semplice, 2nd person plural|
ricorder\u00e0|ricordare|he/she will remember|verb|futuro semplice, 3rd person singular|
ricorder\u00f2|ricordare|I will remember|verb|futuro semplice, 1st person singular|
ricordi|ricordare|you remember|verb|presente, 2nd person singular|
ricordiamo|ricordare|we remember|verb|presente, 1st person plural|
ricordo|ricordare|I remember|verb|presente, 1st person singular|
ripete|ripetere|he/she repeats|verb|presente, 3rd person singular|
ripetendo|ripetere|repeating|verb|gerundio|
ripeterai|ripetere|you will repeat|verb|futuro semplice, 2nd person singular|
ripeteranno|ripetere|they will repeat|verb|futuro semplice, 3rd person plural|
ripetere|ripetere|to repeat|verb|infinitive|
ripeterebbe|ripetere|he/she would repeat|verb|condizionale presente, 3rd person singular|
ripeterebbero|ripetere|they would repeat|verb|condizionale presente, 3rd person plural|
ripeterei|ripetere|I would repeat|verb|condizionale presente, 1st person singular|
ripeteremmo|ripetere|we would repeat|verb|condizionale presente, 1st person plural|
ripeteremo|ripetere|we will repeat|verb|futuro semplice, 1st person plural|
ripetereste|ripetere|you all would repeat|verb|condizionale presente, 2nd person plural|
ripeteresti|ripetere|you would repeat|verb|condizionale presente, 2nd person singular|
ripeterete|ripetere|you all will repeat|verb|futuro semplice, 2nd person plural|
ripeter\u00e0|ripetere|he/she will repeat|verb|futuro semplice, 3rd person singular|
ripeter\u00f2|ripetere|I will repeat|verb|futuro semplice, 1st person singular|
ripetete|ripetere|you all repeat|verb|presente, 2nd person plural|
ripeteva|ripetere|he/she used to repeat|verb|imperfetto, 3rd person singular|
ripetevamo|ripetere|we used to repeat|verb|imperfetto, 1st person plural|
ripetevano|ripetere|they used to repeat|verb|imperfetto, 3rd person plural|
ripetevate|ripetere|you all used to repeat|verb|imperfetto, 2nd person plural|
ripetevi|ripetere|you used to repeat|verb|imperfetto, 2nd person singular|
ripetevo|ripetere|I used to repeat|verb|imperfetto, 1st person singular|
ripeti|ripetere|you repeat|verb|presente, 2nd person singular|
ripetiamo|ripetere|we repeat|verb|presente, 1st person plural|
ripeto|ripetere|I repeat|verb|presente, 1st person singular|
ripetono|ripetere|they repeat|verb|presente, 3rd person plural|
ripetuta|ripetere|repeated|verb (past participle)|feminine singular|
ripetute|ripetere|repeated|verb (past participle)|feminine plural|
ripetuti|ripetere|repeated|verb (past participle)|masculine plural|
ripetuto|ripetere|repeated|verb (past participle)|masculine singular|
riposa|riposare|he/she rests|verb|presente, 3rd person singular|
riposando|riposare|resting|verb|gerundio|
riposano|riposare|they rest|verb|presente, 3rd person plural|
riposare|riposare|to rest|verb|infinitive|
riposata|riposare|rested|verb (past participle)|feminine singular|
riposate|riposare|you all rest|verb|presente, 2nd person plural|
riposati|riposare|rested|verb (past participle)|masculine plural|
riposato|riposare|rested|verb (past participle)|masculine singular|
riposava|riposare|he/she used to rest|verb|imperfetto, 3rd person singular|
riposavamo|riposare|we used to rest|verb|imperfetto, 1st person plural|
riposavano|riposare|they used to rest|verb|imperfetto, 3rd person plural|
riposavate|riposare|you all used to rest|verb|imperfetto, 2nd person plural|
riposavi|riposare|you used to rest|verb|imperfetto, 2nd person singular|
riposavo|riposare|I used to rest|verb|imperfetto, 1st person singular|
riposerai|riposare|you will rest|verb|futuro semplice, 2nd person singular|
riposeranno|riposare|they will rest|verb|futuro semplice, 3rd person plural|
riposerebbe|riposare|he/she would rest|verb|condizionale presente, 3rd person singular|
riposerebbero|riposare|they would rest|verb|condizionale presente, 3rd person plural|
riposerei|riposare|I would rest|verb|condizionale presente, 1st person singular|
riposeremmo|riposare|we would rest|verb|condizionale presente, 1st person plural|
riposeremo|riposare|we will rest|verb|futuro semplice, 1st person plural|
riposereste|riposare|you all would rest|verb|condizionale presente, 2nd person plural|
riposeresti|riposare|you would rest|verb|condizionale presente, 2nd person singular|
riposerete|riposare|you all will rest|verb|futuro semplice, 2nd person plural|
riposer\u00e0|riposare|he/she will rest|verb|futuro semplice, 3rd person singular|
riposer\u00f2|riposare|I will rest|verb|futuro semplice, 1st person singular|
riposi|riposare|you rest|verb|presente, 2nd person singular|
riposiamo|riposare|we rest|verb|presente, 1st person plural|
riposo|riposare|I rest|verb|presente, 1st person singular|
ristorante|ristorante|restaurant|noun|masculine singular|
ritardo|ritardo|delay, late|noun|masculine singular|
rosa|rosa|pink|adjective|masculine singular|
rosalind|rosalind|Rosalind (name)|proper noun||
rossa|rosso|red|adjective|feminine singular|
rosse|rosso|red|adjective|feminine plural|
rossi|rosso|red|adjective|masculine plural|
rosso|rosso|red|adjective|masculine singular|
rumore|rumore|noise|noun|masculine singular|
sa|sapere|he/she knows|verb|presente, 3rd person singular|
sabato|sabato|Saturday|noun|masculine singular|
sai|sapere|you know|verb|presente, 2nd person singular|
sanno|sapere|they know|verb|presente, 3rd person plural|
sapendo|sapere|knowing|verb|gerundio|
sapere|sapere|to know|verb|infinitive|
sapete|sapere|you all know|verb|presente, 2nd person plural|
sapeva|sapere|he/she used to know|verb|imperfetto, 3rd person singular|
sapevamo|sapere|we used to know|verb|imperfetto, 1st person plural|
sapevano|sapere|they used to know|verb|imperfetto, 3rd person plural|
sapevate|sapere|you all used to know|verb|imperfetto, 2nd person plural|
sapevi|sapere|you used to know|verb|imperfetto, 2nd person singular|
sapevo|sapere|I used to know|verb|imperfetto, 1st person singular|
sappiamo|sapere|we know|verb|presente, 1st person plural|
saprai|sapere|you will know|verb|futuro semplice, 2nd person singular|
sapranno|sapere|they will know|verb|futuro semplice, 3rd person plural|
saprebbe|sapere|he/she would know|verb|condizionale presente, 3rd person singular|
saprebbero|sapere|they would know|verb|condizionale presente, 3rd person plural|
saprei|sapere|I would know|verb|condizionale presente, 1st person singular|
sapremmo|sapere|we would know|verb|condizionale presente, 1st person plural|
sapremo|sapere|we will know|verb|futuro semplice, 1st person plural|
sapreste|sapere|you all would know|verb|condizionale presente, 2nd person plural|
sapresti|sapere|you would know|verb|condizionale presente, 2nd person singular|
saprete|sapere|you all will know|verb|futuro semplice, 2nd person plural|
sapr\u00e0|sapere|he/she will know|verb|futuro semplice, 3rd person singular|
sapr\u00f2|sapere|I will know|verb|futuro semplice, 1st person singular|
saputa|sapere|known|verb (past participle)|feminine singular|
sapute|sapere|known|verb (past participle)|feminine plural|
saputi|sapere|known|verb (past participle)|masculine plural|
saputo|sapere|known|verb (past participle)|masculine singular|
sarai|essere|you will be|verb|futuro semplice, 2nd person singular|
saranno|essere|they will be|verb|futuro semplice, 3rd person plural|
sarebbe|essere|he/she would be|verb|condizionale presente, 3rd person singular|
sarebbero|essere|they would be|verb|condizionale presente, 3rd person plural|
sarei|essere|I would be|verb|condizionale presente, 1st person singular|
saremmo|essere|we would be|verb|condizionale presente, 1st person plural|
saremo|essere|we will be|verb|futuro semplice, 1st person plural|
sareste|essere|you all would be|verb|condizionale presente, 2nd person plural|
saresti|essere|you would be|verb|condizionale presente, 2nd person singular|
sarete|essere|you all will be|verb|futuro semplice, 2nd person plural|
sar\u00e0|essere|he/she will be|verb|futuro semplice, 3rd person singular|
sar\u00f2|essere|I will be|verb|futuro semplice, 1st person singular|
scaffale|scaffale|shelf|noun|masculine singular|
scarpa|scarpa|shoe|noun|feminine singular|
scarpe|scarpa|shoes|noun|feminine plural|
schiena|schiena|back|noun|feminine singular|
schiene|schiena|backs|noun|feminine plural|
scorsa|scorso|last, previous|adjective|feminine singular|
scorso|scorso|last, previous|adjective|masculine singular|
scritta|scrivere|written|verb (past participle)|feminine singular|
scritte|scrivere|written|verb (past participle)|feminine plural|
scritti|scrivere|written|verb (past participle)|masculine plural|
scritto|scrivere|written|verb (past participle)|masculine singular|
scrive|scrivere|he/she writes|verb|presente, 3rd person singular|
scrivendo|scrivere|writing|verb|gerundio|
scriverai|scrivere|you will write|verb|futuro semplice, 2nd person singular|
scriveranno|scrivere|they will write|verb|futuro semplice, 3rd person plural|
scrivere|scrivere|to write|verb|infinitive|
scriverebbe|scrivere|he/she would write|verb|condizionale presente, 3rd person singular|
scriverebbero|scrivere|they would write|verb|condizionale presente, 3rd person plural|
scriverei|scrivere|I would write|verb|condizionale presente, 1st person singular|
scriveremmo|scrivere|we would write|verb|condizionale presente, 1st person plural|
scriveremo|scrivere|we will write|verb|futuro semplice, 1st person plural|
scrivereste|scrivere|you all would write|verb|condizionale presente, 2nd person plural|
scriveresti|scrivere|you would write|verb|condizionale presente, 2nd person singular|
scriverete|scrivere|you all will write|verb|futuro semplice, 2nd person plural|
scriver\u00e0|scrivere|he/she will write|verb|futuro semplice, 3rd person singular|
scriver\u00f2|scrivere|I will write|verb|futuro semplice, 1st person singular|
scrivete|scrivere|you all write|verb|presente, 2nd person plural|
scriveva|scrivere|he/she used to write|verb|imperfetto, 3rd person singular|
scrivevamo|scrivere|we used to write|verb|imperfetto, 1st person plural|
scrivevano|scrivere|they used to write|verb|imperfetto, 3rd person plural|
scrivevate|scrivere|you all used to write|verb|imperfetto, 2nd person plural|
scrivevi|scrivere|you used to write|verb|imperfetto, 2nd person singular|
scrivevo|scrivere|I used to write|verb|imperfetto, 1st person singular|
scrivi|scrivere|you write|verb|presente, 2nd person singular|
scriviamo|scrivere|we write|verb|presente, 1st person plural|
scrivo|scrivere|I write|verb|presente, 1st person singular|
scrivono|scrivere|they write|verb|presente, 3rd person plural|
scuola|scuola|school|noun|feminine singular|
scusa|scusa|excuse me, sorry|interjection||
scusate|scusate|excuse me (you all)|interjection||
scusi|scusi|excuse me (formal)|interjection||
sedia|sedia|chair|noun|feminine singular|
sedici|sedici|16|number||
sei|sei|6|number||
sente|sentire|he/she hears / feels|verb|presente, 3rd person singular|
sentendo|sentire|hearing|verb|gerundio|
senti|sentire|you hear / feel|verb|presente, 2nd person singular|
sentiamo|sentire|we hear / feel|verb|presente, 1st person plural|
sentirai|sentire|you will hear / feel|verb|futuro semplice, 2nd person singular|
sentiranno|sentire|they will hear / feel|verb|futuro semplice, 3rd person plural|
sentire|sentire|to hear / feel|verb|infinitive|
sentirebbe|sentire|he/she would hear / feel|verb|condizionale presente, 3rd person singular|
sentirebbero|sentire|they would hear / feel|verb|condizionale presente, 3rd person plural|
sentirei|sentire|I would hear / feel|verb|condizionale presente, 1st person singular|
sentiremmo|sentire|we would hear / feel|verb|condizionale presente, 1st person plural|
sentiremo|sentire|we will hear / feel|verb|futuro semplice, 1st person plural|
sentireste|sentire|you all would hear / feel|verb|condizionale presente, 2nd person plural|
sentiresti|sentire|you would hear / feel|verb|condizionale presente, 2nd person singular|
sentirete|sentire|you all will hear / feel|verb|futuro semplice, 2nd person plural|
sentir\u00e0|sentire|he/she will hear / feel|verb|futuro semplice, 3rd person singular|
sentir\u00f2|sentire|I will hear / feel|verb|futuro semplice, 1st person singular|
sentita|sentire|heard / felt|verb (past participle)|feminine singular|
sentite|sentire|you all hear / feel|verb|presente, 2nd person plural|
sentiti|sentire|heard / felt|verb (past participle)|masculine plural|
sentito|sentire|heard / felt|verb (past participle)|masculine singular|
sentiva|sentire|he/she used to hear / feel|verb|imperfetto, 3rd person singular|
sentivamo|sentire|we used to hear / feel|verb|imperfetto, 1st person plural|
sentivano|sentire|they used to hear / feel|verb|imperfetto, 3rd person plural|
sentivate|sentire|you all used to hear / feel|verb|imperfetto, 2nd person plural|
sentivi|sentire|you used to hear / feel|verb|imperfetto, 2nd person singular|
sentivo|sentire|I used to hear / feel|verb|imperfetto, 1st person singular|
sento|sentire|I hear / feel|verb|presente, 1st person singular|
sentono|sentire|they hear / feel|verb|presente, 3rd person plural|
sessanta|sessanta|60|number||
sessantacinque|sessantacinque|65|number||
sessantadue|sessantadue|62|number||
sessantanove|sessantanove|69|number||
sessantaquattro|sessantaquattro|64|number||
sessantasei|sessantasei|66|number||
sessantasette|sessantasette|67|number||
sessantatre|sessantatre|63|number||
sessantatr\u00e9|sessantatr\u00e9|63|number||
sessantotto|sessantotto|68|number||
sessantuno|sessantuno|61|number||
settanta|settanta|70|number||
settantacinque|settantacinque|75|number||
settantadue|settantadue|72|number||
settantanove|settantanove|79|number||
settantaquattro|settantaquattro|74|number||
settantasei|settantasei|76|number||
settantasette|settantasette|77|number||
settantatre|settantatre|73|number||
settantatr\u00e9|settantatr\u00e9|73|number||
settantotto|settantotto|78|number||
settantuno|settantuno|71|number||
sette|sette|7|number||
settembre|settembre|September|noun|masculine singular|
siamo|essere|we be|verb|presente, 1st person plural|
sicilia|sicilia|Sicily|proper noun||
siete|essere|you all be|verb|presente, 2nd person plural|
signora|signora|lady, Mrs|noun|feminine singular|
signore|signora|ladies|noun|feminine plural|
simpatica|simpatico|nice, friendly|adjective|feminine singular|
simpatice|simpatico|nice, friendly|adjective|feminine plural|
simpatici|simpatico|nice, friendly|adjective|masculine plural|
simpatico|simpatico|nice, friendly|adjective|masculine singular|
so|sapere|I know|verb|presente, 1st person singular|
solito|solito|usual|adverb||
sono|essere|I be|verb|presente, 1st person singular|
sorella|sorella|sister|noun|feminine singular|
sorelle|sorella|sisters|noun|feminine plural|
spaghetti|spaghetti|spaghetti|noun|masculine plural|
spagnola|spagnolo|Spanish|adjective|feminine singular|
spagnole|spagnolo|Spanish|adjective|feminine plural|
spagnoli|spagnolo|Spanish|adjective|masculine plural|
spagnolo|spagnolo|Spanish|adjective|masculine singular|
splendeva|splendere|was shining|verb|imperfetto, 3rd person singular|
sport|sport|sport|noun|masculine singular|
squadra|squadra|team|noun|feminine singular|
sta|stare|he/she stays / is|verb|presente, 3rd person singular|
stagione|stagione|season|noun|feminine singular|
stagioni|stagione|seasons|noun|feminine plural|
stai|stare|you stay / be|verb|presente, 2nd person singular|
stamattina|stamattina|this morning|adverb||
stanca|stanco|tired|adjective|feminine singular|
stance|stanco|tired|adjective|feminine plural|
stanci|stanco|tired|adjective|masculine plural|
stanco|stanco|tired|adjective|masculine singular|
stando|stare|staying|verb|gerundio|
stanno|stare|they stay / be|verb|presente, 3rd person plural|
stanza|stanza|room|noun|feminine singular|
starai|stare|you will stay / be|verb|futuro semplice, 2nd person singular|
staranno|stare|they will stay / be|verb|futuro semplice, 3rd person plural|
stare|stare|to stay / be|verb|infinitive|
starebbe|stare|he/she would stay / be|verb|condizionale presente, 3rd person singular|
starebbero|stare|they would stay / be|verb|condizionale presente, 3rd person plural|
starei|stare|I would stay / be|verb|condizionale presente, 1st person singular|
staremmo|stare|we would stay / be|verb|condizionale presente, 1st person plural|
staremo|stare|we will stay / be|verb|futuro semplice, 1st person plural|
stareste|stare|you all would stay / be|verb|condizionale presente, 2nd person plural|
staresti|stare|you would stay / be|verb|condizionale presente, 2nd person singular|
starete|stare|you all will stay / be|verb|futuro semplice, 2nd person plural|
star\u00e0|stare|he/she will stay / be|verb|futuro semplice, 3rd person singular|
star\u00f2|stare|I will stay / be|verb|futuro semplice, 1st person singular|
stasera|stasera|this evening, tonight|adverb||
stata|essere|been|verb (past participle)|feminine singular|
state|essere|been|verb (past participle)|feminine plural|
stati|essere|been|verb (past participle)|masculine plural|
stato|essere|been|verb (past participle)|masculine singular|
stava|stare|he/she used to stay / be|verb|imperfetto, 3rd person singular|
stavamo|stare|we used to stay / be|verb|imperfetto, 1st person plural|
stavano|stare|they used to stay / be|verb|imperfetto, 3rd person plural|
stavate|stare|you all used to stay / be|verb|imperfetto, 2nd person plural|
stavi|stare|you used to stay / be|verb|imperfetto, 2nd person singular|
stavo|stare|I used to stay / be|verb|imperfetto, 1st person singular|
stazione|stazione|station|noun|feminine singular|
stiamo|stare|we stay / be|verb|presente, 1st person plural|
sto|stare|I stay / be|verb|presente, 1st person singular|
stomaco|stomaco|stomach|noun|masculine singular|
studente|studente|student|noun|masculine singular|
studentessa|studentessa|student (f.)|noun|feminine singular|
studentesse|studentessa|students (f.)|noun|feminine plural|
studenti|studente|students|noun|masculine plural|
studerai|studiare|you will study|verb|futuro semplice, 2nd person singular|
studeranno|studiare|they will study|verb|futuro semplice, 3rd person plural|
studerebbe|studiare|he/she would study|verb|condizionale presente, 3rd person singular|
studerebbero|studiare|they would study|verb|condizionale presente, 3rd person plural|
studerei|studiare|I would study|verb|condizionale presente, 1st person singular|
studeremmo|studiare|we would study|verb|condizionale presente, 1st person plural|
studeremo|studiare|we will study|verb|futuro semplice, 1st person plural|
studereste|studiare|you all would study|verb|condizionale presente, 2nd person plural|
studeresti|studiare|you would study|verb|condizionale presente, 2nd person singular|
studerete|studiare|you all will study|verb|futuro semplice, 2nd person plural|
studer\u00e0|studiare|he/she will study|verb|futuro semplice, 3rd person singular|
studer\u00f2|studiare|I will study|verb|futuro semplice, 1st person singular|
studi|studiare|you study|verb|presente, 2nd person singular|
studia|studiare|he/she studies|verb|presente, 3rd person singular|
studiamo|studiare|we study|verb|presente, 1st person plural|
studiando|studiare|studying|verb|gerundio|
studiano|studiare|they study|verb|presente, 3rd person plural|
studiare|studiare|to study|verb|infinitive|
studiata|studiare|studied|verb (past participle)|feminine singular|
studiate|studiare|you all study|verb|presente, 2nd person plural|
studiati|studiare|studied|verb (past participle)|masculine plural|
studiato|studiare|studied|verb (past participle)|masculine singular|
studiava|studiare|he/she used to study|verb|imperfetto, 3rd person singular|
studiavamo|studiare|we used to study|verb|imperfetto, 1st person plural|
studiavano|studiare|they used to study|verb|imperfetto, 3rd person plural|
studiavate|studiare|you all used to study|verb|imperfetto, 2nd person plural|
studiavi|studiare|you used to study|verb|imperfetto, 2nd person singular|
studiavo|studiare|I used to study|verb|imperfetto|
studierei|studiare|I would study|verb|condizionale, 1st person singular|
studio|studiare|I study|verb|presente, 1st person singular|
subito|subito|right away|adverb||
sullo|su + lo|on the|preposition + article|masculine singular (before s + consonant)|
suona|suonare|he/she plays|verb|presente, 3rd person singular|
suonando|suonare|playing|verb|gerundio|
suonano|suonare|they play (an instrument)|verb|presente, 3rd person plural|
suonare|suonare|to play (an instrument)|verb|infinitive|
suonata|suonare|played|verb (past participle)|feminine singular|
suonate|suonare|you all play (an instrument)|verb|presente, 2nd person plural|
suonati|suonare|played|verb (past participle)|masculine plural|
suonato|suonare|played|verb (past participle)|masculine singular|
suonava|suonare|he/she used to play (an instrument)|verb|imperfetto, 3rd person singular|
suonavamo|suonare|we used to play (an instrument)|verb|imperfetto, 1st person plural|
suonavano|suonare|they used to play (an instrument)|verb|imperfetto, 3rd person plural|
suonavate|suonare|you all used to play (an instrument)|verb|imperfetto, 2nd person plural|
suonavi|suonare|you used to play (an instrument)|verb|imperfetto, 2nd person singular|
suonavo|suonare|I used to play (an instrument)|verb|imperfetto, 1st person singular|
suonerai|suonare|you will play (an instrument)|verb|futuro semplice, 2nd person singular|
suoneranno|suonare|they will play (an instrument)|verb|futuro semplice, 3rd person plural|
suonerebbe|suonare|he/she would play (an instrument)|verb|condizionale presente, 3rd person singular|
suonerebbero|suonare|they would play (an instrument)|verb|condizionale presente, 3rd person plural|
suonerei|suonare|I would play (an instrument)|verb|condizionale presente, 1st person singular|
suoneremmo|suonare|we would play (an instrument)|verb|condizionale presente, 1st person plural|
suoneremo|suonare|we will play (an instrument)|verb|futuro semplice, 1st person plural|
suonereste|suonare|you all would play (an instrument)|verb|condizionale presente, 2nd person plural|
suoneresti|suonare|you would play (an instrument)|verb|condizionale presente, 2nd person singular|
suonerete|suonare|you all will play (an instrument)|verb|futuro semplice, 2nd person plural|
suoner\u00e0|suonare|he/she will play (an instrument)|verb|futuro semplice, 3rd person singular|
suoner\u00f2|suonare|I will play (an instrument)|verb|futuro semplice, 1st person singular|
suoni|suonare|you play (an instrument)|verb|presente, 2nd person singular|
suoniamo|suonare|we play (an instrument)|verb|presente, 1st person plural|
suono|suonare|I play (an instrument)|verb|presente, 1st person singular|
sveglerai|svegliarsi|you will wake up|verb (reflexive)|futuro semplice, 2nd person singular|
svegleranno|svegliarsi|they will wake up|verb (reflexive)|futuro semplice, 3rd person plural|
sveglerebbe|svegliarsi|he/she would wake up|verb (reflexive)|condizionale presente, 3rd person singular|
sveglerebbero|svegliarsi|they would wake up|verb (reflexive)|condizionale presente, 3rd person plural|
sveglerei|svegliarsi|I would wake up|verb (reflexive)|condizionale presente, 1st person singular|
svegleremmo|svegliarsi|we would wake up|verb (reflexive)|condizionale presente, 1st person plural|
svegleremo|svegliarsi|we will wake up|verb (reflexive)|futuro semplice, 1st person plural|
sveglereste|svegliarsi|you all would wake up|verb (reflexive)|condizionale presente, 2nd person plural|
svegleresti|svegliarsi|you would wake up|verb (reflexive)|condizionale presente, 2nd person singular|
sveglerete|svegliarsi|you all will wake up|verb (reflexive)|futuro semplice, 2nd person plural|
svegler\u00e0|svegliarsi|he/she will wake up|verb (reflexive)|futuro semplice, 3rd person singular|
svegler\u00f2|svegliarsi|I will wake up|verb (reflexive)|futuro semplice, 1st person singular|
svegli|svegliarsi|you wake up|verb (reflexive)|presente, 2nd person singular|
sveglia|svegliarsi|he/she wakes up|verb (reflexive)|presente, 3rd person singular|
svegliamo|svegliarsi|we wake up|verb (reflexive)|presente, 1st person plural|
svegliando|svegliarsi|waking up|verb|gerundio|
svegliano|svegliarsi|they wake up|verb (reflexive)|presente, 3rd person plural|
svegliarsi|svegliarsi|to wake up|verb|infinitive|
svegliata|svegliarsi|woke up|verb (past participle)|feminine singular|
svegliate|svegliarsi|you all wake up|verb (reflexive)|presente, 2nd person plural|
svegliati|svegliarsi|woke up|verb (past participle)|masculine plural|
svegliato|svegliarsi|woke up|verb (past participle)|masculine singular|
svegliava|svegliarsi|he/she used to wake up|verb (reflexive)|imperfetto, 3rd person singular|
svegliavamo|svegliarsi|we used to wake up|verb (reflexive)|imperfetto, 1st person plural|
svegliavano|svegliarsi|they used to wake up|verb (reflexive)|imperfetto, 3rd person plural|
svegliavate|svegliarsi|you all used to wake up|verb (reflexive)|imperfetto, 2nd person plural|
svegliavi|svegliarsi|you used to wake up|verb (reflexive)|imperfetto, 2nd person singular|
svegliavo|svegliarsi|I used to wake up|verb (reflexive)|imperfetto, 1st person singular|
sveglio|svegliarsi|I wake up|verb (reflexive)|presente, 1st person singular|
s\u00ec|s\u00ec|yes|adverb||
taglia|taglia|size|noun|feminine singular|
tanti|tanto|so many|determiner|masculine plural|
tanto|tanto|so much, a lot|adverb||
tedesca|tedesco|German|adjective|feminine singular|
tedesce|tedesco|German|adjective|feminine plural|
tedeschi|tedesco|German|adjective|masculine plural|
tedesci|tedesco|German|adjective|masculine plural|
tedesco|tedesco|German|adjective|masculine singular|
telefono|telefono|phone|noun|masculine singular|
terra|terra|land, earth|noun|feminine singular|
timida|timido|shy|adjective|feminine singular|
timide|timido|shy|adjective|feminine plural|
timidi|timido|shy|adjective|masculine plural|
timido|timido|shy|adjective|masculine singular|
tira|tirare|pulls (tira vento = it is windy)|verb|presente, 3rd person singular|
tocca|toccare|he/she touches|verb|presente, 3rd person singular|
toccando|toccare|touching|verb|gerundio|
toccano|toccare|they touch|verb|presente, 3rd person plural|
toccare|toccare|to touch|verb|infinitive|
toccata|toccare|touched|verb (past participle)|feminine singular|
toccate|toccare|you all touch|verb|presente, 2nd person plural|
toccati|toccare|touched|verb (past participle)|masculine plural|
toccato|toccare|touched|verb (past participle)|masculine singular|
toccava|toccare|he/she used to touch|verb|imperfetto, 3rd person singular|
toccavamo|toccare|we used to touch|verb|imperfetto, 1st person plural|
toccavano|toccare|they used to touch|verb|imperfetto, 3rd person plural|
toccavate|toccare|you all used to touch|verb|imperfetto, 2nd person plural|
toccavi|toccare|you used to touch|verb|imperfetto, 2nd person singular|
toccavo|toccare|I used to touch|verb|imperfetto, 1st person singular|
toccherai|toccare|you will touch|verb|futuro semplice, 2nd person singular|
toccheranno|toccare|they will touch|verb|futuro semplice, 3rd person plural|
toccherebbe|toccare|he/she would touch|verb|condizionale presente, 3rd person singular|
toccherebbero|toccare|they would touch|verb|condizionale presente, 3rd person plural|
toccherei|toccare|I would touch|verb|condizionale presente, 1st person singular|
toccheremmo|toccare|we would touch|verb|condizionale presente, 1st person plural|
toccheremo|toccare|we will touch|verb|futuro semplice, 1st person plural|
tocchereste|toccare|you all would touch|verb|condizionale presente, 2nd person plural|
toccheresti|toccare|you would touch|verb|condizionale presente, 2nd person singular|
toccherete|toccare|you all will touch|verb|futuro semplice, 2nd person plural|
toccher\u00e0|toccare|he/she will touch|verb|futuro semplice, 3rd person singular|
toccher\u00f2|toccare|I will touch|verb|futuro semplice, 1st person singular|
tocchi|toccare|you touch|verb|presente, 2nd person singular|
tocchiamo|toccare|we touch|verb|presente, 1st person plural|
tocco|toccare|I touch|verb|presente, 1st person singular|
topi|topo|mice|noun|masculine plural|
topo|topo|mouse|noun|masculine singular|
torino|torino|Turin|proper noun||
torna|tornare|he/she returns|verb|presente, 3rd person singular|
tornando|tornare|returning|verb|gerundio|
tornano|tornare|they return|verb|presente, 3rd person plural|
tornare|tornare|to return|verb|infinitive|
tornata|tornare|returned|verb (past participle)|feminine singular|
tornate|tornare|you all return|verb|presente, 2nd person plural|
tornati|tornare|returned|verb (past participle)|masculine plural|
tornato|tornare|returned|verb (past participle)|masculine singular|
tornava|tornare|he/she used to return|verb|imperfetto, 3rd person singular|
tornavamo|tornare|we used to return|verb|imperfetto, 1st person plural|
tornavano|tornare|they used to return|verb|imperfetto, 3rd person plural|
tornavate|tornare|you all used to return|verb|imperfetto, 2nd person plural|
tornavi|tornare|you used to return|verb|imperfetto, 2nd person singular|
tornavo|tornare|I used to return|verb|imperfetto, 1st person singular|
tornerai|tornare|you will return|verb|futuro semplice, 2nd person singular|
torneranno|tornare|they will return|verb|futuro semplice, 3rd person plural|
tornerebbe|tornare|he/she would return|verb|condizionale presente, 3rd person singular|
tornerebbero|tornare|they would return|verb|condizionale presente, 3rd person plural|
tornerei|tornare|I would return|verb|condizionale presente, 1st person singular|
torneremmo|tornare|we would return|verb|condizionale presente, 1st person plural|
torneremo|tornare|we will return|verb|futuro semplice, 1st person plural|
tornereste|tornare|you all would return|verb|condizionale presente, 2nd person plural|
torneresti|tornare|you would return|verb|condizionale presente, 2nd person singular|
tornerete|tornare|you all will return|verb|futuro semplice, 2nd person plural|
torner\u00e0|tornare|he/she will return|verb|futuro semplice, 3rd person singular|
torner\u00f2|tornare|I will return|verb|futuro semplice, 1st person singular|
torni|tornare|you return|verb|presente, 2nd person singular|
torniamo|tornare|we return|verb|presente, 1st person plural|
torno|tornare|I return|verb|presente, 1st person singular|
torre|torre|tower|noun|feminine singular|
torri|torre|towers|noun|feminine plural|
torta|torta|cake|noun|feminine singular|
tre|tre|3|number||
trecento|trecento|300|number||
tredici|tredici|13|number||
tremila|tremila|3000|number||
trenta|trenta|30|number||
trentacinque|trentacinque|35|number||
trentadue|trentadue|32|number||
trentanove|trentanove|39|number||
trentaquattro|trentaquattro|34|number||
trentasei|trentasei|36|number||
trentasette|trentasette|37|number||
trentatre|trentatre|33|number||
trentatr\u00e9|trentatr\u00e9|33|number||
trentotto|trentotto|38|number||
trentuno|trentuno|31|number||
triangolo|triangolo|triangle|noun|masculine singular|
troppa|troppo|too much|determiner|feminine singular|
tua|tuo|your|possessive|feminine singular|
tue|tuo|your|possessive|feminine plural|
tv|tv|TV|noun|feminine singular|
t\u00e8|t\u00e8|tea|noun|masculine singular|
ufficio|ufficio|office|noun|masculine singular|
un'amica|un'amica|a (female) friend|article + noun||
un'idea|un'idea|an idea|article + noun||
un'ora|un'ora|an hour|article + noun||
undici|undici|11|number||
uniscono|unire|they join|verb|presente, 3rd person plural|
uno|uno|1|number||
usa|usare|he/she uses|verb|presente, 3rd person singular|
usando|usare|using|verb|gerundio|
usano|usare|they use|verb|presente, 3rd person plural|
usare|usare|to use|verb|infinitive|
usata|usare|used|verb (past participle)|feminine singular|
usate|usare|you all use|verb|presente, 2nd person plural|
usati|usare|used|verb (past participle)|masculine plural|
usato|usare|used|verb (past participle)|masculine singular|
usava|usare|he/she used to use|verb|imperfetto, 3rd person singular|
usavamo|usare|we used to use|verb|imperfetto, 1st person plural|
usavano|usare|they used to use|verb|imperfetto, 3rd person plural|
usavate|usare|you all used to use|verb|imperfetto, 2nd person plural|
usavi|usare|you used to use|verb|imperfetto, 2nd person singular|
usavo|usare|I used to use|verb|imperfetto, 1st person singular|
uscendo|uscire|going out|verb|gerundio|
usci|uscire|you went out|verb||
usciamo|uscire|we go out|verb|presente, 1st person plural|
uscirai|uscire|you will go out|verb|futuro semplice, 2nd person singular|
usciranno|uscire|they will go out|verb|futuro semplice, 3rd person plural|
uscire|uscire|to go out|verb|infinitive|
uscirebbe|uscire|he/she would go out|verb|condizionale presente, 3rd person singular|
uscirebbero|uscire|they would go out|verb|condizionale presente, 3rd person plural|
uscirei|uscire|I would go out|verb|condizionale presente, 1st person singular|
usciremmo|uscire|we would go out|verb|condizionale presente, 1st person plural|
usciremo|uscire|we will go out|verb|futuro semplice, 1st person plural|
uscireste|uscire|you all would go out|verb|condizionale presente, 2nd person plural|
usciresti|uscire|you would go out|verb|condizionale presente, 2nd person singular|
uscirete|uscire|you all will go out|verb|futuro semplice, 2nd person plural|
uscir\u00e0|uscire|he/she will go out|verb|futuro semplice, 3rd person singular|
uscir\u00f2|uscire|I will go out|verb|futuro semplice, 1st person singular|
uscite|uscire|you all go out|verb|presente, 2nd person plural|
usciti|uscire|gone out|verb (past participle)|masculine plural|
uscito|uscire|gone out|verb (past participle)|masculine singular|
usciva|uscire|he/she used to go out|verb|imperfetto, 3rd person singular|
uscivamo|uscire|we used to go out|verb|imperfetto, 1st person plural|
uscivano|uscire|they used to go out|verb|imperfetto, 3rd person plural|
uscivate|uscire|you all used to go out|verb|imperfetto, 2nd person plural|
uscivi|uscire|you used to go out|verb|imperfetto, 2nd person singular|
uscivo|uscire|I used to go out|verb|imperfetto, 1st person singular|
userai|usare|you will use|verb|futuro semplice, 2nd person singular|
useranno|usare|they will use|verb|futuro semplice, 3rd person plural|
userebbe|usare|he/she would use|verb|condizionale presente, 3rd person singular|
userebbero|usare|they would use|verb|condizionale presente, 3rd person plural|
userei|usare|I would use|verb|condizionale presente, 1st person singular|
useremmo|usare|we would use|verb|condizionale presente, 1st person plural|
useremo|usare|we will use|verb|futuro semplice, 1st person plural|
usereste|usare|you all would use|verb|condizionale presente, 2nd person plural|
useresti|usare|you would use|verb|condizionale presente, 2nd person singular|
userete|usare|you all will use|verb|futuro semplice, 2nd person plural|
user\u00e0|usare|he/she will use|verb|futuro semplice, 3rd person singular|
user\u00f2|usare|I will use|verb|futuro semplice, 1st person singular|
usi|usare|you use|verb|presente, 2nd person singular|
usiamo|usare|we use|verb|presente, 1st person plural|
uso|usare|I use|verb|presente, 1st person singular|
va|andare|he/she goes|verb|presente, 3rd person singular|
va'|andare|go! (informal)|verb|imperative, tu|
vacanze|vacanza|holidays|noun|feminine plural|
vado|andare|I go|verb|presente, 1st person singular|
vai|andare|you go|verb|presente, 2nd person singular|
vanno|andare|they go|verb|presente, 3rd person plural|
vede|vedere|he/she sees|verb|presente, 3rd person singular|
vedendo|vedere|seeing|verb|gerundio|
vedere|vedere|to see|verb|infinitive|
vedete|vedere|you all see|verb|presente, 2nd person plural|
vedeva|vedere|he/she used to see|verb|imperfetto, 3rd person singular|
vedevamo|vedere|we used to see|verb|imperfetto, 1st person plural|
vedevano|vedere|they used to see|verb|imperfetto, 3rd person plural|
vedevate|vedere|you all used to see|verb|imperfetto, 2nd person plural|
vedevi|vedere|you used to see|verb|imperfetto, 2nd person singular|
vedevo|vedere|I used to see|verb|imperfetto, 1st person singular|
vedi|vedere|you see|verb|presente, 2nd person singular|
vediamo|vedere|we see|verb|presente, 1st person plural|
vedo|vedere|I see|verb|presente, 1st person singular|
vedono|vedere|they see|verb|presente, 3rd person plural|
vedrai|vedere|you will see|verb|futuro semplice, 2nd person singular|
vedranno|vedere|they will see|verb|futuro semplice, 3rd person plural|
vedrebbe|vedere|he/she would see|verb|condizionale presente, 3rd person singular|
vedrebbero|vedere|they would see|verb|condizionale presente, 3rd person plural|
vedrei|vedere|I would see|verb|condizionale presente, 1st person singular|
vedremmo|vedere|we would see|verb|condizionale presente, 1st person plural|
vedremo|vedere|we will see|verb|futuro semplice, 1st person plural|
vedreste|vedere|you all would see|verb|condizionale presente, 2nd person plural|
vedresti|vedere|you would see|verb|condizionale presente, 2nd person singular|
vedrete|vedere|you all will see|verb|futuro semplice, 2nd person plural|
vedr\u00e0|vedere|he/she will see|verb|futuro semplice, 3rd person singular|
vedr\u00f2|vedere|I will see|verb|futuro semplice, 1st person singular|
veloce|veloce|fast|adjective|masculine singular|
veloci|veloce|fast|adjective|masculine plural|
vende|vendere|he/she sells|verb|presente, 3rd person singular|
vendendo|vendere|selling|verb|gerundio|
venderai|vendere|you will sell|verb|futuro semplice, 2nd person singular|
venderanno|vendere|they will sell|verb|futuro semplice, 3rd person plural|
vendere|vendere|to sell|verb|infinitive|
venderebbe|vendere|he/she would sell|verb|condizionale presente, 3rd person singular|
venderebbero|vendere|they would sell|verb|condizionale presente, 3rd person plural|
venderei|vendere|I would sell|verb|condizionale presente, 1st person singular|
venderemmo|vendere|we would sell|verb|condizionale presente, 1st person plural|
venderemo|vendere|we will sell|verb|futuro semplice, 1st person plural|
vendereste|vendere|you all would sell|verb|condizionale presente, 2nd person plural|
venderesti|vendere|you would sell|verb|condizionale presente, 2nd person singular|
venderete|vendere|you all will sell|verb|futuro semplice, 2nd person plural|
vender\u00e0|vendere|he/she will sell|verb|futuro semplice, 3rd person singular|
vender\u00f2|vendere|I will sell|verb|futuro semplice, 1st person singular|
vendete|vendere|you all sell|verb|presente, 2nd person plural|
vendeva|vendere|he/she used to sell|verb|imperfetto, 3rd person singular|
vendevamo|vendere|we used to sell|verb|imperfetto, 1st person plural|
vendevano|vendere|they used to sell|verb|imperfetto, 3rd person plural|
vendevate|vendere|you all used to sell|verb|imperfetto, 2nd person plural|
vendevi|vendere|you used to sell|verb|imperfetto, 2nd person singular|
vendevo|vendere|I used to sell|verb|imperfetto, 1st person singular|
vendi|vendere|you sell|verb|presente, 2nd person singular|
vendiamo|vendere|we sell|verb|presente, 1st person plural|
vendo|vendere|I sell|verb|presente, 1st person singular|
vendono|vendere|they sell|verb|presente, 3rd person plural|
venduta|vendere|sold|verb (past participle)|feminine singular|
vendute|vendere|sold|verb (past participle)|feminine plural|
venduti|vendere|sold|verb (past participle)|masculine plural|
venduto|vendere|sold|verb (past participle)|masculine singular|
venendo|venire|coming|verb|gerundio|
venerd\u00ec|venerd\u00ec|Friday|noun|masculine singular|
vengo|venire|I come|verb|presente, 1st person singular|
vengono|venire|they come|verb|presente, 3rd person plural|
veniamo|venire|we come|verb|presente, 1st person plural|
venire|venire|to come|verb|infinitive|
venite|venire|you all come|verb|presente, 2nd person plural|
veniva|venire|he/she used to come|verb|imperfetto, 3rd person singular|
venivamo|venire|we used to come|verb|imperfetto, 1st person plural|
venivano|venire|they used to come|verb|imperfetto, 3rd person plural|
venivate|venire|you all used to come|verb|imperfetto, 2nd person plural|
venivi|venire|you used to come|verb|imperfetto, 2nd person singular|
venivo|venire|I used to come|verb|imperfetto, 1st person singular|
vent'anni|vent'anni|twenty years|number + noun||
ventesimo|ventesimo|twentieth|number|ordinal|
venti|venti|20|number||
venticinque|venticinque|25|number||
venticinquesimo|venticinquesimo|twenty-fifth|number|ordinal|
ventidue|ventidue|22|number||
ventinove|ventinove|29|number||
ventiquattro|ventiquattro|24|number||
ventisei|ventisei|26|number||
ventisette|ventisette|27|number||
ventitre|ventitre|23|number||
ventitr\u00e9|ventitr\u00e9|23|number||
ventoso|ventoso|windy|adjective|masculine singular|
ventotto|ventotto|28|number||
ventuno|ventuno|21|number||
venuta|venire|come|verb (past participle)|feminine singular|
venute|venire|come|verb (past participle)|feminine plural|
venuti|venire|come|verb (past participle)|masculine plural|
venuto|venire|come|verb (past participle)|masculine singular|
verbi|verbo|verbs|noun|masculine plural|
verde|verde|green|adjective|masculine singular|
verdi|verde|green|adjective|masculine plural|
verit\u00e0|verit\u00e0|truth|noun|feminine singular|
verrai|venire|you will come|verb|futuro semplice, 2nd person singular|
verranno|venire|they will come|verb|futuro semplice, 3rd person plural|
verrebbe|venire|he/she would come|verb|condizionale presente, 3rd person singular|
verrebbero|venire|they would come|verb|condizionale presente, 3rd person plural|
verrei|venire|I would come|verb|condizionale presente, 1st person singular|
verremmo|venire|we would come|verb|condizionale presente, 1st person plural|
verremo|venire|we will come|verb|futuro semplice, 1st person plural|
verreste|venire|you all would come|verb|condizionale presente, 2nd person plural|
verresti|venire|you would come|verb|condizionale presente, 2nd person singular|
verrete|venire|you all will come|verb|futuro semplice, 2nd person plural|
verr\u00e0|venire|he/she will come|verb|futuro semplice, 3rd person singular|
verr\u00f2|venire|I will come|verb|futuro semplice, 1st person singular|
veste|vestirsi|he/she gets dressed|verb (reflexive)|presente, 3rd person singular|
vestendo|vestirsi|getting dressed|verb|gerundio|
vesti|vestirsi|you get dressed|verb (reflexive)|presente, 2nd person singular|
vestiamo|vestirsi|we get dressed|verb (reflexive)|presente, 1st person plural|
vestirai|vestirsi|you will get dressed|verb (reflexive)|futuro semplice, 2nd person singular|
vestiranno|vestirsi|they will get dressed|verb (reflexive)|futuro semplice, 3rd person plural|
vestirebbe|vestirsi|he/she would get dressed|verb (reflexive)|condizionale presente, 3rd person singular|
vestirebbero|vestirsi|they would get dressed|verb (reflexive)|condizionale presente, 3rd person plural|
vestirei|vestirsi|I would get dressed|verb (reflexive)|condizionale presente, 1st person singular|
vestiremmo|vestirsi|we would get dressed|verb (reflexive)|condizionale presente, 1st person plural|
vestiremo|vestirsi|we will get dressed|verb (reflexive)|futuro semplice, 1st person plural|
vestireste|vestirsi|you all would get dressed|verb (reflexive)|condizionale presente, 2nd person plural|
vestiresti|vestirsi|you would get dressed|verb (reflexive)|condizionale presente, 2nd person singular|
vestirete|vestirsi|you all will get dressed|verb (reflexive)|futuro semplice, 2nd person plural|
vestirsi|vestirsi|to get dressed|verb|infinitive|
vestir\u00e0|vestirsi|he/she will get dressed|verb (reflexive)|futuro semplice, 3rd person singular|
vestir\u00f2|vestirsi|I will get dressed|verb (reflexive)|futuro semplice, 1st person singular|
vestita|vestirsi|got dressed|verb (past participle)|feminine singular|
vestite|vestirsi|you all get dressed|verb (reflexive)|presente, 2nd person plural|
vestiti|vestirsi|got dressed|verb (past participle)|masculine plural|
vestito|vestirsi|got dressed|verb (past participle)|masculine singular|
vestiva|vestirsi|he/she used to get dressed|verb (reflexive)|imperfetto, 3rd person singular|
vestivamo|vestirsi|we used to get dressed|verb (reflexive)|imperfetto, 1st person plural|
vestivano|vestirsi|they used to get dressed|verb (reflexive)|imperfetto, 3rd person plural|
vestivate|vestirsi|you all used to get dressed|verb (reflexive)|imperfetto, 2nd person plural|
vestivi|vestirsi|you used to get dressed|verb (reflexive)|imperfetto, 2nd person singular|
vestivo|vestirsi|I used to get dressed|verb (reflexive)|imperfetto, 1st person singular|
vesto|vestirsi|I get dressed|verb (reflexive)|presente, 1st person singular|
vestono|vestirsi|they get dressed|verb (reflexive)|presente, 3rd person plural|
viene|venire|he/she comes|verb|presente, 3rd person singular|
vieni|venire|you come|verb|presente, 2nd person singular|
viola|viola|purple|adjective|masculine singular|
visita|visitare|he/she visits|verb|presente, 3rd person singular|
visitando|visitare|visiting|verb|gerundio|
visitano|visitare|they visit|verb|presente, 3rd person plural|
visitare|visitare|to visit|verb|infinitive|
visitata|visitare|visited|verb (past participle)|feminine singular|
visitate|visitare|you all visit|verb|presente, 2nd person plural|
visitati|visitare|visited|verb (past participle)|masculine plural|
visitato|visitare|visited|verb (past participle)|masculine singular|
visitava|visitare|he/she used to visit|verb|imperfetto, 3rd person singular|
visitavamo|visitare|we used to visit|verb|imperfetto, 1st person plural|
visitavano|visitare|they used to visit|verb|imperfetto, 3rd person plural|
visitavate|visitare|you all used to visit|verb|imperfetto, 2nd person plural|
visitavi|visitare|you used to visit|verb|imperfetto, 2nd person singular|
visitavo|visitare|I used to visit|verb|imperfetto, 1st person singular|
visiterai|visitare|you will visit|verb|futuro semplice, 2nd person singular|
visiteranno|visitare|they will visit|verb|futuro semplice, 3rd person plural|
visiterebbe|visitare|he/she would visit|verb|condizionale presente, 3rd person singular|
visiterebbero|visitare|they would visit|verb|condizionale presente, 3rd person plural|
visiterei|visitare|I would visit|verb|condizionale presente, 1st person singular|
visiteremmo|visitare|we would visit|verb|condizionale presente, 1st person plural|
visiteremo|visitare|we will visit|verb|futuro semplice, 1st person plural|
visitereste|visitare|you all would visit|verb|condizionale presente, 2nd person plural|
visiteresti|visitare|you would visit|verb|condizionale presente, 2nd person singular|
visiterete|visitare|you all will visit|verb|futuro semplice, 2nd person plural|
visiter\u00e0|visitare|he/she will visit|verb|futuro semplice, 3rd person singular|
visiter\u00f2|visitare|I will visit|verb|futuro semplice, 1st person singular|
visiti|visitare|you visit|verb|presente, 2nd person singular|
visitiamo|visitare|we visit|verb|presente, 1st person plural|
visito|visitare|I visit|verb|presente, 1st person singular|
vissuta|vivere|lived|verb (past participle)|feminine singular|
vissute|vivere|lived|verb (past participle)|feminine plural|
vissuti|vivere|lived|verb (past participle)|masculine plural|
vissuto|vivere|lived|verb (past participle)|masculine singular|
vista|vedere|seen|verb (past participle)|feminine singular|
viste|vedere|seen|verb (past participle)|feminine plural|
visti|vedere|seen|verb (past participle)|masculine plural|
visto|vedere|seen|verb (past participle)|masculine singular|
vive|vivere|he/she lives|verb|presente, 3rd person singular|
vivendo|vivere|living|verb|gerundio|
vivere|vivere|to live|verb|infinitive|
vivete|vivere|you all live|verb|presente, 2nd person plural|
viveva|vivere|he/she used to live|verb|imperfetto, 3rd person singular|
vivevamo|vivere|we used to live|verb|imperfetto, 1st person plural|
vivevano|vivere|they used to live|verb|imperfetto, 3rd person plural|
vivevate|vivere|you all used to live|verb|imperfetto, 2nd person plural|
vivevi|vivere|you used to live|verb|imperfetto, 2nd person singular|
vivevo|vivere|I used to live|verb|imperfetto, 1st person singular|
vivi|vivere|you live|verb|presente, 2nd person singular|
viviamo|vivere|we live|verb|presente, 1st person plural|
vivo|vivere|I live|verb|presente, 1st person singular|
vivono|vivere|they live|verb|presente, 3rd person plural|
vivrai|vivere|you will live|verb|futuro semplice, 2nd person singular|
vivranno|vivere|they will live|verb|futuro semplice, 3rd person plural|
vivrebbe|vivere|he/she would live|verb|condizionale presente, 3rd person singular|
vivrebbero|vivere|they would live|verb|condizionale presente, 3rd person plural|
vivrei|vivere|I would live|verb|condizionale presente, 1st person singular|
vivremmo|vivere|we would live|verb|condizionale presente, 1st person plural|
vivremo|vivere|we will live|verb|futuro semplice, 1st person plural|
vivreste|vivere|you all would live|verb|condizionale presente, 2nd person plural|
vivresti|vivere|you would live|verb|condizionale presente, 2nd person singular|
vivrete|vivere|you all will live|verb|futuro semplice, 2nd person plural|
vivr\u00e0|vivere|he/she will live|verb|futuro semplice, 3rd person singular|
vivr\u00f2|vivere|I will live|verb|futuro semplice, 1st person singular|
vogliamo|volere|we want|verb|presente, 1st person plural|
voglio|volere|I want|verb|presente, 1st person singular|
vogliono|volere|they want|verb|presente, 3rd person plural|
voi|voi|you (plural)|pronoun|2nd person plural|
volendo|volere|wanting|verb|gerundio|
volere|volere|to want|verb|infinitive|
volete|volere|you all want|verb|presente, 2nd person plural|
voleva|volere|he/she used to want|verb|imperfetto, 3rd person singular|
volevamo|volere|we used to want|verb|imperfetto, 1st person plural|
volevano|volere|they used to want|verb|imperfetto, 3rd person plural|
volevate|volere|you all used to want|verb|imperfetto, 2nd person plural|
volevi|volere|you used to want|verb|imperfetto, 2nd person singular|
volevo|volere|I used to want|verb|imperfetto, 1st person singular|
voluta|volere|wanted|verb (past participle)|feminine singular|
volute|volere|wanted|verb (past participle)|feminine plural|
voluti|volere|wanted|verb (past participle)|masculine plural|
voluto|volere|wanted|verb (past participle)|masculine singular|
vorrai|volere|you will want|verb|futuro semplice, 2nd person singular|
vorranno|volere|they will want|verb|futuro semplice, 3rd person plural|
vorrebbe|volere|he/she would want|verb|condizionale presente, 3rd person singular|
vorrebbero|volere|they would want|verb|condizionale presente, 3rd person plural|
vorrei|volere|I would want|verb|condizionale presente, 1st person singular|
vorremmo|volere|we would want|verb|condizionale presente, 1st person plural|
vorremo|volere|we will want|verb|futuro semplice, 1st person plural|
vorreste|volere|you all would want|verb|condizionale presente, 2nd person plural|
vorresti|volere|you would want|verb|condizionale presente, 2nd person singular|
vorrete|volere|you all will want|verb|futuro semplice, 2nd person plural|
vorr\u00e0|volere|he/she will want|verb|futuro semplice, 3rd person singular|
vorr\u00f2|volere|I will want|verb|futuro semplice, 1st person singular|
vostra|vostro|your (you all)|possessive|feminine singular|
vostre|vostro|your (you all)|possessive|feminine plural|
vostri|vostro|your (you all)|possessive|masculine plural|
vostro|vostro|your (you all)|possessive|masculine singular|
vuoi|volere|you want|verb|presente, 2nd person singular|
vuole|volere|he/she wants|verb|presente, 3rd person singular|
zaino|zaino|backpack|noun|masculine singular|
zero|zero|0|number||
zia|zia|aunt|noun|feminine singular|
zie|zia|aunts|noun|feminine plural|
zii|zio|uncles / aunts and uncles|noun|masculine plural|
zio|zio|uncle|noun|masculine singular|
zucchero|zucchero|sugar|noun|masculine singular|
\u00e8|essere|he/she is|verb|presente, 3rd person singular|
`,CX3_=`
abbina|abbinare|match (command)|v imp 2s
accende|accendere|turns on|v pres 3s
accendono|accendere|turn on|v pres 3p
aggiungono|aggiungere|add; get added|v pres 3p
attacca|attaccare|sticks together; attaches|v pres 3s
attaccare|attaccare|to stick together; to attack|v inf
attento|attento|careful|adj m s
attrezzi|attrezzo|tools, equipment|n m pl
bastano|bastare|are enough|v pres 3p
brevi|breve|short|adj m pl
calmo|calmo|calm|adj m s
cassetta|=|box, case|n f s
cellula|=|cell|n f s
cibo|=|food|n m s
copia|copiare|copies|v pres 3s
copiare|copiare|to copy|v inf
crispr|CRISPR|CRISPR: a gene-editing tool|propn
dappertutto|=|everywhere|adv
dillo|dire|say it (dì + lo)|v imp 2s
emergenza|=|emergency|n f s
errore|=|mistake, error|n m s
filamenti|filamento|strands (of DNA)|n m pl
forbici|=|scissors|n f pl
funzionano|funzionare|work, function|v pres 3p
gene|=|gene|n m s
genetico|genetico|genetic|adj m s
interrompere|interrompere|to interrupt|v inf
interruttore|=|light switch|n m s
intervalli|intervallo|intervals, gaps|n m pl
inventato|inventare|invented|v pp m s
inventore|=|inventor|n m s
lama|=|blade|n f s
lento|lento|slow|adj m s
manca|mancare|is missing|v pres 3s
mappa|=|map|n f s
matita|=|pencil|n f s
microscopio|=|microscope|n m s
miliardi|miliardo|billions|n m pl
modello|=|model, template|n m s
modi|modo|ways|n m pl
muovi|muovere|move (command)|v imp 2s
muovono|muovere|move|v pres 3p
nemmeno|=|not even|adv
nessuna|nessuno|no, not any|adj f s
occhiali|=|glasses|n m pl
osso|=|bone|n m s
pagina|=|page|n f s
palindroma|palindromo|palindromic (reads the same both ways)|adj f s
palindromiche|palindromico|palindromic|adj f pl
passi|passo|steps|n m pl
pezzetto|=|small piece|n m s
portafoglio|=|wallet|n m s
preciso|preciso|precise, exact|adj m s
proteina|=|protein|n f s
raggruppate|raggruppato|clustered, grouped|adj f pl
rapido|rapido|quick, fast|adj m s
regolari|regolare|regular|adj m pl
ricercato|=|wanted (person)|n m s
ricetta|=|recipe|n f s
ripara|riparare|repairs|v pres 3s
riparare|riparare|to repair|v inf
ripararlo|riparare|to repair it|v inf
ripetizioni|ripetizione|repeats, repetitions|n f pl
rischioso|rischioso|risky|adj m s
riscrive|riscrivere|rewrites|v pres 3s
riscrivere|riscrivere|to rewrite|v inf
scala|=|ladder; staircase|n f s
scienziati|scienziato|scientists|n m pl
sensi|senso|directions; senses|n m pl
senso|=|sense; direction|n m s
separate|separato|separated|adj f pl
sigla|=|acronym|n f s
sola|solo|single, only|adj f s
sostituisci|sostituire|replace (command)|v imp 2s
spegne|spegnere|switches off|v pres 3s
spegnere|spegnere|to switch off|v inf
spengono|spegnere|switch off|v pres 3p
strappare|strappare|to tear out|v inf
strappata|strappato|torn out|adj f s
strumenti|strumento|tools|n m pl
strumento|=|tool|n m s
tagli|tagliare|you cut|v pres 2s
tagliamo|tagliare|we cut|v pres 1p
tagliano|tagliare|they cut|v pres 3p
tagliare|tagliare|to cut|v inf
tagliate|tagliare|you (pl.) cut|v pres 2p
taglio|=|cut|n m s
trovare|trovare|to find|v inf
trovarlo|trovare|to find it|v inf
uguale|=|the same; equal|adj m s
uguali|uguale|the same; matching|adj m pl
sé|=|themselves, oneself (con sé = with them)|pron
`,CX4_=`
agricoltore|agricoltore|farmer|n m
agricoltori|agricoltore|farmers|n m pl
amara|amaro|bitter|adj f
amare|amaro|bitter|adj f pl
animale|animale|animal|n m
batterio|batterio|bacterium|n m
buttata|buttare|thrown (buttata via = thrown away)|v pp f
cambiamento|cambiamento|change|n m
cara|caro|expensive; dear|adj f
carota|carota|carrot|n f
classico|classico|classic|adj m
climatico|climatico|of the climate (il cambiamento climatico = climate change)|adj m
cloni|clone|clones|n m pl
colpirle|colpire|to hit them|v inf + pron
cursore|cursore|slider; cursor|n m
differenza|differenza|difference|n f
dolce|dolce|sweet|adj
duri|duro|hard|adj m pl
frutto|frutto|fruit (a single piece of fruit)|n m
giappone|Giappone|Japan|n m
filippine|Filippine|the Philippines|n f pl
laboratori|laboratorio|laboratories|n m pl
malattie|malattia|diseases; illnesses|n f pl
mandorla|mandorla|almond|n f
mandorle|mandorla|almonds|n f pl
mais|mais|corn (maize)|n m
pannocchia|pannocchia|cob (corn on the cob)|n f
melanzana|melanzana|aubergine (eggplant)|n f
minuscola|minuscolo|tiny|adj f
modificare|modificare|to edit; to modify|v inf
modificate|modificato|edited; modified|adj f pl
modificato|modificato|edited; modified|adj m
normali|normale|normal|adj pl
ogm|OGM|GMO (genetically modified organism)|n m
paesi|paese|countries|n m pl
patata|patata|potato|n f
patate|patata|potatoes|n f pl
pezzi|pezzo|pieces|n m pl
pianta|pianta|plant|n f
piene|pieno|full|adj f pl
regole|regola|rules|n f pl
resistere|resistere|to resist; to withstand|v inf
resistono|resistere|they withstand; they resist|v pres 3p
riso|riso|rice|n m
scelte|scelta|choices|n f pl
selvatica|selvatico|wild|adj f
selvatiche|selvatico|wild|adj f pl
selvatico|selvatico|wild|adj m
seme|seme|seed|n m
semi|seme|seeds|n m pl
semplicemente|semplicemente|simply|adv
severa|severo|strict; severe|adj f
severe|severo|strict; severe|adj f pl
siccità|siccità|drought; dry weather|n f
sostanza|sostanza|substance|n f
succedere|succedere|to happen|v inf
successo|succedere|happened (è successo = it happened)|v pp
supermercato|supermercato|supermarket|n m
tenuto|tenere|kept|v pp
trattate|trattare|treated|v pp f pl
velenosa|velenoso|poisonous|adj f
velenose|velenoso|poisonous|adj f pl
vendita|vendita|sale (in vendita = for sale)|n f
verdura|verdura|vegetables|n f
naturale|naturale|natural|adj
economica|economico|cheap; inexpensive|adj f
racconta|raccontare|tell (command: racconta = tell)|v imp 2s
tocca|toccare|tap; touch (command)|v imp 2s
entra|entrare|goes in; enters|v pres 3s
tengono|tenere|they keep; they hold|v pres 3p
vuol|volere|wants (vuol dire = means)|v pres 3s
`,CX5_=`
allevatori|allevatore|farmers; breeders|n m pl
ammala|ammalarsi|gets ill (non si ammala = doesn't get ill)|v pres 3s
approvano|approvare|approve|v pres 3p
asiatico|asiatico|Asian|adj m
assomigliare|assomigliare|to look like|v inf
camminato|camminare|walked|v pp
cellule|cellula|cells|n f pl
diffonde|diffondersi|spreads|v pres 3s
dodicimila|dodicimila|12,000|num
dolci|dolce|sweets; cakes|n m pl
dorato|dorato|golden|adj m
drive|drive|drive (in «gene drive»: a gene that copies itself)|n
estinti|estinto|extinct|adj m pl
estinto|estinto|extinct|adj m
fermare|fermare|to stop|v inf
folto|folto|thick (of hair)|adj m
generazione|generazione|generation|n f
generazioni|generazione|generations|n f pl
genitore|genitore|parent|n m
grigi|grigio|grey|adj m pl
incapaci|incapace|unable|adj pl
lanoso|lanoso|woolly|adj m
linea|linea|line; lineage|n f
lupo|lupo|wolf|n m
lupi|lupo|wolves|n m pl
malaria|malaria|malaria|n f
mammut|mammut|mammoth|n m
modificati|modificato|edited; modified|adj m pl
oppure|oppure|or; or else|conj
passa|passare|passes on; passes|v pres 3s
pelo|pelo|hair; fur|n m
pezzo|pezzo|piece|n m
pochissime|pochissimo|very few|adj f pl
presentato|presentare|presented|v pp
pulito|pulire|cleaned|v pp
pulsante|pulsante|button|n m
qual|quale|which (qual è = which is; what is)|pron
rendere|rendere|to make; to render|v inf
ricevono|ricevere|receive|v pres 3p
richiamare|richiamare|to call back|v inf
ridurre|ridurre|to reduce|v inf
riportare|riportare|to bring back|v inf
sano|sano|healthy|adj m
seicentomila|seicentomila|600,000|num
selvatici|selvatico|wild|adj m pl
separano|separare|separate|v pres 3p
simili|simile|similar|adj pl
sognano|sognare|dream; dream of|v pres 3p
sparito|sparire|vanished; disappeared|v pp
superficie|superficie|surface|n f
terribile|terribile|terrible; dire (il lupo terribile = the dire wolf)|adj
togli|togliere|you remove; remove|v pres 2s
togliere|togliere|to remove; to take away|v inf
tolgono|togliere|they remove|v pres 3p
virus|virus|virus|n m
zanzara|zanzara|mosquito|n f
zanzare|zanzara|mosquitoes|n f pl
mantello|mantello|coat (of an animal); cloak|n m
prendono|prendere|take; catch (a virus)|v pres 3p
preso|prendere|taken; caught (ha preso = has caught)|v pp
veniva|venire|came from (imperfect of venire)|v impf 3s
provato|provare|tested; tried|v pp
arriva|arrivare|arrives; reaches|v pres 3s
avanti|avanti|next; forward|adv
`,CX6_=`
accendi|accendere|switch on (imperative)|v imp
accendo|accendere|I switch on|v pres 1s
accesa|acceso|switched on|adj f
anemia|anemia|anaemia|n f
approvata|approvato|approved|adj f
bolla|bolla|bubble|n f
bolle|bolla|bubbles|n f pl
causano|causare|cause|v pres 3p
contadini|contadino|farmers; peasants|n m pl
cuore|cuore|heart|n m
cura|cura|cure; treatment|n f
cure|cura|cures; treatments|n f pl
curare|curare|to cure; to treat|v inf
curve|curvo|curved|adj f pl
curvi|curvo|curved|adj m pl
dollari|dollaro|dollars|n m pl
dolore|dolore|pain|n m
dolorose|doloroso|painful|adj f pl
embrione|embrione|embryo|n m
emoglobina|emoglobina|haemoglobin|n f
esatta|esatto|exact|adj f
falce|falce|sickle (a curved farm blade)|n f
fegato|fegato|liver|n m
finora|finora|so far|adv
globuli|globulo|blood cells|n m pl
grasso|grasso|fat|n m
impiegato|impiegare|taken (time)|v pp
lasciano|lasciare|leave; drop off|v pres 3p
malati|malato|ill; sick|adj m pl
mettono|mettere|put|v pres 3p
modificano|modificare|edit; change|v pres 3p
modifichiamo|modificare|we edit|v pres 1p
morbidi|morbido|soft|adj m pl
pazienti|paziente|patients|n m pl
piccole|piccolo|small; tiny|adj f pl
pulire|pulire|to clean|v inf
pulisce|pulire|cleans|v pres 3s
riaccende|riaccendere|switches back on|v pres 3s
riaccendi|riaccendere|switch back on (imperative)|v imp
rimettono|rimettere|put back|v pres 3p
riserva|riserva|spare; reserve|n f
riusciva|riuscire|was able to (non riusciva = couldn't)|v impf 3s
rotonde|rotondo|round|adj f pl
rotondi|rotondo|round|adj m pl
sangue|sangue|blood|n m
sbagliata|sbagliato|wrong|adj f
spenta|spento|switched off|adj f
allevatore|allevatore|farmer; breeder|n m
articolo|articolo|article|n m
bambina|bambina|little girl; as a child (da bambina)|n f
bei|bello|lovely|adj m pl
biologia|biologia|biology|n f
bravissimo|bravissimo|brilliant; very good|adj m
chimica|chimica|chemistry|n f
curiosa|curioso|curious|adj f
decide|decidere|decides|v pres 3s
decidere|decidere|to decide|v inf
decidevamo|decidere|we used to decide|v impf 1p
decidiamo|decidere|we decide|v pres 1p
difficili|difficile|difficult|adj pl
discussione|discussione|discussion|n f
discussioni|discussione|discussions|n f pl
documentario|documentario|documentary|n m
dormiglione|dormiglione|sleepyhead|n m
forbice|forbice|scissors (one blade pair)|n f
maiale|maiale|pig|n m
me|me|me (a me piace = I like)|pron
metto|mettere|I put|v pres 1s
molecolare|molecolare|molecular|adj
neanche|neanche|neither; not even|adv
ottant'|ottanta|eighty|num
scienza|scienza|science|n f
svegliare|svegliare|to wake up|v inf
video|video|video|n m
yogurt|yogurt|yoghurt|n m
`,CX10_=`
autore|autore|author|n m
aziende|azienda|companies|n f pl
basket|basket|basketball|n m
bastava|bastare|was enough|v impf 3s
capello|capello|hair|n m
cattive|cattivo|bad (ones)|adj f pl
citava|citare|quoted, cited|v impf 3s
ciò|ciò|that, what|pron
copiano|copiare|copy|v pres 3p
creare|creare|to create|v inf
creativi|creativo|creative|adj m pl
debiti|debito|debts|n m pl
dirigente|dirigente|manager|n m/f
diventate|diventare|became|v pp f pl
facesse|fare|did, made|v cong impf 3s
fiamme|fiamma|flames|n f pl
foglio|foglio|sheet of paper|n m
forma|forma|shape|n f
guadagni|guadagno|profits|n m pl
immaginare|immaginare|to imagine|v inf
intanto|intanto|meanwhile|adv
intervistati|intervistare|interviewed|v pp m pl
lamentavano|lamentarsi|complained|v impf 3p
legano|legare|bind, tie|v pres 3p
mancasse|mancare|was missing|v cong impf 3s
membri|membro|members|n m pl
millesimi|millesimo|thousandths|n m pl
millimetro|millimetro|millimetre|n m
morbida|morbido|soft|adj f
muovere|muovere|to move|v inf
perfetti|perfetto|perfect|adj m pl
personaggio|personaggio|character|n m
piattaforma|piattaforma|platform|n f
poca|poco|little, not much|adj f
precisi|preciso|precise, accurate|adj m pl
precisissimi|preciso|very precise|adj m pl
prodotti|prodotto|products|n m pl
proponevano|proporre|suggested|v impf 3p
propongono|proporre|suggest|v pres 3p
proposto|proporre|suggested|v pp
proprietario|proprietario|owner|n m
prototipi|prototipo|prototypes|n m pl
prove|prova|tests, trials|n f pl
qualità|qualità|quality|n f
renderla|rendere|to make it|v inf + pron
ricerca|ricerca|research|n f
ricevuto|ricevere|received|v pp
rigide|rigido|stiff|adj f pl
rispettano|rispettare|meet, respect|v pres 3p
rispondere|rispondere|to answer|v inf
riuscire|riuscire|to manage to|v inf
rompere|rompere|to break|v inf
scalda|scaldare|heats|v pres 3s
scelta|scelta|choice|n f
secondi|secondo|seconds|n m pl
serviva|servire|was needed|v impf 3s
sondaggio|sondaggio|survey|n m
sorridente|sorridente|smiling|adj
sottile|sottile|thin|adj
spessore|spessore|thickness, width|n m
stabili|stabile|stable|adj pl
stampi|stampo|moulds|n m pl
stampo|stampo|mould|n m
standard|standard|standard|n m
storie|storia|stories|n f pl
studioso|studioso|scholar|n m
superare|superare|to overtake|v inf
tantissimi|tantissimo|loads of|adj m pl
tubo|tubo|tube|n m
varie|vario|varied|adj f pl
veri|vero|real|adj m pl
`,CX9_=`
accettabile|accettabile|acceptable|adj
assomiglia|assomigliare|looks like|v pres 3s
biochimica|biochimico|biochemist|n f
biologo|biologo|biologist|n m
botanica|botanico|botanist|n f
brusone|brusone|rice blast (a fungus disease)|n m
chiare|chiaro|clear|adj f pl
chiari|chiaro|clear|adj m pl
clinica|clinica|clinic|n f
colpisce|colpire|affects|v pres 3s
comitato|comitato|committee|n m
comunità|comunità|communities|n f pl
confini|confine|borders|n m pl
continuato|continuare|carried on|v pp
controlli|controllo|checks|n m pl
curato|curare|treated|v pp
descritto|descrivere|described|v pp
editing|editing|editing|n m
ereditario|ereditario|inheritable|adj m
esperimenti|esperimento|experiments|n m pl
facile|facile|easy|adj
fin|fino|from (fin dall'inizio = from the start)|prep
finché|finché|until|conj
fungo|fungo|fungus|n m
guidata|guidare|guided|v pp f
inappropriato|inappropriato|inappropriate|adj m
internazionale|internazionale|international|adj
intervento|intervento|intervention|n m
inventori|inventore|inventors|n m pl
irresponsabile|irresponsabile|irresponsible|adj
lanosi|lanoso|woolly|adj m pl
merita|meritare|deserves|v pres 3s
migliora|migliorare|improves|v pres 3s
modificarle|modificare|to edit them|v inf + pron
modificata|modificato|edited|adj f
nipoti|nipote|grandchildren|n m/f pl
notizia|notizia|news|n f
partecipare|partecipare|to take part|v inf
piantato|piantare|planted|v pp
premio|premio|prize|n m
pro|pro|pro; in favour|n m
qualunque|qualunque|whatever|adj
raccolto|raccogliere|harvested|v pp
resiste|resistere|resists|v pres 3s
ricercatori|ricercatore|researchers|n m pl
riconosce|riconoscere|admits|v pres 3s
rimettere|rimettere|to put back|v inf
rimetterle|rimettere|to put them back|v inf + pron
rivoluzionario|rivoluzionario|revolutionary|adj m
sbagliato|sbagliato|wrong|adj m
sceglie|scegliere|chooses|v pres 3s
scienziata|scienziato|scientist|n f
semina|semina|sowing|n f
seri|serio|serious|adj m pl
servono|servire|are needed|v pres 3p
sicurezza|sicurezza|safety|n f
società|società|society|n f
sperare|sperare|to hope|v inf
sperimentazione|sperimentazione|trial|n f
tecnologia|tecnologia|technology|n f
terza|terzo|third|adj f
tristi|triste|sad|adj pl
vola|volare|flies|v pres 3s
zoo|zoo|zoo|n m
campo|campo|field|n m
vicino|vicino|near|prep
arrabbiati|arrabbiato|angry|adj
aver|avere|to have (aver detto: to have said)|v
chiara|chiaro|clear|adj
colleghi|collega|colleagues|n m/f
conclusione|conclusione|conclusion|n f
costino|costare|(that) they cost|v
discusso|discutere|discussed, debated|v
errori|errore|mistakes, errors|n m
etica|etica|ethics|n f
inaccettabile|inaccettabile|unacceptable|adj
mancano|mancare|are missing|v
medicine|medicina|medicines|n f
motivi|motivo|reasons|n m
tecnica|tecnica|technique|n f
troppi|troppo|too many|adj
batteri|batterio|bacteria|n m pl
cureranno|curare|will cure|v fut 3pl
nucleo|nucleo|nucleus|n m
`,CX8_=`
analizzano|analizzare|analyse; test|v pres 3p
analizzare|analizzare|to analyse; to test|v inf
bassi|basso|short; low|adj m pl
correggerlo|correggere|to correct it|v inf + pron
decidono|decidere|they decide|v pres 3p
dilemma|dilemma|dilemma|n m
diverso|diverso|different|adj m
fecondazione|fecondazione|fertilisation|n f
gemelle|gemella|twin girls|n f pl
giusta|giusto|right; fair|adj f
governi|governo|governments|n m pl
libera|libero|free|adj f
lieve|lieve|mild|adj
limite|limite|limit; line|n m
medicinali|medicinale|medicines|n m pl
memoria|memoria|memory|n f
mortale|mortale|deadly|adj
ognuno|ognuno|everyone; each person|pron
opinione|opinione|opinion|n f
permetti|permettere|you allow|v pres 2s
popolazione|popolazione|population|n f
possibilità|possibilità|chance; possibility|n f
riguarda|riguardare|concerns; affects|v pres 3s
rischio|rischio|risk|n m
sani|sano|healthy|adj m pl
scelgono|scegliere|they choose|v pres 3p
soluzione|soluzione|solution|n f
sugli|su|on the (sugli = su + gli)|prep
tagliarlo|tagliare|to cut it|v inf + pron
test|test|test|n m
testato|testare|tested|v pp
vitro|vitro|(in vitro = in a lab dish)|n m
votare|votare|to vote|v inf
voti|votare|you vote|v pres 2s
voto|voto|vote|n m
`,CX7_=`
altezza|altezza|height|n f
bravi|bravo|good; skilled|adj m pl
catalogo|catalogo|catalogue|n m
colore|colore|colour|n m
contano|contare|matter; count|v pres 3p
correggerla|correggere|to correct it|v inf + pron
dallo|da|from the (dallo = da + lo)|prep
decidi|decidere|you decide|v pres 2s
dipendono|dipendere|depend|v pres 3p
duemiladiciotto|duemiladiciotto|two thousand and eighteen|num
embrioni|embrione|embryos|n m pl
fantascienza|fantascienza|science fiction|n f
futura|futuro|future|adj f
futuro|futuro|future|adj m
gemella|gemella|twin girl|n f
geni|gene|genes|n m pl
granello|granello|grain|n m
grave|grave|serious|adj
informati|informato|informed|adj m pl
matematica|matematica|maths|n f
misura|misura|measure (su misura = tailor-made)|n f
modifica|modifica|edit; change|n f
modifichi|modificare|you edit|v pres 2s
parlami|parlare|tell me; talk to me|v imp + pron
passerai|passare|you will pass|v fut 2s
passeranno|passare|they will pass|v fut 3p
passeremo|passare|we will pass|v fut 1p
passerete|passare|you (pl.) will pass|v fut 2p
passerò|passare|I will pass|v fut 1s
pelle|pelle|skin|n f
permettono|permettere|allow; permit|v pres 3p
primi|primo|first|adj m pl
proteggerli|proteggere|to protect them|v inf + pron
rimasti|rimanere|stayed; remained (sono rimasti = they were)|v pp
rischi|rischio|risks|n m pl
scegliere|scegliere|to choose|v inf
scioccati|scioccato|shocked|adj m pl
sicuro|sicuro|safe; sure|adj m
sonno|sonno|sleep|n m
spermatozoo|spermatozoo|sperm|n m
viaggerò|viaggiare|I will travel|v fut 1s
à|à|in the style of (à la carte = from a menu)|prep
dna|DNA|DNA|n m
pezzo|pezzo|piece|n m
sano|sano|healthy|adj m
volentieri|volentieri|gladly; happily|adv
succederà|succedere|will happen|v fut 3s
vietano|vietare|forbid; ban|v pres 3p
buonissima|buonissimo|very good; delicious|adj f
buonissime|buonissimo|very good; delicious|adj f pl
caro|caro|expensive; dear|adj m
descrive|descrivere|describes|v pres 3s
dimmi|dire|tell me|v imp + pron
leggera|leggero|light|adj f
penne|penna|penne (pasta shape); pens|n f pl
preparò|preparare|prepared|v pass rem
`,IG_=`
# L'era glaciale (Ice Age course) glosses
abbassato|abbassarsi|dropped, gone down|v pp
aderenti|aderente|close-fitting|adj pl
adesso|=|now|adv
adulto|=|adult|n m s
afferrava|afferrare|grabbed, seized|v impf 3s
affondava|affondare|sank|v impf 3s
africano|=|African|adj m s
ago|=|needle|n m s
allargava|allargare|was enlarging|v impf 3s
ambiente|=|habitat, environment|n m s
analisi|=|analyses|n f pl
apparse|apparire|appeared|v pp f pl
appiccicoso|=|sticky|adj m s
appoggiato|appoggiare|propped (up), leaning|v pp m s
appoggiava|appoggiare|rested, laid (against)|v impf 3s
attirato|attirare|drawn, attracted|v pp m s
attraversata|attraversare|crossed (by)|v pp f s
avventura|=|adventure|n f s
bassa|basso|low, short|adj f s
bastavano|bastare|were enough|v impf 3p
bastone|=|stick|n m s
bisonte|=|bison|n m s
bisonti|bisonte|bison (plural)|n m pl
bloccare|=|to pin down, to block|v inf
boschi|bosco|forests, woods|n m pl
bradipo|=|sloth|n m s
brea|=|tar (Spanish)|n f s
breve|=|short, brief|adj s
brr|=|brr! (it's cold)|interj
buca|=|hole, pit|n f s
buche|buca|holes, pits|n f pl
bue|=|ox|n m s
buio|=|dark, darkness|n m s
buoi|bue|oxen, cattle|n m pl
caccia|=|hunting, the hunt|n f s
cacciano|cacciare|they hunt|v pres 3p
cacciare|=|to hunt|v inf
cacciati|cacciare|hunted|v pp m pl
cacciatore|=|hunter|n m s
cacciatori|cacciatore|hunters|n m pl
cacciava|cacciare|hunted, used to hunt|v impf 3s
cacciavano|cacciare|hunted, used to hunt|v impf 3p
cadeva|cadere|fell, was falling|v impf 3s
calati|calarsi|climbed down|v pp m pl
caldi|caldo|warm|adj m pl
calore|=|heat, warmth|n m s
calotta|=|ice sheet, ice cap|n f s
calotte|calotta|ice sheets|n f pl
camminava|camminare|walked, was walking|v impf 3s
canini|canino|canine teeth|n m pl
canoe|canoa|canoes|n f pl
cantina|=|cellar|n f s
capanna|=|hut|n f s
capanne|capanna|huts|n f pl
cappotto|=|coat|n m s
cappucci|cappuccio|hoods|n m pl
caratteristica|=|feature, trait|n f s
carote|carota|carrots; (ice) cores|n f pl
cassa|=|crate, box|n f s
catrame|=|tar|n m s
centinaio|=|(about) a hundred|n m s
centomila|=|a hundred thousand|num
centoventi|=|a hundred and twenty|num
cervi|cervo|deer|n m pl
cilindri|cilindro|cylinders|n m pl
cilindro|=|cylinder|n m s
cinquemilaseicento|=|five thousand six hundred|num
clima|=|climate|n m s
coda|=|tail|n f s
colla|=|glue|n f s
collezione|=|collection|n f s
collina|=|hill|n f s
collo|=|neck|n m s
colorata|colorato|coloured|adj f s
colpire|=|to hit|v inf
colpo|=|blow, stroke|n m s
coltello|=|knife|n m s
comparsi|comparire|appeared|v pp m pl
completo|=|complete|adj m s
confermano|confermare|confirm|v pres 3p
confrontano|confrontare|compare|v pres 3p
confronto|=|comparison|n m s
conservano|conservare|preserve, keep|v pres 3p
conservata|conservare|preserved|v pp f s
conservato|conservare|preserved|v pp m s
consuma|consumare|wears down|v pres 3s
consumato|consumare|worn out|v pp m s
consumavano|consumare|wore down|v impf 3p
contadino|=|farmer|n m s
contengono|contenere|contain|v pres 3p
continenti|continente|continents|n m pl
copriva|coprire|covered|v impf 3s
corridore|=|runner|n m s
corta|corto|short|adj f s
corto|=|short|adj m s
coste|costa|coasts, coastlines|n f pl
costruisci|costruire|build!|v imp 2s
costruivano|costruire|built, were building|v impf 3p
crepa|=|crack|n f s
cresceva|crescere|grew|v impf 3s
creste|cresta|ridges|n f pl
cruna|=|eye (of a needle)|n f s
cucciolo|=|baby animal, calf|n m s
cuci|cucire|sew!|v imp 2s
cuciono|cucire|they sew|v pres 3p
cucire|=|to sew|v inf
data|=|date|n f s
date|data|dates|n f pl
delicate|delicato|delicate, fragile|adj f pl
depositi|deposito|deposits|n m pl
descritte|descrivere|described|v pp f pl
dettaglio|=|detail|n m s
diciannovemila|=|nineteen thousand|num
diciassettemila|=|seventeen thousand|num
diciottomila|=|eighteen thousand|num
dipingevano|dipingere|painted, used to paint|v impf 3p
dipingono|dipingere|they paint|v pres 3p
discusse|discusso|debated|adj f pl
divano|=|sofa|n m s
diventava|diventare|became, was becoming|v impf 3s
divideva|dividere|shared, divided|v impf 3s
elefantessa|=|female elephant|n f s
elicottero|=|helicopter|n m s
ere|era|ages, eras|n f pl
esposta|esporre|exhibited, shown|v pp f s
evaporava|evaporare|evaporated|v impf 3s
fase|=|phase|n f s
fasi|fase|phases|n f pl
fazzoletto|=|tissue, handkerchief|n m s
felini|felino|cats, felines|n m pl
felino|=|cat, feline|n m s
femmina|=|female|n f s
ferite|ferita|wounds, injuries|n f pl
fermo|=|still, not moving|adj m s
fibre|fibra|fibres|n f pl
filo|=|thread|n m s
fiumi|fiume|rivers|n m pl
focolari|focolare|hearths|n m pl
fondo|=|bottom; end|n m s
forme|forma|shapes|n f pl
fortissime|forte|very strong|adj f pl sup
fossili|fossile|fossils|n m pl
frattempo|=|meantime (nel frattempo = meanwhile)|n m s
freddi|freddo|cold|adj m pl
freddissimo|freddo|freezing cold, very cold|adj m s sup
freddolosi|freddoloso|who feel the cold|adj m pl
fuoco|=|fire|n m s
gancio|=|hook|n m s
gelata|gelato|frozen|adj f s
gelo|=|frost, freezing cold|n m s
ghiacciai|ghiacciaio|glaciers|n m pl
ghiacciaio|=|glacier|n m s
ghiaccio|=|ice|n m s
gigantesco|=|gigantic|adj m s
glaciale|=|glacial, ice (era glaciale = ice age)|adj s
glaciali|glaciale|glacial (ere glaciali = ice ages)|adj pl
gobba|=|hump|n f s
gola|=|throat|n f s
gradi|grado|degrees|n m pl
gran|grande|great, big|adj
grattugia|=|grater|n f s
gravi|grave|serious|adj pl
gravidanza|=|pregnancy|n f s
grosse|grosso|big|adj f pl
grosso|=|big, large|adj m s
grotta|=|cave|n f s
grotte|grotta|caves|n f pl
gru|=|crane|n f s
guarite|guarire|healed|v pp f pl
impermeabili|impermeabile|waterproof|adj pl
impressionante|=|striking, impressive|adj s
incisi|incidere|carved, engraved|v pp m pl
incollato|incollare|stuck|v pp m s
indebolito|indebolire|weakened|v pp m s
insegnerà|insegnare|will teach|v fut 3s
insetto|=|insect|n m s
insomma|=|in short, well|adv
intatto|=|intact|adj m s
intere|intero|whole, entire|adj f pl
isolati|isolato|isolated|adj m pl
isole|isola|islands|n f pl
laghi|lago|lakes|n m pl
lamenti|lamento|cries, moans|n m pl
lampade|lampada|lamps|n f pl
lanciare|=|to throw|v inf
lanciava|lanciare|threw (la si lanciava = you threw it)|v impf 3s
largo|=|wide|adj m s
legna|=|wood, firewood (carbone di legna = charcoal)|n f s
lenta|lento|slow|adj f s
leva|=|lever|n f s
livello|=|level|n m s
lontane|lontano|remote, far away|adj f pl
lottare|=|to fight|v inf
lottatore|=|wrestler, fighter|n m s
lunghe|lungo|long|adj f pl
lunghissimo|lungo|very long|adj m s sup
mammutizzato|=|«mammothified» (a made-up word)|adj m s
mandibola|=|jaw, jawbone|n f s
mandibole|mandibola|jawbones|n f pl
mandrie|mandria|herds|n f pl
mar|mare|sea|n m s
maschi|maschio|males|n m pl
masticare|=|to chew|v inf
media|=|average (in media = on average)|n f s
mescolavano|mescolare|mixed|v impf 3p
metro|=|metre|n m s
mettevano|mettere|put, used to put|v impf 3p
millenni|millennio|millennia, thousands of years|n m pl
minerale|=|mineral|n m s
molare|=|molar (tooth)|n m s
molari|molare|molars|n m pl
morbido|=|soft|adj m s
morso|=|bite|n m s
morta|morire|died, dead|v pp f s
morti|morire|died, dead|v pp m pl
mostro|=|monster|n m s
motoslitta|=|snowmobile|n f s
motoslitte|motoslitta|snowmobiles|n f pl
muoveva|muoversi|moved|v impf 3s
muschiati|muschiato|musk (buoi muschiati = musk oxen)|adj m pl
muschiato|=|musk (bue muschiato = musk ox)|adj m s
muschio|=|moss|n m s
n'|ne|of them (ce n'erano = there were some)|pron
nascondeva|nascondersi|hid|v impf 3s
nativi|nativo|native|adj m pl
numerosi|numeroso|numerous|adj m pl
oceani|oceano|oceans|n m pl
ocra|=|ochre|n f s
omoterio|=|Homotherium (a scimitar-toothed cat)|n m s
orecchie|orecchio|ears|n f pl
orecchio|=|ear|n m s
ospedali|ospedale|hospitals|n m pl
ossa|osso|bones|n f pl
paesaggio|=|landscape|n m s
paleontologi|paleontologo|palaeontologists|n m pl
paleontologia|=|palaeontology|n f s
paludi|palude|marshes|n f pl
parcheggio|=|car park|n m s
parecchi|parecchio|several, quite a few|det m pl
parente|=|relative|n s
partorirà|partorire|will give birth to|v fut 3s
pascolavano|pascolare|grazed|v impf 3p
pausa|=|break, pause|n f s
pelli|pelle|skins, hides|n f pl
pelliccia|=|fur (coat)|n f s
penisola|=|peninsula|n f s
pennelli|pennello|brushes|n m pl
perfettamente|=|perfectly|adv
pesava|pesare|weighed|v impf 3s
pesavano|pesare|weighed|v impf 3p
pescherecci|peschereccio|fishing boats|n m pl
pianura|=|plain|n f s
pianure|pianura|plains|n f pl
piccolissima|piccolo|tiny|adj f s sup
piccolissime|piccolo|tiny|adj f pl sup
piramide|=|pyramid|n f s
piramidi|piramide|pyramids|n f pl
polari|polare|polar|adj pl
poli|polo|poles|n m pl
polizia|=|police|n f s
polvere|=|dust|n f s
portava|portare|carried|v impf 3s
possibili|possibile|possible|adj pl
pozza|=|pool, puddle|n f s
pozze|pozza|pools|n f pl
pozzi|pozzo|holes, wells|n m pl
prato|=|meadow|n m s
precise|preciso|precise|adj f pl
predatori|predatore|predators|n m pl
prede|preda|prey|n f pl
prezioso|=|precious|adj m s
principali|principale|main|adj pl
proboscide|=|trunk|n f s
profonde|profondo|deep|adj f pl
profondi|profondo|deep|adj m pl
profondità|=|depth (in profondità = deep down)|n f
profondo|=|deep|adj m s
propulsore|=|spear-thrower|n m s
propulsori|propulsore|spear-throwers|n m pl
puntata|=|episode|n f s
punti|punto|points, places|n m pl
quarantacinquemila|=|forty-five thousand|num
quarantaduemila|=|forty-two thousand|num
quattromilacinquecento|=|four thousand five hundred|num
quell'|quello|that|det
quelli|quello|those, the ones|pron m pl
raccolte|raccogliere|collected|v pp f pl
raccontare|=|to tell|v inf
rametti|rametto|twigs|n m pl
rami|ramo|branches|n m pl
ramo|=|branch|n m s
randagi|randagio|stray|adj m pl
renna|=|reindeer|n f s
reti|rete|nets|n f pl
ricresceva|ricrescere|grew back|v impf 3s
ridotto|ridursi|shrunk|v pp m s
rimandata|rimandare|postponed|v pp f s
rinoceronte|=|rhinoceros|n m s
riparano|riparare|they repair|v pres 3p
riparavano|riparare|repaired|v impf 3p
riparo|=|shelter|n m s
riprende|riprendere|gets back|v pres 3s
riprenderlo|riprendere|to get it back|v inf + pron
rischiato|rischiare|risked (ha rischiato di = nearly)|v pp
ritirati|ritirarsi|retreated|v pp m pl
ritmo|=|rhythm|n m s
rito|=|ritual|n m s
riuscita|riuscire|managed (è riuscita a = she managed to)|v pp f s
riusciti|riuscire|managed|v pp m pl
riva|=|bank, shore|n f s
robusto|=|sturdy|adj m s
roccia|=|rock|n f s
rompe|rompersi|breaks|v pres 3s
rompersi|=|to break|v inf
rompeva|rompersi|broke|v impf 3s
rotte|rotto|broken|adj f pl
rotto|=|broken|adj m s
rovinarla|rovinare|to damage her|v inf + pron
rovinati|rovinare|damaged|v pp m pl
salire|=|to rise, to go up|v inf
saliva|salire|rose, was rising|v impf 3s
saltava|saltare|jumped|v impf 3s
scavano|scavare|dig, drill|v pres 3p
scende|scendere|comes down|v pres 3s
scendeva|scendere|fell, went down|v impf 3s
scendevano|scendere|came down|v impf 3p
scene|scena|scenes|n f pl
sceso|scendere|gone down, dropped|v pp m s
schiacciati|schiacciare|squashed|v pp m pl
sciabola|=|sabre|n f s
sciarpa|=|scarf|n f s
scientifico|=|scientific|adj m s
scioglie|sciogliersi|melts|v pres 3s
sciogliersi|=|to melt|v inf
scioglievano|sciogliersi|were melting|v impf 3p
scolpiti|scolpire|carved|v pp m pl
scomparsi|scomparire|disappeared|v pp m pl
scoperto|scoprire|found out, discovered|v pp m s
scoppiano|scoppiare|burst, pop|v pres 3p
scopriremo|scoprire|we will find out|v fut 1p
scuro|=|dark|adj m s
secco|=|dry|adj m s
seghettato|=|serrated|adj m s
seguendo|seguire|following|v ger
seguivano|seguire|followed|v impf 3p
seguono|seguire|they follow|v pres 3p
seimila|=|six thousand|num
settimane|settimana|weeks|n f pl
sguardo|=|gaze, eyes|n m s
sicura|sicuro|certain, sure|adj f s
smalto|=|enamel|n m s
smilodonte|=|Smilodon (the sabre-toothed cat)|n m s
smilodonti|smilodonte|Smilodons|n m pl
soffiandoli|soffiare|blowing them|v ger + pron
solitario|=|solitary|adj m s
sopravvissuti|sopravvivere|survived|v pp m pl
sopravvivere|=|to survive|v inf
sospettati|sospettato|suspects|n m pl
sott'|sotto|under|prep
sotterraneo|=|underground|adj m s
sottilissima|sottile|very fine|adj f s sup
sparire|=|to disappear|v inf
speciali|speciale|special|adj pl
spessa|spesso|thick|adj f s
spingeva|spingere|pushed|v impf 3s
sporgenti|sporgente|jutting out (rocce sporgenti = overhangs)|adj pl
sporgenza|=|bulge, ledge|n f s
sposta|spostare|moves, pushes aside|v pres 3s
spostare|=|to move, to push aside|v inf
spostate|spostarsi|moved, shifted|v pp f pl
spostavano|spostarsi|moved around|v impf 3p
staccato|staccarsi|split off|v pp m s
stendevano|stendere|spread|v impf 3p
steppa|=|steppe|n f s
stesse|stesso|same|adj f pl
stivali|stivale|boots|n m pl
strato|=|layer|n m s
stretto|=|close, tight|adj m s
studiandole|studiare|by studying them|v ger + pron
studiarla|studiare|to study her|v inf + pron
succedeva|succedere|happened|v impf 3s
superiori|superiore|upper|adj pl
telefonino|=|mobile phone|n m s
temperatura|=|temperature|n f s
tendini|tendine|sinews, tendons|n m pl
terre|terra|lands|n f pl
terreno|=|ground|n m s
terribili|terribile|terrible|adj pl
tetti|tetto|roofs|n m pl
tirano|tirare|pull, haul|v pres 3p
tonnellate|tonnellata|tonnes|n f pl
tori|toro|bulls|n m pl
trentina|=|about thirty|n f s
trichechi|tricheco|walruses|n m pl
tundra|=|tundra|n f s
uccellino|=|little bird|n m s
ultimi|ultimo|last|adj m pl
undicimila|=|eleven thousand|num
usarli|usare|to use them|v inf + pron
valli|valle|valleys|n f pl
vegetali|vegetale|plant|adj pl
ventimila|=|twenty thousand|num
ventiseimila|=|twenty-six thousand|num
vetrata|=|glass (carta vetrata = sandpaper)|adj f s
villaggio|=|village|n m s
zampe|zampa|legs, paws|n f pl
zanne|zanna|tusks|n f pl
zona|=|area|n f s
`,PIN_=`
# Pinocchio, chapter 1 glosses
andò|andare|went; happened (come andò che = how it happened that)|v pr 3s
maestro|=|master (craftsman's title)|n m s
falegname|=|carpenter|n m s
piangeva|piangere|cried, was crying|v impf 3s
rideva|ridere|laughed, was laughing|v impf 3s
catasta|=|woodpile|n f s
stufe|stufa|stoves|n f pl
caminetti|caminetto|fireplaces|n m pl
accendere|=|to light|v inf
riscaldare|=|to warm (up)|v inf
andasse|andare|went, happened|v cong impf 3s
capitò|capitare|turned up, ended up|v pr 3s
mastr'|maestro|Master (short form)|n m s
lustra|lustro|shiny|adj f s
paonazza|paonazzo|purplish red|adj f s
matura|maturo|ripe|adj f s
rallegrò|rallegrarsi|cheered up|v pr 3s
dandosi|darsi|giving himself|v ger
fregatina|fregata|a quick rub|n f s
contentezza|=|happiness, delight|n f s
borbottò|borbottare|muttered|v pr 3s
capitato|capitare|turned up|v pp
servirmene|servirsi + ne|to use it|v inf
tavolino|=|little table|n m s
ascia|=|axe|n f s
arrotata|arrotare|sharpened|v pp f s
levargli|levare + gli|to take off it|v inf
scorza|=|bark|n f s
digrossarlo|digrossare + lo|to rough-shape it|v inf
asciata|=|blow of the axe|n f s
col|con + il|with the|prep+art
sospeso|sospendere|hanging, raised|v pp
perchè|perché|because|conj
sentì|sentire|heard|v pr 3s
vocina|voce|little voice|n f s
raccomandandosi|raccomandarsi|pleading|v ger
picchiar|picchiare|hit|v inf
figuratevi|figurarsi|just imagine|v imp 2p
girò|girare|turned|v pr 3s
smarriti|smarrito|bewildered|adj m pl
uscita|uscire|come out|v pp f s
vide|vedere|saw|v pr 3s
guardò|guardare|looked|v pr 3s
banco|=|workbench|n m s
armadio|=|cupboard|n m s
corbello|=|wicker basket|n m s
trucioli|truciolo|wood shavings|n m pl
segatura|=|sawdust|n f s
aprì|aprire|opened|v pr 3s
uscio|=|door|n m s
occhiata|=|glance, look|n f s
dunque|=|so, then|adv
ridendo|ridere|laughing|v ger
grattandosi|grattarsi|scratching (his own)|v ger
parrucca|=|wig|n f s
son|essere|am (short for «sono»)|v pres 1s
figurata|figurarsi|imagined|v pp f s
rimettiamoci|rimettersi|let's get back (to)|v imp 1p
ripresa|riprendere|taken up again|v pp f s
tirò|tirare|brought down (a blow)|v pr 3s
solennissimo|solenne|tremendous|adj m s
ohi|=|ouch!|interj
m'|mi|me|pron
gridò|gridare|cried, shouted|v pr 3s
rammaricandosi|rammaricarsi|complaining|v ger
solita|solito|usual, same|adj f s
restò|restare|stayed, was left|v pr 3s
stucco|=|plaster|n m s
cogli|con + gli|with the|prep+art
spalancata|spalancare|wide open|v pp f s
ciondoloni|=|dangling|adv
mento|=|chin|n m s
mascherone|maschera|big carved face|n m s
riebbe|riavere|got back|v pr 3s
tremando|tremare|trembling|v ger
balbettando|balbettare|stammering|v ger
spavento|=|fright|n m s
anima|=|soul|n f s
viva|vivo|living, alive|adj f s
piangere|=|to cry|v inf
lamentarsi|=|to complain, to moan|v inf
eccolo|ecco + lo|here it is|adverb + pronoun
caminetto|=|fireplace|n m s
buttarlo|buttare + lo|to throw it|v inf
bollire|=|to boil|v inf
pentola|=|pot|n f s
fagioli|fagiolo|beans|n m pl
accomodo|accomodare|I'll fix|v pres 1s
agguantò|agguantare|grabbed|v pr 3s
tutt'|tutto|all|adj f pl
povero|=|poor|adj m s
pose|porsi|set himself (to)|v pr 3s
sbatacchiarlo|sbatacchiare + lo|to bang it about|v inf
carità|=|mercy, charity|n f s
messe|mettersi|put himself|v pr 3s
lamentasse|lamentarsi|was complaining|v cong impf 3s
aspettò|aspettare|waited|v pr 3s
nulla|=|nothing|pron
sforzandosi|sforzarsi|forcing himself|v ger
ridere|=|to laugh|v inf
arruffandosi|arruffarsi|ruffling (his own)|v ger
addosso|=|on, over (someone)|adv
provò|provarsi|tried|v pr 3s
canterellare|=|to hum|v inf
farsi|fare + si|to give himself|v inf
coraggio|=|courage|n m s
posata|posare|put down|v pp f s
pialla|=|plane (tool)|n f s
piallare|=|to plane|v inf
pulimento|=|polish|n m s
piallava|piallare|was planing|v impf 3s
smetti|smettere|stop!|v imp 2s
pizzicorino|pizzicore|tickle|n m s
cadde|cadere|fell|v pr 3s
fulminato|fulminare|struck by lightning|v pp
riaprì|riaprire|opened again|v pr 3s
pareva|parere|seemed|v impf 3s
trasfigurito|trasfigurare|transformed|v pp
turchina|turchino|deep blue|adj f s
`,IE_=`
# Le isole dell'evoluzione (Islands course) glosses
adatto|=|suited, adapted|adj m s
adulta|adulto|adult|adj f s
agitano|agitare|they wave, shake|v pres 3p
aiutarli|aiutare|to help them|v inf + pron
alghe|alga|seaweed, algae|n f pl
allungare|=|to stretch out|v inf
allungato|allungare|stretched out|v pp m s
altissima|alto|very tall|adj f s sup
altrove|=|elsewhere|adv
amori|amore|loves («la stagione degli amori» = mating season)|n m pl
antenato|=|ancestor|n m s
aquila|=|eagle|n f s
artigli|artiglio|talons, claws|n m pl
attaccate|attaccare|joined, attached|v pp f pl
attenti|attento|careful, on the lookout|adj m pl
attrezzo|=|tool|n m s
australiani|australiano|Australian|adj m pl
aye|=|aye (in «aye-aye», a nocturnal lemur)|n m s
baobab|=|baobab (tree)|n m
becchi|becco|beaks|n m pl
becco|=|beak|n m s
benissimo|bene|very well, superbly|adv sup
biologi|biologo|biologists|n m pl
bum|=|boom|interj
bussa|bussare|knocks|v pres 3s
cactus|=|cactus, cacti|n m
camaleonte|=|chameleon|n m s
camaleonti|camaleonte|chameleons|n m pl
canto|=|song|n m s
capaci|capace|able, capable|adj pl
cattura|catturare|catches|v pres 3s
centocinquanta|=|a hundred and fifty|num
centonovantamila|=|a hundred and ninety thousand|num
centosessanta|=|a hundred and sixty|num
centoundici|=|a hundred and eleven|num
cervello|=|brain|n m s
cervo|=|deer|n m s
cicogna|=|stork|n f s
cinquantun|cinquantuno|fifty-one|num
compenso|=|compensation («in compenso» = on the other hand)|n m s
conca|=|hollow, bowl (in the ground)|n f s
coniglio|=|rabbit|n m s
continente|=|continent, mainland|n m s
continuano|continuare|they go on, continue|v pres 3p
continuati|continuare|continued|v pp m pl
cormorano|=|cormorant|n m s
cova|covare|sits on (an egg), incubates|v pres 3s
crescere|=|to grow|v inf
depone|deporre|lays (an egg)|v pres 3s
deponeva|deporre|laid, used to lay (eggs)|v impf 3s
deserti|deserto|deserts|n m pl
diminuivano|diminuire|were shrinking, decreasing|v impf 3p
dito|=|finger|n m s
drago|=|dragon|n m s
eccezione|=|exception|n f s
erectus|=|erectus (in «Homo erectus», an early human species)|n
ermellini|ermellino|stoats|n m pl
esistita|esistere|existed, lived|v pp f s
esistito|esistere|existed, lived|v pp m s
evoluzione|=|evolution|n f s
floresiensis|=|of Flores (in «Homo floresiensis», the hobbit species)|n
fossa|=|fossa (a Madagascar predator); also: pit, hole|n m s
foreste|foresta|forests|n f pl
fossilizzate|fossilizzare|fossilised|v pp f pl
fragili|fragile|fragile|adj pl
fringuelli|fringuello|finches|n m pl
fringuello|=|finch|n m s
frutti|frutto|fruits (on a tree)|n m pl
galleggiando|galleggiare|floating|v ger
galleggiano|galleggiare|they float|v pres 3p
gallina|=|hen|n f s
galápago|=|tortoise (Spanish)|n m s
ghiandole|ghiandola|glands|n f pl
girasole|=|sunflower|n m s
grandissima|grande|huge, very big|adj f s sup
guscio|=|shell|n m s
iguana|=|iguana|n f s
iguane|iguana|iguanas|n f pl
immobile|=|motionless, completely still|adj s
individui|individuo|individuals|n m pl
indonesiani|indonesiano|Indonesian|adj m pl
indri|=|indri (a large lemur)|n m s
infila|infilare|pushes in, slips in|v pres 3s
ingoia|ingoiare|swallows|v pres 3s
insetti|insetto|insects|n m pl
interessante|=|interesting|adj s
isoletta|isola|little island|n f s
kiwi|=|kiwi (bird)|n m
kākāpō|=|kākāpō (a flightless New Zealand parrot)|n m
larghe|largo|wide|adj f pl
larva|=|grub, larva|n f s
larve|larva|grubs, larvae|n f pl
lemure|=|lemur|n m s
lemuri|lemure|lemurs|n m pl
lucertola|=|lizard|n f s
lunghissima|lungo|very long|adj f s sup
mammiferi|mammifero|mammals|n m pl
mammifero|=|mammal|n m s
mangusta|=|mongoose|n f s
marina|marino|marine, of the sea|adj f s
marine|marino|marine, of the sea|adj f pl
maschio|=|male|n m s
millimetri|millimetro|millimetres|n m pl
moa|=|moa (extinct giant bird)|n m
mostrato|mostrare|shown, revealed|v pp m s
muove|muoversi|moves|v pres 3s
nana|nano|dwarf, tiny (also part of the name «Brookesia nana»)|adj f s
nani|nano|dwarf|adj m pl
nano|=|dwarf|adj m s
narici|narice|nostrils|n f pl
naturalista|=|naturalist|n m s
neozelandese|=|from New Zealand|adj s
neozelandesi|neozelandese|New Zealanders|n pl
notturno|=|nocturnal|adj m s
nuota|nuotare|swims|v pres 3s
nuotando|nuotare|swimming|v ger
nuotano|nuotare|they swim|v pres 3p
oceano|=|ocean|n m s
odore|=|smell|n m s
odori|odore|smells|n m pl
olfatto|=|sense of smell|n m s
onorario|=|honorary|adj m s
orientale|=|eastern|adj s
pappagallo|=|parrot|n m s
parenti|parente|relatives|n m pl
partita|partire|set off, left|v pp f s
passati|passare|passed (through)|v pp m pl
peli|pelo|hairs|n m pl
pesano|pesare|they weigh|v pres 3p
pesare|=|to weigh|v inf
picchi|picchio|woodpeckers|n m pl
piccolissimi|piccolo|tiny|adj m pl sup
piccolissimo|piccolo|tiny|adj m s sup
piovuto|piovere|rained|v pp
pipistrelli|pipistrello|bats|n m pl
piume|piuma|feathers|n f pl
predatore|=|predator|n m s
produce|produrre|produces|v pres 3s
quarta|quarto|fourth|adj f s
raccoglievano|raccogliere|collected, used to collect|v impf 3p
rane|rana|frogs|n f pl
ratti|ratto|rats|n m pl
ratto|=|rat|n m s
rettile|=|reptile|n m s
rettili|rettile|reptiles|n m pl
ricrescere|=|to grow back|v inf
ricrescono|ricrescere|they grow back|v pres 3p
riempito|riempire|filled|v pp m s
rimu|=|rimu (a New Zealand tree)|n m
ripensato|ripensare|thought again|v pp
rosicchia|rosicchiare|gnaws|v pres 3s
salata|salato|salty («acqua salata» = salt water)|adj f s
scaldarsi|=|to warm (oneself) up|v inf
scappa|scappare|runs away|v pres 3s
scappare|=|to run away, escape|v inf
scarseggia|scarseggiare|runs short|v pres 3s
scava|scavare|digs|v pres 3s
scavare|=|to dig|v inf
scavava|scavare|was digging|v impf 3s
scheletro|=|skeleton|n m s
scimpanzé|=|chimpanzee|n m s
scomparso|scomparire|disappeared|v pp m s
secche|secco|dry|adj f pl
segnare|=|to note down, mark|v inf
segreto|=|secret|n m s
segue|seguire|follows, looks after|v pres 3s
seicento|=|six hundred|num
sella|=|saddle|n f s
sessantamila|=|sixty thousand|num
settecentomila|=|seven hundred thousand|num
sfidano|sfidarsi|challenge each other|v pres 3p
siedono|sedersi|sit down|v pres 3p
sopportano|sopportare|bear, tolerate|v pres 3p
sottili|sottile|thin, fine|adj pl
staccano|staccarsi|break away|v pres 3p
staccata|staccarsi|broken away, split off|v pp f s
staccati|staccarsi|broken away|v pp m pl
starnuto|=|sneeze|n m s
stegodonte|=|stegodon (an extinct relative of elephants)|n m s
stegodonti|stegodonte|stegodons|n m pl
strofinano|strofinare|rub|v pres 3p
struzzo|=|ostrich|n m s
successivi|successivo|following, next|adj m pl
tana|=|burrow, den|n f s
tantissime|tanto|very many|adj f pl sup
tartaruga|=|tortoise|n f s
tartarughe|tartaruga|tortoises|n f pl
teoria|=|theory|n f s
toc|=|knock (sound)|interj
tracce|traccia|traces|n f pl
trecentoventicinque|=|three hundred and twenty-five|num
tronchi|tronco|logs, trunks|n m pl
tronco|=|trunk, log|n m s
tuatara|=|tuatara (an ancient New Zealand reptile)|n m
tuffa|tuffarsi|dives|v pres 3s
uccellini|uccello|little birds|n m pl
umana|umano|human|adj f s
umide|umido|humid, damp|adj f pl
unici|unico|only|adj m pl
unite|unire|joined|v pp f pl
vederli|vedere|to see them|v inf + pron
vermi|verme|worms|n m pl
vicegovernatore|=|vice-governor|n m s
vicine|vicino|nearby|adj f pl
volando|volare|flying|v ger
volare|=|to fly|v inf
volava|volare|flew, used to fly|v impf 3s
volavano|volare|flew, used to fly|v impf 3p
vulcani|vulcano|volcanoes|n m pl
vulcaniche|vulcanico|volcanic|adj f pl
vuoti|vuoto|empty|adj m pl
zattera|=|raft|n f s
zattere|zattera|rafts|n f pl
`,AA_=`# Gli architetti del mondo animale (Animal Architects course) glosses
acciaio|=|steel|n m s
addome|=|abdomen|n m s
africana|africano|African|adj f s
africane|africano|African|adj f pl
aggiunge|aggiungere|adds|v pres 3s
allarga|allargare|stretches, widens («si allarga» = it gets bigger)|v pres 3s
allunga|allungare|stretches («si allunga» = it stretches)|v pres 3s
altoparlante|=|loudspeaker|n m s
ammucchiano|ammucchiare|they pile up|v pres 3p
antiproiettile|=|bulletproof|adj
appartamento|=|flat, apartment|n m s
appende|appendere|hangs («si appende» = he hangs himself up, clings)|v pres 3s
appesi|appendere|hanging|v pp m pl
appiccicosa|appiccicoso|sticky|adj f s
appiccicosi|appiccicoso|sticky|adj m pl
architetti|architetto|architects|n m pl
asciutto|=|dry|adj m s
attaccata|attaccare|stuck, attached|v pp f s
attacchi|attaccare|catches on, sticks («che si attacchi» = for it to catch)|v subj 3s
bacche|bacca|berries|n f pl
bicicletta|=|bicycle|n f s
buchi|buco|holes, gaps|n m pl
bussola|=|compass|n f s
camera|=|chamber, room|n f s
camere|camera|chambers, rooms|n f pl
camini|camino|chimneys|n m pl
castelli|castello|castles («castelli di sabbia» = sandcastles)|n m pl
castori|castoro|beavers|n m pl
castoro|=|beaver|n m s
chiudilo|chiudere|close it, plug it|v imp 2s + pron
cieche|cieco|blind|adj f pl
colibrì|=|hummingbird|n m
colonia|=|colony|n f s
coltivano|coltivare|they grow, farm|v pres 3p
condizionata|condizionato|conditioned («aria condizionata» = air conditioning)|adj f s
condominio|=|block of flats|n m s
contiene|contenere|contains|v pres 3s
coprono|coprire|they cover|v pres 3p
cornice|=|frame|n f s
corteccia|=|bark (of a tree)|n f s
costruendo|costruire|building|v ger
costruirà|costruire|will build|v fut 3s
costruttrici|costruttore|builders|n f pl
cresta|=|ridge, crest|n f s
crociati|crociato|cross (ragni crociati = garden spiders, with a cross on their back)|adj m pl
crociato|=|cross (ragno crociato = garden spider, with a cross on its back)|adj m s
danza|=|dance|n f s
delicato|=|delicate|adj m s
deporne|deporre|to lay (some of them)|v inf + pron
difendono|difendere|they defend|v pres 3p
diga|=|dam|n f s
direzione|=|direction|n f s
distrugge|distruggere|destroys|v pres 3s
ecologico|=|green, eco-friendly|adj m s
elastico|=|stretchy, elastic|adj m s
escrementi|escremento|droppings, dung|n m pl
esterni|esterno|outer|adj m pl
facilmente|=|easily|adv
falchetto|=|little falcon («falchetto pigmeo» = pygmy falcon)|n m s
falco|=|falcon|n m s
femmine|femmina|females|n f pl
ferma|fermare|stops|v pres 3s
ferro|=|iron|n m s
fili|filo|threads, blades (of grass)|n m pl
filiere|filiera|spinnerets|n f pl
formiche|formica|ants|n f pl
frena|frenare|brakes, slows down|v pres 3s
freschi|fresco|fresh|adj m pl
funghi|fungo|fungi, mushrooms|n m pl
gallerie|galleria|tunnels|n f pl
gela|gelare|freezes|v pres 3s
giardiniere|=|gardener («uccello giardiniere» = bowerbird)|n m s
giubbotti|giubbotto|jackets, vests («giubbotti antiproiettile» = bulletproof vests)|n m pl
goccia|=|drop|n f s
grattacielo|=|skyscraper|n m s
guglie|guglia|spires|n f pl
incredibili|incredibile|incredible|adj pl
insegnano|insegnare|they teach|v pres 3p
intreccia|intrecciare|weaves, plaits|v pres 3s
invisibile|=|invisible|adj s
ispeziona|ispezionare|inspects|v pres 3s
istruzioni|istruzione|instructions|n f pl
lapidi|lapide|gravestones|n f pl
lega|legare|ties, binds|v pres 3s
liquida|liquido|liquid|adj f s
lucide|lucido|shiny|adj f pl
magnetiche|magnetico|magnetic|adj f pl
magnetico|=|magnetic|adj m s
milleduecento|=|one thousand two hundred|num
minuscolo|=|tiny|adj m s
misurato|misurare|measured|v pp m s
mollette|molletta|clothes pegs|n f pl
mosca|=|fly|n f s
nidi|nido|nests|n m pl
nido|=|nest|n m s
nodi|nodo|knots|n m pl
occupa|occupare|takes over, occupies|v pres 3s
ognuna|ognuno|each one|pron f s
operaia|operaio|worker (termite)|n f s
operaie|operaio|workers (termites)|n f pl
orientamento|=|orientation|n m s
orto|=|vegetable garden|n m s
ospite|=|guest|n m s
palcoscenico|=|stage|n m s
pallina|=|little ball, pellet|n f s
palline|pallina|little balls, pellets|n f pl
palloni|pallone|balloons, balls|n m pl
palmate|palmato|webbed|adj f pl
palo|=|pole («palo del telefono» = telephone pole)|n m s
parità|=|equality («a parità di peso» = weight for weight)|n f
pergolati|pergolato|bowers|n m pl
pergolato|=|bower|n m s
piatta|piatto|flat|adj f s
pigmeo|=|pygmy|adj m s
plastica|=|plastic|n f s
polmone|=|lung|n m s
posteriori|posteriore|back, hind|adj pl
producono|produrre|they produce|v pres 3p
profonda|profondo|deep|adj f s
pronta|pronto|ready|adj f s
proteggere|=|to protect|v inf
punte|punta|points, spires|n f pl
raffreddano|raffreddare|cool («si raffreddano» = they cool down)|v pres 3p
raggi|raggio|radii, spokes|n m pl
ragnatele|ragnatela|spider webs, cobwebs|n f pl
ragnetti|ragnetto|tiny spiders|n m pl
ragni|ragno|spiders|n m pl
ragno|=|spider|n m s
respirare|=|to breathe|v inf
riciclano|riciclare|they recycle|v pres 3p
ricomincia|ricominciare|starts again|v pres 3s
riempita|riempire|filled («si è riempita» = it filled up, was covered)|v pp f s
rimbalza|rimbalzare|bounces|v pres 3s
rinforzalo|rinforzare|strengthen it|v imp 2s + pron
riscalda|riscaldare|warms («si riscalda» = it warms up)|v pres 3s
roditore|=|rodent|n m s
rondine|=|swallow (bird)|n f s
rotondo|=|round|adj m s
rubano|rubare|they steal|v pres 3p
ruota|=|wheel|n f s
sabbia|=|sand|n f s
salice|=|willow|n m s
sassi|sasso|stones|n m pl
satinato|=|satin («uccello giardiniere satinato» = satin bowerbird)|adj m s
savana|=|savanna|n f s
sbatte|sbattere|flaps; crashes («sbatte contro» = crashes into)|v pres 3s
scaldano|scaldare|they warm|v pres 3p
scarafaggi|scarafaggio|cockroaches|n m pl
scopre|scoprire|discovers|v pres 3s
scorta|=|store, supply|n f s
secca|secco|dry|adj f s
sentano|sentire|they sense, feel|v subj 3p
smettono|smettere|they stop|v pres 3p
smonta|smontare|takes apart|v pres 3s
socievole|=|sociable|adj s
socievoli|socievole|sociable|adj pl
sospesa|sospendere|hanging, suspended|v pp f s
spariti|sparire|disappeared|v pp m pl
spettacolo|=|show|n m s
spirale|=|spiral|n f s
spreca|sprecare|wastes|v pres 3s
strane|strano|strange|adj f pl
strappa|strappare|tears off|v pres 3s
strette|stretto|close («parenti strette» = close relatives)|adj f pl
stretti|stretto|squeezed together|adj m pl
svedese|=|Swedish|adj s
tappi|tappo|bottle tops, caps|n m pl
tela|=|web|n f s
tele|tela|webs|n f pl
tenace|=|tough|adj s
termitai|termitaio|termite mounds|n m pl
termitaio|=|termite mound|n m s
termiti|termite|termites|n f pl
tesori|tesoro|treasures|n m pl
tessitore|=|weaver (bird)|n m s
tessitori|tessitore|weavers (birds)|n m pl
tessuto|tessere|woven, spun|v pp m s
timone|=|rudder|n m s
tonnellata|=|tonne|n f s
tranquilla|tranquillo|calm|adj f s
trascina|trascinare|drags|v pres 3s
trasforma|trasformare|turns, transforms|v pres 3s
traverso|=|«di traverso» = across|adv
tubi|tubo|tubes|n m pl
vibra|vibrare|vibrates|v pres 3s
vicini|vicino|neighbours|n m pl
`,MKB_=`
accettato|accettare|accepted, agreed|v pp m s
accontentarli|accontentare|to keep them happy (accontentare + li)|v inf + pron
adrenalina|=|adrenaline|n f s
aereo|=|plane|n m s
aeroporti|aeroporto|airports|n m pl
affare|=|deal, business|n m s
aggiunto|aggiungere|added|v pp m s
aiutarla|aiutare|to help her (aiutare + la)|v inf + pron
alberghi|albergo|hotels|n m pl
albergo|=|hotel|n m s
ali|ala|wings|n f pl
allegri|allegro|cheerful, jolly|adj m pl
allegro|=|cheerful, jolly|adj m s
almeno|=|at least|adv
amata|amato|loved (la persona amata = the person you love)|adj f s
ammesso|ammettere|admitted|v pp m s
anch'|anche|also, too|adv
animati|animato|animated (cartoni animati = cartoons)|adj m pl
annuncio|=|advert, announcement|n m s
anziano|=|old, elderly|adj m s
api|ape|bees|n f pl
argentata|argentato|silver, silvery|adj f s
argento|=|silver|n m s
aria|=|air (il mal d'aria = airsickness)|n f s
arrabbiato|=|angry|adj m s
artista|=|artist|n m s
assaggia|assaggiare|tastes, tries|v pres 3s
assaggiare|=|to taste, to try|v inf
assaggiato|assaggiare|tasted, tried|v pp m s
asta|=|auction|n f s
aste|asta|auctions (casa d'aste = auction house)|n f pl
astronauta|=|astronaut|n m s
attaccato|attaccare|attached|v pp m s
atterrato|atterrare|landed|v pp m s
attesa|=|wait, waiting|n f s
attrice|=|actress|n f s
austriaci|austriaco|Austrian|adj m pl
austriaco|=|Austrian|adj m s
babbo|=|dad (Babbo Natale = Father Christmas)|n m s
bacio|=|kiss; Bacio, a chocolate from Perugia|n m s
barba|=|beard|n f s
basilica|=|basilica, large church|n f s
bastato|bastare|been enough|v pp m s
biberon|=|baby bottle(s)|n m
bigliettini|bigliettino|little notes|n m pl
bigliettino|=|little note, little card|n m s
birkin|Birkin|Birkin (a name; the Hermès bag)|propn
bisogna|bisognare|it's necessary, you have to|v pres 3s impers
bisognava|bisognare|it was necessary, you had to|v impf 3s impers
bollicine|bollicina|bubbles, fizz|n f pl
bordo|=|edge, trim|n m s
borse|borsa|bags, handbags|n f pl
bottiglia|=|bottle|n f s
bottiglie|bottiglia|bottles|n f pl
buonissimi|buono|delicious, very good|adj m pl sup
burro|=|butter|n m s
buttavano|buttare|(they) threw (buttare via = to throw away)|v impf 3p
cade|cadere|falls|v pres 3s
caduto|cadere|fallen, fell|v pp m s
calde|caldo|hot, warm|adj f pl
camino|=|fireplace, chimney|n m s
camionisti|camionista|truck drivers|n m pl
canguro|=|kangaroo|n m s
canta|cantare|sings|v pres 3s
cantano|cantare|sing|v pres 3p
cantante|=|singer|n f s
cappelliera|=|overhead locker (on a plane)|n f s
cappuccino|=|cappuccino|n m s
capsula|=|capsule|n f s
caramelle|caramella|sweets, candies|n f pl
cartelloni|cartellone|billboards|n m pl
cartoleria|=|stationery shop|n f s
cartoline|cartolina|postcards|n f pl
cartoni|cartone|cartoons (cartoni animati); cardboard|n m pl
casse|cassa|cases, crates|n f pl
cattivi|cattivo|naughty, bad|adj m pl
centotrent'|centotrenta|a hundred and thirty|num
cereali|cereale|cereals, breakfast cereal|n m pl
certi|certo|some, certain|adj m pl
cesto|=|basket|n m s
chiesa|=|church|n f s
cioccolata|=|hot chocolate (the drink)|n f s
cioccolatini|cioccolatino|chocolates|n m pl
cioccolatino|=|chocolate (a single sweet)|n m s
cioccolato|=|chocolate|n m s
collezionista|=|collector|n m s
collezionisti|collezionista|collectors|n m pl
commesso|=|sales assistant|n m s
commissioni|commissione|fees, commission|n f pl
comoda|comodo|comfortable, handy|adj f s
compagno|=|partner, companion|n m s
comparso|comparire|appeared|v pp m s
comprarla|comprare|to buy it (comprare + la)|v inf + pron
comprarne|comprare|to buy one (comprare + ne)|v inf + pron
consumata|consumato|worn|adj f s
convinto|convincere|persuaded, convinced|v pp m s
corn|corn|corn (corn flakes, English)|n
corridoio|=|aisle, corridor|n m s
cortesia|=|courtesy, politeness|n f s
cotto|cuocere|cooked|v pp m s
creata|creare|created|v pp f s
cristianesimo|=|Christianity|n m s
croccanti|croccante|crunchy|adj pl
crollavano|crollare|collapsed, were collapsing|v impf 3p
cuce|cucire|sews|v pres 3s
dedicata|dedicato|dedicated|adj f s
deltaplano|=|hang-gliding; hang-glider|n m s
dentifrici|dentifricio|toothpastes|n m pl
deserto|=|desert|n m s
desiderata|desiderato|wanted, desired|adj f s
desideriamo|desiderare|we want, we desire|v pres 1p
difficilissimo|difficile|extremely difficult|adj m s sup
digerire|=|to digest|v inf
dipingerlo|dipingere|to paint him (dipingere + lo)|v inf + pron
dipinti|dipingere|painted|v pp m pl
diretta|=|live broadcast (in diretta = live)|n f s
direttore|=|director, manager|n m s
dirigeva|dirigere|ran, managed|v impf 3s
discute|discutere|argues, discusses|v pres 3s
disegnatore|=|illustrator, cartoonist|n m s
disegnava|disegnare|drew|v impf 3s
distruggeva|distruggere|destroyed, was wearing out|v impf 3s
dolcissima|dolce|very sweet|adj f s sup
doppio|=|double|n m s
dottor|dottore|Doctor (before a name)|n m s
droghiere|=|grocer|n m s
durata|durare|lasted|v pp f s
elfo|=|elf|n m s
elio|=|helium|n m s
energia|=|energy|n f s
esisteva|esistere|existed|v impf 3s
esperienze|esperienza|experiences|n f pl
esther|Esther|Esther (a name)|propn
europei|europeo|Europeans; European|n m pl
fabbrica|=|factory|n f s
faccia|=|face|n f s
famosissima|famoso|very famous|adj f s sup
fantastici|fantastico|fantastic, great|adj m pl
farmacista|=|pharmacist|n m s
fascio|=|bundle, sheaf|n m s
felix|Felix|Felix (a name)|propn
feste|festa|parties; holidays|n f pl
fiato|=|breath (trattenere il fiato = to hold your breath)|n m s
fidanzato|=|boyfriend, fiancé|n m s
finale|=|final|adj s
finalmente|=|at last, finally|adv
finimenti|finimento|harnesses (for horses)|n m pl
fiocchi|fiocco|flakes|n m pl
flakes|flakes|flakes (corn flakes, English)|n
fondato|fondare|founded|v pp m s
forno|=|oven|n m s
fortissimo|forte|very strong|adj m s sup
foulard|=|silk scarf|n m
frigorifero|=|fridge|n m s
fritte|fritto|fried|adj f pl
funzionerà|funzionare|will work|v fut 3s
furba|furbo|clever, crafty|adj f s
furbo|=|clever, crafty|adj m s
furioso|=|furious|adj m s
fuso|=|time zone (il fuso orario)|n m s
gara|=|contest, competition|n f s
gentilezza|=|kindness, politeness|n f s
ghiacciata|ghiacciato|ice-cold|adj f s
giapponesi|giapponese|Japanese (people)|n m pl
ginnastica|=|exercise, gymnastics|n f s
giornalisti|giornalista|journalists|n m pl
giornate|giornata|days|n f pl
giudice|=|judge|n m s
glassati|glassato|glazed, frosted|adj m pl
gnu|=|gnu, wildebeest|n m s
grafico|=|graphic designer|n m s
grassottello|grasso|chubby|adj m s
gratis|=|for free|adv
guance|guancia|cheeks|n f pl
guariti|guarire|healed, cured|v pp m pl
gusti|gusto|tastes|n m pl
hermès|Hermès|Hermès (French luxury company)|propn
industria|=|industry|n f s
iniziali|iniziale|initials|n f pl
innamorati|innamorato|lovers, people in love|n m pl
intera|intero|whole|adj f s
intero|=|whole, entire|adj m s
inventa|inventare|invents|v pres 3s
inventano|inventare|invent|v pres 3p
inventata|inventare|invented|v pp f s
investimento|=|investment|n m s
ironico|=|ironic, tongue-in-cheek|adj m s
irregolare|=|irregular|adj s
ispirata|ispirato|inspired|adj f s
jane|Jane|Jane (a name)|propn
john|John|John (a name)|propn
lamenta|lamentarsi|complains (si lamenta)|v pres 3s
lascia|lasciare|leaves|v pres 3s
lattina|=|can (of drink)|n f s
lattine|lattina|cans|n f pl
leggeri|leggero|light|adj m pl
letteratura|=|literature|n f s
liste|lista|lists (liste d'attesa = waiting lists)|n f pl
locale|=|local|adj s
logo|=|logo|n m s
lontanissima|lontano|very far away|adj f s sup
lou|Lou|Lou (a name)|propn
lucida|lucidare|polishes|v pres 3s
luisa|Luisa|Luisa (a name)|propn
lunghissime|lungo|very long|adj f pl sup
magazzini|magazzino|stores (grandi magazzini = department stores)|n m pl
magri|magro|thin|adj m pl
magro|=|thin|adj m s
manager|=|manager|n m
manici|manico|handles|n m pl
marshmallow|=|marshmallow(s)|n m
martire|=|martyr|n m s
mascotte|=|mascot(s)|n f
mateschitz|Mateschitz|Mateschitz (surname)|propn
mazzi|mazzo|bunches|n m pl
mescolati|mescolare|mixed|v pp m pl
minore|=|younger|adj s comp
miracoli|miracolo|miracles|n m pl
mostra|mostrare|shows, shows off|v pres 3s
mostrano|mostrare|show, show off|v pres 3p
naturalmente|=|of course, naturally|adv
nocciola|=|hazelnut|n f s
notato|notare|noticed|v pp m s
novità|=|something new, novelty|n f
occasione|=|chance, opportunity|n f s
occhiolino|=|wink (fare l'occhiolino = to wink)|n m s
offerta|=|offer, bid|n f s
offerte|offerta|offers, bids|n f pl
oggetto|=|object|n m s
ombra|=|shadow, shade|n f s
online|=|online|adv
orario|=|time (il fuso orario = time difference)|adj m s
ordinare|=|to order|v inf
organizzava|organizzare|organised|v impf 3s
orgogliose|orgoglioso|proud|adj f pl
ormai|=|by now, by then|adv
paglia|=|straw|n f s
pallone|=|balloon; ball|n m s
panini|panino|sandwiches, rolls|n m pl
papà|=|dad|n m
paracadutismo|=|skydiving|n m s
paracadutista|=|skydiver, parachutist|n m s
partenza|=|start, departure (prezzo di partenza = starting price)|n f s
passato|passare|put through, passed|v pp m s
passava|passare|spent (time)|v impf 3s
pasticceria|=|cake shop, confectioner's|n f s
pedana|=|ramp, platform|n f s
pensione|=|retirement (in pensione = retired)|n f s
perfetta|perfetto|perfect|adj f s
permessi|permesso|permits, permissions|n m pl
personaggi|personaggio|characters|n m pl
pesante|=|heavy|adj s
pesci|pesce|fish (pesce d'aprile = April Fool)|n m pl
pezzetti|pezzetto|little pieces, bits|n m pl
pianoforte|=|piano|n m s
pianoforti|pianoforte|pianos|n m pl
pipa|=|pipe (for smoking)|n f s
pizzi|pizzo|lace|n m pl
pizzo|=|lace|n m s
poeti|poeta|poets|n m pl
pratica|pratico|practical|adj f s
precedente|=|previous|adj s
preparazione|=|preparation|n f s
proprietaria|=|owner (woman)|n f s
pubblicitari|pubblicitario|advertising people, ad men|n m pl
pubblicitaria|pubblicitario|advertising (agenzia pubblicitaria = ad agency)|adj f s
raccogliere|=|to pick up, to gather|v inf
raccolta|raccolto|gathered (chiamare a raccolta = to gather together); picked up|v pp f s
ricambiano|ricambiare|return the favour, give back|v pres 3p
riceveva|ricevere|received, got|v impf 3s
ride|ridere|laughs|v pres 3s
riesce|riuscire|manages, succeeds|v pres 3s
riletto|rileggere|reread|v pp m s
ripreso|riprendere|taken up again|v pp m s
risate|risata|laughs, laughter|n f pl
risponde|rispondere|answers|v pres 3s
riunioni|riunione|meetings|n f pl
rovinata|rovinato|damaged, worn out|adj f s
ruggiva|ruggire|roared|v impf 3s
rughe|ruga|wrinkles|n f pl
rullo|=|roller|n m s
sacchetto|=|small bag, paper bag|n m s
sacco|=|sack (un sacco di = lots of)|n m s
sala|=|room, hall|n f s
salito|salire|risen, gone up|v pp m s
salta|saltare|jumps|v pres 3s
saltano|saltare|jump|v pres 3p
salto|=|jump, leap|n m s
saluta|salutare|waves, says goodbye|v pres 3s
salutato|salutare|waved, said goodbye|v pp m s
santi|santo|saints|n m pl
santo|=|saint|n m s
sapore|=|taste, flavour|n m s
scambiarsi|scambiare|to exchange (with each other)|v inf refl
scatola|=|box|n f s
scatole|scatola|boxes|n f pl
sceglievano|scegliere|chose, used to choose|v impf 3p
scendere|=|to go down, to come down|v inf
sci|=|skis; skiing|n m pl
sciatori|sciatore|skiers|n m pl
scimmie|scimmia|monkeys|n f pl
scoprirlo|scoprire|to find it out (scoprire + lo)|v inf + pron
seduto|sedere|sitting, seated|v pp m s
seguito|seguire|followed, watched|v pp m s
selle|sella|saddles|n f pl
seria|serio|serious|adj f s
serio|=|serious|adj m s
serviti|servire|served|v pp m pl
severo|=|stern, strict|adj m s
sfacciato|=|cheeky, brazen|adj m s
sfoglia|=|sheet (of dough)|n f s
slitta|=|sleigh|n f s
snowboard|=|snowboarding; snowboard|n m
soci|socio|partners (in a business)|n m pl
sorpresa|=|surprise|n f s
sorridenti|sorridente|smiling|adj pl
sparivano|sparire|disappeared, vanished|v impf 3p
spazzatura|=|rubbish, trash|n f s
spettavano|spettare|were due, were owed|v impf 3p
sponsorizzava|sponsorizzare|sponsored|v impf 3s
spot|=|TV advert(s)|n m
squadre|squadra|teams|n f pl
squillare|=|to ring|v inf
stadio|=|stadium|n m s
stampate|stampato|printed|adj f pl
stelle|stella|stars|n f pl
stile|=|style|n m s
strana|strano|strange|adj f s
strisce|striscia|stripes (a stelle e strisce = stars and stripes)|n f pl
sundblom|Sundblom|Sundblom (surname)|propn
svuota|svuotare|empties, raids|v pres 3s
tagliaunghie|=|nail clipper|n m
tanta|tanto|a lot of, lots of|adj f s
telefoni|telefono|phones|n m pl
thailandese|=|Thai|adj s
tigre|=|tiger|n f s
timbro|=|stamp|n m s
tirata|tirare|pulled|v pp f s
toglie|togliere|takes away, removes|v pres 3s
tolto|togliere|taken away, removed|v pp m s
toro|=|bull|n m s
tostano|tostare|toast|v pres 3p
tostati|tostare|toasted|v pp m pl
tradurlo|tradurre|to translate it (tradurre + lo)|v inf + pron
trattiene|trattenere|holds (trattenere il fiato = to hold your breath)|v pres 3s
trent'|trenta|thirty|num
tribunale|=|court (of law)|n m s
triplo|=|triple|n m s
trovati|trovare|found|v pp m pl
tuta|=|suit, overalls|n f s
uccello|=|bird|n m s
uova|uovo|eggs|n f pl
vale|valere|is worth|v pres 3s
valere|=|to be worth|v inf
vecchi|vecchio|old|adj m pl
vecchia|vecchio|old|adj f s
vecchietto|vecchio|little old man|n m s
venderli|vendere|to sell them (vendere + li)|v inf + pron
venditore|=|salesman, seller|n m s
vera|vero|real, true|adj f s
vescovo|=|bishop|n m s
vetrine|vetrina|shop windows|n f pl
volante|=|flying (macchina volante = flying machine)|adj s
vuoto|=|void, empty space|n m s
will|Will|Will (a name)|propn
red|Red|Red (in Red Bull, a name)|propn
razzo|=|rocket|n m s
record|=|record|n m
regalare|=|to give (as a present)|v inf
regalate|regalare|give (as a present)!|v imp 2p
regalava|regalare|gave away|v impf 3s
regali|regalo|presents, gifts|n m pl
renderli|rendere|to make them (rendere + li)|v inf + pron
renne|renna|reindeer|n f pl
`,L_=[MK_,PV_,C_,S_,A_,N_,T_,CX3_,CX4_,CX5_,CX6_,CX7_,CX8_,CX9_,CX10_,MKB_,IG_,PIN_,IE_,AA_];
var ZP=ie(`
danza|=|dance|noun|feminine singular|
notizia|=|piece of news|noun|feminine singular|\xABle notizie\xBB = the news
eco|=|echo|noun|feminine singular|plural \xABgli echi\xBB (masculine)
fiamma|=|flame|noun|feminine singular|
filo|=|thread|noun|masculine singular|
lontana|lontano|distant, far away|adjective|feminine singular|
memoria|=|memory|noun|feminine singular|
respiro|=|breath|noun|masculine singular|
sangue|=|blood|noun|masculine singular|
segreta|segreto|secret|adjective|feminine singular|
esercizi|esercizio|exercises|noun|masculine plural|
sconfitta|sconfiggere|defeated|verb|past participle, feminine|\xAB\xE8 sconfitta\xBB = is defeated
ottimo|=|excellent|adjective|masculine singular|
abbiamo|avere|we have|verb|presente, 1st person plural|\xABce l'abbiamo fatta\xBB = we did it
fatta|fare|done, made|verb|past participle, feminine|\xABce l'abbiamo fatta\xBB = we did it
accarezzarlo|accarezzare + lo|stroke it|verb + pronoun|infinitive|
morde|mordere|bites|verb|presente, 3rd person singular|
piacere|=|nice to meet you|interjection||literally \xABpleasure\xBB
posso|potere|can I|verb|presente, 1st person singular|
sconfiggi|sconfiggere|defeat|verb|imperative, tu|
sconfiggere|=|to defeat|verb|infinitive|
siete|essere|you are (plural)|verb|presente, 2nd person plural|
dov'|dove|where|adverb||\xABdov'\xE8\xBB = where is
colpa|=|fault|noun|feminine singular|\xAB\xE8 colpa di\u2026\xBB = it's \u2026's fault
ferma|fermare|stops|verb|presente, 3rd person singular|
cuore|=|heart|noun|masculine singular|
mandato|mandare|sent|verb|past participle|\xABha mandato\xBB = has sent
avvelenato|avvelenare|poisoned|verb|past participle|\xABha avvelenato\xBB = has poisoned
fiumi|fiume|rivers|noun|masculine plural|
potr\xE0|potere|will be able to|verb|futuro, 3rd person singular|
bere|=|to drink|verb|infinitive|
veleno|=|poison|noun|masculine singular|
addormentato|addormentare|put to sleep|verb|past participle|\xABha addormentato\xBB = has put to sleep
rester\xE0|restare|will be left, will stay|verb|futuro, 3rd person singular|
continente|=|continent|noun|masculine singular|
magico|=|magic, magical|adjective|masculine singular|
magica|magico|magic|adjective|feminine singular|
ovest|=|west|noun||\xABa ovest\xBB = in the west
est|=|east|noun||\xABa est\xBB = in the east
sud|=|south|noun||\xABa sud\xBB = in the south
nord|=|north|noun||\xABa nord\xBB = in the north
monti|monte|mountains|noun|masculine plural|
neri|nero|black|adjective|masculine plural|
nero|=|black|adjective|masculine singular|
nera|nero|black|adjective|feminine singular|
lune|luna|moons|noun|feminine plural|
luna|=|moon|noun|feminine singular|
bianchi|bianco|white|adjective|masculine plural|
bianco|=|white|adjective|masculine singular|
regno|=|kingdom|noun|masculine singular|
regni|regno|kingdoms|noun|masculine plural|
amano|amare|love|verb|presente, 3rd person plural|
amare|=|to love|verb|infinitive|
musica|=|music|noun|feminine singular|
aquila|=|eagle|noun|feminine singular|
bandiera|=|flag|noun|feminine singular|
rossa|rosso|red|adjective|feminine singular|
rossi|rosso|red|adjective|masculine plural|
rosso|=|red|adjective|masculine singular|
villaggio|=|village|noun|masculine singular|
blu|=|blue|adjective|invariable|
porto|=|harbour, port|noun|masculine singular|
libero|=|free|adjective|masculine singular|
libera|libero|free|adjective|feminine singular|
drago|=|dragon|noun|masculine singular|
draghi|drago|dragons|noun|masculine plural|
ali|ala|wings|noun|feminine plural|
coda|=|tail|noun|feminine singular|
topo|=|mouse|noun|masculine singular|
timido|=|shy|adjective|masculine singular|
timida|timido|shy|adjective|feminine singular|
mangia|mangiare|eats|verb|presente, 3rd person singular|
sputa|sputare|spits, breathes (fire)|verb|presente, 3rd person singular|
sputare|=|to spit, to breathe (fire)|verb|infinitive|
fuoco|=|fire|noun|masculine singular|
stelle|stella|stars|noun|feminine plural|
usare|=|to use|verb|infinitive|
accendere|=|to light, to switch on|verb|infinitive|
volare|=|to fly|verb|infinitive|
riportare|=|to bring back|verb|infinitive|\xABriportare in vita\xBB = to bring back to life
morti|morto|the dead|noun|masculine plural|
incantesimo|=|spell|noun|masculine singular|
costa|costare|costs|verb|presente, 3rd person singular|
costare|=|to cost|verb|infinitive|
ricordo|=|memory|noun|masculine singular|
verdi|verde|green|adjective|plural|
spada|=|sword|noun|feminine singular|
coraggioso|=|brave|adjective|masculine singular|
coraggiosa|coraggioso|brave|adjective|feminine singular|
proteggere|=|to protect|verb|infinitive|
buio|=|dark, darkness|noun|masculine singular|
anziano|=|old, elderly|adjective|masculine singular|
anziana|anziano|old, elderly|adjective|feminine singular|
basso|=|short|adjective|masculine singular|
bassa|basso|short|adjective|feminine singular|
castani|castano|brown (hair)|adjective|masculine plural|
azzurri|azzurro|blue, light blue|adjective|masculine plural|
azzurra|azzurro|blue, light blue|adjective|feminine singular|
corona|=|crown|noun|feminine singular|
bastone|=|staff, stick|noun|masculine singular|
furbo|=|cunning, clever|adjective|masculine singular|
furba|furbo|cunning, clever|adjective|feminine singular|
trovare|=|to find|verb|infinitive|
straniero|=|stranger|noun|masculine singular|
straniera|straniero|stranger|noun|feminine singular|
misterioso|=|mysterious|adjective|masculine singular|
misteriosa|misterioso|mysterious|adjective|feminine singular|
misteriosi|misterioso|mysterious|adjective|masculine plural|
media|medio|medium, average|adjective|feminine singular|\xABdi media altezza\xBB = of medium height
altezza|=|height|noun|feminine singular|
ricci|riccio|curly|adjective|masculine plural|
cappuccio|=|hood|noun|masculine singular|
gentile|=|kind|adjective|singular|
gentili|gentile|kind|adjective|plural|
tanto|=|so much, a long (time)|adverb||\xABtanto tempo fa\xBB = a long time ago
fondato|fondare|founded|verb|past participle|\xABha fondato\xBB = founded
scoppiata|scoppiare|broken out|verb|past participle, feminine singular|\xAB\xE8 scoppiata una guerra\xBB = a war broke out
scorso|=|last|adjective|masculine singular|\xABl'anno scorso\xBB = last year
inondazione|=|flood|noun|feminine singular|
bambina|bambino|little girl|noun|feminine singular|
scoperto|scoprire|discovered|verb|past participle|
tornata|tornare|returned|verb|past participle, feminine singular|
svegliato|svegliarsi|woken up|verb|past participle|\xABsi \xE8 svegliato\xBB = has woken up
primi|primo|first|adjective|masculine plural|
segni|segno|signs|noun|masculine plural|
segno|=|sign|noun|masculine singular|
cantano|cantare|sing|verb|presente, 3rd person plural|
sette|=|seven|number||
brucer\xE0|bruciare|will burn|verb|futuro, 3rd person singular|
niente|=|nothing|pronoun||\xABnessuno fa niente\xBB = nobody does anything
cadr\xE0|cadere|will fall|verb|futuro, 3rd person singular|
cadere|=|to fall|verb|infinitive|
fermare|=|to stop|verb|infinitive|
scopre|scoprire|discovers|verb|presente, 3rd person singular|
decide|decidere|decides|verb|presente, 3rd person singular|
decidi|decidere|you decide|verb|presente / imperativo, 2nd person singular|
partire|=|to leave, to set off|verb|infinitive|
incontro|=|meeting|noun|masculine singular|
aspettavo|aspettare|I was waiting for|verb|imperfetto, 1st person singular|
prova|=|trial, test|noun|feminine singular|
improvviso|=|sudden|adjective|masculine singular|\xABall'improvviso\xBB = suddenly
salva|salvare|saves|verb|presente, 3rd person singular|
mite|=|mild|adjective|singular|
ombra|=|shadow|noun|feminine singular|
ombre|ombra|shadows|noun|feminine plural|
sparite|sparire|disappeared|verb|past participle, feminine plural|
piena|pieno|full|adjective|feminine singular|\xABluna piena\xBB = full moon
sorger\xE0|sorgere|will rise|verb|futuro, 3rd person singular|
chiave|=|key|noun|feminine singular|
argento|=|silver|noun|masculine singular|\xABd'argento\xBB = (made of) silver
eroina|eroe|heroine|noun|feminine singular|
aiuta|aiutare|helps|verb|presente, 3rd person singular|
sola|solo|alone|adjective|feminine singular|
persona|=|person|noun|feminine singular|
seguimi|seguire + mi|follow me|verb|imperativo, 2nd person singular + pronoun|
conosco|conoscere|I know|verb|presente, 1st person singular|
arcipelago|=|archipelago|noun|masculine singular|
selvaggio|=|wild|adjective|masculine singular|
saggi|saggio|wise people|noun|masculine plural|\xABun consiglio di saggi\xBB = a council of wise people
saggio|=|wise|adjective|masculine singular|
saggia|saggio|wise|adjective|feminine singular|
castello|=|castle|noun|masculine singular|
gatto|=|cat|noun|masculine singular|
serpente|=|snake|noun|masculine singular|
pipistrello|=|bat|noun|masculine singular|
cane|=|dog|noun|masculine singular|
feroce|=|fierce|adjective|singular|
invisibile|=|invisible|adjective|singular|
cambiare|=|to change|verb|infinitive|
passato|=|past|noun|masculine singular|\xABil passato prossimo\xBB = the Italian perfect tense
devi|dovere|you must, you have to|verb|presente, 2nd person singular|
dormire|=|to sleep|verb|infinitive|
intero|=|whole, entire|adjective|masculine singular|
biondi|biondo|blond|adjective|masculine plural|
grigi|grigio|grey|adjective|masculine plural|
mago|=|wizard|noun|masculine singular|
maga|mago|sorceress, witch|noun|feminine singular|
scoprire|=|to discover|verb|infinitive|
verit\xE0|=|truth|noun|feminine, invariable|
restare|=|to stay, to be left|verb|infinitive|
figlia|figlio|daughter|noun|feminine singular|
tempesta|=|storm|noun|feminine singular|
nata|nascere|born|verb|past participle, feminine singular|\xAB\xE8 nata\xBB = she was born
marcia|=|march|noun|feminine singular|\xABin marcia\xBB = on the march
sentono|sentire|hear|verb|presente, 3rd person plural|\xABsi sentono voci\xBB = voices can be heard
voci|voce|voices|noun|feminine plural|
strane|strano|strange|adjective|feminine plural|
conquister\xE0|conquistare|will conquer|verb|futuro, 3rd person singular|
amica|amico|friend|noun|feminine singular|
fedele|=|faithful, loyal|adjective|singular|
attraversano|attraversare|cross|verb|presente, 3rd person plural|
attraversa|attraversare|crosses|verb|presente, 3rd person singular|
fidarti|fidarsi|to trust|verb|infinitive + ti|\xABnon fidarti di nessuno\xBB = don't trust anyone
riesce|riuscire|manages|verb|presente, 3rd person singular|\xABriesce a scappare\xBB = manages to escape
scappare|=|to escape, to run away|verb|infinitive|
pericoloso|=|dangerous|adjective|masculine singular|
foresta|=|forest|noun|feminine singular|
deserto|=|desert|noun|masculine singular|
sussurri|sussurro|whispers|noun|masculine plural|
albero|=|tree|noun|masculine singular|
alberi|albero|trees|noun|masculine plural|
torre|=|tower|noun|feminine singular|
gufo|=|owl|noun|masculine singular|
cavallo|=|horse|noun|masculine singular|
cavalli|cavallo|horses|noun|masculine plural|
scorpione|=|scorpion|noun|masculine singular|
curioso|=|curious|adjective|masculine singular|
curiosa|curioso|curious|adjective|feminine singular|
tutte|tutto|all|adjective|feminine plural|
canto|=|song, singing|noun|masculine singular|
guarire|=|to heal|verb|infinitive|
innamorare|=|to make (someone) fall in love|verb|infinitive|\xABfar innamorare qualcuno\xBB = to make someone fall in love
lascia|lasciare|leaves|verb|presente, 3rd person singular|
po'|poco|a little|adverb||short for \xABpoco\xBB: \xABun po'\xBB = a bit
dorati|dorato|golden|adjective|masculine plural|
dorato|=|golden|adjective|masculine singular|
dorata|dorato|golden|adjective|feminine singular|
elmo|=|helmet|noun|masculine singular|
pescatori|pescatore|fishermen|noun|masculine plural|
terra|=|land, earth, ground|noun|feminine singular|
terre|terra|lands|noun|feminine plural|
terremoto|=|earthquake|noun|masculine singular|
monaca|=|nun|noun|feminine singular|
cominciato|cominciare|begun|verb|past participle|\xAB\xE8 cominciato\xBB = has begun
inverno|=|winter|noun|masculine singular|
ghiaccio|=|ice|noun|masculine singular|
coprir\xE0|coprire|will cover|verb|futuro, 3rd person singular|
patto|=|deal, pact|noun|masculine singular|
ventoso|=|windy|adjective|masculine singular|
tranquillo|=|peaceful, calm|adjective|masculine singular|
palude|=|marsh|noun|feminine singular|
viola|=|purple|adjective|invariable|
lupo|=|wolf|noun|masculine singular|
lucertola|=|lizard|noun|feminine singular|
farfalla|=|butterfly|noun|feminine singular|
pigra|pigro|lazy|adjective|feminine singular|
pigro|=|lazy|adjective|masculine singular|
sogni|sogno|dreams|noun|masculine plural|
sogno|=|dream|noun|masculine singular|
addormentare|=|to send to sleep|verb|infinitive|\xABfa addormentare tutti\xBB = sends everyone to sleep
dieci|=|ten|number||
pioggia|=|rain|noun|feminine singular|
capello|=|(a single) hair|noun|masculine singular|
maschera|=|mask|noun|feminine singular|
orgogliosa|orgoglioso|proud|adjective|feminine singular|
orgoglioso|=|proud|adjective|masculine singular|
vendicarsi|=|to take revenge|verb|infinitive, reflexive|
ragni|ragno|spiders|noun|masculine plural|
ladro|=|thief|noun|masculine singular|
impazzita|impazzire|gone mad|verb|past participle, feminine singular|
trema|tremare|shakes, trembles|verb|presente, 3rd person singular|
sparir\xE0|sparire|will disappear|verb|futuro, 3rd person singular|
piuma|=|feather|noun|feminine singular|
fenice|=|phoenix|noun|feminine singular|
caccia|cacciare|hunts|verb|presente, 3rd person singular|
tornare|=|to go back, to return|verb|infinitive|\xABtornare indietro\xBB = to turn back
piovoso|=|rainy|adjective|masculine singular|
ghiacciaio|=|glacier|noun|masculine singular|
grotta|=|cave|noun|feminine singular|
nere|nero|black|adjective|feminine plural|
rosse|rosso|red|adjective|feminine plural|
bianche|bianco|white|adjective|feminine plural|
azzurre|azzurro|blue|adjective|feminine plural|
dorate|dorato|golden|adjective|feminine plural|
antiche|antico|ancient|adjective|feminine plural|
profonde|profondo|deep|adjective|feminine plural|
silenziose|silenzioso|silent|adjective|feminine plural|
perdute|perduto|lost|adjective|feminine plural|
stregate|stregato|bewitched|adjective|feminine plural|
gelate|gelato|frozen|adjective|feminine plural|
cime|cima|peaks, mountain tops|noun|feminine plural|
ghiacciate|ghiacciato|icy, frozen|adjective|feminine plural|
selva|=|great forest, wild wood|noun|feminine singular|
sulle|su + le|on the|preposition + article||
foreste|foresta|forests|noun|feminine plural|
laghi|lago|lakes|noun|masculine plural|
portali|portale|portals|noun|masculine plural|
castelli|castello|castles|noun|masculine plural|
navi|nave|ships|noun|feminine plural|
stella|=|star|noun|feminine singular|
radici|radice|roots|noun|feminine plural|
metti|mettere|you put|verb|presente, 2nd person singular|
piene|pieno|full|adjective|feminine plural|
forza|=|strength, force|noun|feminine singular|
frastagliate|frastagliato|jagged|adjective|feminine plural|
coste|costa|coasts|noun|feminine plural|
punte|punta|points, headlands|noun|feminine plural|
baie|baia|bays|noun|feminine plural|
innevate|innevato|snowy, snow-capped|adjective|feminine plural|
prato|=|meadow|noun|masculine singular|
cristalli|cristallo|crystals|noun|masculine plural|
magici|magico|magic|adjective|masculine plural|
portale|=|portal, gateway|noun|masculine singular|
cerchio|=|circle|noun|masculine singular|
ossa|osso|bones|noun|feminine plural|irregular: \xABl'osso\xBB, \xABle ossa\xBB
funghi|fungo|mushrooms|noun|masculine plural|
giganti|gigante|giant|adjective|plural|
fortezza|=|fortress|noun|feminine singular|
oscura|oscuro|dark|adjective|feminine singular|
osservatorio|=|observatory|noun|masculine singular|
nave|=|ship|noun|feminine singular|
gabbiano|=|seagull|noun|masculine singular|
sirena|=|mermaid|noun|feminine singular|
aurora|=|dawn|noun|feminine singular|
libeccio|=|south-west wind|noun|masculine singular|
marina|marino|of the sea|adjective|feminine singular|\xABstella marina\xBB = starfish
stregati|stregato|enchanted, bewitched|adjective|masculine plural|
silenzio|=|silence|noun|masculine singular|
spiga|=|ear (of wheat)|noun|feminine singular|\xABuna spiga di grano\xBB = an ear of wheat
leale|=|loyal|adjective|singular|
carbone|=|coal, charcoal|noun|masculine singular|
respira|respirare|breathes|verb|presente, 3rd person singular|
sott'|sotto|under|preposition||\xABsott'acqua\xBB = underwater
vera|vero|true|adjective|feminine singular|
veri|vero|real, true|adjective|masculine plural|
creature|creatura|creatures|noun|feminine plural|
creatura|=|creature|noun|feminine singular|
sabbia|=|sand|noun|feminine singular|
nascondere|=|to hide|verb|infinitive|
ferro|=|iron|noun|masculine singular|
rara|raro|rare|adjective|feminine singular|
silenzioso|=|silent, quiet|adjective|masculine singular|
silenziosa|silenzioso|silent, quiet|adjective|feminine singular|
silenziosi|silenzioso|silent, quiet|adjective|masculine plural|
proibito|=|forbidden|adjective|masculine singular|
vende|vendere|sells|verb|presente, 3rd person singular|
profondo|=|deep|adjective|masculine singular|
profonda|profondo|deep|adjective|feminine singular|
feste|festa|parties, festivals|noun|feminine plural|
vede|vedere|sees|verb|presente, 3rd person singular|
vedi|vedere|you see|verb|presente, 2nd person singular|
vedo|vedere|I see|verb|presente, 1st person singular|
generosa|generoso|generous|adjective|feminine singular|
generoso|=|generous|adjective|masculine singular|
perduta|perduto|lost|adjective|feminine singular|
perduto|=|lost|adjective|masculine singular|
corvo|=|crow|noun|masculine singular|
guarisce|guarire|heals|verb|presente, 3rd person singular|
ferite|ferita|wounds|noun|feminine plural|
ambiziosa|ambizioso|ambitious|adjective|feminine singular|
ambizioso|=|ambitious|adjective|masculine singular|
testarda|testardo|stubborn|adjective|feminine singular|
testardo|=|stubborn|adjective|masculine singular|
gelati|gelato|frozen|adjective|masculine plural|
gelato|=|frozen|adjective|masculine singular|\xABil gelato\xBB is also ice cream!
gelata|gelato|frozen|adjective|feminine singular|
stregata|stregato|bewitched|adjective|feminine singular|
stregato|=|bewitched|adjective|masculine singular|
tuo|=|your|possessive|masculine singular|
tua|tuo|your|possessive|feminine singular|
tue|tuo|your|possessive|feminine plural|
scegli|scegliere|choose|verb|imperativo, 2nd person singular|
geografia|=|geography|noun|feminine singular|
ciao|=|hi, bye|interjection||
civetta|=|little owl|noun|feminine singular|
cartografa|cartografo|map-maker, cartographer|noun|feminine singular|
mappa|=|map|noun|feminine singular|
mappe|mappa|maps|noun|feminine plural|
mondi|mondo|worlds|noun|masculine plural|
creiamo|creare|we create, let's create|verb|presente, 1st person plural|
scusi|scusare|excuse me|verb|imperativo (polite Lei)|
supermercato|=|supermarket|noun|masculine singular|
montagna|=|mountain|noun|feminine singular|
descrivi|descrivere|describe|verb|imperativo, 2nd person singular|
vuoto|=|empty|adjective|masculine singular|
adesso|=|now|adverb||
mettiamo|mettere|we put, let's put|verb|presente, 1st person plural|\xABci mettiamo\xBB = we put in it
comanda|comandare|is in charge, gives orders|verb|presente, 3rd person singular|
presente|=|present (tense)|noun|masculine singular|
plurale|=|plural|noun|masculine singular|
inventa|inventare|invent|verb|imperativo, 2nd person singular|
fantastiche|fantastico|fantasy, fantastic|adjective|feminine plural|
leggende|leggenda|legends|noun|feminine plural|
fatti|fare|made|verb|past participle, masculine plural|\xABsono fatti di\xBB = are made of
pezzi|pezzo|pieces|noun|masculine plural|
uccello|=|bird|noun|masculine singular|
tocca|toccare|it's (someone's) turn|verb|presente, 3rd person singular|\xABtocca a te\xBB = it's your turn
te|=|you|pronoun|after a preposition|
normale|=|ordinary, normal|adjective|singular|
crea|creare|create|verb|imperativo, 2nd person singular|
sistema|=|system|noun|masculine singular|-ma nouns from Greek are masculine
storie|storia|stories|noun|feminine plural|
regole|regola|rules|noun|feminine plural|
regola|=|rule|noun|feminine singular|
avventura|=|adventure|noun|feminine singular|
pagare|=|to pay|verb|infinitive|
carta|=|card, paper|noun|feminine singular|\xABcon la carta\xBB = by card
dovere|=|to have to, must|verb|infinitive|
eroi|eroe|heroes|noun|masculine plural|
personaggi|personaggio|characters|noun|masculine plural|
personaggio|=|character|noun|masculine singular|
almeno|=|at least|adverb||
temere|=|to fear|verb|infinitive|
capiamo|capire|we understand|verb|presente, 1st person plural|
aggettivi|aggettivo|adjectives|noun|masculine plural|
cambiano|cambiare|change|verb|presente, 3rd person plural|
chiami|chiamarsi|you are called|verb|presente, 2nd person singular|\xABcome ti chiami?\xBB = what's your name?
mi|=|myself, me|pronoun|reflexive|\xABmi chiamo\xBB = my name is
chiamo|chiamarsi|I am called|verb|presente, 1st person singular|\xABmi chiamo Nora\xBB = my name is Nora
dialogo|=|dialogue|noun|masculine singular|
breve|=|short|adjective|singular|
scriviamo|scrivere|let's write|verb|presente, 1st person plural|
cronaca|=|chronicle|noun|feminine singular|
prossimo|=|next, near|adjective|masculine singular|\xABil passato prossimo\xBB = the perfect tense
hai|avere|you have|verb|presente, 2nd person singular|
arrivare|=|to arrive|verb|infinitive|
nascere|=|to be born|verb|infinitive|
distruggere|=|to destroy|verb|infinitive|
minaccia|=|threat; threatens|noun / verb|feminine singular; presente 3rd person singular|
shh|=|shh|interjection||
senti|sentire|hear, can you hear?|verb|presente, 2nd person singular|
succeder\xE0|succedere|will happen|verb|futuro, 3rd person singular|
succede|succedere|happens|verb|presente, 3rd person singular|
futuro|=|future|noun|masculine singular|
resto|restare|I stay|verb|presente, 1st person singular|
chiamate|chiamare|call|verb|imperativo, 2nd person plural|
medico|=|doctor|noun|masculine singular|
annuncio|=|announcement|noun|masculine singular|
ascoltate|ascoltare|listen|verb|imperativo, 2nd person plural|
siamo|essere|we are|verb|presente, 1st person plural|\xABci siamo!\xBB = here we are!
pronto|=|ready|adjective|masculine singular|
avanti|=|forward, next|adverb||
finora|=|so far|adverb||
grammatica|=|grammar|noun|feminine singular|
utile|=|useful|adjective|singular|
modulo|=|module|noun|masculine singular|
atlante|=|atlas|noun|masculine singular|
salvato|salvare|saved|verb|past participle|
aggiungi|aggiungere|add|verb|imperativo, 2nd person singular|
togli|togliere|remove, take away|verb|imperativo, 2nd person singular|
arrivo|=|arrival|noun|masculine singular|
disastro|=|disaster|noun|masculine singular|
nemica|nemico|enemy, villain|noun|feminine singular|
nemico|=|enemy, villain|noun|masculine singular|
nemici|nemico|enemies, villains|noun|masculine plural|
eroe|=|hero|noun|masculine singular|
fa|fare|does, makes; ago|verb / adverb|presente, 3rd person singular|after a time it means \xABago\xBB: mille anni fa = a thousand years ago
arrivato|arrivare|arrived|verb|past participle, masculine singular|\xAB\xE8 arrivato\xBB = he/it arrived
arrivata|arrivare|arrived|verb|past participle, feminine singular|\xAB\xE8 arrivata\xBB = she/it arrived
nato|nascere|born|verb|past participle, masculine singular|\xAB\xE8 nato\xBB = he was born
forma|=|shape, form|noun|feminine singular|
clima|=|climate|noun|masculine singular|-ma nouns from Greek are masculine
atmosfera|=|atmosphere|noun|feminine singular|
aggettivo|=|adjective|noun|masculine singular|
oppure|=|or, or else|conjunction||
qualcosa|=|something|pronoun||
colore|=|colour|noun|masculine singular|
maschile|=|masculine|adjective|singular|
femminile|=|feminine|adjective|singular|
usarla|usare + la|to use it|verb|infinitive + pronoun|la = la magia
quanti|quanto|how many|adjective|masculine plural|\xABquanti anni ha?\xBB = how old is he/she?
pelle|=|skin|noun|feminine singular|
segreto|=|secret|noun|masculine singular|
qual|quale|which, what|adjective||\xABqual \xE8\u2026?\xBB = what is\u2026? (no apostrophe!)
scegline|scegliere + ne|choose (some) of them|verb|imperativo + ne|\xABscegline due\xBB = choose two of them
fermarlo|fermare + lo|to stop it|verb|infinitive + pronoun|
scontro|=|fight, clash|noun|masculine singular|
finale|=|ending|noun|masculine singular|
creatore|=|creator, maker|noun|masculine singular|
capitoli|capitolo|chapters|noun|masculine plural|
benvenuti|benvenuto|welcome|adjective|masculine plural|said to a group
bravissimo|bravo|brilliant, very well done|adjective|superlative|
vuoi|volere|you want|verb|presente, 2nd person singular|\xABquando vuoi\xBB = whenever you like
avventure|avventura|adventures|noun|feminine plural|
bestiario|=|bestiary (a book of creatures)|noun|masculine singular|
`);
var PINA_=`
andò|andare|went; happened (come andò che = how it happened that)|verb|passato remoto, 3rd person singular|
maestro|=|master (craftsman's title)|noun|masculine singular|«maestro Ciliegia» = Master Cherry
ciliegia|=|cherry|noun|feminine singular|
falegname|=|carpenter|noun|masculine singular|
trovò|trovare|found|verb|passato remoto, 3rd person singular|
piangeva|piangere|cried, was crying|verb|imperfetto, 3rd person singular|
rideva|ridere|laughed, was laughing|verb|imperfetto, 3rd person singular|
era|essere|was|verb|imperfetto, 3rd person singular|«c'era una volta» = once upon a time there was
diranno|dire|will say|verb|futuro, 3rd person plural|
avete|avere|you have|verb|presente, 2nd person plural|«avete sbagliato» = you're wrong
sbagliato|sbagliare|got it wrong|verb|past participle|
lusso|=|luxury (di lusso = fancy)|noun|masculine singular|
catasta|=|woodpile|noun|feminine singular|«pezzo da catasta» = a log for the fire
stufe|stufa|stoves|noun|feminine plural|
caminetti|caminetto|fireplaces|noun|masculine plural|
accendere|=|to light|verb|infinitive|
riscaldare|=|to warm (up)|verb|infinitive|
andasse|andare|went, happened|verb|congiuntivo imperfetto, 3rd person singular|«non so come andasse» = I don't know how it happened
fatto@c1p5s1|fatto|fact|noun|masculine singular|«il fatto è che» = the fact is that
gli@c1p5s1|=|it (old Tuscan, adds nothing)|pronoun|subject, 3rd person|«il fatto gli è che» = the fact is that; today just «il fatto è che»
capitò|capitare|turned up, ended up|verb|passato remoto, 3rd person singular|
bottega|=|workshop|noun|feminine singular|
quale|=|who (il quale = who)|relative pronoun||
aveva|avere|had|verb|imperfetto, 3rd person singular|«aveva nome» = was called
mastr'|maestro|Master (short form)|noun|masculine singular|«mastr'Antonio» = Master Antonio
se@c1p5s1|=|except (se non che = except that)|conjunction||
via|=|way (per via di = because of)|noun|feminine singular|
lustra|lustro|shiny|adjective|feminine singular|
paonazza|paonazzo|purplish red|adjective|feminine singular|
matura|maturo|ripe|adjective|feminine singular|
ebbe|avere|had|verb|passato remoto, 3rd person singular|«appena ebbe visto» = as soon as he had seen
rallegrò|rallegrarsi|cheered up|verb|passato remoto, 3rd person singular|«si rallegrò tutto» = he brightened up completely
dandosi|darsi|giving himself|verb + pronoun|gerund|«dandosi una fregatina di mani» = rubbing his hands
fregatina|fregata|a quick rub|noun|feminine singular, small|
contentezza|=|happiness, delight|noun|feminine singular|
borbottò|borbottare|muttered|verb|passato remoto, 3rd person singular|«a mezza voce» = under his breath
mezza|mezzo|half|adjective|feminine singular|«a mezza voce» = under one's breath
capitato|capitare|turned up|verb|past participle|«capitato a tempo» = turned up just in time
servirmene|servirsi + ne|to use it|verb + pronouns|infinitive|«voglio servirmene» = I want to use it
tavolino|=|little table|noun|masculine singular|
detto|dire|said|verb|past participle|«detto fatto» = no sooner said than done
fatto|fare|done|verb|past participle|
prese|prendere|took, picked up|verb|passato remoto, 3rd person singular|
ascia|=|axe|noun|feminine singular|
arrotata|arrotare|sharpened|verb|past participle, feminine singular|
levargli|levare + gli|to take off it|verb + pronoun|infinitive|«levargli la scorza» = to strip off its bark
scorza|=|bark|noun|feminine singular|
digrossarlo|digrossare + lo|to rough-shape it|verb + pronoun|infinitive|
fu|essere|was|verb|passato remoto, 3rd person singular|«fu lì per» = was just about to
asciata|=|blow of the axe|noun|feminine singular|
rimase|rimanere|stayed, was left|verb|passato remoto, 3rd person singular|«rimase col braccio sospeso» = froze with his arm in the air
col|con + il|with the|preposition + article|masculine singular|
sospeso|sospendere|hanging, raised|verb|past participle|
perchè|perché|because|conjunction||old spelling of «perché»
sentì|sentire|heard|verb|passato remoto, 3rd person singular|
vocina|voce|little voice|noun|feminine singular, small|
sottile|=|thin|adjective|singular|«sottile sottile» = very thin
raccomandandosi|raccomandarsi|pleading|verb|gerund|
picchiar|picchiare|hit|verb|infinitive (short form)|«non mi picchiar» = don't hit me (negative order with tu)
figuratevi|figurarsi|just imagine|verb|imperative, 2nd person plural|
rimase@c1p10s1|rimanere|was (left feeling)|verb|passato remoto, 3rd person singular|«figuratevi come rimase» = imagine how he felt
girò|girare|turned|verb|passato remoto, 3rd person singular|
smarriti|smarrito|bewildered|adjective|masculine plural|
mai|=|on earth (di dove mai = where on earth)|adverb||
uscita|uscire|come out|verb|past participle, feminine singular|
vide|vedere|saw|verb|passato remoto, 3rd person singular|
guardò|guardare|looked|verb|passato remoto, 3rd person singular|
banco|=|workbench|noun|masculine singular|
armadio|=|cupboard|noun|masculine singular|
stava|stare|was (kept)|verb|imperfetto, 3rd person singular|«stava sempre chiuso» = was always kept shut
corbello|=|wicker basket|noun|masculine singular|
trucioli|truciolo|wood shavings|noun|masculine plural|
segatura|=|sawdust|noun|feminine singular|
aprì|aprire|opened|verb|passato remoto, 3rd person singular|
uscio|=|door|noun|masculine singular|old Tuscan for «porta»
occhiata|=|glance, look|noun|feminine singular|«dare un'occhiata» = to take a look
o|=|so, well|interjection||«O dunque?» = So then?
dunque|=|so, then|adverb||
ridendo|ridere|laughing|verb|gerund|
grattandosi|grattarsi|scratching (his own)|verb|gerund|
parrucca|=|wig|noun|feminine singular|
vede|vedere|sees|verb|presente, 3rd person singular|«si vede che» = it's clear that, evidently
son|essere|am (short for «sono»)|verb|presente, 1st person singular|
figurata|figurarsi|imagined|verb|past participle, feminine singular|«me la son figurata io» = I imagined it
rimettiamoci|rimettersi|let's get back (to)|verb|imperative, 1st person plural|«rimettiamoci a lavorare» = let's get back to work
ripresa|riprendere|taken up again|verb|past participle, feminine singular|
tirò|tirare|brought down (a blow)|verb|passato remoto, 3rd person singular|«tirò giù un colpo» = brought down a blow
solennissimo|solenne|tremendous|adjective|masculine singular, very|
ohi|=|ouch!|interjection||
m'|mi|me|pronoun||«m'hai fatto male» = you've hurt me
male|=|hurt, harm|noun|masculine singular|«fare male» = to hurt
gridò|gridare|cried, shouted|verb|passato remoto, 3rd person singular|
rammaricandosi|rammaricarsi|complaining|verb|gerund|
solita|solito|usual, same|adjective|feminine singular|
restò|restare|stayed, was left|verb|passato remoto, 3rd person singular|«restò di stucco» = was dumbstruck
stucco|=|plaster|noun|masculine singular|«restare di stucco» = to be dumbstruck
cogli|con + gli|with the|preposition + article|masculine plural|
capo|=|head|noun|masculine singular|«fuori del capo» = out of his head
colla|con + la|with the|preposition + article|feminine singular|not «colla» = glue here
spalancata|spalancare|wide open|verb|past participle, feminine singular|
lingua|=|tongue|noun|feminine singular|
ciondoloni|=|dangling|adverb||
mento|=|chin|noun|masculine singular|
mascherone|maschera|big carved face|noun|masculine singular|«mascherone da fontana» = the stone face on a fountain
riebbe|riavere|got back|verb|passato remoto, 3rd person singular|
uso|=|use|noun|masculine singular|«l'uso della parola» = the power of speech
cominciò|cominciare|began|verb|passato remoto, 3rd person singular|
tremando|tremare|trembling|verb|gerund|
balbettando|balbettare|stammering|verb|gerund|
spavento|=|fright|noun|masculine singular|
sarà|essere|can (have)|verb|futuro, 3rd person singular|the future here makes a guess: «di dove sarà uscita?» = where can it have come from?
anima|=|soul|noun|feminine singular|«non c'è anima viva» = there isn't a living soul
viva|vivo|living, alive|adjective|feminine singular|
sia|essere|could it be|verb|congiuntivo presente, 3rd person singular|«Che sia…?» = Could it be…?
caso|=|chance (per caso = by any chance)|noun|masculine singular|
piangere|=|to cry|verb|infinitive|
lamentarsi|=|to complain, to moan|verb|infinitive|
eccolo|ecco + lo|here it is|adverb + pronoun||
caminetto|=|fireplace|noun|masculine singular|
buttarlo|buttare + lo|to throw it|verb + pronoun|infinitive|
bollire|=|to boil|verb|infinitive|
pentola|=|pot|noun|feminine singular|
fagioli|fagiolo|beans|noun|masculine plural|
tanto|=|so much (tanto peggio = so much the worse)|adverb||
accomodo|accomodare|I'll fix|verb|presente, 1st person singular|«ora l'accomodo io» = I'll sort him out
agguantò|agguantare|grabbed|verb|passato remoto, 3rd person singular|
tutt'|tutto|all|adjective|feminine plural|«tutt'e due» = both
povero|=|poor|adjective|masculine singular|
pose|porsi|set himself (to)|verb|passato remoto, 3rd person singular|«si pose a» = he started to
sbatacchiarlo|sbatacchiare + lo|to bang it about|verb + pronoun|infinitive|
carità|=|mercy, charity|noun|feminine|«senza carità» = mercilessly
messe|mettersi|put himself|verb|passato remoto, 3rd person singular|old form of «mise»; «si messe in ascolto» = he stopped to listen
ascolto|=|listening|noun|masculine singular|«mettersi in ascolto» = to start listening
lamentasse|lamentarsi|was complaining|verb|congiuntivo imperfetto, 3rd person singular|
aspettò|aspettare|waited|verb|passato remoto, 3rd person singular|
nulla|=|nothing|pronoun||
sforzandosi|sforzarsi|forcing himself|verb|gerund|
ridere|=|to laugh|verb|infinitive|
arruffandosi|arruffarsi|ruffling (his own)|verb|gerund|
entrato|entrare|come (over him)|verb|past participle|«gli era entrato addosso» = had come over him
addosso|=|on, over (someone)|adverb||
provò|provarsi|tried|verb|passato remoto, 3rd person singular|«si provò a» = he tried to
canterellare|=|to hum|verb|infinitive|
farsi|fare + si|to give himself|verb + pronoun|infinitive|«farsi coraggio» = to pluck up courage
coraggio|=|courage|noun|masculine singular|
posata|posare|put down|verb|past participle, feminine singular|
parte|=|side (da una parte = aside)|noun|feminine singular|
pialla|=|plane (tool)|noun|feminine singular|
piallare|=|to plane|verb|infinitive|
pulimento|=|polish|noun|masculine singular|«tirare a pulimento» = to make smooth
piallava|piallare|was planing|verb|imperfetto, 3rd person singular|
mentre|=|while (nel mentre che = while)|conjunction||
smetti|smettere|stop!|verb|imperative, 2nd person singular|
pizzicorino|pizzicore|tickle|noun|masculine singular|«fare il pizzicorino» = to tickle
cadde|cadere|fell|verb|passato remoto, 3rd person singular|
fulminato|fulminare|struck by lightning|verb|past participle|
riaprì|riaprire|opened again|verb|passato remoto, 3rd person singular|
trovò@c1p24s2|trovarsi|found himself|verb|passato remoto, 3rd person singular|
terra|=|ground, floor|noun|feminine singular|«per terra» = on the floor
pareva|parere|seemed|verb|imperfetto, 3rd person singular|
trasfigurito|trasfigurare|transformed|verb|past participle|
diventata|diventare|become|verb|past participle, feminine singular|
turchina|turchino|deep blue|adjective|feminine singular|
dallo|da + lo|from the, with (out of)|preposition + article||«dallo spavento» = with fright
dalla|da + la|from the, with (out of)|preposition + article||«dalla gran paura» = with terror
`;
LLAPP.dictionary={L_,PINA_,ZP};
})(window.LLAPP=window.LLAPP||{});
