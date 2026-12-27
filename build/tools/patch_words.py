import json,sys
P='/home/claude/linguaviva/index.html'
s=open(P,encoding='utf-8').read()
D=json.load(open('/tmp/wp.json'))
def rep(old,new,count=1):
    global s
    n=s.count(old)
    assert n==count,(old[:80],n)
    s=s.replace(old,new)

core=[[w["it"],w["en"],gi,g["lv"]] for gi,g in enumerate(D["G"]) for w in g["words"]]
groups=[g["name"] for g in D["G"]]

# 1 route
rep('if(e==="/mywords")return(0,pi.jsx)(Ab,{});','if(e==="/mywords")return(0,pi.jsx)(LWords,{});')

# 2 word items with source
old_wi=s[s.find('function llWordItems(e,n){'):]
old_wi=old_wi[:old_wi.find('\n')]
rep(old_wi,'''function llWordItems(e,n,src){src=src||"mix";let mine=llMine(e),core=llCoreCards(e,6),pool=[...mine,...core,...LLCORE.slice(0,40).map(c=>Js(c[0],c[1],{kind:"word"}))];
 let A=src==="core"?[]:pqWordItems(mine,pool),B=src==="mine"?[]:pqWordItems(core,pool).map(llCoreSeed);
 if(src==="mine")return A.slice(0,n);if(src==="core")return B.slice(0,n);
 let half=Math.ceil(n/2),a=A.slice(0,Math.max(half,n-B.length)),b=B.slice(0,n-a.length);a=A.slice(0,n-b.length);
 let out=[],i=0,j=0;while(out.length<a.length+b.length){if(i<a.length&&(j>=b.length||out.length%2===0))out.push(a[i++]);else out.push(b[j++])}
 let w=out.filter(x=>x.fmt!=="scrivi"),wr=out.filter(x=>x.fmt==="scrivi");return pqSpread([...w,...wr])}''')

# 3 mix
rep('w=llWordItems(e,10),g=llGrammarItems(e,2),p=llPhraseItems(1)','w=llWordItems(e,10,"mix"),g=llGrammarItems(e,2),p=pqPhraseItems(1,!0)')

# 4 LLKIND words
rep('words:{t:"Words",s:"Your words + basic words",ic:"words",bg:"#fdeee0",fg:"#c4561f",build:e=>llWordItems(e,10)}','words:{t:"Words",s:"Your words, core words or a mix",ic:"words",bg:"#fdeee0",fg:"#c4561f",build:e=>llWordItems(e,10,"mix")}')

# 5 counts: only your own words count as saved
rep('function llCounts(e){let cards=Object.values(e.cards||{}),learn=cards.filter(c=>!Rt(c)).length,','function llCounts(e){let all=Object.values(e.cards||{}),cards=all.filter(c=>!c.core),learn=cards.filter(c=>!Rt(c)).length,')
rep('return{words:cards.length,learned:cards.length-learn,','return{words:cards.length,learned:all.filter(Rt).length,')

# 6 session + practise flow
rep('function LSession({e,kind,onClose}){let[round,setRound]=(0,vn.useState)(1),items=(0,vn.useMemo)(()=>{try{return LLKIND[kind].build(e)}catch(x){return[]}},[kind,round]);return(0,pi.jsx)(Sheet,{onClose,children:(0,pi.jsx)(Fd,{title:"Practise",items,onRestart:()=>setRound(r=>r+1),onClose},kind+round)})}',
 'function LSession({e,kind,onClose}){let[round,setRound]=(0,vn.useState)(1),items=(0,vn.useMemo)(()=>{try{let[k,src]=String(kind).split(":");return pqVary(k==="words"?llWordItems(e,10,src||"mix"):LLKIND[k].build(e))}catch(x){return[]}},[kind,round]),tt=String(kind).startsWith("words:")?LLWSRC[kind.split(":")[1]].t:"Practise";return(0,pi.jsx)(Sheet,{onClose,children:(0,pi.jsx)(Fd,{title:tt,items,onRestart:()=>setRound(r=>r+1),onClose},kind+round)})}')
