const PHOTOS = {
  yogurt:{ src:"../../images/a255b5beaa98.jpg", alt:"Una piccola ciotola di vetro con yogurt bianco e un pezzo di frutta, su un tavolo di legno", pos:"50% 55%", cap:"Lo yogurt.", credit:"Susan Slater", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Yoghurt_in_bowl_011715.jpg" },
  batterio:{ src:"../../images/a029546bf65a.jpg", alt:"Un batterio a forma di bastoncino al microscopio elettronico, su un filtro pieno di buchi rotondi", pos:"50% 15%", cap:"Un batterio al microscopio.", credit:"CDC / Evangeline Sowers, Janice Carr · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg" },
  fagi:{ src:"../../images/be344de0795a.jpg", alt:"Al microscopio elettronico: tanti piccoli virus con la testa rotonda e le gambe sottili, attaccati alla parete di un batterio", pos:"50% 50%", cap:"Fagi su un batterio.", credit:"Professor Graham Beards", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Phage.jpg" },
  scienziate:{ src:"../../images/971d735c0dce.jpg", alt:"Due ritratti uno accanto all'altro: a sinistra Emmanuelle Charpentier, con i capelli scuri e ricci; a destra Jennifer Doudna, con i capelli chiari", pos:"50% 30%", cap:"Emmanuelle Charpentier e Jennifer Doudna.", credit:"Hallbauer & Fioretti; Duncan.Hull / The Royal Society", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg" }
};
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
const ING = {};
/* (no zoom card in this course) */
const ZOOM = []; let ZI = 0;
function zoomHere(){ return false; }
function zoomGo(){}

const PHAGE = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -22 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="${c||"#b8a5d9"}" stroke="#6a52a3" stroke-width="2"/><rect x="-2.5" y="1" width="5" height="18" fill="#6a52a3"/><path d="M0 19 l-12 12 M0 19 l12 12 M0 19 l-5 14 M0 19 l5 14" stroke="#6a52a3" stroke-width="2" stroke-linecap="round"/></g>`;
const FIG = {
  /* lesson 1: a phage injecting its DNA into a bacterium */
  attacco: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un fago si attacca a un batterio e ci mette dentro il suo DNA; a destra il batterio scoppia e escono tanti fagi nuovi.">
    <rect width="400" height="200" rx="14" fill="#f2f6ef"/>
    <rect x="30" y="96" width="150" height="70" rx="35" fill="#cfe7cc" stroke="#4f8f4c" stroke-width="2.5"/>
    ${PHAGE(104,52,1.25)}
    <path d="M104 92 C100 112 120 120 112 140 C106 152 90 150 84 140" fill="none" stroke="#6a52a3" stroke-width="3" stroke-dasharray="4 3"/>
    <path d="M200 130 h30" stroke="#8a8278" stroke-width="2.5" marker-end="url(#arr)"/>
    <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#8a8278"/></marker></defs>
    <g transform="translate(300 130)"><path d="M-48 -4 q-6 -26 20 -30 M48 -4 q6 -26 -20 -30 M-48 4 q-6 26 20 30 M48 4 q6 26 -20 30" fill="none" stroke="#4f8f4c" stroke-width="2.5"/>
      ${PHAGE(-18,-6,.7)}${PHAGE(14,-12,.7)}${PHAGE(2,16,.7)}${PHAGE(30,14,.7)}${PHAGE(-34,18,.7)}</g>
    <g font-size="12" fill="#5a5048" font-style="italic"><text x="105" y="186" text-anchor="middle">1 · il fago attacca</text><text x="300" y="186" text-anchor="middle">2 · il batterio scoppia</text></g>
  </svg><div class="cap">Un fago attacca un batterio.</div></div>`,

  /* lesson 2: pink salt pans with flamingos and white salt */
  saline: ()=>`<div class="fig venice"><svg viewBox="0 0 400 210" role="img" aria-label="Disegno: le saline vicino al mare, con vasche di acqua rosa, montagne di sale bianco e due fenicotteri rosa.">
    <defs><linearGradient id="slSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cde4f2"/><stop offset="1" stop-color="#f4efe6"/></linearGradient></defs>
    <rect width="400" height="210" rx="14" fill="url(#slSky)"/>
    <rect x="0" y="70" width="400" height="18" fill="#7fb2d1"/>
    <path d="M0 88 H400 V210 H0Z" fill="#e8dcc6"/>
    <path d="M20 100 H190 V150 H20Z" fill="#f2a7b8" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M210 100 H380 V150 H210Z" fill="#e88aa2" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M20 160 H190 V200 H20Z" fill="#f6c3cd" stroke="#d8c7a8" stroke-width="4"/>
    <path d="M230 200 L270 158 L310 200Z M290 200 L322 168 L354 200Z" fill="#fbfaf6" stroke="#e1dccf" stroke-width="1.5"/>
    <g stroke="#e0607e" stroke-width="2.2" fill="none" stroke-linecap="round">
      <path d="M92 126 q-2 -24 10 -30 q10 -4 10 6"/><ellipse cx="86" cy="128" rx="13" ry="7" fill="#f08aa4" stroke="none"/><path d="M84 135 v12 M90 135 l4 12"/>
      <path d="M140 122 q2 -22 -8 -28 q-8 -3 -9 6"/><ellipse cx="146" cy="124" rx="12" ry="6.5" fill="#f08aa4" stroke="none"/><path d="M148 130 v14 M142 130 l-3 14"/>
    </g>
    <path d="M110 96 l6 3 M118 94 l-3 6" stroke="#333" stroke-width="2"/><path d="M118 98 l4 2" stroke="#333" stroke-width="2"/>
    <text x="200" y="64" text-anchor="middle" font-size="12" fill="#4a6b80" font-style="italic">il mare</text>
  </svg><div class="cap">Le saline di Santa Pola, vicino ad Alicante.</div></div>`,

  /* lesson 2: CRISPR repeats with different pieces between them */
  ripetizioni: ()=>{ const cols = ["#e0a03a","#3f7fbf","#d9534f","#3f9a5a","#8a5aa6"]; let x = 18, g = "";
    for(let k=0;k<5;k++){ g += `<rect x="${x}" y="62" width="34" height="34" rx="6" fill="#5a5560"/><text x="${x+17}" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">R</text>`; x += 38;
      if(k<4){ g += `<rect x="${x}" y="62" width="34" height="34" rx="6" fill="${cols[k]}"/>`; x += 38; } }
    return `<div class="fig venice"><svg viewBox="0 0 400 150" role="img" aria-label="Disegno: una fila di quadrati grigi tutti uguali, le ripetizioni, con in mezzo quadrati di colori diversi, i pezzi diversi.">
    <rect width="400" height="150" rx="14" fill="#f4f1ea"/>
    ${g}
    <g font-size="12" fill="#5a5048" font-style="italic"><path d="M35 102 v8 M73 102 v8" stroke="#8a8278" stroke-width="1.5"/><text x="35" y="126" text-anchor="middle">uguale</text><text x="80" y="126" text-anchor="start">diverso</text></g>
    <text x="200" y="40" text-anchor="middle" font-size="13" fill="#3a3530" font-weight="600">R = la ripetizione · i colori = i pezzi diversi</text>
  </svg><div class="cap">Le ripetizioni CRISPR e i pezzi diversi.</div></div>`; },

  /* lesson 3: step 1, the bacterium stores a piece of the virus like a photo */
  foto: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: il batterio taglia un pezzo del DNA del virus e lo mette nel suo album, tra le ripetizioni grigie, come una foto nuova.">
    <rect width="400" height="190" rx="14" fill="#f2f6ef"/>
    ${PHAGE(60,62,1.1)}
    <path d="M60 104 q12 14 0 26 t0 26" fill="none" stroke="#6a52a3" stroke-width="4"/>
    <path d="M78 128 l30 -10 M78 128 l30 10" stroke="#3a3530" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="128" r="4" fill="none" stroke="#3a3530" stroke-width="2.5"/>
    <path d="M118 128 h40" stroke="#8a8278" stroke-width="2.5" stroke-dasharray="4 4"/>
    <g transform="translate(176 80)">
      <rect x="0" y="0" width="200" height="96" rx="12" fill="#fffaf0" stroke="#cbb88f" stroke-width="2"/>
      <text x="100" y="22" text-anchor="middle" font-size="12" fill="#7a4d29" font-weight="700">l'album CRISPR</text>
      ${[0,1,2,3].map(k=>`<rect x="${14+k*46}" y="36" width="14" height="40" rx="3" fill="#5a5560"/>`).join("")}
      <rect x="32" y="36" width="24" height="40" rx="4" fill="#3f7fbf"/><rect x="78" y="36" width="24" height="40" rx="4" fill="#d9534f"/>
      <rect x="124" y="36" width="24" height="40" rx="4" fill="#b8a5d9" stroke="#6a52a3" stroke-width="2" stroke-dasharray="3 2"/>
      <text x="136" y="92" text-anchor="middle" font-size="10" fill="#6a52a3" font-weight="700">nuovo!</text>
    </g>
  </svg><div class="cap">Un pezzo del virus diventa una foto nell'album.</div></div>`,

  /* lesson 3: step 3, Cas patrols with the copy and cuts the matching DNA */
  pattuglia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: la proteina Cas, come un poliziotto con la foto, controlla il DNA; quando trova il DNA del virus uguale alla foto, lo taglia.">
    <rect width="400" height="190" rx="14" fill="#eef3f8"/>
    <path d="M20 120 C80 100 120 140 180 120 S280 100 380 120" fill="none" stroke="#6a52a3" stroke-width="7" stroke-linecap="round"/>
    <path d="M232 104 l14 30 M246 104 l-14 30" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(150 46)">
      <ellipse cx="0" cy="34" rx="44" ry="30" fill="#7fb2d1" stroke="#3f6fa3" stroke-width="2.5"/>
      <text x="0" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#1d3b5a">Cas</text>
      <rect x="30" y="-6" width="34" height="24" rx="3" fill="#fffaf0" stroke="#cbb88f" stroke-width="1.5" transform="rotate(10 47 6)"/>
      <rect x="38" y="0" width="18" height="12" rx="2" fill="#b8a5d9" transform="rotate(10 47 6)"/>
      <path d="M-30 6 l-10 -16 h20z" fill="#1d3b5a"/>
    </g>
    <text x="240" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">uguale alla foto? Taglia!</text>
  </svg><div class="cap">Cas controlla il DNA e taglia quello del virus.</div></div>`,

  /* lesson 4: the guide RNA as a GPS address for Cas9 */
  gps: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un lungo filo di DNA come una strada; Cas9 con la sua guida di venti lettere arriva a un punto preciso, segnato da uno spillo del GPS, e taglia lì.">
    <rect width="400" height="200" rx="14" fill="#f3f1ec"/>
    <rect x="10" y="128" width="380" height="16" rx="8" fill="#d9d2c4"/>
    ${Array.from({length:30},(_,k)=>`<rect x="${16+k*12.6}" y="131" width="9" height="10" rx="2" fill="${["#3f9a5a","#d9534f","#3f7fbf","#e0a03a"][(k*7+3)%4]}" opacity="${k>=17&&k<=23?1:.45}"/>`).join("")}
    <path d="M232 92 c-14 0 -22 10 -22 22 c0 14 22 30 22 30 s22 -16 22 -30 c0 -12 -8 -22 -22 -22z" fill="#c0392b"/><circle cx="232" cy="113" r="7" fill="#fff"/>
    <g transform="translate(110 70)"><ellipse cx="0" cy="0" rx="40" ry="24" fill="#7fb2d1" stroke="#3f6fa3" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" font-size="16" font-weight="800" fill="#1d3b5a">Cas9</text>
      <path d="M40 4 C70 10 80 40 100 52" fill="none" stroke="#e0a03a" stroke-width="4" stroke-dasharray="6 3"/></g>
    <text x="150" y="40" font-size="12" fill="#7a5a1d" font-style="italic">la guida: 20 lettere</text>
    <text x="232" y="172" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">il posto giusto</text>
  </svg><div class="cap">La guida porta Cas9 al posto giusto.</div></div>`
};
function ptl(items){ return ""; }
/* first-page drawings (26 Dec 2026): every lesson opens with a picture */
Object.assign(FIG, {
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
  </svg><div class="cap">Una copia quasi perfetta: una lettera è cambiata.</div></div>`; },

  /* CRISPR 1·1: a spoonful of yogurt, and inside it bacteria and viruses at war */
  guerra: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: un cucchiaio di yogurt; in un cerchio ingrandito tanti batteri verdi a bastoncino e alcuni virus viola che li attaccano.">
    <rect width="400" height="230" rx="14" fill="#eef4f6"/>
    <g transform="translate(40 120)"><path d="M0 40 C0 10 30 0 60 0 C90 0 120 10 120 40 C120 70 90 80 60 80 C30 80 0 70 0 40Z" fill="#c9d4d8"/><path d="M8 38 C10 18 34 10 60 10 C86 10 110 18 112 38 C100 30 80 26 60 26 C40 26 20 30 8 38Z" fill="#fff"/>
      <path d="M118 44 L190 86" stroke="#c9d4d8" stroke-width="14" stroke-linecap="round"/></g>
    <path d="M110 140 L200 100" stroke="#8a8278" stroke-width="1.5" stroke-dasharray="3 4"/>
    <circle cx="275" cy="100" r="86" fill="#fffdf6" stroke="#3f6fa3" stroke-width="4"/>
    ${[[230,70,20],[290,60,-30],[250,130,60],[310,120,10],[275,95,-60],[220,105,80]].map(([x,y,r])=>`<rect x="${x-15}" y="${y-7}" width="30" height="14" rx="7" fill="#9ccf9a" stroke="#4f8f4c" stroke-width="1.8" transform="rotate(${r} ${x} ${y})"/>`).join("")}
    ${[[325,80],[255,46],[300,150]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.55)"><path d="M0 -22 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="2.4"/><rect x="-2.5" y="1" width="5" height="16" fill="#6a52a3"/><path d="M0 17 l-11 11 M0 17 l11 11" stroke="#6a52a3" stroke-width="2.4" stroke-linecap="round"/></g>`).join("")}
    <g font-size="12" font-style="italic"><text x="232" y="206" fill="#4f8f4c">batteri</text><text x="300" y="206" fill="#6a52a3">virus</text></g>
  </svg><div class="cap">Nello yogurt c'è una guerra invisibile.</div></div>`,

  /* CRISPR 1·2: Spain with Alicante and Santa Pola marked */
  spagna: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una mappa semplice della Spagna nel mare blu, con Madrid e, sulla costa a est, Alicante e Santa Pola segnate da uno spillo rosso.">
    <rect width="400" height="230" rx="14" fill="#cfe4f1"/>
    <path d="M60 60 L120 40 L210 44 L290 52 L320 70 L300 92 L282 104 L290 120 L270 150 L250 176 L200 190 L150 196 L110 188 L80 170 L84 140 L60 124 L70 96Z" fill="#efe3c6" stroke="#c9b48a" stroke-width="2"/>
    <path d="M60 60 L50 96 L70 96" fill="#e6dcc2" stroke="#c9b48a" stroke-width="2"/>
    <circle cx="170" cy="112" r="4" fill="#6b5444"/><text x="178" y="116" font-size="12" fill="#6b5444">Madrid</text>
    <path d="M262 150 c-9 0 -15 7 -15 15 c0 10 15 21 15 21 s15 -11 15 -21 c0 -8 -6 -15 -15 -15z" fill="#c0392b" transform="translate(0 -24)"/><circle cx="262" cy="141" r="5" fill="#fff"/>
    <text x="284" y="148" font-size="13" font-weight="700" fill="#3a3530">Alicante</text><text x="284" y="164" font-size="11" fill="#6b5444" font-style="italic">Santa Pola · le saline</text>
    <text x="340" y="200" font-size="12" fill="#4a6b80" font-style="italic">il mare</text>
    <g transform="translate(96 150)"><circle r="14" fill="#fff" opacity=".7"/><path d="M-6 6 l6 -12 l6 12z" fill="#3f6fa3"/></g>
  </svg><div class="cap">Santa Pola, vicino ad Alicante, in Spagna.</div></div>`,

  /* CRISPR 1·3: a police board with photos of the virus "criminals" */
  bacheca: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una bacheca della polizia in sughero con le foto di tre virus ricercati, collegate da fili rossi.">
    <rect width="400" height="220" rx="14" fill="#efe7da"/>
    <rect x="40" y="22" width="320" height="170" rx="8" fill="#c99a62" stroke="#8a6a4a" stroke-width="6"/>
    ${Array.from({length:40},(_,k)=>`<circle cx="${52+((k*53)%300)}" cy="${34+((k*37)%150)}" r="1.4" fill="#a87b48"/>`).join("")}
    ${[[70,40,-4,"#b8a5d9"],[170,52,3,"#7fb2d1"],[270,40,-2,"#f2a7b8"]].map(([x,y,r,c],k)=>`<g transform="rotate(${r} ${x+40} ${y+50})"><rect x="${x}" y="${y}" width="80" height="100" fill="#fffaf0" stroke="#d8c9a8"/><rect x="${x+8}" y="${y+8}" width="64" height="56" fill="#f1ece2"/>
      <g transform="translate(${x+40} ${y+38}) scale(.8)"><path d="M0 -22 l11 7 v14 l-11 7 l-11 -7 v-14z" fill="${c}" stroke="#5a4a7a" stroke-width="2"/><rect x="-2.5" y="6" width="5" height="12" fill="#5a4a7a"/></g>
      <text x="${x+40}" y="${y+80}" text-anchor="middle" font-size="10" font-weight="800" fill="#8a2a20">RICERCATO</text><text x="${x+40}" y="${y+93}" text-anchor="middle" font-size="9" fill="#6b5444">virus n. ${k+1}</text>
      <circle cx="${x+40}" cy="${y+4}" r="4" fill="#c0392b"/></g>`).join("")}
    <path d="M110 44 C150 30 190 34 210 56 M210 56 C240 30 280 30 310 44" fill="none" stroke="#c0392b" stroke-width="1.8"/>
  </svg><div class="cap">Come in un film di polizia: le foto dei nemici.</div></div>`,

  /* CRISPR 1·4: a colourful street in Old San Juan, two people walking and talking */
  sanjuan: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una strada di San Juan, a Porto Rico, con case basse di tanti colori e balconi; due persone camminano e parlano.">
    <rect width="400" height="230" rx="14" fill="#bfe0f2"/>
    ${[["#f2b84b",0],["#5fb3a6",70],["#e07a8a",140],["#7fa7d8",210],["#f0d36a",280],["#9ccf9a",340]].map(([c,x])=>`<g transform="translate(${x} 62)"><rect width="66" height="110" fill="${c}"/><rect x="0" y="0" width="66" height="8" fill="#fff" opacity=".6"/>
      <rect x="10" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/><rect x="40" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/>
      <rect x="6" y="46" width="54" height="4" fill="#fff" opacity=".8"/><path d="M6 50 v8 M18 50 v8 M30 50 v8 M42 50 v8 M54 50 v8" stroke="#fff" stroke-width="1.5" opacity=".8"/>
      <rect x="24" y="76" width="18" height="34" rx="2" fill="#6b4f34"/></g>`).join("")}
    <rect x="0" y="172" width="400" height="58" fill="#8a9fb0"/>
    ${Array.from({length:14},(_,k)=>`<rect x="${k*30}" y="${180+(k%2)*14}" width="26" height="10" rx="3" fill="#9fb3c2"/>`).join("")}
    <g transform="translate(170 150)"><circle cx="0" cy="-30" r="8" fill="#3a3530"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#c0503a"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(206 150)"><circle cx="0" cy="-30" r="8" fill="#d9b25a"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#2f6fa8"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M176 100 q8 -14 20 -4" fill="none" stroke="#fff" stroke-width="2"/><g transform="translate(188 92)"><rect x="-22" y="-20" width="44" height="18" rx="9" fill="#fff"/><text y="-7" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3530">Cas9…</text></g>
  </svg><div class="cap">San Juan, Porto Rico: una passeggiata importante.</div></div>`,

  /* CRISPR 2·1: a tailor's needle and thread sewing a cut DNA strand */
  sarto: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un filo di DNA tagliato in due; un ago con il filo rosso cuce insieme i due pezzi, come fa un sarto.">
    <rect width="400" height="220" rx="14" fill="#f6efe4"/>
    <g stroke-width="8" stroke-linecap="round" fill="none"><path d="M24 120 C60 100 100 140 150 118" stroke="#6a52a3"/><path d="M196 116 C240 96 290 140 376 112" stroke="#6a52a3"/></g>
    ${[40,64,88,112,132].map(x=>`<path d="M${x} ${104+((x*7)%20)} v24" stroke="${["#3f9a5a","#d9534f","#3f7fbf","#e0a03a"][x%4]}" stroke-width="4" opacity=".6"/>`).join("")}
    <path d="M150 118 C160 150 186 150 196 116 C206 84 168 84 172 116" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="5 3"/>
    <g transform="translate(224 64) rotate(32)"><rect x="-3" y="-60" width="6" height="96" rx="3" fill="#b9c2cb" stroke="#7d8a96"/><ellipse cx="0" cy="-50" rx="1.6" ry="6" fill="#f6efe4"/></g>
    <path d="M192 28 C230 10 270 30 252 60" fill="none" stroke="#c0392b" stroke-width="2.4"/>
    <g transform="translate(320 168)"><circle r="22" fill="#c0392b"/><circle r="22" fill="none" stroke="#86281f" stroke-width="2" stroke-dasharray="3 3"/><circle r="6" fill="#86281f"/></g>
    <text x="160" y="190" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">la cellula ripara il taglio</text>
  </svg><div class="cap">La cellula ripara il DNA, come un sarto.</div></div>`,

  /* CRISPR 2·2: a mum and four children at home, the hospital far away */
  famiglia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una casa nella campagna del Mississippi, una mamma con quattro bambini davanti alla porta; lontano, un ospedale con la croce.">
    <defs><linearGradient id="fgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c98a"/><stop offset="1" stop-color="#f7e7cf"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#fgSky)"/>
    <path d="M0 160 Q120 140 240 156 T400 150 V220 H0Z" fill="#9db58a"/>
    <g transform="translate(300 96)"><rect width="70" height="56" fill="#e8ecef"/><rect x="26" y="-14" width="18" height="14" fill="#e8ecef"/><path d="M35 6 v20 M25 16 h20" stroke="#c0392b" stroke-width="6"/><rect x="8" y="34" width="12" height="12" fill="#9fb3c2"/><rect x="50" y="34" width="12" height="12" fill="#9fb3c2"/></g>
    <g transform="translate(40 92)"><path d="M-6 30 L60 -10 L126 30Z" fill="#a8432a"/><rect x="0" y="30" width="120" height="70" fill="#f3e3c8"/><rect x="50" y="56" width="22" height="44" fill="#6b4f34"/><rect x="14" y="46" width="22" height="18" fill="#9fc7e0"/><rect x="86" y="46" width="22" height="18" fill="#9fc7e0"/></g>
    ${[[190,"#2f6fa8",1],[214,"#e0a03a",.62],[232,"#3f9a5a",.7],[250,"#c0503a",.55],[266,"#8a5aa6",.66]].map(([x,c,s])=>`<g transform="translate(${x} 196) scale(${s})"><circle cx="0" cy="-58" r="10" fill="#6b4630"/><path d="M-12 -46 h24 l6 40 h-36z" fill="${c}"/><path d="M-7 -6 v20 M7 -6 v20" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/></g>`).join("")}
  </svg><div class="cap">Victoria e i suoi quattro figli.</div></div>`,

  /* CRISPR 2·3: a newborn's hospital cot with a teddy and a heart monitor */
  culla: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una piccola culla d'ospedale con una coperta azzurra e un orsetto; accanto uno schermo con il battito del cuore.">
    <rect width="400" height="220" rx="14" fill="#eef3f8"/>
    <rect x="0" y="178" width="400" height="42" fill="#dbe4ee"/>
    <g transform="translate(70 70)"><rect x="0" y="40" width="180" height="70" rx="12" fill="#e7f1fa" stroke="#9fb3c8" stroke-width="3"/>
      <path d="M10 60 Q90 30 170 60 V100 H10Z" fill="#9fc7e0"/><circle cx="52" cy="52" r="16" fill="#f1c7a3"/><path d="M40 46 q12 -10 24 0" fill="none" stroke="#a87b5a" stroke-width="2"/><path d="M46 56 q6 4 12 0" fill="none" stroke="#a87b5a" stroke-width="1.6"/>
      <g transform="translate(140 52)"><circle r="11" fill="#c9915a"/><circle cx="-8" cy="-9" r="5" fill="#c9915a"/><circle cx="8" cy="-9" r="5" fill="#c9915a"/><circle cy="2" r="3" fill="#8a5a34"/></g>
      <path d="M20 110 v28 M160 110 v28" stroke="#9fb3c8" stroke-width="5"/><circle cx="20" cy="140" r="5" fill="#7d8a96"/><circle cx="160" cy="140" r="5" fill="#7d8a96"/></g>
    <g transform="translate(290 40)"><rect width="84" height="60" rx="8" fill="#22303f"/><path d="M8 32 h18 l6 -14 l8 26 l6 -12 h30" fill="none" stroke="#5fe0a0" stroke-width="2.4"/><path d="M42 60 v60" stroke="#7d8a96" stroke-width="4"/></g>
    <text x="160" y="206" text-anchor="middle" font-size="12" fill="#4a5a6b" font-style="italic">Philadelphia, agosto 2024</text>
  </svg><div class="cap">KJ nei suoi primi giorni, in ospedale.</div></div>`,

  /* CRISPR 2·4: a field with a farmer, plants and a plate */
  campo: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un campo con file di piante di pomodoro e una contadina con il cappello di paglia; in primo piano un piatto con un pomodoro e una forchetta.">
    <defs><linearGradient id="cpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f2"/><stop offset="1" stop-color="#eef6ea"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#cpSky)"/><circle cx="350" cy="40" r="18" fill="#f4d03f"/>
    <path d="M0 110 H400 V220 H0Z" fill="#a8c58a"/>
    ${[0,1,2,3].map(r=>Array.from({length:9},(_,k)=>{ const y=118+r*22, x=20+k*44+(r%2)*22, s=.5+r*.15; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-22" stroke="#4f8f4c" stroke-width="4"/><path d="M0 -10 q-14 -4 -16 -16 q12 2 16 12 M0 -16 q14 -4 16 -16 q-12 2 -16 12" fill="#6fae5a"/><circle cx="-6" cy="-4" r="4.5" fill="#d0503a"/><circle cx="7" cy="-8" r="4" fill="#d0503a"/></g>`; }).join("")).join("")}
    <g transform="translate(300 134)"><circle cx="0" cy="-40" r="9" fill="#c9946c"/><ellipse cx="0" cy="-46" rx="20" ry="5" fill="#e8c76a"/><path d="M-8 -50 q8 -12 16 0" fill="#e8c76a"/><path d="M-11 -30 h22 l5 36 h-32z" fill="#3f7fbf"/><path d="M-6 6 v18 M6 6 v18" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/><path d="M11 -24 l14 12" stroke="#c9946c" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(90 196)"><ellipse rx="56" ry="14" fill="#fff" stroke="#d8cfbf" stroke-width="2"/><circle cx="0" cy="-10" r="16" fill="#d0503a"/><path d="M0 -26 l-6 -4 l6 2 l6 -2z" fill="#4f8f4c"/><path d="M62 -18 v26" stroke="#9aa6b2" stroke-width="4" stroke-linecap="round"/></g>
  </svg><div class="cap">CRISPR esce dall'ospedale e va nei campi.</div></div>`,

  /* CRISPR 1·0 is the yogurt photo hero; pasta: Naples in the 1500s */
  napoli1500: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: Napoli nel Cinquecento, con il Vesuvio dietro; in una strada piena di gente un venditore ha un grande cesto di broccoli e foglie verdi.">
    <defs><linearGradient id="naSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9a8"/><stop offset="1" stop-color="#f7ead2"/></linearGradient></defs>
    <rect width="400" height="230" rx="14" fill="url(#naSky)"/>
    <path d="M190 120 L260 40 L280 46 L350 120Z" fill="#a89a8a"/><path d="M258 42 q10 -18 26 -14 q-8 -10 -22 -4" fill="#d8d0c4" opacity=".8"/>
    <rect x="0" y="118" width="400" height="16" fill="#7fb2d1"/>
    ${[["#e8c99a",0,70],["#d9a679",58,92],["#efd7b0",130,78],["#c98f6a",196,96],["#e6c38c",276,74],["#d9b48a",336,88]].map(([c,x,h])=>`<g transform="translate(${x} ${200-h})"><rect width="64" height="${h}" fill="${c}"/><rect x="0" y="0" width="64" height="6" fill="#a8663a" opacity=".5"/>${[0,1].map(r=>[0,1,2].map(k=>`<rect x="${8+k*18}" y="${14+r*26}" width="10" height="14" rx="5" fill="#5a4636" opacity=".7"/>`).join("")).join("")}</g>`).join("")}
    <rect x="0" y="200" width="400" height="30" fill="#b9a586"/>
    ${[[60,"#6b4630","#a8432a"],[96,"#4a3426","#3f6fa3"],[300,"#6b4630","#5f8a4c"],[338,"#4a3426","#8a5aa6"]].map(([x,h,c])=>`<g transform="translate(${x} 214)"><circle cx="0" cy="-40" r="7" fill="${h}"/><path d="M-9 -32 h18 l4 30 h-26z" fill="${c}"/></g>`).join("")}
    <g transform="translate(196 214)"><circle cx="0" cy="-44" r="8" fill="#6b4630"/><path d="M-10 -36 h20 l4 34 h-28z" fill="#c0503a"/>
      <path d="M14 -30 h44 l-6 26 h-32z" fill="#a87b48"/><g fill="#4f8f4c"><circle cx="24" cy="-32" r="7"/><circle cx="36" cy="-36" r="8"/><circle cx="48" cy="-32" r="7"/></g><path d="M20 -36 q8 -14 16 -2 M38 -38 q10 -14 18 0" fill="#6fae5a"/></g>
  </svg><div class="cap">Napoli nel Cinquecento: verdura per tutti.</div></div>`
});
/* ===== part 2 (medicine and food) ===== */
Object.assign(PHOTOS, {
  elica:{ src:"../../images/470e322e5a02.jpg", alt:"Una doppia elica rosa e blu che brilla come il vetro, su uno sfondo scuro", pos:"50% 50%", cap:"Illustrazione: la doppia elica.", credit:"Illustrazione (AI)", license:"", url:"" },
  sangue:{ src:"../../images/cr2-sangue.svg", alt:"Disegno: globuli rossi rotondi e alcuni globuli rossi a falce che scorrono nel sangue", pos:"50% 50%", cap:"Globuli rossi.", credit:"Disegno di LinguaLecta", license:"", url:"" },
  kj:{ src:"../../images/cr2-kj.svg", alt:"Disegno: tante piccole bolle luminose che viaggiano nel sangue verso il fegato", pos:"50% 50%", cap:"Le bolle verso il fegato.", credit:"Disegno di LinguaLecta", license:"", url:"" },
  pomodori:{ src:"../../images/pizza-sanmarzano.jpg", alt:"Pomodori lunghi su una pianta: alcuni sono rossi, altri ancora verdi", pos:"50% 60%", cap:"Pomodori sulla pianta.", credit:"Goldlocki", license:"GFDL", url:"https://commons.wikimedia.org/wiki/File:TomateSanMarzano.jpg" },
  spaghetti:{ src:"../../images/1be14b3af268.jpg", alt:"In una fabbrica di pasta, centinaia di spaghetti lunghi e gialli pendono da una grande macchina", pos:"50% 50%", cap:"Spaghetti.", credit:"Pasta Faella", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Faella_Spaghetti.jpg" },
  margherita:{ src:"../../images/pizza-margherita.jpg", alt:"Una pizza Margherita con pomodoro, mozzarella e foglie di basilico", pos:"50% 50%", cap:"Una pizza.", credit:"Stu Spivack", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Pizza_Margherita_stu_spivack.jpg" }
});
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
const BC = { A:"#3f9a5a", T:"#d9534f", C:"#3f7fbf", G:"#e0a03a" };
const strand = (x, y, s, hl) => s.split("").map((c,k)=>`<rect x="${x+k*18}" y="${y}" width="15" height="22" rx="3" fill="${BC[c]||"#ccc"}" ${hl===k?'stroke="#1f1a15" stroke-width="2.5"':''}/><text x="${x+k*18+7.5}" y="${y+16}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${c}</text>`).join("");
Object.assign(FIG, {
  /* lesson 1: the quick repair loses letters and switches the gene off */
  colla: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: il DNA tagliato in due pezzi; la cellula li riattacca in fretta ma perde due lettere, e la ricetta non funziona più.">
    <rect width="400" height="200" rx="14" fill="#f3f6f5"/>
    <text x="20" y="34" font-size="12" fill="#5a5048" font-style="italic">1 · il taglio</text>
    ${strand(20,44,"ATGGC")}<path d="M118 40 l8 30" stroke="#c0392b" stroke-width="3"/>${strand(132,44,"CTAAG")}
    <text x="20" y="114" font-size="12" fill="#5a5048" font-style="italic">2 · la riparazione veloce</text>
    ${strand(20,124,"ATGG")}${strand(92,124,"TAAG")}
    <g transform="translate(250 80)"><circle r="44" fill="#fbeeee" stroke="#d6b3b0"/><text y="-6" text-anchor="middle" font-size="13" font-weight="700" fill="#a8392a">– 2 lettere</text><text y="14" text-anchor="middle" font-size="12" fill="#6b3a36">il gene si spegne</text></g>
  </svg><div class="cap">La riparazione veloce perde qualche lettera.</div></div>`,

  /* lesson 1: base editing as a pencil with an eraser */
  matita: ()=>`<div class="fig venice"><svg viewBox="0 0 400 190" role="img" aria-label="Disegno: una matita con la gomma cancella una lettera A nel DNA e scrive al suo posto una G, senza tagliare.">
    <rect width="400" height="190" rx="14" fill="#fbf6ec"/>
    ${strand(40,110,"CTGAATG",3)}
    <text x="95" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">prima: A</text>
    <path d="M190 121 h30" stroke="#8a8278" stroke-width="2.5"/><path d="M218 115 l8 6 -8 6" fill="none" stroke="#8a8278" stroke-width="2.5"/>
    ${strand(240,110,"CTGGATG",3)}
    <text x="295" y="160" text-anchor="middle" font-size="12" fill="#5a5048" font-style="italic">dopo: G</text>
    <g transform="translate(300 18) rotate(35)"><rect x="0" y="0" width="16" height="80" rx="2" fill="#f4c542"/><rect x="0" y="-14" width="16" height="14" rx="3" fill="#e8a0b0"/><rect x="0" y="-2" width="16" height="5" fill="#b9b9b9"/><path d="M0 80 L8 98 L16 80Z" fill="#f1d9a8"/><path d="M5 91 L8 98 L11 91Z" fill="#3a3530"/></g>
  </svg><div class="cap">Il base editing: una lettera cambia, senza tagliare.</div></div>`,

  /* lesson 2: newborn haemoglobin switched back on */
  neonato: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: un interruttore. Prima della nascita l'emoglobina del neonato è accesa; dopo la nascita è spenta; con CRISPR si riaccende e i globuli rossi tornano rotondi.">
    <rect width="400" height="200" rx="14" fill="#f2f7f6"/>
    ${[[70,"prima di nascere",true],[200,"dopo la nascita",false],[330,"con CRISPR",true]].map(([x,t,on])=>`<g transform="translate(${x} 70)"><rect x="-26" y="-36" width="52" height="72" rx="12" fill="#fff" stroke="#c9d4d2" stroke-width="2"/><rect x="-14" y="${on?-26:2}" width="28" height="24" rx="6" fill="${on?"#1f8073":"#b9c2c0"}"/><text y="56" text-anchor="middle" font-size="12" fill="#3a4a48" font-style="italic">${t}</text><text y="72" text-anchor="middle" font-size="11" font-weight="700" fill="${on?"#1f8073":"#8a9593"}">${on?"accesa":"spenta"}</text></g>`).join("")}
    <g transform="translate(330 170)"><ellipse cx="-16" cy="0" rx="10" ry="9" fill="#e0574c"/><ellipse cx="8" cy="0" rx="10" ry="9" fill="#e0574c"/></g>
    <text x="200" y="22" text-anchor="middle" font-size="12" fill="#3a4a48" font-weight="600">l'emoglobina del neonato</text>
  </svg><div class="cap">CRISPR riaccende l'emoglobina del neonato.</div></div>`,

  /* lesson 3: fat bubbles carrying the medicine to the liver */
  bolle: ()=>`<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: piccole bolle gialle di grasso viaggiano in un vaso del sangue, insieme ai globuli rossi, verso il fegato.">
    <rect width="400" height="200" rx="14" fill="#fbf1ee"/>
    <path d="M0 80 H260 Q300 80 300 110 V200" fill="none" stroke="#f3c9c2" stroke-width="56"/>
    ${[[30,80],[110,72],[190,88]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="13" fill="#e0574c" opacity=".85"/>`).join("")}
    ${[[60,74],[80,90],[140,84],[160,70],[220,76],[240,92],[286,120],[300,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#f4d03f" stroke="#c9a227" stroke-width="1.2"/>`).join("")}
    <path d="M250 160 C250 130 300 120 350 132 C390 142 392 178 360 186 C320 196 260 194 250 160Z" fill="#a8432a"/>
    <text x="318" y="164" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">il fegato</text>
    <g font-size="12" fill="#6b3a36" font-style="italic"><text x="60" y="140">bolle di grasso con la medicina</text></g>
  </svg><div class="cap">Le bolle portano la medicina al fegato.</div></div>`,

  /* lesson 4: a law book with a plant */
  legge: ()=>`<div class="fig venice"><svg viewBox="0 0 400 180" role="img" aria-label="Disegno: un libro delle leggi con la bandiera blu e le stelle dell'Europa e, accanto, una piantina di pomodoro.">
    <rect width="400" height="180" rx="14" fill="#eef2f8"/>
    <g transform="translate(70 28)"><rect width="130" height="124" rx="8" fill="#2f4f8f"/><rect x="8" y="6" width="114" height="112" rx="5" fill="#3a5ca3"/>
      ${Array.from({length:12},(_,k)=>{ const a = k/12*2*Math.PI; return `<circle cx="${65+30*Math.cos(a)}" cy="${56+30*Math.sin(a)}" r="3.4" fill="#f4d03f"/>`; }).join("")}
      <text x="65" y="108" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">LEGGE 2026</text></g>
    <g transform="translate(290 150)"><path d="M0 0 V-80" stroke="#4f8f4c" stroke-width="5"/><path d="M0 -40 q-30 -10 -36 -32 q24 2 36 24 M0 -60 q28 -8 34 -30 q-22 2 -34 22" fill="#6fae5a"/>
      <circle cx="-22" cy="-20" r="11" fill="#d0503a"/><circle cx="20" cy="-34" r="10" fill="#d0503a"/><circle cx="14" cy="-12" r="9" fill="#6fae5a"/>
      <rect x="-26" y="0" width="52" height="16" rx="3" fill="#a8663a" transform="translate(0 -6)"/></g>
  </svg><div class="cap">Nuove regole in Europa.</div></div>`
});
function ptl(items){ return ""; }
/* first-page drawings (26 Dec 2026): every lesson opens with a picture */
Object.assign(FIG, {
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
  </svg><div class="cap">Una copia quasi perfetta: una lettera è cambiata.</div></div>`; },

  /* CRISPR 1·1: a spoonful of yogurt, and inside it bacteria and viruses at war */
  guerra: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: un cucchiaio di yogurt; in un cerchio ingrandito tanti batteri verdi a bastoncino e alcuni virus viola che li attaccano.">
    <rect width="400" height="230" rx="14" fill="#eef4f6"/>
    <g transform="translate(40 120)"><path d="M0 40 C0 10 30 0 60 0 C90 0 120 10 120 40 C120 70 90 80 60 80 C30 80 0 70 0 40Z" fill="#c9d4d8"/><path d="M8 38 C10 18 34 10 60 10 C86 10 110 18 112 38 C100 30 80 26 60 26 C40 26 20 30 8 38Z" fill="#fff"/>
      <path d="M118 44 L190 86" stroke="#c9d4d8" stroke-width="14" stroke-linecap="round"/></g>
    <path d="M110 140 L200 100" stroke="#8a8278" stroke-width="1.5" stroke-dasharray="3 4"/>
    <circle cx="275" cy="100" r="86" fill="#fffdf6" stroke="#3f6fa3" stroke-width="4"/>
    ${[[230,70,20],[290,60,-30],[250,130,60],[310,120,10],[275,95,-60],[220,105,80]].map(([x,y,r])=>`<rect x="${x-15}" y="${y-7}" width="30" height="14" rx="7" fill="#9ccf9a" stroke="#4f8f4c" stroke-width="1.8" transform="rotate(${r} ${x} ${y})"/>`).join("")}
    ${[[325,80],[255,46],[300,150]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.55)"><path d="M0 -22 l9 6 v11 l-9 6 l-9 -6 v-11z" fill="#b8a5d9" stroke="#6a52a3" stroke-width="2.4"/><rect x="-2.5" y="1" width="5" height="16" fill="#6a52a3"/><path d="M0 17 l-11 11 M0 17 l11 11" stroke="#6a52a3" stroke-width="2.4" stroke-linecap="round"/></g>`).join("")}
    <g font-size="12" font-style="italic"><text x="232" y="206" fill="#4f8f4c">batteri</text><text x="300" y="206" fill="#6a52a3">virus</text></g>
  </svg><div class="cap">Nello yogurt c'è una guerra invisibile.</div></div>`,

  /* CRISPR 1·2: Spain with Alicante and Santa Pola marked */
  spagna: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una mappa semplice della Spagna nel mare blu, con Madrid e, sulla costa a est, Alicante e Santa Pola segnate da uno spillo rosso.">
    <rect width="400" height="230" rx="14" fill="#cfe4f1"/>
    <path d="M60 60 L120 40 L210 44 L290 52 L320 70 L300 92 L282 104 L290 120 L270 150 L250 176 L200 190 L150 196 L110 188 L80 170 L84 140 L60 124 L70 96Z" fill="#efe3c6" stroke="#c9b48a" stroke-width="2"/>
    <path d="M60 60 L50 96 L70 96" fill="#e6dcc2" stroke="#c9b48a" stroke-width="2"/>
    <circle cx="170" cy="112" r="4" fill="#6b5444"/><text x="178" y="116" font-size="12" fill="#6b5444">Madrid</text>
    <path d="M262 150 c-9 0 -15 7 -15 15 c0 10 15 21 15 21 s15 -11 15 -21 c0 -8 -6 -15 -15 -15z" fill="#c0392b" transform="translate(0 -24)"/><circle cx="262" cy="141" r="5" fill="#fff"/>
    <text x="284" y="148" font-size="13" font-weight="700" fill="#3a3530">Alicante</text><text x="284" y="164" font-size="11" fill="#6b5444" font-style="italic">Santa Pola · le saline</text>
    <text x="340" y="200" font-size="12" fill="#4a6b80" font-style="italic">il mare</text>
    <g transform="translate(96 150)"><circle r="14" fill="#fff" opacity=".7"/><path d="M-6 6 l6 -12 l6 12z" fill="#3f6fa3"/></g>
  </svg><div class="cap">Santa Pola, vicino ad Alicante, in Spagna.</div></div>`,

  /* CRISPR 1·3: a police board with photos of the virus "criminals" */
  bacheca: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una bacheca della polizia in sughero con le foto di tre virus ricercati, collegate da fili rossi.">
    <rect width="400" height="220" rx="14" fill="#efe7da"/>
    <rect x="40" y="22" width="320" height="170" rx="8" fill="#c99a62" stroke="#8a6a4a" stroke-width="6"/>
    ${Array.from({length:40},(_,k)=>`<circle cx="${52+((k*53)%300)}" cy="${34+((k*37)%150)}" r="1.4" fill="#a87b48"/>`).join("")}
    ${[[70,40,-4,"#b8a5d9"],[170,52,3,"#7fb2d1"],[270,40,-2,"#f2a7b8"]].map(([x,y,r,c],k)=>`<g transform="rotate(${r} ${x+40} ${y+50})"><rect x="${x}" y="${y}" width="80" height="100" fill="#fffaf0" stroke="#d8c9a8"/><rect x="${x+8}" y="${y+8}" width="64" height="56" fill="#f1ece2"/>
      <g transform="translate(${x+40} ${y+38}) scale(.8)"><path d="M0 -22 l11 7 v14 l-11 7 l-11 -7 v-14z" fill="${c}" stroke="#5a4a7a" stroke-width="2"/><rect x="-2.5" y="6" width="5" height="12" fill="#5a4a7a"/></g>
      <text x="${x+40}" y="${y+80}" text-anchor="middle" font-size="10" font-weight="800" fill="#8a2a20">RICERCATO</text><text x="${x+40}" y="${y+93}" text-anchor="middle" font-size="9" fill="#6b5444">virus n. ${k+1}</text>
      <circle cx="${x+40}" cy="${y+4}" r="4" fill="#c0392b"/></g>`).join("")}
    <path d="M110 44 C150 30 190 34 210 56 M210 56 C240 30 280 30 310 44" fill="none" stroke="#c0392b" stroke-width="1.8"/>
  </svg><div class="cap">Come in un film di polizia: le foto dei nemici.</div></div>`,

  /* CRISPR 1·4: a colourful street in Old San Juan, two people walking and talking */
  sanjuan: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: una strada di San Juan, a Porto Rico, con case basse di tanti colori e balconi; due persone camminano e parlano.">
    <rect width="400" height="230" rx="14" fill="#bfe0f2"/>
    ${[["#f2b84b",0],["#5fb3a6",70],["#e07a8a",140],["#7fa7d8",210],["#f0d36a",280],["#9ccf9a",340]].map(([c,x])=>`<g transform="translate(${x} 62)"><rect width="66" height="110" fill="${c}"/><rect x="0" y="0" width="66" height="8" fill="#fff" opacity=".6"/>
      <rect x="10" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/><rect x="40" y="22" width="16" height="24" rx="2" fill="#2f4f6f" opacity=".75"/>
      <rect x="6" y="46" width="54" height="4" fill="#fff" opacity=".8"/><path d="M6 50 v8 M18 50 v8 M30 50 v8 M42 50 v8 M54 50 v8" stroke="#fff" stroke-width="1.5" opacity=".8"/>
      <rect x="24" y="76" width="18" height="34" rx="2" fill="#6b4f34"/></g>`).join("")}
    <rect x="0" y="172" width="400" height="58" fill="#8a9fb0"/>
    ${Array.from({length:14},(_,k)=>`<rect x="${k*30}" y="${180+(k%2)*14}" width="26" height="10" rx="3" fill="#9fb3c2"/>`).join("")}
    <g transform="translate(170 150)"><circle cx="0" cy="-30" r="8" fill="#3a3530"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#c0503a"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(206 150)"><circle cx="0" cy="-30" r="8" fill="#d9b25a"/><path d="M-9 -20 h18 l4 30 h-26z" fill="#2f6fa8"/><path d="M-6 10 l-2 18 M6 10 l2 18" stroke="#3a3530" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M176 100 q8 -14 20 -4" fill="none" stroke="#fff" stroke-width="2"/><g transform="translate(188 92)"><rect x="-22" y="-20" width="44" height="18" rx="9" fill="#fff"/><text y="-7" text-anchor="middle" font-size="10" font-weight="700" fill="#3a3530">Cas9…</text></g>
  </svg><div class="cap">San Juan, Porto Rico: una passeggiata importante.</div></div>`,

  /* CRISPR 2·1: a tailor's needle and thread sewing a cut DNA strand */
  sarto: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un filo di DNA tagliato in due; un ago con il filo rosso cuce insieme i due pezzi, come fa un sarto.">
    <rect width="400" height="220" rx="14" fill="#f6efe4"/>
    <g stroke-width="8" stroke-linecap="round" fill="none"><path d="M24 120 C60 100 100 140 150 118" stroke="#6a52a3"/><path d="M196 116 C240 96 290 140 376 112" stroke="#6a52a3"/></g>
    ${[40,64,88,112,132].map(x=>`<path d="M${x} ${104+((x*7)%20)} v24" stroke="${["#3f9a5a","#d9534f","#3f7fbf","#e0a03a"][x%4]}" stroke-width="4" opacity=".6"/>`).join("")}
    <path d="M150 118 C160 150 186 150 196 116 C206 84 168 84 172 116" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="5 3"/>
    <g transform="translate(224 64) rotate(32)"><rect x="-3" y="-60" width="6" height="96" rx="3" fill="#b9c2cb" stroke="#7d8a96"/><ellipse cx="0" cy="-50" rx="1.6" ry="6" fill="#f6efe4"/></g>
    <path d="M192 28 C230 10 270 30 252 60" fill="none" stroke="#c0392b" stroke-width="2.4"/>
    <g transform="translate(320 168)"><circle r="22" fill="#c0392b"/><circle r="22" fill="none" stroke="#86281f" stroke-width="2" stroke-dasharray="3 3"/><circle r="6" fill="#86281f"/></g>
    <text x="160" y="190" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">la cellula ripara il taglio</text>
  </svg><div class="cap">La cellula ripara il DNA, come un sarto.</div></div>`,

  /* CRISPR 2·2: a mum and four children at home, the hospital far away */
  famiglia: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una casa nella campagna del Mississippi, una mamma con quattro bambini davanti alla porta; lontano, un ospedale con la croce.">
    <defs><linearGradient id="fgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c98a"/><stop offset="1" stop-color="#f7e7cf"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#fgSky)"/>
    <path d="M0 160 Q120 140 240 156 T400 150 V220 H0Z" fill="#9db58a"/>
    <g transform="translate(300 96)"><rect width="70" height="56" fill="#e8ecef"/><rect x="26" y="-14" width="18" height="14" fill="#e8ecef"/><path d="M35 6 v20 M25 16 h20" stroke="#c0392b" stroke-width="6"/><rect x="8" y="34" width="12" height="12" fill="#9fb3c2"/><rect x="50" y="34" width="12" height="12" fill="#9fb3c2"/></g>
    <g transform="translate(40 92)"><path d="M-6 30 L60 -10 L126 30Z" fill="#a8432a"/><rect x="0" y="30" width="120" height="70" fill="#f3e3c8"/><rect x="50" y="56" width="22" height="44" fill="#6b4f34"/><rect x="14" y="46" width="22" height="18" fill="#9fc7e0"/><rect x="86" y="46" width="22" height="18" fill="#9fc7e0"/></g>
    ${[[190,"#2f6fa8",1],[214,"#e0a03a",.62],[232,"#3f9a5a",.7],[250,"#c0503a",.55],[266,"#8a5aa6",.66]].map(([x,c,s])=>`<g transform="translate(${x} 196) scale(${s})"><circle cx="0" cy="-58" r="10" fill="#6b4630"/><path d="M-12 -46 h24 l6 40 h-36z" fill="${c}"/><path d="M-7 -6 v20 M7 -6 v20" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/></g>`).join("")}
  </svg><div class="cap">Victoria e i suoi quattro figli.</div></div>`,

  /* CRISPR 2·3: a newborn's hospital cot with a teddy and a heart monitor */
  culla: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: una piccola culla d'ospedale con una coperta azzurra e un orsetto; accanto uno schermo con il battito del cuore.">
    <rect width="400" height="220" rx="14" fill="#eef3f8"/>
    <rect x="0" y="178" width="400" height="42" fill="#dbe4ee"/>
    <g transform="translate(70 70)"><rect x="0" y="40" width="180" height="70" rx="12" fill="#e7f1fa" stroke="#9fb3c8" stroke-width="3"/>
      <path d="M10 60 Q90 30 170 60 V100 H10Z" fill="#9fc7e0"/><circle cx="52" cy="52" r="16" fill="#f1c7a3"/><path d="M40 46 q12 -10 24 0" fill="none" stroke="#a87b5a" stroke-width="2"/><path d="M46 56 q6 4 12 0" fill="none" stroke="#a87b5a" stroke-width="1.6"/>
      <g transform="translate(140 52)"><circle r="11" fill="#c9915a"/><circle cx="-8" cy="-9" r="5" fill="#c9915a"/><circle cx="8" cy="-9" r="5" fill="#c9915a"/><circle cy="2" r="3" fill="#8a5a34"/></g>
      <path d="M20 110 v28 M160 110 v28" stroke="#9fb3c8" stroke-width="5"/><circle cx="20" cy="140" r="5" fill="#7d8a96"/><circle cx="160" cy="140" r="5" fill="#7d8a96"/></g>
    <g transform="translate(290 40)"><rect width="84" height="60" rx="8" fill="#22303f"/><path d="M8 32 h18 l6 -14 l8 26 l6 -12 h30" fill="none" stroke="#5fe0a0" stroke-width="2.4"/><path d="M42 60 v60" stroke="#7d8a96" stroke-width="4"/></g>
    
  </svg><div class="cap">KJ nei suoi primi giorni, in ospedale.</div></div>`,

  /* CRISPR 2·4: a field with a farmer, plants and a plate */
  campo: ()=>`<div class="fig venice"><svg viewBox="0 0 400 220" role="img" aria-label="Disegno: un campo con file di piante di pomodoro e una contadina con il cappello di paglia; in primo piano un piatto con un pomodoro e una forchetta.">
    <defs><linearGradient id="cpSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f2"/><stop offset="1" stop-color="#eef6ea"/></linearGradient></defs>
    <rect width="400" height="220" rx="14" fill="url(#cpSky)"/><circle cx="350" cy="40" r="18" fill="#f4d03f"/>
    <path d="M0 110 H400 V220 H0Z" fill="#a8c58a"/>
    ${[0,1,2,3].map(r=>Array.from({length:9},(_,k)=>{ const y=118+r*22, x=20+k*44+(r%2)*22, s=.5+r*.15; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-22" stroke="#4f8f4c" stroke-width="4"/><path d="M0 -10 q-14 -4 -16 -16 q12 2 16 12 M0 -16 q14 -4 16 -16 q-12 2 -16 12" fill="#6fae5a"/><circle cx="-6" cy="-4" r="4.5" fill="#d0503a"/><circle cx="7" cy="-8" r="4" fill="#d0503a"/></g>`; }).join("")).join("")}
    <g transform="translate(300 134)"><circle cx="0" cy="-40" r="9" fill="#c9946c"/><ellipse cx="0" cy="-46" rx="20" ry="5" fill="#e8c76a"/><path d="M-8 -50 q8 -12 16 0" fill="#e8c76a"/><path d="M-11 -30 h22 l5 36 h-32z" fill="#3f7fbf"/><path d="M-6 6 v18 M6 6 v18" stroke="#4a3426" stroke-width="5" stroke-linecap="round"/><path d="M11 -24 l14 12" stroke="#c9946c" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(90 196)"><ellipse rx="56" ry="14" fill="#fff" stroke="#d8cfbf" stroke-width="2"/><circle cx="0" cy="-10" r="16" fill="#d0503a"/><path d="M0 -26 l-6 -4 l6 2 l6 -2z" fill="#4f8f4c"/><path d="M62 -18 v26" stroke="#9aa6b2" stroke-width="4" stroke-linecap="round"/></g>
  </svg><div class="cap">CRISPR esce dall'ospedale e va nei campi.</div></div>`,

  /* CRISPR 1·0 is the yogurt photo hero; pasta: Naples in the 1500s */
  napoli1500: ()=>`<div class="fig venice"><svg viewBox="0 0 400 230" role="img" aria-label="Disegno: Napoli nel Cinquecento, con il Vesuvio dietro; in una strada piena di gente un venditore ha un grande cesto di broccoli e foglie verdi.">
    <defs><linearGradient id="naSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9a8"/><stop offset="1" stop-color="#f7ead2"/></linearGradient></defs>
    <rect width="400" height="230" rx="14" fill="url(#naSky)"/>
    <path d="M190 120 L260 40 L280 46 L350 120Z" fill="#a89a8a"/><path d="M258 42 q10 -18 26 -14 q-8 -10 -22 -4" fill="#d8d0c4" opacity=".8"/>
    <rect x="0" y="118" width="400" height="16" fill="#7fb2d1"/>
    ${[["#e8c99a",0,70],["#d9a679",58,92],["#efd7b0",130,78],["#c98f6a",196,96],["#e6c38c",276,74],["#d9b48a",336,88]].map(([c,x,h])=>`<g transform="translate(${x} ${200-h})"><rect width="64" height="${h}" fill="${c}"/><rect x="0" y="0" width="64" height="6" fill="#a8663a" opacity=".5"/>${[0,1].map(r=>[0,1,2].map(k=>`<rect x="${8+k*18}" y="${14+r*26}" width="10" height="14" rx="5" fill="#5a4636" opacity=".7"/>`).join("")).join("")}</g>`).join("")}
    <rect x="0" y="200" width="400" height="30" fill="#b9a586"/>
    ${[[60,"#6b4630","#a8432a"],[96,"#4a3426","#3f6fa3"],[300,"#6b4630","#5f8a4c"],[338,"#4a3426","#8a5aa6"]].map(([x,h,c])=>`<g transform="translate(${x} 214)"><circle cx="0" cy="-40" r="7" fill="${h}"/><path d="M-9 -32 h18 l4 30 h-26z" fill="${c}"/></g>`).join("")}
    <g transform="translate(196 214)"><circle cx="0" cy="-44" r="8" fill="#6b4630"/><path d="M-10 -36 h20 l4 34 h-28z" fill="#c0503a"/>
      <path d="M14 -30 h44 l-6 26 h-32z" fill="#a87b48"/><g fill="#4f8f4c"><circle cx="24" cy="-32" r="7"/><circle cx="36" cy="-36" r="8"/><circle cx="48" cy="-32" r="7"/></g><path d="M20 -36 q8 -14 16 -2 M38 -38 q10 -14 18 0" fill="#6fae5a"/></g>
  </svg><div class="cap">Napoli nel Cinquecento: verdura per tutti.</div></div>`
});

/* ===== CRISPR: Cas9 finds the letters and cuts (27 Dec 2026) ===== */
const C9 = window.C9 = { s:0, t:null, prev:0 };
const C9DNA = "ATTCGGATCCTAGCATGGACTGAAGCTTCGATCCAGTA", C9AT = 14, C9GUIDE = "GGACTGAAGC";
const C9TXT = [
  ["La guida porta venti lettere, come un indirizzo. Qui ne vediamo dieci.","The guide carries twenty letters, like an address. Here we see ten."],
  ["Cas9 scorre lungo il DNA e legge le lettere.","Cas9 slides along the DNA and reads the letters."],
  ["Ecco! Le lettere sono uguali a quelle della guida.","There! The letters match the guide."],
  ["Cas9 taglia il DNA in due, proprio in quel punto.","Cas9 cuts the DNA in two, right at that spot."]];
function c9Pos(s){ return s===0 ? 0 : s===1 ? 7 : C9AT; }
function c9Scene(s, prevS){
  const W = 9.6, x0 = 12, match = s>=2, cut = s>=3, pos = c9Pos(s), from = c9Pos(prevS===undefined ? s : prevS);
  const letters = C9DNA.split("").map((ch,k)=>{ const inM = match && k>=C9AT && k<C9AT+C9GUIDE.length; const side = k < C9AT+5 ? "l" : "r";
    return `<text class="${cut?"c9-"+side:""}" x="${x0+k*W}" y="132" font-size="13" font-family="ui-monospace,monospace" font-weight="700" fill="${inM?"#c0392b":"#4a4038"}" style="transition:all .6s">${ch}</text>`; }).join("");
  const gx = x0 + pos*W;
  return `<rect width="400" height="200" fill="#f4f1ea"/>
    <g style="transition:transform .6s"><path d="M${x0-4} 140 H${cut?x0+(C9AT+5)*W-12:396}" stroke="#6a52a3" stroke-width="4" style="transition:all .6s"/>${cut?`<path d="M${x0+(C9AT+5)*W+8} 140 H396" stroke="#6a52a3" stroke-width="4"/>`:""}</g>
    ${letters}
    <g class="c9-blob" style="--from:${x0+from*W}px;--to:${gx}px;transform:translateX(${gx}px)">
      <ellipse cx="${C9GUIDE.length*W/2}" cy="86" rx="${C9GUIDE.length*W/2+18}" ry="38" fill="#7fb2d1" opacity=".9" stroke="#3f6fa3" stroke-width="2"/>
      <text x="${C9GUIDE.length*W/2}" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1f3f63">Cas9</text>
      ${C9GUIDE.split("").map((ch,k)=>`<text x="${k*W}" y="104" font-size="13" font-family="ui-monospace,monospace" font-weight="800" fill="#c0392b">${ch}</text>`).join("")}
      <text x="${C9GUIDE.length*W/2}" y="118" text-anchor="middle" font-size="9" fill="#1f3f63">la guida</text>
      ${s>=3?`<g transform="translate(${5*W-6} 140)"><g class="c9-snip"><path d="M-8 -14 L8 14 M8 -14 L-8 14" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/></g></g>`:""}
    </g>
    ${match&&!cut?`<rect x="${x0+C9AT*W-3}" y="118" width="${C9GUIDE.length*W+2}" height="20" rx="4" fill="none" stroke="#c0392b" stroke-width="2" class="c9-glow"/>`:""}`;
}
function c9HTML(){
  const s = C9.s;
  return `<div class="ix" id="ixc9"><div class="ixhead"><span class="ixk">Esplora · passo dopo passo</span><b>Le forbici con il GPS</b><span class="ixc">${s+1}/4</span></div>
  <svg viewBox="0 0 400 200" class="ixsvg" id="c9svg" role="img" aria-label="Cas9 con la sua guida scorre lungo il DNA, trova le stesse lettere e taglia.">${c9Scene(s)}</svg>
  <div class="ixinfo ixin"><div><b data-say="${C9TXT[s][0]}">${C9TXT[s][0]}</b><i>${C9TXT[s][1]}</i></div></div>
  <p class="ixhint">Tocca «Avanti» qui sotto.</p></div>`;
}
window.c9Go = function(d){
  const prevS = C9.s; C9.s = Math.max(0, Math.min(3, C9.s + d)); const el = document.getElementById("ixc9"); if(!el) return;
  try{ if(typeof SFX!=="undefined" && SFX.tap) SFX.tap(); }catch(e){}
  el.querySelector("#c9svg").innerHTML = c9Scene(C9.s, prevS);
  el.querySelector(".ixc").textContent = (C9.s+1)+"/4";
  const info = el.querySelector(".ixinfo"); info.innerHTML = `<div><b data-say="${C9TXT[C9.s][0]}">${C9TXT[C9.s][0]}</b><i>${C9TXT[C9.s][1]}</i></div>`; info.classList.remove("ixin"); void info.offsetWidth; info.classList.add("ixin");
  const h = el.querySelector(".ixhint"); if(h) h.textContent = C9.s<3 ? "Tocca «Avanti» qui sotto." : "Fatto! Ora puoi continuare.";
  if(S.sound) try{ say(C9TXT[C9.s][0]); }catch(e){}
};
FIG.cas9 = ()=>c9HTML();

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
