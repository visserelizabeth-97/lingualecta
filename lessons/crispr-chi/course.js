/* ============================================================
   CONTENT — course "CRISPR: chi decide?" (CRISPR 2), 5 short lessons (A1–A2)
   Lessons: Il maiale che non si ammala · Le zanzare di Terni · Il ritorno del metalupo · Due gemelle in Cina · Chi decide?
   Facts: see the notes at the end of this file.
   This file is only this course: its lessons, words, photos and drawings.
   How a lesson works is in lessons/shared/ (see lessons/README.md).
   ============================================================ */

const COURSE = {
  title: "CRISPR: chi decide?",
  en: "CRISPR 2: who decides?",
  chest: "crispr",
  lessons: [
    { id:"maiali", it:"Il maiale che non si ammala", en:"The pig that doesn't get ill", min:6, ready:true },
    { id:"zanzare", it:"Le zanzare di Terni", en:"The mosquitoes of Terni", min:6, ready:true },
    { id:"lupi", it:"Il ritorno del metalupo", en:"The return of the dire wolf", min:6, ready:true },
    { id:"gemelle", it:"Due gemelle in Cina", en:"Twin girls in China", min:6, ready:true },
    { id:"decide", it:"Chi decide?", en:"Who decides?", min:6, ready:true }
  ],
  key: "lingualecta:crispr-chi:course",   /* where progress is saved: never change it */
  icon: "ccline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Scienza · CRISPR 2",
  done: { it:"Congratulazioni! Ora conosci i fatti e le domande di CRISPR, e puoi decidere anche tu.", en:"Congratulations! Now you know the facts and the questions around CRISPR, and you can decide too." },
  /* the new fox look at the end of the course (drawn in LOOK_ART) */
  look: { name:"Doctor", say:"Dottoressa!",
    it:"Camice verde, cuffia e stetoscopio: pronta per il reparto!",
    en:"Green scrubs, a cap and a stethoscope: ready for the ward!",
    aria:"La volpe con il look Doctor: camice verde da ospedale, cuffia e stetoscopio" }
};

/* lesson intros, shown under the title */
const INTRO = {
  maiali: ["In questo corso scopri le domande di CRISPR: che cosa possiamo fare, e chi lo decide? Oggi conosci un maiale che non si ammala.",
    "In this course you'll explore the questions around CRISPR: what can we do, and who decides? Today you meet a pig that doesn't get ill."],
  zanzare: ["Oggi andiamo a Terni, in Umbria: in un laboratorio ci sono zanzare con un gene che si copia da solo.",
    "Today we go to Terni, in Umbria: in a lab there are mosquitoes with a gene that copies itself."],
  lupi: ["Un animale scomparso può tornare? Oggi incontri tre cuccioli bianchi del Texas.",
    "Can an extinct animal come back? Today you meet three white pups from Texas."],
  gemelle: ["Oggi scopri la storia più discussa di CRISPR: due bambine con il DNA cambiato.",
    "Today you discover the most debated story in CRISPR: two baby girls with changed DNA."],
  decide: ["Ultima lezione: è sicuro? È giusto? Chi paga? Oggi decidi anche tu.",
    "Last lesson: is it safe? Is it fair? Who pays? Today you decide too."]
};

/* the small drawing on the warm-up cards */
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" opacity=".55"/></svg>';

/* the grammar steps' own examples, in the words of this course (passed to lessons/shared/ll-grammar.js as "own") */
const PG = {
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
  /* lesson 1: Il maiale che non si ammala */
  maiali: {
  meta: { id:"maiali", n:1, it:"Il maiale che non si ammala", en:"The pig that doesn't get ill", key:"lingualecta:crispr-chi:maiali:v1",
  hero:"maiale", found:"maialino", kind:"lab", loot:"maialino", nextId:"zanzare", addSay:"Aggiunto al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è un maialino… con una porta chiusa per i virus!", en:"Look! There's a piglet in the chest… with a door shut to viruses!" },
  lab:{ n:25, sym:"Pr" } },
  warm: [
  { it:"il maiale", en:"the pig", c:["#d9819a","#b8607b","#934a61"] },
  { it:"la fattoria", en:"the farm", c:["#6f9a4a","#527a35","#3e5e28"] },
  { it:"ammalarsi", en:"to get ill", c:["#c0503a","#94392a","#742d21"] },
  { it:"la porta", en:"the door", c:["#a0724a","#7d5636","#5f4128"] }
],
  spots: [],
  steps: [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Una fattoria" },
      { k:"fig", f:"fattoria" },
      { k:"p", it:"Benvenuto nel secondo corso su CRISPR! Ora sai che cosa può fare CRISPR. Ma che cosa deve fare? E chi lo decide? Cominciamo da una fattoria.", en:"Welcome to the second CRISPR course! Now you know what CRISPR can do. But what should it do? And who decides? Let's start on a farm." },
      { k:"p", it:"In molte fattorie del mondo c'è un virus che fa ammalare i maiali. Si chiama PRRS.", en:"On many farms around the world there's a virus that makes pigs ill. It's called PRRS." },
      { k:"p", it:"I maiali hanno la febbre e respirano male, e tanti maialini muoiono. Non c'è una medicina.", en:"The pigs get a fever and can't breathe well, and lots of piglets die. There's no medicine." }
  ]},
  /* question 1 · format H "Scopri la foto" */
  { type:"quiz", q:"tessere", cta:"Continua", p:"maiale", title:"Chi è?", opts:["Un maialino","Una pecora","Un cane"], ok:0,
    fact:"È un maialino: il protagonista di questa lezione!", factEn:"It's a piglet: the star of this lesson!" },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"La porta del virus" },
      { k:"fig", f:"porta" },
      { k:"p", it:"Il virus entra nelle cellule del maiale da una porta: una proteina che si chiama CD163.", en:"The virus gets into the pig's cells through a door: a protein called CD163." },
      { k:"p", it:"Gli scienziati del Roslin Institute, in Scozia, hanno un'idea: con CRISPR tolgono un piccolo pezzo della porta.", en:"Scientists at the Roslin Institute, in Scotland, have an idea: with CRISPR they remove a small piece of the door." }
  ]},
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
    fallback:{ type:"quiz", q:"completa", cta:"Continua",
      before:"Il virus entra nelle cellule da una", after:".", en:"The virus gets into the cells through a …",
      opts:["porta","finestra","strada"], ok:0,
      good:"Giusto! Da una porta.", bad:"No: da una porta!", say:"Il virus entra nelle cellule da una porta.", sayEn:"The virus gets into the cells through a door." } },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Un maiale protetto" },
      { k:"p", it:"Senza quel pezzo, la porta è chiusa per il virus. Il maiale sta bene e non si ammala.", en:"Without that piece, the door is closed to the virus. The pig is fine and doesn't get ill." },
      { k:"p", it:"Il maiale non ha geni nuovi: ha solo un piccolo pezzo di DNA in meno.", en:"The pig has no new genes: it just has a small piece of DNA less." }
  ]},
  /* question 3 · format A "Numero" */
  { type:"quiz", q:"numero", cta:"Continua", ask:"In che anno l'agenzia americana FDA dice sì a questi maiali?", askEn:"In which year does the American agency FDA say yes to these pigs?",
    opts:["1995","2012","2025"], unit:"", ok:2, good:"Giusto!", bad:"Quasi!",
    fact:"Nel 2025! Ad aprile la FDA dice che la modifica è sicura e funziona.", factEn:"In 2025! In April the FDA says the change is safe and works." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Sì o no?" },
      { k:"p", it:"Con questi maiali servono meno medicine, e gli animali soffrono meno.", en:"With these pigs fewer medicines are needed, and the animals suffer less." },
      { k:"p", it:"Ma alcune persone non sono d'accordo. «Non voglio mangiare un animale modificato», dicono. E tu, che cosa pensi?", en:"But some people don't agree. 'I don't want to eat a modified animal,' they say. And what do you think?" }
  ]},
  /* question 4 · format 4 "Abbina" */
  { type:"quiz", q:"abbina", cta:"Continua", title:"Le parole di oggi",
    pairs:[ ["il maiale","pig"], ["la fattoria","farm"], ["la febbre","fever"], ["la porta","door"] ], order:[2,0,3,1],
    good:"Perfetto! Quattro coppie su quattro.", goodEn:"Perfect! Four pairs out of four." },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dalla fattoria al laboratorio" },
      { k:"p", it:"I maiali restano nella fattoria. Ma se una modifica può uscire e viaggiare da sola?", en:"The pigs stay on the farm. But what if a change can get out and travel on its own?" },
      { k:"p", it:"Nella prossima lezione andiamo in Umbria, in un laboratorio pieno di zanzare.", en:"In the next lesson we go to Umbria, to a lab full of mosquitoes." }
  ]},
  { type:"end" }
],
  next: { it:"Le zanzare di Terni", en:"The mosquitoes of Terni", img:"../../images/ph-mosquito.avif", pos:"50% 50%", alt:"Una zanzara della malaria, molto da vicino", credit:"CDC / James D. Gathany", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg",
  qEn:"A lab in Umbria, a gene that copies itself, and a disease that kills half a million people a year." },
  disc: { id:"crispr-chi/maiali:fact", it:"Il maiale senza PRRS", en:"The PRRS-proof pig",
  fact:"Togliendo un pezzo della proteina CD163, il virus PRRS non entra più nelle cellule del maiale. La FDA dice sì nel 2025.", factEn:"By removing a piece of the CD163 protein, the PRRS virus can no longer get into the pig's cells. The FDA said yes in 2025." },
  words: [ { it:"il maiale", en:"the pig" }, { it:"la fattoria", en:"the farm" }, { it:"ammalarsi", en:"to get ill" }, { it:"la porta", en:"the door" } ]
  },
