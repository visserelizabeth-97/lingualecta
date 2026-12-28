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
  key: "lingualecta:crispr-chi:course",   /* where progress is saved */
  icon: "ccline",   /* the drawing on the course page (a symbol in index.html) */
  kicker: "Scienza · CRISPR 2",
  done: { it:"Congratulazioni! Ora conosci i fatti e le domande di CRISPR, e puoi decidere anche tu.", en:"Congratulations! Now you know the facts and the questions around CRISPR, and you can decide too." }
};

/* lesson intros, shown under the title */
const INTRO = {
  maiali: "Would you eat a pig whose DNA was changed to protect it from a virus?",
  zanzare: "What if a single gene could make a dangerous mosquito disappear for ever?",
  lupi: "Can you bring back an animal that disappeared thousands of years ago?",
  gemelle: "Why did one scientist's announcement shock the whole world in 2018?",
  decide: "If we can change the DNA of every living thing, who gets to say no?"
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
  hero:"maiale", nextId:"zanzare" },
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
      { k:"p", it:"CRISPR può cambiare il DNA di un animale. Ma deve farlo? E chi lo decide? Cominciamo da una fattoria.", en:"CRISPR can change an animal's DNA. But should it? And who decides? Let's start on a farm." },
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
      { k:"p", it:"Il maiale non ha geni nuovi: ha solo un piccolo pezzo di DNA in meno.", en:"The pig has no new genes: it just has a small piece of DNA less." }, { k:"fox", it:"Una porta chiusa per il virus: che idea furba!", en:"A closed door for the virus: what a clever idea!" }
  ]},
  /* question 3 · format A "Numero" */
  { type:"quiz", q:"vf", cta:"Continua", guess:true, stmt:"Gli Stati Uniti hanno già detto sì a questi maiali.", en:"The United States have already said yes to these pigs.", ok:"v", good:"Giusto! È vero.", bad:"No, è vero!", fact:"È vero! Ad aprile 2025 l'agenzia americana FDA dice che la modifica è sicura e funziona.", factEn:"It's true! In April 2025 the American agency FDA says the change is safe and works." },
  { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Sì o no?" },
      { k:"p", it:"Con questi maiali servono meno medicine, e gli animali soffrono meno.", en:"With these pigs fewer medicines are needed, and the animals suffer less." },
      { k:"p", it:"Ma alcune persone non sono d'accordo. «Non voglio mangiare un animale modificato», dicono. E tu, che cosa pensi?", en:"But some people don't agree. 'I don't want to eat a modified animal,' they say. And what do you think?" }
  ]},
  /* question 4 · format P "Ascolta e abbina" (listening) */
  { type:"quiz", q:"suoni", cta:"Continua",
    pairs:[ ["maiale","pig"], ["solo","only"], ["male","badly"], ["sono","they are"] ], order:[2,3,0,1] },
  { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Dalla fattoria al laboratorio" },
      { k:"p", it:"I maiali restano nella fattoria. Ma se una modifica può uscire e viaggiare da sola?", en:"The pigs stay on the farm. But what if a change can get out and travel on its own?" },
      { k:"p", it:"Nella prossima lezione andiamo in Umbria, in un laboratorio pieno di zanzare.", en:"In the next lesson we go to Umbria, to a lab full of mosquitoes." }
  ]},
  { type:"end" }
],
  next: { it:"Le zanzare di Terni", en:"The mosquitoes of Terni", img:"../../images/ph-mosquito.avif", pos:"50% 50%", alt:"Una zanzara della malaria, molto da vicino", credit:"CDC / James D. Gathany", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg" },
  words: [ { it:"il maiale", en:"the pig" }, { it:"la fattoria", en:"the farm" }, { it:"ammalarsi", en:"to get ill" }, { it:"la porta", en:"the door" } ]
  },
