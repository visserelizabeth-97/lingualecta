/* LinguaLecta: the visuals of a lesson. Every course uses the same ones, so they look and work the same everywhere (look: ll-visuals.css, maps: ll-maps.js).
   When to use which, and how to write them: docs/visuals.md. Go through that whole list before you write a lesson.
   Each is a piece of a story step: { k:"quote", … }. Drawings (art, big, one) are names in FIG of the course, or an <svg> itself. Loaded after ll-lesson.js, before course.js. */
const LV = new Map();   /* what the learner did in a card: [its number on the page, the stage it is at, what was tapped] */
const lvOf = b => { if(!LV.has(b)) LV.set(b, { id:"lv"+LV.size, at:b.open || 0, seen:{} }); return LV.get(b); };
const lvBlock = id => { for(const [b, s] of LV) if(s.id===id) return [b, s]; return []; };
const lvArt = a => !a ? "" : a[0]==="<" ? a : typeof FIG[a]==="function" ? FIG[a]() : FIG[a] || "";
const lvText = (it, en) => `<p class="p" data-say="${esc(it)}">${words(it)}</p><p class="en">${esc(en)}</p>`;
const lvImg = (k, extra) => { const p = PHOTOS[k]; return `<img src="${p.src}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${p.pos||"50% 50%"}"${extra||""}>`; };
const lvCredit = (...ks) => `<p class="lv-src">${ks.map(k=>{ const p = PHOTOS[k]; return p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${esc(p.credit)}</a> · ${esc(p.license)}` : ""; }).filter(Boolean).join("<br>")}</p>`;
const lvTap = () => { try{ SFX.tap(); }catch(e){} };
const lvDraw = b => { const el = document.querySelector(`[data-lv="${lvOf(b).id}"]`); if(el) el.outerHTML = BLOCKS[b.k](b); };

/* ---------- portrait quote: only words that somebody really said or wrote ----------
   { k:"quote", look:"medallion" | "speaking", p:photo, it, en, by:"Rosalind Franklin", from:"Una lettera al padre, 1940" }
   Nobody knows the face? A drawing of what the words were written on, art:"tavoletta", instead of p. Never a portrait of somebody else */
BLOCKS.quote = b => { const face = `<span class="lv-face${b.p ? "" : " art"}">${b.p ? lvImg(b.p) : lvArt(b.art)}</span>`, q = `<p class="lv-q" data-say="${esc(b.it)}">«${words(b.it)}»</p><p class="en">“${esc(b.en)}”</p>`, by = `<div class="lv-by"><b>${words(b.by)}</b>${words(b.from)}</div>`;
  return (b.look==="speaking" ? `<div class="lv-speak">${face}<div><div class="lv-bubble">${q}</div>${by}</div></div>` : `<div class="lv-medal">${face}${q}${by}</div>`) + (b.p ? lvCredit(b.p) : ""); };

/* ---------- then and now ----------
   the same view twice:  { k:"compare", old:photo, now:photo, t:["1865", "Oggi"], it, en }
   two different views:  { k:"prints",  old:photo, now:photo, t:["1892", "Oggi"], it, en } */
BLOCKS.compare = b => `<div class="lv-cmp">${lvImg(b.now)}<div class="lv-old">${lvImg(b.old)}</div><span>${esc(b.t[0])}</span><span class="r">${esc(b.t[1])}</span><i></i><input type="range" min="0" max="100" value="50" aria-label="Confronta" oninput="this.parentNode.style.setProperty('--x', this.value + '%')"></div>${lvText(b.it, b.en)}${lvCredit(b.old, b.now)}`;
BLOCKS.prints = b => `<div class="lv-two"><figure>${lvImg(b.old)}<figcaption>${esc(b.t[0])}</figcaption></figure><figure class="r">${lvImg(b.now)}<figcaption>${esc(b.t[1])}</figcaption></figure></div>${lvText(b.it, b.en)}${lvCredit(b.old, b.now)}`;

/* ---------- from the archives ----------
   something old to look at:  { k:"desk", p:photo, t:"1858", place:"Napoli", it, en }
   something old to read:     { k:"original", p:photo, old:"the words in Latin or old Italian", it, en } */
BLOCKS.desk = b => `<div class="lv-desk">${lvImg(b.p)}<div class="lv-stamp"><b>${esc(b.t)}</b>${esc(b.place)}</div></div>${b.it ? lvText(b.it, b.en) : ""}${lvCredit(b.p)}`;
BLOCKS.original = b => { const s = lvOf(b), row = (k, q, a) => s.seen[k] ? `<div class="lv-line">${a}</div>` : `<button class="lv-line" onclick="lvOpen('${s.id}','${k}')">${q}</button>`;
  return `<div data-lv="${s.id}"><div class="lv-wall">${lvImg(b.p)}</div>${row("old", "What does it say in Latin?", `<span lang="la">${esc(b.old)}</span>`)}${row("it", "And in Italian?", `<span data-say="${esc(b.it)}">${words(b.it)}</span><p class="en">${esc(b.en)}</p>`)}${lvCredit(b.p)}</div>`; };
function lvOpen(id, k){ const [b, s] = lvBlock(id); s.seen[k] = 1; lvTap(); lvDraw(b); if(k==="it") say(b.it); }

/* ---------- a sense of scale, always really drawn to scale ----------
   next to you:  { k:"nextto", m:3, art:"<svg>" (340 × 210; the ground is at 178, 1 metre = 150 / m), aria, it, en }
   how high:     { k:"high", top:35, lines:[10, 20, 30], unit:"km", aria, things:[{ t:"Everest", h:8.85, x:128, w:74, look:"snow" | "hill" | "cloud", c:"#7b8b94" }], it, en }
   how many fit: { k:"fit", n:10, big:"whale", one:"car", step:29.7, name:"Cinquecento", size:"30 metri", label:"Add a car", ask:[it, en], end:[it, en], title, aria }  stands alone: the big button adds one */
BLOCKS.nextto = b => { const u = 150 / b.m;
  return `<div class="lv-card"><svg viewBox="0 0 340 210" role="img" aria-label="${esc(b.aria)}">${Array.from({ length:b.m }, (_, k)=>`<path d="M20 ${178-u*(k+1)}H320" stroke="#e8dfd2" stroke-dasharray="4 5"/><text x="8" y="${174-u*(k+1)}" font-size="15" fill="#7a6e64">${k+1} m</text>`).join("")}<path d="M0 178H340" stroke="#cbb48c" stroke-width="3"/>${lvArt(b.art)}<g transform="translate(300 178) scale(${u/50}) translate(0 -85)" fill="#b5532e"><circle cy="8" r="8"/><path d="M-11 20Q0 14 11 20L9 50H7L6 85H1L0 56L-1 85H-6L-7 50H-9Z"/></g></svg></div>${lvText(b.it, b.en)}`; };
BLOCKS.high = b => { const y = v => 270 - v * 259 / b.top, f = n => Math.round(n * 10) / 10;
  const thing = o => { const a = f(y(o.h)), l = o.x - o.w/2, r = o.x + o.w/2;
    if(o.look==="cloud"){ const s = f(y(o.from || 0)), H = s - a, w = o.w; return `<path d="M${o.x-4} ${s}C${o.x-6} ${s-H*.4} ${o.x-14} ${a+H*.4} ${o.x-26} ${a+H*.23}C${o.x-w*.62} ${a+H*.25} ${o.x-w*.66} ${a+H*.12} ${o.x-w*.4} ${a+H*.1}C${o.x-w*.34} ${a} ${o.x} ${a-4} ${o.x+w*.12} ${a+4}C${o.x+w*.4} ${a} ${o.x+w*.62} ${a+H*.1} ${o.x+w*.48} ${a+H*.19}C${o.x+w*.4} ${a+H*.26} ${o.x+w*.24} ${a+H*.24} ${o.x+24} ${a+H*.23}C${o.x+12} ${a+H*.4} ${o.x+6} ${s-H*.4} ${o.x+4} ${s}Z" fill="${o.c}"/><path d="M${o.x-w*.38} ${a+H*.14}q16 -12 32 0t18 -10M${o.x+8} ${a+H*.08}q18 2 26 14t18 0M${o.x-6} ${a+H*.27}q9 5 20 1" stroke="#fff" opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    const top = o.look==="snow"; return `<path d="M${l} 270L${top ? o.x : o.x-5} ${a}${top ? "" : `H${o.x+5}`}L${r} 270Z" fill="${o.c}"/>${top ? `<path d="M${o.x} ${a}l${f(o.w*.17)} ${f((270-a)*.36)}l-8 -3l-6 6l-8 -6l-6 4z" fill="#fff"/>` : ""}`; };
  return `<div class="lv-card"><svg viewBox="0 0 340 292" role="img" aria-label="${esc(b.aria)}"><rect width="340" height="292" fill="#dcebf0"/><rect width="340" height="110" fill="#b5d1de"/>${b.lines.map(v=>`<path d="M0 ${f(y(v))}H340" stroke="#fff" stroke-dasharray="4 5"/><text x="6" y="${f(y(v)-5)}" font-size="15" fill="#4d626b">${v} ${b.unit}</text>`).join("")}${b.things.map(thing).join("")}<path d="M0 270H340V292H0Z" fill="#a9b77e"/>${b.things.map(o=>`<text x="${o.tx||o.x}" y="${o.ty||287}" font-size="15" font-weight="600" fill="#231d19" text-anchor="middle">${esc(o.t)}</text>`).join("")}</svg></div>${lvText(b.it, b.en)}`; };
