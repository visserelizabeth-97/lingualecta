const PHOTOS = {
  miescher:{ src:"../../images/066d314705ca.jpg", alt:"Un vecchio ritratto in bianco e nero di Friedrich Miescher, un uomo con la barba e una giacca scura", pos:"50% 22%", cap:"Friedrich Miescher.", credit:"Fotografo sconosciuto · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Friedrich_Miescher.jpg" },
  franklin:{ src:"../../images/4a5134abd119.jpg", alt:"Una foto in bianco e nero di Rosalind Franklin, una giovane donna con i capelli corti e scuri, che guarda nel microscopio", pos:"50% 30%", cap:"Rosalind Franklin, 1955.", credit:"MRC Laboratory of Molecular Biology", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg" },
  crick:{ src:"../../images/60d1030afee2.jpg", alt:"Un disegno a matita di due fili a spirale che girano uno intorno all'altro, con piccole scritte e frecce", pos:"50% 50%", cap:"Il disegno della doppia elica di Francis Crick.", credit:"Wellcome Collection", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:Pencil_sketch_of_the_DNA_double_helix_by_Francis_Crick_Wellcome_L0051225.jpg" },
  fragola:{ src:"../../images/c1b26b89792f.jpg", alt:"Una mano con un contagocce tira fuori un filo rosa e appiccicoso da una fragola schiacciata, sopra un colino di metallo", pos:"50% 50%", cap:"Il DNA di una fragola.", credit:"Lexonthewolf", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:DNA_of_a_strawberry.jpg" },
  base:{ src:"../../images/cfce5591d6c3.jpg", alt:"Una piastra di metallo a forma di base del DNA, con una grande A scritta a mano, dal modello di Watson e Crick del 1953", pos:"50% 50%", cap:"Una «lettera» del modello di Watson e Crick, 1953.", credit:"Science Museum, London / Science and Society Picture Library", license:"CC BY-SA 2.0", url:"https://commons.wikimedia.org/wiki/File:Template_from_Crick_and_Watson%E2%80%99s_DNA_molecular_model,_1953._(9660573227).jpg" },
  elica:{ src:"../../images/470e322e5a02.jpg", alt:"Una doppia elica rosa e blu che brilla come il vetro, su uno sfondo scuro con piccoli punti di luce", pos:"50% 50%", cap:"Illustrazione: la doppia elica.", credit:"Illustrazione (AI)", license:"", url:"" },
  batterio:{ src:"../../images/a029546bf65a.jpg", alt:"Un batterio a forma di bastoncino al microscopio elettronico, su un filtro pieno di buchi rotondi", pos:"50% 50%", cap:"Un batterio al microscopio.", credit:"CDC / Evangeline Sowers, Janice Carr · pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Escherichia_coli_(SEM).jpg" }
};
/* a photo without a caption: the credit stays in PHOTOS and on the image */
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
const ING = {};

/* the four DNA letters and their colours */
const BASEC = { A:"#3f9a5a", T:"#d9534f", C:"#3f7fbf", G:"#e0a03a" };
const PAIR = { A:"T", T:"A", C:"G", G:"C" };

/* ---------- the zoom journey (kept from the old CRISPR episode, rebuilt for the lesson page) ---------- */
const ZOOM = [
  { label:"il corpo", labelEn:"the body", art:"body", it:"Il tuo corpo è fatto di pezzi piccolissimi: le cellule. Sono migliaia di miliardi!", en:"Your body is made of tiny pieces called cells. There are thousands of billions of them." },
  { label:"la cellula", labelEn:"the cell", art:"cell", it:"Una cellula è troppo piccola: non la vedi a occhio nudo.", en:"One cell is too small: you can't see it with the naked eye." },
  { label:"il nucleo", labelEn:"the nucleus", art:"nucleus", it:"Al centro della cellula c'è una piccola stanza: il nucleo. È la sala di controllo della cellula.", en:"In the middle of the cell there's a small room, the nucleus. It's the cell's control room." },
  { label:"i cromosomi", labelEn:"the chromosomes", art:"chromosome", it:"Nel nucleo ci sono 46 piccoli pacchetti: i cromosomi. Ognuno è un lungo filo di DNA, arrotolato stretto come un gomitolo di lana.", en:"Inside the nucleus there are 46 small packets, the chromosomes. Each one is a long thread of DNA, wound up tightly, like a ball of wool." },
  { label:"il DNA", labelEn:"DNA", art:"helix", it:"Da vicino, il filo sembra una scala attorcigliata.", en:"Up close, the thread looks like a twisted ladder." },
  { label:"le lettere", labelEn:"the letters", art:"letters", it:"E su ogni gradino ci sono delle lettere.", en:"And on each rung there are letters." }
];
let ZI = 0, ZSEEN = 0;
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

/* drawings for the story (all drawn for LinguaLecta) */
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
  </svg><div class="cap">Globuli rossi normali e globuli rossi a falce.</div></div>`
};
/* (no timeline in this course) */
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