zanzare: {
  meta: { id:"zanzare", n:2, it:"Le zanzare di Terni", en:"The mosquitoes of Terni", key:"lingualecta:crispr-chi:zanzare:v1",
    hero:"zanzara", found:"zanzara", kind:"lab", loot:"zanzara", addSay:"Aggiunta al tuo laboratorio!", nextId:"lupi",
    endFox:{ it:"Guarda! Nello scrigno c'è una zanzara… ma è chiusa in una gabbia!", en:"Look! There's a mosquito in the chest… but it's shut in a cage!" },
    lab:{ n:26, sym:"Gd" } },
  warm: [
    { it:"la zanzara", en:"the mosquito", c:["#4a5a6b","#36434f","#28323b"] },
    { it:"la gabbia", en:"the cage", c:["#8a8278","#6b645c","#504b45"] },
    { it:"la malattia", en:"the disease", c:["#c0503a","#94392a","#742d21"] },
    { it:"scomparire", en:"to disappear", c:["#6a52a3","#523e82","#3d2e61"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Terni, Umbria" },
      { k:"fig", f:"gabbie" },
      { k:"p", it:"Nella prima lezione la modifica resta nella fattoria. Oggi conosci una modifica che può viaggiare da sola.", en:"In the first lesson the change stays on the farm. Today you meet a change that can travel on its own." },
      { k:"p", it:"A Terni, in Umbria, c'è un laboratorio speciale. Dentro ci sono grandi gabbie piene di zanzare africane.", en:"In Terni, in Umbria, there's a special lab. Inside there are big cages full of African mosquitoes." },
      { k:"p", it:"Queste zanzare portano la malaria, una malattia che uccide più di mezzo milione di persone ogni anno, soprattutto bambini in Africa.", en:"These mosquitoes carry malaria, a disease that kills more than half a million people every year, mostly children in Africa." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Le zanzare di Terni sono libere e volano in città.", en:"The Terni mosquitoes are free and fly around town.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Restano chiuse nelle gabbie del laboratorio. E in Italia queste zanzare africane non possono vivere.", factEn:"They stay shut in the lab's cages. And these African mosquitoes can't survive in Italy." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una regola rotta" },
      { k:"fig", f:"driveIx" },
      { k:"p", it:"Di solito un genitore passa un gene solo alla metà dei figli.", en:"Usually a parent passes a gene on to only half of its young." },
      { k:"p", it:"Ma gli scienziati costruiscono un «gene drive»: un gene che si copia da solo. Così passa a quasi tutti i figli!", en:"But scientists build a 'gene drive': a gene that copies itself. That way it passes to almost all the young!" }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Il gene drive è un gene che si copia da", after:".", en:"A gene drive is a gene that copies …",
        opts:["solo","sale","sole"], ok:0,
        good:"Giusto! Si copia da solo.", bad:"No: da solo!", say:"Il gene drive è un gene che si copia da solo.", sayEn:"A gene drive is a gene that copies itself." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Niente uova" },
      { k:"p", it:"Il gene drive di Terni cambia un gene che si chiama doublesex. Le femmine con il gene cambiato non fanno più uova.", en:"The Terni gene drive changes a gene called doublesex. Females with the changed gene can no longer lay eggs." },
      { k:"p", it:"In meno di un anno, nelle grandi gabbie, le zanzare scompaiono tutte.", en:"In less than a year, in the big cages, the mosquitoes all disappear." },
      { k:"p", it:"Ma attenzione: nel mondo non ci sono solo queste zanzare.", en:"But careful: these aren't the only mosquitoes in the world." }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Quante specie di zanzare ci sono nel mondo?", askEn:"How many species of mosquito are there in the world?",
      min:0, max:5000, step:100, start:500, truth:3500, near:500, per:500, unit:"specie", legend:"= 500 specie", pre:"circa ", aria:"Quante specie di zanzare?",
      fact:"Circa 3.500! Ma solo una quarantina portano la malaria.", factEn:"About 3,500! But only about forty carry malaria." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una scelta difficile" },
      { k:"p", it:"Il gene drive può salvare tanti bambini. Ma una volta fuori, non si può fermare.", en:"A gene drive could save lots of children. But once it's out, it can't be stopped." },
      { k:"p", it:"E gli uccelli e i pesci che mangiano le zanzare? Per ora le zanzare restano nelle gabbie di Terni.", en:"And what about the birds and fish that eat mosquitoes? For now the mosquitoes stay in the Terni cages." }
    ]},
    /* question 4 · format 6 "Ascolta e scegli" (listening) */
    { type:"quiz", q:"ascolta", cta:"Continua",
      line:"Le zanzare restano nelle gabbie.", before:"Le zanzare restano nelle", after:".", en:"The mosquitoes stay in the cages.",
      opts:["gabbie","case","scuole"], ok:0,
      good:"Giusto! Hai sentito bene.", bad:"No: nelle gabbie.", skipped:"Nessun problema! Era: le zanzare restano nelle gabbie." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dall'insetto al lupo" },
      { k:"p", it:"Far sparire un animale fa paura. E far tornare un animale che non c'è più?", en:"Making an animal disappear is frightening. And bringing back an animal that's gone?" },
      { k:"p", it:"Nella prossima lezione incontri un lupo di diecimila anni fa.", en:"In the next lesson you meet a wolf from ten thousand years ago." }
    ]},
    { type:"end" }
  ],
  next: { it:"Il ritorno del metalupo", en:"The return of the dire wolf", img:"../../images/ig-direwolf-restoration.avif", pos:"50% 50%", alt:"Un disegno di un metalupo che cammina", credit:"Erwin S. Christman", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg",
    qEn:"Three white pups in Texas, twenty changes in fourteen genes, and a big question: is it really a dire wolf?" },
  disc: { id:"crispr-chi/zanzare:fact", it:"Il gene drive", en:"The gene drive",
    fact:"Un gene drive si copia da solo e passa a quasi tutti i figli. A Terni, nelle gabbie, fa sparire le zanzare della malaria in meno di un anno.", factEn:"A gene drive copies itself and passes to almost all the young. In Terni, in cages, it wipes out malaria mosquitoes in less than a year." },
  words: [ { it:"la zanzara", en:"the mosquito" }, { it:"la gabbia", en:"the cage" }, { it:"la malattia", en:"the disease" }, { it:"scomparire", en:"to disappear" } ]
},
lupi: {
  meta: { id:"lupi", n:3, it:"Il ritorno del metalupo", en:"The return of the dire wolf", key:"lingualecta:crispr-chi:lupi:v1",
    hero:"direwolf", found:"lupo", kind:"lab", loot:"lupo", addSay:"Aggiunto al tuo laboratorio!", nextId:"gemelle",
    endFox:{ it:"Guarda! Nello scrigno c'è un cucciolo bianco… è un lupo o un metalupo?", en:"Look! There's a white pup in the chest… is it a wolf or a dire wolf?" },
    lab:{ n:27, sym:"Dw" } },
  warm: [
    { it:"il lupo", en:"the wolf", c:["#6b7480","#4f5762","#3b4149"] },
    { it:"il cucciolo", en:"the pup, the puppy", c:["#c9a06a","#a37e4c","#7f6138"] },
    { it:"bianco", en:"white", c:["#9aa6b2","#7a8692","#5e6873"] },
    { it:"tornare", en:"to come back", c:["#3f7fbf","#2a5f99","#214a78"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Texas, aprile 2025" },
      { k:"photo", f:"skullwall" },
      { k:"p", it:"Le zanzare di Terni possono sparire. Oggi succede il contrario: un animale scomparso torna… forse.", en:"The Terni mosquitoes can disappear. Today the opposite happens: an extinct animal comes back… maybe." },
      { k:"p", it:"Il metalupo vive in America fino a circa diecimila anni fa. Poi scompare. Ti ricordi? Lo hai incontrato nel corso sull'era glaciale.", en:"The dire wolf lived in America until about ten thousand years ago. Then it disappeared. Remember? You met it in the Ice Age course." },
      { k:"p", it:"Nell'aprile 2025 un'azienda del Texas, Colossal, presenta tre cuccioli bianchi: Romolo, Remo e Khaleesi. «Sono metalupi!», dice.", en:"In April 2025 a company from Texas, Colossal, presents three white pups: Romulus, Remus and Khaleesi. 'They're dire wolves!' it says." }
    ]},
    /* question 1 · format I "Quale foto?" */
    { type:"quiz", q:"foto", cta:"Continua", ask:"Qual è il metalupo, come lo immaginano gli scienziati?", askEn:"Which is the dire wolf, as scientists imagine it?",
      photos:["direwolf","lion","mammut"], ok:0,
      fact:"Questo! Un lupo grande e forte, con la testa larga.", factEn:"This one! A big, strong wolf with a wide head." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Venti modifiche" },
      { k:"p", it:"Gli scienziati leggono il DNA di due metalupi antichi: un dente e un pezzo di cranio.", en:"The scientists read the DNA of two ancient dire wolves: a tooth and a piece of skull." },
      { k:"p", it:"Poi prendono le cellule di un lupo grigio e con CRISPR fanno venti modifiche in quattordici geni.", en:"Then they take cells from a grey wolf and with CRISPR make twenty changes in fourteen genes." },
      { k:"p", it:"Tre cagnoline fanno da mamme. Romolo e Remo nascono il primo ottobre 2024.", en:"Three dogs act as mothers. Romulus and Remus are born on 1 October 2024." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Con CRISPR gli scienziati fanno venti", after:".", en:"With CRISPR the scientists make twenty …",
        opts:["modifiche","cuccioli","denti"], ok:0,
        good:"Giusto! Venti modifiche.", bad:"No: venti modifiche!", say:"Con CRISPR gli scienziati fanno venti modifiche.", sayEn:"With CRISPR the scientists make twenty changes." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Lupo o metalupo?" },
      { k:"p", it:"I cuccioli sono grandi, forti e bianchi. Ma molti scienziati dicono: «Sono lupi grigi modificati, non veri metalupi».", en:"The pups are big, strong and white. But many scientists say: 'They're modified grey wolves, not real dire wolves.'" },
      { k:"p", it:"Hanno venti modifiche, ma tutto il resto del loro DNA è di lupo grigio.", en:"They have twenty changes, but all the rest of their DNA is grey wolf." }
    ]},
    /* question 3 · format B "Chi è più grande?" */
    { type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più grande: un metalupo o un lupo grigio?", askEn:"Which is bigger: a dire wolf or a grey wolf?",
      a:{ it:"il metalupo", en:"the dire wolf", size:"circa 60 chili", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M10 52 q4 -16 20 -18 l34 -2 q8 -10 14 -10 l6 -8 2 9 q8 4 6 12 l-10 2 -4 10 v18 h-6 l-2 -14 -24 2 -2 12 h-6 l-2 -14 q-12 4 -18 -2z" fill="#8a8f96"/></svg>' },
      b:{ it:"il lupo grigio", en:"the grey wolf", size:"circa 40 chili", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><g transform="translate(50 50) scale(.75) translate(-50 -46)"><path d="M10 52 q4 -16 20 -18 l34 -2 q8 -10 14 -10 l6 -8 2 9 q8 4 6 12 l-10 2 -4 10 v18 h-6 l-2 -14 -24 2 -2 12 h-6 l-2 -14 q-12 4 -18 -2z" fill="#b3b8be"/></g></svg>' },
      ok:0, fact:"Il metalupo! Era più pesante e aveva la testa più larga e i denti più forti.", factEn:"The dire wolf! It was heavier and had a wider head and stronger teeth." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Perché?" },
      { k:"p", it:"Colossal dice: «Così impariamo a salvare gli animali in pericolo», come il lupo rosso, che oggi è quasi scomparso.", en:"Colossal says: 'This way we learn to save endangered animals,' like the red wolf, which today has almost disappeared." },
      { k:"p", it:"Altri chiedono: «È giusto spendere tanti soldi per un animale che non c'è più?»", en:"Others ask: 'Is it right to spend so much money on an animal that no longer exists?'" }
    ]},
    /* question 4 · format 7 "Tocca la parola" */
    { type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «pups».", toks:["Colossal","presenta","tre","cuccioli","bianchi."], ok:3,
      en:"Colossal presents three white pups.", good:"Giusto! Cuccioli = pups.", bad:"No: cuccioli = pups." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dagli animali alle persone" },
      { k:"p", it:"Maiali, zanzare, lupi. E le persone? Si può cambiare il DNA di un bambino prima che nasca?", en:"Pigs, mosquitoes, wolves. And people? Can you change a baby's DNA before it's born?" },
      { k:"p", it:"Nella prossima lezione: una storia vera, e molto discussa.", en:"In the next lesson: a true story, and a much-debated one." }
    ]},
    { type:"end" }
  ],
  next: { it:"Due gemelle in Cina", en:"Twin girls in China", img:"../../images/cc-embrione.svg", pos:"50% 50%", alt:"Disegno: un embrione di poche cellule", credit:"", url:"",
    qEn:"Hong Kong, 2018: a scientist announces the first babies with edited DNA, and the world says no." },
  disc: { id:"crispr-chi/lupi:fact", it:"Il metalupo di Colossal", en:"Colossal's dire wolf",
    fact:"Nel 2025 Colossal presenta tre lupi grigi con venti modifiche in quattordici geni, per renderli simili al metalupo.", factEn:"In 2025 Colossal presents three grey wolves with twenty changes in fourteen genes, to make them like the dire wolf." },
  words: [ { it:"il lupo", en:"the wolf" }, { it:"il cucciolo", en:"the pup" }, { it:"bianco", en:"white" }, { it:"tornare", en:"to come back" } ]
},
gemelle: {
  meta: { id:"gemelle", n:4, it:"Due gemelle in Cina", en:"Twin girls in China", key:"lingualecta:crispr-chi:gemelle:v1",
    hero:"embrione", found:"embrione", kind:"lab", loot:"embrione", addSay:"Aggiunta al tuo laboratorio!", nextId:"decide",
    endFox:{ it:"Nello scrigno c'è una linea rossa: è il confine che He Jiankui ha superato.", en:"In the chest there's a red line: it's the boundary He Jiankui crossed." },
    lab:{ n:28, sym:"Em" } },
  warm: [
    { it:"l'embrione", en:"the embryo", c:["#d07a9a","#a8587a","#86455f"] },
    { it:"le gemelle", en:"the twin girls", c:["#e0a03a","#b47d1d","#8f6214"] },
    { it:"la prigione", en:"the prison", c:["#5e6873","#47505a","#353c44"] },
    { it:"nascere", en:"to be born", c:["#4f9a5a","#2f7240","#245a32"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Hong Kong, novembre 2018" },
      { k:"fig", f:"congresso" },
      { k:"p", it:"Finora abbiamo parlato di animali. Oggi parliamo di persone: è la storia più discussa di CRISPR.", en:"So far we've talked about animals. Today we talk about people: it's the most debated story in CRISPR." },
      { k:"p", it:"Nel novembre 2018 a Hong Kong c'è un grande congresso di scienziati.", en:"In November 2018 there's a big conference of scientists in Hong Kong." },
      { k:"p", it:"Uno scienziato cinese, He Jiankui, fa un annuncio: «Sono nate due gemelle. Ho cambiato il loro DNA con CRISPR».", en:"A Chinese scientist, He Jiankui, makes an announcement: 'Twin girls have been born. I changed their DNA with CRISPR.'" }
    ]},
    /* question 1 · format 1 "Scegli la risposta" */
    { type:"quiz", q:"scegli", cta:"Continua", ask:"Che cosa annuncia He Jiankui?", askEn:"What does He Jiankui announce?",
      opts:[ { it:"Due gemelle con il DNA cambiato", en:"Twin girls with changed DNA" }, { it:"Una medicina contro la malaria", en:"A medicine against malaria" }, { it:"Un maiale che non si ammala", en:"A pig that doesn't get ill" } ], ok:0,
      good:"Giusto!", bad:"Quasi!", fact:"Due gemelle: sono le prime persone nate con il DNA cambiato da CRISPR.", factEn:"Twin girls: the first people born with DNA changed by CRISPR." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il gene CCR5" },
      { k:"fig", f:"embrione" },
      { k:"p", it:"He ha cambiato il DNA degli embrioni, quando erano solo poche cellule.", en:"He changed the embryos' DNA when they were only a few cells." },
      { k:"p", it:"Vuole chiudere una porta, il gene CCR5, per proteggere le bambine dal virus HIV. Il loro papà ha l'HIV.", en:"He wants to close a door, the CCR5 gene, to protect the girls from the HIV virus. Their dad has HIV." }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"He Jiankui cambia il DNA di due", after:".", en:"He Jiankui changes the DNA of two …",
        opts:["gemelle","maiali","zanzare"], ok:0,
        good:"Giusto! Due gemelle.", bad:"No: due gemelle!", say:"He Jiankui cambia il DNA di due gemelle.", sayEn:"He Jiankui changes the DNA of two twin girls." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una linea rossa" },
      { k:"p", it:"Il mondo è scioccato. Una modifica negli embrioni passa anche ai figli dei figli, per sempre.", en:"The world is shocked. A change in embryos also passes to the children's children, for ever." },
      { k:"p", it:"E nessuno sa se è sicura. Le bambine non erano malate, e oggi ci sono altri modi per proteggersi dall'HIV.", en:"And no one knows if it's safe. The girls weren't ill, and today there are other ways to protect yourself from HIV." }
    ]},
    /* question 3 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something very small is talking.",
      clues:[ "All'inizio sono solo poche cellule.", "Dopo nove mesi divento un bambino.", "Se cambi il mio DNA, cambi anche i miei figli." ],
      cluesEn:[ "At the start I'm just a few cells.", "After nine months I become a baby.", "If you change my DNA, you change my children too." ],
      opts:["un globulo rosso","un embrione","un virus"], ok:1, tag:"Bravissimo!",
      solved:"Sono un embrione: il primo inizio di ogni persona.", solvedEn:"I'm an embryo: the very beginning of every person." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Il processo" },
      { k:"p", it:"Nel dicembre 2019 un tribunale cinese condanna He Jiankui a tre anni di prigione.", en:"In December 2019 a Chinese court sentences He Jiankui to three years in prison." },
      { k:"p", it:"Esce nell'aprile 2022. Le bambine, dice lui, stanno bene. Ma nessuno può controllare.", en:"He comes out in April 2022. The girls, he says, are fine. But no one can check." }
    ]},
    /* question 4 · format 9 "Scrivi la parola" */
    { type:"quiz", q:"scrivi", cta:"Continua", before:"He Jiankui va in prigione per tre", after:".", word:"anni",
      en:"He Jiankui goes to prison for three years.", say:"He Jiankui va in prigione per tre anni.", sayEn:"He Jiankui goes to prison for three years." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"E adesso, chi decide?" },
      { k:"p", it:"Gli scienziati, i governi o i cittadini? Chi decide che cosa si può fare con CRISPR?", en:"Scientists, governments or citizens? Who decides what can be done with CRISPR?" },
      { k:"p", it:"Nell'ultima lezione tocca a te.", en:"In the last lesson it's your turn." }
    ]},
    { type:"end" }
  ],
  next: { it:"Chi decide?", en:"Who decides?", img:"../../images/2c742f916d27.avif", pos:"50% 40%", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", credit:"Raffaello, pubblico dominio", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    qEn:"Is it safe? Is it fair? Who pays? Three questions, the rules around the world, and your own answer." },
  disc: { id:"crispr-chi/gemelle:fact", it:"La linea rossa", en:"The red line",
    fact:"Nel 2018 He Jiankui cambia il DNA di due embrioni. Una modifica negli embrioni passa ai figli dei figli: per questo molti paesi la vietano.", factEn:"In 2018 He Jiankui changed the DNA of two embryos. A change in embryos passes to the children's children: that's why many countries ban it." },
  words: [ { it:"l'embrione", en:"the embryo" }, { it:"le gemelle", en:"the twin girls" }, { it:"la prigione", en:"the prison" }, { it:"nascere", en:"to be born" } ]
},
decide: {
  meta: { id:"decide", n:5, it:"Chi decide?", en:"Who decides?", key:"lingualecta:crispr-chi:decide:v1", last:true,
    hero:"atene", found:"regole", kind:"lab", loot:"regole", addSay:"Aggiunte al tuo laboratorio!",
    endFox:{ it:"Nello scrigno c'è una bilancia: da una parte i rischi, dall'altra le speranze.", en:"In the chest there's a pair of scales: risks on one side, hopes on the other." },
    lab:{ n:29, sym:"Rg" } },
  warm: [
    { it:"decidere", en:"to decide", c:["#3f6fa3","#2a5079","#203e5e"] },
    { it:"la regola", en:"the rule", c:["#8a5aa6","#6a4382","#503263"] },
    { it:"giusto", en:"right, fair", c:["#4f9a5a","#2f7240","#245a32"] },
    { it:"vietare", en:"to ban", c:["#c0503a","#94392a","#742d21"] }
  ],
  spots: [],
  steps: [
    { type:"hero", cta:"Inizia" },
    { type:"warmup", cta:"Continua" },
    { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Tocca a te" },
      { k:"fig", f:"bilancia" },
      { k:"p", it:"Ultima lezione! Hai visto maiali, zanzare, lupi e bambini. Oggi non c'è una sola risposta giusta.", en:"Last lesson! You've seen pigs, mosquitoes, wolves and babies. Today there's no single right answer." },
      { k:"p", it:"CRISPR è uno strumento potente. È come un coltello: può servire per cucinare o per fare male.", en:"CRISPR is a powerful tool. It's like a knife: it can be used to cook or to hurt." },
      { k:"p", it:"Per questo i paesi fanno delle regole. Ma ogni paese ha le sue.", en:"That's why countries make rules. But every country has its own." }
    ]},
    /* question 1 · format E "La volpe chiede" (fox chat) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[ { fox:{ it:"In Italia si può cambiare il DNA di un embrione per far nascere un bambino?", en:"In Italy, can you change an embryo's DNA to have a baby?" },
                opts:[ { it:"No, la legge lo vieta.", en:"No, the law bans it.", ok:true }, { it:"Sì, basta pagare.", en:"Yes, you just have to pay." } ] },
              { fox:{ it:"E una medicina come quella di Victoria, che cambia le cellule del sangue?", en:"And a medicine like Victoria's, which changes blood cells?" },
                opts:[ { it:"Sì: in Europa è approvata dal 2024.", en:"Yes: in Europe it has been approved since 2024.", ok:true }, { it:"No, CRISPR è sempre vietato.", en:"No, CRISPR is always banned." } ] } ],
      end:{ it:"Esatto! Le regole dipendono da che cosa cambi: le cellule di un malato, o un embrione.", en:"Exactly! The rules depend on what you change: a patient's cells, or an embryo." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tre domande" },
      { k:"p", it:"Gli esperti fanno spesso tre domande. È sicuro? È giusto? E chi paga?", en:"Experts often ask three questions. Is it safe? Is it fair? And who pays?" },
      { k:"p", it:"Una cura che costa due milioni di dollari, per esempio, è giusta se solo i ricchi possono averla?", en:"A cure that costs two million dollars, for example: is it fair if only rich people can have it?" }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"completa", cta:"Continua",
        before:"Gli esperti chiedono: è sicuro? È giusto? E chi", after:"?", en:"Experts ask: is it safe? Is it fair? And who …?",
        opts:["paga","mangia","dorme"], ok:0,
        good:"Giusto! Chi paga?", bad:"No: chi paga?", say:"Gli esperti chiedono: è sicuro? È giusto? E chi paga?", sayEn:"Experts ask: is it safe? Is it fair? And who pays?" } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le regole nel mondo" },
      { k:"p", it:"Molti paesi vietano di cambiare il DNA degli embrioni per far nascere un bambino. Anche l'Italia lo vieta.", en:"Many countries ban changing embryos' DNA to have a baby. Italy bans it too." },
      { k:"p", it:"Per le piante e gli animali, invece, le regole cambiano da paese a paese. Nel 2026 l'Europa approva nuove regole per le piante.", en:"For plants and animals, on the other hand, the rules vary from country to country. In 2026 Europe approves new rules for plants." }
    ]},
    /* question 3 · format 3 "Completa la frase" */
    { type:"quiz", q:"completa", cta:"Continua",
      before:"Molti paesi vietano di cambiare il DNA degli", after:".", en:"Many countries ban changing the DNA of …",
      opts:["embrioni","pomodori","maiali"], ok:0,
      good:"Giusto! Degli embrioni.", bad:"No: degli embrioni!", say:"Molti paesi vietano di cambiare il DNA degli embrioni.", sayEn:"Many countries ban changing the DNA of embryos." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"E tu?" },
      { k:"p", it:"Un maiale che non si ammala? Zanzare che scompaiono? Un lupo che torna?", en:"A pig that doesn't get ill? Mosquitoes that disappear? A wolf that comes back?" },
      { k:"p", it:"Non c'è una risposta per tutti. Ma ora conosci i fatti, e puoi decidere anche tu.", en:"There's no answer for everyone. But now you know the facts, and you can decide too." }
    ]},
    /* question 4 · format G "Ripeti a voce" (speaking) */
    { type:"quiz", q:"ripeti", cta:"Continua", line:"Ora posso decidere anche io.", en:"Now I can decide too." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Fine del viaggio" },
      { k:"p", it:"Dal DNA nel castello di Miescher fino alle domande di oggi: hai fatto un lungo viaggio!", en:"From DNA in Miescher's castle to today's questions: you've come a long way!" },
      { k:"p", it:"Grazie, e alla prossima!", en:"Thank you, and see you next time!" }
    ]},
    { type:"end" }
  ],
  next: null,
  disc: { id:"crispr-chi/decide:fact", it:"Le regole di CRISPR", en:"The rules of CRISPR",
    fact:"Molti paesi, tra cui l'Italia, vietano di cambiare il DNA degli embrioni per far nascere un bambino. Le cure sulle cellule dei malati, invece, sono permesse se sono sicure.", factEn:"Many countries, Italy included, ban changing embryos' DNA to have a baby. Treatments on patients' cells, however, are allowed if they're safe." },
  words: [ { it:"decidere", en:"to decide" }, { it:"la regola", en:"the rule" }, { it:"giusto", en:"right, fair" }, { it:"vietare", en:"to ban" } ]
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
  "spegne":"switches off (si spegne = goes off)", "tornano":"go back, come back (tornare)", "victoria":"Victoria (a name)", "visto":"seen (vedere)", "andiamo":"we go",
  "cane":"dog", "contrario":"opposite", "controllare":"to check", "cucinare":"to cook", "diecimila":"ten thousand", "entra":"gets in, enters", "far":"to make",
  "leggono":"they read", "parliamo":"we talk", "pesci":"fish", "simili":"similar", "lion":"lion", "sull'":"on the", "aria":"air", "scale":"scales"
});
/* verbs: which verb each word form belongs to */
Object.assign(LEMMA, {
  "nata":"nascere", "ho":"avere", "hanno":"avere", "va":"andare", "scrive":"scrivere", "mangiano":"mangiare", "diventa":"diventare", "usiamo":"usare", "sa":"sapere",
  "viene":"venire", "dice":"dire", "dire":"dire", "hai":"avere", "sentito":"sentire", "vuol":"volere", "sei":"essere", "tocca":"toccare", "mangiavano":"mangiare",
  "mangio":"mangiare", "mangiare":"mangiare", "vado":"andare", "vanno":"andare", "vedi":"vedere", "vivo":"vivere", "vivono":"vivere", "dormono":"dormire",
  "cammina":"camminare", "camminano":"camminare", "caccia":"cacciare", "cacciano":"cacciare", "nevica":"nevicare", "mette":"mettere", "prepara":"preparare",
  "cuoce":"cuocere", "porta":"portare", "parlano":"parlare", "cambia":"cambiare", "legge":"leggere", "leggere":"leggere", "girano":"girare", "serve":"servire",
  "vengono":"venire", "capisce":"capire", "amano":"amare", "prendono":"prendere", "preparano":"preparare", "spegne":"spegnere", "tornano":"tornare", "entra":"entrare",
  "leggono":"leggere", "parliamo":"parlare", "andiamo":"andare"
});
const PHRASES = ["gene drive", "lupo grigio", "lupo rosso", "più di", "in meno", "per sempre", "fa paura", "fare male", "da solo", "tocca a te", "alla prossima", "c'è", "c'era", "che cosa", "a volte", "a occhio nudo", "di solito", "per esempio", "alla volta", "più o meno", "un po'", "in fila", "premio nobel", "raggi x", "doppia elica", "scala a chiocciola", "globuli rossi", "globuli bianchi", "globulo rosso", "anemia falciforme", "vasi del sangue", "esseri umani", "essere vivente", "sala di controllo", "gomitolo di lana", "che schifo", "lo sa", "non lo sa", "torni indietro"];
/* Words that can't be added to My Words: articles (un, il, la…) and names. Everything else can be added. */
const FUNC = new Set(["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'", "friedrich", "miescher", "tubinga", "germania", "rosalind", "franklin", "londra", "cambridge", "james", "watson", "francis", "crick", "maurice", "wilkins", "africa", "india", "mediterraneo", "atg", "gag", "gtg", "a", "t", "c", "g", "dna", "crispr", "sole", "he", "jiankui", "hong", "kong", "colossal", "khaleesi", "romolo", "remo", "roslin", "institute", "terni", "prrs", "fda", "cd", "ccr", "hiv", "doublesex", "raffaello", "victoria", "miescher", "kj"]);
/* Small words whose meaning depends on the sentence (come, per, che…): saved with their sentence and practised only inside it. */
const CTX = new Set(["cos'", "che cosa", "in", "e", "ed", "ma", "nella", "nel", "nei", "a", "al", "di", "con", "del", "della", "dell'", "dei", "dai", "dalla", "dall'", "da", "su", "sul", "sulla", "per", "che", "non", "così", "si", "c'", "all'", "tra", "come", "più", "sua", "suo", "o", "ogni", "solo", "già", "ancora", "molto", "poi", "quando", "dove", "anche", "lì", "li", "lo", "la", "ne", "invece", "prima", "intanto", "ecco", "allora", "forse", "tanto", "tanta", "tante", "tanti", "mentre", "però", "sopra", "alla", "dalla", "d'", "vicino", "quasi", "subito"]);