BLOCKS.fit = b => { const s = lvOf(b), t = s.at < b.n ? b.ask : b.end;
  return `<div class="ix" data-lv="${s.id}">${ixHead("In scala", b.title)}<svg viewBox="0 0 340 226" class="ixsvg" role="img" aria-label="${esc(b.aria)}">${lvArt(b.big)}${Array.from({ length:s.at }, (_, i)=>`<g transform="translate(${20+i*b.step} 171.5)"><g${i===s.at-1 ? ' class="lv-in"' : ""}>${lvArt(b.one)}</g></g>`).join("")}</svg><p class="lv-count">${s.at} ${words(b.name)}</p>${ixText(t[0], t[1])}</div>`; };

/* ---------- maps: always light, like paper ----------
   { k:"map", base:"world", view:[x, y, width, height], range:"mammut", ice:1, legend:"Dove viveva il mammut", labels:[["Europa", x, y]], pins:[{ t:"Spagna", at:[lon, lat] or xy:[x, y], side:-1 (the name on the left) }], aria }
   with tour:1 every pin tells something, and the big button goes to the next one (stands alone): pins:[{ t, xy, art, it, en }], title, end:[it, en], label:"Next town"
   { k:"journey", view, title, stops:[{ t:"Venezia, 1271", name:"Venezia", at:[lon, lat], d:[dx, dy] of the name, via:[[lon, lat], …] on the way there, sea:1, it, en }], aria }  the big button goes to the next stop (stands alone)
   { k:"spread", view, eras:[{ t:"Settecento", it, en, go:["New York"], all:1 (the whole world gets a colour) }], places:[{ name, at, d, up: how high the line bends, from: another place where the line begins }], aria }  the first place is where it begins */
