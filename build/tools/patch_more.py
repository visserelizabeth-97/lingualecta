import sys,re
JS = r'''
/* ---------- Grammar Spotlight: English rule + "More about this rule" pop-up (24 Dec 2026) ---------- */
const NOTE_REG = {};
/* English text with the Italian forms highlighted */
function hlEn(text, forms){
  text = text || ""; forms = (forms||[]).filter(Boolean).slice().sort((a,b)=>b.length-a.length);
  if(!forms.length) return esc(text);
  const re = new RegExp("(^|[^A-Za-zÀ-ÿ'])(" + forms.map(f=>f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|") + ")(?![A-Za-zÀ-ÿ])", "gi");
  let out = "", at = 0, m;
  while((m = re.exec(text))){ const s = m.index + m[1].length; out += esc(text.slice(at, s)) + `<b class="hlw">${esc(m[2])}</b>`; at = s + m[2].length; re.lastIndex = at; }
  return out + esc(text.slice(at));
}
/* *word* marks Italian in the explanation */
function moreText(t){ return String(t||"").split(/\*([^*]+)\*/).map((x,i)=> i%2 ? `<b class="gmit">${esc(x)}</b>` : esc(x)).join(""); }
function noteKey(N){ const k = N.id || N.title; NOTE_REG[k] = N; return k; }
function moreSheet(k){
  const N = NOTE_REG[k]; if(!N || !N.more) return;
  const M = N.more;
  const tbl = M.table ? `<div class="gmtbl"><table>${M.table.head && M.table.head.some(Boolean) ? `<tr>${M.table.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>` : ""}${M.table.rows.map(r=>`<tr>${r.map((c,j)=>`<td${j===0&&M.table.head&&M.table.head[0]===""?' class="who"':""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>` : "";
  const sh = openSheet(`<div class="gm">
    <div class="gmtop"><span class="gmpill">More about this rule</span><button class="gmx js-gmx" aria-label="Close">×</button></div>
    <h3>${esc(N.title)}</h3>
    <p class="gmrule">${hlEn(N.ruleEn || N.rule, N.hl)}</p>
    ${M.lead ? `<p class="gmlead">${moreText(M.lead)}</p>` : ""}
    <ul class="gmpts">${(M.points||[]).map(p=>`<li>${moreText(p)}</li>`).join("")}</ul>
    ${tbl}
    <h4>More examples</h4>
    <div class="gmex">${(M.examples||[]).map((e,i)=>`<button class="gme js-gme" data-i="${i}"><span class="gmeit">${hlEn(e.it, e.hl)}</span><span class="gmeen">${esc(e.en)}</span>${canSpeak?`<span class="gmes">${ICON.speak}</span>`:""}</button>`).join("")}</div>
    ${M.tip ? `<div class="gmtip"><b>Tip</b><span>${moreText(M.tip)}</span></div>` : ""}
    <div class="sbtns"><button class="sbtn primary js-gmx">Got it</button></div>
  </div>`);
  sh.querySelectorAll(".js-gmx").forEach(b=>b.onclick=closePop);
  sh.querySelectorAll(".js-gme").forEach(b=>b.onclick=()=>{ const e = M.examples[+b.dataset.i]; if(e) say(e.it, b); });
}
'''
CSS = r'''
/* Grammar Spotlight: English rule + More pop-up (24 Dec 2026) */
.note .rule b.hlw,.nfr b.hlw{font-weight:700;color:var(--accent)}
.note .ntools{align-items:center}
.note .nmore{margin-left:auto;display:inline-flex;align-items:center;gap:6px;border:0;background:#fbeee6;color:var(--accent);border-radius:99px;padding:7px 13px;font:600 14px var(--sans);cursor:pointer}
.note .nmore svg{width:15px;height:15px}
.gm h3{font-family:var(--sans);font-weight:700;font-size:26px;letter-spacing:-.02em;line-height:1.1;margin:6px 0 8px}
.gmtop{display:flex;align-items:center;justify-content:space-between}
.gmpill{font-size:12px;font-weight:600;letter-spacing:.04em;color:var(--accent);background:#fbeee6;border-radius:99px;padding:4px 11px}
.gmx{border:0;background:#f1ebe2;width:34px;height:34px;border-radius:50%;font-size:20px;line-height:1;color:var(--muted);cursor:pointer}
.gmrule{font-size:17px;line-height:1.45;margin:0 0 10px;font-weight:600}
.gmrule b.hlw,.gme b.hlw{color:var(--accent)}
.gmlead{font-size:16px;line-height:1.5;margin:0 0 8px}
.gmpts{margin:0 0 12px;padding-left:20px;font-size:15.5px;line-height:1.5}
.gmpts li{margin:6px 0}
b.gmit{font-weight:700;color:var(--accent)}
.gmtbl{overflow-x:auto;margin:4px 0 14px}
.gmtbl table{border-collapse:collapse;width:100%;font-size:15px;background:#faf6f0;border-radius:14px;overflow:hidden}
.gmtbl th{text-align:left;font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.03em;padding:9px 12px 4px}
.gmtbl td{padding:7px 12px;border-top:1px solid var(--line)}
.gmtbl td.who{color:var(--muted)}
.gm h4{font-family:var(--sans);font-size:13px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);margin:14px 0 8px}
.gmex{display:grid;gap:8px}
.gme{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:10px;text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink)}
.gmeit{font-size:16.5px;font-weight:500}
.gmeen{grid-row:2;font-size:14px;color:var(--muted)}
.gmes{grid-row:1 / 3;grid-column:2;align-self:center;color:var(--muted)}
.gmes svg{width:18px;height:18px}
.gme.speaking{border-color:var(--accent)}
.gmtip{display:flex;gap:10px;margin:14px 0 0;background:#fbeee6;border-radius:14px;padding:11px 13px;font-size:15px;line-height:1.45}
.gmtip>b{color:var(--accent);flex:none}
'''
OLD_RULE = '<p class="rule" data-say="${esc(N.rule)}">${hl(words(N.rule), N.hl)}</p>\n    <p class="en">${esc(N.ruleEn)}</p>'
NEW_RULE = '<p class="rule">${hlEn(N.ruleEn || N.rule, N.hl)}</p>'
OLD_TOOLS = '<button class="chip js-enall" aria-pressed="false">EN</button></div>\n  </div>`;'
NEW_TOOLS = '<button class="chip js-enall" aria-pressed="false">EN</button>${N.more?`<button class="nmore js-nmore" data-nk="${esc(noteKey(N))}">More about this rule<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`:""}</div>\n  </div>`;'
OLD_FOLD = '<span class="nfr">${hl(words(N.rule), N.hl)}</span>'
NEW_FOLD = '<span class="nfr">${hlEn(N.ruleEn || N.rule, N.hl)}</span>'
OLD_WIRE = '  root.querySelectorAll(".js-sayall").forEach(b=>b.onclick=()=>sayAll(b.closest("section")));'
NEW_WIRE = OLD_WIRE + '\n  root.querySelectorAll(".js-nmore").forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); moreSheet(b.dataset.nk); });'
for p in sys.argv[1:]:
    s=open(p).read()
    for a,b in [(OLD_RULE,NEW_RULE),(OLD_TOOLS,NEW_TOOLS),(OLD_FOLD,NEW_FOLD),(OLD_WIRE,NEW_WIRE)]:
        n=s.count(a); assert n==1,(p,a[:40],n); s=s.replace(a,b)
    a='function foldHTML(N){'; assert s.count(a)==1; s=s.replace(a, JS.strip()+'\n'+a)
    a='</style>'; i=s.index(a); s=s[:i]+CSS+s[i:]
    open(p,'w').write(s); print('ok',p)
