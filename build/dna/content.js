const COURSE = {
  title: "Il libro della vita",
  en: "How DNA works",
  chest: "dna",
  lessons: [
    { id:"castello", it:"Il DNA in un castello", en:"DNA in a castle", min:6, ready:true },
    { id:"lettere", it:"Quattro lettere", en:"Four letters", min:6, ready:true },
    { id:"elica", it:"La scala a chiocciola", en:"The spiral staircase", min:6, ready:true },
    { id:"ricetta", it:"Il libro di ricette", en:"The recipe book", min:6, ready:true },
    { id:"errore", it:"Un errore di stampa", en:"A misprint", min:6, ready:true }
  ]
};
const OPTIONS = [], RIGHT = 0;
/* the grammar steps' own examples, in DNA words (the slot passes them to lessons/shared/ll-grammar.js as "own") */
const PG = {
 "g01.1":{ hl:["cellule","geni"], pairs:[ {w:"-a → -e", m:"one → many", ex:"una cellula, tante cellule", exEn:"one cell, lots of cells", hl:["cellule"]}, {w:"-e → -i", m:"one → many", ex:"un gene, due geni", exEn:"one gene, two genes", hl:["geni"]} ],
   choices:["cellula","cellule"], rows:[ {a:"Nel tuo corpo ci sono tante", b:".", ok:"cellule", en:"There are lots of cells in your body."}, {a:"Una", b:"è troppo piccola per vederla.", ok:"cellula", en:"One cell is too small to see."} ],
   order:{ head:"DNA has four letters.", words:["Il","DNA","ha","quattro","lettere."], trap:"lettera", hlw:"lettere." },
   chat:[ { fox:{ it:"Quante lettere ha il DNA?", en:"How many letters does DNA have?" }, opts:[ {it:"Quattro lettere.", en:"Four letters.", ok:true}, {it:"Quattro lettera.", en:"(many: lettere)"}, {it:"Quattro letteri.", en:"(-a becomes -e: lettere)"} ] },
         { fox:{ it:"E quanti geni hai, più o meno?", en:"And how many genes do you have, more or less?" }, opts:[ {it:"Ventimila gene.", en:"(-e becomes -i: geni)"}, {it:"Ventimila geni.", en:"Twenty thousand genes.", ok:true}, {it:"Ventimila gena.", en:"(gene → geni)"} ] } ] },
 "g41.1":{ pairs:[ {w:"il", m:"the · masculine", ex:"il nucleo", exEn:"the nucleus", hl:["il"]}, {w:"la", m:"the · feminine", ex:"la cellula", exEn:"the cell", hl:["la"]} ],
   rows:[ {a:"", b:"cellula è piccolissima.", ok:"la", en:"The cell is tiny."}, {a:"", b:"nucleo è al centro della cellula.", ok:"il", en:"The nucleus is in the middle of the cell."} ],
   order:{ head:"The cell and the nucleus are tiny.", words:["La","cellula","e","il","nucleo","sono","piccolissimi."], trap:"lo", hlw:"il" },
   chat:[ { fox:{ it:"Che cosa c'è al centro della cellula?", en:"What's in the middle of the cell?" }, opts:[ {it:"Il nucleo.", en:"The nucleus.", ok:true}, {it:"La nucleo.", en:"(nucleo is masculine: il)"}, {it:"Lo nucleo.", en:"(il nucleo)"} ] },
         { fox:{ it:"E che cosa c'è nel nucleo?", en:"And what's in the nucleus?" }, opts:[ {it:"Il DNA… e la scienza!", en:"DNA… and science!", ok:true}, {it:"La DNA.", en:"(il DNA)"}, {it:"Le DNA.", en:"(one: il DNA)"} ] } ] },
 "g41.2":{ hl:["i","le"], pairs:[ {w:"i", m:"the · many, masculine", ex:"i geni", exEn:"the genes", hl:["i"]}, {w:"le", m:"the · many, feminine", ex:"le cellule", exEn:"the cells", hl:["le"]} ],
   rows:[ {a:"", b:"cromosomi sono nel nucleo.", ok:"i", en:"The chromosomes are in the nucleus."}, {a:"", b:"lettere del DNA sono quattro.", ok:"le", en:"There are four letters of DNA."} ],
   order:{ head:"The genes and the letters are in the DNA.", words:["I","geni","e","le","lettere","sono","nel","DNA."], trap:"la", hlw:"le" },
   chat:[ { fox:{ it:"Dove sono i cromosomi?", en:"Where are the chromosomes?" }, opts:[ {it:"I cromosomi sono nel nucleo.", en:"The chromosomes are in the nucleus.", ok:true}, {it:"Le cromosomi sono nel nucleo.", en:"(masculine: i cromosomi)"}, {it:"Il cromosomi sono nel nucleo.", en:"(many: i)"} ] },
         { fox:{ it:"E che cosa portano l'ossigeno?", en:"And what carries oxygen?" }, opts:[ {it:"I globuli rossi!", en:"Red blood cells!", ok:true}, {it:"Le globuli rossi.", en:"(masculine: i globuli)"}, {it:"Gli globuli rossi.", en:"(i globuli)"} ] } ] },
 "g02.2":{ pairs:[ {w:"sono", m:"are", ex:"Le cellule sono piccolissime.", exEn:"Cells are tiny.", hl:["sono"]}, {w:"hanno", m:"have", ex:"Le cellule hanno un nucleo.", exEn:"Cells have a nucleus.", hl:["hanno"]} ] },
 "g42.1":{ pairs:[ {w:"due", m:"two", ex:"due metri di DNA", exEn:"two metres of DNA", hl:["due"]}, {w:"quattro", m:"four", ex:"quattro lettere", exEn:"four letters", hl:["quattro"]} ],
   rows:[ {a:"Il DNA ha solo", b:"lettere.", ok:"quattro", en:"DNA has only four letters."}, {a:"Il DNA di una cellula è lungo", b:"metri.", ok:"due", en:"The DNA of one cell is two metres long."} ] },
 "g03.1":{ pairs:[ {w:"porta", m:"carries · one", ex:"Il globulo rosso porta l'ossigeno.", exEn:"The red blood cell carries oxygen.", hl:["porta"]}, {w:"portano", m:"carry · many", ex:"I globuli rossi portano l'ossigeno.", exEn:"Red blood cells carry oxygen.", hl:["portano"]} ],
   order:{ head:"Scientists study the cells.", words:["Gli","scienziati","studiano","le","cellule."], trap:"studia", hlw:"studiano" } },
 "g42.4":{ chat:[ { fox:{ it:"Quante lettere ha il tuo DNA?", en:"How many letters does your DNA have?" }, opts:[ {it:"Circa tre miliardi.", en:"About three billion.", ok:true}, {it:"Circa tre miliardo.", en:"(many: miliardi)"}, {it:"Circa tremila.", en:"(far more: three billion)"} ] },
         { fox:{ it:"E quanti geni, più o meno?", en:"And how many genes, more or less?" }, opts:[ {it:"Circa ventimila.", en:"About twenty thousand.", ok:true}, {it:"Circa ventimille.", en:"(mille → -mila: ventimila)"}, {it:"Circa venti mila.", en:"(one word: ventimila)"} ] } ],
   order:{ head:"DNA has three billion letters.", words:["Il","DNA","ha","tre","miliardi","di","lettere."], trap:"miliardo", hlw:"miliardi" } },
 "g42.7":{ rows:[ {a:"Miescher trova la nucleina", b:"1869.", ok:"nel", en:"Miescher finds nuclein in 1869."}, {a:"La Foto 51 è", b:"1952.", ok:"del", en:"Photo 51 is from 1952."} ] }
};

