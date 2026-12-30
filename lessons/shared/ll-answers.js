/* LinguaLecta: is this answer right? (lessons/shared/ll-answers.js) The ONE place where something typed or said is checked: lessons, scenes and Practise all ask here.
   Two rules: a good answer is never wrong, and a typo is not a mistake.

   LLAnswer.check(given, answers, o)   { ok, slip, best, why, mask }
       answers  one good answer, or a list. All ways to write it from MORE (below) come with it
       o.lang   "en" for a translation into English (a word may have several meanings: "car; machine")
       o.exact  dictation: every word that was said, no other words. Typos are still fine
       o.strict grammar: nothing about an ending or an article is forgiven
       ok = right · slip = right, but show how to write it (o.best) · why = ending | order | extra | missing | word · mask = the answer with the wrong words left open
   LLAnswer.hint(r)                    one short kind line for the second try
   LLAnswer.heard(text, answers)       what the microphone heard: the answer that fits, or ""
   LLAnswer.all("Una Margherita, per favore.", "(una|la) margherita" + PF)   a list of good answers. (a|b|) = one of these, or nothing. The first one is the one that is shown
   LLAnswer.of("Il conto, per favore.")   everything that is saved for this sentence

   What it forgives by itself: capitals, accents, . ! ?, one letter too many, too few or swapped (two in a long word), io / tu in front, "per favore" or "grazie" more or less, a forgotten article, 2 for due, and words that mean the same (SAME).
   What it never forgives: another Italian word (caro, carro) or another ending (borsa, borse).
   A new exercise with a sentence of your own? Think of what somebody else would write, and add it with all(…) or in MORE. */
