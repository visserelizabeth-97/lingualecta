import json,sys
sys.path.insert(0,'/home/claude/work'); from sits import SITS
P='/home/claude/linguaviva/index.html'
s=open(P,encoding='utf-8').read()
def rep(old,new,count=1):
    global s
    n=s.count(old); assert n==count,(old[:90],n); s=s.replace(old,new)
sit=[{"id":i,"it":it,"en":en,"who":who,"end":{"it":end[0],"en":end[1]},"ph":[{"it":p[0],"en":p[1],"w":[list(t) for t in p[2]],"cue":[p[3],p[4]]} for p in ph]} for i,it,en,who,end,ph in SITS]
J=json.dumps(sit,ensure_ascii=False)

new=r'''
/* ===== LinguaLecta: Phrases = your phrases + everyday phrases in situations (20 Dec 2026) =====
   6 everyday situations x 8 phrases, each practised as a fox scene; the 24 expressions above are the 7th group.
   Progress per phrase in localStorage "lingualecta:phprog" {it:{ok,no}}; learned at 3 right answers. Scenes played: "lingualecta:scenes". */
var LLSIT=__SIT__;
LLSIT.forEach(S=>S.ph.forEach(p=>{p.sit=S.id;PQCUE[p.it]=p.cue}));
var LLEXPR=LLPH.slice();
LLSIT.push({id:"espressioni",it:"Modi di dire",en:"Everyday expressions",who:"a friend",end:{it:"Perfetto! Parli come un italiano.",en:"Perfect! You talk like an Italian."},ph:LLEXPR.filter(p=>PQCUE[p.it]).map(p=>(p.sit="espressioni",p))});
LLPH.unshift(...LLSIT.slice(0,6).flatMap(S=>S.ph));
var LLPHSRC={mix:{t:"Mix",s:"Half your phrases, half everyday phrases"},mine:{t:"Your phrases",s:"Only the phrases you saved"},every:{t:"Everyday phrases",s:"Real situations, played with the fox"}};
function llPhProg(){try{let a=JSON.parse(localStorage.getItem("lingualecta:phprog")||"{}");return a&&typeof a==="object"?a:{}}catch{return{}}}
function llPhLearned(it,g){let r=(g||llPhProg())[it];return!!r&&r.ok>=3}
function llScenes(){try{let a=JSON.parse(localStorage.getItem("lingualecta:scenes")||"[]");return Array.isArray(a)?a:[]}catch{return[]}}
function llPhResult(it,ok){try{let g=llPhProg(),ps=it.fmt==="chat"?(it.phrases||[]):[it.phrase].filter(Boolean);ps.forEach(p=>{let r=g[p]||{ok:0,no:0};ok?r.ok++:r.no++;g[p]=r});localStorage.setItem("lingualecta:phprog",JSON.stringify(g));if(it.scene){let d=llScenes();d.includes(it.scene)||(d.push(it.scene),localStorage.setItem("lingualecta:scenes",JSON.stringify(d)))}}catch{}}
function llNextSit(){let d=llScenes();return LLSIT.find(S=>!d.includes(S.id))||LLSIT[0]}
function llSitOf(it){return LLSIT.find(S=>S.ph.some(p=>p.it===it))}
/* phrases not learned yet first, then the rest, each part shuffled */
function llPhOrder(a){let g=llPhProg();return[...li(a.filter(p=>!llPhLearned(p.it,g))),...li(a.filter(p=>llPhLearned(p.it,g)))]}
function llPhPools(){let sv=llPhrasesSaved(),mine=LLPH.filter(p=>sv.includes(p.it)),d=llScenes(),every=LLSIT.filter(S=>d.includes(S.id)).flatMap(S=>S.ph),nx=llNextSit();if(every.length<6)every=[...every,...nx.ph.filter(p=>!every.includes(p))];every=every.filter(p=>!sv.includes(p.it));return{mine:llPhOrder(mine),every:llPhOrder(every),nx}}
/* a fox scene: 3 turns from one situation, wrong answers come from other situations */
function llScene(S,ps){let g=llPhProg(),pick=(ps&&ps.length>=2?ps:llPhOrder(S.ph)).filter(p=>PQCUE[p.it]).slice(0,3),others=LLPH.filter(q=>q.sit!==S.id&&PQCUE[q.it]);
 return{id:"ph:scene:"+S.id+":"+pick.map(p=>p.it).join("|"),fmt:"chat",source:"phrase",scene:S.id,phrases:pick.map(p=>p.it),turns:pick.map(p=>({fox:{it:PQCUE[p.it][0],en:PQCUE[p.it][1]},opts:li([{it:p.it,en:p.en,ok:!0},...li(others).slice(0,2).map(q=>({it:q.it,en:q.en}))])})),end:S.end}}
function llPhOne(p,f){let pool=LLPH.filter(q=>q.sit!==p.sit||q===p);
 if(f==="scegli"){let o=li(pool.filter(q=>q!==p&&q.en!==p.en)).slice(0,2).map(q=>q.it);return{id:"ph:s:"+p.it,fmt:"scegli",source:"phrase",phrase:p.it,ask:`Come si dice «${p.en}»?`,options:li([p.it,...o]),answer:p.it,say:p.it}}
 if(f==="ordina"){let t=p.it.split(/\s+/);if(t.length>=2)return{id:"ph:o:"+p.it,fmt:"ordina",source:"phrase",phrase:p.it,tiles:li(t),target:p.it,head:p.en,answer:p.it,say:p.it}}
 if(f==="significa"){let o=li(pool.filter(q=>q!==p&&q.en!==p.en)).slice(0,2).map(q=>q.en);return{id:"ph:m:"+p.it,fmt:"scegli",source:"phrase",phrase:p.it,ask:`Cosa vuol dire «${p.it}»?`,options:li([p.en,...o]),answer:p.en,say:p.it}}
 let cand=p.w.map(([t])=>llBare(t)).filter(t=>t.length>2),ans=cand.sort((a,b)=>b.length-a.length)[0]||llBare(p.w[0][0]),sp=pqSplit(p.it,ans)||{before:"",after:"",hit:ans};
 let others=li(LLPH.flatMap(q=>q.w.map(([t])=>llBare(t))).filter(x=>x.length>2&&x.toLowerCase()!==ans.toLowerCase())).filter((x,q,a)=>a.indexOf(x)===q).slice(0,2);
 return{id:"ph:a:"+p.it,fmt:"ascolta",source:"phrase",phrase:p.it,line:p.it,before:sp.before,after:sp.after,answer:sp.hit,options:li([sp.hit,...others]),en:p.en}}
/* a practice session: src mix | mine | every; at most one fox chat; one=Everything (a single phrase item, yours first) */
function pqPhraseItems(n,one,src){src=src||"mix";let{mine,every,nx}=llPhPools();if(src==="mine"&&!mine.length)src="every";if(src==="mix"&&!mine.length)src="every";
 let order=src==="mine"?mine:src==="every"?every:(()=>{let o=[],a=mine.slice(),b=every.slice();while(a.length||b.length){b.length&&o.push(b.shift());a.length&&o.push(a.shift())}return o})();
 if(one){let p=(mine[0]&&Math.random()<.6)?mine[0]:order[0];return p?[llPhOne(p,li(["ordina","ascolta","scegli","significa"])[0])]:[]}
 let kinds=["ordina","ascolta","chat","scegli","significa","ascolta"].slice(0,n),out=[],k=0,used=new Set;
 for(let f of kinds){if(f==="chat"){let ch=src==="mine"?(mine.length>=2?llScene(llSitOf(mine[0].it)||nx,mine.slice(0,3)):null):llScene(src==="every"||!mine.length?nx:llSitOf((every[0]||nx.ph[0]).it)||nx);if(ch){ch.phrases.forEach(x=>used.add(x));out.push(ch);continue}f="scegli"}
  let p=null;for(let t=0;t<order.length&&!p;t++){let q=order[(k+t)%order.length];if(!used.has(q.it))p=q}k++;if(!p)p=order[k%Math.max(1,order.length)];if(!p)break;used.add(p.it);out.push(llPhOne(p,f))}
 return out}
/* a scene session from the Phrases page: the scene, then 3 short questions on its phrases */
function llSceneItems(id){let S=LLSIT.find(x=>x.id===id)||LLSIT[0],ch=llScene(S),rest=llPhOrder(S.ph.filter(p=>!ch.phrases.includes(p.it)));return[ch,...["ordina","significa","ascolta"].map((f,i)=>rest[i]&&llPhOne(rest[i],f)).filter(Boolean)]}
function LPhPick({onPick,onClose}){let mine=llPhrasesSaved().length;return(0,pi.jsx)(Sheet,{onClose,children:LLh("div",{className:"lps"},
 LLh("div",{className:"lps-fox"},(0,pi.jsx)(Pe,{size:46,expression:"curious"}),LLh("span",{className:"lps-bubble"},"Which phrases?")),
 ["mix","mine","every"].map(k=>{let K=LLPHSRC[k],off=k!=="every"&&!mine;return LLh("button",{key:k,type:"button",className:"lps-opt lw-opt"+(k==="mix"?" first":""),disabled:off,onClick:()=>onPick(k)},LLh("span",{className:"lps-ic lw-ic-"+(k==="mix"?"mix":k==="mine"?"mine":"ph")},k==="mix"?LLh("span",{className:"lw-half ph","aria-hidden":"true"}):LLic(k==="mine"?"phrases":"check",20)),LLh("span",{className:"lps-t"},LLh("b",null,K.t),LLh("span",null,off?"Save a phrase first":K.s)),LLh("span",{className:"lps-chev"},LLic("chev",18,2.2)))}))})}
'''.replace('__SIT__',J)
rep('function llPhraseToday',new+'\nfunction llPhraseToday')

