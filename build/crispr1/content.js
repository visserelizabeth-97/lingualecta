const COURSE = {
  title: "Le forbici dei batteri",
  en: "CRISPR, part 1: the bacteria's scissors",
  chest: "crispr",
  lessons: [
    { id:"yogurt", it:"Una guerra nello yogurt", en:"A war in the yogurt", min:6, ready:true },
    { id:"saline", it:"Le saline di Alicante", en:"The salt pans of Alicante", min:6, ready:true },
    { id:"memoria", it:"La memoria dei batteri", en:"The bacteria's memory", min:6, ready:true },
    { id:"forbici", it:"Le forbici con il GPS", en:"Scissors with GPS", min:6, ready:true }
  ]
};
const OPTIONS = [], RIGHT = 0;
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
let STEPS = [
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
];
let WARM = [
  { it:"il virus", en:"the virus", c:["#7a5aa6","#563c7d","#432f61"] },
  { it:"il batterio", en:"the bacterium", c:["#4f9a5a","#2f7240","#245a32"] },
  { it:"la guerra", en:"the war", c:["#c0503a","#94392a","#742d21"] },
  { it:"il nemico", en:"the enemy", c:["#3f6fa3","#2a5079","#203e5e"] }
];
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="2.6"/><circle cx="9" cy="16" r="2.6"/><path d="M11.2 9.4 20 18M11.2 14.6 20 6"/></svg>';
let SPOTS = [];
const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
let NEXT_LESSON_URL = null;
let NEXT = { it:"Le saline di Alicante", en:"The salt pans of Alicante", img:"../../images/a029546bf65a.jpg", pos:"50% 50%", alt:"Un batterio a forma di bastoncino al microscopio elettronico", credit:"CDC / Evangeline Sowers, Janice Carr", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg",
  qEn:"A young Spanish scientist, a pink lake and some very strange letters." };
let DISCOVERY = { id:"crispr1/yogurt:fact", it:"Il fago", en:"The phage",
  fact:"I fagi sono virus che attaccano solo i batteri. Sulla Terra ci sono più fagi che stelle nell'universo.", factEn:"Phages are viruses that attack only bacteria. There are more phages on Earth than stars in the universe." };
let WORDS = [ { it:"il virus", en:"the virus" }, { it:"il batterio", en:"the bacterium" }, { it:"la guerra", en:"the war" }, { it:"il nemico", en:"the enemy" } ];
let LESSON = { id:"yogurt", n:1, it:"Una guerra nello yogurt", en:"A war in the yogurt", key:"lingualecta:crispr1:yogurt:v1",
  hero:"yogurt", found:"fago", kind:"lab", loot:"fago", nextId:"saline", addSay:"Aggiunto al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è un piccolo fago… per fortuna è finto!", en:"Look! There's a little phage in the chest… luckily it's a model!" },
  lab:{ n:17, sym:"Fg" } };

const MORE = {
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
  next: { it:"La memoria dei batteri", en:"The bacteria's memory", img:"../../images/be344de0795a.jpg", pos:"50% 50%", alt:"Tanti piccoli virus con la testa rotonda attaccati a un batterio, al microscopio elettronico", credit:"Professor Graham Beards", url:"https://commons.wikimedia.org/wiki/File:Phage.jpg",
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
  next: { it:"Le forbici con il GPS", en:"Scissors with GPS", img:"../../images/971d735c0dce.jpg", pos:"50% 30%", alt:"Due ritratti uno accanto all'altro: Emmanuelle Charpentier e Jennifer Doudna", credit:"Hallbauer & Fioretti; Duncan.Hull / The Royal Society", url:"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg",
    qEn:"Two scientists, a walk in Puerto Rico, and scissors you can send anywhere." },
  disc: { id:"crispr1/memoria:fact", it:"L'album CRISPR", en:"The CRISPR album",
    fact:"I batteri conservano un pezzo di ogni virus nel loro DNA. La proteina Cas usa questa «foto» per riconoscere il virus e tagliarlo.", factEn:"Bacteria keep a piece of every virus in their DNA. The Cas protein uses this 'photo' to recognise the virus and cut it." },
  words: [ { it:"la memoria", en:"the memory" }, { it:"tagliare", en:"to cut" }, { it:"riconoscere", en:"to recognise" }, { it:"la copia", en:"the copy" } ]
},
forbici: {
  meta: { id:"forbici", n:4, it:"Le forbici con il GPS", en:"Scissors with GPS", key:"lingualecta:crispr1:forbici:v1", last:true,
    hero:"scienziate", found:"forbici", kind:"lab", loot:"forbici", addSay:"Aggiunte al tuo laboratorio!",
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
    { type:"quiz", q:"toccafoto", cta:"Continua", p:"scienziate", ask:"Tocca Jennifer Doudna.", en:"Tap Jennifer Doudna. Hint: she's the one with fair hair.",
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
      { k:"p", it:"Lo scopri nel prossimo corso: CRISPR nella medicina e nel cibo!", en:"You'll find out in the next course: CRISPR in medicine and food!" }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { id:"crispr1/forbici:fact", it:"Le forbici Cas9", en:"The Cas9 scissors",
    fact:"Con una guida di circa venti lettere, Cas9 può tagliare il DNA in un posto preciso. Nobel per la chimica 2020.", factEn:"With a guide of about twenty letters, Cas9 can cut DNA in a precise place. Nobel Prize in Chemistry 2020." },
  words: [ { it:"la guida", en:"the guide" }, { it:"il premio", en:"the prize" }, { it:"trovare", en:"to find" }, { it:"preciso", en:"precise" } ]
}
};
