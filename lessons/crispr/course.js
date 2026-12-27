/* ============================================================
   CONTENT — course "CRISPR: le forbici del DNA", 8 short lessons (A1–A2)
   Lessons: Una guerra nello yogurt · Le saline di Alicante · La memoria dei batteri · Le forbici con il GPS · Taglia, cuci, correggi · La cura di Victoria · Il piccolo KJ · CRISPR nel piatto
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

const COURSE = {
  title: "CRISPR: le forbici del DNA",
  en: "CRISPR: from bacteria to medicine",
  chest: "crispr",
  lessons: [
    { id:"yogurt", it:"Una guerra nello yogurt", en:"A war in the yogurt", min:6, ready:true },
    { id:"saline", it:"Le saline di Alicante", en:"The salt pans of Alicante", min:6, ready:true },
    { id:"memoria", it:"La memoria dei batteri", en:"The bacteria's memory", min:6, ready:true },
    { id:"forbici", it:"Le forbici con il GPS", en:"Scissors with GPS", min:6, ready:true },
    { id:"taglio", it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", min:6, ready:true },
    { id:"victoria", it:"La cura di Victoria", en:"Victoria's cure", min:6, ready:true },
    { id:"kj", it:"Il piccolo KJ", en:"Little KJ", min:6, ready:true },
    { id:"piatto", it:"CRISPR nel piatto", en:"CRISPR on your plate", min:6, ready:true }
  ],
  key: "lingualecta:crispr:course",   /* where progress is saved: never change it */
  icon: "crisprline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Scienza · CRISPR",
  done: { it:"Congratulazioni! Ora conosci CRISPR: dallo yogurt dei batteri alle medicine e al cibo.", en:"Congratulations! Now you know CRISPR: from the bacteria in yogurt to medicines and food." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Virus Hunter", say:"Cacciatrice di virus!",
    it:"Tuta blu, visiera trasparente e il distintivo con il fago: pronta a cacciare i virus!",
    en:"A blue suit, a clear visor and a phage badge: ready to hunt viruses!",
    aria:"La volpe con il look Virus Hunter: tuta blu, visiera trasparente e il distintivo con il fago" }
};

/* lesson intros, shown under the title */
const INTRO = {
  yogurt: ["In questo corso scopri da dove viene CRISPR: un'arma segreta dei batteri, oggi famosa in tutto il mondo. Oggi c'è una guerra invisibile nello yogurt.",
    "In this course you'll find out where CRISPR comes from: a secret weapon of bacteria, now famous all over the world. Today there's an invisible war in the yogurt."],
  saline: ["Oggi andiamo in Spagna, nelle saline rosa. Uno scienziato trova un messaggio strano nel DNA di un microbo.",
    "Today we go to Spain, to the pink salt pans. A scientist finds a strange message in a microbe's DNA."],
  memoria: ["I batteri si ricordano dei virus! Oggi scopri come funziona la loro memoria, in tre passi.",
    "Bacteria remember viruses! Today you'll find out how their memory works, in three steps."],
  forbici: ["Oggi due scienziate trasformano la memoria dei batteri in uno strumento: forbici che tagliano il DNA dove vuoi.",
    "Today two scientists turn the bacteria's memory into a tool: scissors that cut DNA wherever you want."],
  taglio: ["Da questa lezione vedi CRISPR al lavoro, in medicina e in cucina. Oggi scopri che cosa fa la cellula dopo il taglio, e come si corregge una sola lettera.",
    "From this lesson on you see CRISPR at work, in medicine and in the kitchen. Today you'll find out what the cell does after the cut, and how a single letter is corrected."],
  victoria: ["Oggi conosci Victoria Gray: la prima persona curata con una medicina CRISPR.",
    "Today you meet Victoria Gray: the first person treated with a CRISPR medicine."],
  kj: ["Oggi conosci KJ, un bambino molto malato, e una medicina fatta solo per lui.",
    "Today you meet KJ, a very sick baby, and a medicine made just for him."],
  piatto: ["CRISPR non è solo in ospedale. Oggi scopri il primo cibo modificato con CRISPR.",
    "CRISPR isn't only in hospitals. Today you'll find out about the first food edited with CRISPR."]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="2.6"/><circle cx="9" cy="16" r="2.6"/><path d="M11.2 9.4 20 18M11.2 14.6 20 6"/></svg>';

/* this course used to be two (crispr1 and crispr2): bring their progress over once */
try{ if(!localStorage.getItem(COURSE.key)){ const o1 = JSON.parse(localStorage.getItem("lingualecta:crispr1:course")||"null"), o2 = JSON.parse(localStorage.getItem("lingualecta:crispr2:course")||"null"); if(o1||o2){ const L = Object.assign({}, o1&&o1.lessons||{}, o2&&o2.lessons||{}); const cur = o2 && Object.values(o2.lessons||{}).some(x=>x&&(x.done||x.step>0)) ? o2.cur : (o1&&o1.cur)||"yogurt"; localStorage.setItem(COURSE.key, JSON.stringify({ lessons:L, cur, t:Math.max(o1&&o1.t||0, o2&&o2.t||0) })); } } }catch(e){}

/* the grammar steps' own examples, in CRISPR words (the slot passes them to lessons/shared/ll-grammar.js as "own") */
const PG = {
 "g01.1":{ hl:["batteri","scienziate"], pairs:[ {w:"-o → -i", m:"one → many", ex:"un batterio, tanti batteri", exEn:"one bacterium, lots of bacteria", hl:["batteri"]}, {w:"-a → -e", m:"one → many", ex:"una scienziata, due scienziate", exEn:"one scientist, two scientists", hl:["scienziate"]} ],
   choices:["batterio","batteri"], rows:[ {a:"Nello yogurt ci sono miliardi di", b:".", ok:"batteri", en:"There are billions of bacteria in yogurt."}, {a:"Un", b:"è molto più grande di un virus.", ok:"batterio", en:"A bacterium is much bigger than a virus."} ],
   order:{ head:"Two scientists win the Nobel Prize.", words:["Due","scienziate","vincono","il","premio","Nobel."], trap:"scienziata", hlw:"scienziate" },
   chat:[ { fox:{ it:"Quanti batteri ci sono nel tuo yogurt?", en:"How many bacteria are there in your yogurt?" }, opts:[ {it:"Miliardi di batteri!", en:"Billions of bacteria!", ok:true}, {it:"Miliardi di batterio.", en:"(many: batteri)"}, {it:"Miliardi di battere.", en:"(-o becomes -i: batteri)"} ] },
         { fox:{ it:"E chi ha scoperto Cas9?", en:"And who discovered Cas9?" }, opts:[ {it:"Due scienziati.", en:"(they are women: scienziate)"}, {it:"Due scienziate.", en:"Two scientists (women).", ok:true}, {it:"Due scienziata.", en:"(two: scienziate)"} ] } ] },
 "g41.1":{ pairs:[ {w:"il", m:"the · masculine", ex:"il batterio", exEn:"the bacterium", hl:["il"]}, {w:"la", m:"the · feminine", ex:"la guida", exEn:"the guide", hl:["la"]} ],
   rows:[ {a:"", b:"guida di Cas9 ha venti lettere.", ok:"la", en:"Cas9's guide has twenty letters."}, {a:"", b:"batterio ha una memoria.", ok:"il", en:"The bacterium has a memory."} ],
   order:{ head:"The bacterium cuts the virus.", words:["Il","batterio","taglia","il","virus."], trap:"la", hlw:"Il" },
   chat:[ { fox:{ it:"Chi attacca il batterio?", en:"Who attacks the bacterium?" }, opts:[ {it:"Il virus.", en:"The virus.", ok:true}, {it:"La virus.", en:"(virus is masculine: il)"}, {it:"Lo virus.", en:"(il virus)"} ] },
         { fox:{ it:"E come si difende il batterio?", en:"And how does the bacterium defend itself?" }, opts:[ {it:"Con la memoria!", en:"With its memory!", ok:true}, {it:"Con il memoria.", en:"(memoria is feminine: la)"}, {it:"Con lo memoria.", en:"(la memoria)"} ] } ] },
 "g41.2":{ hl:["i","le"], pairs:[ {w:"i", m:"the · many, masculine", ex:"i virus", exEn:"the viruses", hl:["i"]}, {w:"le", m:"the · many, feminine", ex:"le forbici", exEn:"the scissors", hl:["le"]} ],
   rows:[ {a:"", b:"batteri conservano un pezzo del virus.", ok:"i", en:"The bacteria keep a piece of the virus."}, {a:"", b:"forbici di Cas9 sono precise.", ok:"le", en:"Cas9's scissors are precise."} ],
   order:{ head:"The bacteria and the viruses are at war.", words:["I","batteri","e","i","virus","sono","in","guerra."], trap:"le", hlw:"i" },
   chat:[ { fox:{ it:"Che cosa usa Cas9 per tagliare?", en:"What does Cas9 use to cut?" }, opts:[ {it:"Le sue forbici.", en:"Its scissors.", ok:true}, {it:"I sue forbici.", en:"(forbici is feminine: le)"}, {it:"La sue forbici.", en:"(many: le)"} ] },
         { fox:{ it:"E chi attacca i batteri?", en:"And who attacks bacteria?" }, opts:[ {it:"I virus!", en:"Viruses!", ok:true}, {it:"Le virus.", en:"(masculine: i virus)"}, {it:"Gli virus.", en:"(i virus)"} ] } ] },
 "g02.2":{ pairs:[ {w:"sono", m:"are", ex:"I fagi sono piccolissimi.", exEn:"Phages are tiny.", hl:["sono"]}, {w:"hanno", m:"have", ex:"I batteri hanno una memoria.", exEn:"Bacteria have a memory.", hl:["hanno"]} ] },
 "g42.1":{ pairs:[ {w:"tre", m:"three", ex:"tre passi", exEn:"three steps", hl:["tre"]}, {w:"due", m:"two", ex:"due scienziate", exEn:"two scientists", hl:["due"]} ],
   rows:[ {a:"La memoria dei batteri funziona in", b:"passi.", ok:"tre", en:"The bacteria's memory works in three steps."}, {a:"", b:"scienziate vincono il Nobel.", ok:"Due", en:"Two scientists win the Nobel Prize."} ] },
 "g03.1":{ pairs:[ {w:"taglia", m:"cuts · one", ex:"Cas9 taglia il DNA.", exEn:"Cas9 cuts the DNA.", hl:["taglia"]}, {w:"tagliano", m:"cut · many", ex:"Le forbici tagliano il DNA.", exEn:"The scissors cut the DNA.", hl:["tagliano"]} ],
   order:{ head:"The bacteria keep a piece of the virus.", words:["I","batteri","conservano","un","pezzo","del","virus."], trap:"conserva", hlw:"conservano" } },
 "g42.4":{ chat:[ { fox:{ it:"Quante lettere ha la guida di Cas9?", en:"How many letters does Cas9's guide have?" }, opts:[ {it:"Circa venti.", en:"About twenty.", ok:true}, {it:"Circa duemila.", en:"(far fewer: venti)"}, {it:"Circa vento.", en:"(venti = twenty)"} ] },
         { fox:{ it:"E quante lettere ha il tuo DNA?", en:"And how many letters does your DNA have?" }, opts:[ {it:"Tre miliardi.", en:"Three billion.", ok:true}, {it:"Tre miliardo.", en:"(many: miliardi)"}, {it:"Tremila.", en:"(far more: three billion)"} ] } ],
   order:{ head:"Thousands of laboratories use CRISPR.", words:["Migliaia","di","laboratori","usano","CRISPR."], trap:"mille", hlw:"Migliaia" } },
 "g42.7":{ rows:[ {a:"Charpentier e Doudna vincono il Nobel", b:"2020.", ok:"nel", en:"Charpentier and Doudna win the Nobel Prize in 2020."}, {a:"La scoperta di Cas9 è", b:"2012.", ok:"del", en:"The discovery of Cas9 is from 2012."} ] }
};

/* lesson 1: Una guerra nello yogurt */
const PG2 = {
 "g01.1":{ hl:["medicine","pomodori"], pairs:[ {w:"-o → -i", m:"one → many", ex:"un pomodoro, tanti pomodori", exEn:"one tomato, lots of tomatoes", hl:["pomodori"]}, {w:"-a → -e", m:"one → many", ex:"una medicina, due medicine", exEn:"one medicine, two medicines", hl:["medicine"]} ],
   choices:["dottore","dottori"], rows:[ {a:"Tanti", b:"lavorano alla medicina di KJ.", ok:"dottori", en:"Lots of doctors work on KJ's medicine."}, {a:"Un", b:"spiega la cura a Victoria.", ok:"dottore", en:"A doctor explains the treatment to Victoria."} ],
   order:{ head:"In Japan they sell CRISPR tomatoes.", words:["In","Giappone","vendono","pomodori","CRISPR."], trap:"pomodoro", hlw:"pomodori" },
   chat:[ { fox:{ it:"Che cosa vendono in Giappone?", en:"What do they sell in Japan?" }, opts:[ {it:"Pomodori CRISPR!", en:"CRISPR tomatoes!", ok:true}, {it:"Pomodoro CRISPR.", en:"(many: pomodori)"}, {it:"Pomodore CRISPR.", en:"(-o becomes -i: pomodori)"} ] },
         { fox:{ it:"E quante medicine CRISPR ci sono oggi?", en:"And how many CRISPR medicines are there today?" }, opts:[ {it:"Poche medicine, ma sono nuove.", en:"Few medicines, but they're new.", ok:true}, {it:"Poche medicina.", en:"(many: medicine)"}, {it:"Poche medicini.", en:"(-a becomes -e: medicine)"} ] } ] },
 "g41.1":{ pairs:[ {w:"il", m:"the · masculine", ex:"il pomodoro", exEn:"the tomato", hl:["il"]}, {w:"la", m:"the · feminine", ex:"la medicina", exEn:"the medicine", hl:["la"]} ],
   rows:[ {a:"", b:"medicina di KJ è fatta solo per lui.", ok:"la", en:"KJ's medicine is made just for him."}, {a:"", b:"pomodoro GABA viene dal Giappone.", ok:"il", en:"The GABA tomato comes from Japan."} ],
   order:{ head:"The doctor explains the treatment.", words:["Il","dottore","spiega","la","cura."], trap:"lo", hlw:"la" },
   chat:[ { fox:{ it:"Che cosa prende KJ?", en:"What does KJ take?" }, opts:[ {it:"La medicina.", en:"The medicine.", ok:true}, {it:"Il medicina.", en:"(medicina is feminine: la)"}, {it:"Lo medicina.", en:"(la medicina)"} ] },
         { fox:{ it:"E dove va la medicina?", en:"And where does the medicine go?" }, opts:[ {it:"Nel fegato: il fegato è nella pancia.", en:"To the liver: the liver is in the tummy.", ok:true}, {it:"Nella fegato.", en:"(fegato is masculine: nel)"}, {it:"Nello fegato.", en:"(nel fegato)"} ] } ] },
 "g41.2":{ hl:["i","le"], pairs:[ {w:"i", m:"the · many, masculine", ex:"i pomodori", exEn:"the tomatoes", hl:["i"]}, {w:"le", m:"the · many, feminine", ex:"le cellule", exEn:"the cells", hl:["le"]} ],
   rows:[ {a:"", b:"cellule di Victoria tornano nel suo corpo.", ok:"le", en:"Victoria's cells go back into her body."}, {a:"", b:"dottori preparano la medicina.", ok:"i", en:"The doctors prepare the medicine."} ],
   order:{ head:"The doctors and the nurses help KJ.", words:["I","dottori","e","le","infermiere","aiutano","KJ."], trap:"la", hlw:"le" },
   chat:[ { fox:{ it:"Che cosa cambiano i dottori?", en:"What do the doctors change?" }, opts:[ {it:"Le cellule del sangue.", en:"The blood cells.", ok:true}, {it:"I cellule del sangue.", en:"(cellule is feminine: le)"}, {it:"La cellule del sangue.", en:"(many: le)"} ] },
         { fox:{ it:"E che cosa compri al mercato giapponese?", en:"And what do you buy at the Japanese market?" }, opts:[ {it:"I pomodori GABA!", en:"GABA tomatoes!", ok:true}, {it:"Le pomodori GABA.", en:"(masculine: i pomodori)"}, {it:"Gli pomodori.", en:"(i pomodori)"} ] } ] },
 "g02.2":{ pairs:[ {w:"sono", m:"are", ex:"I pomodori GABA sono rossi.", exEn:"GABA tomatoes are red.", hl:["sono"]}, {w:"hanno", m:"have", ex:"Le cellule hanno il DNA.", exEn:"Cells have DNA.", hl:["hanno"]} ] },
 "g42.1":{ pairs:[ {w:"sei", m:"six", ex:"sei mesi", exEn:"six months", hl:["sei"]}, {w:"una", m:"one", ex:"una lettera", exEn:"one letter", hl:["una"]} ],
   rows:[ {a:"Per fare la medicina di KJ servono", b:"mesi.", ok:"sei", en:"It takes six months to make KJ's medicine."}, {a:"Nel DNA di KJ è sbagliata", b:"sola lettera.", ok:"una", en:"In KJ's DNA just one letter is wrong."} ] },
 "g03.1":{ pairs:[ {w:"prepara", m:"prepares · one", ex:"Il laboratorio prepara la medicina.", exEn:"The lab prepares the medicine.", hl:["prepara"]}, {w:"preparano", m:"prepare · many", ex:"I dottori preparano la medicina.", exEn:"The doctors prepare the medicine.", hl:["preparano"]} ],
   order:{ head:"The doctors change Victoria's cells.", words:["I","dottori","cambiano","le","cellule","di","Victoria."], trap:"cambia", hlw:"cambiano" } },
 "g42.4":{ chat:[ { fox:{ it:"Quanto costa la cura di Victoria in America?", en:"How much does Victoria's treatment cost in America?" }, opts:[ {it:"Più di due milioni di dollari.", en:"More than two million dollars.", ok:true}, {it:"Più di due milione.", en:"(many: milioni)"}, {it:"Più di duemila dollari.", en:"(far more: two million)"} ] },
         { fox:{ it:"E quante persone hanno l'anemia falciforme nel mondo?", en:"And how many people have sickle cell disease in the world?" }, opts:[ {it:"Quasi otto milioni.", en:"Almost eight million.", ok:true}, {it:"Quasi otto milione.", en:"(many: milioni)"}, {it:"Quasi ottocento.", en:"(far more: eight million)"} ] } ],
   order:{ head:"The treatment costs two million dollars.", words:["La","cura","costa","due","milioni","di","dollari."], trap:"milione", hlw:"milioni" } },
 "g42.7":{ rows:[ {a:"Victoria riceve le sue cellule nuove", b:"2019.", ok:"nel", en:"Victoria receives her new cells in 2019."}, {a:"Il pomodoro GABA è in vendita", b:"2021.", ok:"dal", en:"The GABA tomato has been on sale since 2021."} ] }
};

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   ============================================================ */
const LESSONS = {
  /* lesson 1: Una guerra nello yogurt */
  yogurt: {
  meta: { id:"yogurt", n:1, it:"Una guerra nello yogurt", en:"A war in the yogurt", key:"lingualecta:crispr1:yogurt:v1",
  hero:"yogurt", found:"fago", kind:"lab", loot:"fago", nextId:"saline", addSay:"Aggiunto al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è un piccolo fago… per fortuna è finto!", en:"Look! There's a little phage in the chest… luckily it's a model!" },
  lab:{ n:17, sym:"Fg" } },
  warm: [
  { it:"il virus", en:"the virus", c:["#7a5aa6","#563c7d","#432f61"] },
  { it:"il batterio", en:"the bacterium", c:["#4f9a5a","#2f7240","#245a32"] },
  { it:"la guerra", en:"the war", c:["#c0503a","#94392a","#742d21"] },
  { it:"il nemico", en:"the enemy", c:["#3f6fa3","#2a5079","#203e5e"] }
],
  spots: [],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Una guerra invisibile" },
      { k:"fig", f:"guerra" },
      { k:"p", it:"Benvenuto nel primo corso su CRISPR! CRISPR è uno strumento per cambiare il DNA. Ma non l'ha inventato una persona: l'hanno inventato i batteri. La storia comincia in un posto strano: lo yogurt.", en:"Welcome to the first CRISPR course! CRISPR is a tool for changing DNA. But no person invented it: bacteria did. The story starts in a strange place: yogurt." },
      { k:"p", it:"Nel tuo yogurt ci sono miliardi di batteri buoni. Sono loro che trasformano il latte in yogurt.", en:"In your yogurt there are billions of good bacteria. They're the ones that turn milk into yogurt." },
      { k:"p", it:"Ma i batteri hanno un nemico: i virus. È una guerra che non vediamo, anche nelle fabbriche di yogurt.", en:"But bacteria have an enemy: viruses. It's a war we can't see, even in yogurt factories." }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"I mangiatori di batteri" },
      { k:"p", it:"Alcuni virus attaccano solo i batteri. Si chiamano «fagi», una parola greca che vuol dire «mangiatori».", en:"Some viruses attack only bacteria. They're called 'phages', a Greek word that means 'eaters'." },
      { k:"p", it:"Sono gli esseri più numerosi sulla Terra: ci sono più fagi che stelle nell'universo!", en:"They're the most numerous things on Earth: there are more phages than stars in the universe!" }
  ]},
  /* question 1 · format H "Scopri la foto" */
  { type:"quiz", q:"tessere", cta:"Continua", p:"fagi", title:"Cos'è?",
    opts:["Virus su un batterio","Semi su un panino","Funghi su un albero"], ok:0,
    fact:"Sono fagi su un batterio, al microscopio: piccole teste con le gambe sottili, come navicelle spaziali.", factEn:"They're phages on a bacterium, under the microscope: small heads with thin legs, like spaceships." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"L'attacco" },
      { k:"fig", f:"attacco" },
      { k:"p", it:"Il fago si attacca al batterio e ci mette dentro il suo DNA.", en:"The phage attaches to the bacterium and puts its DNA inside." },
      { k:"p", it:"Il batterio diventa una fabbrica di virus. Dopo poco tempo scoppia, ed escono tanti virus nuovi.", en:"The bacterium becomes a virus factory. After a short time it bursts, and lots of new viruses come out." }
  ]},
  /* grammar slot; without grammar, the choose-the-answer question is asked */
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Che cosa diventa il batterio dopo l'attacco?", askEn:"What does the bacterium become after the attack?",
      opts:[ { it:"Una fabbrica di virus", en:"A virus factory" }, { it:"Una fabbrica di yogurt", en:"A yogurt factory" }, { it:"Un batterio più forte", en:"A stronger bacterium" } ], ok:0,
      good:"Giusto!", bad:"Quasi!", fact:"Una fabbrica di virus: alla fine scoppia, ed escono virus nuovi.", factEn:"A virus factory: in the end it bursts, and new viruses come out." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Piccoli e pericolosi" },
      { k:"p", it:"Ma non tutti i batteri muoiono. Alcuni sopravvivono all'attacco.", en:"But not all the bacteria die. Some survive the attack." },
      { k:"p", it:"Come fanno? Per molti anni nessuno lo sa.", en:"How do they do it? For many years nobody knows." }
  ]},
  /* question 3 · format B "Chi è più grande?" */
  { type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più grande: un batterio o un fago?", askEn:"Which is bigger: a bacterium or a phage?",
    a:{ it:"il batterio", en:"the bacterium", size:"circa 2 micrometri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><rect x="12" y="24" width="76" height="32" rx="16" fill="#9ccf9a" stroke="#4f8f4c" stroke-width="2.5"/><path d="M30 40 q8 -8 16 0 t16 0" fill="none" stroke="#4f8f4c" stroke-width="2"/></svg>' },
    b:{ it:"il fago", en:"the phage", size:"circa 0,2 micrometri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><g transform="translate(50 40) scale(.22) translate(-50 -40)"><path d="M50 10 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="4"/><rect x="47.5" y="33" width="5" height="20" fill="#6a52a3"/><path d="M50 53 l-14 14 M50 53 l14 14 M50 53 l-6 16 M50 53 l6 16" stroke="#6a52a3" stroke-width="4" stroke-linecap="round"/></g></svg>' },
    ok:0, fact:"Il batterio è molto più grande: circa dieci volte più lungo. Il fago è piccolo, ma pericoloso!", factEn:"The bacterium is much bigger: about ten times longer. The phage is small, but dangerous!" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il segreto dello yogurt" },
      { k:"p", it:"Un'azienda danese, Danisco, prepara i batteri per lo yogurt e per il formaggio. Per loro i fagi sono un grande problema.", en:"A Danish company, Danisco, prepares the bacteria for yogurt and cheese. For them, phages are a big problem." },
      { k:"p", it:"Nel 2007 due scienziati, Rodolphe Barrangou e Philippe Horvath, scoprono una cosa incredibile: i batteri che sopravvivono hanno un pezzo del virus nel loro DNA!", en:"In 2007 two scientists, Rodolphe Barrangou and Philippe Horvath, discover something incredible: the bacteria that survive have a piece of the virus in their DNA!" },
      { k:"fox", it:"Un pezzo del nemico nel DNA? Come una foto segnaletica!", en:"A piece of the enemy in their DNA? Like a mugshot!" }
  ]},
  /* question 4 · format 9 "Scrivi la parola" */
  { type:"quiz", q:"scrivi", cta:"Continua", before:"Lo yogurt è fatto con il latte e con i", after:".", word:"batteri",
    en:"Yogurt is made with milk and with bacteria.", say:"Lo yogurt è fatto con il latte e con i batteri.", sayEn:"Yogurt is made with milk and with bacteria." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Una memoria?" },
      { k:"p", it:"I batteri si ricordano dei virus? Sembra impossibile.", en:"Do bacteria remember viruses? It seems impossible." },
      { k:"p", it:"Ma qualcuno lo aveva già capito, anni prima… in Spagna, in mezzo al sale.", en:"But someone had already understood it, years before… in Spain, in the middle of the salt." }
  ]},
  { type:"end" }
],
  next: { it:"Le saline di Alicante", en:"The salt pans of Alicante", img:"../../images/a029546bf65a.jpg", pos:"50% 50%", alt:"Un batterio a forma di bastoncino al microscopio elettronico", credit:"CDC / Evangeline Sowers, Janice Carr", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg",
  qEn:"A young Spanish scientist, a pink lake and some very strange letters." },
  disc: { id:"crispr1/yogurt:fact", it:"Il fago", en:"The phage",
  fact:"I fagi sono virus che attaccano solo i batteri. Sulla Terra ci sono più fagi che stelle nell'universo.", factEn:"Phages are viruses that attack only bacteria. There are more phages on Earth than stars in the universe." },
  words: [ { it:"il virus", en:"the virus" }, { it:"il batterio", en:"the bacterium" }, { it:"la guerra", en:"the war" }, { it:"il nemico", en:"the enemy" } ]
  },