/* lesson 1: Il DNA in un castello */
let STEPS = [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Un viaggio dentro di te" },
      { k:"fig", f:"mano" },
      { k:"p", it:"Benvenuto nel corso sul DNA! Il DNA è dentro di te, in ogni parte del tuo corpo. Ma dove, esattamente?", en:"Welcome to the DNA course! DNA is inside you, in every part of your body. But where, exactly?" },
      { k:"p", it:"Guarda la tua mano. Sembra una cosa sola, ma è fatta di tanti pezzi piccolissimi.", en:"Look at your hand. It looks like one thing, but it's made of lots of tiny pieces." },
      { k:"p", it:"Facciamo un viaggio dentro il tuo corpo. Facciamo zoom!", en:"Let's take a journey inside your body. Let's zoom in!" }
  ]},
  { type:"story", cta:"Continua", nobar:true, blocks:[ { k:"fig", f:"zoom" } ] },
  /* question 1 · format 1 "Scegli la risposta" */
  { type:"quiz", q:"scegli", cta:"Continua", ask:"Dove sono i cromosomi?", askEn:"Where are the chromosomes?",
    opts:[ { it:"Nel nucleo della cellula", en:"In the cell's nucleus" }, { it:"Nel sangue, fuori dalle cellule", en:"In the blood, outside the cells" }, { it:"Solo nel cervello", en:"Only in the brain" } ], ok:0,
    good:"Giusto!", bad:"Quasi!", fact:"Nel nucleo, al centro della cellula. E ogni cromosoma è un lungo filo di DNA.", factEn:"In the nucleus, in the middle of the cell. And each chromosome is a long thread of DNA." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un castello in Germania" },
      { k:"fig", f:"castello" },
      { k:"p", it:"Nel 1868 un giovane medico svizzero arriva a Tubinga, in Germania. Si chiama Friedrich Miescher.", en:"In 1868 a young Swiss doctor arrives in Tübingen, in Germany. His name is Friedrich Miescher." },
      { k:"p", it:"Il suo laboratorio è in un posto strano: la vecchia cucina di un castello!", en:"His laboratory is in a strange place: the old kitchen of a castle!" }
  ]},
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Bende e cellule" },
      { k:"p", it:"Miescher vuole studiare le cellule. Ma dove trova tante cellule?", en:"Miescher wants to study cells. But where can he find lots of cells?" },
      { k:"p", it:"All'ospedale! Prende le bende usate dei malati: sono piene di globuli bianchi, le cellule che ci difendono.", en:"At the hospital! He takes the patients' used bandages: they're full of white blood cells, the cells that defend us." },
      { k:"fox", it:"Che schifo! Ma è vero: a volte la scienza non è elegante.", en:"Yuck! But it's true: sometimes science isn't elegant." }
  ]},
  /* grammar slot: the app fills it with the learner's own grammar step (lessons/shared/ll-grammar.js); without grammar this time, the fallback question is asked */
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"Il laboratorio di Miescher è in un ospedale.", en:"Miescher's laboratory is in a hospital.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"È nella vecchia cucina di un castello. All'ospedale prende solo le bende.", factEn:"It's in the old kitchen of a castle. He only gets the bandages from the hospital." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La nucleina" },
      { k:"p", it:"Nel 1869 Miescher trova nel nucleo delle cellule una sostanza nuova. La chiama «nucleina».", en:"In 1869 Miescher finds a new substance in the nucleus of the cells. He calls it 'nuclein'." },
      { k:"p", it:"Oggi la chiamiamo DNA. Ma Miescher non sa a che cosa serve. Nessuno lo sa, per più di settant'anni!", en:"Today we call it DNA. But Miescher doesn't know what it's for. Nobody knows, for more than seventy years!" }
  ]},
  /* question 3 · format D "Stima" */
  { type:"quiz", q:"stima", cta:"Continua", ask:"Se srotoli il DNA di una sola cellula, quanto è lungo?", askEn:"If you unroll the DNA of just one cell, how long is it?",
    min:0, max:400, step:10, start:20, truth:200, near:30, per:50, unit:"centimetri", legend:"= 50 centimetri", pre:"circa ", aria:"Quanti centimetri?",
    fact:"Circa due metri! Tutto piegato dentro un nucleo che non puoi neanche vedere.", factEn:"About two metres! All folded up inside a nucleus you can't even see." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un filo lunghissimo" },
      { k:"p", it:"Due metri in ogni cellula. E nel tuo corpo ci sono migliaia di miliardi di cellule!", en:"Two metres in every cell. And there are thousands of billions of cells in your body!" },
      { k:"p", it:"Se metti in fila tutto il tuo DNA, arrivi al Sole e torni indietro, tante volte.", en:"If you lay all your DNA end to end, you reach the Sun and come back, many times." }
  ]},
  /* question 4 · format 6 "Ascolta e scegli" (listening) */
  { type:"quiz", q:"ascolta", cta:"Continua",
    line:"Il DNA è un filo lunghissimo.", before:"Il DNA è un filo", after:".", en:"DNA is a very, very long thread.",
    opts:["lunghissimo","piccolissimo","bellissimo"], ok:0,
    good:"Giusto! Hai sentito bene.", bad:"No: un filo lunghissimo.", skipped:"Nessun problema! Era: un filo lunghissimo." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Un libro segreto" },
      { k:"p", it:"Ma che cosa c'è scritto su questo filo? Miescher non lo sa.", en:"But what's written on this thread? Miescher doesn't know." },
      { k:"p", it:"Nella prossima lezione scopriamo il suo alfabeto: solo quattro lettere!", en:"In the next lesson we discover its alphabet: just four letters!" }
  ]},
  { type:"end" }
];
let WARM = [
  { it:"il corpo", en:"the body", c:["#3f9a7a","#2a7258","#1f5a45"] },
  { it:"la cellula", en:"the cell", c:["#4f86c6","#2f5f99","#244a78"] },
  { it:"il castello", en:"the castle", c:["#8a6a4a","#6b4f34","#523c27"] },
  { it:"la scoperta", en:"the discovery", c:["#d08a3a","#a8661f","#864f16"] }
];
/* the little double-helix icon on the front of each warm-up card */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M9 6.5h6M8 12h8M9 17.5h6" opacity=".7"/></svg>';
let SPOTS = [];
const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
/* the learner's own animal, wearing the look they chose in the app (lessons/shared/ll-look.js) */
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
let NEXT_LESSON_URL = null;   /* set below from LESSON.nextId */
let NEXT = { it:"Quattro lettere", en:"Four letters", img:"../../images/470e322e5a02.jpg", pos:"50% 50%", alt:"Una doppia elica rosa e blu che brilla su uno sfondo scuro", credit:"Illustrazione (AI)", url:"",
  qEn:"The whole book of your body is written with just four letters. How?" };