const lvXY = (o, M) => o.xy || M.at(...o.at);
function lvLand(M, v, inside, aria, tint){ const w = v[2] / 400;
  return `<svg viewBox="${v.join(" ")}" role="${/role="button"/.test(inside) ? "group" : "img"}" aria-label="${esc(aria)}" style="--u:${w}"><path class="lv-land${tint ? " all" : ""}" d="${M.land}" stroke-width="${w*1.4}"/>${M.bridge ? `<path d="${M.bridge}" fill="#f6eeda"/>` : ""}${M.more ? `<g opacity=".75">${M.more}</g>` : ""}${inside}</svg>`; }
const lvName = (t, x, y, w, anchor, size) => `<text x="${x}" y="${y}" font-size="${(size||16)*w}" stroke-width="${3.6*w}" text-anchor="${anchor||"middle"}">${esc(t)}</text>`;
BLOCKS.map = b => { const M = MAPS[b.base], v = b.view || M.vb, w = v[2] / 400, s = lvOf(b), cur = b.tour ? b.pins[s.cur] : null, n = Object.keys(s.seen).length, id = s.id;
  const area = (b.range ? `<clipPath id="${id}c"><path d="${M.land}"/>${M.bridge ? `<path d="${M.bridge}"/>` : ""}</clipPath><g clip-path="url(#${id}c)"><path class="lv-range" d="${M.ranges[b.range]}"/></g>` : "") + (b.ice ? `<path d="${M.ice}" fill="#fff" opacity=".9"/>` : "");
  const pins = (b.pins||[]).map((p, i)=>{ const [x, y] = lvXY(p, M), side = p.side || 1, on = b.tour && s.seen[i], act = b.tour && s.cur===i, r = b.tour ? (on ? 17 : 13) : 7;
    const dot = b.tour ? `<circle cx="${x}" cy="${y}" r="${24*w}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${r*w}" fill="${act ? "#ffe9dc" : "#fff"}" stroke="#b5532e" stroke-width="${(act ? 4.5 : 3)*w}"/>${on && p.art ? `<g transform="translate(${x-12*w} ${y-12*w}) scale(${.24*w})">${lvArt(p.art).replace("<svg ", '<svg width="100" height="100" ')}</g>` : `<text x="${x}" y="${y+5.5*w}" text-anchor="middle" font-size="${16*w}" stroke="none" style="fill:#b5532e">?</text>`}` : `<circle cx="${x}" cy="${y}" r="${r*w}" fill="#b5532e" stroke="#fff" stroke-width="${2.5*w}"/>`;
    return (b.tour ? `<g class="lv-pin" role="button" tabindex="0" aria-label="${esc(p.t)}" onclick="lvPin('${id}',${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lvPin('${id}',${i})}">` : "<g>") + dot + lvName(p.t, x + side*(r+6)*w, y+5.5*w, w, side>0 ? "start" : "end") + "</g>"; }).join("");
  const map = `<div class="lv-map">${lvLand(M, v, area + (b.labels||[]).map(l=>`<g class="lv-lab">${lvName(l[0], l[1], l[2], w, "middle", l[3])}</g>`).join("") + pins, b.aria)}</div>`;
  if(!b.tour) return map + (b.legend || b.ice ? `<div class="legend">${b.legend ? `<span><i style="background:#dd8a5c"></i>${words(b.legend)}</span>` : ""}${b.ice ? `<span><i style="background:#fff;border:1px solid #cdd8de"></i>${words("Ghiaccio")}</span>` : ""}<span>${words("Mappa approssimativa")}</span></div>` : "");
  const all = n===b.pins.length;
  return `<div class="ix" data-lv="${id}">${ixHead("Esplora · mappa", b.title, `${n}/${b.pins.length}`)}${map}${cur ? ixText(cur.it, cur.en) : ""}${all && b.end ? `<div class="lv-cheer">${words(b.end[0])}<p class="en">${esc(b.end[1])}</p></div>` : ""}</div>`; };
