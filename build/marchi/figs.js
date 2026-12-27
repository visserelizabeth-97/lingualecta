
const PHOTOS = {
  nutella:{ src:"../../images/ph-nut1.jpg", alt:"Tanti piccoli vasetti di Nutella uno sopra l'altro", pos:"50% 60%", cap:"Vasetti di Nutella.", credit:"Benh LIEU SONG from Torcy, France", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:DSF2144_(8281618718).jpg" },
  nut2:{ src:"../../images/ph-nut2.jpg", alt:"Una fila di piccoli vasetti di Nutella su un tavolo", pos:"50% 50%", cap:"Vasetti di Nutella in fila.", credit:"Benh LIEU SONG from Torcy, France", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:DSF2137_(8281616158).jpg" },
  nocciole:{ src:"../../images/ph-hazel.jpg", alt:"Tre nocciole su un tovagliolo: due intere e una aperta", pos:"50% 50%", cap:"Nocciole.", credit:"TonyTheTiger", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:20130128_Hazelnut.jpg" },
  moka:{ src:"../../images/ph-moka1.jpg", alt:"Una moka di alluminio aperta, con le sue parti", pos:"50% 50%", cap:"Una moka di alluminio, aperta.", credit:"Coyau", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Moka_KILT._13.jpg" },
  moka2:{ src:"../../images/ph-moka2.jpg", alt:"Dentro una moka: la parte di sopra, da dove esce il caffè", pos:"50% 50%", cap:"Dentro la moka: qui esce il caffè.", credit:"Kjoonlee", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Moka_pot_coffee_extraction.jpg" },
  barilla:{ src:"../../images/ph-spaghetti.jpg", alt:"Pacchi di spaghetti e altra pasta secca", pos:"50% 50%", cap:"Pasta secca.", credit:"Syced", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:Various_types_of_noodles-_Spaghetti,_somen,_udon,_fedelini,_soba.jpg" },
  barilla68:{ src:"../../images/ph-barilla68.jpg", alt:"Una pagina di giornale del 1968 con la nuova fabbrica Barilla vicino a Parma", pos:"50% 50%", cap:"La nuova fabbrica Barilla vicino a Parma, in un giornale del 1968.", credit:"Barilla, Archivio Storico Barilla - ICAR, Direzione Generale degli Arc", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Barilla,_stabilimento_di_Pedrignano,_Parma_1968_san_dl_SAN-IMG-00002033.jpg" },
  vespa:{ src:"../../images/ph-vespa2.jpg", alt:"Una Vespa rossa parcheggiata in una strada di pietra", pos:"50% 50%", cap:"Una Vespa rossa a Todi.", credit:"Livioandronico2013", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Vespa_a_Todi.JPG" },
  vespa1:{ src:"../../images/ph-vespa1.jpg", alt:"Una Vespa rossa davanti a un castello, ad Assisi", pos:"50% 50%", cap:"Una Vespa rossa ad Assisi.", credit:"Marco Ober", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Red_Vespa_scooter_in_front_of_Rocca_Maggiore,_Assisi.jpg" },
  cinquecento:{ src:"../../images/ph-fiat2.jpg", alt:"Una Fiat 500 bianca del 1965 in una mostra di auto", pos:"50% 50%", cap:"Una Fiat 500 del 1965.", credit:"Joe deSousa", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:1965_Fiat_500_(33222999550).jpg" },
  engine:{ src:"../../images/ph-ferrari.jpg", alt:"Il motore V12 della prima Ferrari, la 125 S del 1947, in un museo", pos:"50% 50%", cap:"Il motore della prima Ferrari, la 125 S del 1947.", credit:"pelican-actor", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:1947_Ferrari_125_S.jpg" },
  olivetti:{ src:"../../images/ph-lettera.jpg", alt:"Una macchina per scrivere Olivetti Lettera 22 azzurra", pos:"50% 50%", cap:"Una Olivetti Lettera 22.", credit:"Paul Lowry", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Olivetti_Lettera_22.jpg" },
  p101:{ src:"../../images/ph-p101.jpg", alt:"Il computer Olivetti Programma 101 in un museo", pos:"50% 50%", cap:"La Programma 101, il computer da tavolo di Olivetti.", credit:"VectorVoyager", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Olivetti-Programma101-Front-Triennale.jpg" },
  occhiali:{ src:"../../images/ph-agordo.jpg", alt:"Le montagne delle Dolomiti sopra le nuvole, al tramonto", pos:"50% 50%", cap:"Le Dolomiti, le montagne intorno ad Agordo.", credit:"Nico Ragazzo", license:"CC0", url:"https://commons.wikimedia.org/wiki/File:El_Cor_Dolomites_(210498535).jpeg" },
  ferrari:{ src:"../../images/mk-ferrari.svg", alt:"Disegno: un'auto da corsa rossa", pos:"50% 50%", cap:"Un'auto da corsa.", credit:"", license:"", url:"" },
  mokaD:{ src:"../../images/mk-moka.svg", alt:"Disegno: una caffettiera moka", pos:"50% 50%", cap:"Una moka.", credit:"", license:"", url:"" }
};
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
const ING = {};
const ZOOM = []; let ZI = 0;
function zoomHere(){ return false; }
function zoomGo(){}
const SYMART = {"vasetto": "<path d=\"M28 30 h44 v8 q6 4 6 12 v32 q0 8 -8 8 h-40 q-8 0 -8 -8 v-32 q0 -8 6 -12z\" fill=\"#6b3d22\"/><rect x=\"26\" y=\"20\" width=\"48\" height=\"12\" rx=\"3\" fill=\"#f2f2ee\" stroke=\"#c9c9c2\" stroke-width=\"2\"/><rect x=\"30\" y=\"50\" width=\"40\" height=\"22\" rx=\"4\" fill=\"#f6ead2\"/><g transform=\"translate(50 61)\"><ellipse rx=\"8\" ry=\"7\" fill=\"#b7793e\"/><path d=\"M-8 -2 q8 -8 16 0\" fill=\"#7a4a22\"/></g>", "nocciola": "<ellipse cx=\"50\" cy=\"58\" rx=\"24\" ry=\"22\" fill=\"#b7793e\" stroke=\"#7a4a22\" stroke-width=\"3\"/><path d=\"M26 52 q24 -26 48 0 q-4 -16 -24 -18 q-20 2 -24 18z\" fill=\"#7a4a22\"/><path d=\"M40 66 q10 6 20 0\" fill=\"none\" stroke=\"#d9a066\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M60 40 q12 -14 24 -10 q-6 10 -22 12\" fill=\"#6f9a4a\"/>", "moka": "<path d=\"M34 54 h32 l6 34 h-44z\" fill=\"#b9c2cb\" stroke=\"#6f7a84\" stroke-width=\"2.5\"/><rect x=\"36\" y=\"50\" width=\"28\" height=\"6\" rx=\"2\" fill=\"#6f7a84\"/><path d=\"M36 50 l-2 -26 h32 l-2 26z\" fill=\"#cfd6dc\" stroke=\"#6f7a84\" stroke-width=\"2.5\"/><path d=\"M32 24 h36 q-2 -8 -18 -8 q-16 0 -18 8z\" fill=\"#b9c2cb\" stroke=\"#6f7a84\" stroke-width=\"2.5\"/><circle cx=\"50\" cy=\"13\" r=\"3.5\" fill=\"#2b2f33\"/><path d=\"M34 26 l-10 2 l8 6\" fill=\"#cfd6dc\" stroke=\"#6f7a84\" stroke-width=\"2\"/><path d=\"M66 28 q16 4 12 22 q-2 8 -12 6\" fill=\"none\" stroke=\"#2b2f33\" stroke-width=\"6\" stroke-linecap=\"round\"/>", "pasta": "<rect x=\"22\" y=\"22\" width=\"56\" height=\"64\" rx=\"6\" fill=\"#2f5fa8\"/><rect x=\"28\" y=\"40\" width=\"44\" height=\"32\" rx=\"16\" fill=\"#f6ead2\"/><g stroke=\"#e8c26a\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M34 48 q16 -6 32 4 M34 56 q16 -6 32 4 M34 64 q16 -6 32 4\"/></g><rect x=\"22\" y=\"22\" width=\"56\" height=\"10\" rx=\"5\" fill=\"#244a85\"/>", "scooter": "<circle cx=\"26\" cy=\"74\" r=\"12\" fill=\"#2b2f33\"/><circle cx=\"26\" cy=\"74\" r=\"5\" fill=\"#9aa3ab\"/><circle cx=\"76\" cy=\"74\" r=\"12\" fill=\"#2b2f33\"/><circle cx=\"76\" cy=\"74\" r=\"5\" fill=\"#9aa3ab\"/><path class=\"ixbody\" d=\"M14 70 q0 -18 18 -22 h18 l10 -22 h6 l-8 24 q22 0 30 20 h-10 q-6 -10 -18 -10 h-24 q-12 0 -16 10z\" fill=\"#7fb8c9\" stroke=\"#3a5560\" stroke-width=\"2.5\"/><rect x=\"30\" y=\"40\" width=\"24\" height=\"7\" rx=\"3.5\" fill=\"#5a3a26\"/><path d=\"M60 26 l-8 -8 M60 26 h12\" stroke=\"#2b2f33\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"72\" cy=\"30\" r=\"4\" fill=\"#f4e3a1\" stroke=\"#3a5560\" stroke-width=\"1.5\"/>", "auto": "<path d=\"M12 66 q0 -12 12 -14 q8 -22 26 -24 q20 0 28 24 q12 2 12 14 v6 h-78z\" fill=\"#d9e8f2\" stroke=\"#4a6a80\" stroke-width=\"2.5\"/><path d=\"M32 50 q6 -14 18 -15 q14 0 18 15z\" fill=\"#9fc7e0\" stroke=\"#4a6a80\" stroke-width=\"2\"/><path d=\"M50 35 v15\" stroke=\"#4a6a80\" stroke-width=\"2\"/><circle cx=\"28\" cy=\"74\" r=\"10\" fill=\"#2b2f33\"/><circle cx=\"28\" cy=\"74\" r=\"4\" fill=\"#b9c2cb\"/><circle cx=\"74\" cy=\"74\" r=\"10\" fill=\"#2b2f33\"/><circle cx=\"74\" cy=\"74\" r=\"4\" fill=\"#b9c2cb\"/><circle cx=\"86\" cy=\"62\" r=\"3\" fill=\"#f4e3a1\"/>", "corsa": "<path d=\"M6 66 l10 -10 h20 l10 -10 h22 l10 10 h12 q6 0 6 6 v8 h-90z\" fill=\"#c8201e\" stroke=\"#7a1210\" stroke-width=\"2.5\"/><path d=\"M48 46 l6 -6 h12 l4 6z\" fill=\"#9fc7e0\" stroke=\"#7a1210\" stroke-width=\"1.5\"/><circle cx=\"24\" cy=\"70\" r=\"10\" fill=\"#2b2f33\"/><circle cx=\"24\" cy=\"70\" r=\"4\" fill=\"#d9d9d9\"/><circle cx=\"78\" cy=\"70\" r=\"10\" fill=\"#2b2f33\"/><circle cx=\"78\" cy=\"70\" r=\"4\" fill=\"#d9d9d9\"/><circle cx=\"62\" cy=\"58\" r=\"6\" fill=\"#f2c430\"/>", "macchina": "<path d=\"M18 52 h64 l8 30 h-80z\" fill=\"#5b7f6e\" stroke=\"#2f4a3e\" stroke-width=\"2.5\"/><rect x=\"26\" y=\"24\" width=\"48\" height=\"26\" fill=\"#fffdf5\" stroke=\"#c9c2b0\" stroke-width=\"2\"/><g stroke=\"#8a8278\" stroke-width=\"1.5\"><path d=\"M32 32 h30 M32 38 h22\"/></g><rect x=\"16\" y=\"46\" width=\"68\" height=\"8\" rx=\"4\" fill=\"#2f4a3e\"/><circle cx=\"24\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"32\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"40\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"48\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"56\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"64\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"72\" cy=\"62\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"28\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"36\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"44\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"52\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"60\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"68\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/><circle cx=\"76\" cy=\"70\" r=\"3.2\" fill=\"#f2efe6\"/>", "occhiali": "<path d=\"M8 44 h84\" stroke=\"#2b2f33\" stroke-width=\"4\"/><path d=\"M12 44 q0 22 18 22 q16 0 18 -20 M52 46 q2 20 18 20 q18 0 18 -22\" fill=\"#3a3f46\" stroke=\"#2b2f33\" stroke-width=\"4\"/><path d=\"M18 50 q4 -4 10 -2\" stroke=\"#9aa6b2\" stroke-width=\"3\" fill=\"none\"/><path d=\"M58 50 q4 -4 10 -2\" stroke=\"#9aa6b2\" stroke-width=\"3\" fill=\"none\"/><path d=\"M8 44 q-4 -10 -2 -16 M92 44 q4 -10 2 -16\" stroke=\"#2b2f33\" stroke-width=\"4\" fill=\"none\"/>"};

const symSvg = (k, extra) => `<svg viewBox="0 0 100 100" aria-hidden="true" ${extra||""}>${SYMART[k]}</svg>`;
const IX = window.IX = { seen:{}, step:0, col:"#7fb8c9", colName:"azzurro", colF:"azzurra", typed:"", year:1900 };
const ixTap = ()=>{ try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){} };
const ixSay = t => { try{ say(t); }catch(e){} };

/* ---- 1 · the map of the brands (lesson 1) ---- */
const MAPPINS = [
  ["ivrea","Ivrea","Olivetti","macchine per scrivere e computer","typewriters and computers",82,92,"macchina"],
  ["torino","Torino","Fiat","la Cinquecento","the Fiat 500",44,124,"auto"],
  ["alba","Alba","Ferrero","la Nutella","Nutella",86,152,"vasetto"],
  ["omegna","Omegna","Bialetti","la moka","the moka pot",118,62,"moka"],
  ["agordo","Agordo","Luxottica","gli occhiali","glasses",268,56,"occhiali"],
  ["parma","Parma","Barilla","la pasta","pasta",168,142,"pasta"],
  ["maranello","Maranello","Ferrari","le auto da corsa","racing cars",200,164,"corsa"],
  ["pontedera","Pontedera","Piaggio","la Vespa","the Vespa",180,222,"scooter"]
];
window.ixMap = function(id){ IX.seen[id] = 1; IX.cur = id; ixTap(); const p = MAPPINS.find(x=>x[0]===id); ixSay(p[1] + ": " + p[2]); const el = document.getElementById("ixmap"); if(el) el.outerHTML = mapHTML(); };
function mapHTML(){
  const n = MAPPINS.filter(p=>IX.seen[p[0]]).length, cur = MAPPINS.find(p=>p[0]===IX.cur);
  return `<div class="ix" id="ixmap"><div class="ixhead"><span class="ixk">Esplora · mappa</span><b>I marchi d'Italia</b><span class="ixc">${n}/8</span></div>
  <svg viewBox="0 0 400 300" class="ixsvg" role="img" aria-label="Mappa del nord e del centro Italia con otto città: tocca una città per scoprire il suo marchio.">
    <rect width="400" height="300" fill="#cfe4f1"/>
    <path d="M40 90 L60 60 L110 40 L160 50 L200 30 L250 40 L300 30 L345 52 L352 88 L330 108 L300 116 L290 140 L296 176 L330 230 L360 300 L200 300 L170 232 L150 182 L92 166 L52 172 L30 140Z" fill="#efe3c6" stroke="#c9b48a" stroke-width="2"/>
    <path d="M60 60 L110 40 L160 50 L200 30 L250 40 L300 30 L345 52" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>
    <path d="M70 132 Q160 128 290 140" fill="none" stroke="#8fc0dc" stroke-width="3"/>
    ${MAPPINS.map(p=>{ const on = IX.seen[p[0]], act = IX.cur===p[0]; return `<g class="ixpin" role="button" tabindex="0" aria-label="${p[1]}" onclick="ixMap('${p[0]}')" onkeydown="if(event.key==='Enter'||event.key===' ')ixMap('${p[0]}')" style="cursor:pointer">
      <circle cx="${p[5]}" cy="${p[6]}" r="${act?16:13}" fill="${on?"#b5532e":"#fff"}" stroke="#b5532e" stroke-width="3"/>
      ${on ? `<g transform="translate(${p[5]-10} ${p[6]-10}) scale(.2)">${SYMART[p[7]]}</g>` : `<text x="${p[5]}" y="${p[6]+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#b5532e">?</text>`}
      <text x="${p[5]}" y="${p[6]+26}" text-anchor="middle" font-size="11" font-weight="700" fill="#3a3530">${p[1]}</text></g>`; }).join("")}
  </svg>
  <div class="ixinfo">${cur ? `<span class="ixart">${symSvg(cur[7])}</span><div><b>${cur[1]} · ${cur[2]}</b><span data-say="A ${cur[1]} nasce ${cur[3]}.">A ${cur[1]} nasce ${cur[3]}.</span><i>${cur[1]}: home of ${cur[4]}.</i></div>` : `<div><b>Tocca una città!</b><i>Tap a town to find its brand.</i></div>`}</div></div>`;
}

/* ---- 2 · how the moka works (lesson 2) ---- */
const MOKA = [
  ["Metti l'acqua nella caldaia, la parte di sotto.","Put the water in the boiler, the bottom part."],
  ["Metti il caffè macinato nel filtro.","Put the ground coffee in the filter."],
  ["Chiudi la moka e mettila sul fuoco. L'acqua diventa calda.","Close the moka and put it on the heat. The water gets hot."],
  ["Il vapore spinge l'acqua in alto, attraverso il caffè.","The steam pushes the water up, through the coffee."],
  ["Il caffè sale ed esce nella parte di sopra. È pronto!","The coffee rises and comes out in the top part. It's ready!"]
];
window.ixMoka = function(d){ IX.step = Math.max(0, Math.min(MOKA.length-1, IX.step + d)); ixTap(); ixSay(MOKA[IX.step][0]); const el = document.getElementById("ixmoka"); if(el) el.outerHTML = mokaHTML(); };
function mokaHTML(){
  const s = IX.step, water = s>=0, coffee = s>=1, fire = s>=2, up = s>=3, done = s>=4;
  return `<div class="ix" id="ixmoka"><div class="ixhead"><span class="ixk">Esplora · passo dopo passo</span><b>Come funziona la moka</b><span class="ixc">${s+1}/5</span></div>
  <svg viewBox="0 0 400 260" class="ixsvg" role="img" aria-label="Una moka tagliata a metà: si vede l'acqua sotto, il filtro con il caffè e la parte di sopra.">
    <rect width="400" height="260" fill="#f6efe4"/>
    <g transform="translate(140 20)">
      <path d="M20 10 h80 l-6 80 h-68z" fill="#e7ecef" stroke="#6f7a84" stroke-width="3"/>
      <path d="M46 90 h28 v-60" fill="none" stroke="#6f7a84" stroke-width="3"/>
      ${done ? `<path d="M28 60 h64 l-3 28 h-58z" fill="#5a3a22"/>` : up ? `<path d="M30 80 h60 l-1 8 h-58z" fill="#5a3a22"/>` : ""}
      ${up ? `<path d="M60 30 q-6 -10 0 -16 q6 6 0 16" fill="#5a3a22"/>` : ""}
      <rect x="22" y="92" width="76" height="10" rx="3" fill="#6f7a84"/>
      <path d="M30 104 h60 l-8 22 h-44z" fill="${coffee?"#7a4a2a":"#fff"}" stroke="#6f7a84" stroke-width="3"/>
      <path d="M56 126 h8 v62 h-8z" fill="#e7ecef" stroke="#6f7a84" stroke-width="2"/>
      <path d="M16 128 h88 l10 76 h-108z" fill="#e7ecef" stroke="#6f7a84" stroke-width="3"/>
      ${water ? `<path d="M${up?20:15} ${up?178:150} h${up?80:90} l${up?6:8} ${up?24:52} h-${up?92:106}z" fill="#8fc0e6" opacity=".85"/>` : ""}
      ${up ? `<path d="M60 186 v-60" stroke="#8fc0e6" stroke-width="5" stroke-dasharray="6 5"/>` : ""}
      ${fire ? `<g transform="translate(60 214)">${[-30,-10,10,30].map(x=>`<path d="M${x} 18 q-8 -12 0 -22 q8 10 0 22" fill="#f2a33a"/><path d="M${x} 18 q-4 -6 0 -12 q4 6 0 12" fill="#f4e3a1"/>`).join("")}</g>` : ""}
      <text x="128" y="40" font-size="12" fill="#6b5444" font-style="italic">la parte di sopra</text><text x="128" y="118" font-size="12" fill="#6b5444" font-style="italic">il filtro</text><text x="128" y="170" font-size="12" fill="#6b5444" font-style="italic">la caldaia</text>
    </g>
  </svg>
  <div class="ixinfo"><div><b data-say="${MOKA[s][0]}">${MOKA[s][0]}</b><i>${MOKA[s][1]}</i></div></div>
  <div class="ixbtns"><button class="ixbtn ghost" onclick="ixMoka(-1)" ${s===0?"disabled":""}>‹ Indietro</button><button class="ixbtn" onclick="ixMoka(1)" ${s===MOKA.length-1?"disabled":""}>Avanti ›</button></div></div>`;
}

/* ---- 3 · paint the scooter (lesson 4) ---- */
const COLS = [["rosso","red","#c8201e","rossa"],["blu","blue","#2f5fa8","blu"],["verde","green","#3f9a5a","verde"],["giallo","yellow","#f2c430","gialla"],["bianco","white","#f4f4f2","bianca"],["nero","black","#2b2f33","nera"],["azzurro","light blue","#7fb8c9","azzurra"],["rosa","pink","#f2a8b8","rosa"]];
window.ixCol = function(k){ IX.col = COLS[k][2]; IX.colName = COLS[k][0]; IX.colF = COLS[k][3]; IX.colEn = COLS[k][1]; ixTap(); ixSay("La mia Vespa è " + COLS[k][3] + "!"); const el = document.getElementById("ixcol"); if(el) el.outerHTML = colHTML(); };
function colHTML(){
  return `<div class="ix" id="ixcol"><div class="ixhead"><span class="ixk">Gioca · colori</span><b>Colora il tuo scooter</b></div>
  <div class="ixstage">${symSvg("scooter",'class="ixbig"').replace('fill="#7fb8c9"', `fill="${IX.col}"`)}</div>
  <div class="ixinfo"><div><b data-say="La mia Vespa è ${IX.colF||"azzurra"}!">La mia Vespa è <u>${IX.colF||"azzurra"}</u>!</b><i>Vespa is feminine: rosso → rossa. Blu, verde and rosa never change.</i><i>My Vespa is ${IX.colEn||"light blue"}!</i></div></div>
  <div class="ixcols">${COLS.map((c,k)=>`<button class="ixsw${IX.colName===c[0]?" on":""}" onclick="ixCol(${k})" aria-label="${c[0]}"><span style="background:${c[2]}"></span>${c[0]}</button>`).join("")}</div></div>`;
}

/* ---- 4 · the typewriter (lesson 7) ---- */
window.ixKey = function(k){ if(k==="⌫") IX.typed = IX.typed.slice(0,-1); else if(IX.typed.length < 22) IX.typed += k; ixTap(); const el = document.getElementById("ixtype"); if(el) el.outerHTML = typeHTML(); };
window.ixRead = function(){ if(IX.typed.trim()) ixSay(IX.typed.toLowerCase()); };
function typeHTML(){
  const rows = ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
  return `<div class="ix" id="ixtype"><div class="ixhead"><span class="ixk">Gioca · scrivi</span><b>La macchina per scrivere</b></div>
  <div class="ixpaper" aria-live="polite">${IX.typed ? IX.typed.replace(/ /g,"&nbsp;") : `<span class="ixph">Scrivi CIAO, OLIVETTI o il tuo nome…</span>`}<span class="ixcaret">|</span></div>
  <div class="ixkeys">${rows.map(r=>`<div>${r.split("").map(c=>`<button class="ixkey" onclick="ixKey('${c}')">${c}</button>`).join("")}</div>`).join("")}
    <div><button class="ixkey wide" onclick="ixKey(' ')">spazio</button><button class="ixkey" onclick="ixKey('⌫')" aria-label="Cancella">⌫</button><button class="ixkey wide go" onclick="ixRead()">Leggi ▶</button></div></div>
  <div class="ixinfo"><div><i>Type on Olivetti's machine, then tap "Leggi" to hear your word.</i></div></div></div>`;
}

/* ---- 5 · the year slider (lesson 8) ---- */
const YEARS = [[1877,"Barilla","pasta","la pasta"],[1908,"Olivetti","macchina","la macchina per scrivere"],[1933,"Bialetti","moka","la moka"],[1946,"Piaggio","scooter","la Vespa"],[1947,"Ferrari","corsa","la prima Ferrari"],[1957,"Fiat","auto","la Cinquecento"],[1961,"Luxottica","occhiali","gli occhiali"],[1964,"Ferrero","vasetto","la Nutella"]];
window.ixYear = function(v){ IX.year = +v; const el = document.getElementById("ixyears"); if(el){ el.querySelector(".ixyr").textContent = IX.year; el.querySelector(".ixyl").innerHTML = yearList(); el.querySelector(".ixys").textContent = yearSay(); } };
function yearSay(){ const n = YEARS.filter(y=>y[0]<=IX.year).length; return n===0 ? "Nessun marchio, ancora." : n===1 ? "C'è un marchio." : `Ci sono ${n} marchi.`; }
function yearList(){ return YEARS.map(y=>{ const on = y[0] <= IX.year; return `<div class="ixyi${on?" on":""}"><span class="ixart">${symSvg(y[2])}</span><b>${y[0]}</b><span>${y[1]} · ${y[3]}</span></div>`; }).join(""); }
function yearsHTML(){
  return `<div class="ix" id="ixyears"><div class="ixhead"><span class="ixk">Esplora · linea del tempo</span><b>Nell'anno <span class="ixyr">${IX.year}</span></b></div>
  <input type="range" class="ixrange" min="1870" max="1970" step="1" value="${IX.year}" oninput="ixYear(this.value)" aria-label="Anno">
  <div class="ixinfo"><div><b class="ixys">${yearSay()}</b><i>Slide through the years and watch the brands appear.</i></div></div>
  <div class="ixyl">${yearList()}</div></div>`;
}

/* a product drawing on a coloured card (first pages) */
const scene = (k, bg, cap, label) => `<div class="fig venice"><div class="ixscene" style="background:${bg}">${symSvg(k)}</div><div class="cap">${cap}</div></div>`;
const FIG = {
  mappa: ()=>mapHTML(),
  mokaIx: ()=>mokaHTML(),
  colori: ()=>colHTML(),
  tastiera: ()=>typeHTML(),
  anni: ()=>yearsHTML(),
  sBarilla: ()=>scene("pasta","linear-gradient(160deg,#dfe9f6,#b9cdea)","Una scatola di pasta."),
  sVespa: ()=>scene("scooter","linear-gradient(160deg,#e3f1f0,#bfe0dc)","Uno scooter italiano."),
  s500: ()=>scene("auto","linear-gradient(160deg,#fbe7d0,#f3c99c)","Una piccola auto per tutti."),
  sFerrari: ()=>scene("corsa","linear-gradient(160deg,#fff1c4,#f6d36a)","Un'auto da corsa rossa."),
  sOlivetti: ()=>scene("macchina","linear-gradient(160deg,#e6efe9,#bcd5c7)","Una macchina per scrivere."),
  sOcchiali: ()=>scene("occhiali","linear-gradient(160deg,#f6e3ea,#e7bccd)","Un paio di occhiali da sole.")
};

/* ===== animation upgrade (27 Dec 2026) ===== */
const IXRM = () => { try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };

/* map: pins drop in, unvisited pins pulse, a cheer when all 8 are found */
function mapHTML(){
  const n = MAPPINS.filter(p=>IX.seen[p[0]]).length, cur = MAPPINS.find(p=>p[0]===IX.cur), first = !IX.mapShown; IX.mapShown = 1;
  return `<div class="ix" id="ixmap"><div class="ixhead"><span class="ixk">Esplora · mappa</span><b>I marchi d'Italia</b><span class="ixc">${n}/8</span></div>
  <svg viewBox="0 0 400 300" class="ixsvg" role="img" aria-label="Mappa del nord e del centro Italia con otto città: tocca una città per scoprire il suo marchio.">
    <defs><linearGradient id="ixsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7eaf5"/><stop offset="1" stop-color="#b9d9ec"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#ixsea)"/>
    <g class="ixwaves">${[40,90,140,190,240].map((y,k)=>`<path d="M${200+k*30} ${y+40} q10 -6 20 0 t20 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`).join("")}</g>
    <path d="M40 90 L60 60 L110 40 L160 50 L200 30 L250 40 L300 30 L345 52 L352 88 L330 108 L300 116 L290 140 L296 176 L330 230 L360 300 L200 300 L170 232 L150 182 L92 166 L52 172 L30 140Z" fill="#f1e6cb" stroke="#c9b48a" stroke-width="2"/>
    <path d="M60 60 L110 40 L160 50 L200 30 L250 40 L300 30 L345 52" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/>
    ${[[90,52],[150,44],[220,38],[290,36]].map(([x,y])=>`<path d="M${x-14} ${y+12} l14 -18 l14 18z" fill="#d9ccb0"/><path d="M${x-5} ${y} l5 -6 l5 6z" fill="#fff"/>`).join("")}
    <path d="M70 132 Q160 128 290 140" fill="none" stroke="#8fc0dc" stroke-width="3" class="ixriver"/>
    ${MAPPINS.map((p,k)=>{ const on = IX.seen[p[0]], act = IX.cur===p[0]; return `<g class="ixpin${first?" drop":""}${act?" act":""}" style="animation-delay:${k*90}ms" role="button" tabindex="0" aria-label="${p[1]}" onclick="ixMap('${p[0]}')" onkeydown="if(event.key==='Enter'||event.key===' ')ixMap('${p[0]}')">
      ${on?"":`<circle cx="${p[5]}" cy="${p[6]}" r="13" class="ixring"/>`}
      <circle cx="${p[5]}" cy="${p[6]}" r="${act?16:13}" fill="${on?"#b5532e":"#fff"}" stroke="#b5532e" stroke-width="3"/>
      ${on ? `<g transform="translate(${p[5]-10} ${p[6]-10}) scale(.2)">${SYMART[p[7]]}</g>` : `<text x="${p[5]}" y="${p[6]+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#b5532e">?</text>`}
      <text x="${p[5]}" y="${p[6]+26}" text-anchor="middle" font-size="11" font-weight="700" fill="#3a3530">${p[1]}</text></g>`; }).join("")}
    ${n===8 ? `<g class="ixconf">${Array.from({length:18},(_,k)=>`<circle cx="${30+k*20}" cy="20" r="4" fill="${["#b5532e","#f2c430","#3f9a5a","#3f7fbf"][k%4]}" style="animation-delay:${k*60}ms"/>`).join("")}</g>` : ""}
  </svg>
  <div class="ixinfo ixin">${n===8 && !cur ? "" : cur ? `<span class="ixart pop">${symSvg(cur[7])}</span><div><b>${cur[1]} · ${cur[2]}</b><span data-say="A ${cur[1]} nasce ${cur[3]}.">A ${cur[1]} nasce ${cur[3]}.</span><i>${cur[1]}: home of ${cur[4]}.</i></div>` : `<div><b>Tocca una città!</b><i>Tap a town to find its brand.</i></div>`}</div>
  ${n===8 ? `<div class="ixcheer">Bravo! Hai trovato tutti gli otto marchi.<i>Well done! You found all eight brands.</i></div>` : ""}</div>`;
}

/* moka: real animation, with a "watch it all" button */
function mokaHTML(){
  const s = IX.step, coffee = s>=1, fire = s>=2, up = s>=3, done = s>=4;
  return `<div class="ix" id="ixmoka"><div class="ixhead"><span class="ixk">Esplora · passo dopo passo</span><b>Come funziona la moka</b><span class="ixc">${s+1}/5</span></div>
  <svg viewBox="0 0 400 260" class="ixsvg ixmoka s${s}" role="img" aria-label="Una moka tagliata a metà: si vede l'acqua sotto, il filtro con il caffè e la parte di sopra.">
    <rect width="400" height="260" fill="#f6efe4"/><rect x="0" y="236" width="400" height="24" fill="#e6dccb"/>
    <g transform="translate(140 20)">
      <path d="M20 10 h80 l-6 80 h-68z" fill="#eef2f4" stroke="#6f7a84" stroke-width="3"/>
      <clipPath id="ixtop"><path d="M23 12 h74 l-6 76 h-62z"/></clipPath>
      <g clip-path="url(#ixtop)"><rect x="20" y="10" width="80" height="80" fill="#5a3a22" class="ixcoffee ${done?"full":""}"/></g>
      <path d="M46 90 h28 v-60" fill="none" stroke="#6f7a84" stroke-width="3"/>
      <path d="M60 34 q-8 -10 0 -18 q8 8 0 18" fill="#5a3a22" class="ixspout ${up?"on":""}"/>
      <g class="ixsteam ${done?"on":""}">${[44,60,76].map((x,k)=>`<path d="M${x} 6 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke="#b9b2a8" stroke-width="3" stroke-linecap="round" style="animation-delay:${k*400}ms"/>`).join("")}</g>
      <rect x="22" y="92" width="76" height="10" rx="3" fill="#6f7a84"/>
      <path d="M30 104 h60 l-8 22 h-44z" fill="${coffee?"#7a4a2a":"#fff"}" stroke="#6f7a84" stroke-width="3" class="ixfilter ${coffee?"on":""}"/>
      ${coffee?`<g fill="#5a3a22" opacity=".6">${Array.from({length:12},(_,k)=>`<circle cx="${40+(k*7)%42}" cy="${110+(k%3)*5}" r="1.6"/>`).join("")}</g>`:""}
      <path d="M56 126 h8 v62 h-8z" fill="#eef2f4" stroke="#6f7a84" stroke-width="2"/>
      <path d="M16 128 h88 l10 76 h-108z" fill="#eef2f4" stroke="#6f7a84" stroke-width="3"/>
      <clipPath id="ixbot"><path d="M18 130 h84 l10 72 h-104z"/></clipPath>
      <g clip-path="url(#ixbot)"><rect x="0" y="${up?178:150}" width="120" height="60" fill="#8fc0e6" opacity=".85" class="ixwater${s===3?" drain":""}"/>
        ${fire?`<g class="ixbub">${Array.from({length:9},(_,k)=>`<circle cx="${26+(k*11)%70}" cy="196" r="${2+(k%3)}" fill="#fff" opacity=".8" style="animation-delay:${k*220}ms"/>`).join("")}</g>`:""}</g>
      ${up?`<path d="M60 186 v-64" stroke="#8fc0e6" stroke-width="5" class="ixrise"/><path d="M60 118 v-28" stroke="#7a4a2a" stroke-width="4" class="ixrise b"/>`:""}
      <g transform="translate(60 214)" class="ixfire ${fire?"on":""}">${[-30,-10,10,30].map((x,k)=>`<g style="animation-delay:${k*120}ms"><path d="M${x} 18 q-8 -12 0 -22 q8 10 0 22" fill="#f2a33a"/><path d="M${x} 18 q-4 -6 0 -12 q4 6 0 12" fill="#f4e3a1"/></g>`).join("")}</g>
      <text x="128" y="40" font-size="12" fill="#6b5444" font-style="italic">la parte di sopra</text><text x="128" y="118" font-size="12" fill="#6b5444" font-style="italic">il filtro</text><text x="128" y="170" font-size="12" fill="#6b5444" font-style="italic">la caldaia</text>
    </g>
  </svg>
  <div class="ixinfo ixin" key="${s}"><div><b data-say="${MOKA[s][0]}">${MOKA[s][0]}</b><i>${MOKA[s][1]}</i></div></div>
  ${s===MOKA.length-1 ? `<div class="ixbtns"><button class="ixbtn ghost" onclick="IX.step=0;ixMoka(0);try{updateChrome()}catch(e){}">↺ Guarda di nuovo</button></div>` : `<p class="ixhint">Tocca «Avanti» qui sotto.</p>`}</div>`;
}
window.ixMokaPlay = function(){ clearInterval(IX.mt); if(IXRM()){ IX.step = MOKA.length-2; return ixMoka(1); } IX.mt = setInterval(()=>{ if(IX.step >= MOKA.length-1 || !document.getElementById("ixmoka")) return clearInterval(IX.mt); ixMoka(1); }, 2600); ixMoka(1); };

/* scooter: the colour fades in place, and "Vai!" drives it off and back */
function colHTML(){
  return `<div class="ix" id="ixcol"><div class="ixhead"><span class="ixk">Gioca · colori</span><b>Colora il tuo scooter</b></div>
  <div class="ixstage ixroad"><div class="ixmove"><svg viewBox="0 0 100 100" class="ixbig" aria-hidden="true">${SYMART.scooter.replace('fill="#7fb8c9"', `fill="${IX.col}" style="transition:fill .6s"`)
     .replace(/<circle cx="(26|76)" cy="74" r="5" fill="#9aa3ab"\/>/g, (m,x)=>`<g class="ixwheel" style="transform-origin:${x}px 74px"><circle cx="${x}" cy="74" r="5" fill="#9aa3ab"/><path d="M${x} 66 v16 M${+x-8} 74 h16" stroke="#9aa3ab" stroke-width="1.6"/></g>`)}</svg>
     <span class="ixpuff"></span><span class="ixpuff b"></span></div><div class="ixlane"></div></div>
  <div class="ixinfo"><div><b data-say="La mia Vespa è ${IX.colF||"azzurra"}!">La mia Vespa è <u>${IX.colF||"azzurra"}</u>!</b><i>Vespa is feminine: rosso → rossa. Blu, verde and rosa never change.</i></div></div>
  <div class="ixcols">${COLS.map((c,k)=>`<button class="ixsw${IX.colName===c[0]?" on":""}" onclick="ixCol(${k})" aria-label="${c[0]}"><span style="background:${c[2]}"></span>${c[0]}</button>`).join("")}</div>
  <div class="ixbtns"><button class="ixbtn" onclick="ixGo()">Vai! Brum brum</button></div></div>`;
}
window.ixCol = function(k){
  IX.col = COLS[k][2]; IX.colName = COLS[k][0]; IX.colF = COLS[k][3]; IX.colEn = COLS[k][1]; ixTap(); ixSay("La mia Vespa è " + COLS[k][3] + "!");
  const el = document.getElementById("ixcol"); if(!el) return;
  const body = el.querySelector(".ixbody"); if(body) body.setAttribute("fill", IX.col);
  el.querySelectorAll(".ixsw").forEach((b,i)=>b.classList.toggle("on", i===k));
  const b = el.querySelector(".ixinfo b"); b.innerHTML = `La mia Vespa è <u>${IX.colF}</u>!`; b.dataset.say = `La mia Vespa è ${IX.colF}!`;
  el.querySelector(".ixstage").classList.remove("flash"); void el.offsetWidth; el.querySelector(".ixstage").classList.add("flash");
};
window.ixGo = function(){ const st = document.querySelector("#ixcol .ixstage"); if(!st) return; ixSay("Brum brum! La Vespa parte."); st.classList.remove("go"); void st.offsetWidth; st.classList.add("go"); };

/* typewriter: keys strike, the letter stamps onto the paper, the carriage slides, and the bell rings at the end */
function typeHTML(){
  const rows = ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
  return `<div class="ix" id="ixtype"><div class="ixhead"><span class="ixk">Gioca · scrivi</span><b>La macchina per scrivere</b></div>
  <div class="ixcarriage"><div class="ixroll"></div><div class="ixpaper" aria-live="polite"><span class="ixtxt">${IX.typed.replace(/ /g,"&nbsp;")}</span><span class="ixcaret">|</span>${IX.typed?"":`<span class="ixph">Scrivi CIAO, OLIVETTI o il tuo nome…</span>`}</div><span class="ixding">ding!</span></div>
  <div class="ixkeys">${rows.map(r=>`<div>${r.split("").map(c=>`<button class="ixkey" onclick="ixKey('${c}',this)">${c}</button>`).join("")}</div>`).join("")}
    <div><button class="ixkey wide" onclick="ixKey(' ',this)">spazio</button><button class="ixkey" onclick="ixKey('⌫',this)" aria-label="Cancella">⌫</button><button class="ixkey wide go" onclick="ixRead()">Leggi ▶</button></div></div>
  <div class="ixinfo"><div><i>Type on Olivetti's machine, then tap "Leggi" to hear your word.</i></div></div></div>`;
}
window.ixKey = function(k, btn){
  const el = document.getElementById("ixtype"); if(!el) return;
  if(k==="⌫") IX.typed = IX.typed.slice(0,-1); else if(IX.typed.length < 18) IX.typed += k;
  ixTap();
  if(btn){ btn.classList.remove("hit"); void btn.offsetWidth; btn.classList.add("hit"); }
  const ph = el.querySelector(".ixph"); if(ph) ph.remove();
  const t = el.querySelector(".ixtxt");
  t.innerHTML = IX.typed.slice(0,-1).replace(/ /g,"&nbsp;") + (IX.typed && k!=="⌫" ? `<span class="ixnew">${IX.typed.slice(-1).replace(" ","&nbsp;")}</span>` : IX.typed.slice(-1).replace(" ","&nbsp;"));
  el.querySelector(".ixpaper").style.transform = `translateX(${-Math.min(IX.typed.length,18)*7}px)`;
  if(IX.typed.length === 18){ const d = el.querySelector(".ixding"); d.classList.remove("on"); void d.offsetWidth; d.classList.add("on"); }
};

/* timeline: brands pop in as the years pass, with a play button */
function yearsHTML(){
  return `<div class="ix" id="ixyears"><div class="ixhead"><span class="ixk">Esplora · linea del tempo</span><b>Nell'anno <span class="ixyr">${IX.year}</span></b></div>
  <div class="ixtrack"><input type="range" class="ixrange" min="1870" max="1970" step="1" value="${IX.year}" oninput="ixYear(this.value)" aria-label="Anno">
    <div class="ixticks">${YEARS.map(y=>`<span style="left:${(y[0]-1870)}%"></span>`).join("")}</div></div>
  <div class="ixinfo"><div><b class="ixys">${yearSay()}</b><i>Slide through the years and watch the brands appear.</i></div></div>
  <div class="ixbtns"><button class="ixbtn" onclick="ixYearPlay()">▶ Guarda gli anni</button></div>
  <div class="ixyl">${yearList()}</div></div>`;
}
window.ixYear = function(v){
  const before = YEARS.filter(y=>y[0]<=IX.year).length; IX.year = +v;
  const el = document.getElementById("ixyears"); if(!el) return;
  el.querySelector(".ixyr").textContent = IX.year; el.querySelector(".ixrange").value = IX.year; el.querySelector(".ixys").textContent = yearSay();
  el.querySelectorAll(".ixyi").forEach((d,i)=>{ const on = YEARS[i][0] <= IX.year; if(on && !d.classList.contains("on")){ d.classList.add("on","pop"); setTimeout(()=>d.classList.remove("pop"), 600); ixTap(); } else if(!on) d.classList.remove("on"); });
};
window.ixYearPlay = function(){
  cancelAnimationFrame(IX.yr); if(IXRM()) return ixYear(1970);
  const t0 = performance.now(), from = IX.year >= 1965 ? 1870 : IX.year;
  const tick = now => { const y = Math.round(from + (1970-from) * Math.min(1,(now-t0)/6500)); ixYear(y); if(y < 1970 && document.getElementById("ixyears")) IX.yr = requestAnimationFrame(tick); };
  IX.yr = requestAnimationFrame(tick);
};

/* ===== step-by-step cards driven by the bottom button, like the DNA zoom (27 Dec 2026) =====
   While a story page holds one of these cards, the big bottom button says "Avanti" and moves the card on;
   the small button beside it goes back. When the card reaches its last step, the button becomes Continua again. */
const STEPPERS = {};
if(typeof MOKA!=="undefined") STEPPERS.mokaIx = { n:()=>MOKA.length, get:()=>IX.step, label:"Avanti",
  set:k=>{ IX.step = k; const el = document.getElementById("ixmoka"); if(el) el.outerHTML = mokaHTML(); if(S.sound) try{ say(MOKA[k][0]); }catch(e){} } };
if(typeof C9!=="undefined") STEPPERS.cas9 = { n:()=>4, get:()=>C9.s, label:"Avanti", set:k=>c9Go(k - C9.s) };
if(typeof GD!=="undefined") STEPPERS.driveIx = { n:()=>6, get:()=>GD.g, label:"Prossima generazione", set:k=>gdGo(k - GD.g) };
if(typeof ERU!=="undefined") STEPPERS.eruzione = { n:()=>ERUTXT.length, label:"Avanti",
  get:()=>{ let i = 0; ERUTXT.forEach((x,k)=>{ if(ERU.h >= x[0]) i = k; }); return i; },
  set:k=>eruTo(ERUTXT[k][0]) };
function stepFig(){ const st = STEPS[S.step]; if(!st || st.type!=="story") return null; const b = st.blocks.find(b=>b.k==="fig" && STEPPERS[b.f]); return b ? STEPPERS[b.f] : null; }
function zoomHere(){ const sp = stepFig(); if(!sp) return false; ZOOM.length = sp.n(); ZI = sp.get(); return true; }
function zoomLabel(){ const sp = stepFig(); return (sp ? sp.label : "Avanti") + ' <span aria-hidden="true">›</span>'; }
function zoomGo(k){
  const sp = stepFig(); if(!sp) return;
  k = Math.max(0, Math.min(sp.n()-1, k)); if(k === sp.get()) return;
  try{ SFX.tap(); }catch(e){}
  sp.set(k); ZI = sp.get();
  try{ updateChrome(); }catch(e){}
  const zo = document.getElementById("zout"); if(zo){ zo.textContent = "‹"; zo.setAttribute("aria-label","Indietro"); }
  const card = document.querySelector(`section.step[data-i="${S.step}"] .ix`);
  if(card) try{ const r = card.getBoundingClientRect(), topH = document.getElementById("top").offsetHeight, cta = document.querySelector(".cta"), ctaH = cta ? cta.offsetHeight : 96;
    if(r.top < topH || r.bottom > innerHeight - ctaH) scrollTo({ top: r.top + scrollY - topH - 8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }catch(e){}
}
/* the eruption moves hour by hour to the next stage */
window.eruTo = function(target){
  clearInterval(ERU.t); let reduce = false; try{ reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  if(reduce || target < ERU.h) return eruSet(target);
  ERU.t = setInterval(()=>{ if(ERU.h >= target || !document.getElementById("ixeru")) return clearInterval(ERU.t); eruSet(ERU.h + 1); }, 260);
};