let DISCOVERY = {
  id:"dna/castello:fact", it:"La nucleina", en:"Nuclein",
  fact:"Nel 1869, nella cucina di un castello, Friedrich Miescher trova il DNA. Lo chiama «nucleina».", factEn:"In 1869, in a castle kitchen, Friedrich Miescher finds DNA. He calls it 'nuclein'."
};
let WORDS = [
  { it:"il corpo", en:"the body" }, { it:"la cellula", en:"the cell" }, { it:"il castello", en:"the castle" }, { it:"la scoperta", en:"the discovery" }
];
let LESSON = { id:"castello", n:1, it:"Il DNA in un castello", en:"DNA in a castle", key:"lingualecta:dna:castello:v1",
  hero:"miescher", found:"fiala", kind:"lab", loot:"fiala", nextId:"lettere", addSay:"Aggiunta al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è una piccola bottiglia di vetro…", en:"Look! There's a little glass bottle in the chest…" },
  lab:{ n:13, sym:"Nu" } };

/* lessons 2–5 */
const MORE = {
lettere: {
  meta: { id:"lettere", n:2, it:"Quattro lettere", en:"Four letters", key:"lingualecta:dna:lettere:v1",
    hero:"elica", found:"basi", kind:"lab", loot:"basi", addSay:"Aggiunte al tuo laboratorio!", nextId:"elica",
    endFox:{ it:"Guarda! Nello scrigno ci sono quattro lettere colorate…", en:"Look! There are four coloured letters in the chest…" },
    lab:{ n:14, sym:"Ba" } },
  warm: [
    { it:"la lettera", en:"the letter", c:["#3f9a5a","#2a7240","#1f5a32"] },
    { it:"la coppia", en:"the pair", c:["#d9534f","#a83a36","#86302c"] },
    { it:"il libro", en:"the book", c:["#3f7fbf","#2a5f99","#214a78"] },
    { it:"il miliardo", en:"the billion", c:["#e0a03a","#b47d1d","#8f6214"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"L'alfabeto della vita" },
      { k:"fig", f:"alfabeti" },
      { k:"p", it:"Nella prima lezione abbiamo trovato il DNA. Ma che cosa c'è scritto dentro? Oggi leggiamo il DNA, lettera per lettera.", en:"In the first lesson we found DNA. But what's written inside it? Today we read DNA, letter by letter." },
      { k:"p", it:"L'alfabeto italiano ha ventuno lettere. L'inglese ne ha ventisei.", en:"The Italian alphabet has twenty-one letters. English has twenty-six." },
      { k:"p", it:"E il DNA? Il DNA ha solo quattro lettere: A, T, C e G. Con queste quattro lettere scrive tutto il tuo corpo!", en:"And DNA? DNA has only four letters: A, T, C and G. With these four letters it writes your whole body!" }
    ]},
    /* question 1 · format 4 "Abbina le coppie" */
    { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
      pairs:[ ["la lettera","letter"], ["la coppia","pair"], ["il libro","book"], ["leggere","to read"] ], order:[2,0,3,1],
      good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Sempre in coppia" },
      { k:"fig", f:"scala" },
      { k:"p", it:"Il DNA è come una scala. Su ogni gradino ci sono due lettere, una per lato.", en:"DNA is like a ladder. On each rung there are two letters, one on each side." },
      { k:"p", it:"Ma non tutte le lettere vanno bene insieme. La A va sempre con la T, e la C va sempre con la G.", en:"But not every letter goes with every other. A always goes with T, and C always goes with G." },
      { k:"fox", it:"Facile da ricordare: A con T, C con G!", en:"Easy to remember: A with T, C with G!" }
    ]},
    { type:"story", cta:"Continua", nobar:true, blocks:[ { k:"fig", f:"bp" } ] },
    /* grammar slot; without grammar, the complete-the-sentence question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Nel DNA la C va sempre con la", after:".", en:"In DNA, C always goes with …",
        opts:["G","A","T"], ok:0,
        good:"Giusto! C con G.", bad:"No: la C va con la G!", say:"Nel DNA la C va sempre con la G.", sayEn:"In DNA, C always goes with G." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tre miliardi" },
      { k:"p", it:"Le lettere del tuo DNA sono tantissime: circa tre miliardi!", en:"Your DNA has a huge number of letters: about three billion!" },
      { k:"p", it:"Se le stampi in un libro, il libro ha circa un milione di pagine.", en:"If you print them in a book, the book has about a million pages." }
    ]},
    /* question 3 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"Leggi una lettera al secondo, giorno e notte. Quanti anni ti servono per leggere tutto il tuo DNA?", askEn:"You read one letter a second, day and night. How many years do you need to read all your DNA?",
      opts:["9","95","950"], unit:"anni", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Circa 95 anni! Una vita intera, senza dormire.", factEn:"About 95 years! A whole lifetime, without sleeping." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un libro in ogni cellula" },
      { k:"p", it:"E questo libro non è uno solo: c'è una copia in quasi ogni cellula del tuo corpo.", en:"And there isn't just one of this book: there's a copy in almost every cell of your body." },
      { k:"p", it:"Quando una cellula si divide, copia tutto il libro: tre miliardi di lettere, in poche ore!", en:"When a cell divides, it copies the whole book: three billion letters, in a few hours!" }
    ]},
    /* question 4 · format 7 "Tocca la parola" */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «copy».",
      toks:["C'è","una","copia","in","ogni","cellula."], ok:2, en:"There's a copy in every cell.",
      good:"Giusto! Copia = copy.", bad:"No: copia = copy." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Chi ha visto la scala?" },
      { k:"p", it:"Una scala con quattro lettere… Ma come lo sappiamo? Nessuno può vedere il DNA a occhio nudo.", en:"A ladder with four letters… But how do we know? Nobody can see DNA with the naked eye." },
      { k:"p", it:"Nella prossima lezione: una foto famosa e una scienziata coraggiosa.", en:"In the next lesson: a famous photo and a brave scientist." }
    ]},
    { type:"end" }
  ],
  next: { it:"La scala a chiocciola", en:"The spiral staircase", img:"../../images/4a5134abd119.jpg", pos:"50% 30%", alt:"Una foto in bianco e nero di Rosalind Franklin al microscopio", credit:"MRC Laboratory of Molecular Biology", url:"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg",
    qEn:"Nobody can see DNA. So how did a photo show its shape?" },
  disc: { id:"dna/lettere:fact", it:"Le quattro lettere", en:"The four letters",
    fact:"Il tuo DNA ha circa tre miliardi di lettere, ma solo quattro diverse: A, T, C e G.", factEn:"Your DNA has about three billion letters, but only four different ones: A, T, C and G." },
  words: [ { it:"la lettera", en:"the letter" }, { it:"la coppia", en:"the pair" }, { it:"il libro", en:"the book" }, { it:"il miliardo", en:"the billion" } ]
},
elica: {
  meta: { id:"elica", n:3, it:"La scala a chiocciola", en:"The spiral staircase", key:"lingualecta:dna:elica:v1",
    hero:"franklin", found:"elica", kind:"lab", loot:"elica", addSay:"Aggiunta al tuo laboratorio!", nextId:"ricetta",
    endFox:{ it:"Guarda! Nello scrigno c'è una piccola scala che gira…", en:"Look! There's a little twisting ladder in the chest…" },
    lab:{ n:1, sym:"Dn" } },
  warm: [
    { it:"la scala", en:"the staircase, the ladder", c:["#8a5aa6","#663f7d","#4f3061"] },
    { it:"la foto", en:"the photo", c:["#3f7fa3","#1d4a6b","#163a55"] },
    { it:"la forma", en:"the shape", c:["#3f9a7a","#2a7258","#1f5a45"] },
    { it:"la scienziata", en:"the scientist (woman)", c:["#d0603a","#a8432a","#86331f"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Londra, 1952" },
      { k:"fig", f:"raggix" },
      { k:"p", it:"Ora sai che il DNA ha quattro lettere. Ma che forma ha? Oggi scopriamo la forma più famosa della scienza.", en:"Now you know DNA has four letters. But what shape is it? Today we discover the most famous shape in science." },
      { k:"p", it:"Il DNA è troppo piccolo: non si vede neanche con il microscopio. Allora come scopriamo la sua forma?", en:"DNA is too small: you can't see it even with a microscope. So how do we find out its shape?" },
      { k:"p", it:"A Londra lavora una giovane scienziata inglese: Rosalind Franklin. Usa i raggi X per fotografare il DNA.", en:"A young English scientist works in London: Rosalind Franklin. She uses X-rays to photograph DNA." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La Foto 51" },
      { k:"fig", f:"foto51" },
      { k:"p", it:"Nel 1952 Franklin e il suo studente fanno una foto speciale: la Foto 51.", en:"In 1952 Franklin and her student take a special photo: Photo 51." },
      { k:"p", it:"Non è una foto normale: è una grande X fatta di macchie scure. Ma per chi sa leggerla, quella X dice una cosa: il DNA gira, come una spirale.", en:"It's not an ordinary photo: it's a big X made of dark spots. But for anyone who can read it, that X says one thing: DNA twists, like a spiral." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Cambridge, 1953" },
      { k:"p", it:"A Cambridge lavorano due scienziati, James Watson e Francis Crick. Un collega mostra la Foto 51 a Watson. Franklin non lo sa.", en:"Two scientists work in Cambridge, James Watson and Francis Crick. A colleague shows Photo 51 to Watson. Franklin doesn't know." },
      { k:"p", it:"Con quella foto costruiscono un modello del DNA. Crick fa anche un disegno a matita.", en:"With that photo they build a model of DNA. Crick also makes a pencil drawing." }
    ]},
    /* question 1 · format I "Quale foto?" */
    { type:"quiz", q:"foto", cta:"Continua", ask:"Quale foto è il disegno a matita di Crick?", askEn:"Which photo is Crick's pencil drawing?",
      photos:["fragola","crick","batterio"], ok:1,
      fact:"È il disegno di Crick: due fili che girano uno intorno all'altro, come una scala a chiocciola.", factEn:"It's Crick's drawing: two threads twisting around each other, like a spiral staircase." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"E Rosalind?" },
      { k:"photo", f:"franklin" },
      { k:"p", it:"La foto di Franklin è la chiave della scoperta. Ma per molti anni pochi parlano di lei.", en:"Franklin's photo is the key to the discovery. But for many years few people talk about her." },
      { k:"p", it:"Franklin muore nel 1958, a soli 37 anni. Nel 1962 Watson, Crick e Maurice Wilkins vincono il premio Nobel.", en:"Franklin dies in 1958, aged only 37. In 1962 Watson, Crick and Maurice Wilkins win the Nobel Prize." }
    ]},
    /* grammar slot; without grammar, the choose-the-answer question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Chi ha fatto la Foto 51?", askEn:"Who took Photo 51?",
        opts:[ { it:"Rosalind Franklin e il suo studente", en:"Rosalind Franklin and her student" }, { it:"James Watson", en:"James Watson" }, { it:"Friedrich Miescher", en:"Friedrich Miescher" } ], ok:0,
        good:"Giusto!", bad:"Quasi!", fact:"Rosalind Franklin, con il suo studente, nel 1952.", factEn:"Rosalind Franklin, with her student, in 1952." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La doppia elica" },
      { k:"fig", f:"elica" },
      { k:"p", it:"Il DNA ha due lati che girano insieme. Questa forma si chiama «doppia elica».", en:"DNA has two sides that twist together. This shape is called a 'double helix'." },
      { k:"p", it:"È come una scala a chiocciola: i lati sono i corrimano, e le coppie di lettere sono i gradini.", en:"It's like a spiral staircase: the sides are the handrails, and the pairs of letters are the steps." }
    ]},
    /* question 3 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something inside you is talking.",
      clues:[ "Sono in quasi ogni cellula.", "Giro come una scala a chiocciola.", "Sui miei gradini ci sono A, T, C e G." ],
      cluesEn:[ "I'm in almost every cell.", "I twist like a spiral staircase.", "On my steps there are A, T, C and G." ],
      opts:["il nucleo","la doppia elica","il globulo rosso"], ok:1, tag:"Bravissimo!",
      solved:"Sono la doppia elica: il DNA!", solvedEn:"I'm the double helix: DNA!" },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Due lati, una copia" },
      { k:"p", it:"La doppia elica spiega anche un segreto: come la cellula copia il DNA.", en:"The double helix also explains a secret: how the cell copies DNA." },
      { k:"p", it:"I due lati si aprono, come una cerniera. Ogni lato è un modello per fare un lato nuovo.", en:"The two sides open, like a zip. Each side is a pattern for making a new side." }
    ]},
    /* question 4 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"Quando la cellula copia il DNA, i due lati si aprono come una", after:".", en:"When the cell copies DNA, the two sides open like a …",
      opts:["cerniera","finestra","bottiglia"], ok:0,
      good:"Giusto! Come una cerniera.", bad:"No: come una cerniera!", say:"Quando la cellula copia il DNA, i due lati si aprono come una cerniera.", sayEn:"When the cell copies DNA, the two sides open like a zip." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Ma a che cosa serve?" },
      { k:"p", it:"Ora conosciamo la forma del DNA. Ma che cosa c'è scritto con quelle quattro lettere?", en:"Now we know DNA's shape. But what is written with those four letters?" },
      { k:"p", it:"Nella prossima lezione apriamo il libro: dentro ci sono… ricette!", en:"In the next lesson we open the book: inside there are… recipes!" }
    ]},
    { type:"end" }
  ],
  next: { it:"Il libro di ricette", en:"The recipe book", img:"../../images/c1b26b89792f.jpg", pos:"50% 50%", alt:"Una mano con un contagocce tira fuori un filo rosa e appiccicoso da una fragola schiacciata", credit:"Lexonthewolf", url:"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg",
    qEn:"Your DNA is a cookbook. What does it cook?" },
  disc: { id:"dna/elica:fact", it:"La doppia elica", en:"The double helix",
    fact:"Nel 1952 Rosalind Franklin fotografa il DNA con i raggi X. La sua Foto 51 mostra la doppia elica.", factEn:"In 1952 Rosalind Franklin photographs DNA with X-rays. Her Photo 51 shows the double helix." },
  words: [ { it:"la scala", en:"the staircase, the ladder" }, { it:"la foto", en:"the photo" }, { it:"la forma", en:"the shape" }, { it:"la scienziata", en:"the scientist (woman)" } ]
},
ricetta: {
  meta: { id:"ricetta", n:4, it:"Il libro di ricette", en:"The recipe book", key:"lingualecta:dna:ricetta:v1",
    hero:"fragola", found:"gene", kind:"lab", loot:"gene", addSay:"Aggiunto al tuo laboratorio!", nextId:"errore",
    endFox:{ it:"Guarda! Nello scrigno c'è una ricetta… scritta con A, T, C e G!", en:"Look! There's a recipe in the chest… written with A, T, C and G!" },
    lab:{ n:15, sym:"Ge" } },
  warm: [
    { it:"la ricetta", en:"the recipe", c:["#d9663f","#a8432a","#86331f"] },
    { it:"il gene", en:"the gene", c:["#3f9a5a","#2a7240","#1f5a32"] },
    { it:"la proteina", en:"the protein", c:["#4f86c6","#2f5f99","#244a78"] },
    { it:"simile", en:"similar", c:["#8a5aa6","#663f7d","#4f3061"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"In cucina" },
      { k:"fig", f:"ricetta" },
      { k:"p", it:"Il DNA è una lunga scala piena di lettere. Ma a che cosa servono queste lettere? Oggi lo scopriamo, in cucina!", en:"DNA is a long staircase full of letters. But what are these letters for? Today we find out, in the kitchen!" },
      { k:"p", it:"Il DNA è come un grande libro di cucina. Ogni ricetta si chiama «gene».", en:"DNA is like a big cookbook. Each recipe is called a 'gene'." },
      { k:"p", it:"Una ricetta dice alla cellula come fare una proteina.", en:"A recipe tells the cell how to make a protein." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Che cosa fanno le proteine?" },
      { k:"p", it:"Le proteine fanno quasi tutto nel tuo corpo. Portano l'ossigeno nel sangue, muovono i muscoli, aiutano a fare il colore dei capelli.", en:"Proteins do almost everything in your body. They carry oxygen in the blood, move your muscles, help make the colour of your hair." },
      { k:"p", it:"Nel tuo libro ci sono circa ventimila ricette per le proteine: ventimila geni.", en:"In your book there are about twenty thousand recipes for proteins: twenty thousand genes." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Nel tuo DNA ci sono circa due milioni di geni.", en:"There are about two million genes in your DNA.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Sono circa ventimila. Ma un gene può essere lungo migliaia di lettere.", factEn:"There are about twenty thousand. But one gene can be thousands of letters long." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Parole di tre lettere" },
      { k:"p", it:"La cellula legge il gene tre lettere alla volta. Ogni gruppo di tre lettere è come una parola.", en:"The cell reads the gene three letters at a time. Each group of three letters is like a word." },
      { k:"p", it:"Per esempio, ATG vuol dire: «Comincia qui!» Poi ogni parola aggiunge un pezzo alla proteina.", en:"For example, ATG means: 'Start here!' Then each word adds a piece to the protein." }
    ]},
    /* grammar slot; without grammar, the matching question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
        pairs:[ ["la ricetta","recipe"], ["il gene","gene"], ["la proteina","protein"], ["il muscolo","muscle"] ], order:[2,0,3,1],
        good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tutti diversi, tutti simili" },
      { k:"p", it:"Due persone qualsiasi hanno quasi lo stesso DNA: il 99,9% è uguale!", en:"Any two people have almost the same DNA: 99.9% of it is the same!" },
      { k:"p", it:"Le differenze sono piccole, ma fanno tanto: il colore degli occhi, l'altezza, la voce…", en:"The differences are small, but they do a lot: the colour of your eyes, your height, your voice…" }
    ]},
    /* question 3 · format D "Stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"E con uno scimpanzé? Quanto DNA abbiamo uguale?", askEn:"And with a chimpanzee? How much of our DNA is the same?",
      min:0, max:100, step:1, start:50, truth:98, near:3, per:10, unit:"%", legend:"= 10%", pre:"circa ", aria:"Quanto per cento?",
      fact:"Circa il 98%! Lo scimpanzé è il nostro parente più vicino.", factEn:"About 98%! The chimpanzee is our closest relative." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Anche una fragola" },
      { k:"p", it:"Il DNA non c'è solo negli esseri umani: c'è in ogni essere vivente, anche in una fragola.", en:"DNA isn't only in humans: it's in every living thing, even in a strawberry." },
      { k:"p", it:"Con sale, sapone e alcol puoi vederlo anche in cucina: un filo rosa e appiccicoso!", en:"With salt, soap and alcohol you can even see it in the kitchen: a pink, sticky thread!" }
    ]},
    /* question 4 · format E "La volpe chiede" (fox chat) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[
        { fox:{ it:"Secondo te, che cosa decidono i tuoi geni?", en:"What do you think your genes decide?" },
          opts:[ { it:"Il colore dei miei occhi.", en:"The colour of my eyes.", ok:true },
                 { it:"Il mio nome.", en:"My name." },
                 { it:"La mia città.", en:"My town." } ] },
        { fox:{ it:"Giusto! E il tuo nome? Chi lo decide?", en:"Right! And your name? Who decides it?" },
          opts:[ { it:"I miei genitori!", en:"My parents!", ok:true },
                 { it:"Una proteina.", en:"A protein." },
                 { it:"Il mio DNA.", en:"My DNA." } ] }
      ],
      end:{ it:"Esatto! I geni decidono tante cose, ma non tutto.", en:"Exactly! Genes decide lots of things, but not everything." } },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"E se c'è un errore?" },
      { k:"p", it:"Una ricetta con una lettera sbagliata… Che cosa succede?", en:"A recipe with one wrong letter… What happens?" },
      { k:"p", it:"Nella prossima lezione: una sola lettera può cambiare tutto.", en:"In the next lesson: one single letter can change everything." }
    ]},
    { type:"end" }
  ],
  next: { it:"Un errore di stampa", en:"A misprint", img:"../../images/cfce5591d6c3.jpg", pos:"50% 50%", alt:"Una piastra di metallo a forma di base del DNA, con una grande A scritta a mano", credit:"Science Museum, London", url:"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg",
    qEn:"Three billion letters, and one of them is wrong. Does it matter?" },
  disc: { id:"dna/ricetta:fact", it:"Il gene", en:"The gene",
    fact:"Un gene è una ricetta: dice alla cellula come fare una proteina. Tu hai circa ventimila geni.", factEn:"A gene is a recipe: it tells the cell how to make a protein. You have about twenty thousand genes." },
  words: [ { it:"la ricetta", en:"the recipe" }, { it:"il gene", en:"the gene" }, { it:"la proteina", en:"the protein" }, { it:"simile", en:"similar" } ]
},
errore: {
  meta: { id:"errore", n:5, it:"Un errore di stampa", en:"A misprint", key:"lingualecta:dna:errore:v1", last:true,
    hero:"base", found:"falce", kind:"lab", loot:"falce", addSay:"Aggiunta al tuo laboratorio!",
    endFox:{ it:"Guarda! Nello scrigno ci sono due globuli rossi… uno è strano!", en:"Look! There are two red blood cells in the chest… one is strange!" },
    lab:{ n:16, sym:"Fa" } },
  warm: [
    { it:"l'errore", en:"the mistake", c:["#d9534f","#a83a36","#86302c"] },
    { it:"il sangue", en:"the blood", c:["#b3261e","#86190f","#6b140c"] },
    { it:"la malattia", en:"the illness", c:["#7a5aa6","#563c7d","#432f61"] },
    { it:"correggere", en:"to correct", c:["#3f9a7a","#2a7258","#1f5a45"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Una lettera sbagliata" },
      { k:"fig", f:"copia" },
      { k:"p", it:"Ultima lezione! Il DNA è un libro di ricette. Ma che cosa succede se nel libro c'è un errore?", en:"Last lesson! DNA is a recipe book. But what happens if there's a mistake in the book?" },
      { k:"p", it:"Quando la cellula copia il libro del DNA, a volte sbaglia una lettera.", en:"When the cell copies the book of DNA, it sometimes gets a letter wrong." },
      { k:"p", it:"Di solito non succede niente. Ma a volte una sola lettera cambia tutto.", en:"Usually nothing happens. But sometimes one single letter changes everything." }
    ]},
    /* question 1 · format 7 "Tocca" (find the changed letter) */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"La parola giusta è G-A-G. Ecco una copia: tocca la lettera che è cambiata.",
      toks:["G","T","G"], ok:1, en:"The right word is G-A-G. Here's a copy: tap the letter that changed.",
      good:"Giusto! La A è diventata una T.", bad:"No: la A è diventata una T." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il sangue" },
      { k:"p", it:"Nel sangue ci sono i globuli rossi. Sono rotondi e morbidi, e portano l'ossigeno in tutto il corpo.", en:"In the blood there are red blood cells. They're round and soft, and they carry oxygen all around the body." },
      { k:"p", it:"Dentro hanno una proteina speciale: l'emoglobina. La sua ricetta è un gene.", en:"Inside they have a special protein: haemoglobin. Its recipe is a gene." }
    ]},
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Come una falce" },
      { k:"fig", f:"falce" },
      { k:"p", it:"In alcune persone, nel gene dell'emoglobina c'è un errore: una A è diventata una T.", en:"In some people there's a mistake in the haemoglobin gene: an A has become a T." },
      { k:"p", it:"Allora i globuli rossi diventano duri e storti, come una falce. Questa malattia si chiama anemia falciforme.", en:"Then the red blood cells become hard and bent, like a sickle. This illness is called sickle cell disease." }
    ]},
    /* grammar slot; without grammar, the listening question is asked */
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"ascolta", cta:"Continua",
        line:"I globuli rossi portano l'ossigeno.", before:"I globuli rossi portano", after:".", en:"Red blood cells carry oxygen.",
        opts:["l'ossigeno","il sale","la luce"], ok:0,
        good:"Giusto! Hai sentito bene.", bad:"No: portano l'ossigeno.", skipped:"Nessun problema! Era: portano l'ossigeno." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Perché è un problema?" },
      { k:"p", it:"I globuli rossi a falce si bloccano nei piccoli vasi del sangue. Fanno male e portano meno ossigeno.", en:"Sickle-shaped red blood cells get stuck in the small blood vessels. They cause pain and carry less oxygen." },
      { k:"p", it:"Nel mondo tante persone hanno questa malattia, soprattutto in Africa, in India e intorno al Mediterraneo.", en:"Lots of people in the world have this illness, especially in Africa, in India and around the Mediterranean." }
    ]},
    /* question 3 · format A "Indovina il numero" */
    { type:"quiz", q:"numero", cta:"Continua",
      ask:"Quante persone nel mondo hanno l'anemia falciforme?", askEn:"How many people in the world have sickle cell disease?",
      opts:["80.000","8 milioni","800 milioni"], unit:"", ok:1,
      good:"Giusto!", bad:"Quasi!",
      fact:"Quasi otto milioni! E tutto comincia da una sola lettera, in tre miliardi.", factEn:"Almost eight million! And it all starts with one single letter, out of three billion." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un'idea" },
      { k:"p", it:"Un errore di una sola lettera. Se lo troviamo, possiamo correggerlo?", en:"A mistake of one single letter. If we find it, can we correct it?" },
      { k:"p", it:"Per tanti anni è solo un sogno. Poi gli scienziati scoprono delle forbici speciali… dentro i batteri!", en:"For many years it's only a dream. Then scientists discover some special scissors… inside bacteria!" },
      { k:"fox", it:"Forbici nei batteri? Sembra una favola, ma è vero!", en:"Scissors in bacteria? It sounds like a fairy tale, but it's true!" }
    ]},
    /* question 4 · format 4 "Abbina le coppie" */
    { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
      pairs:[ ["l'errore","mistake"], ["il sangue","blood"], ["la malattia","illness"], ["correggere","to correct"] ], order:[1,3,0,2],
      good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Continua…" },
      { k:"p", it:"Queste forbici si chiamano CRISPR. Possono trovare una lettera tra tre miliardi.", en:"These scissors are called CRISPR. They can find one letter among three billion." },
      { k:"p", it:"Ma questa è un'altra storia: la scopri nel prossimo corso!", en:"But that's another story: you'll discover it in the next course!" }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { id:"dna/errore:fact", it:"La cellula a falce", en:"The sickle cell",
    fact:"Nell'anemia falciforme cambia una sola lettera del DNA, e i globuli rossi diventano come una falce.", factEn:"In sickle cell disease one single letter of DNA changes, and the red blood cells become like a sickle." },
  words: [ { it:"l'errore", en:"the mistake" }, { it:"il sangue", en:"the blood" }, { it:"la malattia", en:"the illness" }, { it:"correggere", en:"to correct" } ]
}
};