zanzare: {
  meta: { id:"zanzare", n:2, it:"Le zanzare di Terni", en:"The mosquitoes of Terni", key:"lingualecta:crispr-chi:zanzare:v1",
    hero:"zanzara", nextId:"lupi" },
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
      { k:"p", it:"A Terni, in Umbria, c'è un laboratorio speciale. Dentro ci sono grandi gabbie piene di zanzare africane.", en:"In Terni, in Umbria, there's a special lab. Inside there are big cages full of African mosquitoes." },
      { k:"p", it:"Queste zanzare portano la malaria, una malattia che uccide più di mezzo milione di persone ogni anno, soprattutto bambini in Africa.", en:"These mosquitoes carry malaria, a disease that kills more than half a million people every year, mostly children in Africa." }, { k:"p", it:"Gli scienziati studiano una modifica che può viaggiare da sola.", en:"The scientists are studying a change that can travel on its own." }
    ]},
    /* question 1 · format 2 "Vero o falso" */
    { type:"quiz", q:"vf", cta:"Continua", stmt:"Le zanzare di Terni sono libere e volano in città.", en:"The Terni mosquitoes are free and fly around town.", ok:"f",
      good:"Giusto! È falso.", bad:"No, è falso!", fact:"Restano chiuse nelle gabbie del laboratorio. E in Italia queste zanzare africane non possono vivere.", factEn:"They stay shut in the lab's cages. And these African mosquitoes can't survive in Italy." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una regola rotta" },
      { k:"fig", f:"driveIx" }
    ] },
    { type:"story", cta:"Continua", blocks:[
      { k:"p", it:"Di solito un genitore passa un gene solo alla metà dei figli.", en:"Usually a parent passes a gene on to only half of its young." },
      { k:"p", it:"Ma gli scienziati costruiscono un «gene drive»: un gene che si copia da solo. Così passa a quasi tutti i figli!", en:"But scientists build a 'gene drive': a gene that copies itself. That way it passes to almost all the young!" }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Che cosa fa un gene drive?", askEn:"What does a gene drive do?", opts:[{ it:"Si copia da solo", en:"It copies itself" }, { it:"Vola di notte", en:"It flies at night" }, { it:"Protegge le uova", en:"It protects the eggs" }], ok:0, good:"Giusto!", bad:"Quasi!", fact:"Si copia da solo: così passa a quasi tutti i figli.", factEn:"It copies itself: that's how it passes to almost all the offspring." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Niente uova" },
      { k:"p", it:"Il gene drive di Terni cambia un gene che si chiama doublesex. Le femmine con il gene cambiato non fanno più uova.", en:"The Terni gene drive changes a gene called doublesex. Females with the changed gene can no longer lay eggs." },
      { k:"p", it:"In meno di un anno, nelle grandi gabbie, le zanzare scompaiono tutte.", en:"In less than a year, in the big cages, the mosquitoes all disappear." }, { k:"fox", it:"Una stanza piena di zanzare? Io resto fuori!", en:"A room full of mosquitoes? I'm staying outside!" },
      { k:"p", it:"Ma attenzione: nel mondo non ci sono solo queste zanzare.", en:"But careful: these aren't the only mosquitoes in the world." }
    ]},
    /* question 3 · format D "Fai una stima" */
    { type:"quiz", q:"stima", cta:"Continua", ask:"Quante specie di zanzare ci sono nel mondo?", askEn:"How many species of mosquito are there in the world?",
      min:0, max:5000, step:100, start:500, truth:3500, near:500, unit:"specie", pre:"circa ", aria:"Quante specie di zanzare?",
      fact:"Circa 3.500! Ma solo una quarantina portano la malaria.", factEn:"About 3,500! But only about forty carry malaria." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una scelta difficile" },
      { k:"photo", f:"rondine" },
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
      { k:"p", it:"Nella prossima lezione incontri un lupo dell'era glaciale.", en:"In the next lesson you meet a wolf from the Ice Age." }
    ]},
    { type:"end" }
  ],
  next: { it:"Il ritorno del metalupo", en:"The return of the dire wolf", img:"../../images/cover-chi-lupi.avif", pos:"50% 50%", alt:"Un lupo grigio guarda dritto verso di te", credit:"Cephas", url:"https://commons.wikimedia.org/wiki/File:Canis_lupus_PO.jpg" },
  words: [ { it:"la zanzara", en:"the mosquito" }, { it:"la gabbia", en:"the cage" }, { it:"la malattia", en:"the disease" }, { it:"scomparire", en:"to disappear" } ]
},
lupi: {
  meta: { id:"lupi", n:3, it:"Il ritorno del metalupo", en:"The return of the dire wolf", key:"lingualecta:crispr-chi:lupi:v1",
    hero:"coverLupi", nextId:"gemelle" },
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
      { k:"p", it:"Un animale scomparso torna… forse.", en:"An extinct animal comes back… maybe." },
      { k:"p", it:"Il metalupo vive in America fino a circa tredicimila anni fa. Poi scompare.", en:"The dire wolf lived in America until about thirteen thousand years ago. Then it disappeared." },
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
      fallback:{ type:"quiz", q:"vf", cta:"Continua", stmt:"Gli scienziati prendono le cellule di un lupo grigio.", en:"The scientists take the cells of a grey wolf.", ok:"v", good:"Giusto! È vero.", bad:"No, è vero!", fact:"È vero! Il DNA antico è solo un modello: le cellule sono di un lupo di oggi.", factEn:"It's true! The ancient DNA is only a model: the cells come from a wolf of today." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Lupo o metalupo?" },
      { k:"p", it:"I cuccioli sono grandi, forti e bianchi. Ma molti scienziati dicono: «Sono lupi grigi modificati, non veri metalupi».", en:"The pups are big, strong and white. But many scientists say: 'They're modified grey wolves, not real dire wolves.'" },
      { k:"p", it:"Hanno venti modifiche, ma tutto il resto del loro DNA è di lupo grigio.", en:"They have twenty changes, but all the rest of their DNA is grey wolf." }, { k:"fox", it:"Lupi così grandi? Io sono solo una volpe. Ho un po' paura!", en:"Wolves that big? I'm only a fox. I'm a bit scared!" }
    ]},
    /* question 3 · format B "Chi è più grande?" */
    { type:"quiz", q:"confronto", cta:"Continua", ask:"Chi è più grande: un metalupo o un lupo grigio?", askEn:"Which is bigger: a dire wolf or a grey wolf?",
      a:{ it:"il metalupo", en:"the dire wolf", size:"circa 60 chili", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M10 52 q4 -16 20 -18 l34 -2 q8 -10 14 -10 l6 -8 2 9 q8 4 6 12 l-10 2 -4 10 v18 h-6 l-2 -14 -24 2 -2 12 h-6 l-2 -14 q-12 4 -18 -2z" fill="#8a8f96"/></svg>' },
      b:{ it:"il lupo grigio", en:"the grey wolf", size:"circa 40 chili", art:'<svg viewBox="0 0 100 80" aria-hidden="true"><g transform="translate(50 50) scale(.75) translate(-50 -46)"><path d="M10 52 q4 -16 20 -18 l34 -2 q8 -10 14 -10 l6 -8 2 9 q8 4 6 12 l-10 2 -4 10 v18 h-6 l-2 -14 -24 2 -2 12 h-6 l-2 -14 q-12 4 -18 -2z" fill="#b3b8be"/></g></svg>' },
      ok:0, fact:"Il metalupo! Era più pesante e aveva la testa più larga e i denti più forti.", factEn:"The dire wolf! It was heavier and had a wider head and stronger teeth." },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Perché?" },
      { k:"photo", f:"lupo" },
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
  next: { it:"Due gemelle in Cina", en:"Twin girls in China", img:"../../images/cc-embrione.svg", pos:"50% 50%", alt:"Disegno: un embrione di poche cellule", credit:"", url:"" },
  words: [ { it:"il lupo", en:"the wolf" }, { it:"il cucciolo", en:"the pup" }, { it:"bianco", en:"white" }, { it:"tornare", en:"to come back" } ]
},
gemelle: {
  meta: { id:"gemelle", n:4, it:"Due gemelle in Cina", en:"Twin girls in China", key:"lingualecta:crispr-chi:gemelle:v1",
    hero:"embrione", nextId:"decide" },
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
      { k:"p", it:"Nel novembre 2018 a Hong Kong c'è un grande congresso di scienziati.", en:"In November 2018 there's a big conference of scientists in Hong Kong." },
      { k:"p", it:"Uno scienziato cinese, He Jiankui, fa un annuncio: «Sono nate due gemelle. Ho cambiato il loro DNA con CRISPR».", en:"A Chinese scientist, He Jiankui, makes an announcement: 'Twin girls have been born. I changed their DNA with CRISPR.'" }, { k:"p", it:"È la storia più discussa di CRISPR.", en:"It's the most debated story in CRISPR." }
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
      fallback:{ type:"quiz", q:"tocca", cta:"Continua", ask:"Tocca la parola che vuol dire «twins».", toks:["He", "Jiankui", "cambia", "il", "DNA", "di", "due", "gemelle."], ok:7, en:"He Jiankui changes the DNA of two twin girls.", good:"Giusto! Gemelle = twins.", bad:"No: gemelle = twins." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Una linea rossa" },
      { k:"p", it:"Il mondo è scioccato. Una modifica negli embrioni passa anche ai figli dei figli, per sempre.", en:"The world is shocked. A change in embryos also passes to the children's children, for ever." },
      { k:"p", it:"E nessuno sa se è sicura. Le bambine non erano malate, e oggi ci sono altri modi per proteggersi dall'HIV.", en:"And no one knows if it's safe. The girls weren't ill, and today there are other ways to protect yourself from HIV." }
    ]},
    /* question 3 · format C "Chi sono?" */
    { type:"quiz", q:"riddle", cta:"Continua", title:"Chi sono?", titleEn:"Who am I? Something very small is talking.",
      clues:[ "All'inizio sono solo poche cellule.", "Dopo nove mesi divento un bambino.", "Se cambi il mio DNA, cambi anche i miei figli." ],
      cluesEn:[ "At the start I'm just a few cells.", "After nine months I become a baby.", "If you change my DNA, you change my children too." ],
      opts:["un globulo rosso","un embrione","un virus"], ok:1, solved:"Sono un embrione: il primo inizio di ogni persona.", solvedEn:"I'm an embryo: the very beginning of every person." },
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
      { k:"p", it:"Gli scienziati, i governi o i cittadini? Chi decide che cosa si può fare con CRISPR?", en:"Scientists, governments or citizens? Who decides what can be done with CRISPR?" }, { k:"fox", it:"È una domanda difficile, anche per una volpe.", en:"It's a hard question, even for a fox." },
      { k:"p", it:"Nell'ultima lezione tocca a te.", en:"In the last lesson it's your turn." }
    ]},
    { type:"end" }
  ],
  next: { it:"Chi decide?", en:"Who decides?", img:"../../images/2c742f916d27.avif", pos:"50% 40%", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", credit:"Raffaello, pubblico dominio", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg" },
  words: [ { it:"l'embrione", en:"the embryo" }, { it:"le gemelle", en:"the twin girls" }, { it:"la prigione", en:"the prison" }, { it:"nascere", en:"to be born" } ]
},
decide: {
  meta: { id:"decide", n:5, it:"Chi decide?", en:"Who decides?", key:"lingualecta:crispr-chi:decide:v1", last:true,
    hero:"atene" },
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
      { k:"p", it:"Hai visto maiali, zanzare, lupi e bambini. Ora arriva la domanda più difficile: non c'è una sola risposta giusta.", en:"You've seen pigs, mosquitoes, wolves and babies. Now comes the hardest question: there's no single right answer." },
      { k:"p", it:"CRISPR è uno strumento potente. È come un coltello: può servire per cucinare o per fare male.", en:"CRISPR is a powerful tool. It's like a knife: it can be used to cook or to hurt." },
      { k:"p", it:"Per questo i paesi fanno delle regole. Ma ogni paese ha le sue.", en:"That's why countries make rules. But every country has its own." }
    ]},
    /* question 1 · format E "La volpe chiede" (fox chat) */
    { type:"quiz", q:"chat", cta:"Continua",
      turns:[ { fox:{ it:"In Italia si può cambiare il DNA di un embrione per far nascere un bambino?", en:"In Italy, can you change an embryo's DNA to have a baby?" },
                opts:[ { it:"No, la legge lo vieta.", en:"No, the law bans it.", ok:true }, { it:"Sì, basta pagare.", en:"Yes, you just have to pay." }, { it:"Sì, ma solo la domenica.", en:"Yes, but only on Sundays." } ] },
              { fox:{ it:"E una medicina CRISPR che cambia le cellule del sangue di un malato?", en:"And a CRISPR medicine that changes a patient's blood cells?" },
                opts:[ { it:"Sì: in Europa è approvata dal 2024.", en:"Yes: in Europe it has been approved since 2024.", ok:true }, { it:"No, CRISPR è sempre vietato.", en:"No, CRISPR is always banned." }, { it:"Sì, ma solo per i lupi.", en:"Yes, but only for wolves." } ] } ],
      end:{ it:"Esatto! Le regole dipendono da che cosa cambi: le cellule di un malato, o un embrione.", en:"Exactly! The rules depend on what you change: a patient's cells, or an embryo." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Tre domande" },
      { k:"p", it:"Gli esperti fanno spesso tre domande. È sicuro? È giusto? E chi paga?", en:"Experts often ask three questions. Is it safe? Is it fair? And who pays?" },
      { k:"p", it:"Una cura che costa due milioni di dollari, per esempio, è giusta se solo i ricchi possono averla?", en:"A cure that costs two million dollars, for example: is it fair if only rich people can have it?" }
    ]},
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
      fallback:{ type:"quiz", q:"scegli", cta:"Continua", ask:"Che cosa chiedono gli esperti?", askEn:"What do the experts ask?", opts:[{ it:"È sicuro? È giusto? Chi paga?", en:"Is it safe? Is it fair? Who pays?" }, { it:"È grande? È bello? Chi vince?", en:"Is it big? Is it beautiful? Who wins?" }, { it:"È vicino? È nuovo? Chi viene?", en:"Is it near? Is it new? Who's coming?" }], ok:0, good:"Giusto!", bad:"Quasi!", fact:"Tre domande semplici, ma le risposte sono difficili.", factEn:"Three simple questions, but the answers are hard." } },
    { type:"story", cta:"Continua", blocks:[
      { k:"h", t:"Le regole nel mondo" },
      { k:"photo", f:"parlamento" },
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
      { k:"p", it:"Non c'è una risposta per tutti. Ma ora conosci i fatti, e puoi decidere anche tu.", en:"There's no answer for everyone. But now you know the facts, and you can decide too." }, { k:"fox", it:"Io non ho ancora deciso. E tu?", en:"I haven't decided yet. And you?" }
    ]},
    /* question 4 · format G "Ripeti a voce" (speaking) */
    { type:"quiz", q:"ripeti", cta:"Continua", line:"Ora posso decidere anche io.", en:"Now I can decide too." },
    { type:"story", cta:"Finisci la lezione", blocks:[
      { k:"h", t:"Fine del viaggio" },
      { k:"p", it:"Da una fattoria fino alle domande di oggi: hai fatto un lungo viaggio!", en:"From a farm to today's questions: you've come a long way!" },
      { k:"p", it:"Grazie, e alla prossima!", en:"Thank you, and see you next time!" }
    ]},
    { type:"end" }
  ],
  next: null,
  words: [ { it:"decidere", en:"to decide" }, { it:"la regola", en:"the rule" }, { it:"giusto", en:"right, fair" }, { it:"vietare", en:"to ban" } ]
}
};

/* ============================================================
   WORDS OF THIS COURSE
   Added to the shared dictionary (lessons/shared/ll-words.js); here a word can also get another meaning.
   ============================================================ */