rep('open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k),onClose:()=>setOpen(null)}),\n open&&open!=="pick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}',
 'open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k==="words"?"wpick":k),onClose:()=>setOpen(null)}),\n open==="wpick"&&(0,pi.jsx)(LWordPick,{e,onPick:k=>setOpen("words:"+k),onClose:()=>setOpen(null)}),\n open&&open!=="pick"&&open!=="wpick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}')

# 7 Italian page recent: own words only
rep('let lvl=Ki(e),cards=Object.values(e.cards||{}),recent=cards.slice(-3).reverse();','let lvl=Ki(e),cards=llMine(e),recent=cards.slice(-3).reverse();')

# 8 at most two steps of a word per session (typing stays the last step)
rep('for(let st=start;st<=3;st++){','for(let st=start;st<=Math.min(3,start+1);st++){')

# 9 phrases: one fox chat at most, more kinds
rep('function pqPhraseItems(n){','function pqPhraseItems(n,one){')
rep('let kinds=n<=2?["chat","ordina"]:["chat","ordina","ascolta","chat","ascolta","ordina"];',
    'let kinds=one?[li(["chat","ordina","ascolta","scegli"])[0]]:n<=2?["ordina","chat"]:["ordina","ascolta","chat","scegli","ordina","ascolta"];')
rep('  if(f==="ordina"){let t=p.it.split(/\\s+/);',
    '  if(f==="scegli"){let o=li(pool.filter(q=>q!==p)).slice(0,2).map(q=>q.it);out.push({id:"ph:s:"+p.it,fmt:"scegli",source:"phrase",ask:`Come si dice «${p.en}»?`,options:li([p.it,...o]),answer:p.it,say:p.it});continue}\n  if(f==="ordina"){let t=p.it.split(/\\s+/);')

# 10 a core word practised for the first time becomes a core card
rep('let upd=(ref,ok)=>{if(!ref||!ref.word)return;let w=ref.word,seed=it.seed||ref.seed||(zd[w]?',
    'let upd=(ref,ok)=>{if(!ref||!ref.word)return;let w=ref.word,seed=it.seed||ref.seed||(LLCOREM[w]&&!p.cards[w]?{en:LLCOREM[w][1],kind:"word",core:!0}:null)||(zd[w]?')

