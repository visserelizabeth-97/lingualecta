/* ============================================================
   CONTENT — course "Il libro della vita" (How DNA works), 5 short lessons (A1–A2)
   Lessons: Il DNA in un castello · Quattro lettere · La scala a chiocciola · Il libro di ricette · Un errore di stampa
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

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
  ],
  key: "lingualecta:dna:course",   /* where progress is saved: never change it */
  icon: "dnaline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Scienza",
  done: { it:"Congratulazioni! Ora sai come funziona il DNA, dal castello di Miescher alla lettera sbagliata.", en:"Congratulations! Now you know how DNA works, from Miescher's castle to the wrong letter." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Scientist", say:"Scienziata!",
    it:"Camice bianco, penne nel taschino e occhiali da laboratorio: pronta per la scienza!",
    en:"A white lab coat, pens in the pocket and safety goggles: ready for science!",
    aria:"La volpe con il look Scientist: camice bianco, penne nel taschino e occhiali da laboratorio" }
};

/* lesson intros, shown under the title */
const INTRO = {
  castello: ["In questo corso scopri come funziona il DNA: il libro che costruisce il tuo corpo. Oggi un giovane medico trova il DNA in un castello.",
    "In this course you'll find out how DNA works: the book that builds your body. Today a young doctor finds DNA in a castle."],
  lettere: ["Il DNA scrive con solo quattro lettere. Oggi scopri quali sono e come stanno in coppia.",
    "DNA writes with only four letters. Today you'll find out which ones they are and how they pair up."],
  elica: ["Che forma ha il DNA? Oggi segui Rosalind Franklin e la foto più famosa della scienza.",
    "What shape is DNA? Today you follow Rosalind Franklin and the most famous photo in science."],
  ricetta: ["Un gene è come una ricetta. Oggi scopri come la cellula legge il DNA e prepara le proteine.",
    "A gene is like a recipe. Today you'll find out how the cell reads DNA and makes proteins."],
  errore: ["Che cosa succede se una lettera è sbagliata? Oggi scopri come una sola lettera può cambiare il sangue.",
    "What happens if one letter is wrong? Today you'll find out how a single letter can change your blood."]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M9 6.5h6M8 12h8M9 17.5h6" opacity=".7"/></svg>';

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

/* ============================================================
   LESSONS
   Each lesson: meta (its settings), warm (warm-up words), spots (labels on a photo), steps, next (the card for the
   next lesson), disc (what is in the treasure chest).
   ============================================================ */
const LESSONS = {
  /* lesson 1: Il DNA in un castello */
  castello: {
  meta: { id:"castello", n:1, it:"Il DNA in un castello", en:"DNA in a castle", key:"lingualecta:dna:castello:v1",
  hero:"miescher", found:"fiala", kind:"lab", loot:"fiala", nextId:"lettere", addSay:"Aggiunta al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è una piccola bottiglia di vetro…", en:"Look! There's a little glass bottle in the chest…" },
  lab:{ n:13, sym:"Nu" } },
  warm: [
  { it:"il corpo", en:"the body", c:["#3f9a7a","#2a7258","#1f5a45"] },
  { it:"la cellula", en:"the cell", c:["#4f86c6","#2f5f99","#244a78"] },
  { it:"il castello", en:"the castle", c:["#8a6a4a","#6b4f34","#523c27"] },
  { it:"la scoperta", en:"the discovery", c:["#d08a3a","#a8661f","#864f16"] }
],
  spots: [],
  steps: [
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
],
  next: { it:"Quattro lettere", en:"Four letters", img:"../../images/470e322e5a02.avif", pos:"50% 50%", alt:"Una doppia elica rosa e blu che brilla su uno sfondo scuro", credit:"Illustrazione (AI)", url:"",
  qEn:"The whole book of your body is written with just four letters. How?" },
  disc: {
  id:"dna/castello:fact", it:"La nucleina", en:"Nuclein",
  fact:"Nel 1869, nella cucina di un castello, Friedrich Miescher trova il DNA. Lo chiama «nucleina».", factEn:"In 1869, in a castle kitchen, Friedrich Miescher finds DNA. He calls it 'nuclein'."
},
  words: [
  { it:"il corpo", en:"the body" }, { it:"la cellula", en:"the cell" }, { it:"il castello", en:"the castle" }, { it:"la scoperta", en:"the discovery" }
]
  },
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
  next: { it:"La scala a chiocciola", en:"The spiral staircase", img:"../../images/4a5134abd119.avif", pos:"50% 30%", alt:"Una foto in bianco e nero di Rosalind Franklin al microscopio", credit:"MRC Laboratory of Molecular Biology", url:"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg",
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
  next: { it:"Il libro di ricette", en:"The recipe book", img:"../../images/c1b26b89792f.avif", pos:"50% 50%", alt:"Una mano con un contagocce tira fuori un filo rosa e appiccicoso da una fragola schiacciata", credit:"Lexonthewolf", url:"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg",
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
  next: { it:"Un errore di stampa", en:"A misprint", img:"../../images/cfce5591d6c3.avif", pos:"50% 50%", alt:"Una piastra di metallo a forma di base del DNA, con una grande A scritta a mano", credit:"Science Museum, London", url:"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg",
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
  "are":"(-are verbs)", "arrivati":"arrived", "baffi":"whiskers", "bambini":"children", "bambino":"child", "bosco":"wood, forest", "caccia":"hunts",
  "cacciano":"they hunt", "calcio":"football", "cammina":"walks", "camminano":"they walk", "campo":"field", "capodanno":"New Year's Day", "cento":"a hundred",
  "chiuso":"closed", "classe":"class", "com'":"how (com'è = how is)", "criniera":"mane", "curiosi":"curious", "data":"date", "denta":"(wrong form: denti)",
  "dente":"tooth", "dicembre":"December", "diciannove":"nineteen", "diciassette":"seventeen", "diciotto":"eighteen", "dodici":"twelve", "domani":"tomorrow",
  "domenica":"Sunday", "dormire":"to sleep", "dormono":"they sleep", "duemila":"two thousand", "elefanti":"elephants", "euro":"euros", "faccia":"face",
  "febbraio":"February", "femminile":"feminine", "gennaio":"January", "giocatori":"players", "giorni":"days", "giovedì":"Thursday", "giugno":"June", "grotte":"caves",
  "has":"(English: ha)", "have":"(English: hanno)", "ieri":"yesterday", "intelligenti":"clever", "is":"(English: è)", "letto":"bed", "luglio":"July", "luna":"moon",
  "lunedì":"Monday", "lupi":"wolves", "maggio":"May", "mangiare":"to eat", "mangiavano":"they ate, used to eat", "mangio":"I eat", "martedì":"Tuesday", "marzo":"March",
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
  "ventuno":"twenty-one", "vivo":"I live", "vivono":"they live", "zanni":"(wrong form: zanne)", "pizze":"pizzas", "forno":"oven", "porta":"carries (portare)",
  "pomodoro":"tomato", "loro":"them, they", "pomodori":"tomatoes", "gialli":"yellow", "cuoco":"cook", "uomo":"man", "san":"Saint (San Marzano: a town near Naples)",
  "margherita":"Margherita (a name; also a daisy)", "prepara":"makes, prepares (preparare)", "alla":"to the", "mozzarella":"mozzarella", "grazie":"thank you",
  "noi":"we, us", "mette":"puts (mettere = to put)", "gradi":"degrees", "cuoce":"cooks, bakes (cuocere)", "zucchero":"sugar", "case":"houses", "nera":"black",
  "riso":"rice", "me":"me", "nell'":"in the", "abbiamo":"we have", "aggiunta":"added", "aggiunto":"added", "c":"C (a DNA letter)", "completa":"complete! (completare)",
  "corpo":"body", "essere":"to be; being", "g":"G (a DNA letter)", "girano":"turn, twist (girare)", "legge":"reads (leggere)", "leggere":"to read", "lei":"her, she",
  "lungo":"long", "mila":"thousand (in duemila, ventimila)", "mio":"my", "ne":"of them (ne ha ventisei = it has twenty-six of them)", "occhi":"eyes", "pagine":"pages",
  "parlano":"talk, speak (parlare)", "piccolissimo":"tiny", "serve":"is for, is needed (a che cosa serve? = what is it for?)", "spirale":"spiral",
  "t":"T (a DNA letter)", "te":"you (secondo te = in your opinion)", "tuo":"your", "inventato":"invented", "mangiamo":"we eat", "funziona":"it works",
  "cura":"treats, cures", "quello":"that, what", "corregge":"corrects", "forbice":"scissors"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare", "mette":"mettere", "prepara":"preparare",
  "cuoce":"cuocere", "porta":"portare", "parlano":"parlare", "cambia":"cambiare", "legge":"leggere", "leggere":"leggere", "girano":"girare", "serve":"servire"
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
  miescher:{ src:"../../images/066d314705ca.jpg", alt:"Un vecchio ritratto in bianco e nero di Friedrich Miescher, un uomo con la barba e una giacca scura", pos:"50% 22%", cap:"Friedrich Miescher.", credit:"Fotografo sconosciuto · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg" },
  franklin:{ src:"../../images/4a5134abd119.avif", alt:"Una foto in bianco e nero di Rosalind Franklin, una giovane donna con i capelli corti e scuri, che guarda nel microscopio", pos:"50% 30%", cap:"Rosalind Franklin, 1955.", credit:"MRC Laboratory of Molecular Biology", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg" },
  crick:{ src:"../../images/60d1030afee2.avif", alt:"Un disegno a matita di due fili a spirale che girano uno intorno all'altro, con piccole scritte e frecce", pos:"50% 50%", cap:"Il disegno della doppia elica di Francis Crick.", credit:"Wellcome Collection", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:Pencil_sketch_of_the_DNA_double_helix_by_Francis_Crick_Wellcome_L0051225.jpg" },
  fragola:{ src:"../../images/c1b26b89792f.avif", alt:"Una mano con un contagocce tira fuori un filo rosa e appiccicoso da una fragola schiacciata, sopra un colino di metallo", pos:"50% 50%", cap:"Il DNA di una fragola.", credit:"Lexonthewolf", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg" },
  base:{ src:"../../images/cfce5591d6c3.avif", alt:"Una piastra di metallo a forma di base del DNA, con una grande A scritta a mano, dal modello di Watson e Crick del 1953", pos:"50% 50%", cap:"Una «lettera» del modello di Watson e Crick, 1953.", credit:"Science Museum, London / Science and Society Picture Library", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg" },
  elica:{ src:"../../images/470e322e5a02.avif", alt:"Una doppia elica rosa e blu che brilla come il vetro, su uno sfondo scuro con piccoli punti di luce", pos:"50% 50%", cap:"Illustrazione: la doppia elica.", credit:"Illustrazione (AI)", license:"", url:"" },
  batterio:{ src:"../../images/a029546bf65a.jpg", alt:"Un batterio a forma di bastoncino al microscopio elettronico, su un filtro pieno di buchi rotondi", pos:"50% 50%", cap:"Un batterio al microscopio.", credit:"CDC / Evangeline Sowers, Janice Carr · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
/* the four DNA letters and their colours */
const BASEC = { A:"#3f9a5a", T:"#d9534f", C:"#3f7fbf", G:"#e0a03a" };
const PAIR = { A:"T", T:"A", C:"G", G:"C" };
/* ---------- the zoom journey (kept from the old CRISPR episode, rebuilt for the lesson page) ---------- */
ZOOM = [
  { label:"il corpo", labelEn:"the body", art:"body", it:"Il tuo corpo è fatto di pezzi piccolissimi: le cellule. Sono migliaia di miliardi!", en:"Your body is made of tiny pieces called cells. There are thousands of billions of them." },
  { label:"la cellula", labelEn:"the cell", art:"cell", it:"Una cellula è troppo piccola: non la vedi a occhio nudo.", en:"One cell is too small: you can't see it with the naked eye." },
  { label:"il nucleo", labelEn:"the nucleus", art:"nucleus", it:"Al centro della cellula c'è una piccola stanza: il nucleo. È la sala di controllo della cellula.", en:"In the middle of the cell there's a small room, the nucleus. It's the cell's control room." },
  { label:"i cromosomi", labelEn:"the chromosomes", art:"chromosome", it:"Nel nucleo ci sono 46 piccoli pacchetti: i cromosomi. Ognuno è un lungo filo di DNA, arrotolato stretto come un gomitolo di lana.", en:"Inside the nucleus there are 46 small packets, the chromosomes. Each one is a long thread of DNA, wound up tightly, like a ball of wool." },
  { label:"il DNA", labelEn:"DNA", art:"helix", it:"Da vicino, il filo sembra una scala attorcigliata.", en:"Up close, the thread looks like a twisted ladder." },
  { label:"le lettere", labelEn:"the letters", art:"letters", it:"E su ogni gradino ci sono delle lettere.", en:"And on each rung there are letters." }
];
let ZSEEN = 0;
/* the zoom card's own step: Continua becomes "Zoom in +" until the last level */
function zoomHere(){ const st = STEPS[S.step]; return !!(st && st.type==="story" && st.blocks.some(b=>b.k==="fig" && b.f==="zoom")); }
function zoomArt(a){
  const sv = b => `<svg viewBox="0 0 200 160" class="zart" aria-hidden="true">${b}</svg>`;
  if(a==="body") return sv(`<g fill="#5a6b7a" stroke="#5a6b7a" stroke-linecap="round"><circle cx="100" cy="24" r="15" stroke="none"/><path d="M100 50 V96" stroke-width="34"/><path d="M80 52 L66 96 M120 52 L134 96" stroke-width="11"/><path d="M91 104 L88 148 M109 104 L112 148" stroke-width="14"/></g><circle cx="110" cy="72" r="8" fill="none" stroke="#d0603a" stroke-width="3"/>`);
  if(a==="cell") return sv(`<ellipse cx="100" cy="80" rx="84" ry="66" fill="#dcefe2" stroke="#3f9a5a" stroke-width="2.5"/>${[[44,52],[150,60],[60,118],[146,116],[96,34]].map(([x,y],t)=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#f6e3b0" stroke="#d09a2a" stroke-width="1.5" transform="rotate(${t*37} ${x} ${y})"/>`).join("")}<circle cx="104" cy="84" r="30" fill="#dbe6f6" stroke="#3f6fb0" stroke-width="2.5"/><circle cx="104" cy="84" r="30" fill="none" stroke="#d0603a" stroke-width="3" stroke-dasharray="5 5"/>`);
  if(a==="nucleus") return sv(`<circle cx="100" cy="80" r="70" fill="#dbe6f6" stroke="#3f6fb0" stroke-width="2.5"/>${[0,1,2,3,4,5].map(k=>`<path d="M${50+k*17} ${40+k%2*14} q 12 ${22+k*3} -4 ${44-k*2} t 8 ${30-k}" fill="none" stroke="${[BASEC.A,BASEC.G,BASEC.C][k%3]}" stroke-width="3" stroke-linecap="round" opacity=".85"/>`).join("")}<g transform="translate(120 90) rotate(20)"><path d="M-12 -18 L12 18 M12 -18 L-12 18" stroke="#d0603a" stroke-width="7" stroke-linecap="round" fill="none"/></g>`);
  if(a==="chromosome") return sv(`<path d="M62 16 C 96 60, 96 100, 62 144" fill="none" stroke="#d0603a" stroke-width="26" stroke-linecap="round"/><path d="M138 16 C 104 60, 104 100, 138 144" fill="none" stroke="#d0603a" stroke-width="26" stroke-linecap="round"/><circle cx="100" cy="80" r="9" fill="#fffaf2"/>${[30,50,110,130].map(y=>{ const x = y<80 ? 70+(y-30)*.4 : 70+(130-y)*.4; return `<line x1="${x}" y1="${y}" x2="${x+12}" y2="${y}" stroke="#fffaf2" stroke-width="3" opacity=".7"/><line x1="${200-x-12}" y1="${y}" x2="${200-x}" y2="${y}" stroke="#fffaf2" stroke-width="3" opacity=".7"/>`; }).join("")}`);
  if(a==="helix"){ const n = [...Array(13).keys()]; const L = k=>100+44*Math.sin(k*.62), R = k=>100-44*Math.sin(k*.62), Y = k=>12+k*11.3;
    return sv(n.map(k=>{ const p = ["AT","CG","TA","GC"][k%4], m = (L(k)+R(k))/2; return `<line x1="${L(k)}" y1="${Y(k)}" x2="${m}" y2="${Y(k)}" stroke="${BASEC[p[0]]}" stroke-width="5" stroke-linecap="round"/><line x1="${m}" y1="${Y(k)}" x2="${R(k)}" y2="${Y(k)}" stroke="${BASEC[p[1]]}" stroke-width="5" stroke-linecap="round"/>`; }).join("")
      + `<path d="${n.map(k=>`${k?"L":"M"}${L(k).toFixed(1)} ${Y(k).toFixed(1)}`).join(" ")}" fill="none" stroke="#2c2a33" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="${n.map(k=>`${k?"L":"M"}${R(k).toFixed(1)} ${Y(k).toFixed(1)}`).join(" ")}" fill="none" stroke="#2c2a33" stroke-width="4" stroke-linecap="round" opacity=".85"/>`); }
  return sv(["AT","CG","GC","TA"].map((p,k)=>`<g transform="translate(0 ${18+k*36})"><rect x="28" y="0" width="64" height="26" rx="8" fill="${BASEC[p[0]]}"/><rect x="108" y="0" width="64" height="26" rx="8" fill="${BASEC[p[1]]}"/><text x="60" y="18" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">${p[0]}</text><text x="140" y="18" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">${p[1]}</text><line x1="92" y1="13" x2="108" y2="13" stroke="#8a8278" stroke-width="2" stroke-dasharray="3 3"/></g>`).join(""));
}
function zoomInner(){
  const z = ZOOM[ZI], n = ZOOM.length;
  return `<div class="zhead"><div><div class="zk">Esplora · zoom</div><h2 class="zt">Viaggio dentro il corpo</h2></div><button class="chip" onclick="zoomEn(this)" aria-pressed="false">EN</button></div>
    <div class="zpic">${zoomArt(z.art)}<span class="zsc">${ZI+1}/${n}</span></div>
    <div class="ztext" aria-live="polite">
      <p class="zl"><b>${esc(z.label)}</b> <span>${esc(z.labelEn)}</span></p>
      <p class="zit" data-say="${esc(z.it)}">${words(z.it)}</p>
      <p class="en">${esc(z.en)}</p>
    </div>`;
}
function zoomEn(b){ const sec = b.closest("section"); const on = sec.classList.toggle("show-en"); b.setAttribute("aria-pressed", on); b.classList.toggle("on", on); try{ SFX.tap(); }catch(e){} }
function zoomGo(k){
  k = Math.max(0, Math.min(ZOOM.length-1, k));
  if(k===ZI) return;
  ZI = k; ZSEEN = Math.max(ZSEEN, k);
  const el = document.getElementById("zoomFig"); if(!el) return;
  const en = el.closest("section") && el.closest("section").classList.contains("show-en");
  el.innerHTML = zoomInner();
  try{ SFX.tap(); }catch(e){}
  if(S.sound) say(ZOOM[ZI].it);
  try{ updateChrome(); }catch(e){}
  try{ const y = el.getBoundingClientRect().top + scrollY - document.getElementById("top").offsetHeight - 8; scrollTo({ top:y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }catch(e){}
}
/* ---------- the base-pair game: fill in the other side of the ladder ---------- */
const BP = { strand:"ATGCTA", got:[], checked:false };
function bpInner(){
  const s = BP.strand.split(""), want = s.map(c=>PAIR[c]), at = BP.got.length, full = at===s.length, right = full && BP.got.every((c,k)=>c===want[k]);
  return `<div class="zk">Gioca con il DNA</div>
    <h2 class="zt" data-say="Completa la scala: quale lettera va dall'altra parte?">${words("Completa la scala: quale lettera va dall'altra parte?")}</h2>
    <p class="en" style="display:block;color:var(--muted)">Complete the ladder: which letter goes on the other side? A with T, C with G.</p>
    <div class="bpl">${s.map((c,k)=>{ const g = BP.got[k], st = BP.checked && g ? (g===want[k]?"ok":"no") : "";
      return `<div class="bpr"><span class="bpb" style="background:${BASEC[c]}">${c}</span><span class="bpbond"></span><button class="bpb slot ${g?"":"empty"} ${k===at?"act":""} ${st}" ${g?`style="background:${BASEC[g]}"`:""} onclick="bpClear(${k})" aria-label="${g?`${k+1}: ${g}`:`${k+1}: ?`}">${g||"?"}</button></div>`; }).join("")}</div>
    <div class="bpk">${["A","T","C","G"].map(c=>`<button class="bpkey" style="background:${BASEC[c]}" onclick="bpTap('${c}')" ${full?"disabled":""}>${c}</button>`).join("")}</div>
    ${full ? (right ? `<div class="qfb good"><b>Perfetto!</b> Un lato della scala ti dice com'è l'altro lato. <i>One side of the ladder tells you what the other side looks like.</i></div>`
      : `<div class="qfb bad"><b>Quasi!</b> A con T, C con G. <button class="bpagain" onclick="bpReset()">Riprova</button></div>`) : ""}`;
}
function bpDraw(){ const el = document.getElementById("bpFig"); if(el) el.innerHTML = bpInner(); }
function bpTap(c){ if(BP.got.length>=BP.strand.length) return; BP.got.push(c); BP.checked = BP.got.length===BP.strand.length; try{ SFX.pick(); }catch(e){} if(BP.checked){ const ok = BP.got.every((x,k)=>x===PAIR[BP.strand[k]]); try{ ok ? SFX.reveal() : SFX.tap(); }catch(e){} if(ok) say("Perfetto!"); } bpDraw(); }
function bpClear(k){ if(k>=BP.got.length) return; BP.got = BP.got.slice(0,k); BP.checked = false; bpDraw(); }
function bpReset(){ BP.got = []; BP.checked = false; bpDraw(); }
function zoomLabel(){ return 'Zoom in <span aria-hidden="true">+</span>'; }

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  zoom: ()=>`<div class="fig zoomfig" id="zoomFig">${zoomInner()}</div>`,
  bp: ()=>`<div class="fig zoomfig" id="bpFig">${bpInner()}</div>`,
  /* lesson 1: the castle kitchen in Tübingen, a laboratory */
  castello: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un castello su una collina e, dentro, una vecchia cucina con le volte di pietra, un tavolo con bottiglie di vetro e un microscopio.">
    <defs><linearGradient id="csSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0ee"/><stop offset="1" stop-color="#eef3f6"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#csSky)"/>
    <path d="M0 170 Q100 120 200 140 T400 130 V220 H0Z" fill="#9db58a"/>
    <g transform="translate(36 52)" fill="#cbbfae" stroke="#9a8b77" stroke-width="1.4">
      <rect x="0" y="30" width="120" height="70"/><rect x="-6" y="10" width="28" height="90"/><rect x="98" y="10" width="28" height="90"/>
      <path d="M-6 10 h6 v-6 h5 v6 h6 v-6 h5 v6 h6 v-6 h0" fill="none"/><path d="M98 10 h6 v-6 h5 v6 h6 v-6 h5 v6 h6 v-6" fill="none"/>
      <path d="M-10 10 L8 -14 L26 10Z M94 10 L112 -14 L130 10Z" fill="#a8432a" stroke="#86331f"/>
      <rect x="50" y="66" width="20" height="34" rx="10" fill="#6b4f34"/>
      <g fill="#5a6b7a" stroke="none"><rect x="4" y="30" width="8" height="12" rx="4"/><rect x="108" y="30" width="8" height="12" rx="4"/><rect x="30" y="44" width="10" height="12" rx="5"/><rect x="80" y="44" width="10" height="12" rx="5"/></g>
    </g>
    <path d="M168 118 L222 92" stroke="#6b5444" stroke-width="1.5" stroke-dasharray="4 4"/>
    <g transform="translate(222 28)">
      <rect x="0" y="0" width="160" height="150" rx="14" fill="#f3e8d6" stroke="#b9a586" stroke-width="2"/>
      <path d="M10 70 Q45 20 80 70 Q115 20 150 70" fill="none" stroke="#b9a586" stroke-width="3"/>
      <rect x="16" y="104" width="128" height="8" rx="2" fill="#8a6a4a"/><path d="M26 112 v28 M134 112 v28" stroke="#6b4f34" stroke-width="4"/>
      <g><path d="M34 104 v-18 h8 v18z" fill="#dbeef3" stroke="#7aa6b5"/><path d="M34 98 h8 v6 h-8z" fill="#f1e3a6"/>
        <path d="M54 104 q-8 -2 -8 -12 q0 -8 8 -10 q8 2 8 10 q0 10 -8 12z" fill="#dbeef3" stroke="#7aa6b5"/><path d="M54 76 v6" stroke="#7aa6b5" stroke-width="3"/>
        <path d="M72 104 v-24 h6 v24z" fill="#dbeef3" stroke="#7aa6b5"/><path d="M72 94 h6 v10 h-6z" fill="#e7b8b0"/></g>
      <g transform="translate(108 64)" fill="#3d3a44"><rect x="-4" y="36" width="26" height="4" rx="2"/><path d="M6 36 v-8 h4 v8z"/><path d="M2 28 L14 4 l5 2 L8 30z"/><rect x="12" y="0" width="7" height="8" rx="2" transform="rotate(25 15 4)"/><path d="M0 20 h10" stroke="#3d3a44" stroke-width="3"/></g>
      <text x="80" y="140" text-anchor="middle" font-size="11" fill="#6b5444" font-style="italic">la cucina-laboratorio</text>
    </g>
  </svg><div class="cap">Il castello di Tubinga e la sua vecchia cucina.</div></div>`,
  /* lesson 2: a straight ladder with letter pairs */
  scala: ()=>`<div class="fig venice"><svg viewBox="0 0 400 170" role="img" aria-label="Disegno: una scala dritta con due lati; su ogni gradino due lettere, A con T e C con G.">
    <rect width="400" height="170" rx="14" fill="#f4f1ea"/>
    <path d="M40 46 H360 M40 124 H360" stroke="#2c2a33" stroke-width="6" stroke-linecap="round"/>
    ${["AT","CG","TA","GC","AT","GC"].map((p,k)=>{ const x = 70 + k*52; return `<rect x="${x-14}" y="50" width="28" height="34" rx="6" fill="${BASEC[p[0]]}"/><rect x="${x-14}" y="86" width="28" height="34" rx="6" fill="${BASEC[p[1]]}"/><text x="${x}" y="73" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">${p[0]}</text><text x="${x}" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">${p[1]}</text>`; }).join("")}
    <text x="200" y="154" text-anchor="middle" font-size="12" fill="#6b6259" font-style="italic">A con T · C con G</text>
  </svg><div class="cap">Ogni gradino: una coppia di lettere.</div></div>`,
  /* lesson 3: what Photo 51 looks like (a drawing, not the photo) */
  foto51: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno di com'è la Foto 51: un cerchio chiaro con al centro una grande X fatta di macchie scure, una sopra l'altra.">
    <rect width="400" height="230" rx="14" fill="#1d1c22"/>
    <defs><radialGradient id="f51" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8e3d8"/><stop offset=".75" stop-color="#bfb8aa"/><stop offset="1" stop-color="#8f897d"/></radialGradient></defs>
    <circle cx="200" cy="115" r="96" fill="url(#f51)"/>
    <g fill="#2a2830" opacity=".8">
      ${[...Array(9).keys()].map(k=>{ const d = (k+1)*8.5; return `<ellipse cx="${200-d*.55}" cy="${115-d}" rx="6" ry="2.6"/><ellipse cx="${200+d*.55}" cy="${115-d}" rx="6" ry="2.6"/><ellipse cx="${200-d*.55}" cy="${115+d}" rx="6" ry="2.6"/><ellipse cx="${200+d*.55}" cy="${115+d}" rx="6" ry="2.6"/>`; }).join("")}
      <ellipse cx="200" cy="30" rx="22" ry="5"/><ellipse cx="200" cy="200" rx="22" ry="5"/>
    </g>
    <circle cx="200" cy="115" r="6" fill="#fff"/>
    <text x="200" y="222" text-anchor="middle" font-size="11" fill="#bfb8aa" font-style="italic">come la Foto 51, 1952</text>
  </svg><div class="cap">Com'è la Foto 51: una grande X.</div></div>`,
  /* lesson 3: the double helix as a spiral staircase */
  elica: ()=>{ const n = [...Array(15).keys()]; const L = k=>200+70*Math.sin(k*.55), R = k=>200-70*Math.sin(k*.55), X = k=>40+k*23;
    return `<div class="fig venice"><svg viewBox="0 0 400 170" role="img" aria-label="Disegno: la doppia elica, due lati che girano insieme come una scala a chiocciola, con le coppie di lettere come gradini.">
    <rect width="400" height="170" rx="14" fill="#f1f4f8"/>
    <g transform="translate(0 -115) rotate(0)">${n.map(k=>{ const p = ["AT","CG","TA","GC"][k%4], y1 = L(k)*.6+85, y2 = R(k)*.6+85, m=(y1+y2)/2; return `<line x1="${X(k)}" y1="${y1}" x2="${X(k)}" y2="${m}" stroke="${BASEC[p[0]]}" stroke-width="7" stroke-linecap="round"/><line x1="${X(k)}" y1="${m}" x2="${X(k)}" y2="${y2}" stroke="${BASEC[p[1]]}" stroke-width="7" stroke-linecap="round"/>`; }).join("")}
    <path d="${n.map(k=>`${k?"L":"M"}${X(k)} ${(L(k)*.6+85).toFixed(1)}`).join(" ")}" fill="none" stroke="#2c2a33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${n.map(k=>`${k?"L":"M"}${X(k)} ${(R(k)*.6+85).toFixed(1)}`).join(" ")}" fill="none" stroke="#6b6773" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg><div class="cap">La doppia elica: una scala a chiocciola.</div></div>`; },
  /* lesson 4: a gene as a recipe card */
  ricetta: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un libro di cucina aperto; su una pagina una ricetta scritta con le lettere A, T, C e G, e accanto una proteina come un filo piegato.">
    <rect width="400" height="200" rx="14" fill="#f7efe2"/>
    <g transform="translate(40 26)">
      <path d="M0 8 Q80 -6 160 8 V150 Q80 136 0 150Z" fill="#fffaf0" stroke="#cbb88f" stroke-width="1.6"/>
      <path d="M160 8 Q240 -6 320 8 V150 Q240 136 160 150Z" fill="#fffaf0" stroke="#cbb88f" stroke-width="1.6"/>
      <path d="M160 8 V150" stroke="#cbb88f" stroke-width="2"/>
      <text x="80" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#7a4d29">Ricetta n. 1</text>
      ${["ATG","GCT","TAC","CGA","TGA"].map((w,r)=>`<g transform="translate(26 ${50+r*18})">${w.split("").map((c,k)=>`<rect x="${k*16}" y="0" width="14" height="14" rx="3" fill="${BASEC[c]}"/><text x="${k*16+7}" y="11" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${c}</text>`).join("")}<path d="M56 7 H104" stroke="#cbb88f" stroke-width="2" stroke-dasharray="3 4"/></g>`).join("")}
      <path d="M190 110 C200 60 230 120 250 80 S290 50 296 96 C300 120 270 130 256 116" fill="none" stroke="#3f7fbf" stroke-width="9" stroke-linecap="round"/>
      <g fill="#e0a03a"><circle cx="190" cy="110" r="6"/><circle cx="256" cy="116" r="6"/></g>
      <text x="240" y="40" text-anchor="middle" font-size="12" fill="#5a4b40" font-style="italic">la proteina</text>
    </g>
  </svg><div class="cap">Un gene è una ricetta per una proteina.</div></div>`,
  /* lesson 5: round red blood cells and sickle cells */
  falce: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: a sinistra globuli rossi rotondi e morbidi; a destra globuli rossi duri e storti, a forma di falce.">
    <rect width="400" height="190" rx="14" fill="#fbeeee"/>
    <defs><radialGradient id="rbc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b3261e"/><stop offset=".45" stop-color="#e0574c"/><stop offset="1" stop-color="#c2352b"/></radialGradient></defs>
    ${[[60,62],[110,96],[64,128],[150,52],[150,140]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="24" ry="22" fill="url(#rbc)"/><ellipse cx="${x}" cy="${y}" rx="10" ry="9" fill="#a82a22" opacity=".45"/>`).join("")}
    <path d="M200 20 V170" stroke="#d6b3b0" stroke-width="2" stroke-dasharray="5 6"/>
    ${[[260,60,-20],[320,100,30],[262,132,10],[340,46,-40],[335,150,-10]].map(([x,y,r])=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-28 6 Q0 -30 28 6 Q0 -12 -28 6Z" fill="#b3261e" stroke="#86190f" stroke-width="1.2"/>`).join("")}
    <g font-size="12" fill="#6b3a36" font-style="italic"><text x="100" y="182" text-anchor="middle">rotondi e morbidi</text><text x="300" y="182" text-anchor="middle">duri, a falce</text></g>
  </svg><div class="cap">Globuli rossi normali e globuli rossi a falce.</div></div>`,
  /* DNA 1: a hand under a magnifying glass, made of tiny cells */
  mano: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una mano aperta e una lente d'ingrandimento; dentro la lente la pelle è fatta di tante piccole cellule, come un mosaico.">
    <defs><linearGradient id="fmBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efe4"/><stop offset="1" stop-color="#efe3d0"/></linearGradient>
    <clipPath id="fmLens"><circle cx="262" cy="104" r="62"/></clipPath></defs>
    <rect width="400" height="230" rx="14" fill="url(#fmBg)"/>
    <g fill="#f1c7a3" stroke="#c9946c" stroke-width="2" stroke-linejoin="round">
      <path d="M96 222 C92 186 74 168 62 142 C54 126 66 116 78 126 L104 152 L98 68 C97 56 114 54 116 66 L124 120 L126 46 C126 33 144 33 145 46 L148 118 L156 52 C158 40 175 42 174 55 L170 124 L184 76 C188 64 204 68 201 81 L188 150 C184 182 172 204 170 222Z"/>
    </g>
    <path d="M118 176 q24 8 48 -2" fill="none" stroke="#c9946c" stroke-width="1.6" opacity=".6"/>
    <g clip-path="url(#fmLens)">
      <rect x="196" y="38" width="132" height="132" fill="#f7d8c0"/>
      ${Array.from({length:7},(_,r)=>Array.from({length:7},(_,c)=>{ const x=200+c*20+(r%2)*10, y=44+r*18; return `<path d="M${x} ${y} l9 -5 l9 5 v10 l-9 5 l-9 -5z" fill="#f3c2a2" stroke="#d99a76" stroke-width="1.4"/><circle cx="${x+9}" cy="${y+5}" r="2.6" fill="#b9705a"/>`; }).join("")).join("")}
    </g>
    <circle cx="262" cy="104" r="62" fill="none" stroke="#3d3a44" stroke-width="9"/>
    <circle cx="262" cy="104" r="62" fill="none" stroke="#fff" stroke-width="2" opacity=".5" stroke-dasharray="40 300" transform="rotate(-140 262 104)"/>
    <path d="M306 150 L356 206" stroke="#3d3a44" stroke-width="14" stroke-linecap="round"/><path d="M306 150 L356 206" stroke="#6b5444" stroke-width="8" stroke-linecap="round"/>
    <path d="M178 112 L204 104" stroke="#8a8278" stroke-width="1.5" stroke-dasharray="3 4"/>
    <text x="262" y="196" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">tante cellule piccolissime</text>
  </svg><div class="cap">La tua mano, da molto vicino.</div></div>`,
  /* DNA 2: the Italian alphabet against the four DNA letters */
  alfabeti: ()=>{ const it = "ABCDEFGHILMNOPQRSTUVZ".split(""); return `<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: in alto le ventuno lettere dell'alfabeto italiano, piccole e grigie; in basso solo quattro lettere grandi e colorate: A, T, C e G.">
    <rect width="400" height="220" rx="14" fill="#f4f1ea"/>
    <text x="20" y="28" font-size="12" fill="#6b6259" font-style="italic">l'italiano: 21 lettere</text>
    ${it.map((ch,k)=>{ const x = 20 + (k%11)*33, y = 38 + Math.floor(k/11)*34; return `<rect x="${x}" y="${y}" width="28" height="28" rx="6" fill="#fff" stroke="#d8cfbf"/><text x="${x+14}" y="${y+19}" text-anchor="middle" font-size="13" font-weight="700" fill="#8a8278">${ch}</text>`; }).join("")}
    <text x="20" y="132" font-size="12" fill="#6b6259" font-style="italic">il DNA: 4 lettere</text>
    ${[["A","#3f9a5a"],["T","#d9534f"],["C","#3f7fbf"],["G","#e0a03a"]].map(([ch,c],k)=>`<rect x="${40+k*86}" y="142" width="62" height="62" rx="14" fill="${c}"/><text x="${71+k*86}" y="184" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">${ch}</text>`).join("")}
  </svg><div class="cap">Ventuno lettere contro quattro.</div></div>`; },
  /* DNA 3: London 1952, an X-ray camera pointed at a tiny DNA sample */
  raggix: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: Londra di notte con il Big Ben; in un laboratorio una macchina manda raggi X su un piccolo campione di DNA, e dietro c'è una pellicola fotografica.">
    <rect width="400" height="220" rx="14" fill="#1e2433"/>
    <g fill="#2c3448"><rect x="0" y="120" width="400" height="100"/></g>
    <g fill="#3a4560"><rect x="18" y="70" width="18" height="60"/><path d="M14 70 L27 46 L40 70Z"/><rect x="22" y="80" width="10" height="10" fill="#f4e3a1"/>
      <rect x="44" y="96" width="40" height="34"/><rect x="88" y="86" width="30" height="44"/></g>
    <circle cx="27" cy="85" r="4" fill="#f4e3a1"/>
    <circle cx="340" cy="38" r="14" fill="#f4e3a1" opacity=".85"/>
    <g transform="translate(140 96)">
      <rect x="0" y="16" width="70" height="44" rx="8" fill="#7d8aa6"/><rect x="66" y="30" width="22" height="16" rx="3" fill="#5c6884"/>
      <path d="M88 38 L178 38" stroke="#bfe3ff" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M88 38 L178 22 M88 38 L178 54" stroke="#bfe3ff" stroke-width="1.6" stroke-dasharray="4 5" opacity=".7"/>
      <circle cx="128" cy="38" r="5" fill="#e0a03a"/><path d="M128 43 v22" stroke="#8a8278" stroke-width="2"/>
      <rect x="178" y="6" width="14" height="64" rx="2" fill="#e8e2d4"/>
      <path d="M181 22 l8 10 M189 22 l-8 10 M181 44 l8 10 M189 44 l-8 10" stroke="#2a2830" stroke-width="1.6"/>
      <rect x="10" y="60" width="50" height="6" rx="2" fill="#5c6884"/>
    </g>
    <g font-size="11" fill="#c9d3e6" font-style="italic"><text x="268" y="180" text-anchor="middle">raggi X → DNA → pellicola</text></g>
  </svg><div class="cap">Londra, 1952: fotografare il DNA con i raggi X.</div></div>`,
  /* DNA 5: two copies of a page, one letter different */
  copia: ()=>{ const line = "ATGGAGCTCAAGTTC"; const bad = 5;
    const page = (x, err) => `<g transform="translate(${x} 24)"><rect width="160" height="170" rx="8" fill="#fffaf0" stroke="#d8c9a8" stroke-width="1.6"/>${[0,1,2,3,4,5].map(r=>`<g transform="translate(12 ${18+r*24})">${line.split("").map((ch,k)=>{ const wrong = err && r===2 && k===bad; return `<text x="${k*9.2}" y="0" font-size="11" font-family="ui-monospace,monospace" font-weight="700" fill="${wrong?"#c0392b":"#6b6259"}">${wrong?"T":ch}</text>`; }).join("")}</g>`).join("")}${err?`<circle cx="${12+bad*9.2+3.5}" cy="${18+2*24-4}" r="9" fill="none" stroke="#c0392b" stroke-width="2"/>`:""}<text x="80" y="160" text-anchor="middle" font-size="11" fill="#8a7656" font-style="italic">${err?"la copia":"l'originale"}</text></g>`;
    return `<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: due pagine di lettere del DNA una accanto all'altra, l'originale e la copia; nella copia una sola lettera è diversa ed è cerchiata in rosso.">
    <rect width="400" height="220" rx="14" fill="#f4f1ea"/>${page(24,false)}${page(216,true)}
    <path d="M190 108 h20" stroke="#8a8278" stroke-width="2.5"/><path d="M206 102 l6 6 -6 6" fill="none" stroke="#8a8278" stroke-width="2.5"/>
  </svg><div class="cap">Una copia quasi perfetta: una lettera è cambiata.</div></div>`; }
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"castello": {"words": [["il corpo", "the body"], ["la cellula", "the cell"], ["il castello", "the castle"], ["la scoperta", "the discovery"], ["il nucleo", "the nucleus"], ["il filo", "the thread"], ["l'ospedale", "the hospital"], ["lungo", "long"]], "sents": [{"it": "Il laboratorio è nella cucina di un castello.", "en": "The laboratory is in the kitchen of a castle.", "gap": "castello", "opts": ["castello", "ospedale", "negozio"]}, {"it": "Il DNA è un filo lunghissimo.", "en": "DNA is a very long thread.", "gap": "filo", "opts": ["filo", "libro", "castello"]}, {"it": "Il nucleo è al centro della cellula.", "en": "The nucleus is in the middle of the cell.", "gap": "cellula", "opts": ["cellula", "mano", "cucina"]}, {"it": "Miescher vuole studiare le cellule.", "en": "Miescher wants to study cells.", "gap": "studiare", "opts": ["studiare", "mangiare", "vendere"]}], "order": [{"it": "Il DNA è nel nucleo.", "en": "DNA is in the nucleus."}, {"it": "Miescher trova una sostanza nuova.", "en": "Miescher finds a new substance.", "trap": "trovano"}], "gram": [{"a": "", "b": "cellula è piccolissima.", "ok": "La", "choices": ["Il", "La"], "en": "The cell is tiny.", "why": "Cellula is feminine: la."}, {"a": "", "b": "nucleo è al centro.", "ok": "Il", "choices": ["Il", "La"], "en": "The nucleus is in the middle.", "why": "Nucleo is masculine: il."}, {"a": "Nel corpo ci sono tante", "b": ".", "ok": "cellule", "choices": ["cellula", "cellule"], "en": "There are lots of cells in the body.", "why": "Many: cellula → cellule."}, {"a": "Miescher", "b": "le bende all'ospedale.", "ok": "prende", "choices": ["prende", "prendono"], "en": "Miescher takes the bandages at the hospital.", "why": "One person: prende."}], "photo": {"tessere": [{"p": "miescher", "opts": ["un medico svizzero", "un re", "un pizzaiolo"], "ok": 0, "fact": "È Friedrich Miescher, il medico che ha trovato il DNA.", "en": "It's Friedrich Miescher, the doctor who found DNA."}], "quale": [{"ask": "Friedrich Miescher", "photos": ["franklin", "miescher", "batterio"], "ok": 1}], "tocca": []}}, "lettere": {"words": [["la lettera", "the letter"], ["la coppia", "the pair"], ["il libro", "the book"], ["il miliardo", "the billion"], ["la scala", "the ladder"], ["il gradino", "the rung, the step"], ["la copia", "the copy"], ["leggere", "to read"]], "sents": [{"it": "Il DNA ha solo quattro lettere.", "en": "DNA has only four letters.", "gap": "lettere", "opts": ["lettere", "pagine", "parole"]}, {"it": "La A va sempre con la T.", "en": "A always goes with T.", "gap": "sempre", "opts": ["sempre", "mai", "poco"]}, {"it": "Su ogni gradino ci sono due lettere.", "en": "On each rung there are two letters.", "gap": "gradino", "opts": ["gradino", "libro", "nucleo"]}, {"it": "C'è una copia in ogni cellula.", "en": "There's a copy in every cell.", "gap": "copia", "opts": ["copia", "coppia", "scala"]}], "order": [{"it": "La C va con la G.", "en": "C goes with G."}, {"it": "Il DNA è come una scala.", "en": "DNA is like a ladder.", "trap": "sono"}], "gram": [{"a": "Il DNA ha quattro", "b": ".", "ok": "lettere", "choices": ["lettera", "lettere"], "en": "DNA has four letters.", "why": "Many: lettera → lettere."}, {"a": "", "b": "libro ha un milione di pagine.", "ok": "Il", "choices": ["Il", "La"], "en": "The book has a million pages.", "why": "Libro is masculine: il."}, {"a": "Il tuo DNA ha tre", "b": "di lettere.", "ok": "miliardi", "choices": ["miliardo", "miliardi"], "en": "Your DNA has three billion letters.", "why": "Three: miliardi."}, {"a": "La cellula", "b": "tutto il libro.", "ok": "copia", "choices": ["copia", "copiano"], "en": "The cell copies the whole book.", "why": "One cell: copia."}]}, "elica": {"words": [["la scala", "the staircase"], ["la foto", "the photo"], ["la forma", "the shape"], ["la scienziata", "the scientist (woman)"], ["il disegno", "the drawing"], ["la matita", "the pencil"], ["il modello", "the model"], ["girare", "to turn, to twist"]], "sents": [{"it": "Franklin usa i raggi X per fotografare il DNA.", "en": "Franklin uses X-rays to photograph DNA.", "gap": "fotografare", "opts": ["fotografare", "mangiare", "vendere"]}, {"it": "Crick fa un disegno a matita.", "en": "Crick makes a pencil drawing.", "gap": "matita", "opts": ["matita", "pizza", "bottiglia"]}, {"it": "Il DNA gira come una scala a chiocciola.", "en": "DNA twists like a spiral staircase.", "gap": "scala", "opts": ["scala", "porta", "strada"]}, {"it": "I due lati si aprono come una cerniera.", "en": "The two sides open like a zip.", "gap": "cerniera", "opts": ["cerniera", "finestra", "forchetta"]}], "order": [{"it": "La Foto 51 è famosa.", "en": "Photo 51 is famous."}, {"it": "Il DNA ha due lati.", "en": "DNA has two sides.", "trap": "hanno"}], "gram": [{"a": "", "b": "foto è del 1952.", "ok": "La", "choices": ["Il", "La"], "en": "The photo is from 1952.", "why": "Foto is feminine: la foto."}, {"a": "Watson e Crick", "b": "un modello.", "ok": "costruiscono", "choices": ["costruisce", "costruiscono"], "en": "Watson and Crick build a model.", "why": "Two people: costruiscono."}, {"a": "Il DNA ha due", "b": ".", "ok": "lati", "choices": ["lato", "lati"], "en": "DNA has two sides.", "why": "Two: lato → lati."}, {"a": "Rosalind Franklin", "b": "una scienziata inglese.", "ok": "è", "choices": ["è", "sono"], "en": "Rosalind Franklin is an English scientist.", "why": "One person: è."}], "photo": {"tessere": [{"p": "crick", "opts": ["un disegno a matita", "una mappa", "una ricetta"], "ok": 0, "fact": "È il disegno a matita della doppia elica di Francis Crick.", "en": "It's Francis Crick's pencil drawing of the double helix."}], "quale": [{"ask": "Rosalind Franklin", "photos": ["miescher", "fragola", "franklin"], "ok": 2}], "tocca": []}}, "ricetta": {"words": [["la ricetta", "the recipe"], ["il gene", "the gene"], ["la proteina", "the protein"], ["simile", "similar"], ["il muscolo", "the muscle"], ["i capelli", "hair"], ["gli occhi", "the eyes"], ["uguale", "the same"]], "sents": [{"it": "Ogni ricetta si chiama gene.", "en": "Each recipe is called a gene.", "gap": "gene", "opts": ["gene", "libro", "pezzo"]}, {"it": "Le proteine muovono i muscoli.", "en": "Proteins move the muscles.", "gap": "muscoli", "opts": ["muscoli", "libri", "castelli"]}, {"it": "Il 99,9% del DNA è uguale.", "en": "99.9% of DNA is the same.", "gap": "uguale", "opts": ["uguale", "rosso", "lungo"]}, {"it": "Il DNA c'è anche in una fragola.", "en": "DNA is in a strawberry too.", "gap": "fragola", "opts": ["fragola", "bottiglia", "finestra"]}], "order": [{"it": "Un gene è una ricetta.", "en": "A gene is a recipe."}, {"it": "La cellula legge il gene.", "en": "The cell reads the gene.", "trap": "leggono"}], "gram": [{"a": "Tu hai circa ventimila", "b": ".", "ok": "geni", "choices": ["gene", "geni"], "en": "You have about twenty thousand genes.", "why": "Many: gene → geni."}, {"a": "", "b": "proteine fanno quasi tutto.", "ok": "Le", "choices": ["Le", "I"], "en": "Proteins do almost everything.", "why": "Proteine is feminine plural: le."}, {"a": "Le proteine", "b": "l'ossigeno.", "ok": "portano", "choices": ["porta", "portano"], "en": "Proteins carry oxygen.", "why": "Many: portano."}, {"a": "La cellula", "b": "il gene tre lettere alla volta.", "ok": "legge", "choices": ["legge", "leggono"], "en": "The cell reads the gene three letters at a time.", "why": "One cell: legge."}], "photo": {"tessere": [{"p": "fragola", "opts": ["il DNA di una fragola", "un gelato", "la pasta fresca"], "ok": 0, "fact": "È il DNA di una fragola: un filo rosa e appiccicoso.", "en": "It's a strawberry's DNA: a pink, sticky thread."}], "quale": [], "tocca": []}}, "errore": {"words": [["l'errore", "the mistake"], ["il sangue", "the blood"], ["la malattia", "the illness"], ["correggere", "to correct"], ["l'ossigeno", "oxygen"], ["la falce", "the sickle"], ["le forbici", "the scissors"], ["rotondo", "round"]], "sents": [{"it": "A volte la cellula sbaglia una lettera.", "en": "Sometimes the cell gets a letter wrong.", "gap": "lettera", "opts": ["lettera", "pizza", "scala"]}, {"it": "I globuli rossi portano l'ossigeno.", "en": "Red blood cells carry oxygen.", "gap": "ossigeno", "opts": ["ossigeno", "sale", "pane"]}, {"it": "I globuli rossi diventano come una falce.", "en": "The red blood cells become like a sickle.", "gap": "falce", "opts": ["falce", "pizza", "porta"]}, {"it": "Possiamo correggere l'errore?", "en": "Can we correct the mistake?", "gap": "correggere", "opts": ["correggere", "mangiare", "cantare"]}], "order": [{"it": "Una lettera cambia tutto.", "en": "One letter changes everything."}, {"it": "I globuli rossi sono rotondi.", "en": "Red blood cells are round.", "trap": "è"}], "gram": [{"a": "", "b": "sangue è rosso.", "ok": "Il", "choices": ["Il", "La"], "en": "Blood is red.", "why": "Sangue is masculine: il."}, {"a": "", "b": "malattia si chiama anemia falciforme.", "ok": "La", "choices": ["Il", "La"], "en": "The illness is called sickle cell disease.", "why": "Malattia is feminine: la."}, {"a": "I globuli rossi", "b": "l'ossigeno.", "ok": "portano", "choices": ["porta", "portano"], "en": "Red blood cells carry oxygen.", "why": "Many: portano."}, {"a": "Gli scienziati", "b": "delle forbici speciali.", "ok": "scoprono", "choices": ["scopre", "scoprono"], "en": "Scientists discover some special scissors.", "why": "Many: scoprono."}]}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"slC\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#e4e9ec\"/></linearGradient><linearGradient id=\"slL\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9f7fb\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#9fd6e6\" stop-opacity=\".55\"/></linearGradient>", "b": "", "c": "<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"url(#slC)\"/><path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"none\" stroke=\"#c9d2d8\" stroke-width=\".8\"/><path d=\"M40 77 L50 96 L60 77 Q55 76 50 76 Q45 76 40 77Z\" fill=\"#5f8fc7\"/><path d=\"M44 78 L50 86 L56 78\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.6\"/><path d=\"M50 96 V112\" stroke=\"#c9d2d8\" stroke-width=\"1\"/><path d=\"M36 78 L50 104 M64 78 L50 104\" fill=\"none\" stroke=\"#cdd6dc\" stroke-width=\"1.4\"/><path d=\"M36 78 L44 92 L40 96 L30 84Z M64 78 L56 92 L60 96 L70 84Z\" fill=\"#f4f7f8\" stroke=\"#cdd6dc\" stroke-width=\".8\"/><g fill=\"#9aa8b2\"><circle cx=\"53.5\" cy=\"101\" r=\"1.2\"/><circle cx=\"53.5\" cy=\"108\" r=\"1.2\"/></g><rect x=\"64\" y=\"96\" width=\"14\" height=\"11\" rx=\"2\" fill=\"#f1f4f6\" stroke=\"#cdd6dc\" stroke-width=\".8\"/><path d=\"M67 97 V90\" stroke=\"#2f6fb8\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M71 97 V89\" stroke=\"#d9534f\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M75 97 V91\" stroke=\"#2f8f6a\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"98\" width=\"13\" height=\"9\" rx=\"1.5\" fill=\"#2f8f6a\"/><path d=\"M26 101 h9 M26 104 h6\" stroke=\"#fff\" stroke-width=\"1\"/><g fill=\"none\" stroke=\"#000\" stroke-opacity=\".07\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M14 96 Q18 104 17 112\"/><path d=\"M86 96 Q82 104 83 112\"/></g>", "h": "<path d=\"M18 27 Q50 19 82 27 L82 31.5 Q50 23.5 18 31.5Z\" fill=\"#2f8f6a\"/><path d=\"M27 22 Q38 18 49 22 Q50 30 45 33 Q38 35 31 33 Q26 30 27 22Z\" fill=\"url(#slL)\" stroke=\"#1f6a4e\" stroke-width=\"2\"/><path d=\"M51 22 Q62 18 73 22 Q74 30 69 33 Q62 35 55 33 Q50 30 51 22Z\" fill=\"url(#slL)\" stroke=\"#1f6a4e\" stroke-width=\"2\"/><path d=\"M48.5 24 Q50 23 51.5 24\" stroke=\"#1f6a4e\" stroke-width=\"2\" fill=\"none\"/><path d=\"M31 23.5 q3 -2 6 -1.5 M55 23.5 q3 -2 6 -1.5\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" },
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.avif" }
];

/* ============================================================
   FACT NOTES (for reviewers)
   - Friedrich Miescher (Swiss, 1844–1895) came to Tübingen in 1868 and worked in Felix Hoppe-Seyler's laboratory in the old
     kitchen of Tübingen castle (Schloss Hohentübingen). He used pus from hospital bandages (white blood cells) and in 1869 isolated
     a new substance from the cell nuclei, which he called "nuclein" (Dahm, Hum Genet 2008; University of Tübingen).
   - DNA was shown to carry genetic information only from the 1940s–50s (Avery 1944, Hershey–Chase 1952): "more than seventy years".
   - The DNA in one human cell is about 2 m long when unrolled; humans have 46 chromosomes; ~3 billion base pairs (haploid genome);
     reading one letter per second takes ~95 years. A cell copies its DNA in a few hours (S phase).
   - Base pairing A–T, C–G. The Italian alphabet has 21 letters, English 26.
   - Photo 51: taken in May 1952 by Rosalind Franklin and her PhD student Raymond Gosling at King's College London. Maurice Wilkins
     showed it to James Watson in January 1953 without Franklin's knowledge. Watson and Crick published the double helix in Nature,
     25 April 1953; Crick's pencil sketch is in the Wellcome Collection. Franklin died in April 1958 aged 37; the 1962 Nobel Prize in
     Physiology or Medicine went to Watson, Crick and Wilkins (the prize is not given after death).
   - About 20,000 protein-coding genes; codons are three letters; ATG is the start codon. Any two people share about 99.9% of their
     DNA; humans and chimpanzees about 98–99%. DNA can be extracted from strawberries with salt, washing-up liquid and alcohol.
   - Sickle cell disease: one letter change in the haemoglobin (HBB) gene, GAG → GTG (A → T); red blood cells become stiff and
     sickle-shaped, block small vessels, cause pain and carry less oxygen. About 7.7 million people lived with it in 2021 (GBD 2021),
     mostly in sub-Saharan Africa, India and around the Mediterranean.
   - The zoom journey and the base-pair game come from the old CRISPR course (chapter "Il libro della vita"), rebuilt for this page.
   The Italian should be checked by a native speaker before wider release.
   ============================================================ */

startCourse();