Object.assign(GLOSS, {
  "deciso":"decided", "volpe":"fox", "tredicimila":"thirteen thousand", "farlo":"do it", "furba":"clever",
  "ricevono":"(they) receive", "generazione":"generation", "spande":"si spande = spreads", "diminuiscono":"(they) decline, become fewer", "pochissime":"very few",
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
  coverLupi:{ src:"../../images/cover-chi-lupi.avif", alt:"Un lupo grigio guarda dritto verso di te", pos:"50% 50%", cap:"Un lupo grigio.", credit:"Cephas", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Canis_lupus_PO.jpg" },
  maiale:{ cover:"../../images/cover-chi-maiali.avif", src:"../../images/ph-piglet.avif", alt:"Un maialino in piedi in un prato, alla luce del tramonto", pos:"28% 50%", cap:"Un maialino.", credit:"Basile Morin", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Standing_piglet_at_golden_hour_in_Don_Det_Laos.jpg" },
  zanzara:{ cover:"../../images/cover-chi-zanzare.avif", src:"../../images/ph-mosquito.avif", alt:"Una zanzara Anopheles gambiae sulla pelle, molto da vicino", pos:"50% 50%", cap:"Anopheles gambiae, la zanzara della malaria.", credit:"CDC / James D. Gathany", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg" },
  direwolf:{ src:"../../images/ig-direwolf-restoration.avif", alt:"Un disegno di un metalupo che cammina", pos:"50% 50%", cap:"Il metalupo, come lo immaginano gli scienziati.", credit:"Erwin S. Christman", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg" },
  lion:{ src:"../../images/ig-lion.avif", alt:"Foto 2", pos:"55% 40%", cap:"", credit:"William Warby", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Panthera_leo_(male)_Colchester_Zoo.jpg" },
  mammut:{ src:"../../images/ig-mammut-909a3b.avif", alt:"Foto 3", pos:"50% 50%", cap:"", credit:"Royal BC Museum, Wikimedia Commons", license:"CC BY-SA", url:"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg" },
  skullwall:{ src:"../../images/ig-direwolf-wall.avif", alt:"Un muro arancione con tanti crani di metalupo", pos:"50% 50%", cap:"Il muro dei crani di metalupo a La Brea, Los Angeles.", credit:"Maarten Heerlien", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg" },
  embrione:{ src:"../../images/cc-embrione.svg", alt:"Disegno: un embrione di quattro cellule", pos:"50% 45%", cap:"Un embrione di poche cellule.", credit:"", license:"", url:"" },
  atene:{ cover:"../../images/cover-chi-decide.avif", src:"../../images/2c742f916d27.avif", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", pos:"50% 40%", cap:"La Scuola di Atene di Raffaello.", credit:"Raffaello, pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg" },
  rondine:{ src:"../../images/ch-rondine.avif", alt:"Una rondine vola sull'acqua", pos:"50% 50%", cap:"Una rondine cerca insetti da mangiare.", credit:"Cindy kuiphuis", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Boerenzwaluw.jpg" },
  lupo:{ src:"../../images/ch-lupo.avif", alt:"Un lupo rosso guarda verso di te", pos:"50% 50%", cap:"Un lupo rosso.", credit:"Red Wolf Recovery Program", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Captive_male_red_wolf_-_6189869328.jpg" },
  parlamento:{ src:"../../images/ch-parlamento.avif", alt:"La grande sala del Parlamento europeo, piena di persone", pos:"50% 50%", cap:"Il Parlamento europeo, a Strasburgo.", credit:"Diliff", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg" }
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
  return `<rect y="-10" width="400" height="170" fill="#eef3f6"/>
    <text x="95" y="10" text-anchor="middle" font-size="16.5" font-weight="700" fill="#5a4f44">senza gene drive</text><text x="304" y="10" text-anchor="middle" font-size="16.5" font-weight="700" fill="#5a4f44">con il gene drive</text>
    <g transform="translate(10 6)">${gdGrid(GDN0[g], GDR0[g], "#c0392b", GDN0[pg], GDR0[pg])}</g>
    <path d="M200 20 V150" stroke="#d8d2c6" stroke-width="2" stroke-dasharray="4 4"/>
    <g transform="translate(220 6)">${gdGrid(GDN[g], GDR[g], "#c0392b", GDN[pg], GDR[pg])}</g>`;
}
function gdHTML(){
  const g = GD.g;
  return `<div class="ix" id="ixgd">${ixHead("Esplora · generazioni", "Un gene che si copia da solo", `gen. ${g+1}/6`)}
  <svg viewBox="0 -10 400 170" class="ixsvg" id="gdsvg" role="img" aria-label="Due gruppi di zanzare: a sinistra il gene rosso resta raro, a destra si spande a tutte e poi le zanzare diminuiscono.">${gdScene(g)}</svg>
  ${ixText(...GDTXT[g])}</div>`;
}
window.gdGo = function(d){
  const pg = GD.g; GD.g = Math.max(0, Math.min(5, GD.g + d)); const el = document.getElementById("ixgd"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#gdsvg").innerHTML = gdScene(GD.g, d===0 ? GD.g : pg); el.querySelector(".ixc").textContent = `gen. ${GD.g+1}/6`;
  el.querySelector(".ixinfo").outerHTML = ixText(...GDTXT[GD.g]);
  try{ say(GDTXT[GD.g][0]); }catch(e){}
};
/* the big bottom button moves this card on, step by step */
STEPPERS.driveIx = { n:()=>6, get:()=>GD.g, label:"Next generation", back:"‹", set:k=>gdGo(k - GD.g) };

/* ============================================================
   DRAWINGS
   ============================================================ */
const FIG = {
  /* lesson 1 · first page: a farm with pigs */
  fattoria: ()=>`<div class="fig venice"><svg viewBox="0 0 400 240" role="img" aria-label="Disegno: una fattoria con un recinto e tre maiali rosa; uno è sdraiato e ha la febbre."><defs><linearGradient id="faS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc4e2"/><stop offset="1" stop-color="#fdf0d6"/></linearGradient><linearGradient id="faG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3c777"/><stop offset="1" stop-color="#6f9a4c"/></linearGradient><radialGradient id="pigG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fbd0d0"/><stop offset="0.6" stop-color="#f0a8b0"/><stop offset="1" stop-color="#d58590"/></radialGradient><linearGradient id="faB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4553a"/><stop offset="1" stop-color="#8f3524"/></linearGradient></defs><rect width="400" height="240" fill="url(#faS)"/><circle cx="334" cy="44" r="17" fill="#fff3bf"/><circle cx="334" cy="44" r="28" fill="#fff3bf" opacity=".35"/><g transform="translate(210 42) scale(1)" fill="#fff" opacity="0.8"><path d="M-26 6 Q-30 -4 -18 -5 Q-14 -16 -2 -12 Q8 -20 16 -9 Q28 -10 26 6Z"/></g><g transform="translate(286 72) scale(0.7)" fill="#fff" opacity="0.6"><path d="M-26 6 Q-30 -4 -18 -5 Q-14 -16 -2 -12 Q8 -20 16 -9 Q28 -10 26 6Z"/></g><path d="M0 128 Q90 96 200 120 Q310 92 400 118 V170 H0Z" fill="#b9d290"/><path d="M0 146 Q120 118 240 142 Q330 126 400 140 V240 H0Z" fill="url(#faG)"/><g transform="translate(186 138) scale(1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(214 142) scale(0.8)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#5f8f4c"/><circle cx="-7" cy="-16" r="7.5" fill="#537d42"/><circle cx="7" cy="-16" r="8" fill="#4c723c"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(380 140) scale(1.1)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#4f7f43"/><circle cx="-7" cy="-16" r="7.5" fill="#456f3a"/><circle cx="7" cy="-16" r="8" fill="#3f6535"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><g transform="translate(356 144) scale(0.8)"><path d="M-2 0 L-1 -14 H1 L2 0Z" fill="#6b4a30"/><circle cx="0" cy="-22" r="11" fill="#5f8f4c"/><circle cx="-7" cy="-16" r="7.5" fill="#537d42"/><circle cx="7" cy="-16" r="8" fill="#4c723c"/><circle cx="-3" cy="-26" r="6" fill="#fff" opacity=".12"/></g><ellipse cx="80" cy="178" rx="74" ry="8" fill="#2b1a10" opacity="0.2"/><path d="M22 100 L50 62 L82 48 L114 62 L142 100 V176 H22Z" fill="url(#faB)"/><path d="M16 104 L47 60 L82 44 L117 60 L148 104 L138 104 L112 68 L82 54 L52 68 L26 104Z" fill="#f4e8d6"/><g stroke="#7a2c1c" stroke-width="1" opacity=".5"><path d="M30 104 V176"/><path d="M39 104 V176"/><path d="M48 104 V176"/><path d="M57 104 V176"/><path d="M66 104 V176"/><path d="M75 104 V176"/><path d="M84 104 V176"/><path d="M93 104 V176"/><path d="M102 104 V176"/><path d="M111 104 V176"/><path d="M120 104 V176"/><path d="M129 104 V176"/><path d="M138 104 V176"/></g><rect x="58" y="116" width="48" height="60" fill="#6d2718" stroke="#f4e8d6" stroke-width="3"/><path d="M58 116 L106 176 M106 116 L58 176 M82 116 V176" stroke="#f4e8d6" stroke-width="2.500"/><rect x="70" y="74" width="24" height="22" fill="#4a1d14" stroke="#f4e8d6" stroke-width="3"/><path d="M72 95 q10 -9 20 0z" fill="#e6c066"/><g fill="#8a5f3c" stroke="#6b4527" stroke-width=".8"><path d="M158 138 l3 -4 l3 4 v42 h-6z"/><path d="M196 138 l3 -4 l3 4 v42 h-6z"/><path d="M234 138 l3 -4 l3 4 v42 h-6z"/><path d="M272 138 l3 -4 l3 4 v42 h-6z"/><path d="M310 138 l3 -4 l3 4 v42 h-6z"/><path d="M348 138 l3 -4 l3 4 v42 h-6z"/><path d="M386 138 l3 -4 l3 4 v42 h-6z"/><path d="M156 148 h244 v5 h-244z M156 164 h244 v5 h-244z"/></g><path d="M11 188 l-2 -5 M12 188 l0 -6 M13 188 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M64 205 l-2 -5 M65 205 l0 -6 M66 205 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M117 222 l-2 -5 M118 222 l0 -6 M119 222 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M170 193 l-2 -5 M171 193 l0 -6 M172 193 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M223 210 l-2 -5 M224 210 l0 -6 M225 210 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M276 227 l-2 -5 M277 227 l0 -6 M278 227 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M329 198 l-2 -5 M330 198 l0 -6 M331 198 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M382 215 l-2 -5 M383 215 l0 -6 M384 215 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M35 232 l-2 -5 M36 232 l0 -6 M37 232 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M88 203 l-2 -5 M89 203 l0 -6 M90 203 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M141 220 l-2 -5 M142 220 l0 -6 M143 220 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M194 191 l-2 -5 M195 191 l0 -6 M196 191 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M247 208 l-2 -5 M248 208 l0 -6 M249 208 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M300 225 l-2 -5 M301 225 l0 -6 M302 225 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M353 196 l-2 -5 M354 196 l0 -6 M355 196 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M6 213 l-2 -5 M7 213 l0 -6 M8 213 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M59 230 l-2 -5 M60 230 l0 -6 M61 230 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M112 201 l-2 -5 M113 201 l0 -6 M114 201 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M165 218 l-2 -5 M166 218 l0 -6 M167 218 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M218 189 l-2 -5 M219 189 l0 -6 M220 189 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M271 206 l-2 -5 M272 206 l0 -6 M273 206 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M324 223 l-2 -5 M325 223 l0 -6 M326 223 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M377 194 l-2 -5 M378 194 l0 -6 M379 194 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M30 211 l-2 -5 M31 211 l0 -6 M32 211 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M83 228 l-2 -5 M84 228 l0 -6 M85 228 l2 -5" stroke="#5a853c" stroke-width="1"/><path d="M136 199 l-2 -5 M137 199 l0 -6 M138 199 l2 -5" stroke="#5a853c" stroke-width="1"/><g transform="translate(222 186) scale(0.9 0.9)"><ellipse cx="0" cy="28" rx="36" ry="5" fill="#2b1a10" opacity="0.18"/><path d="M-20 10 L-21 27 H-14 L-12 12Z M14 12 L14 27 H21 L23 10Z" fill="#d98a94"/><path d="M-12 12 L-12 27 H-5 L-3 13Z M5 13 L5 27 H12 L14 12Z" fill="#eda4ac"/><path d="M-21 25 h7 v3 h-7z M-12 25 h7 v3 h-7z M5 25 h7 v3 h-7z M14 25 h7 v3 h-7z" fill="#6d4048"/><path d="M27 -4 q8 -2 6 -8 q-4 -3 -5 2 q1 4 7 1" stroke="#d98a94" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-28 0 Q-26 -17 0 -17 Q28 -17 29 0 Q29 16 0 16 Q-28 16 -28 0Z" fill="url(#pigG)"/><path d="M-18 -11 Q0 -17 18 -11" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/><path d="M-24 -13 Q-46 -18 -47 0 Q-46 13 -30 12 Q-20 8 -20 -6Z" fill="#f4b3b8"/><path d="M-26 -14 L-24 -25 L-15 -13Z" fill="#dc8a95"/><path d="M-38 -14 L-41 -23 L-31 -15Z" fill="#eda4ac"/><ellipse cx="-47" cy="2" rx="4.600" ry="6.400" fill="#e08c98"/><ellipse cx="-48" cy="0" rx="1.100" ry="1.700" fill="#8a4450"/><ellipse cx="-47.500" cy="4.600" rx="1" ry="1.500" fill="#8a4450"/><circle cx="-35" cy="-4" r="1.900" fill="#33201f"/><circle cx="-35.600" cy="-4.700" r=".6" fill="#fff"/><path d="M-41 8 q4 3 8 0" stroke="#a85a66" stroke-width="1.300" fill="none"/></g><g transform="translate(306 184) scale(-0.8 0.8)"><ellipse cx="0" cy="28" rx="36" ry="5" fill="#2b1a10" opacity="0.18"/><path d="M-20 10 L-21 27 H-14 L-12 12Z M14 12 L14 27 H21 L23 10Z" fill="#d98a94"/><path d="M-12 12 L-12 27 H-5 L-3 13Z M5 13 L5 27 H12 L14 12Z" fill="#eda4ac"/><path d="M-21 25 h7 v3 h-7z M-12 25 h7 v3 h-7z M5 25 h7 v3 h-7z M14 25 h7 v3 h-7z" fill="#6d4048"/><path d="M27 -4 q8 -2 6 -8 q-4 -3 -5 2 q1 4 7 1" stroke="#d98a94" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-28 0 Q-26 -17 0 -17 Q28 -17 29 0 Q29 16 0 16 Q-28 16 -28 0Z" fill="url(#pigG)"/><path d="M-18 -11 Q0 -17 18 -11" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/><path d="M-24 -13 Q-46 -18 -47 0 Q-46 13 -30 12 Q-20 8 -20 -6Z" fill="#f4b3b8"/><path d="M-26 -14 L-24 -25 L-15 -13Z" fill="#dc8a95"/><path d="M-38 -14 L-41 -23 L-31 -15Z" fill="#eda4ac"/><ellipse cx="-47" cy="2" rx="4.600" ry="6.400" fill="#e08c98"/><ellipse cx="-48" cy="0" rx="1.100" ry="1.700" fill="#8a4450"/><ellipse cx="-47.500" cy="4.600" rx="1" ry="1.500" fill="#8a4450"/><circle cx="-35" cy="-4" r="1.900" fill="#33201f"/><circle cx="-35.600" cy="-4.700" r=".6" fill="#fff"/><path d="M-41 8 q4 3 8 0" stroke="#a85a66" stroke-width="1.300" fill="none"/></g><g transform="rotate(4 300 214)"><g transform="translate(300 216) scale(0.9 0.9)"><ellipse cx="0" cy="16" rx="36" ry="5" fill="#2b1a10" opacity="0.18"/><path d="M27 -4 q8 -2 6 -8 q-4 -3 -5 2 q1 4 7 1" stroke="#d98a94" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-28 0 Q-26 -17 0 -17 Q28 -17 29 0 Q29 16 0 16 Q-28 16 -28 0Z" fill="url(#pigG)"/><path d="M-18 -11 Q0 -17 18 -11" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/><path d="M-24 -13 Q-46 -18 -47 0 Q-46 13 -30 12 Q-20 8 -20 -6Z" fill="#f4b3b8"/><path d="M-26 -14 L-24 -25 L-15 -13Z" fill="#dc8a95"/><path d="M-38 -14 L-41 -23 L-31 -15Z" fill="#eda4ac"/><ellipse cx="-47" cy="2" rx="4.600" ry="6.400" fill="#e08c98"/><ellipse cx="-48" cy="0" rx="1.100" ry="1.700" fill="#8a4450"/><ellipse cx="-47.500" cy="4.600" rx="1" ry="1.500" fill="#8a4450"/><path d="M-37 -4 l5 3 M-32 -4 l-5 3" stroke="#4a2a30" stroke-width="1.600"/></g></g><g transform="translate(262 184) rotate(18)"><rect x="-3.500" y="-16" width="7" height="24" rx="3.500" fill="#fff" stroke="#9a8a80"/><path d="M0 -10 V7" stroke="#d43a2c" stroke-width="2.600" stroke-linecap="round"/><circle cx="0" cy="8" r="4.600" fill="#d43a2c"/></g><g transform="translate(136 226) scale(1 1)"><ellipse cx="0" cy="0" rx="13" ry="3" fill="#2b1a10" opacity="0.18"/><path d="M-7 -30 L-6 -2 H-1 L0 -24 L1 -2 H6 L7 -30Z" fill="#4f74a0"/><path d="M0 -24 L1 -2 H6 L7 -30 H1Z" fill="#3f5c80"/><path d="M-8 0 q0 -4 7 -3 v3z M1 0 v-3 q8 0 8 3z" fill="#2b1c14"/><path d="M-9 -47 Q-8 -52 0 -52 Q8 -52 9 -47 L8 -27 H-8Z" fill="#4f74a0"/><path d="M2 -52 Q8 -52 9 -47 L8 -27 H3Z" fill="#405f83"/><path d="M-9 -46 Q-13 -38 -10 -28 M9 -46 Q16 -40 20 -36" fill="none" stroke="#405f83" stroke-width="4.6" stroke-linecap="round"/><circle cx="-10" cy="-28" r="2.5" fill="#c98d62"/><circle cx="20" cy="-36" r="2.5" fill="#c98d62"/><path d="M-2.4 -55 h4.8 v5 q-2.4 2 -4.8 0z" fill="#aa7753"/><ellipse cx="0" cy="-60" rx="5.6" ry="6.4" fill="#c98d62"/><path d="M-6 -60 Q-7 -69 0 -69 Q7 -69 6 -60 Q4 -65 -1 -64.6 Q-5 -64.6 -6 -60Z" fill="#3a2618"/><ellipse cx="0" cy="-65" rx="13" ry="3.4" fill="#e2bd6c"/><path d="M-6 -65 Q-6 -74 0 -74 Q6 -74 6 -65Z" fill="#efd08a"/><path d="M-6 -66 q6 2 12 0" stroke="#b5532e" stroke-width="1.8" fill="none"/></g><path d="M150 186 h14 l-2 14 h-10z" fill="#9aa6b0"/><path d="M151 186 q6 -9 12 0" stroke="#6f7c87" stroke-width="1.400" fill="none"/></svg><div class="cap">Una fattoria di maiali.</div></div>`,
  /* lesson 1: the door of the virus */
  porta: ()=>`<div class="fig venice"><svg viewBox="0 0 400 210" role="img" aria-label="Disegno: due cellule; nella prima il virus entra da una porta aperta; nella seconda la porta ha un pezzo in meno e il virus resta fuori.">
    <rect width="400" height="210" rx="14" fill="#f4f1ea"/>
    ${[[100,"aperta",true],[300,"chiusa",false]].map(([x,t,open])=>`<g transform="translate(${x} 110)"><circle r="70" fill="#fde3e8" stroke="#d9819a" stroke-width="3"/><circle r="18" fill="#e9a0b0"/>
      <g transform="translate(0 -70)"><rect x="-14" y="-6" width="28" height="18" rx="3" fill="#7d5a3a"/>${open?`<rect x="-10" y="-2" width="20" height="14" fill="#fde3e8"/>`:`<path d="M-10 -2 h20 v14 h-20z" fill="#5e4128"/><path d="M-6 4 h12" stroke="#c0503a" stroke-width="3"/>`}</g>
      <g transform="translate(${open?0:28} ${open?-58:-98}) scale(.5)"><path d="M0 -22 l11 7 v14 l-11 7 l-11 -7 v-14z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="3"/><path d="M0 6 v14 M0 20 l-8 8 M0 20 l8 8" stroke="#6a52a3" stroke-width="3"/></g>
      <text y="96" text-anchor="middle" font-size="15" fill="#6b5444">porta ${t}</text></g>`).join("")}
    <path d="M186 110 h28" stroke="#8a8278" stroke-width="2.5"/><path d="M208 104 l6 6 -6 6" fill="none" stroke="#8a8278" stroke-width="2.5"/>
  </svg><div class="cap">CRISPR toglie un pezzo della porta CD163.</div></div>`,
  /* lesson 2 · first page: the cages in Terni */
  gabbie: ()=>`<div class="fig venice"><svg viewBox="0 0 400 240" role="img" aria-label="Disegno: un laboratorio con tre grandi gabbie di rete piene di piccole zanzare; una scienziata in camice guarda dentro."><defs><linearGradient id="gaW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5e4ec"/><stop offset="1" stop-color="#eef5f8"/></linearGradient><linearGradient id="gaC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdfe"/><stop offset="1" stop-color="#d9e6ed"/></linearGradient><linearGradient id="gaF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9bac5"/><stop offset="1" stop-color="#7f929f"/></linearGradient></defs><rect width="400" height="240" fill="url(#gaW)"/><g fill="#fff"><path d="M40 0 h90 l-6 10 h-78z M260 0 h90 l-6 10 h-78z"/></g><path d="M46 10 h78 L150 60 H20Z M266 10 h78 L370 60 H240Z" fill="#fff" opacity=".35"/><rect y="186" width="400" height="54" fill="url(#gaF)"/><path d="M0 186 H400" stroke="#dbe6ec" stroke-width="2"/><ellipse cx="160" cy="194" rx="160" ry="8" fill="#2b1a10" opacity="0.18"/><rect x="12" y="42" width="98" height="140" fill="url(#gaC)"/><path d="M24 54 h74 v116 h-74z" fill="#fff" opacity=".35"/><g stroke="#8fa3b2" stroke-width=".5" opacity=".7"><path d="M19 42 v140"/><path d="M26 42 v140"/><path d="M33 42 v140"/><path d="M40 42 v140"/><path d="M47 42 v140"/><path d="M54 42 v140"/><path d="M61 42 v140"/><path d="M68 42 v140"/><path d="M75 42 v140"/><path d="M82 42 v140"/><path d="M89 42 v140"/><path d="M96 42 v140"/><path d="M103 42 v140"/><path d="M12 49 h98"/><path d="M12 56 h98"/><path d="M12 63 h98"/><path d="M12 70 h98"/><path d="M12 77 h98"/><path d="M12 84 h98"/><path d="M12 91 h98"/><path d="M12 98 h98"/><path d="M12 105 h98"/><path d="M12 112 h98"/><path d="M12 119 h98"/><path d="M12 126 h98"/><path d="M12 133 h98"/><path d="M12 140 h98"/><path d="M12 147 h98"/><path d="M12 154 h98"/><path d="M12 161 h98"/><path d="M12 168 h98"/><path d="M12 175 h98"/></g><g transform="translate(84 92) rotate(35) scale(0.9801153759300394)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(68 76) rotate(-3) scale(0.8835743580296722)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(85 93) rotate(8) scale(0.9751930630476908)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(53 129) rotate(29) scale(0.7505830580850122)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(42 114) rotate(-7) scale(0.8786793761461493)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(50 65) rotate(-25) scale(0.9516751031323303)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(33 123) rotate(-7) scale(0.9904309264327397)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(75 160) rotate(-48) scale(1.0448411787343967)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(31 142) rotate(-39) scale(0.9281240707496956)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><rect x="46" y="160" width="30" height="8" rx="2" fill="#5f9dbb"/><rect x="46" y="157" width="30" height="4" fill="#cfe8f2"/><rect x="12" y="42" width="98" height="140" fill="none" stroke="#6c7f8e" stroke-width="5"/><rect x="12" y="42" width="98" height="140" fill="none" stroke="#b9c8d2" stroke-width="1.500"/><rect x="120" y="42" width="98" height="140" fill="url(#gaC)"/><path d="M132 54 h74 v116 h-74z" fill="#fff" opacity=".35"/><g stroke="#8fa3b2" stroke-width=".5" opacity=".7"><path d="M127 42 v140"/><path d="M134 42 v140"/><path d="M141 42 v140"/><path d="M148 42 v140"/><path d="M155 42 v140"/><path d="M162 42 v140"/><path d="M169 42 v140"/><path d="M176 42 v140"/><path d="M183 42 v140"/><path d="M190 42 v140"/><path d="M197 42 v140"/><path d="M204 42 v140"/><path d="M211 42 v140"/><path d="M120 49 h98"/><path d="M120 56 h98"/><path d="M120 63 h98"/><path d="M120 70 h98"/><path d="M120 77 h98"/><path d="M120 84 h98"/><path d="M120 91 h98"/><path d="M120 98 h98"/><path d="M120 105 h98"/><path d="M120 112 h98"/><path d="M120 119 h98"/><path d="M120 126 h98"/><path d="M120 133 h98"/><path d="M120 140 h98"/><path d="M120 147 h98"/><path d="M120 154 h98"/><path d="M120 161 h98"/><path d="M120 168 h98"/><path d="M120 175 h98"/></g><g transform="translate(197 89) rotate(31) scale(0.8160268599603815)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(191 69) rotate(-23) scale(0.8603009740076836)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(160 90) rotate(-3) scale(1.0030139223664518)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(152 71) rotate(-10) scale(0.9971832162538911)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(170 74) rotate(-13) scale(0.8487531006354978)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(159 82) rotate(15) scale(0.9257844438263366)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(146 112) rotate(-25) scale(0.8230733825668333)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(135 70) rotate(7) scale(0.7515111897400599)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(181 108) rotate(38) scale(1.0317930475922692)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><rect x="154" y="160" width="30" height="8" rx="2" fill="#5f9dbb"/><rect x="154" y="157" width="30" height="4" fill="#cfe8f2"/><rect x="120" y="42" width="98" height="140" fill="none" stroke="#6c7f8e" stroke-width="5"/><rect x="120" y="42" width="98" height="140" fill="none" stroke="#b9c8d2" stroke-width="1.500"/><rect x="228" y="42" width="98" height="140" fill="url(#gaC)"/><path d="M240 54 h74 v116 h-74z" fill="#fff" opacity=".35"/><g stroke="#8fa3b2" stroke-width=".5" opacity=".7"><path d="M235 42 v140"/><path d="M242 42 v140"/><path d="M249 42 v140"/><path d="M256 42 v140"/><path d="M263 42 v140"/><path d="M270 42 v140"/><path d="M277 42 v140"/><path d="M284 42 v140"/><path d="M291 42 v140"/><path d="M298 42 v140"/><path d="M305 42 v140"/><path d="M312 42 v140"/><path d="M319 42 v140"/><path d="M228 49 h98"/><path d="M228 56 h98"/><path d="M228 63 h98"/><path d="M228 70 h98"/><path d="M228 77 h98"/><path d="M228 84 h98"/><path d="M228 91 h98"/><path d="M228 98 h98"/><path d="M228 105 h98"/><path d="M228 112 h98"/><path d="M228 119 h98"/><path d="M228 126 h98"/><path d="M228 133 h98"/><path d="M228 140 h98"/><path d="M228 147 h98"/><path d="M228 154 h98"/><path d="M228 161 h98"/><path d="M228 168 h98"/><path d="M228 175 h98"/></g><g transform="translate(268 131) rotate(9) scale(0.8291138278439026)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(312 135) rotate(8) scale(0.9938351190614005)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(258 67) rotate(-34) scale(1.051792422343666)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(279 146) rotate(2) scale(1.0765068932822892)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(279 104) rotate(43) scale(0.95956751770116)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(291 130) rotate(22) scale(0.8200666355781775)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(251 130) rotate(31) scale(0.9509911852607446)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(295 121) rotate(43) scale(1.0349796796344242)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><g transform="translate(283 90) rotate(46) scale(0.9574420846544741)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><rect x="262" y="160" width="30" height="8" rx="2" fill="#5f9dbb"/><rect x="262" y="157" width="30" height="4" fill="#cfe8f2"/><rect x="228" y="42" width="98" height="140" fill="none" stroke="#6c7f8e" stroke-width="5"/><rect x="228" y="42" width="98" height="140" fill="none" stroke="#b9c8d2" stroke-width="1.500"/><g transform="translate(348 226) scale(1.8 1.8)"><ellipse cx="0" cy="0" rx="13" ry="3" fill="#2b1a10" opacity="0.18"/><path d="M-4 -3 h3 v3 h-4z M1 -3 h3 l1 3 h-4z" fill="#2b1c14"/><path d="M-6 -34 Q-10 -14 -12 -3 Q0 1 12 -3 Q10 -14 6 -34Z" fill="#e3ebef"/><path d="M1 -34 Q3 -14 3 -1 Q8 -1.5 12 -3 Q10 -14 6 -34Z" fill="#bec5c8"/><path d="M-8 -47 Q-7 -52 0 -52 Q7 -52 8 -47 L6 -33 H-6Z" fill="#f7fafb"/><path d="M2 -52 Q7 -52 8 -47 L6 -33 H2Z" fill="#cacdcd"/><path d="M-8 -46 Q-13 -36 -16 -34 M8 -46 Q12 -40 6 -36" fill="none" stroke="#cacdcd" stroke-width="4.6" stroke-linecap="round"/><circle cx="-16" cy="-34" r="2.5" fill="#c98d62"/><circle cx="6" cy="-36" r="2.5" fill="#c98d62"/><path d="M-2.4 -55 h4.8 v5 q-2.4 2 -4.8 0z" fill="#aa7753"/><path d="M-7 -60 Q-9 -48 -5 -49 H5 Q9 -48 7 -60Z" fill="#5a3420"/><ellipse cx="0" cy="-60" rx="5.6" ry="6.4" fill="#c98d62"/><path d="M-6 -60 Q-7 -69 0 -69 Q7 -69 6 -60 Q4 -65 -1 -64.6 Q-5 -64.6 -6 -60Z" fill="#5a3420"/></g><g transform="translate(340 166)"><rect x="-13" y="-10" width="19" height="25" rx="2" fill="#8a5a34"/><rect x="-11" y="-7" width="15" height="20" fill="#fff"/><path d="M-9 -3 h11 M-9 1 h11 M-9 5 h8" stroke="#9aa6b0" stroke-width="1.300"/></g></svg><div class="cap">Le gabbie delle zanzare a Terni.</div></div>`,
  /* lesson 4 · first page: the conference in Hong Kong */
  congresso: ()=>`<div class="fig venice"><svg viewBox="0 0 400 240" role="img" aria-label="Disegno: una grande sala di congresso con uno schermo, un uomo che parla al microfono e tante persone sedute che ascoltano."><defs><linearGradient id="cgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16202e"/><stop offset="1" stop-color="#2c3e54"/></linearGradient><linearGradient id="cgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfeff"/><stop offset="1" stop-color="#d5e6f4"/></linearGradient><linearGradient id="cgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ff"/><stop offset="1" stop-color="#2c3e54"/></linearGradient></defs><rect width="400" height="240" fill="url(#cgW)"/><g fill="#0f1722" opacity=".5"><path d="M0 0 h26 v170 h-26z M374 0 h26 v170 h-26z M34 0 h14 v170 h-14z M352 0 h14 v170 h-14z"/></g><path d="M84 18 L20 190 H380 L316 18Z" fill="url(#cgL)" opacity=".16"/><rect x="80" y="14" width="240" height="116" rx="5" fill="#0c131c"/><rect x="86" y="20" width="228" height="104" rx="2" fill="url(#cgS)"/><g stroke-width="2.400" fill="none"><path d="M104 32 h24" transform="translate(0 0)" stroke="#3f9a5a"/><path d="M104 40 h19.5" transform="translate(2.2 0)" stroke="#d9534f"/><path d="M104 48 h7.8" transform="translate(8.1 0)" stroke="#3f7fbf"/><path d="M104 56 h6.8" transform="translate(8.6 0)" stroke="#e0a03a"/><path d="M104 64 h18.9" transform="translate(2.5 0)" stroke="#3f9a5a"/><path d="M104 72 h24" transform="translate(0 0)" stroke="#d9534f"/><path d="M104 80 h20.1" transform="translate(2 0)" stroke="#3f7fbf"/><path d="M104 88 h8.7" transform="translate(7.6 0)" stroke="#e0a03a"/><path d="M104 96 h5.9" transform="translate(9.1 0)" stroke="#3f9a5a"/><path d="M104 104 h18.3" transform="translate(2.8 0)" stroke="#d9534f"/><path d="M104 112 h23.9" transform="translate(0 0)" stroke="#3f7fbf"/><path d="M104 30 C104 50 128 50 128 66 S104 86 104 114 M128 30 C128 50 104 50 104 66 S128 86 128 114" stroke="#33506e"/></g><text x="216" y="66" text-anchor="middle" font-size="17" font-weight="700" fill="#1f3247">Human Genome</text><text x="216" y="86" text-anchor="middle" font-size="17" font-weight="700" fill="#1f3247">Editing</text><text x="216" y="106" text-anchor="middle" font-size="15" fill="#4d647b">Hong Kong · 2018</text><path d="M0 150 H400 V180 H0Z" fill="#6b4a34"/><path d="M0 150 H400 V154 H0Z" fill="#96694a"/><g transform="translate(112 0)"><g transform="translate(200 168) scale(1.2 1.2)"><ellipse cx="0" cy="0" rx="13" ry="3" fill="#2b1a10" opacity="0.18"/><path d="M-7 -30 L-6 -2 H-1 L0 -24 L1 -2 H6 L7 -30Z" fill="#2b3442"/><path d="M0 -24 L1 -2 H6 L7 -30 H1Z" fill="#222934"/><path d="M-8 0 q0 -4 7 -3 v3z M1 0 v-3 q8 0 8 3z" fill="#2b1c14"/><path d="M-9 -47 Q-8 -52 0 -52 Q8 -52 9 -47 L8 -27 H-8Z" fill="#e9eef3"/><path d="M2 -52 Q8 -52 9 -47 L8 -27 H3Z" fill="#bfc3c7"/><path d="M-9 -46 Q-16 -40 -14 -32 M9 -46 Q16 -40 14 -32" fill="none" stroke="#bfc3c7" stroke-width="4.6" stroke-linecap="round"/><circle cx="-14" cy="-32" r="2.5" fill="#dcae86"/><circle cx="14" cy="-32" r="2.5" fill="#dcae86"/><path d="M-2.4 -55 h4.8 v5 q-2.4 2 -4.8 0z" fill="#bb9371"/><ellipse cx="0" cy="-60" rx="5.6" ry="6.4" fill="#dcae86"/><path d="M-6 -60 Q-7 -69 0 -69 Q7 -69 6 -60 Q4 -65 -1 -64.6 Q-5 -64.6 -6 -60Z" fill="#17120f"/></g><path d="M176 128 h48 l-5 42 h-38z" fill="#8a5f42"/><path d="M172 124 h56 v6 h-56z" fill="#b2825e"/><path d="M208 124 q2 -14 -4 -18" stroke="#111" stroke-width="1.600" fill="none"/><ellipse cx="203" cy="105" rx="3" ry="2.200" fill="#111"/></g><path d="M-4.6 202 Q-4.6 190 6.4 190 Q17.4 190 17.4 202Z" fill="#6a5240"/><circle cx="6.4" cy="184" r="6" fill="#2b1d18"/><path d="M2.4 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M21.1 202 Q21.1 190 32.1 190 Q43.1 190 43.1 202Z" fill="#33475c"/><circle cx="32.1" cy="184" r="6" fill="#4a3020"/><path d="M28.1 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M43.8 202 Q43.8 190 54.8 190 Q65.8 190 65.8 202Z" fill="#2f3c50"/><circle cx="54.8" cy="184" r="6" fill="#1f1a1c"/><path d="M50.8 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M73.6 202 Q73.6 190 84.6 190 Q95.6 190 95.6 202Z" fill="#4d3b55"/><circle cx="84.6" cy="184" r="6" fill="#2b1d18"/><path d="M80.6 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M95.9 202 Q95.9 190 106.9 190 Q117.9 190 117.9 202Z" fill="#3c5a55"/><circle cx="106.9" cy="184" r="6" fill="#6b4a2e"/><path d="M102.9 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M122.1 202 Q122.1 190 133.1 190 Q144.1 190 144.1 202Z" fill="#3c5a55"/><circle cx="133.1" cy="184" r="6" fill="#2b1d18"/><path d="M129.1 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M143.4 202 Q143.4 190 154.4 190 Q165.4 190 165.4 202Z" fill="#6a5240"/><circle cx="154.4" cy="184" r="6" fill="#2b1d18"/><path d="M150.4 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M171.7 202 Q171.7 190 182.7 190 Q193.7 190 193.7 202Z" fill="#4d3b55"/><circle cx="182.7" cy="184" r="6" fill="#6b4a2e"/><path d="M178.7 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M192.5 202 Q192.5 190 203.5 190 Q214.5 190 214.5 202Z" fill="#6a5240"/><circle cx="203.5" cy="184" r="6" fill="#6b4a2e"/><path d="M199.5 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M221.4 202 Q221.4 190 232.4 190 Q243.4 190 243.4 202Z" fill="#33475c"/><circle cx="232.4" cy="184" r="6" fill="#6b4a2e"/><path d="M228.4 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M246 202 Q246 190 257 190 Q268 190 268 202Z" fill="#6a5240"/><circle cx="257" cy="184" r="6" fill="#6b4a2e"/><path d="M253 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M267.9 202 Q267.9 190 278.9 190 Q289.9 190 289.9 202Z" fill="#4d3b55"/><circle cx="278.9" cy="184" r="6" fill="#4a3020"/><path d="M274.9 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M291.8 202 Q291.8 190 302.8 190 Q313.8 190 313.8 202Z" fill="#33475c"/><circle cx="302.8" cy="184" r="6" fill="#6b4a2e"/><path d="M298.8 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M320.7 202 Q320.7 190 331.7 190 Q342.7 190 342.7 202Z" fill="#3c5a55"/><circle cx="331.7" cy="184" r="6" fill="#8a6a44"/><path d="M327.7 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M339.7 202 Q339.7 190 350.7 190 Q361.7 190 361.7 202Z" fill="#2f3c50"/><circle cx="350.7" cy="184" r="6" fill="#6b4a2e"/><path d="M346.7 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M368.6 202 Q368.6 190 379.6 190 Q390.6 190 390.6 202Z" fill="#2f3c50"/><circle cx="379.6" cy="184" r="6" fill="#6b4a2e"/><path d="M375.6 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M390.2 202 Q390.2 190 401.2 190 Q412.2 190 412.2 202Z" fill="#2f3c50"/><circle cx="401.2" cy="184" r="6" fill="#1f1a1c"/><path d="M397.2 181 q4 -3 8 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M2.5 225.2 Q2.5 210.8 15.7 210.8 Q28.9 210.8 28.9 225.2Z" fill="#4d3b55"/><circle cx="15.7" cy="203.6" r="7.2" fill="#1f1a1c"/><path d="M10.9 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M32.5 225.2 Q32.5 210.8 45.7 210.8 Q58.9 210.8 58.9 225.2Z" fill="#33475c"/><circle cx="45.7" cy="203.6" r="7.2" fill="#6b4a2e"/><path d="M40.9 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M61.9 225.2 Q61.9 210.8 75.1 210.8 Q88.3 210.8 88.3 225.2Z" fill="#6a5240"/><circle cx="75.1" cy="203.6" r="7.2" fill="#1f1a1c"/><path d="M70.3 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M97.7 225.2 Q97.7 210.8 110.9 210.8 Q124.1 210.8 124.1 225.2Z" fill="#2f3c50"/><circle cx="110.9" cy="203.6" r="7.2" fill="#8a6a44"/><path d="M106.1 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M125.9 225.2 Q125.9 210.8 139.1 210.8 Q152.3 210.8 152.3 225.2Z" fill="#3c5a55"/><circle cx="139.1" cy="203.6" r="7.2" fill="#59453a"/><path d="M134.3 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M153.2 225.2 Q153.2 210.8 166.4 210.8 Q179.6 210.8 179.6 225.2Z" fill="#4d3b55"/><circle cx="166.4" cy="203.6" r="7.2" fill="#59453a"/><path d="M161.6 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M183 225.2 Q183 210.8 196.2 210.8 Q209.4 210.8 209.4 225.2Z" fill="#6a5240"/><circle cx="196.2" cy="203.6" r="7.2" fill="#4a3020"/><path d="M191.4 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M216.7 225.2 Q216.7 210.8 229.9 210.8 Q243.1 210.8 243.1 225.2Z" fill="#4d3b55"/><circle cx="229.9" cy="203.6" r="7.2" fill="#6b4a2e"/><path d="M225.1 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M245.4 225.2 Q245.4 210.8 258.6 210.8 Q271.8 210.8 271.8 225.2Z" fill="#2f3c50"/><circle cx="258.6" cy="203.6" r="7.2" fill="#59453a"/><path d="M253.8 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M275.5 225.2 Q275.5 210.8 288.7 210.8 Q301.9 210.8 301.9 225.2Z" fill="#4d3b55"/><circle cx="288.7" cy="203.6" r="7.2" fill="#8a6a44"/><path d="M283.9 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M309.3 225.2 Q309.3 210.8 322.5 210.8 Q335.7 210.8 335.7 225.2Z" fill="#33475c"/><circle cx="322.5" cy="203.6" r="7.2" fill="#2b1d18"/><path d="M317.7 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M338.4 225.2 Q338.4 210.8 351.6 210.8 Q364.8 210.8 364.8 225.2Z" fill="#2f3c50"/><circle cx="351.6" cy="203.6" r="7.2" fill="#6b4a2e"/><path d="M346.8 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M368.1 225.2 Q368.1 210.8 381.3 210.8 Q394.5 210.8 394.5 225.2Z" fill="#33475c"/><circle cx="381.3" cy="203.6" r="7.2" fill="#4a3020"/><path d="M376.5 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M396.7 225.2 Q396.7 210.8 409.9 210.8 Q423.1 210.8 423.1 225.2Z" fill="#3c5a55"/><circle cx="409.9" cy="203.6" r="7.2" fill="#4a3020"/><path d="M405.1 200 q4.8 -3.6 9.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M-8.2 253.2 Q-8.2 235.8 7.8 235.8 Q23.7 235.8 23.7 253.2Z" fill="#3c5a55"/><circle cx="7.8" cy="227.1" r="8.7" fill="#2b1d18"/><path d="M2 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M32.4 253.2 Q32.4 235.8 48.4 235.8 Q64.3 235.8 64.3 253.2Z" fill="#6a5240"/><circle cx="48.4" cy="227.1" r="8.7" fill="#6b4a2e"/><path d="M42.6 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M71.5 253.2 Q71.5 235.8 87.5 235.8 Q103.4 235.8 103.4 253.2Z" fill="#33475c"/><circle cx="87.5" cy="227.1" r="8.7" fill="#6b4a2e"/><path d="M81.7 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M108.6 253.2 Q108.6 235.8 124.6 235.8 Q140.5 235.8 140.5 253.2Z" fill="#4d3b55"/><circle cx="124.6" cy="227.1" r="8.7" fill="#6b4a2e"/><path d="M118.8 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M150.6 253.2 Q150.6 235.8 166.5 235.8 Q182.5 235.8 182.5 253.2Z" fill="#2f3c50"/><circle cx="166.5" cy="227.1" r="8.7" fill="#1f1a1c"/><path d="M160.7 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M189.2 253.2 Q189.2 235.8 205.2 235.8 Q221.1 235.8 221.1 253.2Z" fill="#3c5a55"/><circle cx="205.2" cy="227.1" r="8.7" fill="#2b1d18"/><path d="M199.4 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M228.1 253.2 Q228.1 235.8 244 235.8 Q260 235.8 260 253.2Z" fill="#3c5a55"/><circle cx="244" cy="227.1" r="8.7" fill="#1f1a1c"/><path d="M238.2 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M264.4 253.2 Q264.4 235.8 280.3 235.8 Q296.3 235.8 296.3 253.2Z" fill="#2f3c50"/><circle cx="280.3" cy="227.1" r="8.7" fill="#1f1a1c"/><path d="M274.5 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M308.5 253.2 Q308.5 235.8 324.5 235.8 Q340.4 235.8 340.4 253.2Z" fill="#2f3c50"/><circle cx="324.5" cy="227.1" r="8.7" fill="#6b4a2e"/><path d="M318.7 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M342 253.2 Q342 235.8 358 235.8 Q373.9 235.8 373.9 253.2Z" fill="#5b4038"/><circle cx="358" cy="227.1" r="8.7" fill="#2b1d18"/><path d="M352.2 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/><path d="M382.2 253.2 Q382.2 235.8 398.2 235.8 Q414.1 235.8 414.1 253.2Z" fill="#3c5a55"/><circle cx="398.2" cy="227.1" r="8.7" fill="#6b4a2e"/><path d="M392.4 222.8 q5.8 -4.3 11.6 0" stroke="#9fc4e6" stroke-width="1.2" opacity=".5" fill="none"/></svg><div class="cap">Il congresso di Hong Kong, novembre 2018.</div></div>`,
  /* lesson 4: an embryo of a few cells */
  embrione: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: da una cellula a due, a quattro, a otto: un embrione nei primi giorni.">
    <rect width="400" height="200" rx="14" fill="#2a2036"/>
    ${[[60,1],[150,2],[245,4],[340,8]].map(([x,n])=>{ const r = n===1?30:n===2?20:n===4?16:12; const pts = n===1?[[0,0]]:n===2?[[-14,0],[14,0]]:n===4?[[-12,-12],[12,-12],[-12,12],[12,12]]:[[-14,-16],[0,-18],[14,-16],[-18,0],[18,0],[-12,16],[2,18],[14,14]];
      return `<g transform="translate(${x} 96)"><circle r="40" fill="none" stroke="#f3c6d4" stroke-width="3" opacity=".7"/>${pts.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#f6d2de" stroke="#c97a93" stroke-width="1.5"/>`).join("")}<text y="66" text-anchor="middle" font-size="15" fill="#f3c6d4">${n} ${n===1?"cellula":"cellule"}</text></g>`; }).join("")}
  </svg><div class="cap">Un embrione nei primi giorni.</div></div>`,
  /* lesson 5 · first page: a pair of scales */
  bilancia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 250" role="img" aria-label="Disegno: una bilancia; su un piatto i rischi, sull'altro le speranze: un maiale sano, una zanzara e un embrione."><defs><linearGradient id="biW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4f0"/><stop offset="1" stop-color="#fbf5ea"/></linearGradient><linearGradient id="biG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3cf6c"/><stop offset="1" stop-color="#a8761f"/></linearGradient><linearGradient id="biH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6418"/><stop offset="0.4" stop-color="#ffe9a4"/><stop offset="1" stop-color="#9c6e1e"/></linearGradient><radialGradient id="pigG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fbd0d0"/><stop offset="0.6" stop-color="#f0a8b0"/><stop offset="1" stop-color="#d58590"/></radialGradient><radialGradient id="biE" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f0b9cc"/></radialGradient></defs><rect width="400" height="250" fill="url(#biW)"/><rect y="214" width="400" height="36" fill="#a9784e"/><path d="M0 214 H400" stroke="#d5a878" stroke-width="3"/><ellipse cx="200" cy="226" rx="70" ry="7" fill="#2b1a10" opacity="0.3"/><path d="M150 224 Q152 210 180 208 H220 Q248 210 250 224Z" fill="url(#biG)"/><path d="M194 208 L196 62 H204 L206 208Z" fill="url(#biH)"/><ellipse cx="200" cy="150" rx="9" ry="6" fill="url(#biG)"/><g transform="rotate(-4 200 60)"><path d="M84 62 Q140 50 200 56 Q260 50 316 62 Q260 58 200 66 Q140 58 84 62Z" fill="url(#biG)" stroke="#8f6418" stroke-width="1"/></g><circle cx="200" cy="54" r="10" fill="url(#biG)" stroke="#8f6418"/><circle cx="197" cy="51" r="3" fill="#fff" opacity=".7"/><path d="M86 72 L42 138 M86 72 L130 138 M86 72 V134" stroke="#9a7434" stroke-width="1.500" stroke-dasharray="3 1.500"/><text x="86" y="130" text-anchor="middle" font-size="44" font-weight="800" fill="#8a3a2c">?</text><text x="58" y="130" text-anchor="middle" font-size="24" font-weight="800" fill="#b8604c">?</text><text x="114" y="130" text-anchor="middle" font-size="24" font-weight="800" fill="#b8604c">?</text><path d="M38 138 H134 Q126 158 86 158 Q46 158 38 138Z" fill="url(#biG)"/><ellipse cx="86" cy="138" rx="48" ry="6" fill="#f4d98c" stroke="#9a7020" stroke-width="1"/><path d="M314 56 L270 122 M314 56 L358 122 M314 56 V118" stroke="#9a7434" stroke-width="1.500" stroke-dasharray="3 1.500"/><g transform="translate(306 106) scale(0.5 0.5)"><ellipse cx="0" cy="28" rx="36" ry="5" fill="#2b1a10" opacity="0.18"/><path d="M-20 10 L-21 27 H-14 L-12 12Z M14 12 L14 27 H21 L23 10Z" fill="#d98a94"/><path d="M-12 12 L-12 27 H-5 L-3 13Z M5 13 L5 27 H12 L14 12Z" fill="#eda4ac"/><path d="M-21 25 h7 v3 h-7z M-12 25 h7 v3 h-7z M5 25 h7 v3 h-7z M14 25 h7 v3 h-7z" fill="#6d4048"/><path d="M27 -4 q8 -2 6 -8 q-4 -3 -5 2 q1 4 7 1" stroke="#d98a94" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-28 0 Q-26 -17 0 -17 Q28 -17 29 0 Q29 16 0 16 Q-28 16 -28 0Z" fill="url(#pigG)"/><path d="M-18 -11 Q0 -17 18 -11" stroke="#fff" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/><path d="M-24 -13 Q-46 -18 -47 0 Q-46 13 -30 12 Q-20 8 -20 -6Z" fill="#f4b3b8"/><path d="M-26 -14 L-24 -25 L-15 -13Z" fill="#dc8a95"/><path d="M-38 -14 L-41 -23 L-31 -15Z" fill="#eda4ac"/><ellipse cx="-47" cy="2" rx="4.600" ry="6.400" fill="#e08c98"/><ellipse cx="-48" cy="0" rx="1.100" ry="1.700" fill="#8a4450"/><ellipse cx="-47.500" cy="4.600" rx="1" ry="1.500" fill="#8a4450"/><circle cx="-35" cy="-4" r="1.900" fill="#33201f"/><circle cx="-35.600" cy="-4.700" r=".6" fill="#fff"/><path d="M-41 8 q4 3 8 0" stroke="#a85a66" stroke-width="1.300" fill="none"/></g><circle cx="340" cy="108" r="11" fill="url(#biE)" stroke="#d58aa4"/><g fill="#e59ab4" opacity=".8"><circle cx="336" cy="105" r="4"/><circle cx="343" cy="105" r="4"/><circle cx="339" cy="112" r="4"/></g><g transform="translate(318 82) rotate(-15) scale(1)"><path d="M0 0 L-9 -6 Q-11 -2 0 1 M0 0 L9 -6 Q11 -2 0 1" fill="#a9b8c4" opacity=".85"/><path d="M-1 -4 h2 l1 5 l-1.500 7 h-1 l-1.500 -7z" fill="#3a2f2a"/><circle cx="0" cy="-5" r="1.800" fill="#3a2f2a"/><path d="M0 -6 V-10 M-1 0 l-6 5 l-1 4 M1 0 l6 5 l1 4 M-1 2 l-3 8 M1 2 l3 8" stroke="#3a2f2a" stroke-width=".7" fill="none"/></g><path d="M266 122 H362 Q354 142 314 142 Q274 142 266 122Z" fill="url(#biG)"/><ellipse cx="314" cy="122" rx="48" ry="6" fill="#f4d98c" stroke="#9a7020" stroke-width="1"/><g font-size="15" font-weight="700" text-anchor="middle"><text x="86" y="182" fill="#8a3a2c">i rischi</text><text x="314" y="166" fill="#4a6a3a">le speranze</text></g></svg><div class="cap">Da una parte i rischi, dall'altra le speranze.</div></div>`,
  driveIx: ()=>gdHTML()
};

/* ============================================================
   PRACTICE AFTER A LESSON: words, sentences and photos for the two rounds of questions
   ============================================================ */
const PRACTICE = {"maiali": {"words": [["il maiale", "the pig"], ["la fattoria", "the farm"], ["ammalarsi", "to get ill"], ["la porta", "the door"], ["la febbre", "the fever"], ["il maialino", "the piglet"], ["togliere", "to remove"], ["d'accordo", "in agreement"]], "sents": [{"it": "Il virus entra da una porta.", "en": "The virus gets in through a door.", "gap": "entra", "opts": ["entra", "canta", "dorme"]}, {"it": "Il maiale non si ammala.", "en": "The pig doesn't get ill.", "gap": "ammala", "opts": ["ammala", "mangia", "chiude"]}], "order": [{"it": "I maiali hanno la febbre.", "en": "The pigs have a fever.", "trap": "ha"}, {"it": "La porta è chiusa per il virus.", "en": "The door is closed to the virus."}], "gram": [{"a": "", "b": "maiale sta bene.", "ok": "Il", "choices": ["Il", "La"], "en": "The pig is fine.", "why": "Maiale is masculine: il."}, {"a": "In molte", "b": "c'è un virus.", "ok": "fattorie", "choices": ["fattoria", "fattorie"], "en": "On many farms there's a virus.", "why": "Many: fattoria → fattorie."}]}, "zanzare": {"words": [["la zanzara", "the mosquito"], ["la gabbia", "the cage"], ["la malattia", "the disease"], ["scomparire", "to disappear"], ["l'uovo", "the egg"], ["la femmina", "the female"], ["copiare", "to copy"], ["fermare", "to stop"]], "sents": [{"it": "Le zanzare portano la malaria.", "en": "Mosquitoes carry malaria.", "gap": "portano", "opts": ["portano", "leggono", "vendono"]}, {"it": "Il gene si copia da solo.", "en": "The gene copies itself.", "gap": "copia", "opts": ["copia", "beve", "apre"]}], "order": [{"it": "Le zanzare restano nelle gabbie.", "en": "The mosquitoes stay in the cages.", "trap": "resta"}, {"it": "Le femmine non fanno più uova.", "en": "The females don't lay eggs any more."}], "gram": [{"a": "", "b": "zanzare restano nelle gabbie.", "ok": "Le", "choices": ["La", "Le"], "en": "The mosquitoes stay in the cages.", "why": "Many, feminine: le."}, {"a": "A Terni ci sono grandi", "b": ".", "ok": "gabbie", "choices": ["gabbia", "gabbie"], "en": "In Terni there are big cages.", "why": "Many: gabbia → gabbie."}]}, "lupi": {"words": [["il lupo", "the wolf"], ["il cucciolo", "the pup"], ["bianco", "white"], ["tornare", "to come back"], ["il dente", "the tooth"], ["il cranio", "the skull"], ["la modifica", "the change"], ["spendere", "to spend"]], "sents": [{"it": "Colossal presenta tre cuccioli.", "en": "Colossal presents three pups.", "gap": "cuccioli", "opts": ["cuccioli", "pomodori", "maiali"]}, {"it": "Il metalupo torna, forse.", "en": "The dire wolf comes back, maybe.", "gap": "torna", "opts": ["torna", "scrive", "cucina"]}], "order": [{"it": "I cuccioli sono grandi e bianchi.", "en": "The pups are big and white.", "trap": "è"}, {"it": "Romolo e Remo nascono nel 2024.", "en": "Romulus and Remus are born in 2024."}], "gram": [{"a": "I cuccioli sono", "b": ".", "ok": "bianchi", "choices": ["bianco", "bianchi"], "en": "The pups are white.", "why": "Many, masculine: bianchi."}, {"a": "", "b": "lupo grigio è più piccolo.", "ok": "Il", "choices": ["Il", "La"], "en": "The grey wolf is smaller.", "why": "Lupo is masculine: il."}]}, "gemelle": {"words": [["l'embrione", "the embryo"], ["le gemelle", "the twin girls"], ["la prigione", "the prison"], ["nascere", "to be born"], ["l'annuncio", "the announcement"], ["proteggere", "to protect"], ["il tribunale", "the court"], ["sicuro", "safe"]], "sents": [{"it": "Sono nate due gemelle.", "en": "Twin girls have been born.", "gap": "nate", "opts": ["nate", "mangiate", "lette"]}, {"it": "He Jiankui va in prigione.", "en": "He Jiankui goes to prison.", "gap": "prigione", "opts": ["prigione", "cucina", "fattoria"]}], "order": [{"it": "Nessuno sa se è sicura.", "en": "No one knows if it's safe."}, {"it": "Le bambine non erano malate.", "en": "The girls weren't ill.", "trap": "era"}], "gram": [{"a": "", "b": "gemelle stanno bene.", "ok": "Le", "choices": ["La", "Le"], "en": "The twins are fine.", "why": "Many, feminine: le."}, {"a": "Due", "b": "sono nate in Cina.", "ok": "gemelle", "choices": ["gemella", "gemelle"], "en": "Twin girls were born in China.", "why": "Many: gemella → gemelle."}]}, "decide": {"words": [["decidere", "to decide"], ["la regola", "the rule"], ["giusto", "right, fair"], ["vietare", "to ban"], ["il paese", "the country"], ["pagare", "to pay"], ["il coltello", "the knife"], ["la speranza", "the hope"]], "sents": [{"it": "Ogni paese ha le sue regole.", "en": "Every country has its own rules.", "gap": "regole", "opts": ["regole", "zanzare", "uova"]}, {"it": "Anche l'Italia lo vieta.", "en": "Italy bans it too.", "gap": "vieta", "opts": ["vieta", "canta", "porta"]}], "order": [{"it": "Ora posso decidere anche io.", "en": "Now I can decide too.", "trap": "può"}, {"it": "Chi paga la cura?", "en": "Who pays for the treatment?"}], "gram": [{"a": "", "b": "regole cambiano da paese a paese.", "ok": "Le", "choices": ["La", "Le"], "en": "The rules vary from country to country.", "why": "Many, feminine: le."}, {"a": "Molti", "b": "vietano questa modifica.", "ok": "paesi", "choices": ["paese", "paesi"], "en": "Many countries ban this change.", "why": "Many: paese → paesi."}]}};

/* what to read next, once the course is finished */
const RECS = [
  { href:"../crispr/", it:"CRISPR: le forbici del DNA", en:"CRISPR", img:"../../images/cover-crispr-forbici.avif" },
  { href:"../dna/", it:"Il libro della vita", en:"How DNA works", img:"../../images/cover-dna-modello.avif" },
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