(function(){
"use strict";
var PF = "(, per favore|, grazie|)";
/* words and pieces that are equally good. The first one is what we compare with */
var SAME_IT = [["per favore","per piacere","per cortesia"],["la macchina","l' auto","l' automobile"],["una macchina","un' auto","un' automobile"],["macchina","auto","automobile"],["le macchine","le auto","le automobili"],["bicicletta","bici"],["telefono","cellulare","telefonino"],["il bagno","la toilette"],
  ["cosa","che cosa"],["cosa ","cos' "],["dove ","dov' "],["come ","com' "],["ora","adesso"],["scusi","scusa","mi scusi"],["mi piace","a me piace"],["non mi piace","a me non piace"],["piccolo","piccolino"],["papa","babbo"],["ciao","salve"],["anche io","anch' io"],["un po","un poco"],["perche no","perche no"],["televisione","tv","tele"],["cinema","cine"],["frigorifero","frigo"],["fotografia","foto"],["le foto","le fotografie"]];
var SAME_EN = [["i am","i'm","im"],["you are","you're"],["he is","he's"],["she is","she's"],["it is","it's"],["we are","we're"],["they are","they're"],["that is","that's"],["there is","there's"],["what is","what's"],["where is","where's"],["who is","who's"],["how is","how's"],["here is","here's"],["let us","let's"],["i would","i'd"],["i have","i've"],["we have","we've"],["i will","i'll"],["you will","you'll"],
  ["do not","don't","dont"],["does not","doesn't","doesnt"],["is not","isn't","isnt"],["are not","aren't"],["can not","cannot","can't","cant"],["did not","didn't"],["was not","wasn't"],["have not","haven't"],["has not","hasn't"],["will not","won't"],["could not","couldn't"],
  ["shop","store"],["shops","stores"],["station","train station","railway station"],["phone","telephone","mobile","mobile phone","cell phone","cellphone"],["phones","telephones","mobile phones","cell phones"],["film","movie"],["films","movies"],["flat","apartment"],["toilet","bathroom","restroom","loo"],["car","automobile"],["bicycle","bike"],["bicycles","bikes"],["trousers","pants"],["holiday","vacation"],["centre","center"],["theatre","theater"],["colour","color"],["favourite","favorite"],["grey","gray"],
  ["ill","sick","unwell"],["big","large"],["small","little"],["beautiful","pretty","lovely"],["child","kid"],["children","kids"],["street","road"],["present","gift"],["presents","gifts"],["bill","check"],["autumn","fall"],["football","soccer"],["mother","mum","mom"],["father","dad"],["grandmother","grandma"],["grandfather","grandpa"],["thanks","thank you"],["hello","hi"],["goodbye","bye"],["excuse me","sorry","pardon"],["start","begin"],["starts","begins"],["speak","talk"],["speaks","talks"],["close","shut"],["closes","shuts"],["rubbish","trash","garbage"],["sweets","candy"],["tasty","delicious","yummy"],["expensive","dear"],["very","really"],["glasses","spectacles"],["seaside","sea","beach"],["ok","okay"],["everybody","everyone"],["somebody","someone"],["nobody","no one"],["pharmacy","chemist","chemist's","drugstore"],["fridge","refrigerator"],["photo","picture","photograph"],["photos","pictures","photographs"],["pepper","peppers"]];
/* other good ways to say an everyday phrase (ll-core.js). By hand: a native speaker may add to it */
var MORE = {
  "Buonanotte!":["Buona notte!"], "Buonasera!":["Buona sera!"], "Buongiorno!":["Buon giorno!"], "Come stai?":["Come sta?","Come va?"], "Bene, grazie. E tu?":["(Sto |)bene, grazie(, e|. E) (tu|te|lei)?"], "Arrivederci!":["Arrivederla!","Ciao!"], "A domani!":["Ci vediamo domani!"], "Buona giornata!":["Ti auguro una buona giornata!"],
  "Come ti chiami?":["Come si chiama?","Qual è il tuo nome?"], "Mi chiamo Anna.":["Sono Anna.","Il mio nome è Anna."], "Piacere!":["(Molto piacere|Piacere di conoscerti|Piacere di conoscerla|Piacere mio)!"], "Di dove sei?":["(Da dove vieni|Di dov'è|Da dove viene)?"], "Sono di Londra.":["Vengo da Londra."], "Abito a Milano.":["Vivo a Milano."], "Che lavoro fai?":["(Che lavoro fa|Cosa fai|Cosa fai nella vita|Di cosa ti occupi)?"], "Sto imparando l'italiano.":["(Imparo|Studio|Sto studiando) (l'|)italiano.","Sto imparando italiano."],
  "Un tavolo per due, per favore.":["(Vorrei |)un tavolo per due( persone|)" + PF], "Vorrei un caffè.":["(Prendo|Prenderei) un caffè."], "Un'acqua naturale, per favore.":["(Un'|Dell'|Vorrei un'|Vorrei dell')acqua (naturale|liscia)" + PF], "Prendo questo.":["(Prendo questa|Vorrei questo|Vorrei questa|Questo|Questa)."], "Che cosa mi consigli?":["Che cosa (mi consiglia|consigli|consiglia)?"], "È buonissimo!":["(È|È molto|È davvero) (buonissima|buono|buona|delizioso|deliziosa|squisito|squisita)!"], "Il conto, per favore.":["(Il conto|Vorrei il conto|Posso avere il conto|Mi porti il conto|Mi porta il conto)" + PF], "Posso pagare con la carta?":["Posso pagare (con|con la|con una) (carta|carta di credito)?"],
  "Quanto costa?":["(Quant'è|Quanto è|Quanto viene|Quanto fa|Quanto costa questo|Quanto costa questa)?"], "È troppo caro.":["(È troppo cara|È troppo costoso|È troppo costosa|Costa troppo)."], "Mi piace.":["Mi piace questo."], "Sto solo guardando, grazie.":["(Sto solo guardando|Guardo solo|Do solo un'occhiata|Sto dando un'occhiata)(, grazie|)."], "Posso provarlo?":["(Posso provarla|Lo posso provare|La posso provare|Posso provare)?"], "Basta così, grazie.":["(Basta così|È tutto|Basta|Nient'altro|Va bene così)(, grazie|)."], "Grazie mille!":["(Mille grazie|Grazie tante|Tante grazie|Molte grazie)!"],
  "Scusi, dov'è la stazione?":["(Scusi, |)dov'è la stazione?","Scusi, dove si trova la stazione?"], "Dov'è il bagno?":["Dove si trova il bagno?"], "Come arrivo al museo?":["(Come si arriva|Come posso arrivare|Come vado|Come si va) al museo?"], "È lontano?":["È lontana?"], "A destra.":["(Sulla destra|Alla destra|È a destra)."], "A sinistra.":["(Sulla sinistra|Alla sinistra|È a sinistra)."], "Sempre dritto.":["(Sempre diritto|Dritto|Tutto dritto|Vai dritto)."], "Un biglietto per Roma, per favore.":["(Vorrei |)un biglietto (per|a) Roma" + PF],
  "Non capisco.":["Non ho capito."], "Puoi ripetere?":["(Può ripetere|Puoi ripeterlo|Puoi dirlo di nuovo|Puoi dirlo ancora|Può ripeterlo|Mi puoi ripetere)?"], "Più lentamente, per favore.":["(Più piano|Più lento|Parli più lentamente|Parla più lentamente)" + PF], "Come si dice in italiano?":["Come lo (dici|si dice) in italiano?"], "Che cosa significa?":["(Che cosa vuol dire|Che vuol dire|Che significa)?"], "Scusi!":["Mi dispiace!"], "Parli inglese?":["(Parla|Parli|Sai parlare) (l'|)inglese?"], "Puoi aiutarmi?":["(Mi puoi aiutare|Può aiutarmi|Mi può aiutare|Mi aiuti)?"],
  "In bocca al lupo!":["Buona fortuna!"], "Che bello!":["(Che bella|Bello|Bellissimo)!"], "Piano piano.":["Pian piano.","A poco a poco."], "Meno male!":["(Per fortuna|Menomale)!"], "Ci vediamo dopo!":["(A dopo|A più tardi|Ci vediamo più tardi)!"], "Che peccato!":["Peccato!"], "Non c'è problema.":["Nessun problema."], "Tutto a posto?":["(Tutto bene|Va tutto bene|Tutto okay)?"], "Un attimo!":["(Un momento|Un minuto|Aspetta un attimo|Solo un attimo|Un secondo)!"], "Che caldo!":["(Fa molto caldo|Fa caldo|Fa così caldo)!"], "Fa freddo.":["È freddo."], "Che noia!":["(Che noioso|Che barba)!"], "A presto!":["Ci vediamo presto!"], "Non lo so.":["Non so."], "Mi piace molto.":["Mi piace (tanto|tantissimo|moltissimo)."], "Ho tanto sonno.":["(Ho molto sonno|Ho sonno|Sono stanco|Sono stanca|Sono molto stanco|Sono molto stanca)."], "Ho una fame da lupo!":["(Ho molta fame|Ho tanta fame|Muoio di fame)!"], "Dai, andiamo!":["(Andiamo|Forza, andiamo)!"],
  "Subito!":["(Immediatamente|Adesso)!"], "Attenzione!":["(Attento|Attenta|Fai attenzione)!"], "È troppo grande.":["È troppo grosso."], "È vero!":["Vero!"], "Va bene!":["(D'accordo|Bene|Ok)!"], "Anche io!":["(Anch'io|Pure io)!"], "Forse.":["(Può darsi|Magari)."], "Aiuto!":["Aiutatemi!"], "Sto male.":["Mi sento male."], "Sto bene.":["Bene."], "Ho bisogno di aiuto.":["Mi serve aiuto."], "Torno a casa.":["(Vado|Sto andando) a casa."], "Dov'è l'ospedale?":["Dove si trova l'ospedale?"], "Che vuol dire?":["(Che cosa vuol dire|Che cosa significa|Che significa)?"], "Prendo il treno.":["Vado in treno."], "Costa poco.":["È economico."], "Naturalmente!":["(Certo|Certamente|Ovviamente)!"]
};
/* the English of phrases that have more than one good translation */
var MORE_EN = { "Good night!":["Goodnight!"], "How are you?":["How are you doing?","How is it going?"], "What do you do?":["(What is your job|What work do you do|What do you do for a living)?"], "I'd like a coffee.":["I would like coffee.","(Can|Could) I have a coffee(, please|)?"], "I'll have this one.":["(I will have this|I will take this|I will take this one|I take this|I take this one)."], "What do you recommend?":["What do you (suggest|advise|recommend me)?"], "It's delicious!":["It is (very good|really good|very tasty|so good)!"], "Can I pay by card?":["(Can|May|Could) I pay (by|with a|with the|with|with my) (card|credit card)?"], "How much is it?":["How much does it cost?"], "It's too expensive.":["It is (too dear|very expensive)."], "Thanks a lot!":["(Thank you very much|Thank you so much|Many thanks|A thousand thanks|Thanks so much)!"], "Where's the toilet?":["Where is the (bathroom|restroom|loo|washroom)?"], "On the right.":["(To the right|Right)."], "On the left.":["(To the left|Left)."], "Straight on.":["(Straight ahead|Always straight|Straight|Keep going straight|Go straight)."], "A ticket to Rome, please.":["A ticket for Rome, please."], "Can you say that again?":["(Can|Could) you (repeat|repeat that|repeat it|repeat please|say it again)?"], "More slowly, please.":["(Slower|More slow), please."], "What does it mean?":["What does (that|this) mean?"], "It's so hot!":["(How hot|It is very hot|It is hot|So hot)!"], "It's cold.":["(It is very cold|It is cold here)."], "I'm so sleepy.":["(I am very sleepy|I am sleepy|I am very tired|I am so tired)."], "Good luck!":["(Best of luck|Break a leg)!"], "How lovely!":["(How beautiful|How nice|Lovely|Beautiful|Nice)!"], "What a pity!":["(What a shame|Pity|Too bad|That's a shame)!"], "See you later!":["See you after!"], "I like it a lot.":["(I really like it|I like it very much|I love it|I like it so much)."], "Just a moment!":["(One moment|A moment|Just a minute|One minute|Wait a moment|One second|Just a second)!"], "I don't know.":["I do not know it."], "Can I try it on?":["(Can|May) I try (it|this|this on)?"], "I'm starving!":["(I am very hungry|I am so hungry)!"], "How do you say it in Italian?":["How do you say (that|this|) in Italian?"], "Nice to meet you!":["(Pleased to meet you|Pleasure|A pleasure)!"], "That's all, thanks.":["(That is it|That is enough|Enough), thanks."], "I'm learning Italian.":["(I am studying|I study|I learn) Italian."] };
var NUM = "zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti".split(" "), NUM_EN = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
var ART = { it:/^(il|lo|la|l'|i|gli|le|un|uno|una|un')$/, en:/^(a|an|the|some)$/ }, WHO = /^(io|tu|lui|lei|noi|voi|loro)$/, POLITE = { it:/^(per|favore|grazie|prego)$/, en:/^(please|thanks)$/ };

function plain(t){ return String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`´‘]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim(); }
var TABLE = {};
function table(L){ return TABLE[L] || (TABLE[L] = [].concat.apply([], (L === "en" ? SAME_EN : SAME_IT).map(function(g){ return g.slice(1).map(function(x){ return [x.trim(), g[0].trim()]; }); })).sort(function(a, b){ return b[0].length - a[0].length; })); }
/* the same text for everything that is equally good */
function canon(t, L){ var s = plain(t); if(L !== "en") s = s.replace(/'\s*/g, "' "); s = " " + s.replace(/\s+/g, " ").trim() + " ";
  table(L).forEach(function(p){ var a = " " + p[0] + " "; if(p[0] !== p[1] && s.indexOf(a) >= 0) s = s.split(a).join(" " + p[1] + " "); });
  return s.trim().split(" ").filter(Boolean).map(function(w){ return /^\d+$/.test(w) && +w <= 20 ? (L === "en" ? NUM_EN : NUM)[+w] : w; }); }
/* how many letters are wrong (swapped = one) */
function far(a, b){ var D = [], i, j; for(i = 0; i <= a.length; i++){ D[i] = [i]; for(j = 1; j <= b.length; j++){ D[i][j] = !i ? j : Math.min(D[i-1][j] + 1, D[i][j-1] + 1, D[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); if(i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) D[i][j] = Math.min(D[i][j], D[i-2][j-2] + 1); } } return D[a.length][b.length]; }
/* is this a real word? Then it is not a typo but another word */
var REAL = null, REAL_EN = null;
function real(w, L){
  if(L === "en"){ if(!REAL_EN){ REAL_EN = {}; if(window.LLCore) window.LLCore.WORDS.forEach(function(x){ canon(x.en, "en").forEach(function(y){ REAL_EN[y] = 1; }); }); } return !!REAL_EN[w]; }
  if(!REAL){ REAL = {}; var put = function(t){ String(t).split(/[\/ ]/).forEach(function(y){ y = plain(y).replace(/'$/, ""); if(y) REAL[y] = 1; }); };
    try{ Object.keys(GLOSS).forEach(put); Object.keys(LEMMA).forEach(put); Object.keys(VERBS).forEach(function(v){ put(v); [].concat.apply([], VERBS[v].t).forEach(put); }); }catch(e){ REAL = null; }
    if(window.LLCore){ var R = REAL || {}; Object.keys(window.LLCore.P).forEach(function(i){ canon(window.LLCore.P[i].it).forEach(function(y){ R[y] = 1; }); }); window.LLCore.WORDS.forEach(function(x){ [x.it, x.form].concat(String(x.ex || "").split(" ")).forEach(function(t){ if(t) String(t).split(" ").forEach(function(y){ R[plain(y)] = 1; }); }); }); if(!REAL) return !!R[w]; } }
  return !!REAL[w]; }
/* 0 the same · 1 a typo · 2 the right word with another ending · 3 another word */
function word(a, b, L, strict){ if(a === b) return 0; var n = far(a, b), m = Math.min(a.length, b.length), same = 0; while(same < m && a[same] === b[same]) same++;
  if(L !== "en" && b.length > 2 && same >= b.length - 2 && same >= 2 && Math.abs(a.length - b.length) < 3 && a.slice(-1) !== b.slice(-1)){ return !strict && a === b.slice(0, -1) && !real(a, L) ? 1 : 2; }
  if(L === "en" && (a === b + "s" || b === a + "s")) return 2;
  if(b.length < 4 || n > (b.length > 8 ? 2 : 1) || real(a, L) || (L !== "en" && a.slice(-1) !== b.slice(-1))) return 3; return 1; }
function align(A, B, L, strict){ var n = A.length, m = B.length, D = [], C = [], i, j, cost = [0, .3, .8, 1.2];
  for(i = 0; i <= n; i++){ D[i] = []; C[i] = []; for(j = 0; j <= m; j++){ if(!i || !j){ D[i][j] = i + j; continue; } var k = C[i][j] = word(A[i-1], B[j-1], L, strict); D[i][j] = Math.min(D[i-1][j] + 1, D[i][j-1] + 1, D[i-1][j-1] + cost[k]); } }
  var P = []; i = n; j = m; while(i || j){ if(i && j && Math.abs(D[i][j] - D[i-1][j-1] - cost[C[i][j]]) < 1e-9){ i--; j--; P.push([i, j, C[i+1][j+1]]); } else if(i && Math.abs(D[i][j] - D[i-1][j] - 1) < 1e-9){ i--; P.push([i, -1, 3]); } else { j--; P.push([-1, j, 3]); } }
  return P.reverse(); }

/* one answer */
function one(given, it, o){ var L = o.lang === "en" ? "en" : "it", A = canon(given, L), B = canon(it, L), r = { ok:false, slip:false, best:it, why:"", bad:[] }; if(!A.length) return Object.assign(r, { why:"missing", n:99 });
  if(L === "en"){ if(A[0] === "to" && B[0] !== "to") A = A.slice(1); if(B[0] === "to" && A[0] !== "to") B = B.slice(1); }
  var single = B.filter(function(w){ return !ART[L].test(w); }).length < 2, P = align(A, B, L, o.strict);
  P.forEach(function(p){ var a = p[0] < 0 ? "" : A[p[0]], b = p[1] < 0 ? "" : B[p[1]], k = p[2];
    if(!k) return; if(k === 1){ r.slip = true; return; }
    if(!o.exact){
      if(!b && (L === "it" && WHO.test(a) || POLITE[L].test(a) || L === "en" && ART.en.test(a))) return;
      if(!a && (POLITE[L].test(b) && B.length > 2 || L === "it" && WHO.test(b) && p[1] === 0 && B.length > 1)){ r.slip = r.slip || L === "it"; return; }
      if(!a && ART[L].test(b) && (!o.strict || single)){ if(L === "it" && !single) r.slip = true; return; }
      if(!b && single && ART[L].test(a)){ return; }
      if(a && b && single && !o.strict && ART[L].test(a) && ART[L].test(b)){ r.slip = true; return; }
      if(L === "en" && a && b && ART.en.test(a) && ART.en.test(b)) return; }
    r.bad.push({ a:a, b:b, at:p[1], k:k }); });
  r.ok = !r.bad.length; r.n = r.bad.reduce(function(s, x){ return s + (x.k === 2 ? .8 : 1); }, 0) + (r.slip ? .1 : 0);
  if(!r.ok){ var sort = function(X){ return X.slice().sort().join(" "); };
    r.why = sort(A) === sort(B) ? "order" : r.bad.length === 1 && r.bad[0].k === 2 ? "ending" : r.bad.every(function(x){ return !x.b; }) ? "extra" : r.bad.every(function(x){ return !x.a; }) ? "missing" : "word";
    var open = {}; r.bad.forEach(function(x){ if(x.at >= 0) open[x.at] = 1; }); var k = 0;
    /* the words as they are written, with the wrong ones left open. Did words change places in canon()? Then only the whole answer */
    var W = String(it).split(/\s+/), T = W.map(function(w){ return canon(w, L).length; }); r.mask = T.reduce(function(a, b){ return a + b; }, 0) !== B.length ? "" : W.map(function(w, i){ var hole = false; for(var q = 0; q < T[i]; q++) if(open[k + q]) hole = true; k += T[i]; return hole ? new Array(Math.min(8, Math.max(3, w.replace(/[.,!?…]/g, "").length)) + 1).join("_") + (w.match(/[.,!?…]+$/) || [""])[0] : w; }).join(" "); }
  return r; }

function open(s){ var m = s.match(/\(([^()]*)\)/); return m ? [].concat.apply([], m[1].split("|").map(function(x){ return open(s.replace(m[0], function(){ return x; })); })) : [s]; }
var VAR = {};
function all(it){ var end = it.slice(-1), L = [].concat.apply([], [].slice.call(arguments, 1).map(open)).map(function(s){ s = s.replace(/\s+/g, " ").trim(); return s.charAt(0).toUpperCase() + s.slice(1) + (/[.?!…]$/.test(end) && !/[.?!…]$/.test(s) ? end : ""); });
  return VAR[it] = [it].concat(L).filter(function(x, i, a){ return a.indexOf(x) === i; }); }
function of(it, L){ if(VAR[it]) return VAR[it]; var M = L === "en" ? MORE_EN : MORE, k = M[it] ? it : Object.keys(M).find(function(x){ return plain(x) === plain(it); }); return k ? all.apply(null, [it].concat(M[k])) : [it]; }
/* "car; machine", "to have (food)": each meaning is good */
function senses(en){ var x = String(en).replace(/\([^)]*\)/g, " "), L = x.split(/[;,\/]| or /).map(function(t){ return t.trim(); }).filter(Boolean); return [en].concat(L.length > 1 && L.every(function(t){ return t.split(/\s+/).length < 5; }) ? L : [x.trim()]); }

function check(given, answers, o){ o = o || {}; var A = [].concat(answers).filter(Boolean), first = A[0], L = [];
  A.forEach(function(it){ (o.exact ? [it] : of(it, o.lang)).forEach(function(x){ (o.lang === "en" ? senses(x) : [x]).forEach(function(y){ if(L.indexOf(y) < 0) L.push(y); }); }); });
  var best = null; L.some(function(it){ var r = one(given, it, o); if(!best || r.ok && !best.ok || r.ok === best.ok && r.n < best.n) best = r; return best.ok && !best.slip; });
  best = best || { ok:false, slip:false, best:"", why:"missing" }; if(!best.ok && best.n > 2) best.best = first; return best; }
var HINT = { ending:"Right word! Look at the ending again.", order:"All the right words! Now the order.", extra:"Almost! One word too many.", missing:"Almost! Something is missing.", word:"Almost! Look at it once more." };
function hint(r){ return HINT[r.why] || HINT.word; }
/* the microphone makes its own mistakes: three out of four words is enough, but never when somebody clearly said another answer */
function heard(text, answers){ var A = [].concat.apply([], [].concat(answers).map(function(x){ return of(x); })), g = canon(text), best = "", top = 0;
  A.forEach(function(it){ var w = canon(it).filter(function(y){ return !/^(per|favore)$/.test(y); }), n = w.filter(function(y){ return g.some(function(z){ return word(z, y, "it") < 2; }); }).length / (w.length || 1); if(n > top){ top = n; best = it; } }); return top >= .75 ? best : ""; }

window.LLAnswer = { check:check, hint:hint, heard:heard, all:all, of:of, plain:plain, canon:canon, PF:PF, MORE:MORE, MORE_EN:MORE_EN, VAR:VAR, word:word };
})();