# phrase of the day: from the next scene first
rep('function llPhraseToday(){let d=new Date,k=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5);return LLPH[(k+d.getFullYear())%LLPH.length]}',
    'function llPhraseToday(){let d=new Date,k=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5),S=llNextSit(),g=llPhProg(),a=S.ph.filter(p=>!llPhLearned(p.it,g));a.length||(a=LLPH);return a[(k+d.getFullYear())%a.length]}')

# remove old pqPhraseItems (replaced above)
i=s.find('function pqPhraseItems(n,one){'); j=s.find('\n}\n',i)+3
s=s[:i]+s[j:]
rep('function llPhraseItems(n){return pqPhraseItems(n)}','function llPhraseItems(n,src){return pqPhraseItems(n,!1,src)}')
rep('phrases:{t:"Phrases",s:"Everyday Italian from the fox",ic:"phrases",bg:"#e7f4ea",fg:"#2f7a4a",build:()=>llPhraseItems(6)}',
    'phrases:{t:"Phrases",s:"Yours, everyday or a mix",ic:"phrases",bg:"#e7f4ea",fg:"#2f7a4a",build:()=>llPhraseItems(6,"mix")}')
# record phrase answers
rep('it.mistakeId&&ok&&rm(it.mistakeId);','it.source==="phrase"&&llPhResult(it,!!ok);it.mistakeId&&ok&&rm(it.mistakeId);')
# session kinds phrases:src and scene:id
rep('return pqVary(k==="words"?llWordItems(e,10,src||"mix"):LLKIND[k].build(e))}catch(x){return[]}},[kind,round]),tt=String(kind).startsWith("words:")?LLWSRC[kind.split(":")[1]].t:"Practise";',
    'return k==="scene"?llSceneItems(src):pqVary(k==="words"?llWordItems(e,10,src||"mix"):k==="phrases"?llPhraseItems(6,src||"mix"):LLKIND[k].build(e))}catch(x){return[]}},[kind,round]),[k0,s0]=String(kind).split(":"),tt=k0==="words"&&s0?LLWSRC[s0].t:k0==="phrases"&&s0?LLPHSRC[s0].t:k0==="scene"?((LLSIT.find(x=>x.id===s0)||{}).it||"Scena"):"Practise";')