function lvPin(id, i){ const [b, s] = lvBlock(id); s.seen[i] = 1; s.cur = i; s.at = Object.keys(s.seen).length; lvTap(); say(b.pins[i].it); lvDraw(b); updateChrome(); }
const lvWay = (pts, M) => pts.map((p, i)=>{ const [x, y] = M.at(...p); if(!i) return `M${x} ${y}`; const q = M.at(...pts[i-1]); return `Q${(x+q[0])/2} ${(y+q[1])/2-4} ${x} ${y}`; }).join("");
BLOCKS.journey = b => { const M = MAPS.world, w = b.view[2] / 400, s = lvOf(b), P = s.at, A = b.stops, now = A[P];
  const legs = A.slice(1, P+1).map((t, i)=>`<path class="lv-way${i===P-1 ? " new" : ""}" pathLength="1" d="${lvWay([A[i].at, ...(t.via||[]), t.at], M)}" stroke="${t.sea ? "#3f7f9f" : "#b5532e"}" stroke-width="${3.4*w}"/>`).join("");
  const dots = A.filter(t=>t.name).map(t=>{ const [x, y] = M.at(...t.at), on = t.at.join()===now.at.join(), d = t.d || [0, -8]; return `<circle cx="${x}" cy="${y}" r="${(on ? 7.5 : 5)*w}" fill="${on ? "#b5532e" : "#fff"}" stroke="#b5532e" stroke-width="${2.6*w}"/>${lvName(t.name, x+d[0], y+d[1], w, "middle", 15)}`; }).join("");
  return `<div class="ix" data-lv="${s.id}">${ixHead("In viaggio", b.title, `${P+1}/${A.length}`)}<div class="lv-map">${lvLand(M, b.view, legs + dots, b.aria)}</div><p class="lv-stop">${words(now.t)}</p>${ixText(now.it, now.en)}<p class="lv-src">${words("Mappa approssimativa")}</p></div>`; };
