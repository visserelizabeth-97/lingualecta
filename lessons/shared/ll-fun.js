/* LinguaLecta: the playful questions of Practise (lessons/shared/ll-fun.js). Made fresh every time from the drawings (ll-pics.js), so they are never the same twice.
   LLFun.make({ ids: the things of this round, not: formats that are not wanted now })   one playful item, or null. The words in it are words the learner knows, or drawings that speak for themselves
   LLFun.veloce()   Veloce!, when at least ten words are well known · LLFun.free(n)   "Say what you like"
   Add: a new kind = one function in KINDS. A new "say what you like" = one line in FREE: every normal answer must stand in good. */
(function(){
"use strict";
const K = window.LLKnow, C = window.LLCore, P = window.LLPics, STAR = window.LLEx.STAR;
const mix = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }, one = a => a[Math.random() * a.length | 0], cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const item = (fmt, x) => Object.assign({ fmt, ids: [], asks: [], type: "w", star: STAR[fmt], fun: true }, x);
const WHO = { nonna: ["La nonna", "Grandma"], nonno: ["Il nonno", "Grandpa"], giulia: ["Giulia", "Giulia"], luca: ["Luca", "Luca"], anna: ["Anna", "Anna"] };
/* what somebody does with what: verb, English, drawings (keys of LLPics.WORDS) */
const DO = [["compra", "is buying", "il pane|il latte|il formaggio|le uova|il pesce|i pomodori|la torta|il vino|la mela|il limone|il cappello|le scarpe|la borsa|il vestito|l'ombrello"], ["mangia", "is eating", "la pizza|il gelato|il panino|la mela|la torta|il pesce|il pane|il formaggio"], ["beve", "is drinking", "il caffè|il latte|la birra|il vino|l'acqua"],
  ["cerca", "is looking for", "le chiavi|gli occhiali|il telefono|l'ombrello|il biglietto|la borsa|le scarpe|il gatto|il cane|il cappello"], ["prende", "is taking", "il treno|l'autobus|l'aereo|la bicicletta"], ["vuole", "wants", "un gatto|un cane|un cavallo|una mucca"], ["porta", "is bringing", "la torta|il vino|il regalo|la sedia|il gelato"]];
const word = it => P.WORDS[it] || P.WORDS[it.replace(/^una /, "la ").replace(/^un /, "il ")], the = (it, en) => (/^una? /.test(it) ? "a " : "the ") + en;
const met = it => { const w = word(it); return !!w && !!w.id && K.stage(w.id) >= 0; };
/* a verb with n of its things: things of this round first, then known ones */
function pick(ids, n, not){ const L = mix(DO.filter(d => d !== not)).map(d => { const T = d[2].split("|"), want = mix(T.filter(t => { const w = word(t); return w && ids.includes(w.id); })), old = mix(T.filter(t => met(t) && !want.includes(t))), rest = mix(T.filter(t => !want.includes(t) && !old.includes(t))); return { d, t: want.concat(old, rest), score: 3 * Math.min(want.length, n) + Math.min(old.length, n) + Math.random() }; }).filter(x => x.t.length > n); return L.sort((a, b) => b.score - a.score)[0]; }
const ask = L => L.map(t => word(t)).filter(w => w && w.id && K.stage(w.id) >= 0).map(w => w.id);

const HAIR = { neri: "black", grigi: "grey", biondi: "blond", rossi: "red", castani: "brown" };
const looks = () => ({ hair: one(Object.keys(HAIR)), long: Math.random() < .5 ? 1 : 0, specs: Math.random() < .5 ? 1 : 0, hat: Math.random() < .35 ? 1 : 0 });
const KINDS = {
  /* hear it, choose the picture: one thing or the person is different */
  situa(ids){ const p = pick(ids, 2), w = mix(Object.keys(WHO)), [a, b, x] = p.t, two = Math.random() < .5 && p.t.length > 3 && !/prende|vuole/.test(p.d[0]), pics = L => L.map(t => word(t).pic), good = two ? [a, b] : [a], other = two ? [a, x] : [b];
    const cards = mix([{ who: w[0], pics: pics(good), g: 1, m: [] }, { who: w[0], pics: pics(other), m: ask(two ? [b] : [a]) }, { who: w[1], pics: pics(good), m: [] }]), n = WHO[w[0]];
    return item("situa", { line: `${n[0]} ${p.d[0]} ${good.join(" e ")}.`, en: `${n[1]} ${p.d[1]} ${good.map(t => the(t, word(t).en)).join(" and ")}.`, cards, ok: cards.findIndex(c => c.g), ids: ask(good), asks: ask(good), missed: i => cards[i].m }); },
  storia(ids){ const p = pick(ids, 1), q = pick(ids, 1, p.d), r = one(DO.filter(d => d !== p.d && d !== q.d)), rt = one(r[2].split("|")), w = one(Object.keys(WHO)), say = ["Prima", "Poi", "Alla fine"], en = ["First", "Then", "In the end"], L = [[p.d, p.t[0]], [q.d, q.t[0]], [r, rt]]; if(new Set(L.map(x => word(x[1]).pic)).size < 3) return null;
    return item("storia", { parts: mix(L).map((x, i) => [`${say[i]} ${i ? "" : WHO[w][0].replace(/^(La|Il)/, m => m.toLowerCase()) + " "}${x[0][0]} ${x[1]}.`, { who: w, pics: [word(x[1]).pic] }]) }); },
  chi(){ const me = looks(), key = o => [o.hair, o.long, o.specs, o.hat].join(), L = [me]; const near = [{ specs: 1 - me.specs }, { long: 1 - me.long }, { hat: 1 - me.hat }, { hair: one(Object.keys(HAIR).filter(h => h !== me.hair)) }, { hair: one(Object.keys(HAIR).filter(h => h !== me.hair)), specs: 1 - me.specs }]; near.forEach(n => { const o = Object.assign({}, me, n); if(!L.some(y => key(y) === key(o))) L.push(o); }); const C2 = ["#2f6aa8", "#2f8060", "#a3477a", "#b5562c", "#6b5a94", "#3f7f8c"];
    const cl = mix([[`Ha i capelli ${me.hair}.`, `This person has ${HAIR[me.hair]} hair.`], [`Ha i capelli ${me.long ? "lunghi" : "corti"}.`, me.long ? "Long hair." : "Short hair."], me.specs ? ["Porta gli occhiali.", "Glasses."] : ["Non porta gli occhiali.", "No glasses."], me.hat ? ["Porta un cappello.", "A hat."] : ["Non porta il cappello.", "No hat."]]);
    const people = mix(L.map((o, i) => Object.assign({ c: C2[i], me: o === me }, o))); return item("chi", { clues: cl.map(x => x[0]), en: cl.map(x => x[1]).join(" "), people, ok: people.findIndex(o => o.me) }); },
  crea(){ const me = looks(), parts = mix(Object.keys(HAIR)).filter(h => h !== me.hair).slice(0, 1).concat(me.hair).map(h => ["capelli " + h, { hair: h }]).concat([["capelli lunghi", { long: 1 }], ["capelli corti", { long: 0 }], ["gli occhiali", { specs: 1 }], ["il cappello", { hat: 1 }]]); if(!me.specs && !me.hat) me.specs = 1;
    const L = mix(parts.slice(0, 2)).concat(parts.slice(2)), want = L.map((p, i) => Object.keys(p[1]).every(k => p[1][k] === me[k]) ? i : -1).filter(i => i >= 0), wear = [me.specs && "gli occhiali", me.hat && "il cappello"].filter(Boolean), wearEn = [me.specs && "glasses", me.hat && "a hat"].filter(Boolean);
    return item("crea", { line: `Ha i capelli ${me.hair} e ${me.long ? "lunghi" : "corti"}. Porta ${wear.join(" e ")}.`, en: `This person has ${me.long ? "long" : "short"} ${HAIR[me.hair]} hair and wears ${wearEn.join(" and ")}.`, parts: L, want }); },
  lista(ids){ const p = pick(ids, 3, DO[4]); if(!p || p.t.length < 6 || /vuole|prende|beve/.test(p.d[0])) return null; const good = mix(p.t.slice(0, 3)), all = mix(good.concat(p.t.slice(3, 6))), w = WHO[one(Object.keys(WHO))]; const H = { compra: "buying", mangia: "eating", cerca: "looking for", porta: "bringing" }[p.d[0]];
    return item("lista", { head: `Listen. Tap everything ${w[1]} is ${H}.`, line: `${w[0]} ${p.d[0]} ${good[0]}, ${good[1]} e ${good[2]}.`, en: `${w[1]} ${p.d[1]} ${good.map((t, i) => (i === 2 ? "and " : "") + the(t, word(t).en)).join(", ")}.`, things: all.map(t => [t, good.includes(t) ? 1 : 0, word(t).pic]), ids: ask(good), asks: ask(good), missed: on => ask(all.filter((t, i) => good.includes(t) && !on[i])) }); },
  /* the fox repeats what you said, with one mistake */
  sbaglia(ids){ const T = mix([["il pane", "del pane"], ["il latte", "del latte"], ["il formaggio", "del formaggio"], ["il pesce", "del pesce"], ["la torta", "una torta"], ["il gelato", "un gelato"], ["il caffè", "un caffè"], ["la birra", "una birra"], ["il panino", "un panino"], ["la pizza", "una pizza"]]).sort((a, b) => (word(b[0]).id && ids.includes(word(b[0]).id) ? 1 : 0) - (word(a[0]).id && ids.includes(word(a[0]).id) ? 1 : 0)), [a, b, c, d] = T, L = [a, c, d], order = mix([0, 1, 2]);
    /* you said a, b, d. The fox says a, c, d */
    const mine = [a, b, d], say = X => X.map((t, i) => (i === 2 ? "e " : "") + t[1]).join(", ").replace(", e ", " e "), fox = order.map(i => L[i]), me = order.map(i => mine[i]);
    return item("sbaglia", { head: "What did the fox get wrong? Tap it.", mine: `Vorrei ${say(me)}, per favore.`, mineEn: "I'd like " + me.map(t => word(t[0]).en).join(", ") + ", please.", who: "volpe", line: `Allora: ${say(fox)}.`, lineEn: "So: " + fox.map(t => word(t[0]).en).join(", ") + ".", title: "La lista", things: fox.map(t => t[1]), ok: fox.indexOf(c) }); }
};
/* say what you like: before | after | an example | everything that is good (without the article). Something we do not know is never called wrong */
const FREE = `
La mattina bevo|.|un caffè|caffè;tè;acqua;latte;succo;spremuta;cappuccino;cioccolata;niente;tisana;yogurt
A colazione mangio|.|il pane|pane;yogurt;frutta;uova;uovo;cereali;biscotti;cornetto;brioche;torta;niente;burro;marmellata;mela;banana;toast;formaggio;cioccolato;miele
Il mio colore preferito è il|.|blu|blu;rosso;verde;giallo;nero;bianco;rosa;viola;arancione;grigio;marrone;azzurro
Il mio animale preferito è|.|il gatto|gatto;cane;cavallo;lupo;orso;volpe;leone;elefante;pinguino;coniglio;tigre;delfino;mucca;uccello;pesce;panda;tartaruga;maiale;asino;scimmia;giraffa;topo
Vorrei andare a|.|Roma|Roma;Milano;Napoli;Firenze;Venezia;Torino;Bologna;Palermo;Londra;Parigi;New York;Tokyo;Madrid;Barcellona;Berlino;Amsterdam;Lisbona;Atene;casa;Verona;Pisa;Siena;Bari;Genova
Sulla pizza voglio|.|il formaggio|formaggio;mozzarella;pomodoro;pomodori;funghi;basilico;prosciutto;salame;olive;tonno;ananas;patate;acciughe;cipolla;verdura;aglio;peperoni;carciofi;uovo;salsiccia
In vacanza mi piace|.|il mare|mare;montagna;spiaggia;leggere;dormire;mangiare;camminare;nuotare;viaggiare;visitare;sole;musei;museo;gelato;città;giocare;ballare;cucinare
La sera mi piace|.|leggere|leggere;dormire;mangiare;cucinare;guardare;uscire;parlare;giocare;ballare;cantare;ascoltare;studiare;camminare;bere;correre;scrivere;disegnare
Oggi sono|.|felice|felice;stanco;stanca;triste;contento;contenta;malato;malata;arrabbiato;arrabbiata;nervoso;nervosa;tranquillo;tranquilla;allegro;allegra;bene;occupato;occupata;casa
Per il mio compleanno voglio|.|una torta|torta;libro;telefono;bicicletta;macchina;festa;viaggio;gatto;cane;niente;soldi;scarpe;vestito;borsa;orologio;computer;regalo;regali;gelato;amici;pizza;cavallo`.trim().split("\n").map(l => l.split("|"));
const EN = ["In the morning I drink …", "For breakfast I eat …", "My favourite colour is …", "My favourite animal is …", "I'd like to go to …", "On my pizza I want …", "On holiday I like …", "In the evening I like …", "Today I am …", "For my birthday I want …"];
let last = -1;
function free(){ let n; do n = Math.random() * FREE.length | 0; while(n === last); last = n; const f = FREE[n]; return item("libero", { before: f[0], after: f[1], example: f[2], good: f[3].split(";"), en: EN[n], key: "libero:" + f[0] }); }
/* 45 seconds. Two answers, and the wrong one is close */
function veloce(){ const L = mix(K.list("w").filter(x => x.n > 1 && x.en && x.it)); if(L.length < 10) return null; const near = x => window.LLMake.others(x, 1)[0], S = L.slice(0, 30).map(x => { const y = near(x); return y && [x.it, window.LLMake.plain(x.en), window.LLMake.plain(y.en), x.id]; }).filter(Boolean); return item("veloce", { list: S, ids: S.map(s => s[3]), key: "veloce" }); }
function make(o){ o = Object.assign({ ids: [], not: [] }, o); for(const k of mix(Object.keys(KINDS)).sort((a, b) => o.not.includes(a) - o.not.includes(b))){ const x = KINDS[k](o.ids); if(x){ x.key = k + ":" + (x.line || (x.clues || x.parts || []).join()); return x; } } return null; }
window.LLFun = { make, free, veloce, KINDS, FREE };
})();