/* ============================================================
   PHOTOS
   ============================================================ */
const PHOTOS = {
  maiale:{ src:"../../images/ph-piglet.avif", alt:"Un maialino in piedi in un prato, alla luce del tramonto", pos:"28% 50%", cap:"Un maialino.", credit:"Basile Morin", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Standing_piglet_at_golden_hour_in_Don_Det_Laos.jpg" },
  zanzara:{ src:"../../images/ph-mosquito.avif", alt:"Una zanzara Anopheles gambiae sulla pelle, molto da vicino", pos:"50% 50%", cap:"Anopheles gambiae, la zanzara della malaria.", credit:"CDC / James D. Gathany", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg" },
  direwolf:{ src:"../../images/ig-direwolf-restoration.avif", alt:"Un disegno di un metalupo che cammina", pos:"50% 50%", cap:"Il metalupo, come lo immaginano gli scienziati.", credit:"Erwin S. Christman", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg" },
  lion:{ src:"../../images/ig-lion.avif", alt:"Foto 2", pos:"55% 40%", cap:"", credit:"William Warby", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Panthera_leo_(male)_Colchester_Zoo.jpg" },
  mammut:{ src:"../../images/ig-mammut-909a3b.avif", alt:"Foto 3", pos:"50% 50%", cap:"", credit:"Royal BC Museum, Wikimedia Commons", license:"CC BY-SA", url:"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg" },
  skullwall:{ src:"../../images/ig-direwolf-wall.avif", alt:"Un muro arancione con tanti crani di metalupo", pos:"50% 50%", cap:"Il muro dei crani di metalupo a La Brea, Los Angeles.", credit:"Maarten Heerlien", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg" },
  embrione:{ src:"../../images/cc-embrione.svg", alt:"Disegno: un embrione di quattro cellule", pos:"50% 45%", cap:"Un embrione di poche cellule.", credit:"", license:"", url:"" },
  atene:{ src:"../../images/2c742f916d27.avif", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", pos:"50% 40%", cap:"La Scuola di Atene di Raffaello.", credit:"Raffaello, pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg" }
};

/* ============================================================
   ONLY IN THIS COURSE
   ============================================================ */
const GD = window.GD = { g:0 };
const GDN = [24,24,24,24,18,6];          /* mosquitoes left, with the drive */
const GDR = [1,4,10,18,24,24];           /* carrying the changed gene, with the drive */
const GDN0 = [24,24,24,24,24,24], GDR0 = [1,2,3,3,3,3];   /* normal inheritance: the gene stays rare */
const GDTXT = [
  ["All'inizio una sola zanzara ha il gene cambiato.","At the start only one mosquito has the changed gene."],
  ["Con il gene drive, quasi tutti i figli ricevono il gene.","With the gene drive, almost all the young get the gene."],
  ["Generazione dopo generazione, il gene si spande.","Generation after generation, the gene spreads."],
  ["Ora quasi tutte le zanzare hanno il gene.","Now almost all the mosquitoes have the gene."],
  ["Le femmine con il gene non fanno uova: le zanzare diminuiscono.","Females with the gene lay no eggs: the mosquitoes decline."],
  ["Nelle gabbie di Terni restano pochissime zanzare.","In the Terni cages very few mosquitoes are left."]];
function gdGrid(n, r, red, pn, pr){ pn = pn===undefined ? n : pn; pr = pr===undefined ? r : pr; return Array.from({length:24},(_,k)=>{ const x = 14 + (k%6)*26, y = 26 + Math.floor(k/6)*28, alive = k < n, on = k < r;
  const die = !alive && k < pn, flip = on && k >= pr;
  return `<g transform="translate(${x} ${y})"><g class="gd-m${alive?"":(die?" die":" gone")}${flip?" flip":""}" style="animation-delay:${k*35}ms"><path d="M0 0 l-7 -5 M0 0 l7 -5" stroke="#6b7a86" stroke-width="1.6"/><ellipse rx="2.6" ry="6.5" fill="${on?red:"#5a4a3c"}"/></g></g>`; }).join(""); }
function gdScene(g, pg){ pg = pg===undefined ? g : pg;
  return `<rect width="400" height="160" fill="#eef3f6"/>
    <text x="90" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#5a4f44">senza gene drive</text><text x="300" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#5a4f44">con il gene drive</text>
    <g transform="translate(10 6)">${gdGrid(GDN0[g], GDR0[g], "#c0392b", GDN0[pg], GDR0[pg])}</g>
    <path d="M200 20 V150" stroke="#d8d2c6" stroke-width="2" stroke-dasharray="4 4"/>
    <g transform="translate(220 6)">${gdGrid(GDN[g], GDR[g], "#c0392b", GDN[pg], GDR[pg])}</g>`;
}
function gdHTML(){
  const g = GD.g;
  return `<div class="ix" id="ixgd"><div class="ixhead"><span class="ixk">Esplora · generazioni</span><b>Un gene che si copia da solo</b><span class="ixc">gen. ${g+1}/6</span></div>
  <svg viewBox="0 0 400 160" class="ixsvg" id="gdsvg" role="img" aria-label="Due gruppi di zanzare: a sinistra il gene rosso resta raro, a destra si spande a tutte e poi le zanzare diminuiscono.">${gdScene(g)}</svg>
  <div class="ixinfo ixin"><div><b data-say="${GDTXT[g][0]}">${GDTXT[g][0]}</b><i>${GDTXT[g][1]}</i></div></div>
  <p class="ixhint">Tocca «Prossima generazione» qui sotto.</p></div>`;
}
window.gdGo = function(d){
  const pg = GD.g; GD.g = Math.max(0, Math.min(5, GD.g + d)); const el = document.getElementById("ixgd"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#gdsvg").innerHTML = gdScene(GD.g, d===0 ? GD.g : pg); el.querySelector(".ixc").textContent = `gen. ${GD.g+1}/6`;
  const info = el.querySelector(".ixinfo"); info.innerHTML = `<div><b data-say="${GDTXT[GD.g][0]}">${GDTXT[GD.g][0]}</b><i>${GDTXT[GD.g][1]}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin");
  const h = el.querySelector(".ixhint"); if(h) h.textContent = GD.g<5 ? "Tocca «Prossima generazione» qui sotto." : "Fatto! Ora puoi continuare.";
  if(S.sound) try{ say(GDTXT[GD.g][0]); }catch(e){}
};
/* the big bottom button moves this card on, step by step */
STEPPERS.driveIx = { n:()=>6, get:()=>GD.g, label:"Prossima generazione", set:k=>gdGo(k - GD.g) };

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* lesson 1 · first page: a farm with pigs */
  fattoria: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una fattoria con un recinto e tre maiali rosa; uno è sdraiato e ha la febbre.">
    <rect width="400" height="220" rx="14" fill="#f6ead2"/><path d="M0 120 Q200 100 400 118 V220 H0Z" fill="#b6cc8a"/>
    <g><rect x="24" y="56" width="110" height="74" fill="#b3743f"/><path d="M14 60 L79 18 L144 60Z" fill="#8d4f2c"/><rect x="66" y="92" width="26" height="38" fill="#6b3a1f"/></g>
    <g stroke="#7d5a3a" stroke-width="4"><path d="M150 132 H390 M150 160 H390"/><path d="M160 122 v52 M240 122 v52 M320 122 v52 M385 122 v52"/></g>
    ${[[200,170,1],[270,182,.9]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="20" fill="#f2a8b8"/><circle cx="-26" cy="-6" r="15" fill="#f2a8b8"/><ellipse cx="-36" cy="-2" rx="7" ry="5" fill="#e48aa0"/><circle cx="-28" cy="-10" r="2.2" fill="#2b2026"/><path d="M-20 18 v10 M-6 18 v10 M8 18 v10 M20 18 v10" stroke="#e48aa0" stroke-width="5"/></g>`).join("")}
    <g transform="translate(340 196)"><ellipse cx="0" cy="0" rx="30" ry="14" fill="#e9a0b0"/><circle cx="-28" cy="-2" r="13" fill="#e9a0b0"/><path d="M-34 -6 l6 4 M-28 -8 l4 6" stroke="#2b2026" stroke-width="2"/><g transform="translate(-30 -34)"><rect x="-3" y="-14" width="6" height="22" rx="3" fill="#fff" stroke="#c0503a" stroke-width="1.5"/><rect x="-1.5" y="-2" width="3" height="10" fill="#c0503a"/></g></g>
    <text x="210" y="40" font-size="12" fill="#6b5444" font-style="italic">un virus nelle fattorie: la PRRS</text>
  </svg><div class="cap">Una fattoria di maiali.</div></div>`,
  /* lesson 1: the door of the virus */
  porta: ()=>`<div class="fig venice"><svg viewBox="0 0 400 210" role="img" aria-label="Disegno: due cellule; nella prima il virus entra da una porta aperta; nella seconda la porta ha un pezzo in meno e il virus resta fuori.">
    <rect width="400" height="210" rx="14" fill="#f4f1ea"/>
    ${[[100,"aperta",true],[300,"chiusa",false]].map(([x,t,open])=>`<g transform="translate(${x} 110)"><circle r="70" fill="#fde3e8" stroke="#d9819a" stroke-width="3"/><circle r="18" fill="#e9a0b0"/>
      <g transform="translate(0 -70)"><rect x="-14" y="-6" width="28" height="18" rx="3" fill="#7d5a3a"/>${open?`<rect x="-10" y="-2" width="20" height="14" fill="#fde3e8"/>`:`<path d="M-10 -2 h20 v14 h-20z" fill="#5e4128"/><path d="M-6 4 h12" stroke="#c0503a" stroke-width="3"/>`}</g>
      <g transform="translate(${open?0:28} ${open?-58:-98}) scale(.5)"><path d="M0 -22 l11 7 v14 l-11 7 l-11 -7 v-14z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="3"/><path d="M0 6 v14 M0 20 l-8 8 M0 20 l8 8" stroke="#6a52a3" stroke-width="3"/></g>
      <text y="96" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">porta ${t}</text></g>`).join("")}
    <path d="M186 110 h28" stroke="#8a8278" stroke-width="2.5"/><path d="M208 104 l6 6 -6 6" fill="none" stroke="#8a8278" stroke-width="2.5"/>
  </svg><div class="cap">CRISPR toglie un pezzo della porta CD163.</div></div>`,
  /* lesson 2 · first page: the cages in Terni */
  gabbie: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un laboratorio con tre grandi gabbie di rete piene di piccole zanzare; una scienziata in camice guarda dentro.">
    <rect width="400" height="220" rx="14" fill="#e7eef2"/><rect x="0" y="176" width="400" height="44" fill="#cfd9df"/>
    ${[20,140,260].map(x=>`<g transform="translate(${x} 40)"><rect width="112" height="136" fill="#f8fbfc" stroke="#8fa6b3" stroke-width="3"/>${Array.from({length:7},(_,k)=>`<path d="M${k*16+8} 0 v136" stroke="#c4d3db" stroke-width="1"/>`).join("")}${Array.from({length:8},(_,k)=>`<path d="M0 ${k*17+8} h112" stroke="#c4d3db" stroke-width="1"/>`).join("")}
      ${Array.from({length:9},(_,k)=>{ const mx=12+((k*37+x)%88), my=14+((k*53+x)%104); return `<g transform="translate(${mx} ${my})"><path d="M0 0 l-6 -4 M0 0 l6 -4" stroke="#6b7a86" stroke-width="1.4"/><ellipse rx="1.6" ry="4" fill="#4a3d32"/></g>`; }).join("")}</g>`).join("")}
    <g transform="translate(372 176)"><circle cx="0" cy="-74" r="9" fill="#c9946c"/><path d="M-12 -64 h24 l4 50 h-32z" fill="#fff" stroke="#c4d3db"/><path d="M-6 -14 v14 M6 -14 v14" stroke="#4a3426" stroke-width="5"/></g>
  </svg><div class="cap">Le gabbie delle zanzare a Terni.</div></div>`,
  /* lesson 4 · first page: the conference in Hong Kong */
  congresso: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una grande sala di congresso con uno schermo, un uomo che parla al microfono e tante persone sedute che ascoltano.">
    <rect width="400" height="220" rx="14" fill="#263445"/>
    <rect x="90" y="24" width="220" height="104" rx="6" fill="#f4f7fa"/><text x="200" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#263445">Human Genome Editing</text><text x="200" y="88" text-anchor="middle" font-size="12" fill="#5e6873">Hong Kong · 2018</text>
    <rect x="160" y="132" width="80" height="34" fill="#4a5a6b"/><g transform="translate(200 128)"><circle cx="0" cy="-18" r="8" fill="#c9946c"/><path d="M-10 -9 h20 v14 h-20z" fill="#2f3b48"/></g>
    ${Array.from({length:3},(_,r)=>Array.from({length:12},(_,k)=>`<circle cx="${22+k*33+(r%2)*14}" cy="${180+r*14}" r="7" fill="${["#6b5444","#3a3530","#8a6a4a","#4a3426"][(k+r)%4]}"/>`).join("")).join("")}
  </svg><div class="cap">Il congresso di Hong Kong, novembre 2018.</div></div>`,
  /* lesson 4: an embryo of a few cells */
  embrione: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: da una cellula a due, a quattro, a otto: un embrione nei primi giorni.">
    <rect width="400" height="200" rx="14" fill="#2a2036"/>
    ${[[60,1],[150,2],[245,4],[340,8]].map(([x,n])=>{ const r = n===1?30:n===2?20:n===4?16:12; const pts = n===1?[[0,0]]:n===2?[[-14,0],[14,0]]:n===4?[[-12,-12],[12,-12],[-12,12],[12,12]]:[[-14,-16],[0,-18],[14,-16],[-18,0],[18,0],[-12,16],[2,18],[14,14]];
      return `<g transform="translate(${x} 96)"><circle r="40" fill="none" stroke="#f3c6d4" stroke-width="3" opacity=".7"/>${pts.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#f6d2de" stroke="#c97a93" stroke-width="1.5"/>`).join("")}<text y="66" text-anchor="middle" font-size="12" fill="#f3c6d4">${n} ${n===1?"cellula":"cellule"}</text></g>`; }).join("")}
  </svg><div class="cap">Un embrione nei primi giorni.</div></div>`,
  /* lesson 5 · first page: a pair of scales */
  bilancia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una bilancia; su un piatto i rischi, sull'altro le speranze: un maiale sano, una zanzara, un lupo e un embrione.">
    <rect width="400" height="220" rx="14" fill="#f4efe6"/>
    <path d="M200 40 v140" stroke="#8a6a4a" stroke-width="6"/><path d="M150 190 h100" stroke="#8a6a4a" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="38" r="8" fill="#c9a06a"/>
    <path d="M70 70 L330 56" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(80 72)"><path d="M0 0 L-36 66 M0 0 L36 66" stroke="#a88a64" stroke-width="2"/><path d="M-48 66 h96 q-10 20 -48 20 q-38 0 -48 -20z" fill="#c9a06a"/><text y="108" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">i rischi</text><text y="58" text-anchor="middle" font-size="26">?</text></g>
    <g transform="translate(320 58)"><path d="M0 0 L-36 66 M0 0 L36 66" stroke="#a88a64" stroke-width="2"/><path d="M-48 66 h96 q-10 20 -48 20 q-38 0 -48 -20z" fill="#c9a06a"/><text y="108" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">le speranze</text>
      <ellipse cx="-20" cy="56" rx="12" ry="8" fill="#f2a8b8"/><circle cx="2" cy="54" r="8" fill="#f6d2de" stroke="#c97a93"/><path d="M18 58 q6 -14 14 -4" fill="none" stroke="#6b7480" stroke-width="4"/></g>
  </svg><div class="cap">Da una parte i rischi, dall'altra le speranze.</div></div>`,
  driveIx: ()=>gdHTML()
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"maiali": {"words": [["il maiale", "the pig"], ["la fattoria", "the farm"], ["ammalarsi", "to get ill"], ["la porta", "the door"], ["la febbre", "the fever"], ["il maialino", "the piglet"], ["togliere", "to remove"], ["d'accordo", "in agreement"]], "sents": [{"it": "Il virus entra da una porta.", "en": "The virus gets in through a door.", "gap": "entra", "opts": ["entra", "canta", "dorme"]}, {"it": "Il maiale non si ammala.", "en": "The pig doesn't get ill.", "gap": "ammala", "opts": ["ammala", "mangia", "chiude"]}], "order": [{"it": "I maiali hanno la febbre.", "en": "The pigs have a fever.", "trap": "ha"}, {"it": "La porta è chiusa per il virus.", "en": "The door is closed to the virus."}], "gram": [{"a": "", "b": "maiale sta bene.", "ok": "Il", "choices": ["Il", "La"], "en": "The pig is fine.", "why": "Maiale is masculine: il."}, {"a": "In molte", "b": "c'è un virus.", "ok": "fattorie", "choices": ["fattoria", "fattorie"], "en": "On many farms there's a virus.", "why": "Many: fattoria → fattorie."}]}, "zanzare": {"words": [["la zanzara", "the mosquito"], ["la gabbia", "the cage"], ["la malattia", "the disease"], ["scomparire", "to disappear"], ["l'uovo", "the egg"], ["la femmina", "the female"], ["copiare", "to copy"], ["fermare", "to stop"]], "sents": [{"it": "Le zanzare portano la malaria.", "en": "Mosquitoes carry malaria.", "gap": "portano", "opts": ["portano", "leggono", "vendono"]}, {"it": "Il gene si copia da solo.", "en": "The gene copies itself.", "gap": "copia", "opts": ["copia", "beve", "apre"]}], "order": [{"it": "Le zanzare restano nelle gabbie.", "en": "The mosquitoes stay in the cages.", "trap": "resta"}, {"it": "Le femmine non fanno più uova.", "en": "The females don't lay eggs any more."}], "gram": [{"a": "", "b": "zanzare restano nelle gabbie.", "ok": "Le", "choices": ["La", "Le"], "en": "The mosquitoes stay in the cages.", "why": "Many, feminine: le."}, {"a": "A Terni ci sono grandi", "b": ".", "ok": "gabbie", "choices": ["gabbia", "gabbie"], "en": "In Terni there are big cages.", "why": "Many: gabbia → gabbie."}]}, "lupi": {"words": [["il lupo", "the wolf"], ["il cucciolo", "the pup"], ["bianco", "white"], ["tornare", "to come back"], ["il dente", "the tooth"], ["il cranio", "the skull"], ["la modifica", "the change"], ["spendere", "to spend"]], "sents": [{"it": "Colossal presenta tre cuccioli.", "en": "Colossal presents three pups.", "gap": "cuccioli", "opts": ["cuccioli", "pomodori", "maiali"]}, {"it": "Il metalupo torna, forse.", "en": "The dire wolf comes back, maybe.", "gap": "torna", "opts": ["torna", "scrive", "cucina"]}], "order": [{"it": "I cuccioli sono grandi e bianchi.", "en": "The pups are big and white.", "trap": "è"}, {"it": "Romolo e Remo nascono nel 2024.", "en": "Romulus and Remus are born in 2024."}], "gram": [{"a": "I cuccioli sono", "b": ".", "ok": "bianchi", "choices": ["bianco", "bianchi"], "en": "The pups are white.", "why": "Many, masculine: bianchi."}, {"a": "", "b": "lupo grigio è più piccolo.", "ok": "Il", "choices": ["Il", "La"], "en": "The grey wolf is smaller.", "why": "Lupo is masculine: il."}]}, "gemelle": {"words": [["l'embrione", "the embryo"], ["le gemelle", "the twin girls"], ["la prigione", "the prison"], ["nascere", "to be born"], ["l'annuncio", "the announcement"], ["proteggere", "to protect"], ["il tribunale", "the court"], ["sicuro", "safe"]], "sents": [{"it": "Sono nate due gemelle.", "en": "Twin girls have been born.", "gap": "nate", "opts": ["nate", "mangiate", "lette"]}, {"it": "He Jiankui va in prigione.", "en": "He Jiankui goes to prison.", "gap": "prigione", "opts": ["prigione", "cucina", "fattoria"]}], "order": [{"it": "Nessuno sa se è sicura.", "en": "No one knows if it's safe."}, {"it": "Le bambine non erano malate.", "en": "The girls weren't ill.", "trap": "era"}], "gram": [{"a": "", "b": "gemelle stanno bene.", "ok": "Le", "choices": ["La", "Le"], "en": "The twins are fine.", "why": "Many, feminine: le."}, {"a": "Due", "b": "sono nate in Cina.", "ok": "gemelle", "choices": ["gemella", "gemelle"], "en": "Twin girls were born in China.", "why": "Many: gemella → gemelle."}]}, "decide": {"words": [["decidere", "to decide"], ["la regola", "the rule"], ["giusto", "right, fair"], ["vietare", "to ban"], ["il paese", "the country"], ["pagare", "to pay"], ["il coltello", "the knife"], ["la speranza", "the hope"]], "sents": [{"it": "Ogni paese ha le sue regole.", "en": "Every country has its own rules.", "gap": "regole", "opts": ["regole", "zanzare", "uova"]}, {"it": "Anche l'Italia lo vieta.", "en": "Italy bans it too.", "gap": "vieta", "opts": ["vieta", "canta", "porta"]}], "order": [{"it": "Ora posso decidere anche io.", "en": "Now I can decide too.", "trap": "può"}, {"it": "Chi paga la cura?", "en": "Who pays for the treatment?"}], "gram": [{"a": "", "b": "regole cambiano da paese a paese.", "ok": "Le", "choices": ["La", "Le"], "en": "The rules vary from country to country.", "why": "Many, feminine: le."}, {"a": "Molti", "b": "vietano questa modifica.", "ok": "paesi", "choices": ["paese", "paesi"], "en": "Many countries ban this change.", "why": "Many: paese → paesi."}]}};

/* the fox's new look: d = definitions, b = behind, c = body, h = in front of the head */
const LOOK_ART = {"d": "<linearGradient id=\"drS\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5fb3a6\"/><stop offset=\"1\" stop-color=\"#3f9486\"/></linearGradient>", "b": "", "c": "<path d=\"M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z\" fill=\"url(#drS)\"/><path d=\"M38 77 L50 92 L62 77\" fill=\"none\" stroke=\"#2c7468\" stroke-width=\"2.4\"/><rect x=\"62\" y=\"94\" width=\"14\" height=\"10\" rx=\"1.5\" fill=\"none\" stroke=\"#2c7468\" stroke-width=\"1.4\"/><path d=\"M66 94 V88\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M32 78 C24 92 26 102 34 104 C40 106 44 100 44 94\" fill=\"none\" stroke=\"#3a3f47\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M68 78 C76 92 74 102 66 104\" fill=\"none\" stroke=\"#3a3f47\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"96\" r=\"4.2\" fill=\"#c9cfd6\" stroke=\"#3a3f47\" stroke-width=\"1.6\"/><g fill=\"none\" stroke=\"#000\" stroke-opacity=\".1\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M14 96 Q18 104 17 112\"/><path d=\"M86 96 Q82 104 83 112\"/></g>", "h": "<path d=\"M20 26 Q20 6 50 6 Q80 6 80 26 Q66 22 50 22 Q34 22 20 26Z\" fill=\"#5fb3a6\"/><path d=\"M20 26 Q34 22 50 22 Q66 22 80 26\" fill=\"none\" stroke=\"#2c7468\" stroke-width=\"1.8\"/><g fill=\"#fff\" opacity=\".35\"><circle cx=\"34\" cy=\"14\" r=\"1.6\"/><circle cx=\"46\" cy=\"11\" r=\"1.6\"/><circle cx=\"58\" cy=\"12\" r=\"1.6\"/><circle cx=\"68\" cy=\"16\" r=\"1.6\"/><circle cx=\"40\" cy=\"18\" r=\"1.6\"/><circle cx=\"62\" cy=\"19\" r=\"1.6\"/></g>"};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../crispr/", it:"CRISPR: le forbici del DNA", en:"CRISPR", img:"../../images/971d735c0dce.avif" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/066d314705ca.jpg" },
  { href:"../animali-era-glaciale/", it:"Gli animali dell'era glaciale", en:"Ice Age Animals", img:"../../images/ig-mammut-909a3b.avif" },
  { href:"../pizza/", it:"La pizza", en:"The story of pizza", img:"../../images/pizza-margherita.avif" },
  { href:"../pasta/", it:"I segreti della pasta", en:"Secrets of Italian pasta", img:"../../images/4783cecb1a94.avif" }
];

/* ============================================================
   NOTES — CRISPR: chi decide? (facts checked 26 Dec 2026)
   - PRRS pigs: FDA approval of the CD163 exon 7 deletion (PIC / Genus, developed with the Roslin Institute), 29–30 Apr 2025.
   - Gene drive: Target Malaria / Imperial College with Polo GGB, Terni; doublesex gene drive suppressed caged Anopheles gambiae populations within a year (Nature Communications 2021). About 3,500 mosquito species, about 40 carry malaria (Univ. of Padua). Malaria deaths: about 600,000 a year (WHO).
   - Dire wolves: Colossal Biosciences, announced 7–8 Apr 2025; 20 edits in 14 genes of grey wolf cells; Romulus and Remus born 1 Oct 2024, Khaleesi later; dog surrogates; DNA from a 13,000-year-old tooth and a 72,000-year-old skull. Many experts call them modified grey wolves.
   - He Jiankui: announced twin girls with edited CCR5 at the Hong Kong summit, Nov 2018; sentenced 30 Dec 2019 to 3 years; released Apr 2022. The twins' pseudonyms are not used.
   - Italy: Law 40/2004 bans interventions that alter the genetic heritage of embryos. Casgevy: EU conditional approval Feb 2024. EU new genomic techniques rules for plants adopted 2026.
   ============================================================ */

startCourse();
llPrereqAuto("crispr-chi");   /* the fox points to the courses this one builds on */