BLOCKS.spread = b => { const M = MAPS.world, w = b.view[2] / 400, s = lvOf(b), E = b.eras[s.at], shown = b.eras.slice(0, s.at+1).flatMap(e=>e.go||[]), P = b.places.filter((p, i)=>!i || shown.includes(p.name));
  const ways = P.slice(1).map(p=>{ const [x, y] = M.at(...p.at), from = M.at(...(b.places.find(q=>q.name===p.from) || b.places[0]).at); return `<path class="lv-way${(E.go||[]).includes(p.name) ? " new" : ""}" pathLength="1" d="M${from[0]} ${from[1]}Q${(from[0]+x)/2} ${Math.min(from[1], y)-(p.up===undefined ? 26 : p.up)} ${x} ${y}" stroke="#b5532e" stroke-width="${4*w}"/>`; }).join("");
  const dots = P.map(p=>{ const [x, y] = M.at(...p.at), d = p.d || [0, -9]; return `<circle cx="${x}" cy="${y}" r="${7*w}" fill="#b5532e" stroke="#fff" stroke-width="${2.6*w}"/>${lvName(p.name, x+d[0], y+d[1], w)}`; }).join("");
  return `<div data-lv="${s.id}"><div class="lv-map">${lvLand(M, b.view, ways + dots, b.aria, E.all)}</div><div class="lv-eras">${b.eras.map((e, i)=>`<button aria-pressed="${i===s.at}" onclick="lvGo('${s.id}',${i})">${esc(e.t)}</button>`).join("")}</div><div class="lv-say">${lvText(E.it, E.en)}</div></div>`; };
function lvGo(id, i){ const [b, s] = lvBlock(id); s.at = i; lvTap(); lvDraw(b); }

/* ---------- time ----------
   moments:  { k:"time", items:[{ t:"1748", it, en, art, hot:1 (the one it is about) }] }
   stages:   { k:"stages", look:"parade", items:[{ t:"1950", name, it, en, art }] }   pictures next to each other, tap one
             { k:"stages", look:"long", ends:["600 a.C.", "Oggi"], items:[{ t:"1669 anni", when:"79–1748", n:1669, c:"#b5532e", name, it, en, art }] }   also shows how long each stage was: n = the years
   open:1 = the second one is open at the start (without it: the first) */
