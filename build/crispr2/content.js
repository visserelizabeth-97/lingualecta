const COURSE = {
  title: "Correggere una lettera",
  en: "CRISPR, part 2: medicine and food",
  chest: "crispr",
  lessons: [
    { id:"taglio", it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", min:6, ready:true },
    { id:"victoria", it:"La cura di Victoria", en:"Victoria's cure", min:6, ready:true },
    { id:"kj", it:"Il piccolo KJ", en:"Little KJ", min:6, ready:true },
    { id:"piatto", it:"CRISPR nel piatto", en:"CRISPR on your plate", min:6, ready:true }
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

/* lesson 1: Taglia, cuci, correggi */
let STEPS = [
  { type:"hero", cta:"Inizia" },
  { type:"warmup", cta:"Continua" },
  { type:"story", cta:"Continua", blocks:[
      { k:"label", t:"Dopo il taglio" },
      { k:"fig", f:"sarto" },
      { k:"p", it:"Benvenuto nel secondo corso su CRISPR! Ora sai che Cas9 è una forbice per il DNA. In questo corso la vediamo al lavoro: negli ospedali e nei campi.", en:"Welcome to the second CRISPR course! Now you know Cas9 is a pair of scissors for DNA. In this course we see it at work: in hospitals and in fields." },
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
  { type:"quiz", q:"slot", cta:"Continua", own:PG,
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
];
let WARM = [
  { it:"riparare", en:"to repair", c:["#1f8073","#16605a","#104a44"] },
  { it:"la matita", en:"the pencil", c:["#e0a03a","#b47d1d","#8f6214"] },
  { it:"la gomma", en:"the eraser", c:["#d07a9a","#a8587a","#86455f"] },
  { it:"lo strumento", en:"the tool", c:["#3f6fa3","#2a5079","#203e5e"] }
];
const FLAKE = '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8" opacity=".55"/></svg>';
let SPOTS = [];
const SIDE = { t:"translate(-50%, calc(-100% - 16px))", b:"translate(-50%, 16px)", l:"translate(calc(-100% - 16px), -50%)", r:"translate(16px, -50%)" };
const FOX_HEAD = "../../images/48a74b311806.svg";
let FOX_SRC = FOX_HEAD;
try{ const r = window.llLessonFox && window.llLessonFox("../../images/"); if(r){ FOX_SRC = r.src; if(r.wait) r.wait.then(u=>{ FOX_SRC = u; document.querySelectorAll("img.foximg").forEach(i=>{ i.src = u; }); }); } }catch(e){}
let NEXT_LESSON_URL = null;
let NEXT = { it:"La cura di Victoria", en:"Victoria's cure", img:"../../images/cr2-sangue.svg", pos:"50% 50%", alt:"Disegno: globuli rossi rotondi e globuli rossi a falce nel sangue", credit:"Disegno di LinguaLecta", url:"",
  qEn:"A woman from Mississippi, a disease of one letter, and the world's first CRISPR medicine." };
let DISCOVERY = { id:"crispr2/taglio:fact", it:"La matita del DNA", en:"The DNA pencil",
  fact:"Il base editing cambia una sola lettera del DNA senza tagliarlo, come una matita con la gomma.", factEn:"Base editing changes one letter of DNA without cutting it, like a pencil with an eraser." };
let WORDS = [ { it:"riparare", en:"to repair" }, { it:"la matita", en:"the pencil" }, { it:"la gomma", en:"the eraser" }, { it:"lo strumento", en:"the tool" } ];
let LESSON = { id:"taglio", n:1, it:"Taglia, cuci, correggi", en:"Cut, stitch, correct", key:"lingualecta:crispr2:taglio:v1",
  hero:"elica", found:"matita", kind:"lab", loot:"matita", nextId:"victoria", addSay:"Aggiunta al tuo laboratorio!",
  endFox:{ it:"Guarda! Nello scrigno c'è una matita con la gomma… per il DNA!", en:"Look! There's a pencil with an eraser in the chest… for DNA!" },
  lab:{ n:21, sym:"Be" } };

const MORE = {
victoria: {
  meta: { id:"victoria", n:2, it:"La cura di Victoria", en:"Victoria's cure", key:"lingualecta:crispr2:victoria:v1",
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
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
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
  meta: { id:"kj", n:3, it:"Il piccolo KJ", en:"Little KJ", key:"lingualecta:crispr2:kj:v1",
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
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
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
  next: { it:"CRISPR nel piatto", en:"CRISPR on your plate", img:"../../images/pizza-sanmarzano.jpg", pos:"50% 60%", alt:"Pomodori lunghi su una pianta: alcuni rossi, altri ancora verdi", credit:"Goldlocki", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg",
    qEn:"A tomato from Japan, a new law in Europe, and a question at the market." },
  disc: { id:"crispr2/kj:fact", it:"La bolla di grasso", en:"The fat bubble",
    fact:"Nel 2025 KJ è il primo bambino curato con una medicina CRISPR fatta solo per lui. La medicina arriva al fegato dentro piccolissime bolle di grasso.", factEn:"In 2025 KJ is the first child treated with a CRISPR medicine made just for him. The medicine reaches the liver inside tiny bubbles of fat." },
  words: [ { it:"il bambino", en:"the child, the baby" }, { it:"raro", en:"rare" }, { it:"il fegato", en:"the liver" }, { it:"su misura", en:"made to measure" } ]
},
piatto: {
  meta: { id:"piatto", n:4, it:"CRISPR nel piatto", en:"CRISPR on your plate", key:"lingualecta:crispr2:piatto:v1", last:true,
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
    { type:"quiz", q:"slot", cta:"Continua", own:PG,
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
    { type:"quiz", q:"toccafoto", cta:"Continua", p:"pomodori", ask:"Tocca un pomodoro ancora verde.", en:"Tap a tomato that's still green.",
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