new_js=r'''
/* ===== LinguaLecta: Words = your words + core words (14 Dec 2026) =====
   200 core words (10 groups of 20) from the app's own A1/A2 lists. Practise words: your words, core words or a mix (half and half).
   A core word practised for the first time is stored as a card with core:true; saving it in a lesson makes it yours (core:false). */
var LLCOREG=__GROUPS__;
var LLCORE=__CORE__;
var LLCOREM=Object.fromEntries(LLCORE.map(c=>[c[0],c]));
var LLWSRC={mix:{t:"Mix",s:"Half your words, half core words",ic:"review"},mine:{t:"Your words",s:"Only the words you saved",ic:"words"},core:{t:"Core words",s:"The 200 words everyone needs",ic:"grammar"}};
function llMine(e){return Object.values(e.cards||{}).filter(c=>!c.core)}
function llCoreOrder(e){let L=Ki(e)==="A1"?"A1":"A2";return[...LLCORE.filter(c=>c[3]===L),...LLCORE.filter(c=>c[3]!==L)]}
function llCoreCards(e,n){let cards=e.cards||{},ord=llCoreOrder(e),going=ord.filter(c=>cards[c[0]]&&cards[c[0]].core&&!Rt(cards[c[0]])).map(c=>cards[c[0]]),fresh=ord.filter(c=>!cards[c[0]]).slice(0,5).map(c=>Js(c[0],c[1],{kind:"word",core:!0,stage:0}));let out=[...going.slice(0,n-Math.min(2,fresh.length)),...fresh].slice(0,n);if(!out.length)out=li(ord.map(c=>cards[c[0]]).filter(c=>c&&c.core)).slice(0,n);return out}
function llCoreSeed(it){let s=w=>w&&LLCOREM[w]?{en:LLCOREM[w][1],kind:"word",core:!0}:null;if(it.fmt==="abbina")return{...it,pairs:it.pairs.map(q=>q[2]&&s(q[0])?[q[0],q[1],{...q[2],seed:s(q[0])}]:q)};let sd=s(it.word);return sd?{...it,seed:sd,ref:it.ref?{...it.ref,seed:sd}:it.ref}:it}
function llCoreStat(e,w){let c=(e.cards||{})[w];return!c?"new":Rt(c)?"learned":"learning"}
/* variety: no format more than about a third of a session, at most one fox chat; a word's later steps go if its earlier step was dropped */
function pqVary(items){let a=(items||[]).map((x,k)=>pqConvert(x,k)).filter(Boolean),n=a.length,cap=Math.max(2,Math.ceil(n*.3)),cnt={},drop=new Set,out=[];
 for(let it of a){let f=it.fmt,lim=f==="chat"?1:f==="abbina"?2:cap;if(it.word&&drop.has(it.word))continue;if((cnt[f]||0)>=lim){if(it.word)drop.add(it.word);if(f==="abbina")it.pairs.forEach(q=>q[2]&&drop.add(q[0]));continue}cnt[f]=(cnt[f]||0)+1;out.push(it)}
 return pqSpread(out)}
function LWordPick({e,onPick,onClose}){let mine=llMine(e).length;return(0,pi.jsx)(Sheet,{onClose,children:LLh("div",{className:"lps"},
 LLh("div",{className:"lps-fox"},(0,pi.jsx)(Pe,{size:46,expression:"curious"}),LLh("span",{className:"lps-bubble"},"Which words?")),
 ["mix","mine","core"].map(k=>{let K=LLWSRC[k],off=k==="mine"&&!mine;return LLh("button",{key:k,type:"button",className:"lps-opt lw-opt"+(k==="mix"?" first":""),disabled:off,onClick:()=>onPick(k)},LLh("span",{className:"lps-ic lw-ic-"+k},k==="mix"?LLh("span",{className:"lw-half","aria-hidden":"true"}):LLic(k==="mine"?"words":"check",20)),LLh("span",{className:"lps-t"},LLh("b",null,K.t),LLh("span",null,off?"Save words in a story first":K.s)),LLh("span",{className:"lps-chev"},LLic("chev",18,2.2)))}))})}
function LWords(){let{state:e,ready:a,removeCard:rmv}=oe(),[open,setOpen]=(0,vn.useState)(null),[all,setAll]=(0,vn.useState)(!1),[grp,setGrp]=(0,vn.useState)(null),[det,setDet]=(0,vn.useState)(null);
 if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");
 let mine=llMine(e).sort((x,y)=>x.word.localeCompare(y.word,"it")),mineL=mine.filter(Rt).length,cl=LLCORE.filter(c=>llCoreStat(e,c[0])==="learned").length,lvl=Ki(e)==="A1"?"A1":"A2";
 let row=c=>LLh("button",{key:c.word,type:"button",className:"lw-row",onClick:()=>setDet({word:c.word,en:c.en,mine:!0})},LLh("b",null,c.word),LLh("span",null,c.en),Rt(c)&&LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)));
 let order=[...LLCOREG.map((g,i)=>i)].sort((x,y)=>(LLCOREG[x][1]===lvl?0:1)-(LLCOREG[y][1]===lvl?0:1)||x-y);
 return LLh("div",{className:"wrap it2 lw"},
  LLh("div",{className:"it2-head"},LLh("h1",null,"Words")),
  LLh("button",{type:"button",className:"lpr-big",onClick:()=>setOpen("wpick")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise words"),LLh("span",null,"Yours, core words or a mix")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your words"),LLh("span",null,mine.length?`${mine.length} saved · ${mineL} learned`:"")),
   mine.length?[...mine.slice(0,5).map(row),mine.length>5&&LLh("button",{key:"more",type:"button",className:"lw-more",onClick:()=>setAll(!0)},`See all ${mine.length}`,LLic("chev",16,2.2))]
   :LLh("div",{className:"lw-empty"},(0,pi.jsx)(Pe,{size:52,expression:"curious"}),LLh("p",null,"Tap any word in a story to save it here."))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Core words"),LLh("span",null,`${cl} of ${LLCORE.length} learned`)),
   LLh("p",{className:"lw-sub"},"The words everyone needs, ",lvl," first."),
   order.map(gi=>{let g=LLCOREG[gi],ws=LLCORE.filter(c=>c[2]===gi),d=ws.filter(c=>llCoreStat(e,c[0])==="learned").length,st=ws.filter(c=>llCoreStat(e,c[0])!=="new").length;return LLh("button",{key:gi,type:"button",className:"lw-grp",onClick:()=>setGrp(gi)},LLh("span",{className:"lw-gt"},LLh("b",null,g[0]),LLh("span",{className:"lw-lv"},g[1])),LLh("span",{className:"lw-gn"},d,"/",ws.length),LLh("span",{className:"lw-bar","aria-hidden":"true"},LLh("i",{style:{width:`${100*st/ws.length}%`},className:"st"}),LLh("i",{style:{width:`${100*d/ws.length}%`}})))})),
  open==="wpick"&&(0,pi.jsx)(LWordPick,{e,onPick:k=>setOpen("words:"+k),onClose:()=>setOpen(null)}),
  open&&open.startsWith("words:")&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}),
  all&&(0,pi.jsx)(Sheet,{onClose:()=>setAll(!1),children:LLh("div",{className:"lw-sheet"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your words"),LLh("span",null,mine.length)),mine.map(row))}),
  grp!==null&&(0,pi.jsx)(Sheet,{onClose:()=>setGrp(null),children:LLh("div",{className:"lw-sheet"},LLh("div",{className:"lw-h"},LLh("h2",null,LLCOREG[grp][0]),LLh("span",{className:"lw-lv"},LLCOREG[grp][1])),
   LLCORE.filter(c=>c[2]===grp).map(c=>{let st=llCoreStat(e,c[0]);return LLh("button",{key:c[0],type:"button",className:"lw-row",onClick:()=>setDet({word:c[0],en:c[1]})},LLh("b",null,c[0]),LLh("span",null,c[1]),st==="learned"?LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)):st==="learning"?LLh("i",{className:"lw-dot","aria-label":"Learning"}):null)}))}),
  det&&(()=>{let S=(e.cards||{})[det.word];return(0,pi.jsx)(Sheet,{onClose:()=>setDet(null),children:LLh("div",{className:"lw-det"},
   LLh("div",{className:"lw-det-h"},LLh("h2",null,det.word),LLh("button",{type:"button",className:"icon-btn sm","aria-label":`Pronounce ${det.word}`,onClick:()=>xe(det.word,.8)},LLic("sound",16,2))),
   LLh("p",{className:"lw-det-en"},(S&&S.en)||det.en),
   LLh("p",{className:"lw-det-st"},!S?"Not practised yet":Rt(S)?"Learned":"Still learning"),
   S&&S.example&&S.example!==S.word&&LLh("div",{className:"lw-det-ex"},LLh("p",{lang:"it"},S.example),S.sentenceEn&&LLh("p",null,S.sentenceEn)),
   det.mine&&S&&LLh("button",{type:"button",className:"link-btn small lw-rm",onClick:()=>{rmv(S.word),setDet(null)}},"Remove from your words"))})})())}
'''.replace('__GROUPS__',json.dumps([[g["name"],g["lv"]] for g in D["G"]],ensure_ascii=False)).replace('__CORE__',json.dumps(core,ensure_ascii=False))
rep('\n/* ---- Home F ---- */',new_js+'\n/* ---- Home F ---- */')


