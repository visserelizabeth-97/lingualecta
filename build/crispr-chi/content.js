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
  ]
};
const OPTIONS = [], RIGHT = 0;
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

/* lesson 1: Il maiale che non si ammala */
let STEPS = [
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
];
let WARM = [
  { it:"il maiale", en:"the pig", c:["#d9819a","#b8607b","#934a61"] },
  { it:"la fattoria", en:"the farm", c:["#6f9a4a","#527a35","#3e5e28"] },
  { it:"ammalarsi", en:"to get ill", c:["#c0503a","#94392a","#742d21"] },
  { it:"la porta", en:"the door", c:["#a0724a","#7d5636","#5f4128"] }
];
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" opacity=".55"/></svg>';
let SPOTS = [];
const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
let NEXT_LESSON_URL = null;
let NEXT = { it:"Le zanzare di Terni", en:"The mosquitoes of Terni", img:"../../images/ph-mosquito.jpg", pos:"50% 50%", alt:"Una zanzara della malaria, molto da vicino", credit:"CDC / James D. Gathany", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg",
  qEn:"A lab in Umbria, a gene that copies itself, and a disease that kills half a million people a year." };
let DISCOVERY = { id:"crispr-chi/maiali:fact", it:"Il maiale senza PRRS", en:"The PRRS-proof pig",
  fact:"Togliendo un pezzo della proteina CD163, il virus PRRS non entra più nelle cellule del maiale. La FDA dice sì nel 2025.", factEn:"By removing a piece of the CD163 protein, the PRRS virus can no longer get into the pig's cells. The FDA said yes in 2025." };
let WORDS = [ { it:"il maiale", en:"the pig" }, { it:"la fattoria", en:"the farm" }, { it:"ammalarsi", en:"to get ill" }, { it:"la porta", en:"the door" } ];
let LESSON = { id:"maiali", n:1, it:"Il maiale che non si ammala", en:"The pig that doesn't get ill", key:"lingualecta:crispr-chi:maiali:v1",
  hero:"maiale", found:"maialino", kind:"lab", loot:"maialino", nextId:"zanzare", addSay:"Aggiunto al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è un maialino… con una porta chiusa per i virus!", en:"Look! There's a piglet in the chest… with a door shut to viruses!" },
  lab:{ n:25, sym:"Pr" } };

const MORE = {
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
  next: { it:"Il ritorno del metalupo", en:"The return of the dire wolf", img:"../../images/ig-direwolf-restoration.jpg", pos:"50% 50%", alt:"Un disegno di un metalupo che cammina", credit:"Erwin S. Christman", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg",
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
  next: { it:"Chi decide?", en:"Who decides?", img:"../../images/2c742f916d27.jpg", pos:"50% 40%", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", credit:"Raffaello, pubblico dominio", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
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
