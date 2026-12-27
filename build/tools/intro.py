import sys, re, json
MARK="/* lesson intros (26 Dec 2026) */"
INTRO = {
 # DNA
 "castello":("In questo corso scopri come funziona il DNA: il libro che costruisce il tuo corpo. Oggi un giovane medico trova il DNA in un castello.","In this course you'll find out how DNA works: the book that builds your body. Today a young doctor finds DNA in a castle."),
 "lettere":("Il DNA scrive con solo quattro lettere. Oggi scopri quali sono e come stanno in coppia.","DNA writes with only four letters. Today you'll find out which ones they are and how they pair up."),
 "elica":("Che forma ha il DNA? Oggi segui Rosalind Franklin e la foto più famosa della scienza.","What shape is DNA? Today you follow Rosalind Franklin and the most famous photo in science."),
 "ricetta":("Un gene è come una ricetta. Oggi scopri come la cellula legge il DNA e prepara le proteine.","A gene is like a recipe. Today you'll find out how the cell reads DNA and makes proteins."),
 "errore":("Che cosa succede se una lettera è sbagliata? Oggi scopri come una sola lettera può cambiare il sangue.","What happens if one letter is wrong? Today you'll find out how a single letter can change your blood."),
 # CRISPR 1
 "yogurt":("In questo corso scopri da dove viene CRISPR: un'arma segreta dei batteri, oggi famosa in tutto il mondo. Oggi c'è una guerra invisibile nello yogurt.","In this course you'll find out where CRISPR comes from: a secret weapon of bacteria, now famous all over the world. Today there's an invisible war in the yogurt."),
 "saline":("Oggi andiamo in Spagna, nelle saline rosa. Uno scienziato trova un messaggio strano nel DNA di un microbo.","Today we go to Spain, to the pink salt pans. A scientist finds a strange message in a microbe's DNA."),
 "memoria":("I batteri si ricordano dei virus! Oggi scopri come funziona la loro memoria, in tre passi.","Bacteria remember viruses! Today you'll find out how their memory works, in three steps."),
 "forbici":("Oggi due scienziate trasformano la memoria dei batteri in uno strumento: forbici che tagliano il DNA dove vuoi.","Today two scientists turn the bacteria's memory into a tool: scissors that cut DNA wherever you want."),
 # CRISPR 2
 "taglio":("In questo corso vedi CRISPR al lavoro, in medicina e in cucina. Oggi scopri che cosa fa la cellula dopo il taglio, e come si corregge una sola lettera.","In this course you see CRISPR at work, in medicine and in the kitchen. Today you'll find out what the cell does after the cut, and how a single letter is corrected."),
 "victoria":("Oggi conosci Victoria Gray: la prima persona curata con una medicina CRISPR.","Today you meet Victoria Gray: the first person treated with a CRISPR medicine."),
 "kj":("Oggi conosci KJ, un bambino molto malato, e una medicina fatta solo per lui.","Today you meet KJ, a very sick baby, and a medicine made just for him."),
 "piatto":("CRISPR non è solo in ospedale. Oggi scopri il primo cibo modificato con CRISPR.","CRISPR isn't only in hospitals. Today you'll find out about the first food edited with CRISPR."),
 # pizza
 "portafoglio":("In questo corso scopri la storia della pizza, dalle strade di Napoli al forno a legna. Oggi c'è una pizza piegata in quattro, da mangiare per strada.","In this course you'll discover the story of pizza, from the streets of Naples to the wood-fired oven. Today there's a pizza folded in four, to eat in the street."),
 "pomodoro":("Una pizza senza pomodoro? Oggi scopri come il pomodoro arriva dall'America in Italia.","A pizza without tomato? Today you'll find out how the tomato came from America to Italy."),
 "margherita":("Oggi scopri la storia della Margherita: una pizza per una regina… o forse no?","Today you'll discover the story of the Margherita: a pizza for a queen… or maybe not?"),
 "forno":("Oggi andiamo in pizzeria: ingredienti, impasto e forno a legna. Facciamo la pizza!","Today we go to a pizzeria: ingredients, dough and a wood-fired oven. Let's make a pizza!"),
 # pasta
 "marcopolo":("In questo corso scopri i segreti della pasta: chi l'ha inventata, perché ha tante forme e come si cucina. Oggi: la pasta arriva davvero dalla Cina?","In this course you'll discover the secrets of pasta: who invented it, why it has so many shapes and how to cook it. Today: did pasta really come from China?"),
 "napoli":("Oggi andiamo a Napoli: perché i napoletani diventano i «mangiamaccheroni»?","Today we go to Naples: why did the Neapolitans become the 'macaroni-eaters'?"),
 "forme":("Spaghetti, penne, farfalle… Oggi scopri perché la pasta ha tante forme.","Spaghetti, penne, farfalle… Today you'll find out why pasta has so many shapes."),
 "carbonara":("Oggi andiamo a Roma e cuciniamo una carbonara, quella vera!","Today we go to Rome and cook a carbonara, the real one!"),
 # Ice Age
 "mammut":("In questo corso incontri gli animali giganti dell'era glaciale. Oggi conosci il mammut lanoso, un elefante con la pelliccia.","In this course you meet the giant animals of the Ice Age. Today you get to know the woolly mammoth, an elephant with a fur coat."),
 "smilodonte":("Oggi incontri un grande predatore con due denti lunghissimi: la tigre dai denti a sciabola.","Today you meet a big predator with two very long teeth: the sabre-toothed cat."),
 "bradipo":("Oggi incontri un bradipo grande come un elefante, che vive per terra e non sugli alberi.","Today you meet a sloth as big as an elephant, which lives on the ground and not in the trees."),
 "metalupo":("Oggi incontri il metalupo: un lupo più grande e più forte dei lupi di oggi.","Today you meet the dire wolf: a wolf bigger and stronger than today's wolves."),
}
CSS = """
/* lesson intros (26 Dec 2026) */
.hero .hlede{font-size:17px;line-height:1.45;margin:14px 0 0;max-width:34ch;animation:fade .9s ease 1.5s both}
.hero .hlede-en{font-size:14px;line-height:1.4;font-style:italic;margin:6px 0 0;opacity:.75;max-width:38ch;animation:fade .9s ease 1.7s both}
"""
OLD = '<p class="titleen">${esc(LESSON.en)}</p>'
NEW = OLD + '${INTRO[LESSON.id]?`<p class="hlede" data-say="${esc(INTRO[LESSON.id][0])}">${esc(INTRO[LESSON.id][0])}</p><p class="hlede-en">${esc(INTRO[LESSON.id][1])}</p>`:""}'
def patch(p):
    s=open(p).read()
    if MARK in s: print("already",p); return
    assert s.count(OLD)==1,p
    s=s.replace(OLD,NEW)
    i=s.index("</style>"); s=s[:i]+CSS+s[i:]
    scripts=[(m.start(1),m.end(1)) for m in re.finditer(r"<script>(.*?)</script>",s,re.S)]
    a,b=max(scripts,key=lambda x:x[1]-x[0])
    s=s[:a]+"\n"+MARK+"\nconst INTRO = "+json.dumps(INTRO,ensure_ascii=False)+";\n"+s[a:]
    open(p,"w").write(s); print("patched",p)
for p in sys.argv[1:]: patch(p)