saline: {
  meta: { id:"saline", n:2, it:"Le saline di Alicante", en:"The salt pans of Alicante", key:"lingualecta:crispr1:saline:v1",
    hero:"batterio", found:"sale", kind:"lab", loot:"sale", addSay:"Aggiunto al tuo laboratorio!", nextId:"memoria",
    endFox:{ it:"Guarda! Nello scrigno c'è un barattolo di sale rosa…", en:"Look! There's a jar of pink salt in the chest…" },
    lab:{ n:18, sym:"Hf" } },
  warm: [
    { it:"il sale", en:"salt", c:["#d07a9a","#a8587a","#86455f"] },
    { it:"ripetere", en:"to repeat", c:["#3f7fbf","#2a5f99","#214a78"] },
    { it:"strano", en:"strange", c:["#7a5aa6","#563c7d","#432f61"] },
    { it:"rosa", en:"pink", c:["#e07a8a","#b3576a","#8f4454"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Spagna, 1989" },
      { k:"fig", f:"spagna" },
      { k:"p", it:"I batteri combattono contro i virus. Ma come? La risposta arriva da un posto lontano e molto salato.", en:"Bacteria fight against viruses. But how? The answer comes from a faraway, very salty place." },
      { k:"p", it:"Nel 1989 un giovane studente spagnolo, Francisco Mojica, studia un microbo molto strano.", en:"In 1989 a young Spanish student, Francisco Mojica, is studying a very strange microbe." },
      { k:"p", it:"Questo microbo vive nelle saline di Santa Pola, vicino ad Alicante. Ama il sale: la sua acqua è molto più salata del mare!", en:"This microbe lives in the salt pans of Santa Pola, near Alicante. It loves salt: its water is much saltier than the sea!" }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Acqua rosa" },
      { k:"fig", f:"saline" },
      { k:"p", it:"In alcune saline l'acqua è rosa! Il colore viene da piccolissimi esseri viventi che amano il sale.", en:"In some salt pans the water is pink! The colour comes from tiny living things that love salt." },
      { k:"p", it:"E i fenicotteri? Diventano rosa perché mangiano i piccoli animali di quest'acqua.", en:"And the flamingos? They turn pink because they eat the little animals in this water." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"L'acqua delle saline è rosa per colpa dei fenicotteri.", en:"The water in the salt pans is pink because of the flamingos.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"È il contrario: i piccoli esseri viventi colorano l'acqua, e i fenicotteri diventano rosa mangiando.", factEn:"It's the other way round: the tiny living things colour the water, and the flamingos turn pink by eating." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Lettere che si ripetono" },
      { k:"fig", f:"ripetizioni" },
      { k:"p", it:"Mojica legge il DNA del suo microbo. E trova una cosa strana: un pezzo di circa trenta lettere che si ripete, si ripete, si ripete…", en:"Mojica reads his microbe's DNA. And he finds something strange: a piece of about thirty letters that repeats, and repeats, and repeats…" },
      { k:"p", it:"Tra una ripetizione e l'altra c'è sempre un pezzo diverso. Che cosa sono? Mojica non lo sa, ma non smette di pensarci.", en:"Between one repeat and the next there's always a different piece. What are they? Mojica doesn't know, but he can't stop thinking about it." }
    ]},
    /* grammar slot; without grammar, the complete-the-sentence question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Nel DNA del microbo c'è un pezzo di trenta lettere che si", after:".", en:"In the microbe's DNA there's a piece of thirty letters that …",
        opts:["ripete","rompe","mangia"], ok:0,
        good:"Giusto!", bad:"No: si ripete!", say:"Nel DNA del microbo c'è un pezzo di trenta lettere che si ripete.", sayEn:"In the microbe's DNA there's a piece of thirty letters that repeats." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un nome difficile" },
      { k:"p", it:"Nel 2001 Mojica e un collega olandese, Ruud Jansen, danno un nome a queste ripetizioni: CRISPR.", en:"In 2001 Mojica and a Dutch colleague, Ruud Jansen, give these repeats a name: CRISPR." },
      { k:"p", it:"Si legge «crisper». In inglese è un nome lungo e difficile, ma tutti dicono solo CRISPR.", en:"You say it 'crisper'. In English it's a long, difficult name, but everyone just says CRISPR." }
    ]},
    /* question 3 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something from the salt pans is talking.",
      clues:[ "Amo il sale.", "Vivo nelle saline di Santa Pola.", "Nel mio DNA ci sono lettere che si ripetono." ],
      cluesEn:[ "I love salt.", "I live in the salt pans of Santa Pola.", "In my DNA there are letters that repeat." ],
      opts:["un fenicottero","il microbo di Mojica","un fago"], ok:1, tag:"Bravissimo!",
      solved:"Sono il microbo di Mojica: un piccolo amico del sale!", solvedEn:"I'm Mojica's microbe: a little friend of salt!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il segreto dei pezzi diversi" },
      { k:"p", it:"Nel 2003 Mojica capisce il segreto: i pezzi diversi vengono dai virus!", en:"In 2003 Mojica understands the secret: the different pieces come from viruses!" },
      { k:"p", it:"Il microbo conserva un pezzo di ogni virus che lo attacca. È la sua memoria.", en:"The microbe keeps a piece of every virus that attacks it. It's its memory." },
      { k:"fox", it:"Allora i microbi hanno… un album di foto dei nemici!", en:"So microbes have… a photo album of their enemies!" }
    ]},
    /* question 4 · format G "Ripeti a voce" (speaking) */
    { type:"quiz", q:"ripeti", cta:"Continua", line:"Il microbo ha una memoria.", en:"The microbe has a memory." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Nessuno ci crede" },
      { k:"p", it:"Mojica scrive un articolo. Ma molte riviste dicono di no: l'idea sembra troppo strana.", en:"Mojica writes an article. But many journals say no: the idea seems too strange." },
      { k:"p", it:"Finalmente lo pubblica nel 2005. Ma come funziona questa memoria? Lo scopri nella prossima lezione.", en:"He finally publishes it in 2005. But how does this memory work? You'll find out in the next lesson." }
    ]},
    { type:"end" }
  ],
  next: { it:"La memoria dei batteri", en:"The bacteria's memory", img:"../../images/be344de0795a.avif", pos:"50% 50%", alt:"Tanti piccoli virus con la testa rotonda attaccati a un batterio, al microscopio elettronico", credit:"Professor Graham Beards", url:"https://commons.wikimedia.org/wiki/File:Phage.jpg",
    qEn:"A photo of the enemy, a copy, and a protein that patrols the cell." },
  disc: { id:"crispr1/saline:fact", it:"Il microbo del sale", en:"The salt microbe",
    fact:"Nelle saline di Santa Pola, Francisco Mojica trova nel DNA di un microbo delle lettere che si ripetono: CRISPR.", factEn:"In the salt pans of Santa Pola, Francisco Mojica finds repeating letters in a microbe's DNA: CRISPR." },
  words: [ { it:"il sale", en:"salt" }, { it:"ripetere", en:"to repeat" }, { it:"strano", en:"strange" }, { it:"rosa", en:"pink" } ]
},
memoria: {
  meta: { id:"memoria", n:3, it:"La memoria dei batteri", en:"The bacteria's memory", key:"lingualecta:crispr1:memoria:v1",
    hero:"fagi", found:"album", kind:"lab", loot:"album", addSay:"Aggiunto al tuo laboratorio!", nextId:"forbici",
    endFox:{ it:"Guarda! Nello scrigno c'è un album con le foto dei virus…", en:"Look! There's an album with photos of viruses in the chest…" },
    lab:{ n:19, sym:"Cr" } },
  warm: [
    { it:"la memoria", en:"the memory", c:["#3f7fa3","#1d4a6b","#163a55"] },
    { it:"tagliare", en:"to cut", c:["#c0503a","#94392a","#742d21"] },
    { it:"riconoscere", en:"to recognise", c:["#4f9a5a","#2f7240","#245a32"] },
    { it:"la copia", en:"the copy", c:["#d08a3a","#a8661f","#864f16"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Tre passi" },
      { k:"fig", f:"bacheca" },
      { k:"p", it:"Mojica ha trovato pezzi di DNA dei virus dentro i batteri. Perché sono lì? Oggi scopriamo il segreto: i batteri hanno una memoria!", en:"Mojica found pieces of virus DNA inside bacteria. Why are they there? Today we discover the secret: bacteria have a memory!" },
      { k:"p", it:"Come funziona la memoria dei batteri? In tre passi.", en:"How does the bacteria's memory work? In three steps." },
      { k:"p", it:"È come in un film di polizia, con le foto dei criminali sul muro.", en:"It's like a police film, with photos of the criminals on the wall." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"1 · La foto" },
      { k:"fig", f:"foto" },
      { k:"p", it:"Un virus attacca. Se il batterio sopravvive, taglia un piccolo pezzo del DNA del virus.", en:"A virus attacks. If the bacterium survives, it cuts a small piece of the virus's DNA." },
      { k:"p", it:"Poi lo mette nel suo DNA, tra le ripetizioni CRISPR. Come una foto nuova nell'album.", en:"Then it puts it into its own DNA, between the CRISPR repeats. Like a new photo in the album." }
    ]},
    /* question 1 · format 7 "Tocca la parola" */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «enemy».",
      toks:["Il","batterio","conserva","la","foto","del","nemico."], ok:6, en:"The bacterium keeps the enemy's photo.",
      good:"Giusto! Nemico = enemy.", bad:"No: nemico = enemy." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"2 · La copia" },
      { k:"p", it:"Il batterio fa una copia della foto. Questa copia non è di DNA, ma di RNA, un cugino del DNA.", en:"The bacterium makes a copy of the photo. This copy isn't made of DNA, but of RNA, a cousin of DNA." },
      { k:"p", it:"Poi dà la copia a una proteina speciale: Cas. Cas è come un poliziotto con la foto in tasca.", en:"Then it gives the copy to a special protein: Cas. Cas is like a police officer with the photo in his pocket." }
    ]},
    /* grammar slot; without grammar, the matching question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
        pairs:[ ["la memoria","memory"], ["tagliare","to cut"], ["il nemico","enemy"], ["la copia","copy"] ], order:[2,0,3,1],
        good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"3 · Il controllo" },
      { k:"fig", f:"pattuglia" },
      { k:"p", it:"Cas gira per tutta la cellula e controlla ogni pezzo di DNA che trova.", en:"Cas goes all around the cell and checks every piece of DNA it finds." },
      { k:"p", it:"Se il DNA è uguale alla foto, è il virus! Cas lo taglia, come con le forbici. E il virus non può più fare niente.", en:"If the DNA matches the photo, it's the virus! Cas cuts it, like with scissors. And the virus can't do anything any more." }
    ]},
    /* question 3 · format E "Parla con la volpe" (the fox plays the virus) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[
        { fox:{ it:"Ciao, batterio! Sono un fago. Posso entrare?", en:"Hi, bacterium! I'm a phage. Can I come in?" },
          opts:[ { it:"No! Ho la tua foto nel mio DNA!", en:"No! I've got your photo in my DNA!", ok:true },
                 { it:"Sì, certo, entra pure!", en:"Yes, of course, come on in!" } ] },
        { fox:{ it:"Ma come fai a riconoscermi?", en:"But how can you recognise me?" },
          opts:[ { it:"Cas controlla il tuo DNA.", en:"Cas checks your DNA.", ok:true },
                 { it:"Dal tuo cappello rosso.", en:"From your red hat." } ] }
      ],
      end:{ it:"Accidenti! Le forbici di Cas sono troppo veloci. Me ne vado!", en:"Drat! Cas's scissors are too fast. I'm off!" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un vaccino per batteri" },
      { k:"p", it:"Funziona un po' come un vaccino: dopo il primo incontro, il batterio riconosce il nemico.", en:"It works a bit like a vaccine: after the first meeting, the bacterium recognises the enemy." },
      { k:"p", it:"E i suoi figli? Quando il batterio si divide, copia anche l'album. Anche i figli hanno la memoria!", en:"And its children? When the bacterium divides, it copies the album too. The children have the memory as well!" }
    ]},
    /* question 4 · format 6 "Ascolta e scegli" (listening) */
    { type:"quiz", q:"ascolta", cta:"Continua",
      line:"Cas taglia il DNA del virus.", before:"Cas", after:"il DNA del virus.", en:"Cas cuts the virus's DNA.",
      opts:["taglia","mangia","copia"], ok:0,
      good:"Giusto! Hai sentito bene.", bad:"No: Cas taglia il DNA.", skipped:"Nessun problema! Era: Cas taglia il DNA del virus." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Un'idea pazzesca" },
      { k:"p", it:"Un poliziotto che trova un pezzo di DNA e lo taglia… E se diamo noi la foto a Cas?", en:"A police officer that finds a piece of DNA and cuts it… What if we give Cas the photo ourselves?" },
      { k:"p", it:"Nella prossima lezione: due scienziate trasformano questa idea in uno strumento per tutti.", en:"In the next lesson: two scientists turn this idea into a tool for everyone." }
    ]},
    { type:"end" }
  ],
  next: { it:"Le forbici con il GPS", en:"Scissors with GPS", img:"../../images/971d735c0dce.avif", pos:"50% 30%", alt:"Due ritratti uno accanto all'altro: Emmanuelle Charpentier e Jennifer Doudna", credit:"Hallbauer & Fioretti; Duncan.Hull / The Royal Society", url:"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg",
    qEn:"Two scientists, a walk in Puerto Rico, and scissors you can send anywhere." },
  disc: { id:"crispr1/memoria:fact", it:"L'album CRISPR", en:"The CRISPR album",
    fact:"I batteri conservano un pezzo di ogni virus nel loro DNA. La proteina Cas usa questa «foto» per riconoscere il virus e tagliarlo.", factEn:"Bacteria keep a piece of every virus in their DNA. The Cas protein uses this 'photo' to recognise the virus and cut it." },
  words: [ { it:"la memoria", en:"the memory" }, { it:"tagliare", en:"to cut" }, { it:"riconoscere", en:"to recognise" }, { it:"la copia", en:"the copy" } ]
},
forbici: {
  meta: { id:"forbici", n:4, it:"Le forbici con il GPS", en:"Scissors with GPS", key:"lingualecta:crispr1:forbici:v1",
    hero:"scienziate", found:"forbici", kind:"lab", nextId:"taglio", loot:"forbici", addSay:"Aggiunte al tuo laboratorio!",
    endFox:{ it:"Guarda! Nello scrigno ci sono delle forbici… con un GPS!", en:"Look! There are some scissors in the chest… with a GPS!" },
    lab:{ n:20, sym:"C9" } },
  warm: [
    { it:"la guida", en:"the guide", c:["#3f9a7a","#2a7258","#1f5a45"] },
    { it:"il premio", en:"the prize", c:["#d0a03a","#a87d1f","#866214"] },
    { it:"trovare", en:"to find", c:["#3f7fbf","#2a5f99","#214a78"] },
    { it:"preciso", en:"precise", c:["#8a5aa6","#663f7d","#4f3061"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Porto Rico, 2011" },
      { k:"fig", f:"sanjuan" },
      { k:"p", it:"Ultima lezione! I batteri usano CRISPR per tagliare i virus. E se noi lo usiamo per tagliare il DNA che vogliamo?", en:"Last lesson! Bacteria use CRISPR to cut viruses. What if we use it to cut whatever DNA we want?" },
      { k:"p", it:"Nel 2011 due scienziate si incontrano a un congresso a Porto Rico: la francese Emmanuelle Charpentier e l'americana Jennifer Doudna.", en:"In 2011 two scientists meet at a conference in Puerto Rico: the French Emmanuelle Charpentier and the American Jennifer Doudna." },
      { k:"p", it:"Fanno una passeggiata per le strade di San Juan e parlano di una proteina-forbice dei batteri: Cas9.", en:"They go for a walk through the streets of San Juan and talk about a bacterial scissor protein: Cas9." }
    ]},
    /* question 1 · format J "Tocca sulla foto" */
    { type:"quiz", q:"toccafoto", labelMax:70, cta:"Continua", p:"scienziate", ask:"Tocca Jennifer Doudna.", en:"Tap Jennifer Doudna. Hint: she's the one with fair hair.",
      at:[75,45], r:22, label:"Jennifer Doudna",
      fact:"A sinistra c'è Emmanuelle Charpentier, a destra Jennifer Doudna.", factEn:"On the left is Emmanuelle Charpentier, on the right Jennifer Doudna." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una guida di venti lettere" },
      { k:"fig", f:"gps" },
      { k:"p", it:"Cas9 trova il DNA giusto grazie a una guida: un pezzo di RNA di circa venti lettere.", en:"Cas9 finds the right DNA thanks to a guide: a piece of RNA about twenty letters long." },
      { k:"p", it:"La guida è come un indirizzo nel GPS. Cas9 va proprio lì e taglia.", en:"The guide is like an address in a GPS. Cas9 goes exactly there and cuts." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"2012: cambiamo la guida!" },
      { k:"fig", f:"cas9" },
      { k:"p", it:"Nel 2012 pubblicano una scoperta fantastica: se cambi la guida, Cas9 va dove vuoi tu!", en:"In 2012 they publish a fantastic discovery: if you change the guide, Cas9 goes wherever you want!" },
      { k:"p", it:"Non solo nel DNA dei virus: in qualsiasi DNA. Nelle piante, negli animali, nelle persone.", en:"Not only in viruses' DNA: in any DNA. In plants, in animals, in people." }
    ]},
    /* grammar slot; without grammar, the true-or-false question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"Cas9 può tagliare solo il DNA dei virus.", en:"Cas9 can only cut viruses' DNA.", ok:"f",
        good:"Giusto! È falso.", bad:"No, è falso!", fact:"Con la guida giusta, Cas9 può tagliare qualsiasi DNA.", factEn:"With the right guide, Cas9 can cut any DNA." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Uno strumento per tutti" },
      { k:"p", it:"Prima cambiare il DNA era lento, difficile e costoso. Con CRISPR diventa facile e veloce.", en:"Before, changing DNA was slow, difficult and expensive. With CRISPR it becomes easy and quick." },
      { k:"p", it:"In pochi anni migliaia di laboratori nel mondo usano queste forbici.", en:"Within a few years thousands of laboratories around the world are using these scissors." }
    ]},
    /* question 3 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"Quante lettere ha, più o meno, la guida di Cas9?", askEn:"About how many letters does Cas9's guide have?",
      opts:["2","20","2.000"], unit:"lettere", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Circa venti lettere bastano per trovare un solo posto tra tre miliardi!", factEn:"About twenty letters are enough to find one single place among three billion!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il premio Nobel" },
      { k:"p", it:"Nel 2020 Charpentier e Doudna vincono il premio Nobel per la chimica.", en:"In 2020 Charpentier and Doudna win the Nobel Prize in Chemistry." },
      { k:"p", it:"È la prima volta che due donne vincono insieme un Nobel per la scienza, senza un uomo.", en:"It's the first time two women win a science Nobel Prize together, without a man." }
    ]},
    /* question 4 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"Cas9 trova il posto giusto nel DNA grazie a una", after:".", en:"Cas9 finds the right place in the DNA thanks to a …",
      opts:["guida","chiave","lampada"], ok:0,
      good:"Giusto! Una guida.", bad:"No: grazie a una guida!", say:"Cas9 trova il posto giusto nel DNA grazie a una guida.", sayEn:"Cas9 finds the right place in the DNA thanks to a guide." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"E adesso?" },
      { k:"p", it:"Ora abbiamo delle forbici precise. Possiamo correggere la lettera sbagliata dell'anemia falciforme?", en:"Now we have precise scissors. Can we correct the wrong letter of sickle cell disease?" },
      { k:"p", it:"Lo scopri nella prossima lezione: CRISPR arriva in ospedale!", en:"You'll find out in the next lesson: CRISPR goes to hospital!" }
    ]},
    { type:"end" }
  ],
  next: { it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", img:"../../images/470e322e5a02.avif", pos:"50% 50%", alt:"Una doppia elica rosa e blu che brilla come il vetro", credit:"Illustrazione (AI)", url:"",
    qEn:"After the cut: how a cell repairs DNA, and a pencil that changes a single letter." },
  disc: { id:"crispr1/forbici:fact", it:"Le forbici Cas9", en:"The Cas9 scissors",
    fact:"Con una guida di circa venti lettere, Cas9 può tagliare il DNA in un posto preciso. Nobel per la chimica 2020.", factEn:"With a guide of about twenty letters, Cas9 can cut DNA in a precise place. Nobel Prize in Chemistry 2020." },
  words: [ { it:"la guida", en:"the guide" }, { it:"il premio", en:"the prize" }, { it:"trovare", en:"to find" }, { it:"preciso", en:"precise" } ]
},
taglio: {
  meta: { id:"taglio", n:5, it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", key:"lingualecta:crispr2:taglio:v1",
  hero:"elica", found:"matita", kind:"lab", loot:"matita", nextId:"victoria", addSay:"Aggiunta al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è una matita con la gomma… per il DNA!", en:"Look! There's a pencil with an eraser in the chest… for DNA!" },
  lab:{ n:21, sym:"Be" } },
  warm: [
  { it:"riparare", en:"to repair", c:["#1f8073","#16605a","#104a44"] },
  { it:"la matita", en:"the pencil", c:["#e0a03a","#b47d1d","#8f6214"] },
  { it:"la gomma", en:"the eraser", c:["#d07a9a","#a8587a","#86455f"] },
  { it:"lo strumento", en:"the tool", c:["#3f6fa3","#2a5079","#203e5e"] }
],
  spots: [],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Dopo il taglio" },
      { k:"fig", f:"sarto" },
      { k:"p", it:"Ora sai che Cas9 è una forbice per il DNA. Da questa lezione la vediamo al lavoro: negli ospedali e nei campi.", en:"Now you know Cas9 is a pair of scissors for DNA. From this lesson on we see it at work: in hospitals and in fields." },
      { k:"p", it:"Cas9 taglia il DNA nel posto giusto. Ma poi? Un DNA tagliato non può restare così.", en:"Cas9 cuts the DNA in the right place. But then what? Cut DNA can't stay like that." },
      { k:"p", it:"La cellula vede il taglio e lo ripara subito, come un sarto con ago e filo.", en:"The cell sees the cut and repairs it straight away, like a tailor with a needle and thread." }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una riparazione veloce" },
      { k:"fig", f:"colla" },
      { k:"p", it:"Di solito la cellula attacca i due pezzi molto in fretta. Ma spesso sbaglia: perde o aggiunge qualche lettera.", en:"Usually the cell sticks the two pieces back together very fast. But it often makes mistakes: it loses or adds a few letters." },
      { k:"p", it:"Così la ricetta non funziona più, e il gene si spegne. A volte è proprio quello che vogliamo!", en:"So the recipe doesn't work any more, and the gene switches off. Sometimes that's exactly what we want!" }
  ]},
  /* question 1 · format 2 "Vero o falso" */
  { type:"quiz", q:"vf", cta:"Continua", stmt:"Dopo il taglio, la cellula ripara sempre il DNA alla perfezione.", en:"After the cut, the cell always repairs the DNA perfectly.", ok:"f",
    good:"Giusto! È falso.", bad:"No, è falso!", fact:"Spesso la cellula sbaglia qualche lettera, e il gene si spegne.", factEn:"The cell often gets a few letters wrong, and the gene switches off." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Con un modello" },
      { k:"p", it:"Ma se diamo alla cellula un pezzo di DNA giusto, un modello, a volte lei copia il modello.", en:"But if we give the cell a piece of correct DNA, a template, sometimes it copies the template." },
      { k:"p", it:"Così possiamo correggere una lettera. Funziona, ma non sempre: è difficile.", en:"That way we can correct a letter. It works, but not always: it's difficult." }
  ]},
  /* grammar slot; without grammar, the complete-the-sentence question is asked */
  { type:"quiz", q:"slot", cta:"Continua", own:PG2,
    fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"La cellula ripara il taglio come un sarto con ago e", after:".", en:"The cell repairs the cut like a tailor with a needle and …",
      opts:["filo","forchetta","pane"], ok:0,
      good:"Giusto! Ago e filo.", bad:"No: con ago e filo!", say:"La cellula ripara il taglio come un sarto con ago e filo.", sayEn:"The cell repairs the cut like a tailor with a needle and thread." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La matita e la gomma" },
      { k:"fig", f:"matita" },
      { k:"p", it:"Nel 2016 lo scienziato americano David Liu inventa uno strumento nuovo: il «base editing».", en:"In 2016 the American scientist David Liu invents a new tool: 'base editing'." },
      { k:"p", it:"Non taglia il DNA. Cambia una sola lettera, per esempio una A in una G. È come una matita con la gomma!", en:"It doesn't cut the DNA. It changes just one letter, for example an A into a G. It's like a pencil with an eraser!" }
  ]},
  /* question 3 · format C "Chi sono?" */
  { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? A new tool is talking.",
    clues:[ "Non taglio il DNA.", "Cambio una sola lettera.", "Sono come una matita con la gomma." ],
    cluesEn:[ "I don't cut DNA.", "I change just one letter.", "I'm like a pencil with an eraser." ],
    opts:["Cas9 con le forbici","il base editing","un fago"], ok:1, tag:"Bravissimo!",
    solved:"Sono il base editing: correggo una lettera senza tagliare!", solvedEn:"I'm base editing: I correct a letter without cutting!" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tre strumenti" },
      { k:"p", it:"Oggi gli scienziati hanno tre strumenti: le forbici per spegnere un gene, la matita per cambiare una lettera, e il «prime editing» per riscrivere una piccola parola.", en:"Today scientists have three tools: scissors to switch off a gene, a pencil to change one letter, and 'prime editing' to rewrite a short word." },
      { k:"p", it:"Ma funzionano davvero nelle persone? Nella prossima lezione conosci Victoria.", en:"But do they really work in people? In the next lesson you'll meet Victoria." }
  ]},
  /* question 4 · format 6 "Ascolta e scegli" (listening) */
  { type:"quiz", q:"ascolta", cta:"Continua",
    line:"La matita cambia una sola lettera.", before:"La matita cambia una sola", after:".", en:"The pencil changes just one letter.",
    opts:["lettera","ricetta","forbice"], ok:0,
    good:"Giusto! Hai sentito bene.", bad:"No: una sola lettera.", skipped:"Nessun problema! Era: una sola lettera." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dal laboratorio all'ospedale" },
      { k:"p", it:"Forbici, matita e gomma: gli strumenti ci sono.", en:"Scissors, pencil and eraser: the tools are there." },
      { k:"p", it:"Ora tocca ai dottori. Chi è il primo paziente?", en:"Now it's the doctors' turn. Who is the first patient?" }
  ]},
  { type:"end" }
],
  next: { it:"La cura di Victoria", en:"Victoria's cure", img:"../../images/cr2-sangue.svg", pos:"50% 50%", alt:"Disegno: globuli rossi rotondi e globuli rossi a falce nel sangue", credit:"Disegno di LinguaLecta", url:"",
  qEn:"A woman from Mississippi, a disease of one letter, and the world's first CRISPR medicine." },
  disc: { id:"crispr2/taglio:fact", it:"La matita del DNA", en:"The DNA pencil",
  fact:"Il base editing cambia una sola lettera del DNA senza tagliarlo, come una matita con la gomma.", factEn:"Base editing changes one letter of DNA without cutting it, like a pencil with an eraser." },
  words: [ { it:"riparare", en:"to repair" }, { it:"la matita", en:"the pencil" }, { it:"la gomma", en:"the eraser" }, { it:"lo strumento", en:"the tool" } ]
},
victoria: {
  meta: { id:"victoria", n:6, it:"La cura di Victoria", en:"Victoria's cure", key:"lingualecta:crispr2:victoria:v1",
    hero:"sangue", found:"medicina", kind:"lab", loot:"medicina", addSay:"Aggiunta al tuo laboratorio!", nextId:"kj",
    endFox:{ it:"Guarda! Nello scrigno c'è una piccola sacca… con le cellule di Victoria!", en:"Look! There's a small bag in the chest… with Victoria's cells!" },
    lab:{ n:22, sym:"Cv" } },
  warm: [
    { it:"la cura", en:"the cure, the treatment", c:["#1f8073","#16605a","#104a44"] },
    { it:"il paziente", en:"the patient", c:["#3f7fbf","#2a5f99","#214a78"] },
    { it:"il dolore", en:"the pain", c:["#c0503a","#94392a","#742d21"] },
    { it:"guarire", en:"to get better, to heal", c:["#4f9a5a","#2f7240","#245a32"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Mississippi, Stati Uniti" },
      { k:"fig", f:"famiglia" },
      { k:"p", it:"Ora sai come si corregge il DNA. Ma funziona su una persona vera? Oggi conosciamo la prima paziente.", en:"Now you know how DNA is corrected. But does it work on a real person? Today we meet the first patient." },
      { k:"p", it:"Victoria Gray è una mamma americana. Ha quattro figli e ha l'anemia falciforme dalla nascita.", en:"Victoria Gray is an American mum. She has four children and has had sickle cell disease since birth." },
      { k:"p", it:"Ti ricordi? Una sola lettera sbagliata, e i globuli rossi diventano come una falce. Per Victoria vuol dire crisi di dolore e tante notti in ospedale.", en:"Do you remember? One wrong letter, and red blood cells become like a sickle. For Victoria it means pain crises and many nights in hospital." }
    ]},
    /* question 1 · format 7 "Tocca la parola" */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «pain».",
      toks:["Victoria","ha","tante","crisi","di","dolore."], ok:5, en:"Victoria has many pain crises.",
      good:"Giusto! Dolore = pain.", bad:"No: dolore = pain." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Luglio 2019" },
      { k:"p", it:"Nel 2019, a Nashville, Victoria diventa la prima paziente americana curata con CRISPR.", en:"In 2019, in Nashville, Victoria becomes the first American patient treated with CRISPR." },
      { k:"p", it:"I dottori prendono le sue cellule del sangue, le cambiano in laboratorio con CRISPR e poi le rimettono nel suo corpo.", en:"The doctors take her blood cells, change them in the lab with CRISPR and then put them back into her body." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il trucco del neonato" },
      { k:"fig", f:"neonato" },
      { k:"p", it:"Ecco il trucco: prima di nascere, ogni bambino usa un'altra emoglobina, quella del neonato. Dopo la nascita il corpo la spegne.", en:"Here's the trick: before being born, every baby uses a different haemoglobin, the newborn kind. After birth the body switches it off." },
      { k:"p", it:"CRISPR non corregge la lettera sbagliata: riaccende l'emoglobina del neonato. E i globuli rossi tornano rotondi.", en:"CRISPR doesn't correct the wrong letter: it switches the newborn haemoglobin back on. And the red blood cells become round again." }
    ]},
    /* grammar slot; without grammar, the true-or-false question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG2,
      fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"La cura di Victoria corregge la lettera sbagliata.", en:"Victoria's treatment corrects the wrong letter.", ok:"f",
        good:"Giusto! È falso.", bad:"No, è falso!", fact:"Non corregge la lettera: riaccende l'emoglobina del neonato.", factEn:"It doesn't correct the letter: it switches the newborn haemoglobin back on." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La prima medicina CRISPR" },
      { k:"p", it:"Funziona! Dopo la cura Victoria non ha più crisi di dolore. Può giocare con i suoi figli.", en:"It works! After the treatment Victoria has no more pain crises. She can play with her children." },
      { k:"p", it:"Il 16 novembre 2023 il Regno Unito approva questa cura: si chiama Casgevy, ed è la prima medicina CRISPR del mondo. A dicembre arrivano anche gli Stati Uniti.", en:"On 16 November 2023 the United Kingdom approves this treatment: it's called Casgevy, and it's the world's first CRISPR medicine. In December the United States follow." }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Negli Stati Uniti, quanto costa la cura?", askEn:"In the United States, how much does the treatment cost?",
      min:0, max:5, step:0.1, start:0.5, truth:2.2, near:0.4, per:1, unit:"milioni di dollari", legend:"= 1 milione", pre:"circa ", aria:"Quanti milioni di dollari?",
      fact:"Circa 2,2 milioni di dollari! È molto cara: per questo non tutti i malati possono averla.", factEn:"About 2.2 million dollars! It's very expensive: that's why not every patient can have it." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Non è facile" },
      { k:"p", it:"La cura è lunga e difficile: prima servono medicine forti, poi settimane in ospedale.", en:"The treatment is long and hard: first strong medicines are needed, then weeks in hospital." },
      { k:"p", it:"Ma per tante persone è una speranza nuova.", en:"But for many people it's a new hope." }
    ]},
    /* question 4 · format 9 "Scrivi la parola" */
    { type:"quiz", q:"scrivi", cta:"Continua", before:"Dopo la cura, Victoria non ha più crisi di", after:".", word:"dolore",
      en:"After the treatment, Victoria has no more pain crises.", say:"Dopo la cura, Victoria non ha più crisi di dolore.", sayEn:"After the treatment, Victoria has no more pain crises." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Una cura per tutti?" },
      { k:"p", it:"La cura di Victoria funziona per molte persone con la stessa malattia.", en:"Victoria's treatment works for many people with the same disease." },
      { k:"p", it:"Ma se la tua malattia è rarissima? Nella prossima lezione: una medicina fatta per un solo bambino.", en:"But what if your disease is extremely rare? In the next lesson: a medicine made for one single child." }
    ]},
    { type:"end" }
  ],
  next: { it:"Il piccolo KJ", en:"Little KJ", img:"../../images/cr2-kj.svg", pos:"50% 50%", alt:"Disegno: tante piccole bolle luminose che vanno verso il fegato", credit:"Disegno di LinguaLecta", url:"",
    qEn:"One baby, one wrong letter, and six months to make a medicine just for him." },
  disc: { id:"crispr2/victoria:fact", it:"La prima medicina CRISPR", en:"The first CRISPR medicine",
    fact:"Casgevy, approvata nel Regno Unito il 16 novembre 2023, è la prima medicina CRISPR del mondo. Victoria Gray è stata la prima paziente americana.", factEn:"Casgevy, approved in the UK on 16 November 2023, is the world's first CRISPR medicine. Victoria Gray was the first American patient." },
  words: [ { it:"la cura", en:"the cure, the treatment" }, { it:"il paziente", en:"the patient" }, { it:"il dolore", en:"the pain" }, { it:"guarire", en:"to get better, to heal" } ]
},
kj: {
  meta: { id:"kj", n:7, it:"Il piccolo KJ", en:"Little KJ", key:"lingualecta:crispr2:kj:v1",
    hero:"kj", found:"bolla", kind:"lab", loot:"bolla", addSay:"Aggiunta al tuo laboratorio!", nextId:"piatto",
    endFox:{ it:"Guarda! Nello scrigno c'è una piccola bolla che brilla…", en:"Look! There's a small shining bubble in the chest…" },
    lab:{ n:23, sym:"Np" } },
  warm: [
    { it:"il bambino", en:"the child, the baby", c:["#e0a03a","#b47d1d","#8f6214"] },
    { it:"raro", en:"rare", c:["#8a5aa6","#663f7d","#4f3061"] },
    { it:"il fegato", en:"the liver", c:["#a8432a","#86331f","#6b2818"] },
    { it:"su misura", en:"made to measure", c:["#1f8073","#16605a","#104a44"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Philadelphia, agosto 2024" },
      { k:"fig", f:"culla" },
      { k:"p", it:"Victoria ha una malattia che hanno tante persone. Ma se una malattia è rarissima, e ce l'ha solo un bambino? Questa è una storia vera, di pochi mesi fa.", en:"Victoria has a disease that lots of people have. But what if a disease is extremely rare, and only one baby has it? This is a true story, from a few months ago." },
      { k:"p", it:"Nasce un bambino. I suoi genitori lo chiamano KJ. Ma dopo pochi giorni KJ sta molto male.", en:"A baby is born. His parents call him KJ. But after a few days KJ is very ill." },
      { k:"p", it:"Nel suo DNA c'è una lettera sbagliata, in un gene del fegato. È una malattia rarissima.", en:"In his DNA there's a wrong letter, in a liver gene. It's an extremely rare disease." }
    ]},
    /* question 1 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"I dottori vogliono fare una medicina solo per KJ. Quanti mesi servono, secondo te?", askEn:"The doctors want to make a medicine just for KJ. How many months does it take, do you think?",
      opts:["2","6","24"], unit:"mesi", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Circa sei mesi! Di solito per una medicina nuova servono tanti anni.", factEn:"About six months! A new medicine usually takes many years." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il fegato in difficoltà" },
      { k:"p", it:"Il fegato di KJ non riesce a pulire il sangue da una sostanza: l'ammoniaca. Se l'ammoniaca sale, è pericolosa per il cervello.", en:"KJ's liver can't clean a substance out of his blood: ammonia. If the ammonia goes up, it's dangerous for the brain." },
      { k:"p", it:"KJ deve stare in ospedale e mangiare una dieta speciale. Ma non basta.", en:"KJ has to stay in hospital and eat a special diet. But it's not enough." }
    ]},
    /* grammar slot; without grammar, the matching question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG2,
      fallback:{ type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
        pairs:[ ["il bambino","child"], ["raro","rare"], ["il fegato","liver"], ["i genitori","parents"] ], order:[2,0,3,1],
        good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una medicina su misura" },
      { k:"p", it:"I dottori, guidati da Kiran Musunuru e Rebecca Ahrens-Nicklas, decidono di provare: una «matita» del DNA fatta solo per la lettera di KJ.", en:"The doctors, led by Kiran Musunuru and Rebecca Ahrens-Nicklas, decide to try: a DNA 'pencil' made just for KJ's letter." },
      { k:"p", it:"Come un vestito su misura: va bene per una sola persona al mondo.", en:"Like a made-to-measure suit: it fits only one person in the world." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il viaggio della medicina" },
      { k:"fig", f:"bolle" },
      { k:"p", it:"La medicina viaggia nel sangue dentro piccolissime bolle di grasso. Le bolle vanno soprattutto nel fegato.", en:"The medicine travels in the blood inside tiny bubbles of fat. The bubbles go mostly to the liver." },
      { k:"p", it:"Lì la matita trova la lettera sbagliata e la cambia.", en:"There the pencil finds the wrong letter and changes it." }
    ]},
    /* question 3 · format B "Chi è più grande?" */
    { type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più grande: un globulo rosso o una bolla di grasso con la medicina?", askEn:"Which is bigger: a red blood cell or a bubble of fat with the medicine?",
      a:{ it:"il globulo rosso", en:"the red blood cell", size:"circa 7 micrometri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><ellipse cx="50" cy="40" rx="34" ry="28" fill="#e0574c"/><ellipse cx="50" cy="40" rx="14" ry="11" fill="#a82a22" opacity=".45"/></svg>' },
      b:{ it:"la bolla di grasso", en:"the fat bubble", size:"circa 0,1 micrometri", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><circle cx="50" cy="40" r="2.6" fill="#f4d03f" stroke="#c9a227" stroke-width=".8"/><circle cx="50" cy="40" r="9" fill="none" stroke="#c9a227" stroke-width="1" stroke-dasharray="2 2" opacity=".6"/></svg>' },
      ok:0, fact:"Il globulo rosso è molto più grande: circa settanta volte! Le bolle sono piccolissime, per questo arrivano dappertutto.", factEn:"The red blood cell is much bigger: about seventy times! The bubbles are tiny, that's why they get everywhere." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"A casa!" },
      { k:"p", it:"KJ riceve la prima dose a febbraio 2025, poi altre due. La medicina funziona, e KJ può mangiare di più.", en:"KJ gets the first dose in February 2025, then two more. The medicine works, and KJ can eat more." },
      { k:"p", it:"A giugno 2025, dopo mesi in ospedale, KJ torna finalmente a casa con i suoi genitori.", en:"In June 2025, after months in hospital, KJ finally goes home with his parents." }
    ]},
    /* question 4 · format G "Ripeti a voce" (speaking) */
    { type:"quiz", q:"ripeti", cta:"Continua", line:"KJ torna a casa con i suoi genitori.", en:"KJ goes home with his parents." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Una porta aperta" },
      { k:"p", it:"KJ è il primo bambino curato con una medicina CRISPR fatta solo per lui. I dottori sperano di fare lo stesso per altri bambini.", en:"KJ is the first child treated with a CRISPR medicine made just for him. The doctors hope to do the same for other children." },
      { k:"p", it:"E fuori dall'ospedale? Nella prossima lezione: CRISPR nel piatto!", en:"And outside the hospital? In the next lesson: CRISPR on your plate!" }
    ]},
    { type:"end" }
  ],
  next: { it:"CRISPR nel piatto", en:"CRISPR on your plate", img:"../../images/pizza-sanmarzano.avif", pos:"50% 60%", alt:"Pomodori lunghi su una pianta: alcuni rossi, altri ancora verdi", credit:"Goldlocki", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg",
    qEn:"A tomato from Japan, a new law in Europe, and a question at the market." },
  disc: { id:"crispr2/kj:fact", it:"La bolla di grasso", en:"The fat bubble",
    fact:"Nel 2025 KJ è il primo bambino curato con una medicina CRISPR fatta solo per lui. La medicina arriva al fegato dentro piccolissime bolle di grasso.", factEn:"In 2025 KJ is the first child treated with a CRISPR medicine made just for him. The medicine reaches the liver inside tiny bubbles of fat." },
  words: [ { it:"il bambino", en:"the child, the baby" }, { it:"raro", en:"rare" }, { it:"il fegato", en:"the liver" }, { it:"su misura", en:"made to measure" } ]
},
piatto: {
  meta: { id:"piatto", n:8, it:"CRISPR nel piatto", en:"CRISPR on your plate", key:"lingualecta:crispr2:piatto:v1", last:true,
    hero:"pomodori", found:"pomodoro", kind:"lab", loot:"pomodoro", addSay:"Aggiunto al tuo laboratorio!",
    endFox:{ it:"Guarda! Nello scrigno c'è un pomodoro… con un'etichetta giapponese!", en:"Look! There's a tomato in the chest… with a Japanese label!" },
    lab:{ n:24, sym:"Po" } },
  warm: [
    { it:"il pomodoro", en:"the tomato", c:["#d0503a","#a8392a","#86301f"] },
    { it:"il mercato", en:"the market", c:["#d08a3a","#a8661f","#864f16"] },
    { it:"la legge", en:"the law", c:["#3f6fa3","#2a5079","#203e5e"] },
    { it:"comprare", en:"to buy", c:["#4f9a5a","#2f7240","#245a32"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Dall'ospedale alla cucina" },
      { k:"fig", f:"campo" },
      { k:"p", it:"Ultima lezione! CRISPR cura le persone. Ma può cambiare anche quello che mangiamo.", en:"Last lesson! CRISPR treats people. But it can also change what we eat." },
      { k:"p", it:"CRISPR non serve solo ai dottori. Anche i contadini lo usano, per avere piante più forti o più buone.", en:"CRISPR isn't only useful to doctors. Farmers use it too, to get stronger or tastier plants." },
      { k:"p", it:"Secondo te, qual è stato il primo cibo CRISPR in vendita?", en:"What do you think was the first CRISPR food on sale?" }
    ]},
    /* question 1 · format I "Quale foto?" */
    { type:"quiz", q:"foto", cta:"Continua", ask:"Qual è il primo cibo CRISPR in vendita?", askEn:"Which is the first CRISPR food on sale?",
      photos:["spaghetti","pomodori","margherita"], ok:1,
      fact:"Il pomodoro! Nel 2021 in Giappone arriva un pomodoro CRISPR con più GABA, una sostanza che aiuta a stare calmi.", factEn:"The tomato! In 2021 a CRISPR tomato with more GABA arrives in Japan, a substance that helps you stay calm." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il pomodoro giapponese" },
      { k:"p", it:"Gli scienziati spengono un pezzo di un gene del pomodoro. Così il pomodoro produce più GABA.", en:"The scientists switch off a part of one of the tomato's genes. That way the tomato makes more GABA." },
      { k:"p", it:"Nel pomodoro non c'è DNA di altri esseri viventi: c'è solo il suo DNA, con un piccolo taglio.", en:"There's no DNA from other living things in the tomato: there's only its own DNA, with a small cut." }
    ]},
    /* grammar slot; without grammar, the choose-the-answer question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG2,
      fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Che cosa c'è nel DNA del pomodoro GABA?", askEn:"What is in the GABA tomato's DNA?",
        opts:[ { it:"Solo il suo DNA, con un piccolo taglio", en:"Only its own DNA, with a small cut" }, { it:"DNA di pesce", en:"Fish DNA" }, { it:"DNA di un virus", en:"A virus's DNA" } ], ok:0,
        good:"Giusto!", bad:"Quasi!", fact:"Solo il suo DNA: gli scienziati hanno spento un pezzo di un gene.", factEn:"Only its own DNA: the scientists switched off a part of one gene." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"E in Europa?" },
      { k:"fig", f:"legge" },
      { k:"p", it:"In Europa per molti anni le piante CRISPR hanno le stesse regole degli OGM, molto severe.", en:"In Europe, for many years, CRISPR plants have the same rules as GMOs, very strict ones." },
      { k:"p", it:"Nel 2026 l'Unione Europea approva una nuova legge: molte piante con piccoli cambiamenti, senza DNA di altri esseri viventi, saranno trattate come piante normali.", en:"In 2026 the European Union approves a new law: many plants with small changes, without DNA from other living things, will be treated like normal plants." }
    ]},
    /* question 3 · format E "Parla con la volpe" (at the market) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[
        { fox:{ it:"Buongiorno! Vuole un chilo di pomodori GABA?", en:"Good morning! Would you like a kilo of GABA tomatoes?" },
          opts:[ { it:"Che cosa sono i pomodori GABA?", en:"What are GABA tomatoes?", ok:true },
                 { it:"No, voglio un chilo di DNA.", en:"No, I want a kilo of DNA." } ] },
        { fox:{ it:"Sono pomodori CRISPR, con più GABA. Li vuole?", en:"They're CRISPR tomatoes, with more GABA. Would you like them?" },
          opts:[ { it:"Sì, grazie. Quanto costano?", en:"Yes, please. How much are they?", ok:true },
                 { it:"Sì, li metto nel fegato.", en:"Yes, I'll put them in my liver." } ] }
      ],
      end:{ it:"Cinque euro al chilo. Ecco a lei, e buon appetito!", en:"Five euros a kilo. Here you are, and enjoy your meal!" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Chi decide?" },
      { k:"p", it:"Non tutti sono d'accordo. Alcune persone dicono: «È sicuro e aiuta i contadini». Altre dicono: «Andiamo piano, non sappiamo tutto».", en:"Not everyone agrees. Some people say: 'It's safe and it helps farmers.' Others say: 'Let's go slowly, we don't know everything.'" },
      { k:"p", it:"E tu? Compreresti un pomodoro CRISPR?", en:"And you? Would you buy a CRISPR tomato?" }
    ]},
    /* question 4 · format J "Tocca sulla foto" */
    { type:"quiz", q:"toccafoto", labelMax:70, cta:"Continua", p:"pomodori", ask:"Tocca un pomodoro ancora verde.", en:"Tap a tomato that's still green.",
      ats:[[77,63],[88,50],[19,79],[45,84]], r:12, label:"verde",
      fact:"Giusto! I pomodori verdi diventano rossi piano piano, sulla pianta.", factEn:"Right! Green tomatoes turn red little by little, on the plant." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"La prossima domanda" },
      { k:"p", it:"Abbiamo visto CRISPR in laboratorio, in ospedale e al mercato.", en:"We've seen CRISPR in the lab, in hospital and at the market." },
      { k:"p", it:"Ma ci sono domande più difficili: gli animali, gli animali estinti, i bambini prima di nascere. Chi decide? Lo scopri nel prossimo corso.", en:"But there are harder questions: animals, extinct animals, babies before they're born. Who decides? You'll find out in the next course." }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { id:"crispr2/piatto:fact", it:"Il pomodoro GABA", en:"The GABA tomato",
    fact:"Nel 2021 in Giappone arriva il primo cibo CRISPR in vendita: un pomodoro con più GABA.", factEn:"In 2021 the first CRISPR food on sale arrives in Japan: a tomato with more GABA." },
  words: [ { it:"il pomodoro", en:"the tomato" }, { it:"il mercato", en:"the market" }, { it:"la legge", en:"the law" }, { it:"comprare", en:"to buy" } ]
}
};

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "casa":"home, house", "dopo":"after, later", "ventiquattro":"twenty-four", "marco":"Marco (a name)", "libro":"book", "pasta":"pasta", "italia":"Italy", "nata":"born",
  "spaghetti":"spaghetti", "scrive":"writes (scrivere)", "paese":"town, village; country", "mangiano":"they eat",
  "hanno":"they have (quanti anni hanno? = how old are they?)", "città":"city, town", "napoli":"Naples", "verdi":"green", "ad":"to (before a vowel)", "ora":"now",
  "mani":"hands", "dieci":"ten", "re":"king", "dita":"fingers", "va":"goes (va bene = it's fine, goes well)", "diventa":"becomes (diventare)", "mare":"sea",
  "foto":"photo", "stelle":"stars", "anno":"year", "mano":"hand", "farina":"flour", "d'":"of (before a vowel)", "tu":"you", "io":"I", "roma":"Rome",
  "cinquanta":"fifty (gli anni Cinquanta = the 1950s)", "uova":"eggs", "sale":"salt", "olio":"oil", "minuti":"minutes", "pronta":"ready", "sa":"knows", "viene":"comes",
  "uomini":"men", "sulla":"on the", "bene":"well", "bravo":"well done!", "caffè":"coffee", "calda":"hot, warm", "dice":"says (dire = to say)", "falso":"false",
  "hai":"you have (avere)", "nessun":"no (nessun problema = no problem)", "pane":"bread", "pizza":"pizza", "problema":"problem", "sentito":"heard (sentire)",
  "sera":"evening", "tocca":"tap! touch! (toccare)", "abitanti":"inhabitants", "agosto":"August", "alle":"at (the)", "antartide":"Antarctica", "aprile":"April",
  "are":"(-are verbs)", "arrivati":"arrived", "baffi":"whiskers", "bambini":"children", "bosco":"wood, forest", "caccia":"hunts", "cacciano":"they hunt",
  "calcio":"football", "cammina":"walks", "camminano":"they walk", "campo":"field", "capodanno":"New Year's Day", "cento":"a hundred", "chiuso":"closed",
  "classe":"class", "com'":"how (com'è = how is)", "criniera":"mane", "curiosi":"curious", "data":"date", "denta":"(wrong form: denti)", "dente":"tooth",
  "dicembre":"December", "diciannove":"nineteen", "diciassette":"seventeen", "diciotto":"eighteen", "dodici":"twelve", "domani":"tomorrow", "domenica":"Sunday",
  "dormire":"to sleep", "dormono":"they sleep", "duemila":"two thousand", "elefanti":"elephants", "euro":"euros", "faccia":"face", "febbraio":"February",
  "femminile":"feminine", "gennaio":"January", "giocatori":"players", "giorni":"days", "giovedì":"Thursday", "giugno":"June", "grotte":"caves", "has":"(English: ha)",
  "have":"(English: hanno)", "ieri":"yesterday", "intelligenti":"clever", "is":"(English: è)", "letto":"bed", "luglio":"July", "luna":"moon", "lunedì":"Monday",
  "lupi":"wolves", "maggio":"May", "mangiare":"to eat", "mangiavano":"they ate, used to eat", "mangio":"I eat", "martedì":"Tuesday", "marzo":"March",
  "maschile":"masculine", "mattina":"morning", "meno":"less, minus", "mercoledì":"Wednesday", "mesi":"months", "metro":"metre", "mezza":"half (e mezza = half past)",
  "mezzogiorno":"midday", "mia":"my", "mille":"a thousand", "millennio":"millennium", "mucca":"cow", "muso":"muzzle, snout", "natale":"Christmas", "nelle":"in the",
  "nevica":"it snows", "nonna":"grandmother", "novanta":"ninety", "nove":"nine", "novembre":"November", "numero":"number", "ore":"hours", "orsi":"bears", "orso":"bear",
  "ottanta":"eighty", "ottobre":"October", "parte":"part; leaves", "pecore":"sheep (many)", "pesce":"fish", "piccolo":"small", "pipistrelli":"bats", "plurale":"plural",
  "pranziamo":"we have lunch", "primo":"first", "proboscide":"trunk", "quand'":"when (quand'è = when is)", "quante":"how many", "quaranta":"forty",
  "quattordici":"fourteen", "quattromila":"four thousand", "quattromille":"(not a word: quattromila)", "quindici":"fifteen", "ragno":"spider", "rotta":"broken",
  "sabato":"Saturday", "scusa":"sorry, excuse me", "sedici":"sixteen", "sessanta":"sixty", "settanta":"seventy", "settembre":"September", "settimana":"week",
  "squadra":"team", "stata":"been (è stata trovata = was found)", "studenti":"students", "tomba":"tomb", "trecento":"three hundred", "tredici":"thirteen",
  "tremila":"three thousand", "treno":"train", "trenta":"thirty", "trentotto":"thirty-eight", "trovata":"found", "uccello":"bird", "undici":"eleven",
  "vacanza":"holiday", "vado":"I go", "vanno":"they go", "vedi":"you see (vedere)", "venerdì":"Friday", "venti":"twenty", "venticinque":"twenty-five",
  "ventuno":"twenty-one", "vivo":"I live", "vivono":"they live", "zanni":"(wrong form: zanne)", "pizze":"pizzas", "forno":"oven", "porta":"carries; door",
  "pomodoro":"tomato", "loro":"them, they", "pomodori":"tomatoes", "gialli":"yellow", "cuoco":"cook", "uomo":"man", "san":"Saint (San Marzano: a town near Naples)",
  "margherita":"Margherita (a name; also a daisy)", "prepara":"makes, prepares (preparare)", "alla":"to the", "mozzarella":"mozzarella", "grazie":"thank you",
  "noi":"we, us", "mette":"puts (mettere = to put)", "gradi":"degrees", "cuoce":"cooks, bakes (cuocere)", "zucchero":"sugar", "case":"houses", "nera":"black",
  "riso":"rice", "me":"me", "nell'":"in the", "abbiamo":"we have", "aggiunta":"added", "aggiunto":"added", "c":"C (a DNA letter)", "completa":"complete! (completare)",
  "corpo":"body", "essere":"to be; being", "g":"G (a DNA letter)", "girano":"turn, twist (girare)", "legge":"law; reads (leggere)", "leggere":"to read",
  "lei":"her, she", "lungo":"long", "mila":"thousand (in duemila, ventimila)", "mio":"my", "ne":"of them (ne ha ventisei = it has twenty-six of them)", "occhi":"eyes",
  "pagine":"pages", "parlano":"talk, speak (parlare)", "piccolissimo":"tiny", "serve":"is for, is needed (a che cosa serve? = what is it for?)", "spirale":"spiral",
  "t":"T (a DNA letter)", "te":"you (secondo te = in your opinion)", "tuo":"your", "amano":"love (amare)", "amico":"friend", "animali":"animals",
  "capisce":"understands (capire)", "collega":"colleague", "diversi":"different", "idea":"idea", "spagna":"Spain", "teste":"heads", "vediamo":"we see",
  "vengono":"come (venire)", "inventato":"invented", "mangiamo":"we eat", "ago":"needle", "avere":"to have", "base":"base", "chilo":"kilo", "lui":"him, he",
  "notti":"nights", "prendono":"take (prendere)", "preparano":"prepare (preparare)", "ricordi":"you remember (ti ricordi?)",
  "spegne":"switches off (si spegne = goes off)", "tornano":"go back, come back (tornare)", "victoria":"Victoria (a name)", "visto":"seen (vedere)"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare", "mette":"mettere", "prepara":"preparare",
  "cuoce":"cuocere", "porta":"portare", "parlano":"parlare", "cambia":"cambiare", "legge":"leggere", "leggere":"leggere", "girano":"girare", "serve":"servire",
  "vengono":"venire", "capisce":"capire", "amano":"amare", "prendono":"prendere", "preparano":"preparare", "spegne":"spegnere", "tornano":"tornare"
});
const PHRASES = ["c'è", "c'era", "che cosa", "a volte", "a occhio nudo", "di solito", "per esempio", "alla volta", "più o meno", "un po'", "in fila", "premio nobel", "raggi x", "doppia elica", "scala a chiocciola", "globuli rossi", "globuli bianchi", "globulo rosso", "anemia falciforme", "vasi del sangue", "esseri umani", "essere vivente", "sala di controllo", "gomitolo di lana", "che schifo", "lo sa", "non lo sa", "torni indietro"];
/* Words that can't be added to My Words: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set(["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "friedrich", "miescher", "tubinga", "germania", "rosalind", "franklin", "londra", "cambridge", "james", "watson", "francis", "crick", "maurice", "wilkins", "africa", "india", "mediterraneo", "atg", "gag", "gtg", "a", "t", "c", "g", "dna", "crispr", "sole"]);
/* Small words whose meaning depends on the sentence (come, per, che…): saved with their sentence and practised only inside it. */
const CTX = new Set(["cos'", "che cosa", "in", "e", "ed", "ma", "nella", "nel", "nei", "a", "al", "di", "con", "del", "della", "dell'", "dei", "dai", "dalla", "dall'", "da", "su", "sul", "sulla", "per", "che", "non", "così", "si", "c'", "all'", "tra", "come", "più", "sua", "suo", "o", "ogni", "solo", "già", "ancora", "molto", "poi", "quando", "dove", "anche", "lì", "li", "lo", "la", "ne", "invece", "prima", "intanto", "ecco", "allora", "forse", "tanto", "tanta", "tante", "tanti", "mentre", "però", "sopra", "alla", "dalla", "d'", "vicino", "quasi", "subito"]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  yogurt:{ src:"../../images/a255b5beaa98.avif", alt:"Una piccola ciotola di vetro con yogurt bianco e un pezzo di frutta, su un tavolo di legno", pos:"50% 55%", cap:"Lo yogurt.", credit:"Susan Slater", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg" },
  batterio:{ src:"../../images/a029546bf65a.jpg", alt:"Un batterio a forma di bastoncino al microscopio elettronico, su un filtro pieno di buchi rotondi", pos:"50% 15%", cap:"Un batterio al microscopio.", credit:"CDC / Evangeline Sowers, Janice Carr · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg" },
  fagi:{ src:"../../images/be344de0795a.avif", alt:"Al microscopio elettronico: tanti piccoli virus con la testa rotonda e le gambe sottili, attaccati alla parete di un batterio", pos:"50% 50%", cap:"Fagi su un batterio.", credit:"Professor Graham Beards", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Phage.jpg" },
  scienziate:{ src:"../../images/971d735c0dce.avif", alt:"Due ritratti uno accanto all'altro: a sinistra Emmanuelle Charpentier, con i capelli scuri e ricci; a destra Jennifer Doudna, con i capelli chiari", pos:"50% 30%", cap:"Emmanuelle Charpentier e Jennifer Doudna.", credit:"Hallbauer & Fioretti; Duncan.Hull / The Royal Society", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg" },
  elica:{ src:"../../images/470e322e5a02.avif", alt:"Una doppia elica rosa e blu che brilla come il vetro, su uno sfondo scuro", pos:"50% 50%", cap:"Illustrazione: la doppia elica.", credit:"Illustrazione (AI)", license:"", url:"" },
  sangue:{ src:"../../images/cr2-sangue.svg", alt:"Disegno: globuli rossi rotondi e alcuni globuli rossi a falce che scorrono nel sangue", pos:"50% 50%", cap:"Globuli rossi.", credit:"Disegno di LinguaLecta", license:"", url:"" },
  kj:{ src:"../../images/cr2-kj.svg", alt:"Disegno: tante piccole bolle luminose che viaggiano nel sangue verso il fegato", pos:"50% 50%", cap:"Le bolle verso il fegato.", credit:"Disegno di LinguaLecta", license:"", url:"" },
  pomodori:{ src:"../../images/pizza-sanmarzano.avif", alt:"Pomodori lunghi su una pianta: alcuni sono rossi, altri ancora verdi", pos:"50% 60%", cap:"Pomodori sulla pianta.", credit:"Goldlocki", license:"GFDL", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg" },
  spaghetti:{ src:"../../images/1be14b3af268.avif", alt:"In una fabbrica di pasta, centinaia di spaghetti lunghi e gialli pendono da una grande macchina", pos:"50% 50%", cap:"Spaghetti.", credit:"Pasta Faella", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg" },
  margherita:{ src:"../../images/pizza-margherita.avif", alt:"Una pizza Margherita con pomodoro, mozzarella e foglie di basilico", pos:"50% 50%", cap:"Una pizza.", credit:"Stu Spivack", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
const PHAGE = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="${c||"#b8a5d9"}" stroke="#6a52a3" stroke-width="2"/><rect x="-2.5" y="1" width="5" height="18" fill="#6a52a3"/><path d="M0 19 l-12 12 M0 19 l12 12 M0 19 l-5 14 M0 19 l5 14" stroke="#6a52a3" stroke-width="2" stroke-linecap="round"/></g>`;
const BC = { A:"#3f9a5a", T:"#d9534f", C:"#3f7fbf", G:"#e0a03a" };
const strand = (x, y, s, hl) => s.split("").map((c,k)=>`<rect x="${x+k*18}" y="${y}" width="15" height="22" rx="3" fill="${BC[c]||"#ccc"}" ${hl===k?'stroke="#1f1a15" stroke-width="2.5"':''}/><text x="${x+k*18+7.5}" y="${y+16}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${c}</text>`).join("");
const C9 = window.C9 = { s:0, t:null, prev:0 };
const C9DNA = "ATTCGGATCCTAGCATGGACTGAAGCTTCGATCCAGTA", C9AT = 14, C9GUIDE = "GGACTGAAGC";
const C9TXT = [
  ["La guida porta venti lettere, come un indirizzo. Qui ne vediamo dieci.","The guide carries twenty letters, like an address. Here we see ten."],
  ["Cas9 scorre lungo il DNA e legge le lettere.","Cas9 slides along the DNA and reads the letters."],
  ["Ecco! Le lettere sono uguali a quelle della guida.","There! The letters match the guide."],
  ["Cas9 taglia il DNA in due, proprio in quel punto.","Cas9 cuts the DNA in two, right at that spot."]];
function c9Pos(s){ return s===0 ? 0 : s===1 ? 7 : C9AT; }
function c9Scene(s, prevS){
  const W = 9.6, x0 = 12, match = s>=2, cut = s>=3, pos = c9Pos(s), from = c9Pos(prevS===undefined ? s : prevS);
  const letters = C9DNA.split("").map((ch,k)=>{ const inM = match && k>=C9AT && k<C9AT+C9GUIDE.length; const side = k < C9AT+5 ? "l" : "r";
    return `<text class="${cut?"c9-"+side:""}" x="${x0+k*W}" y="132" font-size="13" font-family="ui-monospace,monospace" font-weight="700" fill="${inM?"#c0392b":"#4a4038"}" style="transition:all .6s">${ch}</text>`; }).join("");
  const gx = x0 + pos*W;
  return `<rect width="400" height="200" fill="#f4f1ea"/>
    <g style="transition:transform .6s"><path d="M${x0-4} 140 H${cut?x0+(C9AT+5)*W-12:396}" stroke="#6a52a3" stroke-width="4" style="transition:all .6s"/>${cut?`<path d="M${x0+(C9AT+5)*W+8} 140 H396" stroke="#6a52a3" stroke-width="4"/>`:""}</g>
    ${letters}
    <g class="c9-blob" style="--from:${x0+from*W}px;--to:${gx}px;transform:translateX(${gx}px)">
      <ellipse cx="${C9GUIDE.length*W/2}" cy="86" rx="${C9GUIDE.length*W/2+18}" ry="38" fill="#7fb2d1" opacity=".9" stroke="#3f6fa3" stroke-width="2"/>
      <text x="${C9GUIDE.length*W/2}" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1f3f63">Cas9</text>
      ${C9GUIDE.split("").map((ch,k)=>`<text x="${k*W}" y="104" font-size="13" font-family="ui-monospace,monospace" font-weight="800" fill="#c0392b">${ch}</text>`).join("")}
      <text x="${C9GUIDE.length*W/2}" y="118" text-anchor="middle" font-size="9" fill="#1f3f63">la guida</text>
      ${s>=3?`<g transform="translate(${5*W-6} 140)"><g class="c9-snip"><path d="M-8 -14 L8 14 M8 -14 L-8 14" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/></g></g>`:""}
    </g>
    ${match&&!cut?`<rect x="${x0+C9AT*W-3}" y="118" width="${C9GUIDE.length*W+2}" height="20" rx="4" fill="none" stroke="#c0392b" stroke-width="2" class="c9-glow"/>`:""}`;
}
function c9HTML(){
  const s = C9.s;
  return `<div class="ix" id="ixc9"><div class="ixhead"><span class="ixk">Esplora · passo dopo passo</span><b>Le forbici con il GPS</b><span class="ixc">${s+1}/4</span></div>
  <svg viewBox="0 0 400 200" class="ixsvg" id="c9svg" role="img" aria-label="Cas9 con la sua guida scorre lungo il DNA, trova le stesse lettere e taglia.">${c9Scene(s)}</svg>
  <div class="ixinfo ixin"><div><b data-say="${C9TXT[s][0]}">${C9TXT[s][0]}</b><i>${C9TXT[s][1]}</i></div></div>
  <p class="ixhint">Tocca «Avanti» qui sotto.</p></div>`;
}
window.c9Go = function(d){
  const prevS = C9.s; C9.s = Math.max(0, Math.min(3, C9.s + d)); const el = document.getElementById("ixc9"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#c9svg").innerHTML = c9Scene(C9.s, prevS);
  el.querySelector(".ixc").textContent = (C9.s+1)+"/4";
  const info = el.querySelector(".ixinfo"); info.innerHTML = `<div><b data-say="${C9TXT[C9.s][0]}">${C9TXT[C9.s][0]}</b><i>${C9TXT[C9.s][1]}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin");
  const h = el.querySelector(".ixhint"); if(h) h.textContent = C9.s<3 ? "Tocca «Avanti» qui sotto." : "Fatto! Ora puoi continuare.";
  if(S.sound) try{ say(C9TXT[C9.s][0]); }catch(e){}
};
/* the big bottom button moves this card on, step by step */
STEPPERS.cas9 = { n:()=>4, get:()=>C9.s, label:"Avanti", set:k=>c9Go(k - C9.s) };

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* lesson 1: a phage injecting its DNA into a bacterium */
  attacco: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un fago si attacca a un batterio e ci mette dentro il suo DNA; a destra il batterio scoppia e escono tanti fagi nuovi.">
    <rect width="400" height="200" rx="14" fill="#f2f6ef"/>
    <rect x="30" y="96" width="150" height="70" rx="35" fill="#cfe7cc" stroke="#4f8f4c" stroke-width="2.5"/>
    ${PHAGE(104,52,1.25)}
    <path d="M104 92 C100 112 120 120 112 140 C106 152 90 150 84 140" fill="none" stroke="#6a52a3" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M200 130 h30" stroke="#8a8278" stroke-width="2.5" marker-end="url(#arr)"/>
    <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#8a8278"/></marker></defs>
    <g transform="translate(300 130)"><path d="M-48 -4 q-6 -26 20 -30 M48 -4 q6 -26 -20 -30 M-48 4 q-6 26 20 30 M48 4 q6 26 -20 30" fill="none" stroke="#4f8f4c" stroke-width="2.5"/>
      ${PHAGE(-18,-6,.7)}${PHAGE(14,-12,.7)}${PHAGE(2,16,.7)}${PHAGE(30,14,.7)}${PHAGE(-34,18,.7)}</g>
    <g font-size="12" fill="#5a5048" font-style="italic"><text x="105" y="186" text-anchor="middle">1 · il fago attacca</text><text x="300" y="186" text-anchor="middle">2 · il batterio scoppia</text></g>
  </svg><div class="cap">Un fago attacca un batterio.</div></div>`,
  /* lesson 2: pink salt pans with flamingos and white salt */
  saline: ()=>`<div class="fig venice"><svg viewBox="0 0 400 210" role="img" aria-label="Disegno: le saline vicino al mare, con vasche di acqua rosa, montagne di sale bianco e due fenicotteri rosa.">
    <defs><linearGradient id="slSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cde4f2"/><stop offset="1" stop-color="#f4efe6"/></linearGradient></defs>
    <rect width="400" height="210" rx="14" fill="url(#slSky)"/>
    <rect x="0" y="70" width="400" height="18" fill="#7fb2d1"/>
    <path d="M0 88 H400 V210 H0Z" fill="#e8dcc6"/>
    <path d="M20 100 H190 V150 H20Z" fill="#f2a7b8" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M210 100 H380 V150 H210Z" fill="#e88aa2" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M20 160 H190 V200 H20Z" fill="#f6c3cd" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M230 200 L270 158 L310 200Z M290 200 L322 168 L354 200Z" fill="#fbfaf6" stroke="#e1dccf" stroke-width="1.5"/>
    <g stroke="#e0607e" stroke-width="2.2" fill="none" stroke-linecap="round">
      <path d="M92 126 q-2 -24 10 -30 q10 -4 10 6"/><ellipse cx="86" cy="128" rx="13" ry="7" fill="#f08aa4" stroke="none"/><path d="M84 135 v12 M90 135 l4 12"/>
      <path d="M140 122 q2 -22 -8 -28 q-8 -3 -9 6"/><ellipse cx="146" cy="124" rx="12" ry="6.5" fill="#f08aa4" stroke="none"/><path d="M148 130 v14 M142 130 l-3 14"/>
    </g>
    <path d="M110 96 l6 3 M118 94 l-3 6" stroke="#333" stroke-width="2"/><path d="M118 98 l4 2" stroke="#333" stroke-width="2"/>
    <text x="200" y="64" text-anchor="middle" font-size="12" fill="#4a6b80" font-style="italic">il mare</text>
  </svg><div class="cap">Le saline di Santa Pola, vicino ad Alicante.</div></div>`,
  /* lesson 2: CRISPR repeats with different pieces between them */
  ripetizioni: ()=>{ const cols = ["#e0a03a","#3f7fbf","#d9534f","#3f9a5a","#8a5aa6"]; let x = 18, g = "";
    for(let k=0;k<5;k++){ g += `<rect x="${x}" y="62" width="34" height="34" rx="6" fill="#5a5560"/><text x="${x+17}" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">R</text>`; x += 38;
      if(k<4){ g += `<rect x="${x}" y="62" width="34" height="34" rx="6" fill="${cols[k]}"/>`; x += 38; } }
    return `<div class="fig venice"><svg viewBox="0 0 400 150" role="img" aria-label="Disegno: una fila di quadrati grigi tutti uguali, le ripetizioni, con in mezzo quadrati di colori diversi, i pezzi diversi.">
    <rect width="400" height="150" rx="14" fill="#f4f1ea"/>
    ${g}
    <g font-size="12" fill="#5a5048" font-style="italic"><path d="M35 102 v8 M73 102 v8" stroke="#8a8278" stroke-width="1.5"/><text x="35" y="126" text-anchor="middle">uguale</text><text x="80" y="126" text-anchor="start">diverso</text></g>
    <text x="200" y="40" text-anchor="middle" font-size="13" fill="#3a3530" font-weight="600">R = la ripetizione · i colori = i pezzi diversi</text>
  </svg><div class="cap">Le ripetizioni CRISPR e i pezzi diversi.</div></div>`; },
  /* lesson 3: step 1, the bacterium stores a piece of the virus like a photo */
  foto: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: il batterio taglia un pezzo del DNA del virus e lo mette nel suo album, tra le ripetizioni grigie, come una foto nuova.">
    <rect width="400" height="190" rx="14" fill="#f2f6ef"/>
    ${PHAGE(60,62,1.1)}
    <path d="M60 104 q12 14 0 26 t0 26" fill="none" stroke="#6a52a3" stroke-width="4"/>
    <path d="M78 128 l30 -10 M78 128 l30 10" stroke="#3a3530" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="128" r="4" fill="none" stroke="#3a3530" stroke-width="2.5"/>
    <path d="M118 128 h40" stroke="#8a8278" stroke-width="2.5" stroke-dasharray="4 4"/>
    <g transform="translate(176 80)">
      <rect x="0" y="0" width="200" height="96" rx="12" fill="#fffaf0" stroke="#cbb88f" stroke-width="2"/>
      <text x="100" y="22" text-anchor="middle" font-size="12" fill="#7a4d29" font-weight="700">l'album CRISPR</text>
      ${[0,1,2,3].map(k=>`<rect x="${14+k*46}" y="36" width="14" height="40" rx="3" fill="#5a5560"/>`).join("")}
      <rect x="32" y="36" width="24" height="40" rx="4" fill="#3f7fbf"/><rect x="78" y="36" width="24" height="40" rx="4" fill="#d9534f"/>
      <rect x="124" y="36" width="24" height="40" rx="4" fill="#b8a5d9" stroke="#6a52a3" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="136" y="92" text-anchor="middle" font-size="10" fill="#6a52a3" font-weight="700">nuovo!</text>
    </g>
  </svg><div class="cap">Un pezzo del virus diventa una foto nell'album.</div></div>`,
  /* lesson 3: step 3, Cas patrols with the copy and cuts the matching DNA */
  pattuglia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: la proteina Cas, come un poliziotto con la foto, controlla il DNA; quando trova il DNA del virus uguale alla foto, lo taglia.">
    <rect width="400" height="190" rx="14" fill="#eef3f8"/>
    <path d="M20 120 C80 100 120 140 180 120 S280 100 380 120" fill="none" stroke="#6a52a3" stroke-width="7" stroke-linecap="round"/>
    <path d="M232 104 l14 30 M246 104 l-14 30" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(150 46)">
      <ellipse cx="0" cy="34" rx="44" ry="30" fill="#7fb2d1" stroke="#3f6fa3" stroke-width="2.5"/>
      <text x="0" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#1d3b5a">Cas</text>
      <rect x="30" y="-6" width="34" height="24" rx="3" fill="#fffaf0" stroke="#cbb88f" stroke-width="1.5" transform="rotate(10 47 6)"/>
      <rect x="38" y="0" width="18" height="12" rx="2" fill="#b8a5d9" transform="rotate(10 47 6)"/>
      <path d="M-30 6 l-10 -16 h20z" fill="#1d3b5a"/>
    </g>
    <text x="240" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">uguale alla foto? Taglia!</text>
  </svg><div class="cap">Cas controlla il DNA e taglia quello del virus.</div></div>`,
  /* lesson 4: the guide RNA as a GPS address for Cas9 */
  gps: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un lungo filo di DNA come una strada; Cas9 con la sua guida di venti lettere arriva a un punto preciso, segnato da uno spillo del GPS, e taglia lì.">
    <rect width="400" height="200" rx="14" fill="#f3f1ec"/>
    <rect x="10" y="128" width="380" height="16" rx="8" fill="#d9d2c4"/>
    ${Array.from({length:30},(_,k)=>`<rect x="${16+k*12.6}" y="131" width="9" height="10" rx="2" fill="${["#3f9a5a","#d9534f","#3f7fbf","#e0a03a"][(k*7+3)%4]}" opacity="${k>=17&&k<=23?1:.45}"/>`).join("")}
    <path d="M232 92 c-14 0 -22 10 -22 22 c0 14 22 30 22 30 s22 -16 22 -30 c0 -12 -8 -22 -22 -22z" fill="#c0392b"/><circle cx="232" cy="113" r="7" fill="#fff"/>
    <g transform="translate(110 70)"><ellipse cx="0" cy="0" rx="40" ry="24" fill="#7fb2d1" stroke="#3f6fa3" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#1d3b5a">Cas9</text>
      <path d="M40 4 C70 10 80 40 100 52" fill="none" stroke="#e0a03a" stroke-width="4" stroke-dasharray="6 3"/></g>
    <text x="150" y="40" font-size="12" fill="#7a5a1d" font-style="italic">la guida: 20 lettere</text>
    <text x="232" y="172" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">il posto giusto</text>
  </svg><div class="cap">La guida porta Cas9 al posto giusto.</div></div>`,
  /* lesson 1: the quick repair loses letters and switches the gene off */
  colla: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: il DNA tagliato in due pezzi; la cellula li riattacca in fretta ma perde due lettere, e la ricetta non funziona più.">
    <rect width="400" height="200" rx="14" fill="#f3f6f5"/>
    <text x="20" y="34" font-size="12" fill="#5a5048" font-style="italic">1 · il taglio</text>
    ${strand(20,44,"ATGGC")}<path d="M118 40 l8 30" stroke="#c0392b" stroke-width="3"/>${strand(132,44,"CTAAG")}
    <text x="20" y="114" font-size="12" fill="#5a5048" font-style="italic">2 · la riparazione veloce</text>
    ${strand(20,124,"ATGG")}${strand(92,124,"TAAG")}
    <g transform="translate(250 80)"><circle r="44" fill="#fbeeee" stroke="#d6b3b0"/><text y="-6" text-anchor="middle" font-size="13" font-weight="700" fill="#a8392a">– 2 lettere</text><text y="14" text-anchor="middle" font-size="12" fill="#6b3a36">il gene si spegne</text></g>
  </svg><div class="cap">La riparazione veloce perde qualche lettera.</div></div>`,
  /* lesson 1: base editing as a pencil with an eraser */
  matita: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: una matita con la gomma cancella una lettera A nel DNA e scrive al suo posto una G, senza tagliare.">
    <rect width="400" height="190" rx="14" fill="#fbf6ec"/>
    ${strand(40,110,"CTGAATG",3)}
    <text x="95" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">prima: A</text>
    <path d="M190 121 h30" stroke="#8a8278" stroke-width="2.5"/><path d="M218 115 l8 6 -8 6" fill="none" stroke="#8a8278" stroke-width="2.5"/>
    ${strand(240,110,"CTGGATG",3)}
    <text x="295" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">dopo: G</text>
    <g transform="translate(300 18) rotate(35)"><rect x="0" y="0" width="16" height="80" rx="2" fill="#f4c542"/><rect x="0" y="-14" width="16" height="14" rx="3" fill="#e8a0b0"/><rect x="0" y="-2" width="16" height="5" fill="#b9b9b9"/><path d="M0 80 L8 98 L16 80Z" fill="#f1d9a8"/><path d="M5 91 L8 98 L11 91Z" fill="#3a3530"/></g>
  </svg><div class="cap">Il base editing: una lettera cambia, senza tagliare.</div></div>`,
  /* lesson 2: newborn haemoglobin switched back on */
  neonato: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un interruttore. Prima della nascita l'emoglobina del neonato è accesa; dopo la nascita è spenta; con CRISPR si riaccende e i globuli rossi tornano rotondi.">
    <rect width="400" height="200" rx="14" fill="#f2f7f6"/>
    ${[[70,"prima di nascere",true],[200,"dopo la nascita",false],[330,"con CRISPR",true]].map(([x,t,on])=>`<g transform="translate(${x} 70)"><rect x="-26" y="-36" width="52" height="72" rx="12" fill="#fff" stroke="#c9d4d2" stroke-width="2"/><rect x="-14" y="${on?-26:2}" width="28" height="24" rx="6" fill="${on?"#1f8073":"#b9c2c0"}"/><text y="56" text-anchor="middle" font-size="12" fill="#3a4a48" font-style="italic">${t}</text><text y="72" text-anchor="middle" font-size="11" font-weight="700" fill="${on?"#1f8073":"#8a9593"}">${on?"accesa":"spenta"}</text></g>`).join("")}
    <g transform="translate(330 170)"><ellipse cx="-16" cy="0" rx="10" ry="9" fill="#e0574c"/><ellipse cx="8" cy="0" rx="10" ry="9" fill="#e0574c"/></g>
    <text x="200" y="22" text-anchor="middle" font-size="12" fill="#3a4a48" font-weight="600">l'emoglobina del neonato</text>
  </svg><div class="cap">CRISPR riaccende l'emoglobina del neonato.</div></div>`,
  /* lesson 3: fat bubbles carrying the medicine to the liver */
  bolle: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: piccole bolle gialle di grasso viaggiano in un vaso del sangue, insieme ai globuli rossi, verso il fegato.">
    <rect width="400" height="200" rx="14" fill="#fbf1ee"/>
    <path d="M0 80 H260 Q300 80 300 110 V200" fill="none" stroke="#f3c9c2" stroke-width="56"/>
    ${[[30,80],[110,72],[190,88]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="13" fill="#e0574c" opacity=".85"/>`).join("")}
    ${[[60,74],[80,90],[140,84],[160,70],[220,76],[240,92],[286,120],[300,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#f4d03f" stroke="#c9a227" stroke-width="1.2"/>`).join("")}
    <path d="M250 160 C250 130 300 120 350 132 C390 142 392 178 360 186 C320 196 260 194 250 160Z" fill="#a8432a"/>
    <text x="318" y="164" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">il fegato</text>
    <g font-size="12" fill="#6b3a36" font-style="italic"><text x="60" y="140">bolle di grasso con la medicina</text></g>
  </svg><div class="cap">Le bolle portano la medicina al fegato.</div></div>`,
  /* lesson 4: a law book with a plant */
  legge: ()=>`<div class="fig venice"><svg viewBox="0 0 400 180" role="img" aria-label="Disegno: un libro delle leggi con la bandiera blu e le stelle dell'Europa e, accanto, una piantina di pomodoro.">
    <rect width="400" height="180" rx="14" fill="#eef2f8"/>
    <g transform="translate(70 28)"><rect width="130" height="124" rx="8" fill="#2f4f8f"/><rect x="8" y="6" width="114" height="112" rx="5" fill="#3a5ca3"/>
      ${Array.from({length:12},(_,k)=>{ const a = k/12*2*Math.PI; return `<circle cx="${65+30*Math.cos(a)}" cy="${56+30*Math.sin(a)}" r="3.4" fill="#f4d03f"/>`; }).join("")}
      <text x="65" y="108" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">LEGGE 2026</text></g>
    <g transform="translate(290 150)"><path d="M0 0 V-80" stroke="#4f8f4c" stroke-width="5"/><path d="M0 -40 q-30 -10 -36 -32 q24 2 36 24 M0 -60 q28 -8 34 -30 q-22 2 -34 22" fill="#6fae5a"/>
      <circle cx="-22" cy="-20" r="11" fill="#d0503a"/><circle cx="20" cy="-34" r="10" fill="#d0503a"/><circle cx="14" cy="-12" r="9" fill="#6fae5a"/>
      <rect x="-26" y="0" width="52" height="16" rx="3" fill="#a8663a" transform="translate(0 -6)"/></g>
  </svg><div class="cap">Nuove regole in Europa.</div></div>`,
  /* CRISPR 1·1: a spoonful of yogurt, and inside it bacteria and viruses at war */
  guerra: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: un cucchiaio di yogurt; in un cerchio ingrandito tanti batteri verdi a bastoncino e alcuni virus viola che li attaccano.">
    <rect width="400" height="230" rx="14" fill="#eef4f6"/>
    <g transform="translate(40 120)"><path d="M0 40 C0 10 30 0 60 0 C90 0 120 10 120 40 C120 70 90 80 60 80 C30 80 0 70 0 40Z" fill="#c9d4d8"/><path d="M8 38 C10 18 34 10 60 10 C86 10 110 18 112 38 C100 30 80 26 60 26 C40 26 20 30 8 38Z" fill="#fff"/>
      <path d="M118 44 L190 86" stroke="#c9d4d8" stroke-width="14" stroke-linecap="round"/></g>
    <path d="M110 140 L200 100" stroke="#8a8278" stroke-width="1.5" stroke-dasharray="3 4"/>
    <circle cx="275" cy="100" r="86" fill="#fffdf6" stroke="#3f6fa3" stroke-width="4"/>
    ${[[230,70,20],[290,60,-30],[250,130,60],[310,120,10],[275,95,-60],[220,105,80]].map(([x,y,r])=>`<rect x="${x-15}" y="${y-7}" width="30" height="14" rx="7" fill="#9ccf9a" stroke="#4f8f4c" stroke-width="1.8" transform="rotate(${r} ${x} ${y})"/>`).join("")}
    ${[[325,80],[255,46],[300,150]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.55)"><path d="M0 -22 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="2.4"/><rect x="-2.5" y="1" width="5" height="16" fill="#6a52a3"/><path d="M0 17 l-11 11 M0 17 l11 11" stroke="#6a52a3" stroke-width="2.4" stroke-linecap="round"/></g>`).join("")}
    <g font-size="12" font-style="italic"><text x="232" y="206" fill="#4f8f4c">batteri</text><text x="300" y="206" fill="#6a52a3">virus</text></g>
  </svg><div class="cap">Nello yogurt c'è una guerra invisibile.</div></div>`,
  /* CRISPR 1·2: Spain with Alicante and Santa Pola marked */
  spagna: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una mappa semplice della Spagna nel mare blu, con Madrid e, sulla costa a est, Alicante e Santa Pola segnate da uno spillo rosso.">
    <rect width="400" height="230" rx="14" fill="#cfe4f1"/>
    <path d="M60 60 L120 40 L210 44 L290 52 L320 70 L300 92 L282 104 L290 120 L270 150 L250 176 L200 190 L150 196 L110 188 L80 170 L84 140 L60 124 L70 96Z" fill="#efe3c6" stroke="#c9b48a" stroke-width="2"/>
    <path d="M60 60 L50 96 L70 96" fill="#e6dcc2" stroke="#c9b48a" stroke-width="2"/>
    <circle cx="170" cy="112" r="4" fill="#6b5444"/><text x="178" y="116" font-size="12" fill="#6b5444">Madrid</text>
    <path d="M262 150 c-9 0 -15 7 -15 15 c0 10 15 21 15 21 s15 -11 15 -21 c0 -8 -6 -15 -15 -15z" fill="#c0392b" transform="translate(0 -24)"/><circle cx="262" cy="141" r="5" fill="#fff"/>
    <text x="284" y="148" font-size="13" font-weight="700" fill="#3a3530">Alicante</text><text x="284" y="164" font-size="11" fill="#6b5444" font-style="italic">Santa Pola · le saline</text>
    <text x="340" y="200" font-size="12" fill="#4a6b80" font-style="italic">il mare</text>
    <g transform="translate(96 150)"><circle r="14" fill="#fff" opacity=".7"/><path d="M-6 6 l6 -12 l6 12z" fill="#3f6fa3"/></g>
  </svg><div class="cap">Santa Pola, vicino ad Alicante, in Spagna.</div></div>`,
  /* CRISPR 1·3: a police board with photos of the virus "criminals" */
  bacheca: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una bacheca della polizia in sughero con le foto di tre virus ricercati, collegate da fili rossi.">
    <rect width="400" height="220" rx="14" fill="#efe7da"/>
    <rect x="40" y="22" width="320" height="170" rx="8" fill="#c99a62" stroke="#8a6a4a" stroke-width="6"/>
    ${Array.from({length:40},(_,k)=>`<circle cx="${52+((k*53)%300)}" cy="${34+((k*37)%150)}" r="1.4" fill="#a87b48"/>`).join("")}
    ${[[70,40,-4,"#b8a5d9"],[170,52,3,"#7fb2d1"],[270,40,-2,"#f2a7b8"]].map(([x,y,r,c],k)=>`<g transform="rotate(${r} ${x+40} ${y+50})"><rect x="${x}" y="${y}" width="80" height="100" fill="#fffaf0" stroke="#d8c9a8"/><rect x="${x+8}" y="${y+8}" width="64" height="56" fill="#f1ece2"/>
      <g transform="translate(${x+40} ${y+38}) scale(.8)"><path d="M0 -22 l11 7 v14 l-11 7 l-11 -7 v-14z" fill="${c}" stroke="#5a4a7a" stroke-width="2"/><rect x="-2.5" y="6" width="5" height="12" fill="#5a4a7a"/></g>
      <text x="${x+40}" y="${y+80}" text-anchor="middle" font-size="10" font-weight="800" fill="#8a2a20">RICERCATO</text><text x="${x+40}" y="${y+93}" text-anchor="middle" font-size="9" fill="#6b5444">virus n. ${k+1}</text>
      <circle cx="${x+40}" cy="${y+4}" r="4" fill="#c0392b"/></g>`).join("")}
    <path d="M110 44 C150 30 190 34 210 56 M210 56 C240 30 280 30 310 44" fill="none" stroke="#c0392b" stroke-width="1.8"/>
  </svg><div class="cap">Come in un film di polizia: le foto dei nemici.</div></div>`,
  /* CRISPR 1·4: a colourful street in Old San Juan, two people walking and talking */
  sanjuan: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una strada di San Juan, a Porto Rico, con case basse di tanti colori e balconi; due persone camminano e parlano.">
    <rect width="400" height="230" rx="14" fill="#bfe0f2"/>
    ${[["#f2b84b",0],["#5fb3a6",70],["#e07a8a",140],["#7fa7d8",210],["#f0d36a",280],["#9ccf9a",340]].map(([c,x])=>`<g transform="translate(${x} 62)"><rect width="66" height="110" fill="${c}"/><rect x="0" y="0" width="66" height="8" fill="#fff" opacity=".6"/>
      <rect x="10" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/><rect x="40" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/>
      <rect x="6" y="46" width="54" height="4" fill="#fff" opacity=".8"/><path d="M6 50 v8 M18 50 v8 M30 50 v8 M42 50 v8 M54 50 v8" stroke="#fff" stroke-width="1.5" opacity=".8"/>
      <rect x="24" y="76" width="18" height="34" rx="2" fill="#6b4f34"/></g>`).join("")}
    <rect x="0" y="172" width="400" height="58" fill="#8a9fb0"/>
    ${Array.from({length:14},(_,k)=>`<rect x="${k*30}" y="${180+(k%2)*14}" width="26" height="10" rx="3" fill="#9fb3c2"/>`).join("")}
    <g transform="translate(170 150)"><circle cx="0" cy="-30" r="8" fill="#3a3530"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#c0503a"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(206 150)"><circle cx="0" cy="-30" r="8" fill="#d9b25a"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#2f6fa8"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M176 100 q8 -14 20 -4" fill="none" stroke="#fff" stroke-width="2"/><g transform="translate(188 92)"><rect x="-22" y="-20" width="44" height="18" rx="9" fill="#fff"/><text y="-7" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3530">Cas9…</text></g>
  </svg><div class="cap">San Juan, Porto Rico: una passeggiata importante.</div></div>`,
  /* CRISPR 2·1: a tailor's needle and thread sewing a cut DNA strand */
  sarto: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un filo di DNA tagliato in due; un ago con il filo rosso cuce insieme i due pezzi, come fa un sarto.">
    <rect width="400" height="220" rx="14" fill="#f6efe4"/>
    <g stroke-width="8" stroke-linecap="round" fill="none"><path d="M24 120 C60 100 100 140 150 118" stroke="#6a52a3"/><path d="M196 116 C240 96 290 140 376 112" stroke="#6a52a3"/></g>
    ${[40,64,88,112,132].map(x=>`<path d="M${x} ${104+((x*7)%20)} v24" stroke="${["#3f9a5a","#d9534f","#3f7fbf","#e0a03a"][x%4]}" stroke-width="4" opacity=".6"/>`).join("")}
    <path d="M150 118 C160 150 186 150 196 116 C206 84 168 84 172 116" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="5 3"/>
    <g transform="translate(224 64) rotate(32)"><rect x="-3" y="-60" width="6" height="96" rx="3" fill="#b9c2cb" stroke="#7d8a96"/><ellipse cx="0" cy="-50" rx="1.6" ry="6" fill="#f6efe4"/></g>
    <path d="M192 28 C230 10 270 30 252 60" fill="none" stroke="#c0392b" stroke-width="2.4"/>
    <g transform="translate(320 168)"><circle r="22" fill="#c0392b"/><circle r="22" fill="none" stroke="#86281f" stroke-width="2" stroke-dasharray="3 3"/><circle r="6" fill="#86281f"/></g>
    <text x="160" y="190" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">la cellula ripara il taglio</text>
  </svg><div class="cap">La cellula ripara il DNA, come un sarto.</div></div>`,
  /* CRISPR 2·2: a mum and four children at home, the hospital far away */
  famiglia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una casa nella campagna del Mississippi, una mamma con quattro bambini davanti alla porta; lontano, un ospedale con la croce.">
    <defs><linearGradient id="fgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c98a"/><stop offset="1" stop-color="#f7e7cf"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#fgSky)"/>
    <path d="M0 160 Q120 140 240 156 T400 150 V220 H0Z" fill="#9db58a"/>
    <g transform="translate(300 96)"><rect width="70" height="56" fill="#e8ecef"/><rect x="26" y="-14" width="18" height="14" fill="#e8ecef"/><path d="M35 6 v20 M25 16 h20" stroke="#c0392b" stroke-width="6"/><rect x="8" y="34" width="12" height="12" fill="#9fb3c2"/><rect x="50" y="34" width="12" height="12" fill="#9fb3c2"/></g>
    <g transform="translate(40 92)"><path d="M-6 30 L60 -10 L126 30Z" fill="#a8432a"/><rect x="0" y="30" width="120" height="70" fill="#f3e3c8"/><rect x="50" y="56" width="22" height="44" fill="#6b4f34"/><rect x="14" y="46" width="22" height="18" fill="#9fc7e0"/><rect x="86" y="46" width="22" height="18" fill="#9fc7e0"/></g>
    ${[[190,"#2f6fa8",1],[214,"#e0a03a",.62],[232,"#3f9a5a",.7],[250,"#c0503a",.55],[266,"#8a5aa6",.66]].map(([x,c,s])=>`<g transform="translate(${x} 196) scale(${s})"><circle cx="0" cy="-58" r="10" fill="#6b4630"/><path d="M-12 -46 h24 l6 40 h-36z" fill="${c}"/><path d="M-7 -6 v20 M7 -6 v20" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/></g>`).join("")}
  </svg><div class="cap">Victoria e i suoi quattro figli.</div></div>`,
  /* CRISPR 2·3: a newborn's hospital cot with a teddy and a heart monitor */
  culla: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una piccola culla d'ospedale con una coperta azzurra e un orsetto; accanto uno schermo con il battito del cuore.">
    <rect width="400" height="220" rx="14" fill="#eef3f8"/>
    <rect x="0" y="178" width="400" height="42" fill="#dbe4ee"/>
    <g transform="translate(70 70)"><rect x="0" y="40" width="180" height="70" rx="12" fill="#e7f1fa" stroke="#9fb3c8" stroke-width="3"/>
      <path d="M10 60 Q90 30 170 60 V100 H10Z" fill="#9fc7e0"/><circle cx="52" cy="52" r="16" fill="#f1c7a3"/><path d="M40 46 q12 -10 24 0" fill="none" stroke="#a87b5a" stroke-width="2"/><path d="M46 56 q6 4 12 0" fill="none" stroke="#a87b5a" stroke-width="1.6"/>
      <g transform="translate(140 52)"><circle r="11" fill="#c9915a"/><circle cx="-8" cy="-9" r="5" fill="#c9915a"/><circle cx="8" cy="-9" r="5" fill="#c9915a"/><circle cy="2" r="3" fill="#8a5a34"/></g>
      <path d="M20 110 v28 M160 110 v28" stroke="#9fb3c8" stroke-width="5"/><circle cx="20" cy="140" r="5" fill="#7d8a96"/><circle cx="160" cy="140" r="5" fill="#7d8a96"/></g>
    <g transform="translate(290 40)"><rect width="84" height="60" rx="8" fill="#22303f"/><path d="M8 32 h18 l6 -14 l8 26 l6 -12 h30" fill="none" stroke="#5fe0a0" stroke-width="2.4"/><path d="M42 60 v60" stroke="#7d8a96" stroke-width="4"/></g>

  </svg><div class="cap">KJ nei suoi primi giorni, in ospedale.</div></div>`,
  /* CRISPR 2·4: a field with a farmer, plants and a plate */
  campo: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un campo con file di piante di pomodoro e una contadina con il cappello di paglia; in primo piano un piatto con un pomodoro e una forchetta.">
    <defs><linearGradient id="cpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f2"/><stop offset="1" stop-color="#eef6ea"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#cpSky)"/><circle cx="350" cy="40" r="18" fill="#f4d03f"/>
    <path d="M0 110 H400 V220 H0Z" fill="#a8c58a"/>
    ${[0,1,2,3].map(r=>Array.from({length:9},(_,k)=>{ const y=118+r*22, x=20+k*44+(r%2)*22, s=.5+r*.15; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-22" stroke="#4f8f4c" stroke-width="4"/><path d="M0 -10 q-14 -4 -16 -16 q12 2 16 12 M0 -16 q14 -4 16 -16 q-12 2 -16 12" fill="#6fae5a"/><circle cx="-6" cy="-4" r="4.5" fill="#d0503a"/><circle cx="7" cy="-8" r="4" fill="#d0503a"/></g>`; }).join("")).join("")}
    <g transform="translate(300 134)"><circle cx="0" cy="-40" r="9" fill="#c9946c"/><ellipse cx="0" cy="-46" rx="20" ry="5" fill="#e8c76a"/><path d="M-8 -50 q8 -12 16 0" fill="#e8c76a"/><path d="M-11 -30 h22 l5 36 h-32z" fill="#3f7fbf"/><path d="M-6 6 v18 M6 6 v18" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/><path d="M11 -24 l14 12" stroke="#c9946c" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(90 196)"><ellipse rx="56" ry="14" fill="#fff" stroke="#d8cfbf" stroke-width="2"/><circle cx="0" cy="-10" r="16" fill="#d0503a"/><path d="M0 -26 l-6 -4 l6 2 l6 -2z" fill="#4f8f4c"/><path d="M62 -18 v26" stroke="#9aa6b2" stroke-width="4" stroke-linecap="round"/></g>
  </svg><div class="cap">CRISPR esce dall'ospedale e va nei campi.</div></div>`,
  cas9: ()=>c9HTML()
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"yogurt": {"words": [["il virus", "the virus"], ["il batterio", "the bacterium"], ["la guerra", "the war"], ["il nemico", "the enemy"], ["lo yogurt", "yogurt"], ["il latte", "milk"], ["la fabbrica", "the factory"], ["scoppiare", "to burst"]], "sents": [{"it": "Nello yogurt ci sono miliardi di batteri.", "en": "There are billions of bacteria in yogurt.", "gap": "batteri", "opts": ["batteri", "fagi", "semi"]}, {"it": "I fagi attaccano solo i batteri.", "en": "Phages attack only bacteria.", "gap": "attaccano", "opts": ["attaccano", "mangiano", "dormono"]}, {"it": "Il batterio diventa una fabbrica di virus.", "en": "The bacterium becomes a virus factory.", "gap": "fabbrica", "opts": ["fabbrica", "finestra", "pizza"]}, {"it": "Alcuni batteri sopravvivono all'attacco.", "en": "Some bacteria survive the attack.", "gap": "sopravvivono", "opts": ["sopravvivono", "cantano", "vendono"]}], "order": [{"it": "Il fago attacca il batterio.", "en": "The phage attacks the bacterium."}, {"it": "I batteri hanno un nemico.", "en": "Bacteria have an enemy.", "trap": "ha"}], "gram": [{"a": "Nello yogurt ci sono tanti", "b": ".", "ok": "batteri", "choices": ["batterio", "batteri"], "en": "There are lots of bacteria in yogurt.", "why": "Many: batterio → batteri."}, {"a": "", "b": "guerra è invisibile.", "ok": "La", "choices": ["Il", "La"], "en": "The war is invisible.", "why": "Guerra is feminine: la."}, {"a": "I fagi", "b": "i batteri.", "ok": "attaccano", "choices": ["attacca", "attaccano"], "en": "Phages attack bacteria.", "why": "Many: attaccano."}, {"a": "Il virus", "b": "un nemico dei batteri.", "ok": "è", "choices": ["è", "sono"], "en": "The virus is an enemy of bacteria.", "why": "One: è."}], "photo": {"tessere": [{"p": "fagi", "opts": ["fagi su un batterio", "semi su un panino", "funghi su un albero"], "ok": 0, "fact": "Sono fagi su un batterio, al microscopio.", "en": "They're phages on a bacterium, under the microscope."}], "quale": [{"ask": "lo yogurt", "photos": ["batterio", "yogurt", "fagi"], "ok": 1}], "tocca": []}}, "saline": {"words": [["il sale", "salt"], ["ripetere", "to repeat"], ["strano", "strange"], ["rosa", "pink"], ["il microbo", "the microbe"], ["il fenicottero", "the flamingo"], ["la ripetizione", "the repeat"], ["il pezzo", "the piece"]], "sents": [{"it": "Il microbo ama il sale.", "en": "The microbe loves salt.", "gap": "sale", "opts": ["sale", "latte", "pane"]}, {"it": "In alcune saline l'acqua è rosa.", "en": "In some salt pans the water is pink.", "gap": "rosa", "opts": ["rosa", "verde", "nera"]}, {"it": "Un pezzo di trenta lettere si ripete.", "en": "A piece of thirty letters repeats.", "gap": "ripete", "opts": ["ripete", "rompe", "mangia"]}, {"it": "Molte riviste dicono di no.", "en": "Many journals say no.", "gap": "riviste", "opts": ["riviste", "saline", "forbici"]}], "order": [{"it": "Il microbo ha una memoria.", "en": "The microbe has a memory."}, {"it": "Mojica studia un microbo strano.", "en": "Mojica studies a strange microbe.", "trap": "studiano"}], "gram": [{"a": "", "b": "sale è bianco.", "ok": "Il", "choices": ["Il", "La"], "en": "Salt is white.", "why": "Sale is masculine: il."}, {"a": "I", "b": "sono rosa.", "ok": "fenicotteri", "choices": ["fenicottero", "fenicotteri"], "en": "Flamingos are pink.", "why": "Many: fenicottero → fenicotteri."}, {"a": "Mojica", "b": "il DNA del microbo.", "ok": "legge", "choices": ["legge", "leggono"], "en": "Mojica reads the microbe's DNA.", "why": "One person: legge."}, {"a": "Le saline", "b": "vicino ad Alicante.", "ok": "sono", "choices": ["è", "sono"], "en": "The salt pans are near Alicante.", "why": "Many: sono."}]}, "memoria": {"words": [["la memoria", "the memory"], ["tagliare", "to cut"], ["riconoscere", "to recognise"], ["la copia", "the copy"], ["il poliziotto", "the police officer"], ["la tasca", "the pocket"], ["il vaccino", "the vaccine"], ["controllare", "to check"]], "sents": [{"it": "Il batterio taglia un pezzo del virus.", "en": "The bacterium cuts a piece of the virus.", "gap": "taglia", "opts": ["taglia", "canta", "vende"]}, {"it": "Cas è come un poliziotto con la foto in tasca.", "en": "Cas is like a police officer with the photo in his pocket.", "gap": "tasca", "opts": ["tasca", "bocca", "pizza"]}, {"it": "Cas controlla ogni pezzo di DNA.", "en": "Cas checks every piece of DNA.", "gap": "controlla", "opts": ["controlla", "mangia", "dimentica"]}, {"it": "Dopo il primo incontro, il batterio riconosce il nemico.", "en": "After the first meeting, the bacterium recognises the enemy.", "gap": "riconosce", "opts": ["riconosce", "dimentica", "saluta"]}], "order": [{"it": "Cas taglia il DNA del virus.", "en": "Cas cuts the virus's DNA."}, {"it": "I figli hanno la memoria.", "en": "The children have the memory.", "trap": "ha"}], "gram": [{"a": "", "b": "memoria dei batteri funziona in tre passi.", "ok": "La", "choices": ["Il", "La"], "en": "The bacteria's memory works in three steps.", "why": "Memoria is feminine: la."}, {"a": "Cas", "b": "il DNA del virus.", "ok": "taglia", "choices": ["taglia", "tagliano"], "en": "Cas cuts the virus's DNA.", "why": "One: taglia."}, {"a": "I batteri", "b": "un pezzo del virus.", "ok": "conservano", "choices": ["conserva", "conservano"], "en": "Bacteria keep a piece of the virus.", "why": "Many: conservano."}, {"a": "Il batterio fa una", "b": "della foto.", "ok": "copia", "choices": ["copia", "coppia"], "en": "The bacterium makes a copy of the photo.", "why": "Copia = copy; coppia = pair."}], "photo": {"tessere": [{"p": "fagi", "opts": ["virus su un batterio", "perle su una collana", "api su un fiore"], "ok": 0, "fact": "Sono fagi, i virus dei batteri, al microscopio.", "en": "They're phages, the bacteria's viruses, under the microscope."}], "quale": [], "tocca": []}}, "forbici": {"words": [["la guida", "the guide"], ["il premio", "the prize"], ["trovare", "to find"], ["preciso", "precise"], ["le forbici", "the scissors"], ["l'indirizzo", "the address"], ["lo strumento", "the tool"], ["la chimica", "chemistry"]], "sents": [{"it": "Cas9 trova il DNA grazie a una guida.", "en": "Cas9 finds DNA thanks to a guide.", "gap": "guida", "opts": ["guida", "pizza", "lampada"]}, {"it": "La guida è come un indirizzo nel GPS.", "en": "The guide is like an address in a GPS.", "gap": "indirizzo", "opts": ["indirizzo", "albero", "fiume"]}, {"it": "Con CRISPR cambiare il DNA è facile e veloce.", "en": "With CRISPR, changing DNA is easy and quick.", "gap": "veloce", "opts": ["veloce", "costoso", "lento"]}, {"it": "Nel 2020 vincono il premio Nobel per la chimica.", "en": "In 2020 they win the Nobel Prize in Chemistry.", "gap": "premio", "opts": ["premio", "pranzo", "prezzo"]}], "order": [{"it": "Le forbici sono precise.", "en": "The scissors are precise."}, {"it": "Cas9 va dove vuoi tu.", "en": "Cas9 goes wherever you want.", "trap": "vanno"}], "gram": [{"a": "", "b": "forbici di Cas9 sono precise.", "ok": "Le", "choices": ["Le", "I"], "en": "Cas9's scissors are precise.", "why": "Forbici is feminine plural: le."}, {"a": "Due", "b": "vincono il premio Nobel.", "ok": "scienziate", "choices": ["scienziata", "scienziate"], "en": "Two scientists win the Nobel Prize.", "why": "Two women: scienziate."}, {"a": "Migliaia di laboratori", "b": "queste forbici.", "ok": "usano", "choices": ["usa", "usano"], "en": "Thousands of labs use these scissors.", "why": "Many: usano."}, {"a": "La guida", "b": "circa venti lettere.", "ok": "ha", "choices": ["ha", "hanno"], "en": "The guide has about twenty letters.", "why": "One: ha."}], "photo": {"tessere": [], "quale": [{"ask": "Charpentier e Doudna", "photos": ["fagi", "scienziate", "yogurt"], "ok": 1}], "tocca": [{"p": "scienziate", "ask": "Tocca Emmanuelle Charpentier.", "en": "Tap Emmanuelle Charpentier.", "x": [3, 47], "y": [10, 80], "at": [25, 45], "label": "Emmanuelle Charpentier"}]}}, "taglio": {"words": [["riparare", "to repair"], ["la matita", "the pencil"], ["la gomma", "the eraser"], ["lo strumento", "the tool"], ["il sarto", "the tailor"], ["l'ago", "the needle"], ["spegnere", "to switch off"], ["il modello", "the template"]], "sents": [{"it": "La cellula ripara il taglio.", "en": "The cell repairs the cut.", "gap": "ripara", "opts": ["ripara", "mangia", "canta"]}, {"it": "Spesso la cellula perde qualche lettera.", "en": "The cell often loses a few letters.", "gap": "perde", "opts": ["perde", "vende", "ama"]}, {"it": "Il base editing è come una matita con la gomma.", "en": "Base editing is like a pencil with an eraser.", "gap": "gomma", "opts": ["gomma", "forchetta", "lampada"]}, {"it": "Così il gene si spegne.", "en": "That way the gene switches off.", "gap": "spegne", "opts": ["spegne", "sveglia", "ride"]}], "order": [{"it": "La matita cambia una lettera.", "en": "The pencil changes one letter."}, {"it": "Gli scienziati hanno tre strumenti.", "en": "Scientists have three tools.", "trap": "ha"}], "gram": [{"a": "", "b": "matita cambia una lettera.", "ok": "La", "choices": ["Il", "La"], "en": "The pencil changes one letter.", "why": "Matita is feminine: la."}, {"a": "Gli scienziati hanno tre", "b": ".", "ok": "strumenti", "choices": ["strumento", "strumenti"], "en": "Scientists have three tools.", "why": "Many: strumento → strumenti."}, {"a": "La cellula", "b": "il DNA.", "ok": "ripara", "choices": ["ripara", "riparano"], "en": "The cell repairs the DNA.", "why": "One: ripara."}, {"a": "Le forbici", "b": "il DNA.", "ok": "tagliano", "choices": ["taglia", "tagliano"], "en": "The scissors cut the DNA.", "why": "Many: tagliano."}]}, "victoria": {"words": [["la cura", "the treatment"], ["il paziente", "the patient"], ["il dolore", "the pain"], ["guarire", "to get better"], ["la mamma", "the mum"], ["la nascita", "birth"], ["caro", "expensive"], ["la speranza", "hope"]], "sents": [{"it": "Victoria ha tante crisi di dolore.", "en": "Victoria has many pain crises.", "gap": "dolore", "opts": ["dolore", "fame", "sonno"]}, {"it": "I dottori prendono le sue cellule del sangue.", "en": "The doctors take her blood cells.", "gap": "sangue", "opts": ["sangue", "sale", "latte"]}, {"it": "La cura è molto cara.", "en": "The treatment is very expensive.", "gap": "cara", "opts": ["cara", "dolce", "verde"]}, {"it": "Per tante persone è una speranza nuova.", "en": "For many people it's a new hope.", "gap": "speranza", "opts": ["speranza", "finestra", "pizza"]}], "order": [{"it": "Victoria è una mamma americana.", "en": "Victoria is an American mum."}, {"it": "I dottori cambiano le cellule.", "en": "The doctors change the cells.", "trap": "cambia"}], "gram": [{"a": "", "b": "cura di Victoria funziona.", "ok": "La", "choices": ["Il", "La"], "en": "Victoria's treatment works.", "why": "Cura is feminine: la."}, {"a": "Victoria ha quattro", "b": ".", "ok": "figli", "choices": ["figlio", "figli"], "en": "Victoria has four children.", "why": "Many: figlio → figli."}, {"a": "I dottori", "b": "le cellule in laboratorio.", "ok": "cambiano", "choices": ["cambia", "cambiano"], "en": "The doctors change the cells in the lab.", "why": "Many: cambiano."}, {"a": "Victoria", "b": "la prima paziente americana.", "ok": "è", "choices": ["è", "sono"], "en": "Victoria is the first American patient.", "why": "One person: è."}]}, "kj": {"words": [["il bambino", "the baby"], ["raro", "rare"], ["il fegato", "the liver"], ["su misura", "made to measure"], ["i genitori", "the parents"], ["la dose", "the dose"], ["la bolla", "the bubble"], ["il grasso", "fat"]], "sents": [{"it": "Nel DNA di KJ c'è una lettera sbagliata.", "en": "There's a wrong letter in KJ's DNA.", "gap": "sbagliata", "opts": ["sbagliata", "bellissima", "lunga"]}, {"it": "È una malattia rarissima.", "en": "It's an extremely rare disease.", "gap": "rarissima", "opts": ["rarissima", "famosissima", "velocissima"]}, {"it": "La medicina viaggia dentro bolle di grasso.", "en": "The medicine travels inside bubbles of fat.", "gap": "bolle", "opts": ["bolle", "scatole", "navi"]}, {"it": "KJ torna a casa con i suoi genitori.", "en": "KJ goes home with his parents.", "gap": "genitori", "opts": ["genitori", "dottori", "fagi"]}], "order": [{"it": "La medicina va nel fegato.", "en": "The medicine goes to the liver."}, {"it": "KJ torna a casa.", "en": "KJ goes home.", "trap": "tornano"}], "gram": [{"a": "", "b": "fegato pulisce il sangue.", "ok": "Il", "choices": ["Il", "La"], "en": "The liver cleans the blood.", "why": "Fegato is masculine: il."}, {"a": "KJ riceve tre", "b": ".", "ok": "dosi", "choices": ["dose", "dosi"], "en": "KJ gets three doses.", "why": "-e → -i: dose → dosi."}, {"a": "I dottori", "b": "di provare.", "ok": "decidono", "choices": ["decide", "decidono"], "en": "The doctors decide to try.", "why": "Many: decidono."}, {"a": "La medicina", "b": "nel sangue.", "ok": "viaggia", "choices": ["viaggia", "viaggiano"], "en": "The medicine travels in the blood.", "why": "One: viaggia."}]}, "piatto": {"words": [["il pomodoro", "the tomato"], ["il mercato", "the market"], ["la legge", "the law"], ["comprare", "to buy"], ["il contadino", "the farmer"], ["la pianta", "the plant"], ["sicuro", "safe"], ["le regole", "the rules"]], "sents": [{"it": "Anche i contadini usano CRISPR.", "en": "Farmers use CRISPR too.", "gap": "contadini", "opts": ["contadini", "pirati", "re"]}, {"it": "Nel 2021 in Giappone arriva un pomodoro CRISPR.", "en": "In 2021 a CRISPR tomato arrives in Japan.", "gap": "pomodoro", "opts": ["pomodoro", "gelato", "treno"]}, {"it": "L'Unione Europea approva una nuova legge.", "en": "The European Union approves a new law.", "gap": "legge", "opts": ["legge", "pizza", "strada"]}, {"it": "Compreresti un pomodoro CRISPR?", "en": "Would you buy a CRISPR tomato?", "gap": "pomodoro", "opts": ["pomodoro", "castello", "fago"]}], "order": [{"it": "Il pomodoro ha più GABA.", "en": "The tomato has more GABA."}, {"it": "I contadini usano CRISPR.", "en": "Farmers use CRISPR.", "trap": "usa"}], "gram": [{"a": "", "b": "pomodoro viene dal Giappone.", "ok": "Il", "choices": ["Il", "La"], "en": "The tomato comes from Japan.", "why": "Pomodoro is masculine: il."}, {"a": "", "b": "piante CRISPR hanno nuove regole.", "ok": "Le", "choices": ["Le", "I"], "en": "CRISPR plants have new rules.", "why": "Piante is feminine plural: le."}, {"a": "Non tutti", "b": "d'accordo.", "ok": "sono", "choices": ["è", "sono"], "en": "Not everyone agrees.", "why": "Tutti (many): sono."}, {"a": "Al mercato vendono tanti", "b": ".", "ok": "pomodori", "choices": ["pomodoro", "pomodori"], "en": "They sell lots of tomatoes at the market.", "why": "Many: pomodoro → pomodori."}], "photo": {"tessere": [{"p": "pomodori", "opts": ["pomodori sulla pianta", "peperoncini", "fragole"], "ok": 0, "fact": "Sono pomodori lunghi sulla pianta: alcuni rossi, altri ancora verdi.", "en": "They're long tomatoes on the plant: some red, some still green."}], "quale": [{"ask": "il pomodoro", "photos": ["margherita", "pomodori", "spaghetti"], "ok": 1}], "tocca": []}}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"vhV\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#eaf6fb\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#9fd6e6\" stop-opacity=\".14\"/></linearGradient><linearGradient id=\"vhS\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5aa0d8\"/><stop offset=\"1\" stop-color=\"#3d7fb8\"/></linearGradient>", "b": "", "c": "<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"url(#vhS)\"/><path d=\"M50 77 V112\" stroke=\"#2c5f8c\" stroke-width=\"2.2\"/><path d=\"M47 80 h6 v5 h-6z\" fill=\"#d9dee3\"/><path d=\"M40 77 Q50 84 60 77\" fill=\"none\" stroke=\"#2c5f8c\" stroke-width=\"2\"/><rect x=\"62\" y=\"92\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#fff\" stroke=\"#2c5f8c\" stroke-width=\"1\"/><path d=\"M70 94.5 l4 2.5 v4.5 l-4 2.5 l-4 -2.5 v-4.5z\" fill=\"#b8a5d9\" stroke=\"#6a52a3\" stroke-width=\"1\"/><path d=\"M64 102 l12 -9\" stroke=\"#c0392b\" stroke-width=\"1.8\"/><rect x=\"22\" y=\"96\" width=\"14\" height=\"8\" rx=\"1.5\" fill=\"#f4d03f\"/><path d=\"M25 100 h8\" stroke=\"#3d3a44\" stroke-width=\"1.2\"/><g fill=\"none\" stroke=\"#000\" stroke-opacity=\".1\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M14 96 Q18 104 17 112\"/><path d=\"M86 96 Q82 104 83 112\"/></g>", "h": "<path d=\"M15 20 Q50 8 85 20 L85 25 Q50 14 15 25Z\" fill=\"#2c5f8c\"/><path d=\"M16 24 Q50 14 84 24 L82 66 Q50 80 18 66Z\" fill=\"url(#vhV)\" stroke=\"#7fb2d1\" stroke-width=\"1.6\"/><path d=\"M24 30 Q30 26 38 26\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M76 34 Q78 46 76 56\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".55\"/>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../crispr-chi/", it:"CRISPR: chi decide?", en:"CRISPR 2: who decides?", img:"../../images/ig-direwolf-restoration.avif" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/066d314705ca.jpg" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" },
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.avif" }
];

/* ============================================================
   FACT NOTES (for reviewers)
   - Bacteriophages ("phages", from Greek phagein = to eat) infect only bacteria; with ~10^31 they are the most numerous
     biological entities, more than the stars in the observable universe. A phage injects its DNA, the cell makes new phages and
     bursts (lysis). Phage attacks are a long-standing problem in dairy fermentation. A typical bacterium (E. coli) is ~2 µm long,
     a tailed phage ~0.2 µm.
   - Danisco (Danish food-ingredients company) made starter cultures for yogurt and cheese. Barrangou, Horvath et al., Science
     315 (2007): Streptococcus thermophilus that survived phage attack had new spacers matching the phage.
   - Francisco Mojica (University of Alicante) began his PhD in 1989 on Haloferax mediterranei (an archaeon, written here as
     "microbo") from the Santa Pola salt marshes; found ~30-letter repeats; he and Ruud Jansen agreed on the name CRISPR in 2001
     (published 2002). In 2003 he saw the spacers came from viruses; journals rejected the paper; published 2005 (J Mol Evol).
     Pink salt ponds: halophilic archaea and Dunaliella algae; flamingos get their colour from carotenoids in their food.
   - Mechanism: spacer acquisition, CRISPR RNA, Cas protein cuts matching DNA; spacers are inherited when the cell divides.
   - Charpentier and Doudna met at a conference in San Juan, Puerto Rico, in March 2011 and walked in the old town; Jinek et al.,
     Science, June 2012: Cas9 programmable with a ~20-letter guide. Nobel Prize in Chemistry 2020, the first science Nobel shared
     only by women.
   The Italian should be checked by a native speaker before wider release.
   ============================================================

 ============================================================
   FACT NOTES (for reviewers)
   - DNA repair after a Cas9 cut: the fast non-homologous end joining often adds or deletes a few letters, which switches a gene
     off; with a template (homology-directed repair) a letter can be corrected, less often. Base editing (David Liu, 2016) changes
     one letter without a double-strand cut; prime editing (2019) rewrites short stretches.
   - Victoria Gray (Mississippi, mother of four) was treated in July 2019 in Nashville, the first US patient in the CRISPR trial
     for sickle cell disease. The therapy (exa-cel, Casgevy) edits the patient's own blood stem cells outside the body to switch
     fetal haemoglobin back on (it does not correct the sickle mutation); chemotherapy first, weeks in hospital. UK approval
     16 Nov 2023 (world first), FDA 8 Dec 2023; US list price about $2.2 million.
   - KJ Muldoon: born August 2024 in Philadelphia with CPS1 deficiency (ammonia builds up). A team at CHOP/Penn led by Rebecca
     Ahrens-Nicklas and Kiran Musunuru made a personalised base-editing medicine in about six months, delivered in lipid
     nanoparticles (~0.1 µm) that go mainly to the liver; first dose February 2025, two more after; home in June 2025
     (Penn Medicine, NEJM, May 2025). A red blood cell is about 7–8 µm.
   - The GABA tomato (Sanatech Seed, Japan) went on sale in 2021, the first CRISPR-edited food sold to the public; a part of one
     gene (GAD3) was removed, no foreign DNA. The EU adopted new rules on plants from new genomic techniques in 2026 (NGT
     category 1 treated like conventional plants; most rules apply from 2028).
   The Italian should be checked by a native speaker before wider release.
   ============================================================ */

startCourse();
llPrereqAuto("crispr");   /* the fox points to the courses this one builds on */