BLOCKS.time = b => `<ol class="lv-time${b.items.some(t=>t.art) ? "" : " bare"}">${b.items.map(t=>`<li${t.hot ? ' class="hot"' : ""}><span class="lv-dot">${lvArt(t.art)}</span><div><b>${words(t.t)}</b><p data-say="${esc(t.it)}">${words(t.it)}</p><p class="en">${esc(t.en)}</p></div></li>`).join("")}</ol>`;
const LVC = ["#ecd9b8", "#d9e0c4", "#f0d5d0", "#e6cfa6", "#cfe0e6"];
BLOCKS.stages = b => { const s = lvOf(b), A = b.items, a = A[s.at], long = b.look==="long";
  return `<div data-lv="${s.id}"><div class="lv-st ${long ? "long" : "parade"}" style="grid-template-columns:repeat(${A.length},minmax(0,1fr))">${A.map((x, i)=>`<button aria-pressed="${i===s.at}" style="--c:${long ? x.c : LVC[i % 5]}" onclick="lvGo('${s.id}',${i})" aria-label="${esc(x.t)}, ${esc(x.name)}">${lvArt(x.art)}<span>${esc(x.t)}</span></button>`).join("")}</div>
    ${long ? `<div class="lv-band">${A.map((x, i)=>`<i${i===s.at ? ' class="on"' : ""} style="flex:${x.n} 0 0;background:${x.c}"></i>`).join("")}</div><div class="lv-ends"><span>${esc(b.ends[0])}</span><span>${esc(b.ends[1])}</span></div>` : ""}
    <div class="lv-say"><b>${words(a.name)}</b>${a.when ? `<span class="lv-when">${esc(a.when)}</span>` : ""}${lvText(a.it, a.en)}</div></div>`; };

/* ---------- a little more, for who is curious ----------
   { k:"meet", p:photo, name:"Giuseppe Fiorelli", paras:[[it, en]] }     one short text of about 35 words
   { k:"more", p:photo, title:"81 loaves in the oven" (English), paras:[[it, en], …] }     80 to 110 Italian words; in 1 lesson at least, in half of the lessons at most
   Closed, they are not read aloud by Listen. */
const lvFold = (cls, b, head) => { const s = lvOf(b), on = !!s.open; return `<div class="lv-fold ${cls}${on ? " on" : ""}" data-lv="${s.id}"><button class="lv-head" aria-expanded="${on}" onclick="lvFlip('${s.id}',this)">${head}<span class="lv-plus" aria-hidden="true">+</span></button><div class="lv-body"${on ? "" : " inert"}><div><div class="lv-in2">${b.paras.map(p=>lvText(p[0], p[1])).join("")}</div></div></div></div>`; };
function lvFlip(id, btn){ const [, s] = lvBlock(id), box = btn.parentNode, on = s.open = !s.open; lvTap(); box.classList.toggle("on", on); btn.setAttribute("aria-expanded", on); const t = box.querySelector(".lv-body"); if(on) t.removeAttribute("inert"); else t.setAttribute("inert", ""); }
BLOCKS.meet = b => lvFold("meet", b, `<span class="lv-face">${lvImg(b.p)}</span><span class="lv-tt"><span class="lv-lb" lang="en">Meet:</span><span class="lv-nm">${esc(b.name)}</span></span>`) + lvCredit(b.p);
BLOCKS.more = b => lvFold("more", b, `${lvImg(b.p)}<span class="lv-tt" lang="en"><span class="lv-lb">Read more</span><span class="lv-nm">${esc(b.title)}</span></span>`) + lvCredit(b.p);

/* ---------- the cards that the big button works ---------- */
Object.assign(STEPBLOCKS, {
  fit: b => ({ n:()=>b.n+1, get:()=>lvOf(b).at, set:k=>{ lvOf(b).at = k; lvDraw(b); }, label:b.label, icon:"+" }),
  journey: b => ({ n:()=>b.stops.length, get:()=>lvOf(b).at, set:k=>{ lvOf(b).at = k; lvDraw(b); say(b.stops[k].it); }, label:"Next stop", back:"‹" }),
  map: b => b.tour ? { n:()=>b.pins.length+1, get:()=>lvOf(b).at, set:()=>lvPin(lvOf(b).id, b.pins.findIndex((p, i)=>!lvOf(b).seen[i])), label:b.label } : null
});
