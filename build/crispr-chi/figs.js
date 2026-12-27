const PHOTOS = {
  maiale:{ src:"../../images/ph-piglet.jpg", alt:"Un maialino in piedi in un prato, alla luce del tramonto", pos:"28% 50%", cap:"Un maialino.", credit:"Basile Morin", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Standing_piglet_at_golden_hour_in_Don_Det_Laos.jpg" },
  zanzara:{ src:"../../images/ph-mosquito.jpg", alt:"Una zanzara Anopheles gambiae sulla pelle, molto da vicino", pos:"50% 50%", cap:"Anopheles gambiae, la zanzara della malaria.", credit:"CDC / James D. Gathany", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Anopheles_gambiae_mosquito_feeding_(CDC_PHIL_1354).jpg" },
  direwolf:{ src:"../../images/ig-direwolf-restoration.jpg", alt:"Un disegno di un metalupo che cammina", pos:"50% 50%", cap:"Il metalupo, come lo immaginano gli scienziati.", credit:"Erwin S. Christman", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Aenocyon_dirus_restoration_%26_skeleton.jpg" },
  lion:{ src:"../../images/ig-lion.jpg", alt:"Foto 2", pos:"55% 40%", cap:"", credit:"William Warby", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Panthera_leo_(male)_Colchester_Zoo.jpg" },
  mammut:{ src:"../../images/ig-mammut-909a3b.jpg", alt:"Foto 3", pos:"50% 50%", cap:"", credit:"Royal BC Museum, Wikimedia Commons", license:"CC BY-SA", url:"https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg" },
  skullwall:{ src:"../../images/ig-direwolf-wall.jpg", alt:"Un muro arancione con tanti crani di metalupo", pos:"50% 50%", cap:"Il muro dei crani di metalupo a La Brea, Los Angeles.", credit:"Maarten Heerlien", license:"CC BY 2.0", url:"https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg" },
  embrione:{ src:"../../images/cc-embrione.svg", alt:"Disegno: un embrione di quattro cellule", pos:"50% 45%", cap:"Un embrione di poche cellule.", credit:"", license:"", url:"" },
  atene:{ src:"../../images/2c742f916d27.jpg", alt:"L'affresco di Raffaello La Scuola di Atene: filosofi che parlano sotto un grande arco", pos:"50% 40%", cap:"La Scuola di Atene di Raffaello.", credit:"Raffaello, pubblico dominio", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg" }
};
function photoBare(k){ const p = PHOTOS[k]; return `<figure class="photo bare"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}" data-credit="${esc(p.credit)} · ${esc(p.license)}"></figure>`; }
function photo(k){ const p = PHOTOS[k]; return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.cap||"")} <span style="opacity:.75">${p.url?`Foto: <a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:esc(p.credit)}</span></figcaption></figure>`; }
const ING = {};
const ZOOM = []; let ZI = 0;
function zoomHere(){ return false; }
function zoomGo(){}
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
  /* lesson 2: normal inheritance vs gene drive */
  drive: ()=>{ const kid=(x,y,on)=>`<circle cx="${x}" cy="${y}" r="11" fill="${on?"#c0503a":"#d8d2c6"}"/>`;
    return `<div class="fig venice"><svg viewBox="0 0 400 200" role="img" aria-label="Disegno: a sinistra un genitore con un gene rosso passa il gene a metà dei figli; a destra, con il gene drive, quasi tutti i figli hanno il gene rosso.">
    <rect width="400" height="200" rx="14" fill="#f4f1ea"/>
    <text x="100" y="26" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">di solito: metà</text><text x="300" y="26" text-anchor="middle" font-size="12" fill="#6b5444" font-style="italic">gene drive: quasi tutti</text>
    ${kid(100,56,true)}<path d="M100 68 v20" stroke="#8a8278" stroke-width="2"/>${[0,1,2,3,4,5].map(k=>kid(40+k*24,110+(k%2)*30,k%2===0)).join("")}
    ${kid(300,56,true)}<path d="M300 68 v20" stroke="#8a8278" stroke-width="2"/>${[0,1,2,3,4,5].map(k=>kid(240+k*24,110+(k%2)*30,k!==3)).join("")}
    <path d="M200 40 v140" stroke="#d8cfbf" stroke-width="2" stroke-dasharray="4 4"/>
  </svg><div class="cap">Un gene che si copia da solo.</div></div>`; },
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
  </svg><div class="cap">Da una parte i rischi, dall'altra le speranze.</div></div>`
};

/* ===== CRISPR 2: a gene drive spreads through the generations (27 Dec 2026) ===== */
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
FIG.driveIx = ()=>gdHTML();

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