rep('let cost=Rt(c)?1:4-Math.min(c.stage||0,3);','let cost=Rt(c)?1:Math.min(2,4-Math.min(c.stage||0,3));')
rep(':{id,fmt:"ascolta",source:"word",ref:r,...r,line:c.word,answer:c.word,options:li([c.word,...otherIt(c).slice(0,2)]),en:c.en});continue}',
    ':(out.length%2?{id,fmt:"scegli",source:"word",ref:r,...r,ask:`Cosa vuol dire «${c.word}»?`,options:li([c.en,...otherEn(c).slice(0,2)]),answer:c.en,say:c.word}:{id,fmt:"ascolta",source:"word",ref:r,...r,line:c.word,answer:c.word,options:li([c.word,...otherIt(c).slice(0,2)]),en:c.en}));continue}')
rep('LLh("h3",{className:"pq-h"},"Le tue parole")','LLh("h3",{className:"pq-h"},"Trova le coppie")')
rep('var pqBare=w=>String(w||"").replace(em,"").trim();','var pqBare=w=>String(w||"").replace(/^(?:(?:il|lo|la|i|gli|le|un|uno|una)\\s+|(?:l|un)[\'’]\\s*)/i,"").trim(); /* an article needs a space after it: «lavorare» is not «la vorare» */')