# Italian page: Phrases asks which phrases
rep('open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k==="words"?"wpick":k),onClose:()=>setOpen(null)}),',
    'open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k==="words"?"wpick":k==="phrases"?"ppick":k),onClose:()=>setOpen(null)}),\n open==="ppick"&&(0,pi.jsx)(LPhPick,{onPick:k=>setOpen("phrases:"+k),onClose:()=>setOpen(null)}),')
rep('open&&open!=="pick"&&open!=="wpick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}',
    'open&&open!=="pick"&&open!=="wpick"&&open!=="ppick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}')

# Phrases page
i=s.find('function LPhrases(){'); j=s.find('\n\n/* ---- Discoveries G ---- */',i)
newpage=r'''function LPhrases(){let{state:e}=oe(),[sv,setSv]=(0,vn.useState)(llPhrasesSaved()),[open,setOpen]=(0,vn.useState)(null),[sit,setSit]=(0,vn.useState)(null),[all,setAll]=(0,vn.useState)(!1),[,tick]=(0,vn.useState)(0),g=llPhProg(),d=llScenes(),mine=LLPH.filter(p=>sv.includes(p.it)),nx=llNextSit();
 let close=()=>{setOpen(null);tick(t=>t+1)};
 let row=p=>LLh("div",{key:p.it,className:"ph-row"},LLh("div",{className:"ph-t"},(0,pi.jsx)(LPhrase,{p}),LLh("span",{className:"ph-en"},p.en)),llPhLearned(p.it,g)&&LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)),LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe(p.it,.85)},LLic("sound",16,2)),sv.includes(p.it)?LLh("span",{className:"ph-ok","aria-label":"Saved"},LLic("check",16,2.4)):LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Save",onClick:()=>setSv([...llSavePhrase(p.it)])},LLic("plus",16,2.2)));
 let S=sit&&LLSIT.find(x=>x.id===sit);
 return LLh("div",{className:"wrap it2 ph lw"},LLh("div",{className:"it2-head"},LLh("h1",null,"Phrases")),
  LLh("button",{type:"button",className:"lpr-big",onClick:()=>setOpen("ppick")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise phrases"),LLh("span",null,"Yours, everyday or a mix")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your phrases"),LLh("span",null,mine.length?`${mine.length} saved`:"")),
   mine.length?[...mine.slice(0,5).map(row),mine.length>5&&LLh("button",{key:"more",type:"button",className:"lw-more",onClick:()=>setAll(!0)},`See all ${mine.length}`,LLic("chev",16,2.2))]
   :LLh("div",{className:"lw-empty"},(0,pi.jsx)(Pe,{size:52,expression:"curious"}),LLh("p",null,"Tap + on any phrase to save it here."))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Everyday phrases"),LLh("span",null,`${d.filter(x=>LLSIT.some(S=>S.id===x)).length} of ${LLSIT.length} scenes`)),
   LLh("p",{className:"lw-sub"},"Real situations. Each one is a short scene with the fox."),
   LLSIT.map(S=>{let n=S.ph.filter(p=>llPhLearned(p.it,g)).length,done=d.includes(S.id),next=S===nx&&!done;return LLh("button",{key:S.id,type:"button",className:"lw-grp ph-sit",onClick:()=>setSit(S.id)},LLh("span",{className:"lw-gt"},LLh("b",null,S.it),done?LLh("i",{className:"lw-ok","aria-label":"Scene played"},LLic("check",12,2.8)):next?LLh("span",{className:"ph-next"},"Next"):null),LLh("span",{className:"lw-gn"},n,"/",S.ph.length),LLh("span",{className:"ph-sen"},S.en),LLh("span",{className:"lw-bar ph","aria-hidden":"true"},LLh("i",{style:{width:`${100*n/S.ph.length}%`}})))})),
  open==="ppick"&&(0,pi.jsx)(LPhPick,{onPick:k=>setOpen("phrases:"+k),onClose:()=>setOpen(null)}),
  open&&open!=="ppick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:close}),
  all&&(0,pi.jsx)(Sheet,{onClose:()=>setAll(!1),children:LLh("div",{className:"lw-sheet ph"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your phrases"),LLh("span",null,mine.length)),mine.map(row))}),
  S&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setSit(null),children:LLh("div",{className:"lw-sheet ph"},
   LLh("div",{className:"ph-sh"},LLh("h2",null,S.it),LLh("span",null,S.en)),
   LLh("button",{type:"button",className:"ph-play",onClick:()=>setOpen("scene:"+S.id)},LLh("span",{className:"ph-play-fox"},(0,pi.jsx)(Pe,{size:40,expression:"sly"})),LLh("span",{className:"ph-play-t"},LLh("b",null,d.includes(S.id)?"Play the scene again":"Play the scene"),LLh("span",null,"The fox is ",S.who)),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:16,height:16,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
   S.ph.map(row))}))}'''