css='''<style>
/* LinguaLecta: Words page (your words + core words) */
.lw .lpr-big{margin:4px 0 6px}
.lw-sec{background:#fff;border:1px solid var(--line,#e6dcc8);border-radius:20px;padding:16px;margin:14px 0}
.lw-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
.lw-h h2{margin:0;font-size:19px;font-family:Inter,system-ui,sans-serif;font-weight:700;letter-spacing:-.01em}
.lw-h>span{font-size:13px;color:var(--muted,#6d6154);font-weight:500}
.lw-sub{margin:-2px 0 8px;font-size:13.5px;color:var(--muted,#6d6154)}
.lw-row{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:baseline;width:100%;text-align:left;background:none;border:0;border-top:1px solid #efe6d6;padding:12px 2px;cursor:pointer;font:inherit;color:inherit}
.lw-row b{font-weight:650;font-size:16.5px}.lw-row span{color:var(--muted,#6d6154);font-size:15px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lw-ok{width:22px;height:22px;border-radius:50%;background:#e2f0e8;color:#2f7a55;display:grid;place-items:center;align-self:center}
.lw-dot{width:10px;height:10px;border-radius:50%;background:#e0823f;align-self:center;margin-right:6px}
.lw-more{display:flex;align-items:center;gap:4px;width:100%;background:none;border:0;border-top:1px solid #efe6d6;padding:12px 2px 2px;font:inherit;font-weight:600;color:#ad4c20;cursor:pointer}
.lw-empty{display:flex;align-items:center;gap:12px;padding:6px 0}.lw-empty p{margin:0;color:var(--muted,#6d6154)}
.lw-grp{display:grid;grid-template-columns:1fr auto;grid-template-areas:"t n" "b b";gap:8px 12px;width:100%;text-align:left;background:none;border:0;border-top:1px solid #efe6d6;padding:12px 2px;cursor:pointer;font:inherit;color:inherit}
.lw-gt{grid-area:t;display:flex;align-items:center;gap:8px;min-width:0}.lw-gt b{font-weight:650;font-size:16px}
.lw-lv{font-size:11.5px;font-weight:700;color:#2f7a55;background:#e2f0e8;border-radius:999px;padding:2px 8px}
.lw-gn{grid-area:n;font-size:14px;font-weight:600;color:var(--muted,#6d6154)}
.lw-bar{grid-area:b;position:relative;height:6px;border-radius:6px;background:#efe6d6;overflow:hidden}.lw-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:6px;background:#2f7a55}.lw-bar i.st{background:#f2c9a6}
.lw-sheet{display:flex;flex-direction:column}.lw-sheet .lw-h{padding-right:40px}
.lw-det{padding-top:4px}.lw-det-h{display:flex;align-items:center;gap:10px}.lw-det-h h2{margin:0;font-size:30px;font-weight:700;letter-spacing:-.01em}
.lw-det-en{font-size:18px;margin:6px 0 0}.lw-det-st{font-size:13.5px;color:var(--muted,#6d6154);margin:6px 0 0}
.lw-det-ex{margin-top:14px;padding:12px 14px;border-radius:14px;background:#fbf6ee}.lw-det-ex p{margin:0}.lw-det-ex p+p{margin-top:4px;font-size:13.5px;color:var(--muted,#6d6154)}
.lw-rm{margin-top:18px}
.lw-opt .lps-ic{color:#fff}.lw-ic-mix{background:#fdeee0}.lw-ic-mine{background:#c4561f !important}.lw-ic-core{background:#2f7a55 !important}
.lw-ic-mine,.lw-ic-core{color:#fff}
.lw-half{width:22px;height:22px;border-radius:50%;background:linear-gradient(90deg,#c4561f 50%,#2f7a55 50%)}
.lw-opt{grid-template-columns:40px 1fr 18px}
.pq .pq-h{font-family:Inter,system-ui,sans-serif}
.pq-opts:not(.col){display:flex;flex-wrap:wrap}
.pq-opts:not(.col)>.pq-opt{flex:1 1 26%;min-width:fit-content;padding:8px 12px}
</style>
</head>'''
rep('</head>',css)
open(P,'w',encoding='utf-8').write(s)
print("patched")