s=s[:i]+newpage+s[j:]

css='''.ph-sit{grid-template-areas:"t n" "e e" "b b";row-gap:4px}
.ph-sit .lw-gt .lw-ok{width:18px;height:18px}
.ph-sen{grid-area:e;font-size:13.5px;color:var(--muted,#6d6154);margin-bottom:4px}
.ph-next{font-size:11.5px;font-weight:700;color:#c4561f;background:#fdeee0;border-radius:999px;padding:2px 8px}
.lw-bar.ph i{background:#2f7a4a}
.ph .ph-row{display:flex;align-items:center;gap:8px;padding:12px 2px;border-top:1px solid #efe6d6}
.ph .ph-row .ph-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ph .ph-row .lw-ok{width:20px;height:20px;flex:none}
.ph-sh{display:flex;flex-direction:column;gap:2px;padding-right:40px;margin-bottom:12px}.ph-sh h2{margin:0;font-size:24px;font-weight:700;letter-spacing:-.01em}.ph-sh span{color:var(--muted,#6d6154);font-size:14.5px}
.ph-play{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:18px;padding:12px 14px;margin-bottom:8px;background:#2f7a4a;color:#fff;font:inherit;cursor:pointer}
.ph-play-fox{width:44px;height:44px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden}
.ph-play-t{flex:1;display:flex;flex-direction:column;gap:1px}.ph-play-t b{font-size:16.5px}.ph-play-t span{font-size:13px;opacity:.9}
.ph-play .lpr-play{background:#fff;color:#2f7a4a}
.lw-ic-ph{background:#2f7a4a !important;color:#fff}
.lw-half.ph{background:linear-gradient(90deg,#c4561f 50%,#2f7a4a 50%)}
</style>
</head>'''
rep('</style>\n</head>','\n'+css)
open(P,'w',encoding='utf-8').write(s); print('patched')
