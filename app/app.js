/* LinguaLecta, the main app: Home, Library, Discoveries, Italian, and the reader for old courses. */
(function(LLAPP){
var {E,F,Gr,He,Mb,Rb,WC,fi,pt,uu,we}=LLAPP.react;
var {$n,B_,Di,G_,H_,Ix,Ks,Ku,Ni,RX_PC,V_,Ys,fo,yv}=LLAPP.grammar;
var {Dd,LLA2,LLBOOK3,LLBUCK3,LLBUST,LLCAL3,LLE2,LLE3,LLGCITY,LLGUIDE3,LLHF3,LLLB2,LLLOOK,LLMADE3,LLMIART,LLMU3,LLPAART,LLPAN3,LLSCAPE,LLSPACE0,LLSPACE1,LLSVG,LLWAY3,LLWILD3,LLWO3,_b,jd,qd,rs,xb}=LLAPP.pictures;
var LLR=E(we());
var qx={};
Rb(qx,{NotFound:()=>Yc,navigate:()=>Kc,usePath:()=>Jc});
/* Moving between pages. The address always says which page is open (index.html?go=library), so Back, Forward,
   reload and copied links work. The scroll position of a page is kept in its history entry. */
function llPath(){try{let g=new URLSearchParams(location.search).get("go");return g?"/"+g.replace(/^\/+/,""):"/"}catch{return"/"}}
function llAddress(e){let[a,i]=e.split("#");return location.pathname+(a&&a!=="/"?"?go="+encodeURI(a.slice(1)):"")+(i?"#"+i:"")}
function llKeepScroll(){try{history.replaceState({...history.state,y:Math.round(window.scrollY)},"")}catch{}}
/* the page may still be loading, so try for a second, unless the learner scrolls */
function llScrollBack(y){let n=0,stop=!1,off=()=>{stop=!0};["wheel","touchstart","keydown","pointerdown"].forEach(t=>window.addEventListener(t,off,{once:!0,passive:!0}));
let go=()=>{if(stop)return;window.scrollTo({top:y,behavior:"instant"});if(Math.abs(window.scrollY-y)>2&&n++<20)setTimeout(go,50)};requestAnimationFrame(go)}
function Kc(e,replace){let[a,i]=e.split("#"),same=(a||"/")===xv;xv=a||"/";try{replace||same?history.replaceState(null,"",llAddress(e)):(llKeepScroll(),history.pushState(null,"",llAddress(e))),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch{}_v.forEach(t=>t()),requestAnimationFrame(()=>{var t;i?(t=document.getElementById(i))==null||t.scrollIntoView({behavior:"smooth"}):window.scrollTo(0,0)})}
try{history.scrollRestoration="manual"}catch{}
window.addEventListener("popstate",e=>{let a=llPath(),y=e.state&&e.state.y||0;if(a!==xv){xv=a;_v.forEach(t=>t())}else if(location.hash)return;llScrollBack(y)});
window.addEventListener("pagehide",llKeepScroll);
if(history.state&&history.state.y)llScrollBack(history.state.y);
function Jc(){return(0,Dx.useSyncExternalStore)(e=>(_v.add(e),()=>_v.delete(e)),()=>xv,()=>xv)}
var Dx,xv,_v,Yc,Xc=Mb(()=>{Dx=E(we()),xv=llPath(),_v=new Set;Yc=class extends Error{}});
LvPatFix();
function Tt(e,a){var d;let i=e.grammar[a];if(!i)return 0;let t=(d=i.answers)!=null?d:[];if(!t.length)return 0;let o=0,n=0;t.forEach((c,p)=>{let u=1+p/t.length;o+=u,c.ok&&(n+=u)});let r=Math.min(1,t.length/6),s=Math.round(100*n*r/o),l=t.some(c=>c.p)?s:Math.min(s,99);return i.status==="mastered"?Math.max(l,fo):l}
function vo(e,a){let i=Ys[a];return!i||i.comingSoon?"locked":Tt(e,a)>=fo?"mastered":"learning"}
function Mu(e){var t,o,n,r;let a=pt.indexOf((o=(t=e.profile)==null?void 0:t.startLevel)!=null?o:"A1"),i=Ni.filter(s=>vo(e,s.id)!=="mastered");return(r=(n=i.find(s=>pt.indexOf(s.level)>=a))!=null?n:i[0])!=null?r:null}
function Ki(e){var t,o,n,r;let a=(o=(t=Ni.find(s=>vo(e,s.id)!=="mastered"))==null?void 0:t.level)!=null?o:"B1",i=(r=(n=e.profile)==null?void 0:n.startLevel)!=null?r:"A1";return pt.indexOf(i)>pt.indexOf(a)?i:a}
var wv={g01:"One, many: il libro, i libri",g41:"The and a/an",g02:"To be and to have",g42:"Numbers, times and dates",g03:"Verbs in -are: parlo, parli\u2026",g04:"Verbs in -ere and -ire",g10:"Everyday irregular verbs",g43:"Asking and saying no",g05:"Describing words: alto, alta",g08:"There is, there are",g06:"Small words: a, di, in, con\u2026",g09:"My, your, his\u2026",g44:"Can, want, must",g13:"Mi chiamo, mi alzo",g45:"How often, since when",g46:"Doing it right now: sto leggendo",g47:"Spotting the past",g07:"Al, del, nel: small words + the",g48:"Some: del pane, un po' di",g49:"This and that",g50:"I like: mi piace",g11:"The past with avere: ho fatto",g12:"The past with essere: sono andato",g14:"How things used to be: era, faceva",g15:"Which past? era or \xE8 stato",g16:"It, him, her: lo, la",g17:"To him, to her: gli, le",g19:"More, less, the most",g18:"The future: far\xF2",g23:"Would: vorrei, farei",g24:"Orders and advice: vieni!"};
function Js(e,a,i={}){return{word:e,en:a,due:new Date().toISOString(),intervalDays:0,ease:2.5,reps:0,...i}}
function kv(e,a){let{intervalDays:i,ease:t,reps:o}=e;a===0?(o=0,i=0,t=Math.max(1.3,t-.2)):(o+=1,o===1?i=a===3?3:1:o===2?i=a===1?3:6:i=Math.round(i*(a===1?1.2:a===3?t*1.3:t)),t=Math.max(1.3,t+(a===3?.15:a===1?-.15:0)));let n=new Date(Date.now()+(i===0?10*6e4:i*864e5)).toISOString();return{...e,intervalDays:i,ease:t,reps:o,due:n}}
var Rx=E(F()),Du="linguaviva:v1";
function Lx(){try{let e=localStorage.getItem(Du);if(e)return{...Gr(),...JSON.parse(e)}}catch{}return Gr()}
function kT(e){try{localStorage.setItem(Du,JSON.stringify(e))}catch{}}
var zx=()=>typeof crypto!="undefined"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;
var Ex=(0,fi.createContext)(null);
function Mx({children:e}){let[a,i]=(0,fi.useState)(Gr),[t,o]=(0,fi.useState)(!1),c=(0,fi.useCallback)(()=>{i(Lx()),o(!0)},[]);(0,fi.useEffect)(()=>{c()},[c]);let p=(0,fi.useRef)(a);p.current=a;let u=(0,fi.useCallback)(g=>{let b=g(p.current);p.current=b,i(b),kT(b)},[]),v={state:a,ready:t,setProfile(g,m){let b=new Date().toISOString();u(f=>{var h,y;return{...f,profile:{displayName:g,startLevel:m,createdAt:(y=(h=f.profile)==null?void 0:h.createdAt)!=null?y:b}}})},recordLesson(g,m){let b={...g,completedAt:new Date().toISOString()},f=null;u(h=>{var R;let y=h.grammar[m],k=Math.max((R=y==null?void 0:y.bestScore)!=null?R:0,g.grammar);f={...y,stepId:m,status:(y==null?void 0:y.status)==="mastered"?"mastered":"learning",bestScore:k};let _=`${g.lessonKey}@${g.level}`,x=h.results[_],N=x?{...b,comprehension:Math.max(x.comprehension,g.comprehension),grammar:Math.max(x.grammar,g.grammar)}:b;return{...h,results:{...h.results,[_]:N},grammar:{...h.grammar,[m]:f}}})},recordGrammarAnswers(g,m,b){if(!m.length)return;let f=null;u(h=>{var N,R,P;let y=h.grammar[g],k=[...(N=y==null?void 0:y.answers)!=null?N:[],...m.map(z=>b?{ok:z,p:1}:{ok:z})].slice(-Ix),_={stepId:g,status:(R=y==null?void 0:y.status)!=null?R:"learning",bestScore:(P=y==null?void 0:y.bestScore)!=null?P:0,answers:k},x=Tt({...h,grammar:{...h.grammar,[g]:_}},g);return f={..._,status:(y==null?void 0:y.status)==="mastered"||x>=fo?"mastered":"learning",bestScore:Math.max(_.bestScore,x)},{...h,grammar:{...h.grammar,[g]:f}}})},addMistake(g){let m={...g,id:zx(),createdAt:new Date().toISOString()};u(b=>({...b,mistakes:[m,...b.mistakes].slice(0,500)}))},removeMistake(g){u(m=>({...m,mistakes:m.mistakes.filter(b=>b.id!==g)}))},addNote(g,m){let b={id:zx(),stepId:g,text:m,createdAt:new Date().toISOString()};u(f=>({...f,notes:[b,...f.notes]}))},removeNote(g){u(m=>({...m,notes:m.notes.filter(b=>b.id!==g)}))},addCard(g,m,b={}){if(a.cards[g])return!1;let f=Js(g,m,b);return u(h=>h.cards[g]?h:{...h,cards:{...h.cards,[g]:f}}),!0},reviewCard(g,m){let b=a.cards[g];if(!b)return;let f=kv(b,m);u(h=>({...h,cards:{...h.cards,[g]:f}}))},advanceWord(g,m,b,f){var _,x;let h=(_=a.cards[g])!=null?_:f?Js(g,f.en,{...f,stage:0}):void 0;if(!h)return;let y=(x=h.stage)!=null?x:0,k={...kv(h,b?2:0),stage:b&&y===m?Math.min(4,y+1):y};u(N=>({...N,cards:{...N.cards,[g]:k}}))},removeCard(g){u(m=>{let b={...m.cards};return delete b[g],{...m,cards:b}})},enroll(g,m){var f,h;let b={courseId:g,modules:m,startedAt:(h=(f=a.enrollments[g])==null?void 0:f.startedAt)!=null?h:new Date().toISOString()};u(y=>({...y,enrollments:{...y.enrollments,[g]:b}}))},resetCourse(g,m){u(b=>{var k;let f={...b.enrollments};delete f[g];let h=Object.fromEntries(Object.entries(b.results).filter(([_])=>!_.startsWith(`${g}/`))),y=Object.fromEntries(Object.entries((k=b.journeys)!=null?k:{}).filter(([_])=>!m.includes(_)));return{...b,enrollments:f,results:h,journeys:y}})},saveJourney(g){u(m=>({...m,journeys:{...m.journeys,[g.lessonId]:g}}))},addAtlas(g){u(m=>{var b;return{...m,atlas:[g,...((b=m.atlas)!=null?b:[]).filter(f=>f.id!==g.id)]}})},removeAtlas(g){u(m=>{var b;return{...m,atlas:((b=m.atlas)!=null?b:[]).filter(f=>f.id!==g)}})},resetGuest(){try{localStorage.removeItem(Du)}catch{}i(Gr())}};return(0,Rx.jsx)(Ex.Provider,{value:v,children:e})}
function oe(){let e=(0,fi.useContext)(Ex);if(!e)throw new Error("useLearner outside provider");return e}
Xc();
var jx=E(F());
function ae({href:e,children:a,onClick:i,...t}){return(0,jx.jsx)("a",{href:llAddress(String(e)),"data-href":String(e),...t,onClick:o=>{if(o.metaKey||o.ctrlKey||o.shiftKey)return;i==null||i(o),o.preventDefault(),Kc(String(e))},children:a})}
Xc();
function Ox(){return Jc()}
function Xs(){throw new Yc}
function Wx(){return{push:e=>Kc(e),replace:e=>Kc(e,!0)}}
var Ie=E(F());
function Pe({className:e,size:a,expression:i="neutral"}){var D="#482101",J=Ie.jsx,X=Ie.jsxs,P=function(d,x){return J("path",Object.assign({d:d},x||{}))},C=function(cx,cy,r,f){return J("circle",{cx:cx,cy:cy,r:r,fill:f})},
st=function(w){return{fill:"none",stroke:D,strokeWidth:w,strokeLinecap:"round",strokeLinejoin:"round"}},
LB="M728 301 C754 277 799 271 837 289 C848 294 861 303 863 311 C865 318 857 324 850 319 C811 293 772 295 733 311 C726 314 724 308 728 301 Z",
RBs="M982 307 C988 303 994 308 1002 307 C1032 297 1068 266 1094 268 C1108 269 1122 278 1128 289 Q1130 296 1123 293 C1111 286 1101 281 1087 285 C1052 296 1022 321 997 328 C986 332 980 323 979 316 Q979 310 982 307 Z",
RB="M1128 301 C1102 277 1057 271 1019 289 C1008 294 995 303 993 311 C991 318 999 324 1006 319 C1045 293 1084 295 1123 311 C1130 314 1132 308 1128 301 Z",
LBflat="M730 318 C770 300 820 300 858 312 C866 315 864 326 855 325 C815 316 775 318 738 330 C728 333 724 322 730 318 Z",
open=function(dx,dy,r){return[C(809+dx,419+dy,r||34,D),C(1056+dx,419+dy,r||34,D),J("circle",{cx:823+dx,cy:405+dy,r:8.5,fill:"#fffaf4"}),J("circle",{cx:1070+dx,cy:406+dy,r:8.5,fill:"#fffaf4"})]},
shut=function(x){return P("M"+(x-36)+" 430 Q"+x+" 392 "+(x+36)+" 430",st(15))},
eyes,brows,mouth,lids=null;
if(i==="pleased"){eyes=[shut(809),shut(1056)];brows=[P(LB),P(RB)];mouth=[P("M928 595 V645",st(13)),P("M848 612 Q928 682 1008 612",st(14))]}
else if(i==="wink"){eyes=[C(809,419,34,D),J("circle",{cx:823,cy:405,r:8.5,fill:"#fffaf4"}),shut(1056)];brows=[P(LB),P(RBs)];mouth=[P("M928 595 V645",st(13)),P("M848 619 C864 641 895 650 924 645 C978 649 1020 610 1047 575",st(14)),P("M1034 569 Q1048 567 1057 582",st(9))]}
else if(i==="curious"){eyes=open(4,-14);brows=[P(LB,{transform:"translate(0 -10)"}),P(RB,{transform:"translate(0 -10)"})];mouth=[P("M928 595 V618",st(13)),J("ellipse",{cx:928,cy:642,rx:27,ry:24,fill:D})]}
else if(i==="thinking"){eyes=open(16,-16);brows=[P(LBflat),P(RB,{transform:"translate(0 -14)"})];mouth=[P("M928 595 V636",st(13)),P("M868 644 L992 628",st(14))]}
else if(i==="mean"){eyes=open(0,18,32);lids=[P("M700 330 L882 330 L882 436 L700 408 Z",{fill:"#ef760d"}),P("M974 330 L1156 330 L1156 408 L974 436 Z",{fill:"#ef760d"})];brows=[P("M716 296 L872 338 Q878 352 866 356 L712 316 Q702 304 716 296 Z"),P("M1140 296 L984 338 Q978 352 990 356 L1144 316 Q1154 304 1140 296 Z")];mouth=[P("M928 595 V638",st(13)),P("M858 640 C900 650 966 640 1012 604",st(14)),P("M956 642 L970 684 L988 632 Z",{fill:"#ffffff",stroke:D,strokeWidth:7,strokeLinejoin:"round"})]}
else if(i==="sly"){eyes=open(20,10,31);lids=[P("M700 328 L884 328 L884 414 L700 402 Z",{fill:"#ef760d"}),P("M972 328 L1158 328 L1158 404 L972 412 Z",{fill:"#ef760d"}),P("M716 403 L884 415",st(12)),P("M972 413 L1150 405",st(12))];brows=[P(LBflat,{transform:"translate(0 14)"}),P(RB,{transform:"translate(10 -26) rotate(-6 1060 290)"})];mouth=[P("M928 595 V640",st(13)),P("M852 628 C892 660 968 662 1036 596",st(14)),P("M1024 588 Q1044 582 1054 600",st(9))]}
else{eyes=open(0,0);brows=[P(LB),P(RBs)];mouth=[P("M928 595 V645",st(13)),P("M848 619 C864 641 895 650 924 645 C978 649 1020 610 1047 575",st(14)),P("M1034 569 Q1048 567 1057 582",st(9))]}
return X("svg",{className:e,width:a,height:a,viewBox:"509 -25 840 840",role:"img","aria-label":"LinguaLecta fox",children:[
P("M856 205 C791 107 699 22 652 16 C641 12 634 18 628 31 C583 113 580 238 620 346 L545 438 Q541 443 546 445 Q570 449 588 459 Q558 474 547 494 Q542 499 549 500 C578 506 591 519 612 547 C684 643 799 721 903 753 Q927 761 946 755 C1059 721 1172 642 1244 548 C1264 519 1282 506 1308 500 Q1315 498 1310 492 Q1297 474 1270 459 Q1290 449 1312 445 Q1317 444 1312 437 L1239 346 C1275 238 1279 110 1233 31 C1226 18 1217 12 1207 17 C1157 24 1070 108 1009 205 Q932 192 856 205 Z",{fill:"#ef760d"}),
P("M658 69 Q723 104 787 215 Q718 235 651 285 C630 214 632 134 658 69 Z M1201 69 Q1228 134 1222 202 Q1220 248 1208 285 Q1143 235 1078 215 Q1136 107 1201 69 Z",{fill:"#552702"}),
P("M645 494 C695 505 744 519 789 521 C845 524 895 561 928 583 C961 561 1011 524 1067 521 C1112 519 1164 505 1208 494 C1212 511 1176 573 1131 621 C1069 687 990 743 944 754 Q928 758 913 754 C849 736 774 684 722 626 C681 581 654 532 645 494 Z",{fill:"#fdf1e2"}),
X("g",{fill:D,children:[J("rect",{x:645,y:394,width:60,height:30,rx:8}),J("rect",{x:1151,y:394,width:57,height:30,rx:8}),P("M882 404 Q928 374 975 404 L969 426 Q928 399 887 426 Z"),P("M928 531 C955 531 982 539 984 553 C986 570 956 592 935 598 Q928 601 921 598 C899 592 871 572 870 555 C869 539 899 531 928 531 Z")]}),
X("g",{className:"fox-eyes",children:eyes}),
lids?X("g",{children:lids}):null,
X("g",{className:"fox-brows",fill:D,children:brows}),
X("g",{fill:"none",stroke:D,strokeWidth:20,children:[J("circle",{cx:791,cy:422,r:91}),J("circle",{cx:1065,cy:422,r:91})]}),
X("g",{children:mouth})]})}
function Fx(){let e=Ox();if(e!=="/")return null;return(0,pi.jsx)(LHomeHead,{})}
var Zc;
function Bx(){var i,t;if(typeof window=="undefined"||!("speechSynthesis"in window))return null;let a=window.speechSynthesis.getVoices().filter(o=>o.lang.toLowerCase().startsWith("it"));return(t=(i=a.find(o=>/google|natural|premium|enhanced/i.test(o.name)))!=null?i:a[0])!=null?t:null}
function ju(){return typeof window!="undefined"&&"speechSynthesis"in window}
function xe(e,a=.92,i){if(!ju())return;Zc||(Zc=Bx()),window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="it-IT",Zc&&(t.voice=Zc),t.rate=a,i&&(t.onend=i),window.speechSynthesis.speak(t)}
function RxLong(on,stopCb){let id="rx-player",el=document.getElementById(id);if(!on){el&&el.remove();window.speechSynthesis&&window.speechSynthesis.resume&&0;return}
if(el)el.remove();el=document.createElement("div");el.id=id;el.className="rx-player";el.setAttribute("role","group");el.setAttribute("aria-label","Audio player");
let lab=document.createElement("span");lab.textContent="Listening\u2026";let pb=document.createElement("button");pb.type="button";pb.textContent="Pause";
let sb=document.createElement("button");sb.type="button";sb.textContent="Stop";sb.className="rx-stop";let paused=!1;
pb.onclick=()=>{try{if(paused){window.speechSynthesis.resume();paused=!1;pb.textContent="Pause";lab.textContent="Listening\u2026"}else{window.speechSynthesis.pause();paused=!0;pb.textContent="Resume";lab.textContent="Paused"}}catch(e){}};
sb.onclick=()=>{try{window.speechSynthesis.cancel()}catch(e){}el.remove();stopCb&&stopCb()};
el.append(lab,pb,sb);document.body.appendChild(el)}
function Uo(){ju()&&(window.speechSynthesis.cancel(),RxLong(!1))}
typeof window!="undefined"&&"speechSynthesis"in window&&(window.speechSynthesis.onvoiceschanged=()=>{Zc=Bx()});
var Ou=E(we());
function je(){let[e,a]=(0,Ou.useState)(!1);return(0,Ou.useEffect)(()=>a(ju()),[]),e}
var Zs=E(F());
function Ne({size:e=16}){return(0,Zs.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Zs.jsx)("path",{d:"M11 5 6 9H2v6h4l5 4V5z"}),(0,Zs.jsx)("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),(0,Zs.jsx)("path",{d:"M19 5a10 10 0 0 1 0 14"})]})}
var Ti="creare-mondo",td="adventure/creare-mondo";
/* the course list is in app/catalog.js; the lessons of old courses are in app/courses/ */
var da=LLAPP.catalog,al=e=>!!e.externalHref||e.modules.some(a=>!a.comingSoon);
/* courses that were deleted because there is a new version (28 Dec 2026): old links open the new course, and a finished one still counts */
var LLMOVED={"crispr":{to:"crispr1",n:8},"era-glaciale":{to:"animali-glaciali",n:5}};
function llNewPage(id){let c=et(LLMOVED[id]?LLMOVED[id].to:id);return c&&c.externalHref||""}
function et(e){return da.find(a=>a.id===e)}
function nd(e,a){var i;return(i=et(e))==null?void 0:i.modules.find(t=>t.id===a)}
function il(e){return[e.journeyA1,e.journey].filter(a=>!!a)}
function Mv(e,a){let i=e.versions.find(n=>n.level===a);if(i)return i;let t=pt.indexOf(a);return[...e.versions].sort((n,r)=>Math.abs(pt.indexOf(n.level)-t)-Math.abs(pt.indexOf(r.level)-t)||pt.indexOf(n.level)-pt.indexOf(r.level))[0]}
function ht(e){return e.blocks.flatMap(a=>a.type==="more"?[a,...a.blocks]:[a])}
var eo=[{key:"hook",label:"Curiosit\xE0"},{key:"part1",label:"Storia 1"},{key:"part2",label:"Storia 2"},{key:"practice1",label:"Pattern"},{key:"part3",label:"Storia 3"},{key:"yours",label:"Esercizi"},{key:"fact",label:"Per l'Atlante"},{key:"practice2",label:"Ripasso"}];
var z_="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0100-\u017E",Z3=new RegExp(`(a\\.C\\.|d\\.C\\.)|([${z_}]+['\u2019]?)(~[a-z0-9]+)?|([{}])|([^${z_}{}]+)`,"g");
function ir(e){var t;let a=[],i=!1;for(let o of e.matchAll(Z3))if(o[1])a.push({kind:"word",text:o[1],key:o[1].toLowerCase(),target:i});else if(o[2]){let n=o[2].replace("\u2019","'"),r=n.toLowerCase()+((t=o[3])!=null?t:"");a.push({kind:"word",text:n,key:r,target:i})}else o[4]?i=o[4]==="{":o[5]&&a.push({kind:"punct",text:o[5],target:i});return a}
function Ye(e){return e.replace(/[{}]/g,"").replace(/~[a-z0-9]+/g,"")}
var Rv=null;
function eP(){let e=new Map;for(let a of LLAPP.dictionary.L_)for(let i of a.split(`
`)){let t=i.trim();if(!t||t.startsWith("#"))continue;let[o,n,r,s]=t.split("|").map(c=>c.trim()),l=o.toLowerCase(),d=o.replace(/~.*$/,"");e.set(l,{form:d,lemma:n==="="||!n?d:n,en:r,tag:s!=null?s:""})}return e}
function aP(){return LLAPP.dictionary?Rv||(Rv=eP()):new Map}
function Ao(e){var i;let a=aP();return(i=a.get(e))!=null?i:a.get(e.replace(/~[a-z0-9]+$/,""))}
var iP={n:"noun",propn:"proper noun",v:"verb",adj:"adjective",adv:"adverb",art:"article",prep:"preposition","prep+art":"preposition + article",pron:"pronoun",rel:"relative pronoun",refl:"reflexive pronoun",conj:"conjunction",num:"number",interj:"interjection",det:"determiner",poss:"possessive",m:"masculine",f:"feminine",s:"singular",pl:"plural",inf:"infinitive",pres:"present",pp:"past participle",pr:"passato remoto",impf:"imperfect",fut:"future",cond:"conditional",cong:"subjunctive",congimpf:"imperfect subjunctive",imp:"imperative",ger:"gerund",aux:"auxiliary","1s":"1st person sing.","2s":"2nd person sing.","3s":"3rd person sing.","1p":"1st person pl.","2p":"2nd person pl.","3p":"3rd person pl.",comp:"comparative",sup:"superlative",dir:"direct object",ind:"indirect object",part:"particle",impers:"impersonal",pass:"passive"};
function an(e){if(!e)return"";let[a,i]=e.split(":"),t=a.trim().split(/\s+/).map(o=>{var n;return(n=iP[o])!=null?n:o}).join(", ");return i?`${t} (${i.trim()})`:t}
var E_=new Set(["andare","fare","venire","stare","dare","dire","volere","potere","dovere","uscire","sapere"]),P_=new Set([...E_,"essere","avere","tenere","rimanere","piacere","morire","salire","sedere","scegliere","togliere"]);
function M_(e,a){let i=new Set,t=e.map((o,n)=>({t:o,i:n})).filter(o=>o.t.kind==="word");return t.forEach(({t:o,i:n},r)=>{var u,v,g;let s=Ao(o.kind==="word"?o.key:""),l=(u=s==null?void 0:s.tag)!=null?u:"",d=((v=s==null?void 0:s.lemma)!=null?v:"").toLowerCase().replace(/\s*\+.*$/,""),c=/^v pres\b/.test(l),p=!1;switch(a){case"g01":p=/^(art|n)\b/.test(l);break;case"g02":p=/^v\b/.test(l)&&(d==="essere"||d==="avere");break;case"g03":p=c&&/(are|arsi)$/.test(d)&&!P_.has(d);break;case"g04":p=c&&/(ere|ire|ersi|irsi)$/.test(d)&&!P_.has(d);break;case"g05":p=/^adj\b/.test(l);break;case"g06":p=/^prep$/.test(l.trim());break;case"g07":p=/^prep\+art\b/.test(l);break;case"g08":{let m=(g=t[r+1])==null?void 0:g.t,b=m&&m.kind==="word"?m.key:"",f=o.kind==="word"?o.key:"";(f==="c'"&&b==="\xE8"||f==="ci"&&b==="sono")&&(i.add(n),i.add(t[r+1].i));break}case"g09":p=/^poss\b/.test(l);break;case"g10":p=c&&E_.has(d);break}p&&i.add(n)}),i}
function Uu(e){let a=e.trim().match(/^.+?[.!?…](?=\s+[A-ZÀ-Ý«"'(]|$)/s);return a?a[0]:e.trim()}
var qv=["io","tu","lui/lei","noi","voi","loro"],Dv={essere:{exact:!0,ess:!0,pres:"sono,sei,\xE8,siamo,siete,sono",pr:"fui,fosti,fu,fummo,foste,furono",pp:"stato",fut:"sar",cong:"sia,sia,sia,siamo,siate,siano",congimpf:"fossi,fossi,fosse,fossimo,foste,fossero",impf:"ero,eri,era,eravamo,eravate,erano",imp:"sii",impVoi:"siate"},avere:{exact:!0,pres:"ho,hai,ha,abbiamo,avete,hanno",pr:"ebb",pp:"avuto",fut:"avr",cong:"abbia,abbia,abbia,abbiamo,abbiate,abbiano",imp:"abbi",impVoi:"abbiate"},andare:{exact:!0,ess:!0,pres:"vado,vai,va,andiamo,andate,vanno",fut:"andr",imp:"va' (vai)"},fare:{exact:!0,base:"facere",pres:"faccio,fai,fa,facciamo,fate,fanno",pr:"fec",pp:"fatto",fut:"far",imp:"fa' (fai)"},dare:{exact:!0,pres:"do,dai,d\xE0,diamo,date,danno",pr:"diedi,desti,diede,demmo,deste,diedero",fut:"dar",cong:"dia,dia,dia,diamo,diate,diano",congimpf:"dessi,dessi,desse,dessimo,deste,dessero",imp:"da' (dai)"},stare:{exact:!0,ess:!0,pres:"sto,stai,sta,stiamo,state,stanno",pr:"stetti,stesti,stette,stemmo,steste,stettero",fut:"star",cong:"stia,stia,stia,stiamo,stiate,stiano",congimpf:"stessi,stessi,stesse,stessimo,steste,stessero",imp:"sta' (stai)"},dire:{exact:!0,base:"dicere",pres:"dico,dici,dice,diciamo,dite,dicono",pr:"diss",pp:"detto",fut:"dir",imp:"di'",impVoi:"dite"},venire:{ess:!0,pres:"vengo,vieni,viene,veniamo,venite,vengono",pr:"venn",pp:"venuto",fut:"verr"},tenere:{pres:"tengo,tieni,tiene,teniamo,tenete,tengono",pr:"tenn",fut:"terr"},volere:{pres:"voglio,vuoi,vuole,vogliamo,volete,vogliono",pr:"voll",fut:"vorr"},potere:{exact:!0,pres:"posso,puoi,pu\xF2,possiamo,potete,possono",fut:"potr"},dovere:{exact:!0,pres:"devo,devi,deve,dobbiamo,dovete,devono",fut:"dovr",cong:"debba,debba,debba,dobbiamo,dobbiate,debbano"},sapere:{exact:!0,pres:"so,sai,sa,sappiamo,sapete,sanno",pr:"sepp",fut:"sapr",cong:"sappia,sappia,sappia,sappiamo,sappiate,sappiano",imp:"sappi",impVoi:"sappiate"},uscire:{ess:!0,pres:"esco,esci,esce,usciamo,uscite,escono"},rimanere:{ess:!0,pres:"rimango,rimani,rimane,rimaniamo,rimanete,rimangono",pr:"rimas",pp:"rimasto",fut:"rimarr"},porre:{base:"ponere",pres:"pongo,poni,pone,poniamo,ponete,pongono",pr:"pos",pp:"posto",fut:"porr"},durre:{base:"ducere",pr:"duss",pp:"dotto",fut:"durr"},trarre:{base:"traere",pres:"traggo,trai,trae,traiamo,traete,traggono",pr:"trass",pp:"tratto",fut:"trarr"},mettere:{pr:"mis",pp:"messo"},prendere:{pr:"pres",pp:"preso"},scrivere:{pr:"scriss",pp:"scritto"},vedere:{pr:"vid",pp:"visto",fut:"vedr"},vivere:{pr:"viss",pp:"vissuto",fut:"vivr"},nascere:{ess:!0,pr:"nacqu",pp:"nato"},morire:{ess:!0,pres:"muoio,muori,muore,moriamo,morite,muoiono",pp:"morto"},piacere:{ess:!0,pres:"piaccio,piaci,piace,piacciamo,piacete,piacciono",pr:"piacqu"},conoscere:{pr:"conobb"},crescere:{ess:!0,pr:"crebb"},cadere:{ess:!0,pr:"cadd",fut:"cadr"},chiedere:{pr:"chies",pp:"chiesto"},chiudere:{pr:"chius",pp:"chiuso"},cludere:{pr:"clus",pp:"cluso"},vincere:{pr:"vins",pp:"vinto"},correre:{pr:"cors",pp:"corso"},cidere:{pr:"cis",pp:"ciso"},pingere:{pr:"pins",pp:"pinto"},fingere:{pr:"fins",pp:"finto"},struggere:{pr:"struss",pp:"strutto"},leggere:{pr:"less",pp:"letto"},giungere:{pr:"giuns",pp:"giunto"},vadere:{pr:"vas",pp:"vaso"},nascondere:{pr:"nascos",pp:"nascosto"},fendere:{pr:"fes",pp:"feso"},perdere:{pr:"pers",pp:"perso"},piangere:{pr:"pians",pp:"pianto"},porgere:{pr:"pors",pp:"porto"},teggere:{pr:"tess",pp:"tetto"},spondere:{pr:"spos",pp:"sposto"},scegliere:{pres:"scelgo,scegli,sceglie,scegliamo,scegliete,scelgono",pr:"scels",pp:"scelto"},togliere:{pres:"tolgo,togli,toglie,togliamo,togliete,tolgono",pr:"tols",pp:"tolto"},figgere:{pr:"fiss",pp:"fitto"},sedere:{pres:"siedo,siedi,siede,sediamo,sedete,siedono"},volgere:{pr:"vols",pp:"volto"},pendere:{pr:"pes",pp:"peso"},arrendere:{pr:"arres",pp:"arreso"},discutere:{pr:"discuss",pp:"discusso"},tendere:{pr:"tes",pp:"teso"},piovere:{pr:"piovv",impersonal:!0},godere:{fut:"godr"},aprire:{pp:"aperto"},coprire:{pp:"coperto"},offrire:{pp:"offerto"},salire:{ess:!0,pres:"salgo,sali,sale,saliamo,salite,salgono"},riempire:{pres:"riempio,riempi,riempie,riempiamo,riempite,riempiono",ger:"riempiendo"},rispondere:{pr:"rispos",pp:"risposto"},esistere:{ess:!0,pp:"esistito"},rendere:{pr:"res",pp:"reso"},parire:{ess:!0,pres:"paio,pari,pare,pariamo,parite,paiono",pr:"parv",pp:"parso"},sparire:{ess:!0},sumere:{pr:"suns",pp:"sunto"},seppellire:{pp:"sepolto"},bere:{exact:!0,base:"bevere",pr:"bevv",fut:"berr"}},tP=new Set("capire finire costruire preferire suggerire definire unire bandire fallire inserire seppellire tradire colpire impedire pulire guarire spedire sparire stabilire ubbidire obbedire garantire restituire diminuire distribuire istruire gestire agire reagire ferire fornire abolire punire arricchire scolpire rapire sostituire contribuire attribuire custodire favorire proibire riunire chiarire trasferire".split(" ")),oP=new Set("andare venire arrivare partire tornare ritornare nascere morire diventare restare rimanere stare essere uscire riuscire entrare crescere cadere succedere accadere avvenire piacere sembrare durare apparire scomparire sparire fuggire sfuggire affondare costare bastare giungere sorgere esplodere scoppiare divenire esistere crollare precipitare salire appartenere dipendere mancare emergere".split(" "));
function nP(e){if(Dv[e])return{key:e,irr:Dv[e],prefix:""};let a=null;for(let[i,t]of Object.entries(Dv))t.exact||e.endsWith(i)&&e!==i&&(!a||i.length>a.key.length)&&(a={key:i,irr:t,prefix:e.slice(0,e.length-i.length)});return a}
function Qu(e,a,i){if(i==="are"&&/^[ei]/.test(a)){if(/[cg]$/.test(e))return e+"h"+a;if(/[cg]i$/.test(e))return a.startsWith("e")?e.slice(0,-1)+a:e+a.slice(1);if(/i$/.test(e)&&a.startsWith("i"))return e+a.slice(1)}return e+a}
var si=e=>e.split(",").map(a=>a.trim());
function ao(e){var xi,Ot,X;let a=e.toLowerCase().replace(/\s*\+.*$/,"").trim();a==="andarsene"&&(a="andare");let i=!1,t=a,o=a.match(/^(.*)(ar|er|ir|rr)si$/);if(o&&(i=!0,t=o[1]+o[2]+"e"),!/(are|ere|ire|rre)$/.test(t))return null;let n=nP(t),r=(xi=n==null?void 0:n.irr)!=null?xi:{},s=(Ot=n==null?void 0:n.prefix)!=null?Ot:"",l=J=>n&&!r.exact?s+J:J,d=r.base?l(r.base):t,c=d.endsWith("are")?"are":d.endsWith("ire")?"ire":"ere",p=d.slice(0,-3),u=c==="ire"&&(tP.has(t)||!!r.isc),v=c==="are"?"a":c==="ere"?"e":"i",g;r.pres?(g=si(r.pres).map(l),t==="riuscire"&&(g=si("riesco,riesci,riesce,riusciamo,riuscite,riescono"))):c==="are"?g=["o","i","a","iamo","ate","ano"].map(J=>Qu(p,J,c)):u?g=[p+"isco",p+"isci",p+"isce",p+"iamo",p+"ite",p+"iscono"]:g=["o","i","e","iamo",c==="ere"?"ete":"ite","ono"].map(J=>J==="iamo"&&p.endsWith("i")?p+"amo":p+J),r.base==="ducere"&&!r.pres&&(g=["o","i","e","iamo","ete","ono"].map(J=>p+J));let m=r.impf?si(r.impf):["vo","vi","va","vamo","vate","vano"].map(J=>p+v+J),b;r.fut?b=l(r.fut):c==="are"?b=Qu(p,"er","are"):b=d.slice(0,-1),t==="morire"&&(b="morir");let f=["\xF2","ai","\xE0","emo","ete","anno"].map(J=>b+J),h=["ei","esti","ebbe","emmo","este","ebbero"].map(J=>b+J),y=c==="are"?["ai","asti","\xF2","ammo","aste","arono"].map(J=>p+J):c==="ere"?["ei","esti","\xE9","emmo","este","erono"].map(J=>p+J):["ii","isti","\xEC","immo","iste","irono"].map(J=>p+J),k=y;if(c==="ere"&&!r.pr&&!/t$/.test(p)&&(k=[y[0]+` (${p}etti)`,y[1],y[2]+` (${p}ette)`,y[3],y[4],y[5]+` (${p}ettero)`]),r.pr)if(r.pr.includes(","))k=si(r.pr).map(l);else{let J=l(r.pr);k=[J+"i",y[1],J+"e",y[3],y[4],J+"ero"]}c==="ere"&&!r.pr&&/t$/.test(p);let _;r.pp?_=l(r.pp):_=p+(c==="are"?"ato":c==="ere"?"uto":"ito"),/scere$/.test(d)&&!r.pp&&(_=p+"iuto"),/cere$/.test(d)&&!/scere$/.test(d)&&!r.pp&&(_=p+"iuto"),d.endsWith("ducere")&&(_=l("dotto")),t.endsWith("vincere")&&(_=l("vinto"));let x=r.ger?l(r.ger):t==="essere"?"essendo":p+(c==="are"?"ando":"endo"),N;if(r.cong)N=si(r.cong).map(l);else if(c==="are"&&t!=="andare")N=["i","i","i","iamo","iate","ino"].map(J=>Qu(p,J,c));else{let J=g[0].replace(/o$/,""),Sa=g[3];N=[J+"a",J+"a",J+"a",Sa,Sa.replace(/iamo$/,"iate"),J+"ano"]}let R=r.congimpf?si(r.congimpf):["ssi","ssi","sse","ssimo","ste","ssero"].map(J=>p+v+J),P=i||oP.has(t)||!!r.ess,z=P?"essere":"avere",H=["mi","ti","si","ci","vi","si"],V=J=>i?J.map((Sa,tt)=>`${H[tt]} ${Sa}`):J,q=_.slice(0,-1),S=J=>P?J<3?`${q}o/a`:`${q}i/e`:_,C={pres:si(z==="essere"?"sono,sei,\xE8,siamo,siete,sono":"ho,hai,ha,abbiamo,avete,hanno"),impf:si(z==="essere"?"ero,eri,era,eravamo,eravate,erano":"avevo,avevi,aveva,avevamo,avevate,avevano"),cond:si(z==="essere"?"sarei,saresti,sarebbe,saremmo,sareste,sarebbero":"avrei,avresti,avrebbe,avremmo,avreste,avrebbero"),cong:si(z==="essere"?"sia,sia,sia,siamo,siate,siano":"abbia,abbia,abbia,abbiamo,abbiate,abbiano"),congimpf:si(z==="essere"?"fossi,fossi,fosse,fossimo,foste,fossero":"avessi,avessi,avesse,avessimo,aveste,avessero"),fut:si(z==="essere"?"sar\xF2,sarai,sar\xE0,saremo,sarete,saranno":"avr\xF2,avrai,avr\xE0,avremo,avrete,avranno")},O=J=>V(J.map((Sa,tt)=>`${Sa} ${S(tt)}`)),K=[{mood:"Indicativo",name:"Presente",en:"present",forms:V(g)},{mood:"Indicativo",name:"Passato prossimo",en:"present perfect",forms:O(C.pres)},{mood:"Indicativo",name:"Imperfetto",en:"imperfect",forms:V(m)},{mood:"Indicativo",name:"Trapassato prossimo",en:"pluperfect",forms:O(C.impf)},{mood:"Indicativo",name:"Passato remoto",en:"historic past",forms:V(k)},{mood:"Indicativo",name:"Futuro semplice",en:"future",forms:V(f)},{mood:"Indicativo",name:"Futuro anteriore",en:"future perfect",forms:O(C.fut)},{mood:"Condizionale",name:"Presente",en:"conditional",forms:V(h)},{mood:"Condizionale",name:"Passato",en:"past conditional",forms:O(C.cond)},{mood:"Congiuntivo",name:"Presente",en:"present subjunctive",forms:V(N)},{mood:"Congiuntivo",name:"Passato",en:"past subjunctive",forms:O(C.cong)},{mood:"Congiuntivo",name:"Imperfetto",en:"imperfect subjunctive",forms:V(R)},{mood:"Congiuntivo",name:"Trapassato",en:"pluperfect subjunctive",forms:O(C.congimpf)}],me=r.imp?r.imp:c==="are"?Qu(p,"a",c):g[1];r.imp&&!r.exact&&(me=l(r.imp));let Ee=(X=r.impVoi)!=null?X:g[4],pa=g[3],Pa=N[2];i&&(me=me+"ti",pa=pa+"ci",Ee=Ee+"vi",Pa="si "+Pa);let ui=[{person:"tu",form:me},{person:"Lei",form:Pa},{person:"noi",form:pa},{person:"voi",form:Ee}],bt=i?t.slice(0,-1)+"si":t,yt=!!r.impersonal;return{infinitive:bt,reflexive:i,aux:z,gerund:i?x+"si":x,pastParticiple:_,impersonal:yt,tenses:K,imperative:ui}}
var D_=120,rP=new Set("sono sei \xE8 siamo siete ho hai ha abbiamo avete hanno posso puoi pu\xF2 possiamo potete possono devo devi deve dobbiamo dovete devono voglio vuoi vuole vogliamo volete vogliono faccio fai fa facciamo fate fanno chiamo chiami chiama sto stai sta stiamo state stanno vado vai va andiamo andate vanno".split(" ")),sP=/(?:^|[^\p{L}'’])(?:io|tu|lui|lei|noi|voi|loro|(?:il|lo|la|l['’]|i|gli|le|un|uno|una|un['’])\s*(?:\p{L}+\s+){0,2}\p{L}+|(?<=[\p{L},]\s)\p{Lu}\p{L}+)\s*$/u,R_=e=>sP.test(e),q_=/(?:^|[^\p{L}'’])(?:l['’])?(sono|sei|è|siamo|siete|ho|hai|ha|abbiamo|avete|hanno)\s+$/iu,j_=/(?:^|[^\p{L}'’])(il|lo|la|l['’]|i|gli|le|un|uno|una|un['’]|del|dello|della|dei|degli|delle|nel|nella|al|alla|sua|suo|mia|mio|tua|tuo|questa|questo|quella|quello|ogni)\s*$/iu;
var jv=(e,a)=>/^\p{Lu}/u.test(a)?e.charAt(0).toUpperCase()+e.slice(1):e;
function lP(e){return e.sentences?e.sentences:e.parts.flatMap(a=>ht(a).flatMap(i=>i.type==="p"?i.sentences:[])).filter(a=>!a.bridge)}
function cP(e){return new RegExp(e.source,e.flags.replace(/[gd]/g,"")+"g")}
function dP(e,a){var n,r;let i=Ye(a),t=[];for(let s of i.matchAll(cP(e.detect))){let[l,d]=[(n=s.index)!=null?n:0,((r=s.index)!=null?r:0)+s[0].length];for(;l<d&&/\s/.test(i[l]);)l++;for(;d>l&&/\s/.test(i[d-1]);)d--;e.verbs&&(j_.test(i.slice(0,l))||q_.test(i.slice(0,l)))||d>l&&t.push([l,d])}if(!t.length)return null;let o=i;for(let[s,l]of t.sort((d,c)=>c[0]-d[0]))o=`${o.slice(0,s)}{${o.slice(s,l)}}${o.slice(l)}`;return o}
function Yu(e,a){var t;let i=[];for(let o of lP(e)){if(Ye(o.it).length>D_||(t=a.skip)!=null&&t.test(Ye(o.it)))continue;let n=dP(a,o.it);n&&i.push({s:o,it:n})}return i}
var Ov=e=>e.includes("/")?[e.replace(/([oi])\/([ae])$/,"$1"),e.replace(/(\p{L})([oi])\/([ae])$/u,"$1$3")]:[e];
function pP(e,a){var o,n,r,s;let i=Ye(a);if(i.length>D_||i.includes("___"))return null;let t=(l,d)=>i.slice(0,l)+"___"+i.slice(l+d);for(let l of(o=e.gaps)!=null?o:[]){let d=new RegExp(l.re.source,l.re.flags.replace(/[gd]/g,"")+"d").exec(i),c=d&&d.indices[1];if(!d||!c)continue;let p=d[1],u=l.choices(p).filter(v=>v.toLowerCase()!==p.toLowerCase());if(u.length)return{sentence:t(c[0],p.length),answer:p,choices:[p,...u.slice(0,2).map(v=>jv(v,p))]}}for(let l of(n=e.sets)!=null?n:[]){let d=He(...l).exec(i);if(!d||l.some(u=>rP.has(u.toLowerCase()))&&!R_(i.slice(0,d.index)))continue;let c=d[1],p=l.filter(u=>u.toLowerCase()!==c.toLowerCase()).slice(0,2);if(p.length)return{sentence:t(d.index,c.length),answer:c,choices:[c,...p.map(u=>jv(u,c))]}}if(e.verbs)for(let l of e.verbs.list){let d=(s=(r=ao(l))==null?void 0:r.tenses.find(m=>m.mood===e.verbs.tense[0]&&m.name===e.verbs.tense[1]))==null?void 0:s.forms;if(!d)continue;let c=d.flatMap(Ov),p=He(...c).exec(i);if(!p||j_.test(i.slice(0,p.index))||q_.test(i.slice(0,p.index))||!R_(i.slice(0,p.index)))continue;let u=p[1],v=u.toLowerCase(),g=[];for(let m of[2,5,0,3,1,4]){let b=Ov(d[m])[0];if(b!==v&&!Ov(d[m]).includes(v)&&!g.includes(b)&&g.push(b),g.length===2)break}return{sentence:t(p.index,u.length),answer:u,choices:[u,...g.map(m=>jv(m,u))]}}return null}
function Wv(e){return e.bank.trim().split(`
`).filter(a=>a.trim()).map((a,i)=>{let[t="",o="",n="",r="",s=""]=a.split("|").map(c=>c.trim()),l=o.split(" / ").map(c=>c.trim()),d=n?n.split(";").map(c=>c.trim()):[];return{id:`p:${e.id}:${i}`,type:d.length?"choice":"fill",source:"grammar",prompt:t,en:r||void 0,options:d.length?[l[0],...d]:void 0,answer:l[0],alt:l.slice(1),explain:s||void 0,stepId:e.id}})}
function uP(e){let a=e.indexOf("|");if(a<0)return{it:e};let b=e.indexOf("|",a+1);return b<0?{left:e.slice(0,a),it:e.slice(a+1)}:{left:e.slice(0,a),it:e.slice(a+1,b),en:e.slice(b+1)}}
var PPN={p01:1,p02:1,p03:1,p04:1,p05:1,p06:1,p07:1,p08:1,p62:1,p09:1,p61:1,p10:1,p11:1,p12:1,p13:1,p14:1,p15:1,p16:1,p17:1,p18:1,p72:1,p19:1,p21:1,p22:1,p23:1,p73:2,p24:1,p25:1,p71:1,p26:1,p27:1,p70:2,p74:1,p28:1,p63:1,p65:1,p66:1,p67:1,p68:1,p69:1,p29:1,p64:1,p75:1,p76:1,p77:1,p78:1,p79:1,p80:1,p30:1,p31:1,p32:1,p33:1,p34:1,p35:1,p36:1,p37:1,p38:1,p39:1,p40:1,p41:1,p42:1,p43:1,p44:1,p45:1,p46:1,p47:1,p48:1,p49:1,p50:1,p51:1,p52:1,p53:1,p54:1,p55:1,p56:1,p57:1,p58:1,p59:1,p60:1};
function pPn(e){let r=e.table?e.table.length:1;return Math.max(1,Math.min(PPN[e.id]||2,r))}
var SUBS=l=>$n.filter(p=>p.level===l).flatMap(p=>Array.from({length:pPn(p)},(_,k)=>({id:p.id,part:k})));
function Fv(e,a,k=0){let n=pPn(e),i={tab:"Pattern",part:k,parts:n};if(e.table){let r=e.table,L=r.length;i.columns=r.slice(Math.floor(k*L/n),Math.floor((k+1)*L/n)).map(([o,...q])=>({head:o,rows:q.map(uP)}))}e.formula&&k===0&&(i.formula=e.formula.map(([o,q])=>({it:o,label:q})));e.expl&&k===0&&(i.text=e.expl);let t=(a!=null?a:e.examples).slice(0,3);return t.length&&(i.examples=t),{stepId:e.id,title:e.it,titleEn:e.en,part:k,parts:n,slides:[i]}}
function RxLead(b,j){try{var t=b.turns.slice();var f=t[0].fox;var ti=j&&j.title,te=j&&j.titleEn;if(ti&&te&&!/^pat-/.test(String(ti))){t[0]=Object.assign({},t[0],{fox:{it:"Dopo \u00ab"+ti+"\u00bb, due chiacchiere! "+f.it,en:"After \""+te+"\", a quick chat! "+f.en}})}return Object.assign({},b,{id:b.id+":"+(j&&j.lessonKey||""),turns:t})}catch(e){return b}}
function PatParts(){return null}
function LvPartBack({stepId:e,part:a}){var H=ro.createElement,[v,setV]=ro.useState(null),p=Di[e];if(!p||!(a>0))return null;return H(ro.Fragment,null,H("span",{className:"spot-back"},Array.from({length:a},function(_,k){return H("button",{key:k,type:"button",className:"btn sm ghost",onClick:function(){setV(k)}},"\u2190 Part "+(k+1))})),v!=null?H(Sheet,{onClose:function(){setV(null)}},H(mh,{g:Fv(p,void 0,v),noBack:!0})):null)}
function RxPlain(e,i,k,tl){var tag=["grammar:"+i.id],uid=function(s){return"pat-"+i.id+"-"+s+(k?"-"+k:"")},strip=function(s){return Ye(String(s).replace(/[{}]/g,""))},cands=[];
tl.forEach(function(x){cands.push({it:strip(x.s.it),en:x.s.en||""})});(i.examples||[]).forEach(function(x){cands.push({it:strip(x.it),en:x.en||""})});
var gaps=[];cands.forEach(function(c){if(gaps.length>=4)return;var r=null;try{r=pP(i,c.it)}catch(x){}if(r&&!gaps.some(function(g){return g.r.sentence===r.sentence}))gaps.push({r:r,c:c})});
var key=e.id+i.id,h=0;for(var q=0;q<key.length;q++)h=(h*31+key.charCodeAt(q))%997;
var mkGap=function(g,j){return{id:uid("gap"+j),kind:"vocab",mode:"gap",sentence:g.r.sentence,en:g.c.en,answer:g.r.answer,choices:g.r.choices,tags:tag,hint:"",explain:""}};
var out=[];
if(gaps.length){var wantBuild=h%2===1,short=gaps.filter(function(g){return g.c.it.replace(/[.!?]+$/,"").split(/\s+/).length<=8&&g.c.it.replace(/[.!?]+$/,"").split(/\s+/).length>=3});
if(wantBuild&&short.length){var b=short[0],tiles=b.c.it.replace(/[.!?¿¡,;:«»]+/g,"").split(/\s+/).filter(Boolean),ex=b.r.choices.filter(function(c){return c.toLowerCase()!==b.r.answer.toLowerCase()&&tiles.indexOf(c)<0}).slice(0,1);
out.push({id:uid("build"),kind:"build",en:b.c.en,tiles:tiles,extra:ex,tags:tag,hint:"",explain:""});var rest=gaps.filter(function(g){return g!==b});if(rest.length)out.push(mkGap(rest[0],0))}
else{gaps.slice(0,2).forEach(function(g,j){out.push(mkGap(g,j))})}}
else{var rows=Wv(i).filter(function(r){return r.options&&r.prompt.split("___").length===2}).slice(0,2);rows.forEach(function(r,j){out.push({id:uid("gap"+j),kind:"vocab",mode:"gap",sentence:r.prompt.replace(/\s*\([^)]*\)\s*$/,""),en:r.en||"",answer:r.answer,choices:[r.answer].concat(r.options.slice(1,3)),tags:tag,hint:"",explain:""})})}
return out}
function O_(e,a,k=0){let i=Di[a];if(!i)return null;let tl=Yu(e,i).filter(({s})=>Ye(s.it).length<=70).sort((s,l)=>Ye(s.s.it).length-Ye(l.s.it).length),t=tl[k]||tl[0],o=t?[{it:t.it,en:t.s.en}]:[],n=k===0&&RX_PC[e.id+"|"+i.id]?{type:"chat",id:"pat-"+i.id+"-chat",turns:RX_PC[e.id+"|"+i.id].turns,end:RX_PC[e.id+"|"+i.id].end}:null,r=n&&n.turns&&n.turns.length?[{id:n.id,kind:"chat",block:RxLead(n,e),tags:[`grammar:${i.id}`],hint:"",explain:""}]:RxPlain(e,i,k,tl);return{grammar:Fv(i,o,k),exercises:r}}
function W_(e,a){let i=[],t=new Set;for(let o of a)for(let{s:n}of Yu(o,e)){let r=pP(e,n.it);!r||t.has(r.sentence)||(t.add(r.sentence),i.push({id:`s:${e.id}:${o.id}:${n.id}`,type:"choice",source:"grammar",prompt:r.sentence,en:n.en,options:r.choices,answer:r.answer,stepId:e.id}))}return i}
function F_(e){let a=Object.keys(Ku),i=a.find(t=>{var o;return((o=e[t])==null?void 0:o.status)!=="mastered"});return i||[...a].sort((t,o)=>{var n,r,s,l;return((r=(n=e[t])==null?void 0:n.bestScore)!=null?r:0)-((l=(s=e[o])==null?void 0:s.bestScore)!=null?l:0)})[0]}
function $_(e,a){return e.grammarStep!=="auto"?e:{...e,grammarStep:a,grammar:Ku[a]}}
function hP(e,a){return a.trim().split(`
`).filter(i=>i.trim()).map((i,t)=>{let[o,n,r,s,l]=i.split(" | ").map(p=>(p!=null?p:"").trim()),d=n.split(" / ").map(p=>p.trim()),c=r?r.split(";").map(p=>p.trim()):[];return{id:`b:${e}:${t}`,type:c.length?"choice":"fill",source:"grammar",prompt:o,en:s||void 0,options:c.length?[d[0],...c]:void 0,answer:d[0],alt:d.slice(1),explain:l||void 0,stepId:e}})}
var rd=[{label:"Io",person:0,g:"m"},{label:"Tu",person:1,g:"f"},{label:"Marco",person:2,g:"m"},{label:"Anna",person:2,g:"f"},{label:"Noi",person:3,g:"m",pl:!0},{label:"Voi",person:4,g:"m",pl:!0},{label:"I ragazzi",person:5,g:"m",pl:!0},{label:"Le ragazze",person:5,g:"f",pl:!0}];
var $v=(e,a)=>e.replace(/(\w+?)([oi])\/([ae])\b/g,(i,t,o,n)=>t+(a==="m"?o:n)),gP=e=>e.includes("/")?[$v(e,"m"),$v(e,"f")]:[e];
function fP(e,a,i){var o,n;let t=ao(e);return(n=(o=t==null?void 0:t.tenses.find(r=>r.mood===a&&r.name===i))==null?void 0:o.forms)!=null?n:null}
function vP(e){var i;return(i={fare:"facendo",dire:"dicendo",bere:"bevendo"}[e])!=null?i:e.replace(/are$/,"ando").replace(/[ei]re$/,"endo")}
function Mt(e,a,i,t,o,n){let r=[];return o.forEach(([s,l],d)=>{let c=fP(s,a,i);if(c)for(let p of[d%rd.length,(d+3)%rd.length]){let u=rd[p],v=c[u.person],g=$v(v,u.g),m=u.person!==2&&u.person!==5?gP(v):[g];r.push({id:`v:${e}:${s}:${d}:${p}`,type:"fill",source:"grammar",prompt:`${t?`${t} ${/^(Marco|Anna)$/.test(u.label)?u.label:u.label.toLowerCase()}`:u.label} ___ ${l}. (${s})`,answer:g,alt:m.filter(b=>b!==g),explain:`${n}: ${u.label.toLowerCase()} \u2192 ${m.join(" / ")}.`,stepId:e})}}),r}
function bP(e,a){let i=["sto","stai","sta","stiamo","state","stanno"];return a.flatMap(([t,o],n)=>{let r=rd[n%rd.length],s=`${i[r.person]} ${vP(t)}`;return[{id:`v:${e}:${t}:${n}`,type:"fill",source:"grammar",prompt:`In questo momento ${/^(Marco|Anna)$/.test(r.label)?r.label:r.label.toLowerCase()} ___ ${o}. (stare + ${t})`,answer:s,explain:`Stare + gerund: ${s}.`,stepId:e}]})}
var yP={g02:[...Mt("g02","Indicativo","Presente","",[["essere","a casa"],["essere","stanchi oggi"],["essere","in ritardo"]],"Essere, present"),...Mt("g02","Indicativo","Presente","",[["avere","fame"],["avere","un cane"],["avere","molti amici"]],"Avere, present")],g03:Mt("g03","Indicativo","Presente","",[["parlare","italiano"],["mangiare","la pasta"],["abitare","a Napoli"],["cucinare","la cena"],["studiare","la storia"],["ascoltare","la musica"],["comprare","il pane"],["lavorare","in un ristorante"],["cercare","le chiavi"],["pagare","il conto"],["guardare","la televisione"],["aspettare","l'autobus"],["giocare","a calcio"]],"Present of -are verbs"),g04:Mt("g04","Indicativo","Presente","",[["leggere","il men\xF9"],["prendere","un caff\xE8"],["scrivere","una lettera"],["vedere","il mare"],["dormire","fino alle nove"],["partire","domani"],["aprire","la finestra"],["capire","l'italiano"],["finire","il lavoro"],["preferire","la pizza"],["chiudere","la porta"],["sentire","la musica"],["spedire","un pacco"]],"Present of -ere and -ire verbs"),g10:Mt("g10","Indicativo","Presente","",[["andare","al mercato"],["fare","la spesa"],["venire","a cena"],["stare","bene"],["dire","la verit\xE0"],["uscire","stasera"],["bere","un caff\xE8"],["dare","una mano"],["sapere","la risposta"],["rimanere","a casa"],["tenere","il resto"]],"Irregular present"),g44:Mt("g44","Indicativo","Presente","",[["potere","venire domani"],["volere","mangiare una pizza"],["dovere","partire presto"],["potere","pagare con la carta"],["volere","imparare l'italiano"],["dovere","studiare di pi\xF9"],["potere","entrare"]],"Modal verb, present"),g13:Mt("g13","Indicativo","Presente","",[["alzarsi","presto"],["svegliarsi","alle sette"],["lavarsi","le mani"],["vestirsi","in fretta"],["divertirsi","molto"],["riposarsi","dopo pranzo"],["chiamarsi","come il nonno"],["sedersi","vicino alla finestra"]],"Reflexive verb, present"),g46:bP("g46",[["cucinare","la pasta"],["leggere","il giornale"],["dormire","sul divano"],["mangiare","una pizza"],["fare","la spesa"],["scrivere","un messaggio"],["bere","un caff\xE8"],["guardare","un film"],["studiare","la grammatica"],["dire","la verit\xE0"],["aspettare","il treno"],["scrivere","una mail"],["pulire","la cucina"],["giocare","a carte"],["ascoltare","la radio"],["dormire","ancora"],["preparare","la cena"],["leggere","un libro"],["bere","un t\xE8"],["lavorare","da casa"]]),g11:Mt("g11","Indicativo","Passato prossimo","Ieri",[["mangiare","una pizza"],["comprare","il pane"],["vedere","il film"],["fare","la spesa"],["leggere","il libro"],["scrivere","un messaggio"],["prendere","il treno"],["bere","un caff\xE8"],["capire","la lezione"],["aprire","la porta"]],"Passato prossimo with avere"),g12:Mt("g12","Indicativo","Passato prossimo","Ieri",[["andare","al mare"],["tornare","a casa tardi"],["partire","presto"],["arrivare","in ritardo"],["uscire","con gli amici"],["restare","a casa"],["venire","alla festa"],["alzarsi","alle sette"]],"Passato prossimo with essere"),g14:Mt("g14","Indicativo","Imperfetto","Ogni estate",[["abitare","al mare"],["giocare","in strada"],["mangiare","dalla nonna"],["andare","in Puglia"],["fare","colazione al bar"],["essere","felici"],["avere","molto tempo libero"],["leggere","molti fumetti"]],"Imperfetto"),g18:Mt("g18","Indicativo","Futuro semplice","Domani",[["andare","a Roma"],["fare","una torta"],["essere","a casa"],["avere","tempo"],["mangiare","fuori"],["venire","da noi"],["vedere","gli amici"],["partire","presto"]],"Simple future"),g23:Mt("g23","Condizionale","Presente","",[["volere","un caff\xE8, per favore"],["potere","aiutare"],["andare","volentieri in Sicilia"],["prendere","la pasta al pomodoro"],["fare","un viaggio in Italia"],["dovere","studiare di pi\xF9"],["preferire","un tavolo fuori"],["mangiare","volentieri un gelato"],["venire","volentieri con voi"],["avere","bisogno di aiuto"]],"Present conditional")},Ju={...G_,...B_},U_;
for(let[e,a]of[...Object.entries(H_),...Object.entries(V_)])Ju[e]=`${(U_=Ju[e])!=null?U_:""}
${a}`;
function Q_(e){var a;return[...Ju[e]?hP(e,Ju[e]):[],...(a=yP[e])!=null?a:[]]}
function li(e){let a=[...e];for(let i=a.length-1;i>0;i--){let t=Math.floor(Math.random()*(i+1));[a[i],a[t]]=[a[t],a[i]]}return a}
var wP=(e,a,i)=>({id:`g:${a}:${i}`,type:e.kind,source:"grammar",prompt:e.prompt,en:e.en,options:e.options?li(e.options):void 0,answer:e.answer,alt:e.alt,explain:e.explain,stepId:a});
function kP(e){var n;let a=Di[e],i=LLAPP.practice?LLAPP.practice.stories:[],t=new Set;return[...Wv(a),...W_(a,i),...((n=a.legacy)!=null?n:[]).flatMap(r=>Y_(r))].filter(r=>!t.has(r.prompt)&&t.add(r.prompt)).map(r=>({...r,stepId:e,options:r.options?li(r.options):void 0}))}
function Zu(e){return Di[e]?kP(e):Y_(e)}
function Y_(e){var n,r;let a=[...(r=(n=Ku[e])==null?void 0:n.exercises)!=null?r:[]];for(let s of LLAPP.practice?LLAPP.practice.readings:[])s.grammarStep===e&&a.push(...s.grammar.exercises);let i=new Set,t=a.filter(s=>!i.has(s.prompt)&&i.add(s.prompt)).map((s,l)=>wP(s,e,l));return[...Q_(e).map(s=>s.options?{...s,options:li(s.options)}:s).filter(s=>!i.has(s.prompt)&&i.add(s.prompt)),...t]}
var RSN={};
function K_(e,a,i=10){let al=li(Zu(e)),sn=RSN[e]||(RSN[e]=new Set),t=al.filter(s=>!sn.has(s.prompt));t.length<i&&(sn.clear(),t=al);let o=new Map(a.filter(s=>s.stepId===e).map(s=>[s.prompt,s.id])),n=al.filter(s=>o.has(s.prompt)).slice(0,Math.floor(i/2)).map(s=>({...s,mistakeId:o.get(s.prompt)})),r=t.filter(s=>!n.some(l=>l.id===s.id)),u=[...n,...r].slice(0,i);return u.forEach(s=>sn.add(s.prompt)),pqPatItems(u)}
var Rt=e=>{var a;return((a=e.stage)!=null?a:0)>=4};
function _P(e,a=5){let i=e.filter(o=>!Rt(o)),t=i.length?i:e;return[...li(t)].sort((o,n)=>{var r,s;return((r=n.stage)!=null?r:0)-((s=o.stage)!=null?s:0)}).slice(0,a)}
var Br="Creative Commons, source not recorded yet",tm=[{id:"luoghi",title:"Places & Travel",titleIt:"Luoghi e viaggi",blurb:"Cities, coasts and journeys, and the Italian you need on the road.",motif:"road",hue:"lapis",photo:{src:"images/3b520a86cea9.avif",alt:"The colourful houses of Positano climbing a green cliff above the blue sea",position:"center 50%",credit:"Bernard Gagnon, CC BY 4.0, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Positano_(Italy)_03.jpg"},soon:[]},{id:"storia",title:"History",titleIt:"Storia",blurb:"Emperors, artists and ordinary people, from Pompeii to the Renaissance.",motif:"column",hue:"terracotta",photo:{src:"images/475ece5c3673.avif",alt:"The Parthenon on the Acropolis of Athens against a deep blue sky",position:"center 40%",credit:Br},soon:[]},{id:"scienza",title:"Science & Technology",titleIt:"Scienza e tecnologia",blurb:"The discoveries and inventions that are changing how we live.",motif:"flask",hue:"olive",photo:{src:"images/73aef65e5eec.avif",alt:"Two young scientists in lab coats and safety glasses working with a pipette at a laboratory bench",position:"center 40%",credit:Br},soon:[]},{id:"business",title:"Business",titleIt:"Economia e impresa",blurb:"Brands, founders and the stories behind famous products.",motif:"bag",hue:"gold",photo:{src:"images/075d0ac2018a.avif",alt:"A stack of coins on colourful banknotes",position:"center 55%",credit:Br},soon:[]},{id:"cultura",title:"Culture & Cuisine",titleIt:"Cultura e cucina",blurb:"Food, fashion and traditions, and why Italians care so much about them.",motif:"cup",hue:"lapis",photo:{src:"images/c856ce7107e0.avif",alt:"A pizza with tomatoes, olives, basil and cured ham",position:"center 50%",credit:Br},soon:[]},{id:"natura",title:"Nature",titleIt:"Natura",blurb:"Volcanoes, islands, animals and the deep history of our planet.",motif:"leaf",hue:"olive",photo:{src:"images/8831729f0520.avif",alt:"A Tyrannosaurus rex in a forest of ferns and conifers, with mountains behind",position:"center 35%",credit:"AI-generated illustration"},soon:[]},{id:"filosofia",title:"Philosophy & Psychology",titleIt:"Filosofia e psicologia",blurb:"Big questions, from the thinkers of ancient Athens to the science of the mind.",motif:"column",hue:"gold",photo:{src:"images/2c742f916d27.avif",alt:"Raphael's fresco The School of Athens: philosophers talking under a great arched hall",position:"center 40%",credit:"Raphael, The School of Athens, public domain, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"},soon:[]},{id:"miti",title:"Myths & Legends",titleIt:"Miti e leggende",blurb:"Gods, heroes and monsters, from Rome's she-wolf to the legends of every town.",motif:"mask",hue:"terracotta",photo:{src:"images/2014e010c233.avif",alt:"The bronze Capitoline She-wolf feeding the twins Romulus and Remus",position:"center 45%",credit:"Daderot, public domain, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Capitoline_she-wolf_-_Musei_Capitolini_-_Rome,_Italy_-_DSC05797.jpg"},soon:[]},{id:"letteratura",title:"Literature",titleIt:"Letteratura",blurb:"From Dante to Elena Ferrante: the books that shaped Italian and the world.",motif:"book",hue:"gold",soon:[],photo:{src:"images/9d7e5df14dce.avif",alt:"An old book lying open on a wooden table, in warm sepia light",position:"center 50%",credit:Br},classics:["pinocchio"]},{id:"fantasy",title:"Fantasy & Science Fiction",titleIt:"Fantasy e fantascienza",blurb:"Dragons, vampires, zombies and robots: the science and the history behind the stories we love.",motif:"star",hue:"lapis",photo:{src:"images/0be8fb7dc4c4.avif",alt:"A great red-gold dragon resting on a hoard of treasure in a sunlit hall",position:"center 30%",credit:""},soon:[]},{id:"sport",title:"Sports",titleIt:"Sport",blurb:"Football, cycling, Formula 1 and the passions that stop a whole country.",motif:"road",hue:"olive",soon:[],photo:{src:"images/1a91890e368b.avif",alt:"A tennis player in a blue shirt tossing the ball up to serve on a red clay court",position:"center 30%",credit:Br},comingSoon:!0},{id:"geopolitica",title:"Geopolitics",titleIt:"Geopolitica",blurb:"Borders, alliances, energy and the sea: how geography shapes power, and Italy's place in it.",motif:"compass",hue:"terracotta",soon:[],photo:{src:"images/47c2a4d8ff2d.avif",alt:"A politician speaking at a lectern, in front of a glowing red market chart",position:"center 30%",credit:Br},comingSoon:!0}],tr=e=>tm.find(a=>a.id===e),om=e=>[...da.filter(a=>a.topicId===e),...da.filter(a=>{var i;return(i=a.alsoIn)==null?void 0:i.includes(e)})];
var Vv=E(F()),AP={wolf:"M10 40 L14 12 L22 22 L30 22 L38 12 L42 40 L26 46 Z M20 30 h3 M29 30 h3 M24 38 L26 40 L28 38",column:"M12 8 H40 M14 12 H38 M16 12 V40 M22 12 V40 M30 12 V40 M36 12 V40 M12 40 H40 M10 44 H42",laurel:"M26 44 C14 38 10 26 14 12 M26 44 C38 38 42 26 38 12 M14 18 C9 17 8 13 9 11 C12 12 14 14 14 18 M13 26 C8 26 6 22 6 20 C10 20 12 22 13 26 M17 34 C12 35 10 32 9 30 C13 29 15 31 17 34 M38 18 C43 17 44 13 43 11 C40 12 38 14 38 18 M39 26 C44 26 46 22 46 20 C42 20 40 22 39 26 M35 34 C40 35 42 32 43 30 C39 29 37 31 35 34",arch:"M8 44 V22 A18 18 0 0 1 44 22 V44 M16 44 V24 A10 10 0 0 1 36 24 V44 M6 44 H46",coin:"M26 6 A20 20 0 1 0 26.01 6 Z M26 11 A15 15 0 1 0 26.01 11 Z M22 18 C26 16 30 18 30 22 C30 26 27 27 27 30 L30 34 H21 C23 31 22 28 21 26 C19 23 19 20 22 18 Z",amphora:"M20 6 H32 M22 6 V12 C14 16 12 26 16 34 C18 38 22 42 26 46 C30 42 34 38 36 34 C40 26 38 16 30 12 V6 M22 12 C16 12 14 18 18 20 M30 12 C36 12 38 18 34 20 M16 26 H36",helmet:"M10 34 C10 20 18 12 26 12 C34 12 42 20 42 34 H34 V42 H18 V34 Z M18 34 V26 H34 V34 M26 12 C26 8 30 4 38 4 C34 6 32 10 32 14",aqueduct:"M4 14 H48 M4 20 H48 M4 20 V44 M48 20 V44 M8 44 V30 A6 6 0 0 1 20 30 V44 M20 44 V30 A6 6 0 0 1 32 30 V44 M32 44 V30 A6 6 0 0 1 44 30 V44 M2 44 H50",colosseum:"M6 18 C6 12 46 12 46 18 V40 C46 46 6 46 6 40 Z M6 26 C6 32 46 32 46 26 M6 34 C6 40 46 40 46 34 M12 20 V24 M20 21 V25 M28 21 V25 M36 21 V25 M42 20 V24",scroll:"M12 10 H40 C44 10 44 18 40 18 H12 M12 10 C8 10 8 18 12 18 V40 C12 44 20 44 20 40 V38 H44 V40 C44 44 40 44 40 44 H16 M18 24 H36 M18 30 H34",volcano:"M4 44 L20 20 H32 L48 44 Z M20 20 C22 24 30 24 32 20 M24 16 C22 10 26 8 24 4 M30 14 C30 10 34 8 34 4 M18 12 C16 8 18 6 16 2",road:"M20 4 L6 46 M32 4 L46 46 M26 8 V12 M26 18 V24 M26 30 V38 M26 42 V46",dome:"M8 42 H44 M10 42 V36 H42 V42 M12 36 C12 20 20 12 26 12 C32 12 40 20 40 36 M26 12 V6 M23 6 H29 M19 36 C19 24 22 16 26 12 M33 36 C33 24 30 16 26 12",palette:"M26 6 C12 6 4 16 6 28 C8 40 20 46 30 44 C34 43 34 38 30 36 C27 34 29 30 33 30 H40 C46 30 48 24 46 18 C42 10 34 6 26 6 Z M16 18 A3 3 0 1 0 16.01 18 M26 13 A3 3 0 1 0 26.01 13 M36 17 A3 3 0 1 0 36.01 17 M14 30 A3 3 0 1 0 14.01 30",lily:"M26 6 C20 14 20 24 26 30 C32 24 32 14 26 6 Z M26 30 C20 24 10 22 8 30 C12 28 18 30 22 34 M26 30 C32 24 42 22 44 30 C40 28 34 30 30 34 M18 34 H34 M26 34 V46 M20 46 H32",compass:"M26 4 V10 M26 10 A4 4 0 1 0 26.01 10 M24 14 L12 46 M28 14 L40 46 M17 32 Q26 38 35 32",book:"M26 12 C20 8 12 8 6 10 V42 C12 40 20 40 26 44 C32 40 40 40 46 42 V10 C40 8 32 8 26 12 Z M26 12 V44 M11 18 H21 M11 24 H21 M31 18 H41 M31 24 H41",star:"M26 4 L30 20 L46 24 L30 28 L26 46 L22 28 L6 24 L22 20 Z",mask:"M8 10 C18 14 34 14 44 10 C46 26 40 42 26 44 C12 42 6 26 8 10 Z M16 22 C18 20 22 20 24 22 M28 22 C30 20 34 20 36 22 M18 34 Q26 40 34 34",ship:"M6 34 H46 L40 44 H12 Z M26 34 V6 M26 8 L40 28 H26 M26 12 L14 28 H26",dna:"M16 4 C16 18 36 20 36 26 C36 32 16 34 16 48 M36 4 C36 18 16 20 16 26 M16 26 C16 32 36 34 36 48 M19 10 H33 M21 16 H31 M21 36 H31 M19 42 H33",flask:"M20 6 H32 M22 6 V20 L10 42 C9 45 11 46 14 46 H38 C41 46 43 45 42 42 L30 20 V6 M15 34 H37 M20 40 A1.5 1.5 0 1 0 20.01 40 M30 38 A1.5 1.5 0 1 0 30.01 38",leaf:"M10 42 C10 22 22 8 44 8 C44 30 32 42 12 42 Z M10 42 L34 18 M20 32 H28 M26 26 V18",bag:"M10 18 H42 L40 46 H12 Z M18 18 V14 C18 6 34 6 34 14 V18 M18 24 V26 M34 24 V26",snow:"M26 4 V48 M7 15 L45 37 M7 37 L45 15 M22 8 L26 12 L30 8 M22 44 L26 40 L30 44 M8 21 L13 18 L12 13 M44 31 L39 34 L40 39 M8 31 L13 34 L12 39 M44 21 L39 18 L40 13",cup:"M10 18 H38 V30 C38 38 32 42 24 42 C16 42 10 38 10 30 Z M38 22 H42 C46 22 46 30 42 30 H38 M6 46 H42 M18 12 C18 9 21 8 20 4 M26 12 C26 9 29 8 28 4",glasses:"M6 26 H46 M8 26 C8 34 12 38 17 38 C22 38 24 34 24 28 M28 28 C28 34 30 38 35 38 C40 38 44 34 44 26 M24 28 C25 26 27 26 28 28 M6 26 L4 20 M46 26 L48 20",gear:"M26 16 A10 10 0 1 0 26.01 16 M26 22 A4 4 0 1 0 26.01 22 M26 4 V10 M26 42 V48 M4 26 H10 M42 26 H48 M10 10 L14 14 M38 38 L42 42 M42 10 L38 14 M14 38 L10 42",crown:"M6 38 L10 14 L19 26 L26 10 L33 26 L42 14 L46 38 Z M6 44 H46 M26 30 A2 2 0 1 0 26.01 30"};
function on({name:e,className:a}){return(0,Vv.jsx)("svg",{className:a,viewBox:"0 0 52 52",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Vv.jsx)("path",{d:AP[e]})})}
function nm(e,a){let i=e.modules.filter(s=>!s.comingSoon);let t=s=>Object.keys(a.results).some(l=>l.startsWith(`${e.id}/${s}@`)),o=i.filter(s=>t(s.id)).length,n=o>0||i.some(s=>il(s).some(l=>{var d,c,p;return((p=(c=(d=a.journeys)==null?void 0:d[l.id])==null?void 0:c.stage)!=null?p:0)>0}));return{done:o,total:i.length,started:n}}
var rm=E(we());
var TP=new Set("a an and are as at be by for from how i in is it me my of on or the to what who why with about do does we you your can any some course courses learn learning italian il lo la i gli le un una di da del della e che per con su".split(" ")),LP=[["food","cook","cooking","cuisine","recipe","eat","eating","dish","kitchen","cucina","ricetta","mangiare","cibo","pasta","pizza"],["war","battle","army","soldier","military","guerra","battaglia","esercito"],["space","star","planet","astronomy","universe","cosmo","stelle","spazio","telescope"],["money","finance","economy","business","company","brand","soldi","denaro","azienda"],["god","gods","myth","mythology","legend","religion","mito","miti","leggenda"],["rome","roman","romans","roma","romani","empire","impero","caesar","cesare","gladiator","gladiators","gladiatore","gladiatori","colosseum","colosseo"],["greece","greek","greeks","grecia","greci","athens"],["egypt","egyptian","egitto","pharaoh","faraone","pyramid","piramide"],["mind","psychology","brain","psicologia","mente","cervello","behaviour","behavior"],["crime","mafia","criminal","crimine","murder","spy","spionaggio"],["love","sex","romance","amore","sesso","seduction"],["art","painting","painter","arte","pittura","artist","renaissance","rinascimento"],["science","scienza","physics","biology","chemistry","experiment"],["technology","tech","computer","robot","ai","tecnologia","machine","invention","inventions"],["animal","animals","animale","animali","nature","natura","wildlife"],["dinosaur","dinosaurs","dinosauro","dinosauri","fossil"],["volcano","volcanoes","vulcano","vulcani","eruption","vesuvius","vesuvio"],["sport","sports","football","calcio","racing","formula"],["fashion","moda","clothes","style","design"],["philosophy","filosofia","ethics","morality","moral","philosopher"],["death","dead","afterlife","underworld","morte","morti","oltretomba"],["dragon","dragons","drago","draghi"],["cheese","formaggio","formaggi"],["ice cream","gelato"],["history","storia","ancient","historical"],["travel","journey","adventure","explore","exploration","viaggio","avventura","expedition"],["survive","survival","sopravvivere","sopravvivi","island","isola"],["vampire","vampires","vampiro","vampiri"],["witch","witches","strega","streghe","magic","magia"],["health","body","medicine","salute","corpo","organ","organs","organi"],["cold","ice","freddo","ghiaccio","antarctica","antartide","polar"]],zP=e=>e.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();
function Yv(e){if(e.length<=3)return e;for(let a of["ations","ation","ing","ies","es","ed","s"])if(e.length-a.length>=4&&e.endsWith(a))return a==="ies"?e.slice(0,-3)+"y":e.slice(0,-a.length);return e.length>=5&&/[aeio]$/.test(e)?e.slice(0,-1):e}
var Kv=e=>zP(e).split(" ").filter(a=>a&&!TP.has(a)),Jv=new Map,dI;
for(let e of LP){let a=new Set(e.flatMap(i=>Kv(i).map(Yv)));for(let i of a)Jv.set(i,new Set([...(dI=Jv.get(i))!=null?dI:[],...a]))}
function cI(e,a,i=!0){var n;let t=Yv(e),o=0;for(let r of a){let s=Yv(r);if(s===t)return 1;t.length>=4&&(s.startsWith(t)||t.length>=5&&s.includes(t)||s.length>=4&&t.startsWith(s))?o=Math.max(o,.8):i&&((n=Jv.get(t))!=null&&n.has(s))&&(o=Math.max(o,.6))}return o}
var PP=[3,2,1.2,.6],EP=1.5;
function pI(e,a,i=6){let t=[...new Set(Kv(a))];if(t.length===0)return[];let o=e.map(c=>({e:c,f:c.fields.map(Kv)})),n=o.map(({e:c,f:p})=>({e:c,s:t.map(u=>{let v=p.map((g,m)=>cI(u,g,m<2)*PP[m]).filter(g=>g>0).sort((g,m)=>m-g);return v.length?v[0]+.25*(v.length-1):0})})),r=e.length,s=t.map(c=>{let p=o.filter(({f:u})=>u.some(v=>cI(c,v,!1)>0)).length;return p===0?1:Math.max(.25,Math.min(1,Math.log(r/p)/Math.log(r/2)))}),l=s.reduce((c,p)=>c+p,0),d=[];for(let{e:c,s:p}of n){let u=p.filter(m=>m>0).length;if(u===0||t.length>1&&u<Math.ceil(t.length/2))continue;let v=p.reduce((m,b,f)=>m+(b>0?s[f]:0),0)/l,g=p.reduce((m,b,f)=>m+b*s[f],0)/l*(.6+.4*v)*(t.length>1?1.5:1);g>=EP&&d.push({e:c,score:g+(c.ready?.2:0)})}return d.sort((c,p)=>p.score-c.score).slice(0,i)}
var Xa=E(F()),uI=e=>e.split(/: | — /)[0];
function mI({index:e}){let[a,i]=(0,rm.useState)(""),t=(0,rm.useMemo)(()=>pI(e,a),[e,a]),o=a.trim().length>=2;return(0,Xa.jsxs)("div",{className:"course-search",role:"search",children:[(0,Xa.jsxs)("label",{className:"cs-box",children:[(0,Xa.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"cs-icon",children:[(0,Xa.jsx)("circle",{cx:"11",cy:"11",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),(0,Xa.jsx)("path",{d:"M16 16l4.5 4.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),(0,Xa.jsx)("span",{className:"sr-only",children:"Search the courses"}),(0,Xa.jsx)("input",{type:"search",value:a,onChange:n=>i(n.target.value),placeholder:"Search a topic, e.g. gladiators",autoComplete:"off"})]}),o&&(0,Xa.jsx)("div",{className:"cs-results","aria-live":"polite",children:t.length===0?(0,Xa.jsxs)("p",{className:"small muted cs-none",children:["No course about \xAB",a.trim(),"\xBB yet. Try another word, or browse the topics below."]}):(0,Xa.jsx)("ul",{children:t.map(({e:n})=>(0,Xa.jsx)("li",{children:(0,Xa.jsxs)(ae,{href:`/courses/${n.id}`,className:"cs-hit",children:[(0,Xa.jsxs)("span",{className:"cs-title",children:[(0,Xa.jsx)("strong",{children:uI(n.titleIt)})," ",(0,Xa.jsxs)("span",{className:"muted",children:["\xB7 ",uI(n.title)]})]}),(0,Xa.jsxs)("span",{className:"cs-meta small",children:[n.topic,!n.ready&&(0,Xa.jsx)("span",{className:"cs-soon",children:" \xB7 coming soon"})]})]})},n.id))})})]})}
var La=E(F()),MP=da.map(e=>{var i,t,o;let a=[e.topicId,...(i=e.alsoIn)!=null?i:[]].map(tr).filter(n=>n!==void 0);return{id:e.id,titleIt:e.titleIt,title:e.title,tagline:e.tagline,topic:(o=(t=a[0])==null?void 0:t.title)!=null?o:"",ready:al(e),fields:[`${e.titleIt} ${e.title}`,[e.tagline,...a.flatMap(n=>[n.title,n.titleIt])].join(" "),e.modules.flatMap(n=>[n.title,n.titleEn]).join(" "),[e.description,...e.modules.map(n=>n.blurb)].join(" ")]}});
function Xv(){return(0,La.jsx)("div",{className:"wrap lib",children:(0,La.jsxs)("section",{className:"section home-gallery lib-gallery",id:"courses",children:[(0,La.jsx)(mI,{index:MP}),(0,La.jsx)(LLib,{})]})})}
var qi=E(F());
function hI(e){var o;let a=(o=e.journey)!=null?o:e.journeyA1;if(!a)return;let i=n=>!!n&&!!n.src&&!n.placeholder,t=a.images.find(n=>n.id===a.hook.imageId);return i(t)?t:a.images.find(i)}
function ld({href:e,n:a,title:i,titleEn:t,motif:o,hue:n,image:r,status:s,soon:l}){let d=(0,qi.jsxs)(qi.Fragment,{children:[r?(0,qi.jsx)("img",{className:"mt-img",src:r.src,alt:r.alt,loading:"lazy"}):(0,qi.jsx)("span",{className:`mt-drawn hue-${n}`,"aria-hidden":"true",children:(0,qi.jsx)(on,{name:o,className:"mt-motif"})}),s&&(0,qi.jsx)("span",{className:"mt-status",children:s}),(0,qi.jsxs)("span",{className:"mt-text",children:[(0,qi.jsxs)("span",{className:"mt-num",children:["Modulo ",a]}),(0,qi.jsx)("span",{className:"mt-title",children:i}),(0,qi.jsx)("span",{className:"mt-en",children:t})]})]});return e&&!l?(0,qi.jsx)(ae,{href:e,className:"module-tile",children:d}):(0,qi.jsx)("div",{className:"module-tile soon","aria-disabled":"true",children:d})}
var Ke=E(F());
function fI({courseId:e}){let a=et(e),{state:i,ready:t}=oe();if(!t)return(0,Ke.jsx)("div",{className:"wrap section muted",children:"Loading\u2026"});let o=tr(a.topicId),n=a.modules.every(s=>s.comingSoon),r=s=>Object.values(i.results).find(l=>l.lessonKey===`${e}/${s}`);return(0,Ke.jsxs)("div",{className:"wrap",children:[(0,Ke.jsx)("section",{className:"course-hero",children:(0,Ke.jsxs)("div",{children:[(0,Ke.jsxs)("nav",{className:"small muted crumbs","aria-label":"Breadcrumb",children:[(0,Ke.jsx)(ae,{href:"/library#courses",children:"Topic gallery"}),o&&(0,Ke.jsxs)(Ke.Fragment,{children:[" ","\xB7 ",(0,Ke.jsx)(ae,{href:`/topics/${o.id}`,children:o.title})]})]}),(0,Ke.jsx)("h1",{style:{marginBottom:8},children:a.titleIt}),(0,Ke.jsx)("p",{className:"serif",style:{fontSize:"1.25rem",fontStyle:"italic",color:"var(--ink-2)"},children:a.title}),(0,Ke.jsx)("p",{className:"muted",style:{maxWidth:640},children:Uu(a.description)})]})}),n?(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("div",{className:"section-head",style:{marginTop:8},children:(0,Ke.jsxs)("div",{children:[(0,Ke.jsx)("h2",{children:"Modules"}),(0,Ke.jsx)("p",{className:"muted",style:{margin:0},children:"The lessons of this course are being written. Here is what's coming."})]})}),(0,Ke.jsx)("div",{className:"module-grid",style:{marginBottom:48},children:a.modules.map(s=>(0,Ke.jsx)(gI,{m:s,hue:a.hue},s.id))})]}):(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("div",{className:"section-head",style:{marginTop:8},children:(0,Ke.jsx)("div",{children:(0,Ke.jsx)("h2",{children:"Modules"})})}),(0,Ke.jsx)("div",{className:"module-grid",children:a.modules.map(s=>{if(s.comingSoon)return(0,Ke.jsx)(gI,{m:s,hue:a.hue},s.id);let l=r(s.id),c=il(s).map(p=>{var u;return(u=i.journeys)==null?void 0:u[p.id]}).find(p=>p&&p.stage>0);return(0,Ke.jsx)(ld,{href:`/courses/${e}/${s.id}`,n:s.n,title:s.title,titleEn:s.titleEn,motif:s.motif,hue:a.hue,image:hI(s),status:(0,Ke.jsx)("span",{className:`status ${l?"done":"todo"}`,children:l?`Done \xB7 ${l.grammar}%`:c&&c.stage>0?`In progress \xB7 ${c.stage+1}/8`:"Not started"})},s.id)})})]})]})}
function gI({m:e,hue:a}){return(0,Ke.jsx)(ld,{n:e.n,title:e.title,titleEn:e.titleEn,motif:e.motif,hue:a,soon:!0,status:(0,Ke.jsx)("span",{className:"status soon-badge",children:"Coming soon"})})}
var I=E(F()),zo=800,sn=500,GP="images/4512ae85defd.webp",BP={continente:"images/7652c38606c8.webp",arcipelago:"images/866863ad52f0.webp",frastagliate:"images/be62b9260822.webp"},$m={monti:{src:"images/456df7fdd324.webp",w:303,h:188,size:78},cime:{src:"images/9c052ca3b7d0.webp",w:675,h:160,size:140},vulcano:{src:"images/8706f07671b0.webp",w:222,h:197,size:62},foresta:{src:"images/21a347611357.webp",w:283,h:196,size:66},selva:{src:"images/a829e41bf5c4.webp",w:418,h:240,size:96},lago:{src:"images/40be3ce52ad6.webp",w:246,h:132,size:66},fiume:{src:"images/e0f809511e49.webp",w:375,h:232,size:92},palude:{src:"images/37b9700386ad.webp",w:204,h:137,size:56},deserto:{src:"images/dc4a6c5390ff.webp",w:284,h:156,size:76},prato:{src:"images/a3d4d391afd6.webp",w:294,h:148,size:70},isola:{src:"images/f837095e5ed3.webp",w:136,h:82,size:54},grotta:{src:"images/0ec0922a36e9.webp",w:251,h:173,size:58},albero:{src:"images/b127bb0ec6d0.webp",w:270,h:227,size:60},funghi:{src:"images/2728f87d6e8e.webp",w:193,h:145,size:50},cristalli:{src:"images/e12464784c88.webp",w:180,h:153,size:46},portale:{src:"images/5bb5550bd952.webp",w:197,h:148,size:48},cerchio:{src:"images/d594f3daecee.webp",w:211,h:148,size:54},rovine:{src:"images/e159bb2666fc.webp",w:326,h:313,size:58},ossa:{src:"images/a3d5be0ba0e2.webp",w:255,h:163,size:58},citta:{src:"images/b81240e0a48c.webp",w:441,h:312,size:84},villaggio:{src:"images/23525813457e.webp",w:327,h:263,size:62},porto:{src:"images/f88962e4136e.webp",w:423,h:313,size:76},castello:{src:"images/974861106c10.webp",w:374,h:314,size:72},torre:{src:"images/70adc130866a.webp",w:242,h:298,size:44},fortezza:{src:"images/1b8bf0ffb8cb.webp",w:390,h:331,size:76},osservatorio:{src:"images/2aaa7ac71bf5.webp",w:389,h:296,size:62},nave:{src:"images/0203a82d87e6.webp",w:326,h:316,size:58},barca:{src:"images/cf778a37bd4b.webp",w:245,h:223,size:44}},HP={ghiacciaio:"cime",tempio:"osservatorio"};
var re="#2f261d";
var to=E(we()),LI=E(uu());
var ci=E(we());
var ei=E(we());
var zI=E(we()),oo=E(F());
function ba({open:e,onClick:a,label:i="Show the English translation"}){return(0,oo.jsx)("button",{type:"button",className:"en-toggle","aria-pressed":e,"aria-label":i,onClick:a,children:"EN"})}
function PI({en:e,children:a,as:i="div",className:t="",enClassName:o="en-reveal"}){let[n,r]=(0,zI.useState)(!1);return(0,oo.jsxs)(oo.Fragment,{children:[(0,oo.jsxs)(i,{className:t,children:[a,e&&(0,oo.jsxs)(oo.Fragment,{children:[" ",(0,oo.jsx)(ba,{open:n,onClick:()=>r(!n)})]})]}),e&&n&&(0,oo.jsx)("span",{className:o,children:e})]})}
var T=E(F());
var rb=E(F());
function sb({params:e}){let to=llNewPage(e.courseId);if(to){location.replace(to);return null}let a=et(e.courseId);if(!a)return(0,rb.jsx)(Eb,{});a.modules.some(m=>m.journey&&m.journey.later)&&llLoad("courses/"+a.id).catch(()=>{});return(0,rb.jsx)(fI,{courseId:a.id})}
var Zr=E(we());
var Dt=E(we());
var pe=E(F()),pn=(0,Dt.createContext)(null);
function ge(){let e=(0,Dt.useContext)(pn);if(!e)throw new Error("useLesson outside a lesson");return e}
function Qm(e){return e.parts.flatMap(a=>ht(a).flatMap(i=>i.type==="p"?i.sentences:i.type==="investigate"?i.options.flatMap(t=>t.sentences):[])).filter(a=>!a.bridge)}
var ZI="linguaviva:prefs",e2={fox:!0,motion:!0};
function Nd(){let[e,a]=(0,Dt.useState)(e2);return(0,Dt.useEffect)(()=>{try{let o=localStorage.getItem(ZI);o&&a({...e2,...JSON.parse(o)})}catch{}let t=o=>a(o.detail);return window.addEventListener("lv-prefs",t),()=>window.removeEventListener("lv-prefs",t)},[]),[e,t=>{let o={...e,...t};a(o);try{localStorage.setItem(ZI,JSON.stringify(o))}catch{}window.dispatchEvent(new CustomEvent("lv-prefs",{detail:o}))}]}
function RxTip(t,l){try{var k="linguaviva:tips",d=JSON.parse(localStorage.getItem(k)||"{}"),a=d[t]||[];if(a.includes(l))return!0;if(a.length>=2)return!1;a.push(l);d[t]=a;localStorage.setItem(k,JSON.stringify(d));return!0}catch(e){return!0}}
function un({line:e,optional:a=!0,side:i="right",children:t,tip:tp,lesson:ls}){let[o]=Nd(),[n,r]=(0,Dt.useState)(!1),[tk]=(0,Dt.useState)(()=>tp?RxTip(tp,ls||""):!0);return n||!tk||a&&!o.fox?null:(0,pe.jsxs)("aside",{className:`foxpop ${i} ${o.motion?"anim":""}`,"aria-label":"Tip from the fox",children:[(0,pe.jsx)(Pe,{size:64,expression:e.expression,className:"foxpop-fox"}),(0,pe.jsxs)("div",{className:"foxpop-bubble",children:[(0,pe.jsx)("p",{children:e.text}),t,a&&(0,pe.jsx)("button",{className:"foxpop-close","aria-label":"Dismiss the fox's tip",onClick:()=>r(!0),children:"\u2715"})]})]})}
function Oi({id:e,children:a,className:i}){let{image:t}=ge(),o=t(e),[n,r]=(0,Dt.useState)(!1);return o?(0,pe.jsxs)("figure",{className:`limg ${i!=null?i:""}`,children:[(0,pe.jsxs)("div",{className:`limg-frame ${o.ratio?"fixed":""}`,style:o.ratio?{aspectRatio:String(o.ratio),maxWidth:`${Math.round(640*o.ratio)}px`,"--r":o.ratio}:void 0,children:[o.placeholder||!o.src?(0,pe.jsxs)("div",{className:"limg-placeholder",role:"img","aria-label":o.alt,children:[(0,pe.jsx)("span",{children:"Image placeholder"}),(0,pe.jsx)("small",{children:"Photo coming soon."})]}):(0,pe.jsx)("img",{src:o.src,alt:o.alt,loading:"lazy"}),a]}),(0,pe.jsxs)("figcaption",{children:[(0,pe.jsx)("span",{children:o.caption})," ",!o.placeholder&&(o.illustration||o.generated)&&(0,pe.jsx)("button",{className:"credit-btn","aria-expanded":n,onClick:()=>r(!n),children:"About this image"}),n&&(0,pe.jsx)(uE,{img:o})]})]}):null}
function uE({img:e}){var a;return e.permission?(0,pe.jsxs)("span",{className:"credit-panel",children:[(0,pe.jsx)("b",{children:e.permission}),(0,pe.jsx)("br",{}),"Used with permission. Not under an open licence: do not reuse without asking the photographer."]}):e.generated?(0,pe.jsxs)("span",{className:"credit-panel",children:[(0,pe.jsx)("b",{children:"AI-generated image."}),(0,pe.jsx)("br",{}),"Imagined by an image generator: not a photo, and not an ancient artwork."]}):e.sourcePending?(0,pe.jsxs)("span",{className:"credit-panel",children:[(0,pe.jsx)("b",{children:e.title}),(0,pe.jsx)("br",{}),"Source and licence not recorded yet."]}):e.illustration?(0,pe.jsxs)("span",{className:"credit-panel",children:[(0,pe.jsx)("b",{children:e.creator?`Illustration by ${e.creator}.`:"Original illustration made for LinguaLecta."}),(0,pe.jsx)("br",{}),"An artistic reconstruction, not a photo or a copy of a real find. Details are imagined."]}):(0,pe.jsxs)("span",{className:"credit-panel",children:[(0,pe.jsx)("b",{children:e.title.replace(/^File:/,"")}),(0,pe.jsx)("br",{}),"By ",e.creator," \xB7"," ",e.licenseUrl?(0,pe.jsx)("a",{href:e.licenseUrl,target:"_blank",rel:"noreferrer",children:e.license}):e.license," ","\xB7"," ",e.sourceUrl?(0,pe.jsx)("a",{href:e.sourceUrl,target:"_blank",rel:"noreferrer",children:(a=e.sourceLabel)!=null?a:e.sourceUrl.includes("worldhistory.org")?"World History Encyclopedia (originally on Flickr)":"Wikimedia Commons"}):`via ${e.sourceLabel}`,(0,pe.jsx)("br",{}),e.modified?"Cropped from the original.":"Not modified; shown as a resized copy, sometimes cropped to fit."]})}
function ft({verdict:e,explain:a,onRetry:i,hint:t}){return e?(0,pe.jsx)("div",{className:`fb ${e}`,role:"status","aria-live":"polite",children:e==="shown"?(0,pe.jsxs)("p",{children:[(0,pe.jsx)("b",{children:"Answer:"})," ",a]}):e==="right"?(0,pe.jsxs)("p",{children:[(0,pe.jsx)("span",{className:"fb-mark","aria-hidden":!0,children:"\u2713"})," ",a]}):(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("p",{children:[(0,pe.jsx)("b",{children:"Not quite."})," ",a]}),t&&(0,pe.jsxs)("p",{className:"small muted",children:["Hint: ",t]}),i&&(0,pe.jsx)("button",{className:"btn sm ghost",onClick:i,children:"Try again"})]})}):null}
function na({onShow:e}){return(0,pe.jsx)("button",{type:"button",className:"link-btn small show-answer",onClick:e,children:"Show answer"})}
function Xr({hint:e}){let[a,i]=(0,Dt.useState)(!1);return e?a?(0,pe.jsxs)("p",{className:"hint",role:"note",children:[(0,pe.jsx)(Pe,{size:22,expression:"thinking"})," ",e]}):(0,pe.jsx)("button",{className:"link-btn",onClick:()=>i(!0),children:"Need a hint?"}):null}
function ma({text:e,rate:a=.9,label:i="Listen"}){return je()?(0,pe.jsx)("button",{className:"say","aria-label":i,onClick:()=>xe(Ye(e),a),children:(0,pe.jsx)(Ne,{size:16})}):null}
function dn(e){return e.toLowerCase().replace(/[’`]/g,"'").replace(/[.,;:!?«»"“”]/g,"").replace(/\s+/g," ").trim()}
var a2=e=>e.normalize("NFD").replace(/[̀-ͯ]/g,"");
function _l(e,a,i=[]){let t=dn(e),o=[a,...i].map(dn);return o.includes(t)?"right":o.map(a2).includes(a2(t))?"accent":"wrong"}
function bi(e,a){let i=[...e],t=a;for(let o=i.length-1;o>0;o--){t=(t*9301+49297)%233280;let n=Math.floor(t/233280*(o+1));[i[o],i[n]]=[i[n],i[o]]}return i}
var Wi=e=>[...e].reduce((a,i)=>a+i.charCodeAt(0),7);
function ze({it:e,en:a,id:i,className:t="ix-q",as:o="h3",say:n=!0}){let[r,s]=(0,Dt.useState)(!1);return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)(o,{id:i,className:t,lang:"it",children:[e,n&&(0,pe.jsxs)(pe.Fragment,{children:[" ",(0,pe.jsx)(ma,{text:e})]}),a&&(0,pe.jsxs)(pe.Fragment,{children:[" ",(0,pe.jsx)(ba,{open:r,onClick:()=>s(!r)})]})]}),a&&r&&(0,pe.jsx)("span",{className:"en-reveal",children:a})]})}
var mE=new Set(["il","lo","la","i","gli","le","un","uno","una"]);
function Td(e){let a=e.trim().split(/\s+/),i=a.length>1&&mE.has(a[0].toLowerCase())?a.shift()+" ":/^l'/i.test(a[0])?"l'":"",t=a.join(" ").replace(/^l'/i,"");return`${i}${t.slice(0,t.length<=4?2:3)}\u2026`}
var lb=e=>`${e.charAt(0).toUpperCase()}${e.slice(1)}.`;
function gt(e){return e.trim().toLowerCase().replace(/^(il|lo|la|i|gli|le|un|uno|una)\s+/,"").replace(/^(l|un)['’]\s*/,"")}
function cb(){let{state:e}=oe(),a=new Set(Object.values(e.cards).filter(i=>{var t,o;return((t=i.reps)!=null?t:0)>0||((o=i.stage)!=null?o:0)>0}).map(i=>gt(i.word)));return i=>a.has(gt(i))}
function i2(e,a,i){let t=e.trim().split(/\s+/)[0].toLowerCase(),o=[...new Set(a.filter(d=>gt(d)!==gt(e)))],n=/^(il|lo|la|i|gli|le|un|uno|una)\s|^(l|un)['’]/i,r=o.filter(d=>d.split(/\s+/)[0].toLowerCase()===t),s=o.filter(d=>n.test(d)),l=bi(r.length>=2?r:n.test(e)&&s.length>=2?s:o,i).slice(0,2);return bi([e,...l],i+7)}
var Oa=E(F()),t2=[{it:"Perfetto!",en:"Perfect!"},{it:"Bravissimo!",en:"Brilliant!"},{it:"Tutto giusto!",en:"All correct!"},{it:"Fantastico!",en:"Fantastic!"},{it:"Complimenti!",en:"Well done!"}];
function Il({seed:e=0}){let[a,i]=(0,Zr.useState)(!1),[t,o]=(0,Zr.useState)(!1);if(a)return null;let n=t2[Math.abs(e)%t2.length];return(0,Oa.jsxs)("div",{className:"celebrate",role:"status",children:[(0,Oa.jsx)("div",{className:"confetti","aria-hidden":"true",children:Array.from({length:14},(r,s)=>(0,Oa.jsx)("span",{style:{"--i":s}},s))}),(0,Oa.jsx)(Pe,{size:76,expression:"pleased",className:"celebrate-fox"}),(0,Oa.jsxs)("div",{children:[(0,Oa.jsxs)("p",{className:"celebrate-title serif",lang:"it",children:[n.it," ",(0,Oa.jsx)(ma,{text:n.it})," ",(0,Oa.jsx)(ba,{open:t,onClick:()=>o(!t)})]}),t&&(0,Oa.jsx)("p",{className:"small muted",children:n.en})]}),(0,Oa.jsx)("button",{className:"foxpop-close","aria-label":"Close",onClick:()=>i(!0),children:"\u2715"})]})}
function o2({next:e,perfect:pf}){let[a,i]=(0,Zr.useState)(0),[t,o]=(0,Zr.useState)({});(0,Zr.useEffect)(()=>{var d;if(typeof window!="undefined"&&((d=window.matchMedia)==null?void 0:d.call(window,"(prefers-reduced-motion: reduce)").matches))return i(2);let s=setTimeout(()=>i(1),450),l=setTimeout(()=>i(2),1900);return()=>{clearTimeout(s),clearTimeout(l)}},[]);let n=[{it:"Ottima lezione!",en:"Great lesson!"},e];return(0,Oa.jsxs)("div",{className:"perfect",role:"status",children:[pf&&(0,Oa.jsx)("div",{className:"confetti","aria-hidden":"true",children:Array.from({length:14},(r,s)=>(0,Oa.jsx)("span",{style:{"--i":s}},s))}),(0,Oa.jsx)(Pe,{size:84,expression:"pleased",className:"perfect-fox"}),(0,Oa.jsx)("div",{className:"perfect-talk",children:n.map((r,s)=>a>s&&(0,Oa.jsxs)("div",{className:"perfect-bubble serif",lang:"it",children:[r.it," ",(0,Oa.jsx)(ma,{text:r.it})," ",(0,Oa.jsx)(ba,{open:!!t[s],onClick:()=>o(l=>({...l,[s]:!l[s]}))}),t[s]&&(0,Oa.jsx)("span",{className:"small muted perfect-en",lang:"en",children:r.en})]},s))})]})}
var di=E(we());
var no=E(we());
var es=E(we());
var Oe=E(F()),hE=["Indicativo","Condizionale","Congiuntivo","Imperativo"],n2="che ";
var ENI={be:["was","were"],have:["had"],do:["did"],go:["went"],make:["made"],say:["said"],see:["saw"],come:["came"],give:["gave"],take:["took"],eat:["ate"],drink:["drank"],sleep:["slept"],write:["wrote"],read:["read"],buy:["bought"],leave:["left"],find:["found"],know:["knew"],think:["thought"],begin:["began"],run:["ran"],sit:["sat"],stand:["stood"],speak:["spoke"],tell:["told"],bring:["brought"],pay:["paid"],lose:["lost"],meet:["met"],send:["sent"],sell:["sold"],feel:["felt"],keep:["kept"],hear:["heard"],wake:["woke"],get:["got"],win:["won"],understand:["understood"],wear:["wore"],choose:["chose"],forget:["forgot"],drive:["drove"],fall:["fell"],put:["put"],cut:["cut"],hold:["held"],teach:["taught"],catch:["caught"],fight:["fought"],build:["built"],sing:["sang"],swim:["swam"],break:["broke"],become:["became"],want:["wanted"],can:["could"],must:["had to"]};
function enConj(e){if(!e)return null;let a=e.split(/[,;(\/]/)[0].replace(/^to\s+/i,"").trim().toLowerCase();if(!a||/\s{3,}/.test(a))return null;let i=a.split(" "),t=i[0],o=i.slice(1).join(" "),j=(c,l)=>[c,l].filter(Boolean).join(" ").trim(),n=t==="have"?"has":t==="be"?"is":t==="do"?"does":t==="go"?"goes":/(s|sh|ch|x|z|o)$/.test(t)?t+"es":/[^aeiou]y$/.test(t)?t.slice(0,-1)+"ies":t+"s",r=ENI[t]?ENI[t][0]:/e$/.test(t)?t+"d":/[^aeiou]y$/.test(t)?t.slice(0,-1)+"ied":t+"ed",s=ENI[t]&&ENI[t][1]?ENI[t][1]:r,P=t==="be"?["I am","you are","he/she is","we are","you all are","they are"]:["I "+j(t,o),"you "+j(t,o),"he/she "+j(n,o),"we "+j(t,o),"you all "+j(t,o),"they "+j(t,o)],A=t==="be"?["I was","you were","he/she was","we were","you all were","they were"]:["I","you","he/she","we","you all","they"].map(c=>c+" "+j(r,o)),w=["I","you","he/she","we","you all","they"];return{Present:P,Past:A,"Used to":w.map(c=>c+" used to "+j(t,o)),Future:w.map(c=>c+" will "+j(t,o)),Would:w.map(c=>c+" would "+j(t,o)),inf:"to "+j(t,o)}}
var VT5=[["Present","Indicativo","Presente"],["Past","Indicativo","Passato prossimo"],["Used to","Indicativo","Imperfetto"],["Future","Indicativo","Futuro semplice"],["Would","Condizionale","Presente"]];
function Km({lemma:e,form:a,onClose:i}){let{state:kmS}=oe(),kmL=(()=>{try{return Ki(kmS)}catch{return"B1"}})(),t=(0,es.useMemo)(()=>ao(e),[e]),o=je(),n=(a!=null?a:"").toLowerCase(),r=(0,es.useMemo)(()=>{if(!t||!n)return"Indicativo";for(let c of t.tenses)if(c.forms.some(p=>Ym(p,n)))return c.mood;return t.imperative.some(c=>Ym(c.form,n))?"Imperativo":"Indicativo"},[t,n]),[s,l]=(0,es.useState)(r),vt5=t?VT5.slice(0,{A1:2,A2:3}[kmL]||5).map(([c,m,q])=>({k:c,tn:t.tenses.find(z=>z.mood===m&&z.name===q)})).filter(c=>c.tn):[],vi0=Math.max(0,vt5.findIndex(c=>n&&c.tn.forms.some(p=>Ym(p,n)))),[vk,setVk]=(0,es.useState)(vi0),vFound=vt5.some(c=>n&&c.tn.forms.some(p=>Ym(p,n))),[more,setMore]=(0,es.useState)(!!n&&!vFound&&!!t&&(t.tenses.some(c=>c.forms.some(p=>Ym(p,n)))||t.imperative.some(c=>Ym(c.form,n)))),vAo=t?Ao(t.infinitive):null,vEn=vAo?enConj(vAo.en):null;if((0,es.useEffect)(()=>{let c=p=>p.key==="Escape"&&i();return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[i]),!t)return null;let d=t.impersonal?[2]:[0,1,2,3,4,5];return(0,Oe.jsx)("div",{className:"modal-back verbs-back",onClick:i,children:(0,Oe.jsxs)("div",{className:"card modal verbs",role:"dialog","aria-label":`All tenses of ${t.infinitive}`,onClick:c=>c.stopPropagation(),children:[(0,Oe.jsxs)("div",{className:"row verbs-head",children:[(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("div",{className:"eyebrow",children:more?"All tenses":"Verb forms"}),(0,Oe.jsxs)("h3",{className:"serif",children:[t.infinitive,o&&(0,Oe.jsx)("button",{className:"icon-btn","aria-label":"Pronounce",onClick:()=>xe(t.infinitive,.8),children:(0,Oe.jsx)(Ne,{})})]}),vEn&&(0,Oe.jsx)("p",{className:"muted",style:{margin:"2px 0 0"},children:vEn.inf})]}),(0,Oe.jsx)("span",{className:"spacer"}),(0,Oe.jsx)("button",{className:"icon-btn","aria-label":"Close",onClick:i,children:"\u2715"})]}),!more&&vt5.length>0?(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsx)("div",{className:"row chips",role:"tablist",children:vt5.map((c,q)=>(0,Oe.jsx)("button",{role:"tab","aria-selected":vk===q,className:`chip ${vk===q?"on":""}`,onClick:()=>setVk(q),children:c.k},c.k))}),(0,Oe.jsx)("div",{className:"vrows",children:d.map(p=>{let c=(vt5[vk]||vt5[0]);return(0,Oe.jsxs)("div",{className:`vrow ${Ym(c.tn.forms[p],n)?"hit":""}`,children:[(0,Oe.jsx)("span",{className:"vp",children:t.impersonal?"":qv[p]}),(0,Oe.jsx)("span",{className:"vf serif",children:c.tn.forms[p]}),vEn&&(0,Oe.jsx)("span",{className:"ve",children:t.impersonal?vEn[c.k][2]:vEn[c.k][p]})]},p)})}),null]}):(0,Oe.jsxs)(Oe.Fragment,{children:[vt5.length>0&&(0,Oe.jsx)("button",{className:"link-btn small",style:{marginBottom:8},onClick:()=>setMore(!1),children:"\u2190 Back to the main forms"}),(0,Oe.jsx)("div",{className:"row chips",role:"tablist",children:hE.map(c=>(0,Oe.jsx)("button",{role:"tab","aria-selected":s===c,className:`chip ${s===c?"on":""}`,onClick:()=>l(c),children:c},c))}),s==="Imperativo"?(0,Oe.jsx)("div",{className:"tense-grid",children:(0,Oe.jsxs)("div",{className:"tense",children:[(0,Oe.jsx)("h4",{children:"Imperativo"}),(0,Oe.jsx)("table",{children:(0,Oe.jsx)("tbody",{children:t.imperative.map(c=>(0,Oe.jsxs)("tr",{className:Ym(c.form,n)?"hit":"",children:[(0,Oe.jsx)("td",{className:"muted",children:c.person}),(0,Oe.jsx)("td",{children:c.form})]},c.person))})}),(0,Oe.jsxs)("p",{className:"small muted",children:["Negative tu form: non + infinitive (non ",t.reflexive?t.infinitive.replace(/si$/,"ti"):t.infinitive,")."]})]})}):(0,Oe.jsx)("div",{className:"tense-grid",children:t.tenses.filter(c=>c.mood===s&&(["Indicativo/Presente","Indicativo/Passato prossimo","Indicativo/Imperfetto","Indicativo/Futuro semplice","Condizionale/Presente","Congiuntivo/Presente","Congiuntivo/Imperfetto"].includes(c.mood+"/"+c.name)||c.forms.some(p=>Ym(p,n)))).map(c=>(0,Oe.jsxs)("div",{className:"tense",children:[(0,Oe.jsxs)("h4",{children:[c.name," ",(0,Oe.jsx)("span",{className:"muted small",children:c.en}),o&&(0,Oe.jsx)("button",{className:"say","aria-label":`Listen to the ${c.en}`,onClick:()=>xe(d.map(p=>gE(c.mood,p,c.forms[p])).join(", "),.85),children:(0,Oe.jsx)(Ne,{size:15})})]}),(0,Oe.jsx)("table",{children:(0,Oe.jsx)("tbody",{children:d.map(p=>(0,Oe.jsxs)("tr",{className:Ym(c.forms[p],n)?"hit":"",children:[(0,Oe.jsxs)("td",{className:"muted",children:[c.mood==="Congiuntivo"&&n2,t.impersonal?"":qv[p]]}),(0,Oe.jsx)("td",{children:c.forms[p]})]},p))})})]},c.name))})]}),n&&(0,Oe.jsxs)("p",{className:"small muted",children:["The form from the text, \xAB",a,"\xBB, is highlighted."]})]})})}
function gE(e,a,i){let t=qv[a].replace("lui/lei","lui");return(e==="Congiuntivo"?n2:"")+t+" "+i.replace(/ \(.*\)/,"").replace(/o\/a/,"o").replace(/i\/e/,"i")}
function Ym(e,a){return a?e.toLowerCase().replace(/[()]/g,"").split(/[\s]+/).some(i=>i===a||i.split("/")[0]===a||fE(i).includes(a)):!1}
function fE(e){let a=e.match(/^(.*)([oi])\/([ae])$/);return a?[a[1]+a[2],a[1]+a[3]]:[e]}
var db=E(we());
var Ma=E(F());
function Jm(e,a,i){let[t,o]=a<=i?[a,i]:[i,a];return e.slice(t,o+1).map(n=>n.text).join("").replace(/\s+/g," ").replace(/^[\s.,;:!?«»"]+|[\s.,;:!?«»"]+$/g,"").trim()}
function Xm({onCancel:e}){return(0,Ma.jsxs)("div",{className:"phrase-banner",role:"status",children:[(0,Ma.jsxs)("span",{children:[(0,Ma.jsx)("b",{children:"Saving a phrase:"})," now tap the last word of the phrase in the same sentence."]}),(0,Ma.jsx)("button",{className:"link-btn",onClick:e,children:"Cancel"})]})}
function Zm({phrase:e,sentence:a,sentenceEn:i,courseId:t,onClose:o}){let{addCard:n,state:r}=oe(),s=je(),l=e.toLowerCase(),[d,c]=(0,db.useState)(""),[p,u]=(0,db.useState)(!!r.cards[l]);return(0,Ma.jsx)("div",{className:"modal-back",onClick:o,children:(0,Ma.jsxs)("div",{className:"card modal phrase-saver",role:"dialog","aria-label":`Save the phrase \xAB${e}\xBB`,onClick:v=>v.stopPropagation(),children:[(0,Ma.jsx)("p",{className:"eyebrow",children:"Save a phrase"}),(0,Ma.jsxs)("p",{className:"phrase-it serif",children:[e," ",s&&(0,Ma.jsx)("button",{className:"icon-btn sm","aria-label":"Pronounce the phrase",onClick:()=>xe(e,.8),children:(0,Ma.jsx)(Ne,{size:15})})]}),(0,Ma.jsx)("p",{className:"small muted",style:{margin:"0 0 4px"},children:"In the story:"}),(0,Ma.jsx)("p",{className:"serif",style:{margin:0},children:a}),(0,Ma.jsx)("p",{className:"small muted",children:i}),(0,Ma.jsx)("label",{className:"small",htmlFor:"phrase-meaning",children:"What does it mean here?"}),(0,Ma.jsx)("input",{id:"phrase-meaning",className:"input",value:d,placeholder:"e.g. to need",onChange:v=>c(v.target.value),disabled:p}),null,(0,Ma.jsxs)("div",{className:"row",children:[(0,Ma.jsx)("button",{className:"btn ghost sm",onClick:o,children:p?"Close":"Cancel"}),(0,Ma.jsx)("span",{className:"spacer"}),(0,Ma.jsx)("button",{className:"btn accent sm",disabled:p||!d.trim(),onClick:()=>{n(l,d.trim(),{kind:"phrase",example:a,sentenceEn:i,courseId:t}),u(!0)},children:p?"In My Words \u2713":"Save to My Words"})]})]})})}
var De=E(F());
function r2({paragraphs:e,lessonTitle:a,autoStep:i,courseId:t}){let[o,n]=(0,no.useState)(null),[r,s]=(0,no.useState)(null),[l,d]=(0,no.useState)(!1),c=!1,[p,u]=(0,no.useState)(null),[v,g]=(0,no.useState)(!1),{addCard:m,state:b}=oe(),[f,h]=(0,no.useState)(null),[y,k]=(0,no.useState)(null),_=je();(0,no.useEffect)(()=>()=>Uo(),[]),(0,no.useEffect)(()=>{let z=H=>H.key==="Escape"&&u(null);return window.addEventListener("keydown",z),()=>window.removeEventListener("keydown",z)},[]);let x=e.flat().map(z=>Ye(z.it)).join(" "),N=p?Ao(p.key):void 0,R=N&&/^v\b/.test(N.tag)&&ao(N.lemma)?N.lemma:null,P=N?N.lemma.includes(" ")||/^[A-Z]/.test(N.lemma)?N.form:N.lemma:"";return(0,De.jsxs)("div",{children:[(0,De.jsxs)("div",{className:"row",style:{marginBottom:18},children:[_&&(0,De.jsxs)("button",{className:"btn ghost sm",onClick:()=>{v?(Uo(),g(!1)):(g(!0),xe(x,.9,()=>{g(!1);RxLong(!1)}),RxLong(!0,()=>g(!1)))},children:[(0,De.jsx)(Ne,{})," ",v?"Stop":"Listen to the whole text"]}),(0,De.jsx)("span",{className:"spacer"}),(0,De.jsx)("button",{className:`chip ${l?"on":""}`,onClick:()=>d(!l),"aria-pressed":l,children:"English side by side"})]}),null,(0,De.jsx)("div",{className:`reader ${l?"side":""} ${c?"hl":""}`,"aria-label":a,children:e.map((z,H)=>(0,De.jsx)("p",{children:z.map((V,q)=>{let S=`${H}-${q}`,C=vE(V.it,i);return(0,De.jsxs)("span",{className:"sent",children:[(0,De.jsxs)("span",{children:[C.map((O,K)=>O.kind==="word"?(0,De.jsx)("button",{className:`w ${O.target?"target":""} ${(p==null?void 0:p.id)===`${S}-${K}`?"sel":""} ${(o==null?void 0:o.sid)===S&&o.index===K?"phrase-start":""}`,onClick:()=>{if(h(null),o&&o.sid===S){s({text:Jm(C,o.index,K),sentence:o.sentence,sentenceEn:o.sentenceEn}),n(null);return}n(null),u({key:O.key,text:O.text,id:`${S}-${K}`,sid:S,index:K,tokens:C,sentence:Ye(V.it),sentenceEn:V.en})},children:O.text},K):(0,De.jsx)("span",{className:`p ${O.target?"target":""}`,children:O.text},K)),_&&(0,De.jsx)("button",{className:"say","aria-label":"Listen to this sentence",onClick:()=>xe(Ye(V.it)),children:(0,De.jsx)(Ne,{size:15})})]}),l&&(0,De.jsx)("span",{className:"tr",children:V.en})]},S)})},H))}),p&&(0,De.jsxs)("div",{className:"gloss",role:"dialog","aria-label":`About ${p.text}`,children:[(0,De.jsxs)("div",{className:"head",children:[(0,De.jsx)("span",{className:"form",children:p.text}),_&&(0,De.jsx)("button",{className:"icon-btn","aria-label":"Pronounce",onClick:()=>xe(p.text,.8),children:(0,De.jsx)(Ne,{})}),(0,De.jsx)("span",{className:"spacer"}),(0,De.jsx)("button",{className:"icon-btn","aria-label":"Close",onClick:()=>u(null),children:"\u2715"})]}),N?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("dl",{children:[(0,De.jsx)("dt",{children:"Meaning"}),(0,De.jsx)("dd",{children:N.en}),(0,De.jsx)("dt",{children:"Base form"}),(0,De.jsx)("dd",{className:"serif",children:N.lemma}),(0,De.jsx)("dt",{children:"Grammar"}),(0,De.jsx)("dd",{children:an(N.tag)})]}),R&&(0,De.jsxs)("button",{className:"btn sm",onClick:()=>k({lemma:R,form:p.text}),children:["All tenses of \xAB",ao(R).infinitive,"\xBB"]})," ",!/^(propn|conj|prep|art|pron|rel|num|abbr|det|poss)\b/.test(N.tag)&&(0,De.jsx)("button",{className:"btn sm ghost",disabled:!!b.cards[P]||f===P,onClick:()=>{m(P,N.en,{lemma:N.lemma,pos:N.tag,example:p.sentence,sentenceEn:p.sentenceEn,courseId:t}),h(P)},children:b.cards[P]||f===P?"In your deck \u2713":`Add \xAB${P}\xBB to my deck`})]}):(0,De.jsx)("p",{className:"muted small",style:{marginTop:10},children:"No gloss for this word yet."})]}),o&&(0,De.jsx)(Xm,{onCancel:()=>n(null)}),r&&(0,De.jsx)(Zm,{phrase:r.text,sentence:r.sentence,sentenceEn:r.sentenceEn,courseId:t,onClose:()=>s(null)}),y&&(0,De.jsx)(Km,{lemma:y.lemma,form:y.form,onClose:()=>k(null)})]})}
function vE(e,a){let i=ir(e);if(!a)return i;let t=M_(i,a);return i.map((o,n)=>({...o,target:t.has(n)||o.kind==="punct"&&/^\s+$/.test(o.text)&&t.has(n-1)&&t.has(n+1)}))}
var $=E(F()),eh=["Warm-up","Read & listen","Comprehension","Grammar spotlight","Words to keep","Use it"];
function ah(e,a=!1){let i=e.replace(/[’`]/g,"'").toLowerCase().trim().replace(/\s+/g," ").replace(/[.!?;,]+$/,"");return i=i.replace(/\s*\.\.\.\s*/g," ... "),a&&(i=i.normalize("NFD").replace(/[̀-ͯ]/g,"")),i.trim()}
function bE(e,a){var t;let i=[e.answer,...(t=e.alt)!=null?t:[]];return i.some(o=>ah(o)===ah(a))?{ok:!0,accent:!1}:i.some(o=>ah(o,!0)===ah(a,!0))?{ok:!0,accent:!0}:{ok:!1,accent:!1}}
function s2({courseId:e,moduleId:a}){var Sa,tt;let i=et(e),t=nd(e,a),o=oe(),{state:n,ready:r}=o,s=je(),[l,d]=(0,di.useState)(null),[c,p]=(0,di.useState)(0),[u,v]=(0,di.useState)({}),[g,m]=(0,di.useState)({}),[b,f]=(0,di.useState)({}),[h,y]=(0,di.useState)(""),[k,_]=(0,di.useState)(!1),[x,N]=(0,di.useState)(null),[R,P]=(0,di.useState)(!1),[z,H]=(0,di.useState)(null);(0,di.useEffect)(()=>{r&&l===null&&d(Mv(t,Ki(n)).level)},[r,l,t,n]);let V=(0,di.useMemo)(()=>{var ee;return(ee=t.versions.find(_e=>_e.level===l))!=null?ee:Mv(t,Ki(n))},[t,l,n]);(0,di.useEffect)(()=>{r&&V.grammarStep==="auto"&&z===null&&H(F_(n.grammar))},[r,V,z,n.grammar]);let q=(0,di.useMemo)(()=>$_(V,z!=null?z:"g01"),[V,z]),S=Ys[q.grammarStep],C=`${e}/${a}`,O=i.modules.findIndex(ee=>ee.id===a),K=i.modules.slice(O+1).find(ee=>!ee.comingSoon),me=ee=>{d(ee),H(null),p(0),v({}),m({}),f({}),y(""),_(!1),N(null),P(!1)};if((0,di.useEffect)(()=>{window.scrollTo({top:0,behavior:"smooth"})},[c,R]),!r||!l||V.grammarStep==="auto"&&!z)return(0,$.jsx)("div",{className:"narrow section muted",children:"Loading\u2026"});let Ee=Object.keys(u).length===q.questions.length,pa=Object.keys(g).length===q.grammar.exercises.length,Pa=Math.round(100*q.questions.filter((ee,_e)=>u[_e]===ee.answer).length/q.questions.length),ui=Math.round(100*Object.values(g).filter(ee=>ee.ok).length/q.grammar.exercises.length),bt=c===2?Ee:c===3?pa:!0,yt=(ee,_e)=>{if(u[ee]!==void 0)return;v({...u,[ee]:_e});let Je=q.questions[ee];_e!==Je.answer&&o.addMistake({lessonKey:C,stepId:"reading",prompt:Je.q,given:Je.options[_e],correct:Je.options[Je.answer]})},xi=(ee,_e)=>{if(g[ee]||!_e.trim())return;let Je=q.grammar.exercises[ee],Xe=Je.kind==="choice"?{ok:_e===Je.answer,accent:!1}:bE(Je,_e);m({...g,[ee]:{given:_e,...Xe}}),Xe.ok||o.addMistake({lessonKey:C,stepId:S.id,prompt:Je.prompt,given:_e,correct:Je.answer})},Ot=()=>{let ee=0;for(let _e of q.keep)o.addCard(_e.it,_e.en,{example:`${t.title} (${q.level})`,courseId:e})&&ee++;N(ee)},X=()=>{o.recordLesson({lessonKey:C,level:q.level,comprehension:Pa,grammar:ui},S.id),x===null&&Ot(),P(!0)},J=vo(n,S.id);return(0,$.jsxs)("div",{className:"narrow",children:[(0,$.jsxs)("div",{className:"lesson-top",children:[(0,$.jsxs)("div",{className:"row",children:[(0,$.jsxs)(ae,{href:`/courses/${e}`,className:"small muted",children:["\u2190 ",i.titleIt]}),(0,$.jsx)("span",{className:"spacer"}),(0,$.jsx)("span",{className:"small muted",children:"Level:"}),t.versions.map(ee=>(0,$.jsx)("button",{className:`chip ${ee.level===q.level?"on":""}`,onClick:()=>ee.level!==q.level&&me(ee.level),children:ee.level},ee.level))]}),(0,$.jsxs)("p",{className:"eyebrow",style:{marginTop:18},children:["Modulo ",t.n]}),(0,$.jsx)("h1",{style:{fontSize:"clamp(2rem, 4vw, 2.8rem)",marginBottom:2},children:t.title}),(0,$.jsx)("p",{className:"serif mod-en-big",children:t.titleEn}),(0,$.jsxs)("p",{className:"muted",style:{margin:0},children:["Grammar focus: ",(0,$.jsx)("b",{children:S.title})," ",(0,$.jsxs)("span",{className:"small",children:["(",S.level,")"]})]}),V.grammarStep==="auto"&&(0,$.jsxs)("p",{className:"small muted",style:{margin:"4px 0 0"},children:["A1 lessons follow your own path: whichever module you open, the grammar is your next A1 step (step ",S.n," of 10)."]})]}),!R&&(0,$.jsx)("div",{className:"stepper",role:"tablist",children:eh.map((ee,_e)=>(0,$.jsxs)("button",{className:_e===c?"on":_e<c?"done":"",onClick:()=>_e<=c&&p(_e),role:"tab","aria-selected":_e===c,children:[(0,$.jsx)("div",{className:"bar"}),(0,$.jsxs)("span",{children:[_e+1,". ",ee]})]},ee))}),R?(0,$.jsxs)("section",{className:"card stack",style:{marginTop:24},children:[(0,$.jsxs)("div",{className:"row",children:[(0,$.jsx)(Pe,{size:72}),(0,$.jsxs)("div",{children:[(0,$.jsx)("h2",{style:{margin:0},children:"Bravissimo!"}),(0,$.jsxs)("p",{className:"muted",style:{margin:0},children:["You finished \xAB",t.title,"\xBB at level ",q.level,"."]})]})]}),Pa===100&&ui===100&&(0,$.jsx)(Il,{seed:t.n}),(0,$.jsxs)("div",{className:"score",children:[(0,$.jsxs)("div",{children:[(0,$.jsx)("span",{className:"small muted",children:"Comprehension"}),(0,$.jsxs)("b",{children:[Pa,"%"]})]}),(0,$.jsxs)("div",{children:[(0,$.jsx)("span",{className:"small muted",children:"Grammar"}),(0,$.jsxs)("b",{children:[ui,"%"]})]}),(0,$.jsxs)("div",{children:[(0,$.jsx)("span",{className:"small muted",children:S.title}),(0,$.jsx)("b",{style:{fontSize:"1.1rem",marginTop:8},children:vo(n,S.id)==="mastered"?"Mastered \u2713":"Still learning"})]})]}),ui<80&&(0,$.jsx)("p",{className:"small muted",children:"Score 80% or more in the grammar spotlight to master this step. Your mistakes are saved and will come back in the step's Practice round."}),(0,$.jsxs)("div",{className:"row",children:[K&&(0,$.jsxs)(ae,{href:`/courses/${e}/${K.id}`,className:"btn accent",children:["Next: ",K.title]}),(0,$.jsx)(ae,{href:"/words",className:"btn ghost",children:"My words"}),(0,$.jsx)("button",{className:"btn ghost",onClick:()=>me(q.level),children:"Do it again"})]})]}):(0,$.jsxs)("section",{children:[(0,$.jsxs)("div",{className:"step-title",children:[(0,$.jsx)("span",{className:"n",children:c+1}),(0,$.jsx)("h2",{children:eh[c]})]}),c===0&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)("div",{className:`warm-art hue-${i.hue}`,children:[(0,$.jsx)(on,{name:t.motif,className:"motif-big"}),(0,$.jsx)("span",{className:"caption",children:t.title})]}),(0,$.jsxs)("p",{className:"muted",children:[t.blurb," Before reading, meet five key words."]}),(0,$.jsx)("div",{className:"wordlist",children:q.warmup.map(ee=>(0,$.jsxs)("div",{className:"word",children:[s&&(0,$.jsx)("button",{className:"icon-btn","aria-label":`Pronounce ${ee.it}`,onClick:()=>xe(ee.it,.8),children:(0,$.jsx)(Ne,{})}),(0,$.jsxs)("div",{children:[(0,$.jsx)("div",{className:"it",children:ee.it}),(0,$.jsx)("div",{className:"en",children:ee.en})]})]},ee.it))})]}),c===1&&(0,$.jsx)(r2,{courseId:e,paragraphs:q.reading,lessonTitle:t.title,autoStep:V.grammarStep==="auto"?q.grammarStep:void 0}),c===2&&(0,$.jsxs)("div",{className:"card",children:[q.questions.map((ee,_e)=>{let Je=u[_e];return(0,$.jsxs)("div",{className:"q",children:[(0,$.jsx)("div",{className:"qt",children:ee.q}),(0,$.jsx)("div",{className:"small muted",children:ee.en}),(0,$.jsx)("div",{className:"opts",children:ee.options.map((Xe,ya)=>(0,$.jsx)("button",{className:`opt ${Je!==void 0&&ya===ee.answer?"right":""} ${Je===ya&&ya!==ee.answer?"wrong":""}`,disabled:Je!==void 0,onClick:()=>yt(_e,ya),children:Xe},ya))})]},_e)}),!Ee&&(0,$.jsx)("p",{className:"small muted",style:{marginTop:12},children:"Answer every question to continue. Your first choice counts."})]}),c===3&&(0,$.jsxs)("div",{className:"stack",children:[(0,$.jsxs)("div",{className:"rule",children:[(0,$.jsxs)("p",{className:"eyebrow",style:{margin:0},children:["Step ",S.n," \xB7 ",S.level," \xB7 ",S.it]}),(0,$.jsx)("h3",{children:S.title}),(0,$.jsx)("p",{style:{margin:0},children:q.grammar.explanation}),(0,$.jsx)("ul",{className:"examples",children:q.grammar.examples.map(ee=>(0,$.jsxs)("li",{children:[s&&(0,$.jsx)("button",{className:"say","aria-label":"Listen",onClick:()=>xe(ee.it),children:(0,$.jsx)(Ne,{size:15})}),(0,$.jsx)("span",{className:"it",children:ee.it}),(0,$.jsx)("span",{className:"small muted",children:ee.en})]},ee.it))}),(0,$.jsx)("div",{className:"row",style:{marginTop:12},children:(0,$.jsxs)("span",{className:"small muted",children:["Your status: ",(0,$.jsx)("b",{children:J})]})})]}),(0,$.jsxs)("div",{className:"card",children:[(0,$.jsx)("h3",{children:"Practice"}),q.grammar.exercises.map((ee,_e)=>{var Xe,ya;let Je=g[_e];return(0,$.jsxs)("div",{className:"q",children:[(0,$.jsx)("div",{className:"qt",children:ee.prompt}),ee.kind==="choice"?(0,$.jsx)("div",{className:"opts inline",children:ee.options.map(ii=>(0,$.jsx)("button",{className:`opt ${Je&&ii===ee.answer?"right":""} ${Je&&Je.given===ii&&!Je.ok?"wrong":""}`,disabled:!!Je,onClick:()=>xi(_e,ii),children:ii},ii))}):(0,$.jsxs)("form",{className:"fill",onSubmit:ii=>{var $d;ii.preventDefault(),xi(_e,($d=b[_e])!=null?$d:"")},children:[(0,$.jsx)("input",{value:(Xe=b[_e])!=null?Xe:"",disabled:!!Je,onChange:ii=>f({...b,[_e]:ii.target.value}),placeholder:"Type your answer","aria-label":"Your answer",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1}),(0,$.jsx)("button",{className:"btn sm",disabled:!!Je||!((ya=b[_e])!=null?ya:"").trim(),children:"Check"})]}),Je&&(0,$.jsxs)("div",{className:`feedback ${Je.ok?"good":"bad"}`,children:[Je.ok?Je.accent?`Correct, but mind the accents: ${ee.answer}. `:"Giusto! ":`The answer is: ${ee.answer}. `,ee.explain]})]},_e)}),pa&&(0,$.jsxs)("p",{className:"small",style:{marginTop:12},children:["Score: ",(0,$.jsxs)("b",{children:[ui,"%"]})," ",ui>=80?"\xB7 enough to master this step.":"\xB7 80% masters the step. You can retry the lesson later."]})]})]}),c===4&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("p",{className:"muted",children:"These words go into your review deck, which brings them back just before you'd forget them."}),(0,$.jsx)("div",{className:"wordlist",children:q.keep.map(ee=>(0,$.jsxs)("div",{className:"word",children:[s&&(0,$.jsx)("button",{className:"icon-btn","aria-label":`Pronounce ${ee.it}`,onClick:()=>xe(ee.it,.8),children:(0,$.jsx)(Ne,{})}),(0,$.jsxs)("div",{children:[(0,$.jsx)("div",{className:"it",children:ee.it}),(0,$.jsx)("div",{className:"en",children:ee.en})]})]},ee.it))}),(0,$.jsx)("div",{className:"row",style:{marginTop:18},children:(0,$.jsx)("button",{className:"btn",disabled:x!==null,onClick:Ot,children:x===null?"Add these words to my deck":x>0?`${x} words added \u2713`:"Already in your deck \u2713"})})]}),c===5&&(0,$.jsxs)("div",{className:"stack",children:[(0,$.jsxs)("div",{className:"card",children:[(0,$.jsx)("p",{className:"eyebrow",children:"Write"}),(0,$.jsx)("p",{className:"serif",style:{fontSize:"1.1rem"},children:q.task.writing}),(0,$.jsx)("textarea",{value:h,onChange:ee=>{y(ee.target.value),_(!1)},placeholder:"Scrivi qui\u2026"}),(0,$.jsxs)("div",{className:"row",style:{marginTop:10},children:[(0,$.jsx)("button",{className:"btn sm ghost",disabled:!h.trim()||k,onClick:()=>{o.addNote(S.id,`Writing, \xAB${t.title}\xBB: ${h.trim()}`),_(!0)},children:k?"Saved \u2713 (see Grammar \u203A Highlighted rules \u203A My notes)":"Save my writing"}),s&&h.trim()&&(0,$.jsxs)("button",{className:"btn sm ghost",onClick:()=>xe(h),children:[(0,$.jsx)(Ne,{})," Hear it read aloud"]})]})]}),(0,$.jsxs)("div",{className:"card",children:[(0,$.jsx)("p",{className:"eyebrow",children:"Speak"}),(0,$.jsx)("p",{className:"serif",style:{fontSize:"1.1rem",margin:0},children:q.task.speaking})]}),(0,$.jsxs)("div",{className:"fact",children:[(0,$.jsx)(Pe,{}),(0,$.jsxs)("div",{children:[(0,$.jsx)("p",{className:"eyebrow",style:{margin:0},children:"The fox's fun fact"}),(0,$.jsx)("p",{style:{margin:0},children:t.funFact}),(0,$.jsx)("button",{className:"link-btn small",disabled:((Sa=n.atlas)!=null?Sa:[]).some(ee=>ee.id===`${e}/${t.id}:fact`),onClick:()=>o.addAtlas({id:`${e}/${t.id}:fact`,kind:"fact",lessonId:`${e}/${t.id}`,title:t.title,fact:t.funFact,topic:i.titleIt,place:"",era:"",href:`/courses/${e}/${t.id}`,image:{src:"",alt:"",title:"",creator:"",license:"",sourceUrl:""},sources:[],savedAt:new Date().toISOString()}),children:((tt=n.atlas)!=null?tt:[]).some(ee=>ee.id===`${e}/${t.id}:fact`)?"In Discoveries \u2713":"Add to Discoveries"})]})]})]}),(0,$.jsxs)("div",{className:"lesson-nav",children:[(0,$.jsx)("button",{className:"btn ghost",disabled:c===0,onClick:()=>p(c-1),children:"Back"}),c<eh.length-1?(0,$.jsx)("button",{className:`btn ${bt?"":"ghost"}`,onClick:()=>p(c+1),children:`Next: ${eh[c+1]}`}):(0,$.jsx)("button",{className:"btn accent",onClick:X,children:"Finish the lesson"})]})]})]})}
function ih(e){if(!e)return;let a=document.querySelector(".header"),i=a?a.getBoundingClientRect().height:0,t=e.getBoundingClientRect().top+window.scrollY-i;Math.abs(window.scrollY-t)>2&&window.scrollTo({top:Math.max(0,t),behavior:"auto"})}
var ki=E(we());
function Ld(e){var a;return e?e.patterns?$n.map(i=>i.id):[e.grammar.stepId,...((a=e.packs)!=null?a:[]).map(i=>i.grammar.stepId)]:[]}
var Cl=e=>Ni.findIndex(a=>a.id===e);
function l2(e,a){var r;let i=Mu(a);if(e.patterns)return(r=i==null?void 0:i.id)!=null?r:$n[$n.length-1].id;let t=Ld(e);if(i&&t.includes(i.id))return i.id;let o=t.filter(s=>vo(a,s)!=="mastered"&&Cl(s)>=0);if(!o.length)return e.grammar.stepId;let n=i?Cl(i.id):0;return o.sort((s,l)=>Math.abs(Cl(s)-n)-Math.abs(Cl(l)-n)||Cl(s)-Cl(l))[0]}
function c2(e,a,k=0){var l;if(e.patterns&&yv(a)){let d=O_(e,a,k);if(d){let c=e.practice1.find(p=>p.kind==="spotlight");return{...e,grammar:d.grammar,practice1:[...c?[{...c,tags:[`grammar:${a}`]}]:[],...d.exercises],labels:{...e.labels,practice1:d.grammar.title}}}}let i=(l=e.packs)==null?void 0:l.find(d=>d.grammar.stepId===a);if(!i)return e;let t=`grammar:${e.grammar.stepId}`,o=d=>d.kind!=="spotlight"&&d.tags.includes(t)&&d.tags.every(c=>c.startsWith("grammar:")),n=e.practice1.findIndex(d=>d.kind==="spotlight")+1,r=e.practice1.filter(d=>!o(d)),s=[...r.slice(0,n),...i.exercises,...r.slice(n)].map(d=>d.kind==="spotlight"?{...d,tags:[`grammar:${a}`]}:d);return{...e,grammar:i.grammar,practice1:s,labels:{...e.labels,practice1:i.grammar.title},fox:{...e.fox,practice:{...e.fox.practice,text:`The story you just read is full of examples of your next grammar step: ${i.grammar.titleEn.split(": ").pop()}. Let's look at them.`}}}}
var d2=`
io|I
tu|you
lui|he
lei|she
noi|we
voi|you (plural)
loro|they
mi|me, myself
ti|you, yourself
si|himself, herself, oneself
ci|us; there
vi|you (plural)
mio|my
tuo|your
suo|his, her
nostro|our
vostro|your (plural)
questo|this
quello|that
tutto|all, everything
niente|nothing
qualcosa|something
qualcuno|someone
chi|who
che|that, what
cosa|what; thing
quale|which
quanto|how much
dove|where
quando|when
come|how; like
perch\xE9|why; because
il|the
lo|the; it, him
la|the; it, her
i|the (plural)
gli|the (plural); to him
le|the (plural); to her
un|a, an
uno|a, an; one
una|a, an; one
e|and
o|or
ma|but
per\xF2|however
anche|also, too
non|not
s\xEC|yes
no|no
di|of
a|to, at
da|from
in|in
con|with
su|on
per|for
tra|between
fra|between; in (time)
essere|to be
avere|to have
fare|to do, to make
andare|to go
venire|to come
stare|to stay; to be
dare|to give
dire|to say
sapere|to know
potere|can, to be able to
volere|to want
dovere|must, to have to
parlare|to speak
ascoltare|to listen
sentire|to hear, to feel
vedere|to see
guardare|to look, to watch
leggere|to read
scrivere|to write
capire|to understand
conoscere|to know, to meet
pensare|to think
credere|to believe
chiedere|to ask
rispondere|to answer
trovare|to find
cercare|to look for
prendere|to take
mettere|to put
lasciare|to leave
mangiare|to eat
bere|to drink
cucinare|to cook
comprare|to buy
pagare|to pay
costare|to cost
vendere|to sell
usare|to use
aprire|to open
chiudere|to close
vivere|to live
abitare|to live (somewhere)
lavorare|to work
studiare|to study
imparare|to learn
insegnare|to teach
giocare|to play
camminare|to walk
correre|to run
nuotare|to swim
dormire|to sleep
svegliarsi|to wake up
alzarsi|to get up
lavarsi|to wash
vestirsi|to get dressed
chiamarsi|to be called
piacere|to like, to please
amare|to love
preferire|to prefer
aspettare|to wait
arrivare|to arrive
partire|to leave
tornare|to come back
entrare|to go in
uscire|to go out
salire|to go up, to get on
scendere|to go down, to get off
viaggiare|to travel
visitare|to visit
restare|to stay
iniziare|to start
cominciare|to begin
finire|to finish
continuare|to continue
aiutare|to help
portare|to bring, to carry
perdere|to lose
ricordare|to remember
dimenticare|to forget
incontrare|to meet
ordinare|to order
preparare|to prepare
pulire|to clean
cambiare|to change
scegliere|to choose
provare|to try
telefonare|to phone
chiamare|to call
mandare|to send
nascere|to be born
morire|to die
diventare|to become
succedere|to happen
sembrare|to seem
servire|to be needed, to serve
bastare|to be enough
mancare|to be missing, to miss
passare|to pass, to spend (time)
fermarsi|to stop
persona|person
uomo|man
donna|woman
bambino|child, little boy
bambina|little girl
ragazzo|boy
ragazza|girl
amico|friend
amica|friend (female)
famiglia|family
madre|mother
padre|father
mamma|mum
pap\xE0|dad
genitore|parent
figlio|son
figlia|daughter
fratello|brother
sorella|sister
nonno|grandfather
nonna|grandmother
marito|husband
moglie|wife
partner|partner
nome|name
cognome|surname
et\xE0|age
compleanno|birthday
vita|life
gente|people
vicino|neighbour; near
casa|house, home
appartamento|flat, apartment
stanza|room
camera|bedroom
cucina|kitchen
bagno|bathroom
letto|bed
tavolo|table
sedia|chair
porta|door
finestra|window
muro|wall
pavimento|floor
chiave|key
luce|light
telefono|phone
computer|computer
televisione|television
divano|sofa
armadio|wardrobe
libro|book
quaderno|notebook
penna|pen
carta|paper
foto|photo
fotografia|photograph
immagine|picture
parola|word
frase|sentence
domanda|question
risposta|answer
lingua|language; tongue
italiano|Italian
inglese|English
numero|number
lettera|letter
pagina|page
storia|story; history
esempio|example
significato|meaning
scuola|school
universit\xE0|university
insegnante|teacher
studente|student
lezione|lesson
corso|course
esercizio|exercise
lavoro|work, job
ufficio|office
collega|colleague
citt\xE0|city, town
paese|country; village
villaggio|village
strada|road, street
piazza|square
centro|centre
quartiere|neighbourhood
negozio|shop
mercato|market
supermercato|supermarket
ristorante|restaurant
bar|caf\xE9, bar
caff\xE8|coffee
albergo|hotel
hotel|hotel
stazione|station
aeroporto|airport
ospedale|hospital
farmacia|chemist's, pharmacy
banca|bank
museo|museum
chiesa|church
biblioteca|library
parco|park
giardino|garden
spiaggia|beach
mare|sea
montagna|mountain
fiume|river
lago|lake
treno|train
autobus|bus
macchina|car
automobile|car
bicicletta|bicycle
taxi|taxi
aereo|plane
nave|ship
biglietto|ticket
viaggio|journey, trip
fermata|stop
posto|place, seat
indirizzo|address
mappa|map
destra|right
sinistra|left
nord|north
sud|south
ingresso|entrance
uscita|exit
cibo|food
pane|bread
pasta|pasta
riso|rice
pizza|pizza
carne|meat
pesce|fish
pollo|chicken
uovo|egg
formaggio|cheese
latte|milk
burro|butter
yogurt|yoghurt
frutta|fruit
verdura|vegetables
mela|apple
banana|banana
arancia|orange
pomodoro|tomato
patata|potato
insalata|salad
carota|carrot
cipolla|onion
aglio|garlic
olio|oil
sale|salt
pepe|pepper
zucchero|sugar
farina|flour
dolce|sweet; dessert
colazione|breakfast
pranzo|lunch
cena|dinner
piatto|plate, dish
bicchiere|glass
tazza|cup
bottiglia|bottle
forchetta|fork
coltello|knife
cucchiaio|spoon
acqua|water
vino|wine
birra|beer
t\xE8|tea
succo|juice
bevanda|drink
fame|hunger
sete|thirst
gusto|taste, flavour
gelato|ice cream
giorno|day
notte|night
mattina|morning
pomeriggio|afternoon
sera|evening
oggi|today
domani|tomorrow
ieri|yesterday
adesso|now
ora|now; hour
tempo|time; weather
minuto|minute
secondo|second
settimana|week
mese|month
anno|year
weekend|weekend
stagione|season
momento|moment
volta|time (once, twice)
luned\xEC|Monday
marted\xEC|Tuesday
mercoled\xEC|Wednesday
gioved\xEC|Thursday
venerd\xEC|Friday
sabato|Saturday
domenica|Sunday
gennaio|January
febbraio|February
marzo|March
aprile|April
maggio|May
giugno|June
luglio|July
agosto|August
settembre|September
ottobre|October
novembre|November
dicembre|December
primavera|spring
estate|summer
autunno|autumn
inverno|winter
due|two
tre|three
quattro|four
cinque|five
sei|six
sette|seven
otto|eight
nove|nine
dieci|ten
undici|eleven
dodici|twelve
tredici|thirteen
quattordici|fourteen
quindici|fifteen
sedici|sixteen
diciassette|seventeen
diciotto|eighteen
diciannove|nineteen
venti|twenty
trenta|thirty
quaranta|forty
cinquanta|fifty
sessanta|sixty
settanta|seventy
ottanta|eighty
novanta|ninety
cento|a hundred
mille|a thousand
primo|first
terzo|third
ultimo|last
prossimo|next
grande|big
piccolo|small
alto|tall, high
basso|short, low
lungo|long
corto|short
nuovo|new
vecchio|old
giovane|young
bello|beautiful
brutto|ugly
buono|good
cattivo|bad, nasty
facile|easy
difficile|difficult
semplice|simple
importante|important
interessante|interesting
famoso|famous
speciale|special
felice|happy
triste|sad
contento|glad
stanco|tired
malato|ill
sano|healthy
caldo|hot, warm
freddo|cold
fresco|fresh, cool
pulito|clean
sporco|dirty
pieno|full
vuoto|empty
aperto|open
chiuso|closed
libero|free
occupato|busy, taken
pronto|ready
caro|dear, expensive
economico|cheap
rosso|red
blu|blue
verde|green
giallo|yellow
nero|black
bianco|white
grigio|grey
rosa|pink; rose
arancione|orange (colour)
marrone|brown
molto|very, a lot
poco|little, not much
troppo|too much
abbastanza|enough
pi\xF9|more
meno|less
bene|well
male|badly
meglio|better
peggio|worse
sempre|always
mai|never
spesso|often
qualche volta|sometimes
normalmente|usually
gi\xE0|already
ancora|still, again
subito|at once
presto|early, soon
tardi|late
qui|here
qua|here
l\xEC|there
l\xE0|there
dentro|inside
fuori|outside
sopra|on top, above
sotto|under
davanti|in front
dietro|behind
lontano|far
insieme|together
solo|only; alone
prima|before
dopo|after
durante|during
circa|about
forse|maybe
davvero|really
corpo|body
testa|head
viso|face
faccia|face
occhio|eye
orecchio|ear
naso|nose
bocca|mouth
dente|tooth
capelli|hair
mano|hand
braccio|arm
gamba|leg
piede|foot
cuore|heart
stomaco|stomach
schiena|back
dito|finger
collo|neck
sangue|blood
medico|doctor
dottore|doctor
medicina|medicine
dolore|pain
problema|problem
salute|health
aiuto|help
emergenza|emergency
paura|fear
bisogno|need
sole|sun
luna|moon
stella|star
cielo|sky
nuvola|cloud
pioggia|rain
neve|snow
vento|wind
aria|air
fuoco|fire
terra|earth, ground
albero|tree
fiore|flower
erba|grass
bosco|wood
foresta|forest
animale|animal
cane|dog
gatto|cat
uccello|bird
vestito|dress; clothes
maglietta|T-shirt
camicia|shirt
pantaloni|trousers
gonna|skirt
scarpa|shoe
giacca|jacket
cappotto|coat
cappello|hat
borsa|bag
soldi|money
denaro|money
euro|euro
prezzo|price
regalo|present, gift
festa|party
musica|music
canzone|song
film|film
gioco|game
sport|sport
calcio|football
tennis|tennis
piscina|swimming pool
vacanza|holiday
turista|tourist
visita|visit
colore|colour
forma|shape
dimensione|size
parte|part
met\xE0|half
tipo|type, kind
modo|way
oggetto|object
luogo|place
amaro|bitter
salato|salty
piccante|spicy
forte|strong
leggero|light
diverso|different
uguale|the same
`;
var p2=`
accettare|to accept
rifiutare|to refuse
decidere|to decide
riuscire|to manage, to succeed
fallire|to fail
migliorare|to improve
peggiorare|to get worse
spiegare|to explain
descrivere|to describe
raccontare|to tell
discutere|to discuss
esprimere|to express
suggerire|to suggest
consigliare|to advise
promettere|to promise
permettere|to allow
vietare|to forbid
organizzare|to organise
pianificare|to plan
prenotare|to book
confermare|to confirm
cancellare|to cancel, to delete
controllare|to check
verificare|to verify
completare|to complete
ripetere|to repeat
aggiungere|to add
togliere|to take off, to remove
eliminare|to remove
spostare|to move
sistemare|to tidy, to sort out
riparare|to repair
asciugare|to dry
tagliare|to cut
costruire|to build
creare|to create
inventare|to invent
scoprire|to discover
sviluppare|to develop
produrre|to produce
crescere|to grow
aumentare|to increase
diminuire|to decrease
accadere|to happen
capitare|to happen
apparire|to appear
esistere|to exist
dipendere|to depend
ottenere|to get, to obtain
ricevere|to receive
offrire|to offer
prestare|to lend
restituire|to give back
condividere|to share
dividere|to divide, to split
raccogliere|to pick, to collect
conservare|to keep
proteggere|to protect
seguire|to follow
guidare|to drive, to guide
attraversare|to cross
raggiungere|to reach
superare|to pass, to overcome
girare|to turn
muoversi|to move
cadere|to fall
saltare|to jump
ballare|to dance
cantare|to sing
ridere|to laugh
sorridere|to smile
piangere|to cry
gridare|to shout
scherzare|to joke
litigare|to argue
scusarsi|to apologise
ringraziare|to thank
salutare|to greet
presentare|to introduce, to present
invitare|to invite
partecipare|to take part
festeggiare|to celebrate
celebrare|to celebrate
sposarsi|to get married
invecchiare|to grow old
guarire|to heal, to recover
ammalarsi|to fall ill
soffrire|to suffer
curare|to treat, to look after
riposarsi|to rest
rilassarsi|to relax
divertirsi|to have fun
preoccuparsi|to worry
arrabbiarsi|to get angry
annoiarsi|to get bored
innamorarsi|to fall in love
fidarsi|to trust
sperare|to hope
desiderare|to wish
sognare|to dream
immaginare|to imagine
notare|to notice
osservare|to observe
riconoscere|to recognise
distinguere|to tell apart
confrontare|to compare
considerare|to consider
giudicare|to judge
valutare|to assess
dimostrare|to show, to prove
includere|to include
escludere|to exclude
contenere|to contain
appartenere|to belong
possedere|to own
rappresentare|to represent
significare|to mean
tradurre|to translate
pronunciare|to pronounce
correggere|to correct
necessario|necessary
utile|useful
inutile|useless
possibile|possible
impossibile|impossible
probabile|likely
improbabile|unlikely
normale|normal
strano|strange
particolare|particular
comune|common
raro|rare
simile|similar
contrario|opposite
intero|whole
completo|complete
principale|main
generale|general
personale|personal
privato|private
pubblico|public
sociale|social
culturale|cultural
storico|historical
moderno|modern
antico|ancient
tradizionale|traditional
originale|original
naturale|natural
artificiale|artificial
reale|real
falso|false
vero|true
sicuro|safe, sure
pericoloso|dangerous
tranquillo|quiet, calm
rumoroso|noisy
silenzioso|silent
pesante|heavy
debole|weak
morbido|soft
duro|hard
sottile|thin
spesso|thick
stretto|narrow, tight
largo|wide
profondo|deep
superficiale|shallow
luminoso|bright
scuro|dark
chiaro|clear, light
brillante|bright, shiny
colorato|colourful
elegante|elegant
comodo|comfortable
scomodo|uncomfortable
gentile|kind
educato|polite
maleducato|rude
simpatico|nice
antipatico|unpleasant
generoso|generous
egoista|selfish
onesto|honest
sincero|sincere
bugiardo|liar; lying
intelligente|clever
stupido|stupid
curioso|curious
creativo|creative
coraggioso|brave
timido|shy
paziente|patient
impaziente|impatient
serio|serious
divertente|funny, fun
calmo|calm
nervoso|nervous
preoccupato|worried
arrabbiato|angry
deluso|disappointed
sorpreso|surprised
soddisfatto|satisfied
orgoglioso|proud
geloso|jealous
emozionato|excited
fortunato|lucky
sfortunato|unlucky
responsabile|responsible
indipendente|independent
disponibile|available, helpful
impegnato|busy
capace|able
incapace|unable
esperto|expert
inesperto|inexperienced
esperienza|experience
occasione|chance, occasion
opportunit\xE0|opportunity
possibilit\xE0|possibility
scelta|choice
decisione|decision
consiglio|advice
suggerimento|suggestion
opinione|opinion
idea|idea
motivo|reason
ragione|reason
causa|cause
conseguenza|consequence
risultato|result
effetto|effect
soluzione|solution
errore|mistake
successo|success
fallimento|failure
differenza|difference
somiglianza|likeness
relazione|relationship
rapporto|relationship
legame|bond, link
collegamento|connection
confronto|comparison
cambiamento|change
sviluppo|development
progresso|progress
obiettivo|goal
scopo|purpose
progetto|project
piano|plan
programma|programme
attivit\xE0|activity
compito|task; homework
responsabilit\xE0|responsibility
impegno|commitment
tentativo|attempt
conoscenza|knowledge
capacit\xE0|ability
abilit\xE0|skill
talento|talent
competenza|skill, competence
qualit\xE0|quality
caratteristica|feature
comportamento|behaviour
abitudine|habit
carattere|character
personalit\xE0|personality
atteggiamento|attitude
sentimento|feeling
emozione|emotion
pensiero|thought
memoria|memory
ricordo|memory (of something)
sogno|dream
desiderio|wish
felicit\xE0|happiness
tristezza|sadness
gioia|joy
rabbia|anger
sorpresa|surprise
vergogna|shame
amore|love
odio|hate
speranza|hope
fiducia|trust
rispetto|respect
pazienza|patience
coraggio|courage
libert\xE0|freedom
pace|peace
guerra|war
giustizia|justice
verit\xE0|truth
bugia|lie
societ\xE0|society
comunit\xE0|community
popolazione|population
cittadino|citizen
cittadina|citizen (female)
straniero|foreigner
straniera|foreigner (female)
residente|resident
abitante|inhabitant
governo|government
stato|state
nazione|nation
regione|region
provincia|province
capitale|capital
confine|border
territorio|territory
continente|continent
legge|law
regola|rule
diritto|right
obbligo|obligation
permesso|permission
divieto|ban
documento|document
passaporto|passport
firma|signature
cultura|culture
tradizione|tradition
costume|custom; costume
usanza|custom
cerimonia|ceremony
religione|religion
arte|art
letteratura|literature
scienza|science
pittura|painting
scultura|sculpture
architettura|architecture
teatro|theatre
cinema|cinema
danza|dance
opera|opera; work
spettacolo|show
artista|artist
pittore|painter
scrittore|writer
autore|author
poeta|poet
attore|actor
attrice|actress
cantante|singer
musicista|musician
regista|director (film)
ricercatore|researcher
scienziato|scientist
inventore|inventor
ingegnere|engineer
architetto|architect
avvocato|lawyer
giudice|judge
giornalista|journalist
imprenditore|entrepreneur
direttore|director, manager
professione|profession
carriera|career
mestiere|trade, craft
contratto|contract
stipendio|salary
salario|wage
guadagno|earnings
spesa|shopping; expense
risparmio|saving
investimento|investment
azienda|company
impresa|business
dipendente|employee
datore|employer (datore di lavoro)
cliente|customer
capo|boss
dirigente|manager
squadra|team
riunione|meeting
appuntamento|appointment
colloquio|interview
presentazione|presentation
messaggio|message
email|email
chiamata|call
comunicazione|communication
sito|website, site
rete|network; net
internet|internet
applicazione|app
schermo|screen
tastiera|keyboard
password|password
file|file
cartella|folder
notizia|news
articolo|article
giornale|newspaper
rivista|magazine
pubblicit\xE0|advert
informazione|information
fonte|source
ricerca|research, search
intervista|interview
evento|event
avvenimento|event
situazione|situation
circostanza|circumstance
condizione|condition
periodo|period
epoca|era
secolo|century
passato|past
futuro|future
inizio|beginning
fine|end
durata|length (of time)
scadenza|deadline
ritardo|delay
anticipo|advance (in anticipo: early)
pausa|break
intervallo|interval
attesa|wait
servizio|service
assistenza|assistance
prenotazione|booking
conferma|confirmation
cancellazione|cancellation
disponibilit\xE0|availability
richiesta|request
offerta|offer
acquisto|purchase
vendita|sale
prodotto|product
materiale|material
strumento|tool; instrument
attrezzo|tool
dispositivo|device
apparecchio|appliance
tecnologia|technology
invenzione|invention
fabbrica|factory
laboratorio|laboratory
edificio|building
palazzo|building, palace
castello|castle
torre|tower
ponte|bridge
monumento|monument
statua|statue
fontana|fountain
entrata|entrance
corridoio|corridor
scala|stairs; ladder
ascensore|lift
soffitto|ceiling
tetto|roof
balcone|balcony
cortile|courtyard
terrazza|terrace
soggiorno|living room; stay
salotto|living room
poltrona|armchair
scaffale|shelf
cassetto|drawer
specchio|mirror
frigorifero|fridge
forno|oven
fornello|hob, stove
lavandino|sink
lavatrice|washing machine
lavastoviglie|dishwasher
riscaldamento|heating
ventilatore|fan
lampada|lamp
presa|socket; grip
cuscino|pillow, cushion
coperta|blanket
lenzuolo|sheet
asciugamano|towel
sapone|soap
shampoo|shampoo
spazzolino|toothbrush
dentifricio|toothpaste
pettine|comb
rasoio|razor
tessuto|fabric
cotone|cotton
lana|wool
pelle|skin; leather
seta|silk
taglia|size (clothes)
misura|size, measure
modello|model
marca|brand
campagna|countryside
collina|hill
valle|valley
pianura|plain
costa|coast
isola|island
deserto|desert
oceano|ocean
vulcano|volcano
roccia|rock
pietra|stone
sabbia|sand
fango|mud
polvere|dust
ghiaccio|ice
temperatura|temperature
clima|climate
ambiente|environment
natura|nature
pianta|plant
radice|root
foglia|leaf
ramo|branch
seme|seed
frutto|fruit
raccolto|harvest
campo|field
fattoria|farm
contadino|farmer
cavallo|horse
mucca|cow
pecora|sheep
capra|goat
maiale|pig
coniglio|rabbit
topo|mouse
insetto|insect
farfalla|butterfly
ape|bee
orso|bear
lupo|wolf
volpe|fox
cervo|deer
leone|lion
tigre|tiger
elefante|elephant
scimmia|monkey
serpente|snake
tartaruga|tortoise, turtle
alimentazione|diet, nutrition
dieta|diet
ingrediente|ingredient
ricetta|recipe
porzione|portion
quantit\xE0|quantity
sapore|flavour
profumo|scent
odore|smell
consistenza|texture
antipasto|starter
contorno|side dish
dessert|dessert
spuntino|snack
merenda|afternoon snack
aperitivo|aperitif
specialit\xE0|speciality
bollire|to boil
friggere|to fry
arrostire|to roast
mescolare|to mix, to stir
versare|to pour
assaggiare|to taste
riscaldare|to heat up
congelare|to freeze
acido|sour
crudo|raw
cotto|cooked
maturo|ripe
scaduto|out of date
malattia|illness
sintomo|symptom
febbre|fever
raffreddore|cold
influenza|flu
tosse|cough
ferita|wound
incidente|accident
cura|cure, care
trattamento|treatment
terapia|therapy
farmaco|medicine, drug
prescrizione|prescription
compressa|tablet
allergia|allergy
infezione|infection
guarigione|recovery
prevenzione|prevention
energia|energy
forza|strength
movimento|movement
allenamento|training
gara|race, competition
partita|match
vittoria|victory
sconfitta|defeat
campione|champion
atleta|athlete
allenatore|coach
competizione|competition
premio|prize
medaglia|medal
record|record
sfida|challenge
rischio|risk
traffico|traffic
trasporto|transport
autostrada|motorway
incrocio|crossroads
semaforo|traffic lights
marciapiede|pavement
parcheggio|car park
benzina|petrol
motore|engine
ruota|wheel
bagaglio|luggage
valigia|suitcase
zaino|backpack
partenza|departure
arrivo|arrival
destinazione|destination
percorso|route
itinerario|itinerary
coincidenza|connection; coincidence
vantaggio|advantage
svantaggio|disadvantage
beneficio|benefit
danno|damage
valore|value
costo|cost
sconto|discount
tassa|tax
conto|bill
certamente|certainly
probabilmente|probably
sicuramente|surely
soprattutto|above all
specialmente|especially
finalmente|finally, at last
recentemente|recently
immediatamente|immediately
improvvisamente|suddenly
lentamente|slowly
rapidamente|quickly
facilmente|easily
difficilmente|hardly
chiaramente|clearly
esattamente|exactly
direttamente|directly
completamente|completely
generalmente|generally
personalmente|personally
inoltre|moreover
quindi|so
dunque|so, therefore
infatti|in fact
comunque|anyway
invece|instead
altrimenti|otherwise
oppure|or
almeno|at least
quasi|almost
mentre|while
siccome|since
appena|as soon as; just
finch\xE9|until
ovunque|everywhere
parecchio|quite a lot
soltanto|only
nemmeno|not even
neanche|not even
`;
var u2=`
Ciao!|Hi! / Bye!
Buongiorno!|Good morning!
Buonasera!|Good evening!
Buonanotte!|Good night!
Arrivederci!|Goodbye!
A presto!|See you soon!
A domani!|See you tomorrow!
Ci vediamo!|See you!
Per favore.|Please.
Grazie mille!|Thanks a lot!
Prego.|You're welcome.
Scusa.|Sorry. / Excuse me.
Scusi.|Excuse me. (formal)
Mi dispiace.|I'm sorry.
Non c'\xE8 problema.|No problem.
Va bene.|OK.
D'accordo.|Agreed.
Certo!|Of course!
Non lo so.|I don't know.
Mi chiamo...|My name is...
Come ti chiami?|What's your name?
Piacere!|Nice to meet you!
Piacere di conoscerti.|Pleased to meet you.
Come stai?|How are you?
Sto bene, grazie.|I'm fine, thanks.
E tu?|And you?
Come va?|How's it going?
Tutto bene?|All good?
Cos\xEC cos\xEC.|So-so.
Di dove sei?|Where are you from?
Sono di...|I'm from...
Dove abiti?|Where do you live?
Abito a...|I live in...
Quanti anni hai?|How old are you?
Ho ... anni.|I'm ... years old.
Che lavoro fai?|What do you do?
Lavoro come...|I work as...
Studio...|I study...
Parlo un po' italiano.|I speak a little Italian.
Sto imparando l'italiano.|I'm learning Italian.
Non capisco.|I don't understand.
Non ho capito.|I didn't understand.
Puoi ripetere?|Can you repeat that?
Puoi parlare pi\xF9 lentamente?|Can you speak more slowly?
Come si dice ... in italiano?|How do you say ... in Italian?
Che cosa significa?|What does it mean?
Come si scrive?|How do you spell it?
Ho una domanda.|I have a question.
Non ricordo.|I don't remember.
Non importa.|It doesn't matter.
Che cos'\xE8?|What is it?
Chi \xE8?|Who is it?
Dove siamo?|Where are we?
Dove si trova...?|Where is...?
Dov'\xE8 il bagno?|Where's the toilet?
Come arrivo a...?|How do I get to...?
\xC8 lontano?|Is it far?
\xC8 vicino?|Is it near?
A destra.|On the right.
A sinistra.|On the left.
Sempre dritto.|Straight on.
Sono qui.|I'm here.
Andiamo!|Let's go!
Vieni con me!|Come with me!
Aspetta un momento!|Wait a moment!
Un momento, per favore.|One moment, please.
Ho fame.|I'm hungry.
Ho sete.|I'm thirsty.
Ho sonno.|I'm sleepy.
Ho freddo.|I'm cold.
Ho caldo.|I'm hot.
Ho paura.|I'm scared.
Ho bisogno di aiuto.|I need help.
Mi piace.|I like it.
Non mi piace.|I don't like it.
Mi piace molto.|I like it a lot.
Mi piacciono...|I like... (plural)
Preferisco...|I prefer...
Vorrei...|I'd like...
Voglio...|I want...
Posso...?|Can I...?
Puoi aiutarmi?|Can you help me?
Devo andare.|I have to go.
Non posso.|I can't.
Non voglio.|I don't want to.
Non c'\xE8.|It's not here.
C'\xE8...|There is...
Ci sono...|There are...
Quanto costa?|How much is it?
Quanto viene?|How much does it come to?
\xC8 troppo caro.|It's too expensive.
Posso pagare con la carta?|Can I pay by card?
Il conto, per favore.|The bill, please.
Un tavolo per due, per favore.|A table for two, please.
Vorrei ordinare.|I'd like to order.
Prendo questo.|I'll have this.
Per me...|For me...
Buon appetito!|Enjoy your meal!
\xC8 buonissimo!|It's delicious!
Ancora un po', per favore.|A little more, please.
Basta cos\xEC, grazie.|That's enough, thanks.
Che ore sono?|What time is it?
A che ora?|At what time?
Che giorno \xE8 oggi?|What day is it today?
Oggi \xE8...|Today is...
Domani mattina.|Tomorrow morning.
Ieri sera.|Last night.
Questa settimana.|This week.
Il prossimo mese.|Next month.
Ogni giorno.|Every day.
Una volta.|Once.
Due volte.|Twice.
Per quanto tempo?|For how long?
Da quanto tempo?|Since when? / For how long?
Non ho tempo.|I don't have time.
Sono in ritardo.|I'm late.
\xC8 tardi.|It's late.
\xC8 presto.|It's early.
Sono pronto.|I'm ready.
Sei pronto?|Are you ready?
Che bello!|How lovely!
Che interessante!|How interesting!
Che peccato!|What a pity!
Che sorpresa!|What a surprise!
Buona fortuna!|Good luck!
Buon viaggio!|Have a good trip!
Buon compleanno!|Happy birthday!
Tanti auguri!|Best wishes!
Buona giornata!|Have a nice day!
Buona serata!|Have a nice evening!
Mi fa piacere.|I'm glad.
Hai ragione.|You're right.
Non \xE8 vero.|It's not true.
Secondo me...|In my opinion...
Penso di s\xEC.|I think so.
Penso di no.|I don't think so.
Non sono sicuro.|I'm not sure.
\xC8 possibile.|It's possible.
Dipende.|It depends.
Perch\xE9 no?|Why not?
`;
var m2=`
A mio parere...|In my view...
Penso che...|I think that...
Credo che...|I believe that...
Mi sembra che...|It seems to me that...
Sono d'accordo.|I agree.
Non sono d'accordo.|I disagree.
Hai perfettamente ragione.|You're absolutely right.
Non credo proprio.|I really don't think so.
Dipende dalla situazione.|It depends on the situation.
Da una parte...|On the one hand...
Dall'altra parte...|On the other hand...
Per esempio...|For example...
In generale...|In general...
In particolare...|In particular...
Prima di tutto...|First of all...
Prima di...|Before...
Dopo aver...|After having...
Alla fine...|In the end...
In conclusione...|In conclusion...
In altre parole...|In other words...
Per questo motivo...|For this reason...
Di conseguenza...|As a result...
Grazie a...|Thanks to...
A causa di...|Because of...
Invece di...|Instead of...
A differenza di...|Unlike...
Rispetto a...|Compared to...
Per quanto riguarda...|As far as ... is concerned...
A proposito di...|Speaking of...
In base a...|Based on...
In questo caso...|In this case...
In ogni caso...|In any case...
In ogni modo...|Anyway...
In realt\xE0...|Actually...
A dire il vero...|To tell the truth...
Per essere sincero...|To be honest...
A quanto pare...|Apparently...
Per fortuna!|Luckily!
Purtroppo...|Unfortunately...
Che sfortuna!|What bad luck!
Meno male!|Thank goodness!
Non vedo l'ora!|I can't wait!
Ho cambiato idea.|I've changed my mind.
Mi sono reso conto che...|I realised that...
Mi sono resa conto che...|I realised that... (female)
Ho deciso di...|I've decided to...
Sto pensando di...|I'm thinking of...
Ho intenzione di...|I intend to...
Ho voglia di...|I feel like...
Sono felice di...|I'm happy to...
Sono stanco di...|I'm tired of...
Sono abituato a...|I'm used to...
Sono abituata a...|I'm used to... (female)
Mi interessa...|I'm interested in...
Mi preoccupa...|It worries me...
Mi sorprende...|It surprises me...
Mi d\xE0 fastidio...|It bothers me...
Mi fa ridere.|It makes me laugh.
Mi fa paura.|It scares me.
Non ne ho idea.|I have no idea.
Ne vale la pena.|It's worth it.
Non c'entra niente.|It has nothing to do with it.
Fa lo stesso.|It makes no difference.
Non \xE8 necessario.|It's not necessary.
\xC8 necessario...|It's necessary...
\xC8 importante...|It's important...
\xC8 meglio...|It's better...
\xC8 difficile...|It's hard...
\xC8 facile...|It's easy...
Sarebbe bello...|It would be nice...
Sarebbe meglio...|It would be better...
Mi piacerebbe...|I'd love to...
Preferirei...|I'd rather...
Vorrei sapere...|I'd like to know...
Potresti spiegarmi...?|Could you explain...?
Potresti aiutarmi?|Could you help me?
Ti dispiace se...?|Do you mind if...?
Le dispiace se...?|Do you mind if...? (formal)
Posso chiederti una cosa?|Can I ask you something?
Posso farti una domanda?|Can I ask you a question?
Che ne pensi?|What do you think?
Che cosa ne dici?|What do you say?
Sei sicuro?|Are you sure?
Sei sicura?|Are you sure? (to a woman)
Come mai?|How come?
In che senso?|In what sense?
Cosa intendi?|What do you mean?
Puoi fare un esempio?|Can you give an example?
Non ho capito bene.|I didn't quite understand.
Se ho capito bene...|If I understood correctly...
Fammi capire.|Let me get this straight.
Lasciami pensare.|Let me think.
Aspetta un attimo.|Wait a second.
Un attimo solo.|Just a second.
Non ti preoccupare.|Don't worry.
Non si preoccupi.|Don't worry. (formal)
Stai tranquillo.|Relax.
Stai tranquilla.|Relax. (to a woman)
Non fa niente.|Never mind.
Mi dispiace molto.|I'm very sorry.
Ti chiedo scusa.|I apologise.
Non l'ho fatto apposta.|I didn't do it on purpose.
\xC8 colpa mia.|It's my fault.
Non \xE8 colpa tua.|It's not your fault.
Che cosa \xE8 successo?|What happened?
Come \xE8 andata?|How did it go?
\xC8 andato tutto bene.|Everything went well.
Non \xE8 andata bene.|It didn't go well.
\xC8 successo qualcosa.|Something happened.
Non \xE8 successo niente.|Nothing happened.
C'\xE8 stato un problema.|There was a problem.
C'\xE8 stato un errore.|There was a mistake.
Ho avuto un problema.|I had a problem.
Ho perso...|I've lost...
Ho dimenticato...|I've forgotten...
Mi sono dimenticato di...|I forgot to...
Mi sono dimenticata di...|I forgot to... (female)
Mi sono accorto che...|I noticed that...
Mi sono accorta che...|I noticed that... (female)
Per la prima volta.|For the first time.
Per l'ultima volta.|For the last time.
La maggior parte...|Most...
Una parte di...|Part of...
Un sacco di...|Loads of...
Un po' di...|A bit of...
Pi\xF9 o meno.|More or less.
Il prima possibile.|As soon as possible.
Il pi\xF9 presto possibile.|As early as possible.
Prima o poi.|Sooner or later.
Di tanto in tanto.|From time to time.
Ogni tanto.|Every now and then.
Da quando...|Since...
Da allora...|Since then...
Fino a quando...?|Until when...?
Da quanto tempo...?|How long...?
Da poco.|Recently.
Poco fa.|A little while ago.
Qualche giorno fa.|A few days ago.
La settimana scorsa.|Last week.
Il mese scorso.|Last month.
L'anno scorso.|Last year.
Tra qualche giorno.|In a few days.
Fra poco.|Soon.
In questo momento.|Right now.
Allo stesso tempo.|At the same time.
Nel frattempo.|Meanwhile.
In quel momento.|At that moment.
A quel tempo.|At that time.
Una volta...|Once...
C'era una volta...|Once upon a time...
Da bambino...|As a child...
Da bambina...|As a child... (girl)
Quando ero piccolo...|When I was little...
Quando ero piccola...|When I was little... (girl)
Quando avevo ... anni...|When I was ... years old...
Se possibile...|If possible...
Se vuoi...|If you like...
Se hai tempo...|If you have time...
Al posto tuo...|If I were you...
In caso di...|In case of...
Senza dubbio.|Without a doubt.
Non necessariamente.|Not necessarily.
Non proprio.|Not really.
Non ancora.|Not yet.
Non pi\xF9.|Not any more.
Non sempre.|Not always.
Non del tutto.|Not entirely.
Per niente.|Not at all.
Assolutamente s\xEC.|Absolutely.
Assolutamente no.|Absolutely not.
\xC8 proprio cos\xEC.|That's exactly it.
Non \xE8 cos\xEC semplice.|It's not that simple.
Chi lo sa?|Who knows?
Vedremo!|We'll see!
Speriamo bene!|Let's hope so!
Magari!|If only!
Figurati!|Don't mention it!
Ci mancherebbe!|Of course! / Not at all!
Lascia perdere.|Forget it.
Dai un'occhiata.|Have a look.
Fammi sapere.|Let me know.
Ci penso io.|I'll take care of it.
Ci penso su.|I'll think about it.
Ce la faccio.|I can do it.
Non ce la faccio.|I can't manage.
Ho finito di...|I've finished...
Ho appena finito di...|I've just finished...
Sto per...|I'm about to...
Continuo a...|I keep...
Comincio a...|I start to...
Provo a...|I try to...
Riesco a...|I manage to...
Non riesco a...|I can't manage to...
Ho smesso di...|I've stopped...
Mi sono messo a...|I started to...
Mi sono messa a...|I started to... (female)
Ci vuole tempo.|It takes time.
Ci vuole pazienza.|It takes patience.
Ci vogliono...|It takes... (plural)
Mi serve...|I need...
Mi servono...|I need... (plural)
Mi manca...|I miss... / I'm missing...
Mi mancano...|I miss... (plural)
Mi \xE8 piaciuto.|I liked it.
Mi \xE8 piaciuta.|I liked it. (feminine thing)
Mi sono divertito.|I had fun.
Mi sono divertita.|I had fun. (female)
\xC8 stata una bella esperienza.|It was a great experience.
\xC8 stato interessante.|It was interesting.
Non me l'aspettavo.|I didn't expect that.
In poche parole...|In a few words...
Tutto sommato...|All in all...
`;
function th(e,a,i){return e.trim().split(`
`).map(t=>t.split("|")).filter(t=>t.length>=2).map(([t,o])=>({it:t.trim(),en:o.trim(),level:a,kind:i}))}
var h2=new Set,yE=e=>!h2.has(e.it.toLowerCase())&&!!h2.add(e.it.toLowerCase()),cr=[...th(d2,"A1","word"),...th(u2,"A1","phrase"),...th(p2,"A2","word"),...th(m2,"A2","phrase")].filter(yE),zd=Object.fromEntries(cr.map(e=>[e.it,e])),wE=cr.findIndex(e=>e.it==="essere"),pb=new Set(cr.slice(0,wE).map(e=>e.it));
pb.add("tra");
pb.add("fra");
var Pd=e=>e.kind==="phrase"||!pb.has(e.it)&&e.it.length>2,oh=(e,a)=>{var i,t;return((t=(i=e.cards[a])==null?void 0:i.stage)!=null?t:0)>=4},kE=e=>e.replace(/\.\.\.|…/g," ").replace(/[!?.]+$/g,"").replace(/\s+/g," ").trim().toLowerCase();
function nh(e,a){var t,o;return((o=(t=e.profile)==null?void 0:t.startLevel)!=null?o:"A1")==="A1"?{main:a==="A1"?["A1"]:["A1","A2"],sprinkle:[]}:{main:["A2"],sprinkle:["A1"]}}
function xE(e){return e.parts.flatMap(a=>ht(a).flatMap(i=>i.type==="p"?i.sentences:[])).filter(a=>!a.bridge)}
function g2(e,a,i){var r;let t=xE(e);if(a.kind==="phrase"){let s=kE(a.it);if(s.length<4)return;let l=t.find(d=>Ye(d.it).toLowerCase().includes(s));return l&&{it:Ye(l.it),en:l.en}}let o=new Set([a.it.toLowerCase(),...(r=i.get(a.it.toLowerCase()))!=null?r:[]]),n=t.find(s=>Ye(s.it).toLowerCase().split(/[^\p{L}']+/u).some(l=>o.has(l)||o.has(l.replace(/^\p{L}+'/u,""))));return n&&{it:Ye(n.it),en:n.en}}
function _E(e){var i,t;let a=new Map;for(let[o,n]of Object.entries(e.annotations)){let r=(i=n.lemma)==null?void 0:i.toLowerCase();r&&a.set(r,[...(t=a.get(r))!=null?t:[],o.toLowerCase()])}return a}
function IE(e){let a=7;for(let i of e)a=a*31+i.charCodeAt(0)>>>0;return a}
function ub(e){let a=[...e.practice1,...e.practice2,...e.parts.flatMap(t=>ht(t).flatMap(o=>o.type==="exercise"?[o.ex]:[]))],i=[];for(let t of a)if(t.kind==="vocab"&&(t.mode==="recall"&&i.push({it:t.answer,en:t.en}),t.mode==="translate"))for(let o of t.items)i.push({it:o.answer,en:o.en});return i}
function f2(e,a,i=5){var g,m;let t=_E(e),{main:o,sprinkle:n}=nh(a,e.level),r=e.level==="A1"?3:2,s=b=>!oh(a,b.it),d=cr.filter(b=>Pd(b)&&s(b)&&(o.includes(b.level)||n.includes(b.level))).map(b=>({c:b,ex:g2(e,b,t)})).filter(b=>b.ex).sort((b,f)=>(a.cards[f.c.it]?1:0)-(a.cards[b.c.it]?1:0)||(f.c.kind==="phrase"?1:0)-(b.c.kind==="phrase"?1:0)||(o.includes(b.c.level)?0:1)-(o.includes(f.c.level)?0:1)),c=[],p=b=>c.some(f=>f.it.toLowerCase()===b.toLowerCase());for(let{c:b,ex:f}of d){if(c.length>=r)break;n.includes(b.level)&&c.some(h=>{var y;return((y=zd[h.it])==null?void 0:y.level)===b.level})||c.push({it:b.it,en:b.en,kind:b.kind,core:!0,example:f})}let u=i-Math.max(0,r-c.length),v=[...ub(e),...e.hook.warmup.map(b=>({it:b.it,en:b.en})),...e.phrases.map(b=>({it:b.it,en:b.en}))];for(let b of v){if(c.length>=u)break;let f=b.it.replace(/^(il|lo|la|i|gli|le|l')\s*/i,"");p(b.it)||p(f)||oh(a,b.it)||c.push({it:b.it,en:b.en,kind:b.it.includes(" ")&&!/^(il|lo|la|i|gli|le|un|uno|una)\s/i.test(b.it)?"phrase":"word",core:!!zd[f],example:g2(e,{it:f,kind:"word"},t)})}if(c.length<i){let b=cr.filter(h=>h.kind==="word"&&Pd(h)&&o.includes(h.level)&&s(h)&&!p(h.it)),f=IE(e.id+((m=(g=a.profile)==null?void 0:g.startLevel)!=null?m:""))%Math.max(1,b.length);for(let h=0;h<b.length&&c.length<i;h++){let y=b[(f+h)%b.length];c.push({it:y.it,en:y.en,kind:y.kind,core:!0})}}return c.slice(0,i)}
function rh(e,a=30){return cr.filter(i=>i.level===e&&i.kind==="word"&&Pd(i)).slice(0,a*3).filter((i,t)=>t%3===0).map(i=>Js(i.it,i.en,{kind:i.kind}))}
var yi=E(we());
var sa=E(F());
function y2({id:e,words:a}){let{result:i,done:t}=ge(),{advanceWord:o}=oe(),n=je(),r=t.has(e),s=(0,yi.useMemo)(()=>bi(a.map((S,C)=>C),Wi(e+a.map(S=>S.it).join())),[e,a]),[l,d]=(0,yi.useState)(r?a.map((S,C)=>C):[]),[c,p]=(0,yi.useState)(null),[u,v]=(0,yi.useState)(null),[g,m]=(0,yi.useState)(0),b=(0,yi.useRef)();(0,yi.useEffect)(()=>()=>clearTimeout(b.current),[]);let f=S=>{p(S),v(null),xe(a[S].it,.85)},h=S=>{c===null||l.includes(S)||(S===c?(d(C=>[...C,S]),p(null)):(m(C=>C+1),v(S),b.current=setTimeout(()=>v(null),900)))},y=(0,yi.useMemo)(()=>bi(a.map((S,C)=>C),Wi(e)+3),[e,a]),[k,_]=(0,yi.useState)(r?a.length:0),[x,N]=(0,yi.useState)(null),[R,P]=(0,yi.useState)(r),[hd,setHd]=(0,yi.useState)(r?a.map((S,C)=>C):[]),[sk,setSk]=(0,yi.useState)(!1),z=l.length===a.length,H=!n||k>=a.length,V=y[k];(0,yi.useEffect)(()=>{if(!1){let S=setTimeout(()=>xe(a[y[k]].it,.85),350);return()=>clearTimeout(S)}},[z,k,n,a,y,r]);let q=S=>{S===V?(_(C=>C+1),N(null),setHd(C=>[...C,S])):(m(C=>C+1),N(S))};return(0,yi.useEffect)(()=>{var S,C;if(!(!z||R)){for(let O of a)o(O.it,0,!0,{en:O.en,kind:O.kind,example:(S=O.example)==null?void 0:S.it,sentenceEn:(C=O.example)==null?void 0:C.en});P(!0),i(e,g===0)}},[z,H,R,a,o,i,e,g]),(0,sa.jsxs)(sa.Fragment,{children:[n&&(0,sa.jsxs)("section",{className:"ix ix-words ix-listen","aria-labelledby":`${e}-lq`,children:[(0,sa.jsx)(ze,{id:`${e}-lq`,it:"Ascolta e tocca la parola!",en:"Listen and tap the word!",say:!1}),sk?(0,sa.jsxs)("p",{className:"small muted",children:["Skipped for now. ",(0,sa.jsx)("button",{className:"link-btn small",onClick:()=>setSk(!1),children:"Listen now"})]}):(0,sa.jsxs)(sa.Fragment,{children:[!H&&(0,sa.jsxs)("div",{className:"row",style:{gap:8,margin:"4px 0 12px"},children:[(0,sa.jsxs)("button",{className:"btn sm",onClick:()=>xe(a[V].it,.8),"aria-label":"Listen again",children:[(0,sa.jsx)(Ne,{size:16})," Ascolta"]}),(0,sa.jsxs)("span",{className:"small muted","aria-live":"polite",children:[k+1," / ",a.length]}),(0,sa.jsx)("button",{className:"btn sm ghost",onClick:()=>setSk(!0),children:"Skip"})]}),(0,sa.jsx)("div",{className:"mem-pick",role:"group","aria-label":"Words",children:a.map((S,C)=>(0,sa.jsx)("button",{className:`match-item ${hd.includes(C)?"ok":""} ${x===C?"miss":""}`,disabled:hd.includes(C)||H,onClick:()=>q(C),lang:"it",children:S.it},S.it))})]})]}),(0,sa.jsxs)("section",{className:"ix ix-words","aria-labelledby":`${e}-q`,children:[!z&&(0,sa.jsxs)(sa.Fragment,{children:[(0,sa.jsx)(ze,{id:`${e}-q`,it:"Abbina le parole!",en:"Match the words with their meaning."}),(0,sa.jsxs)("div",{className:"match-cols",children:[(0,sa.jsx)("div",{className:"match-col",role:"group","aria-label":"Italian words",children:a.map((S,C)=>(0,sa.jsx)("button",{className:`match-item ${c===C?"sel":""} ${l.includes(C)?"ok":""}`,"aria-pressed":c===C,disabled:l.includes(C),onClick:()=>f(C),children:(0,sa.jsx)("span",{lang:"it",children:S.it})},S.it))}),(0,sa.jsx)("div",{className:"match-col",role:"group","aria-label":"Meanings",children:s.map(S=>(0,sa.jsx)("button",{className:`match-item right ${l.includes(S)?"ok":""} ${u===S?"miss":""}`,disabled:l.includes(S)||c===null,onClick:()=>h(S),children:a[S].en},S))})]}),(0,sa.jsx)("div",{className:"row",children:(0,sa.jsx)(na,{onShow:()=>{m(S=>S+1),d(a.map((S,C)=>C))}})})]}),z&&(0,sa.jsxs)("div",{className:"words-done",children:[(0,sa.jsx)(ze,{as:"p",className:"serif reveal-it",it:"Bravo! Le trovi in My Words.",en:"Well done! You'll find them in My Words.",say:!1}),(0,sa.jsx)("ul",{className:"words-done-list",children:a.map(S=>(0,sa.jsx)("li",{children:(0,sa.jsx)(ze,{as:"span",className:"serif",it:S.it,en:S.en})},S.it))})]})]})]})}
var ai=E(we());
var Se=E(F()),CE=e=>[...e].reduce((a,i)=>a*31+i.charCodeAt(0)>>>0,7),sh=()=>{var e;return typeof window!="undefined"&&((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)},SE=(e,a)=>e.pick?`${e.pick.before}${a!=null?a:e.pick.words[0].it}${e.pick.after}`:e.gap?`${e.gap.before}${e.gap.answer}${e.gap.after}`:e.options[0].it;
function mb({it:e,en:a,expression:i="pleased",later:t}){let[o,n]=(0,ai.useState)(!1);return(0,Se.jsxs)("div",{className:`chat-row fox glide ${t?"later":""}`,children:[(0,Se.jsx)(Pe,{size:40,expression:i,className:"chat-fox"}),(0,Se.jsxs)("div",{className:"chat-bubble fox",lang:"it",children:[e," ",(0,Se.jsx)(ma,{text:e})," ",(0,Se.jsx)(ba,{open:o,onClick:()=>n(!o)}),o&&(0,Se.jsx)("span",{className:"chat-en",children:a})]})]})}
function AE(){return(0,Se.jsxs)("div",{className:"chat-row fox glide","aria-label":"The fox is typing",children:[(0,Se.jsx)(Pe,{size:40,expression:"thinking",className:"chat-fox"}),(0,Se.jsxs)("div",{className:"chat-bubble fox typing",children:[(0,Se.jsx)("i",{}),(0,Se.jsx)("i",{}),(0,Se.jsx)("i",{})]})]})}
function Sl({block:e}){let{result:a,done:i}=ge(),t=e.turns.length,o=i.has(e.id),[n,r]=(0,ai.useState)(o?t:0),[s,l]=(0,ai.useState)(o?e.turns.map(q=>{var S,C;return(C=(S=q.pick)==null?void 0:S.words[0].it)!=null?C:""}):[]),[d,c]=(0,ai.useState)(!1),[p,u]=(0,ai.useState)(null),[v,g]=(0,ai.useState)(""),[m,b]=(0,ai.useState)(!1),f=(0,ai.useRef)(0),h=(0,ai.useRef)(0),y=(0,ai.useRef)(null),k=(0,ai.useRef)(null),_=(0,ai.useRef)(),x=e.turns[n],N=s.length>n,R=(0,ai.useMemo)(()=>x!=null&&x.pick?bi(x.pick.words.map((q,S)=>S),CE(e.id+n)):[],[x,e.id,n]);(0,ai.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,ai.useEffect)(()=>{var q;(s.length>0||p)&&((q=y.current)==null||q.scrollIntoView({behavior:sh()?"auto":"smooth",block:"nearest"}))},[n,s.length,d,p]);let P=q=>{let S=n+1;a(`${e.id}#${n}`,h.current===0),h.current=0,l(C=>[...C,q]),u(null),g(""),b(!1),window.clearTimeout(_.current),_.current=window.setTimeout(()=>c(!0),sh()?0:450),window.setTimeout(()=>{c(!1),r(S),S===t&&a(e.id,f.current===0)},sh()?0:1300)},z=(q,S)=>{var C;f.current++,h.current++,u({word:q,why:S}),sh()||(C=k.current)==null||C.animate([{transform:"none"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:320,easing:"ease-out"})},H=(q,S)=>{var C,O;return(O=(C=q.pick)==null?void 0:C.words.find(K=>K.it===S))==null?void 0:O.reply},V=(q,S)=>{var Ee,pa,Pa,ui,bt,yt,xi,Ot;let C=S<s.length,O=C?s[S]:p==null?void 0:p.word,K=(ui=(Pa=(Ee=q.pick)==null?void 0:Ee.before)!=null?Pa:(pa=q.gap)==null?void 0:pa.before)!=null?ui:"",me=(Ot=(xi=(bt=q.pick)==null?void 0:bt.after)!=null?xi:(yt=q.gap)==null?void 0:yt.after)!=null?Ot:"";return!q.pick&&!q.gap?C?SE(q,s[S]):null:q.gap&&!C?(0,Se.jsxs)("form",{className:"chat-gap-form",onSubmit:X=>{X.preventDefault();let J=q.gap;_l(v,J.answer,J.alt)==="wrong"?z(v||"\u2026",J.hint):P(J.answer)},children:[K,(0,Se.jsx)("input",{className:"chat-input",value:v,onChange:X=>g(X.target.value),"aria-label":"The missing word",autoComplete:"off",autoCapitalize:"off",spellCheck:!1,placeholder:"\u2026"}),me,(0,Se.jsx)("span",{className:"chat-send-row",children:(0,Se.jsx)("button",{className:"chat-send",type:"submit",disabled:!v.trim(),children:"Invia \u27A4"})})]}):(0,Se.jsxs)(Se.Fragment,{children:[K,(0,Se.jsx)("span",{className:`chat-slot ${C?"sent":O?"filled":""}`,children:O!=null?O:"\xA0"},C?"s":O!=null?O:""),me]})};return(0,Se.jsxs)("section",{className:"ix ix-chat","aria-label":"A short chat with the fox",children:[(0,Se.jsx)("div",{className:"chat-head",children:(0,Se.jsx)("p",{className:"ix-kicker",style:{margin:0},children:"Due chiacchiere con la volpe"})}),(0,Se.jsxs)("div",{className:"chat-log","aria-live":"polite",children:[e.turns.slice(0,Math.min(n+1,t)).map((q,S)=>{var K,me,Ee;let C=H(q,s[S]),O=S<s.length;return(0,Se.jsxs)("div",{className:"chat-turn",children:[(0,Se.jsx)(mb,{it:q.fox.it,en:q.fox.en}),(0,Se.jsx)("div",{className:"chat-row me glide",children:(0,Se.jsxs)("div",{className:`chat-bubble ${O?"me":"draft"}`,lang:"it",ref:O?void 0:k,children:[V(q,S),!O&&m&&(0,Se.jsx)("span",{className:"chat-en",children:(Ee=(K=q.pick)==null?void 0:K.en)!=null?Ee:(me=q.gap)==null?void 0:me.en})]})}),!O&&p&&(0,Se.jsxs)("div",{className:"chat-row fox glide",children:[(0,Se.jsx)(Pe,{size:40,expression:"thinking",className:"chat-fox"}),(0,Se.jsx)("div",{className:"chat-bubble fox oops",children:(0,Se.jsx)("span",{className:"chat-why",children:p.why?`${p.why} Try again!`:"Try again!"})})]},`w${f.current}`),C&&S<n&&(0,Se.jsx)(mb,{it:C.it,en:C.en})]},S)}),d&&(0,Se.jsx)(AE,{}),n===t&&(0,Se.jsx)(mb,{it:e.end.it,en:e.end.en,later:!o}),(0,Se.jsx)("div",{ref:y})]}),x&&(0,Se.jsxs)("div",{className:`chat-tools glide ${N?"out":""}`,children:[x.pick&&(0,Se.jsx)("div",{className:"chat-words",role:"group","aria-label":"Pick the missing word",children:R.map(q=>{let S=x.pick.words[q],C=q===0||x.pick.open;return(0,Se.jsx)("button",{className:`chat-word ${(p==null?void 0:p.word)===S.it?"wrong":""}`,lang:"it",disabled:N,onClick:()=>C?P(S.it):z(S.it,S.why),children:S.it},S.it)})}),null]},n),(0,Se.jsx)("div",{className:"chat-progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":t,"aria-valuenow":s.length,"aria-label":`Reply ${Math.min(s.length+1,t)} of ${t}`,children:e.turns.map((q,S)=>(0,Se.jsx)("span",{className:`chat-pip ${S<s.length?"done":S===n?"now":""}`},S))})]})}
var xa=E(we());
var Li=E(we());
var B=E(F()),Ed=(...e)=>e.filter(Boolean).join(" "),w2="0,-31 12,-25 12,-11 0,-5 -12,-11 -12,-25",NE="0,-31 12,-25 12,-19 6,-15 2,-20 -3,-14 -7,-18 -12,-13 -12,-25",TE="12,-19 12,-11 0,-5 -12,-11 -12,-13 -7,-18 -3,-14 2,-20 6,-15";
function k2({stripes:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("path",{className:"bact-ph-leg",d:"M-5 19 L-14 11 L-19 26 M5 19 L14 11 L19 26 M-3 20 L-8 15 L-9 26 M3 20 L8 15 L9 26"}),(0,B.jsx)("rect",{className:"bact-ph-tail",x:"-5",y:"-3",width:"10",height:"21",rx:"1.5"}),e&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("rect",{className:"bact-ph-s1",x:"-5",y:"0.6",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-s2",x:"-5",y:"6.2",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-s3",x:"-5",y:"11.8",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-tail-edge",x:"-5",y:"-3",width:"10",height:"21",rx:"1.5"})]}),(0,B.jsx)("rect",{className:"bact-ph-plate",x:"-8",y:"17",width:"16",height:"4",rx:"2"}),(0,B.jsx)("rect",{className:"bact-ph-plate",x:"-6.5",y:"-6",width:"13",height:"4",rx:"2"})]})}
function is({stripes:e=!1}){return(0,B.jsxs)("g",{children:[(0,B.jsx)(k2,{stripes:e}),(0,B.jsx)("polygon",{className:"bact-ph-head",points:w2}),(0,B.jsx)("path",{className:"bact-ph-facet",d:"M-12 -25 L0 -19 L12 -25 M0 -19 V-5"})]})}
function as({x:e,y:a,r:i=0,s:t=1,children:o,className:n}){return(0,B.jsx)("g",{className:n,transform:`translate(${e} ${a}) rotate(${i}) scale(${t})`,children:o})}
var LE="M-26 0 C-26 -16 -8 -6 0 -13 C10 -21 28 -14 26 0 C24 14 10 6 0 13 C-10 20 -26 16 -26 0 Z";
function x2({art:e}){switch(e){case"yogurt":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art",children:[(0,B.jsx)("ellipse",{cx:"80",cy:"150",rx:"62",ry:"6",className:"bact-shadow"}),(0,B.jsx)("path",{d:"M30 80 L40 140 Q41 150 52 150 H108 Q119 150 120 140 L130 80 Z",className:"bact-cup"}),(0,B.jsx)("path",{d:"M34.5 104 H125.5 L121.5 128 H38.5 Z",className:"bact-cup-label"}),(0,B.jsx)("circle",{cx:"80",cy:"116",r:"7",className:"bact-cup-mark"}),(0,B.jsx)("ellipse",{cx:"80",cy:"80",rx:"50",ry:"12",className:"bact-cup"}),(0,B.jsx)("ellipse",{cx:"80",cy:"81",rx:"43",ry:"8.5",className:"bact-yogurt"}),(0,B.jsx)("path",{d:"M58 82 q10 -7 20 -1 t22 -2",className:"bact-swirl"}),(0,B.jsx)("path",{d:"M150 50 L190 16",className:"bact-spoon-handle"}),(0,B.jsx)("ellipse",{cx:"136",cy:"56",rx:"27",ry:"15",transform:"rotate(-24 136 56)",className:"bact-spoon"}),(0,B.jsx)("path",{d:"M113 60 C110 44 128 34 142 36 C156 36 162 48 156 56 C150 68 120 74 113 60 Z",className:"bact-yogurt"}),[[124,56,20],[134,46,-30],[142,56,70],[150,46,10],[130,63,-10],[146,42,60]].map(([a,i,t],o)=>(0,B.jsx)("rect",{x:a-3.2,y:i-1.6,width:"6.4",height:"3.2",rx:"1.6",transform:`rotate(${t} ${a} ${i})`,className:"bact-germ"},o)),[[62,80],[92,84],[104,78]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"1.3",className:"bact-germ"},t)),(0,B.jsx)("circle",{cx:"136",cy:"52",r:"31",className:"z-target-ring"})]});case"bacterium":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art",children:[(0,B.jsx)("path",{d:"M160 84 q8 -14 14 0 t12 0 t10 -4",className:"bact-flagellum"}),(0,B.jsx)("path",{d:"M40 42 L36 31 M70 40 V28 M104 40 L106 28 M136 44 L142 33 M44 119 L40 130 M76 121 V133 M110 121 L112 133 M138 117 L144 127",className:"bact-pili"}),(0,B.jsx)("rect",{x:"14",y:"40",width:"150",height:"81",rx:"40.5",className:"bact-wall"}),(0,B.jsx)("rect",{x:"21",y:"47",width:"136",height:"67",rx:"33.5",className:"bact-inside"}),(0,B.jsx)(as,{x:88,y:80,s:1.35,children:(0,B.jsx)("path",{d:LE,className:"bact-dna"})}),[[40,70],[46,94],[134,66],[140,90],[66,60],[116,102],[72,104],[112,58]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"2.6",className:"bact-dot"},t))]});case"phage-land":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("path",{d:"M-10 170 V131 Q100 104 210 131 V170 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M-10 170 V139 Q100 112 210 139 V170 Z",className:"bact-inside"}),(0,B.jsx)("path",{d:"M22 150 q14 -12 28 -2 t26 0",className:"bact-dna"}),(0,B.jsx)("path",{d:"M150 150 q10 -10 22 -3 t20 -2",className:"bact-dna"}),(0,B.jsx)("path",{d:"M100 110 q-7 9 0 18 t0 18",className:"bact-inject"}),(0,B.jsx)("path",{d:"M66 8 v13 M134 8 v13 M56 24 v9 M144 24 v9",className:"bact-motion"}),(0,B.jsxs)(as,{x:100,y:71.5,s:1.8,children:[(0,B.jsx)(is,{}),(0,B.jsx)("path",{d:"M-5 -21 q5 -5 6 1 t5 2 M-5 -13 q4 -4 9 0",className:"bact-ph-dna"})]}),(0,B.jsx)(as,{x:172,y:52,s:.62,r:8,className:"bact-far",children:(0,B.jsx)(is,{})}),(0,B.jsx)(as,{x:26,y:40,s:.5,r:-10,className:"bact-far",children:(0,B.jsx)(is,{})})]});case"phage-copies":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("rect",{x:"6",y:"22",width:"188",height:"116",rx:"58",className:"bact-wall"}),(0,B.jsx)("rect",{x:"13",y:"29",width:"174",height:"102",rx:"51",className:"bact-inside"}),(0,B.jsx)("path",{d:"M34 66 q8 -8 16 0 M150 112 q8 6 16 -2 M96 120 q8 -6 14 2 M158 60 q6 -8 14 -2",className:"bact-dna bact-broken"}),[[104,80,40],[136,86,-30],[64,110,80],[68,50,-60]].map(([a,i,t],o)=>(0,B.jsx)("rect",{x:a-2.5,y:i-8,width:"5",height:"16",rx:"1.5",transform:`rotate(${t} ${a} ${i})`,className:"bact-ph-tail"},o)),[[118,50,20],[150,104,-15],[34,86,10],[98,100,-25]].map(([a,i,t],o)=>(0,B.jsxs)(as,{x:a,y:i+9,r:t,s:.5,children:[(0,B.jsx)("polygon",{className:"bact-ph-head",points:w2}),(0,B.jsx)("path",{className:"bact-ph-facet",d:"M-12 -25 L0 -19 L12 -25 M0 -19 V-5"})]},o)),[[52,70,-25],[88,62,12],[124,110,170],[160,78,35],[76,92,-75],[130,68,-12]].map(([a,i,t],o)=>(0,B.jsx)(as,{x:a,y:i,r:t,s:.5,children:(0,B.jsx)(is,{})},o)),[[44,104],[108,42],[170,96],[146,44],[84,118]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"2.2",className:"bact-dot"},t))]});case"burst":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("polygon",{className:"bact-flash",points:"100,40 109,58 128,50 124,70 146,80 124,90 128,110 109,102 100,120 91,102 72,110 76,90 54,80 76,70 72,50 91,58"}),(0,B.jsxs)("g",{transform:"rotate(-9 40 80) translate(-6 0)",children:[(0,B.jsx)("path",{d:"M72 50 H42 A30 30 0 0 0 42 110 H72 L63 99 L76 89 L62 77 L74 64 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M40 66 q8 -8 16 0 t-4 16",className:"bact-dna bact-broken"})]}),(0,B.jsxs)("g",{transform:"rotate(9 160 80) translate(6 0)",children:[(0,B.jsx)("path",{d:"M128 50 H158 A30 30 0 0 1 158 110 H128 L137 99 L124 89 L138 77 L126 64 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M146 96 q8 6 14 -4",className:"bact-dna bact-broken"})]}),(0,B.jsx)("path",{d:"M100 66 v-10 M100 94 v10 M88 70 l-6 -8 M112 70 l6 -8 M88 90 l-6 8 M112 90 l6 8",className:"bact-motion"}),[[100,26,0,.6],[66,30,-32,.5],[136,32,32,.5],[100,134,180,.6],[64,130,212,.5],[136,130,148,.5]].map(([a,i,t,o],n)=>(0,B.jsx)(as,{x:a,y:i,r:t,s:o,children:(0,B.jsx)(is,{})},n))]})}}
function _2({color:e,className:a}){return(0,B.jsx)("svg",{viewBox:"-28 -42 56 80","aria-hidden":!0,className:Ed("bact-icon bact-phage",`bact-c-${e}`,a),children:(0,B.jsx)("g",{transform:"translate(0 2) scale(1.2)",children:(0,B.jsx)(is,{stripes:!0})})})}
function I2({color:e,className:a}){return(0,B.jsx)("svg",{viewBox:"-28 -42 56 80","aria-hidden":!0,className:Ed("bact-icon bact-phage bact-cut",`bact-c-${e}`,a),children:(0,B.jsxs)("g",{transform:"translate(-1 6) scale(1.08)",children:[(0,B.jsxs)("g",{className:"bact-cut-top",transform:"translate(-3 -1.5) rotate(-14 0 -18)",children:[(0,B.jsx)("polygon",{className:"bact-ph-head",points:NE}),(0,B.jsx)("path",{className:"bact-ph-facet",d:"M-12 -25 L0 -21 L12 -25"})]}),(0,B.jsxs)("g",{className:"bact-cut-bottom",transform:"translate(3 3) rotate(9 0 10)",children:[(0,B.jsx)(k2,{stripes:!0}),(0,B.jsx)("polygon",{className:"bact-ph-head",points:TE})]}),(0,B.jsx)("path",{className:"bact-snip",d:"M-19 -12 l-5 -1 M-18 -7 l-4 3 M18 -22 l5 -2 M19 -16 l5 1"})]})})}
function C2({color:e,className:a}){return(0,B.jsxs)("svg",{viewBox:"0 0 80 108","aria-hidden":!0,className:Ed("bact-icon bact-poster",`bact-c-${e}`,a),children:[(0,B.jsx)("rect",{x:"5",y:"8",width:"70",height:"96",rx:"3",className:"bact-poster-sheet"}),(0,B.jsx)("text",{x:"40",y:"26",textAnchor:"middle",className:"bact-poster-title",children:"RICERCATO"}),(0,B.jsx)("rect",{x:"13",y:"32",width:"54",height:"56",rx:"2",className:"bact-poster-frame"}),(0,B.jsx)("g",{transform:"translate(40 62) scale(0.88)",children:(0,B.jsx)(is,{stripes:!0})}),(0,B.jsx)("path",{d:"M18 95 H62",className:"bact-poster-rule"}),(0,B.jsx)("path",{d:"M26 99.5 H54",className:"bact-poster-rule"}),(0,B.jsx)("circle",{cx:"40",cy:"8.5",r:"5",className:"bact-pin"}),(0,B.jsx)("circle",{cx:"38.6",cy:"7.2",r:"1.5",className:"bact-pin-shine"})]})}
function S2({pic:e,cut:a,className:i}){return(0,B.jsxs)("svg",{viewBox:"0 0 80 108","aria-hidden":!0,className:Ed("bact-icon bact-poster bact-poster-new",i),children:[(0,B.jsx)("rect",{x:"5",y:"8",width:"70",height:"96",rx:"3",className:"bact-poster-sheet"}),(0,B.jsx)("text",{x:"40",y:"26",textAnchor:"middle",className:"bact-poster-title",children:"RICERCATO"}),(0,B.jsx)("rect",{x:"13",y:"32",width:"54",height:"56",rx:"2",className:"bact-poster-frame bact-poster-frame-new"}),e?(0,B.jsx)("text",{x:"40",y:"61",textAnchor:"middle",dominantBaseline:"central",className:"bact-poster-pic",children:e},e):(0,B.jsx)("text",{x:"40",y:"61",textAnchor:"middle",dominantBaseline:"central",className:"bact-poster-q",children:"?"}),e&&a&&(0,B.jsx)("path",{d:"M15 66 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6",className:"bact-poster-snip"},`${e}-cut`),(0,B.jsx)("path",{d:"M18 95 H62",className:"bact-poster-rule"}),(0,B.jsx)("path",{d:"M26 99.5 H54",className:"bact-poster-rule"}),(0,B.jsx)("circle",{cx:"40",cy:"8.5",r:"5",className:"bact-pin"}),(0,B.jsx)("circle",{cx:"38.6",cy:"7.2",r:"1.5",className:"bact-pin-shine"})]})}
function hb({className:e}){return(0,B.jsxs)("svg",{viewBox:"0 0 64 64","aria-hidden":!0,className:Ed("bact-icon bact-scissors",e),children:[(0,B.jsx)("path",{d:"M33 33 L43 43 M31 33 L21 43",className:"bact-sc-arm"}),(0,B.jsx)("circle",{cx:"47",cy:"49",r:"8",className:"bact-sc-ring"}),(0,B.jsx)("circle",{cx:"17",cy:"49",r:"8",className:"bact-sc-ring"}),(0,B.jsx)("polygon",{points:"15,4 38,31 30,37",className:"bact-sc-blade"}),(0,B.jsx)("polygon",{points:"49,4 26,31 34,37",className:"bact-sc-blade"}),(0,B.jsx)("circle",{cx:"32",cy:"31",r:"2.4",className:"bact-sc-pivot"})]})}
var W=E(F()),zE={A:"T",T:"A",C:"G",G:"C"},dr={A:"b-a",T:"b-t",C:"b-c",G:"b-g"};
function PE({art:e}){switch(e){case"body":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsxs)("g",{className:"z-body",children:[(0,W.jsx)("circle",{cx:"100",cy:"24",r:"15"}),(0,W.jsx)("path",{d:"M100 50 V96",strokeWidth:"34"}),(0,W.jsx)("path",{d:"M80 52 L66 96 M120 52 L134 96",strokeWidth:"11"}),(0,W.jsx)("path",{d:"M91 104 L88 148 M109 104 L112 148",strokeWidth:"14"})]}),(0,W.jsx)("circle",{cx:"110",cy:"72",r:"8",className:"z-target"})]});case"cell":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("ellipse",{cx:"100",cy:"80",rx:"84",ry:"66",className:"z-cell"}),[[44,52],[150,60],[60,118],[146,116],[96,34]].map(([a,i],t)=>(0,W.jsx)("ellipse",{cx:a,cy:i,rx:"9",ry:"5",className:"z-organelle",transform:`rotate(${t*37} ${a} ${i})`},t)),(0,W.jsx)("circle",{cx:"104",cy:"84",r:"30",className:"z-nucleus"}),(0,W.jsx)("circle",{cx:"104",cy:"84",r:"30",className:"z-target-ring"})]});case"nucleus":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("circle",{cx:"100",cy:"80",r:"70",className:"z-nucleus"}),[0,1,2,3,4,5].map(a=>(0,W.jsx)("path",{d:`M${50+a*17} ${40+a%2*14} q 12 ${22+a*3} -4 ${44-a*2} t 8 ${30-a}`,className:`z-thread t${a%3}`},a)),(0,W.jsx)("g",{transform:"translate(120 90) rotate(20)",children:(0,W.jsx)("path",{d:"M-12 -18 L12 18 M12 -18 L-12 18",className:"z-chromo-small"})})]});case"chromosome":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("path",{d:"M62 16 C 96 60, 96 100, 62 144",className:"z-chromo"}),(0,W.jsx)("path",{d:"M138 16 C 104 60, 104 100, 138 144",className:"z-chromo"}),(0,W.jsx)("circle",{cx:"100",cy:"80",r:"9",className:"z-centromere"}),[30,50,110,130].map(a=>(0,W.jsx)("line",{x1:a<80?70+(a-30)*.4:70+(130-a)*.4,y1:a,x2:a<80?82+(a-30)*.4:82+(130-a)*.4,y2:a,className:"z-band"},a))]});case"helix":{let a=Array.from({length:13},(i,t)=>t);return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[a.map(i=>{let t=12+i*11.3,o=100+44*Math.sin(i*.62),n=100-44*Math.sin(i*.62),r=["AT","CG","TA","GC"][i%4];return(0,W.jsxs)("g",{children:[(0,W.jsx)("line",{x1:o,y1:t,x2:(o+n)/2,y2:t,className:`z-rung ${dr[r[0]]}`}),(0,W.jsx)("line",{x1:(o+n)/2,y1:t,x2:n,y2:t,className:`z-rung ${dr[r[1]]}`})]},i)}),(0,W.jsx)("path",{d:a.map(i=>`${i?"L":"M"}${(100+44*Math.sin(i*.62)).toFixed(1)} ${(12+i*11.3).toFixed(1)}`).join(" "),className:"z-backbone"}),(0,W.jsx)("path",{d:a.map(i=>`${i?"L":"M"}${(100-44*Math.sin(i*.62)).toFixed(1)} ${(12+i*11.3).toFixed(1)}`).join(" "),className:"z-backbone"})]})}case"yogurt":case"bacterium":case"phage-land":case"phage-copies":case"burst":return(0,W.jsx)(x2,{art:e});case"letters":return(0,W.jsx)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:["AT","CG","GC","TA"].map((a,i)=>(0,W.jsxs)("g",{transform:`translate(0 ${18+i*36})`,children:[(0,W.jsx)("rect",{x:"28",y:"0",width:"64",height:"26",rx:"8",className:`z-base ${dr[a[0]]}`}),(0,W.jsx)("rect",{x:"108",y:"0",width:"64",height:"26",rx:"8",className:`z-base ${dr[a[1]]}`}),(0,W.jsx)("text",{x:"60",y:"18",textAnchor:"middle",className:"z-letter",children:a[0]}),(0,W.jsx)("text",{x:"140",y:"18",textAnchor:"middle",className:"z-letter",children:a[1]}),(0,W.jsx)("line",{x1:"92",y1:"13",x2:"108",y2:"13",className:"z-bond"})]},i))})}}
function A2({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,Li.useState)(i.has(e.id)?e.levels.length-1:0),n=e.levels.length,r=c=>{let p=Math.max(0,Math.min(n-1,c));o(p),p===n-1&&!i.has(e.id)&&a(e.id,!0)},s=e.levels[t],[l,d]=(0,Li.useState)(!1);return(0,W.jsxs)("section",{className:"ix ix-zoom","aria-labelledby":`${e.id}-t`,children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Esplora \xB7 zoom"}),(0,W.jsx)("h3",{id:`${e.id}-t`,className:"ix-q",children:e.title.it}),(0,W.jsxs)("div",{className:"zoom-stage",children:[(0,W.jsxs)("div",{className:"zoom-pic",children:[(0,W.jsx)(PE,{art:s.art}),(0,W.jsxs)("span",{className:"zoom-scale",children:[t+1,"/",n]})]},t),(0,W.jsxs)("div",{className:"zoom-text","aria-live":"polite",children:[(0,W.jsx)("p",{className:"zoom-label",children:(0,W.jsx)("b",{className:"serif",children:s.label})}),(0,W.jsxs)("p",{className:"serif zoom-it",children:[s.it," ",(0,W.jsx)(ma,{text:s.it})," ",(0,W.jsx)("button",{className:"en-toggle","aria-pressed":l,"aria-label":"Show the English",onClick:()=>d(!l),children:"EN"})]}),l&&(0,W.jsx)("p",{className:"small muted",children:s.en})]})]}),(0,W.jsxs)("div",{className:"zoom-controls",children:[(0,W.jsx)("button",{className:"btn sm ghost",onClick:()=>r(t-1),disabled:t===0,"aria-label":"Zoom out",children:"\u2212 Zoom out"}),(0,W.jsx)("input",{type:"range",min:0,max:n-1,value:t,onChange:c=>r(Number(c.target.value)),"aria-label":"Zoom level","aria-valuetext":s.label}),(0,W.jsx)("button",{className:"btn sm",onClick:()=>r(t+1),disabled:t===n-1,"aria-label":"Zoom in",children:"Zoom in +"})]})]})}
function N2({block:e}){let{result:a,done:i}=ge(),t=e.strand.split(""),o=t.map(m=>zE[m]),[n,r]=(0,Li.useState)(i.has(e.id)?o:t.map(()=>"")),[s,l]=(0,Li.useState)(i.has(e.id)),[d,c]=(0,Li.useState)(!1),p=n.findIndex(m=>!m),u=n.every((m,b)=>m===o[b]),v=m=>{if(p<0)return;let b=[...n];b[p]=m,r(b),l(!1)},g=()=>{l(!0),(!d||u)&&a(e.id,u,{prompt:e.en,given:n.join(""),correct:o.join("")}),c(!0)};return(0,W.jsxs)("section",{className:"ix ix-basepair","aria-labelledby":`${e.id}-q`,children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Gioca con il DNA"}),(0,W.jsx)(ze,{id:`${e.id}-q`,it:e.prompt,en:e.en}),(0,W.jsx)("div",{className:"bp-ladder",role:"group","aria-label":"DNA strands",children:t.map((m,b)=>{let f=n[b],h=s&&f?f===o[b]?"right":"wrong":"";return(0,W.jsxs)("div",{className:"bp-rung",children:[(0,W.jsx)("span",{className:`bp-base ${dr[m]}`,children:m}),(0,W.jsx)("span",{className:"bp-bond","aria-hidden":!0}),(0,W.jsx)("button",{className:`bp-base slot ${f?dr[f]:"empty"} ${b===p?"active":""} ${h}`,"aria-label":f?`Position ${b+1}: ${f}. Tap to clear`:`Position ${b+1}: empty`,onClick:()=>{if(!f)return;let y=[...n];y[b]="",r(y),l(!1)},children:f||"?"})]},b)})}),(0,W.jsx)("div",{className:"bp-keys",role:"group","aria-label":"Letters",children:["A","T","C","G"].map(m=>(0,W.jsx)("button",{className:`bp-key ${dr[m]}`,onClick:()=>v(m),disabled:p<0,children:m},m))}),(0,W.jsxs)("div",{className:"row",children:[(0,W.jsx)("button",{className:"btn sm",onClick:g,disabled:p>=0,children:"Check"}),!(s&&u)&&(0,W.jsx)(na,{onShow:()=>{r(o),l(!0),d||a(e.id,!1,{prompt:e.en,given:n.join(""),correct:o.join("")}),c(!0)}})]}),s&&p<0&&(0,W.jsxs)("div",{className:`reveal-card ${u?"":"bp-wrong"}`,role:"status",children:[(0,W.jsx)("p",{className:"reveal-lead",children:u?"Perfetto!":"Not quite: A\u2013T, C\u2013G."}),u&&(0,W.jsx)(W.Fragment,{children:(0,W.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.explain.it,en:e.explain.en})})]})]})}
function LvGuide({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),G=e.guide.split(""),S=e.strand.split(""),n=G.length,L=S.length,max=L-n,tg=e.strand.indexOf(e.guide),cp={A:"T",T:"A",C:"G",G:"C"},pre=d.has(e.id),[pos,setPos]=ro.useState(pre?tg:0),[cut,setCut]=ro.useState(pre),drag=ro.useRef(!1),track=ro.useRef(null),hits=G.filter(function(c,k){return S[pos+k]===c}).length,full=hits===n,cutAt=pos+3,mv=function(v){if(cut)return;setPos(Math.max(0,Math.min(max,v)))},fromX=function(x){if(!track.current)return;var r=track.current.getBoundingClientRect();mv(Math.round((x-r.left)/r.width*L-n/2))},doCut=function(){if(!full||cut)return;setCut(!0);if(!d.has(e.id))a(e.id,!0,{prompt:e.en,given:String(pos),correct:String(tg)})};return H("section",{className:"ix ix-guide"},H("p",{className:"ix-kicker"},"Cerca nel DNA"),H(ze,{it:e.prompt,en:e.en}),H("div",{className:"gd-poster","aria-label":"La guida"},H("span",{className:"gd-poster-tag"},"la guida"),G.map(function(c,k){return H("span",{key:k,className:"gd-tile solid "+dr[c]},c)})),H("div",{className:"gd-track"+(cut?" is-cut":""),ref:track,onPointerDown:function(ev){if(cut)return;drag.current=!0;try{ev.currentTarget.setPointerCapture(ev.pointerId)}catch(x){}fromX(ev.clientX)},onPointerMove:function(ev){if(drag.current)fromX(ev.clientX)},onPointerUp:function(){drag.current=!1},onPointerCancel:function(){drag.current=!1}},H("div",{className:"gd-row top"},S.map(function(c,i){var inw=!cut&&i>=pos&&i<pos+n,ok=inw&&G[i-pos]===c;return H("span",{key:i,className:"gd-tile "+dr[c]+(inw?(ok?" hit":" miss"):"")+(cut?(i<cutAt?" cl":" cr"):"")},c)})),H("div",{className:"gd-row bot","aria-hidden":!0},S.map(function(c,i){return H("span",{key:i,className:"gd-tile low "+dr[cp[c]]+(cut?(i<cutAt?" cl":" cr"):"")},cp[c])})),!cut&&H("div",{className:"gd-win"+(full?" full":""),style:{left:pos/L*100+"%",width:n/L*100+"%"},"aria-hidden":!0},H("span",{className:"gd-scis"},"✂️")),cut&&H("div",{className:"gd-cutline",style:{left:cutAt/L*100+"%"},"aria-hidden":!0})),!cut&&H("div",{className:"gd-ctrl"},H("button",{className:"icon-btn",type:"button","aria-label":"Move scissors left",onClick:function(){mv(pos-1)}},"◀"),H("input",{type:"range",className:"gd-range",min:0,max:max,value:pos,"aria-label":"Scissors position","aria-valuetext":"letter "+(pos+1),onChange:function(ev){mv(Number(ev.target.value))}}),H("button",{className:"icon-btn",type:"button","aria-label":"Move scissors right",onClick:function(){mv(pos+1)}},"▶")),!cut&&H("div",{className:"gd-act"},H("button",{className:"btn accent",type:"button",disabled:!full,onClick:doCut},"✂️ Taglia"),H("span",{className:"small muted gd-count","aria-live":"polite"},hits+"/"+n)),cut&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en})))}
function LvGap({gap:g}){var H=ro.createElement,{result:a,done:d}=ge(),id=g.id,was=d.has(id),[v,setV]=ro.useState(was?g.answer:""),[bad,setBad]=ro.useState(0),miss=ro.useRef(0),fresh=ro.useRef(!was);if(v===g.answer){var P=[];if(fresh.current){for(var k=0;k<10;k++){var an=k/10*6.283+.3,r=20+(k%3)*9;P.push(H("i",{key:k,style:{"--dx":Math.round(Math.cos(an)*r)+"px","--dy":Math.round(Math.sin(an)*r-6)+"px","--c":["#d9822b","#5aa469","#e4b94a","#b8532a"][k%4],animationDelay:(k%3)*30+"ms"}}))}}return H("span",{className:"gap-ok"+(fresh.current?" pop":""),lang:"it"},g.answer,fresh.current&&H("span",{className:"gap-burst","aria-hidden":"true"},P))}var sel=H("select",{className:"gap-sel"+(bad?" bad "+(bad%2?"sa":"sb"):""),"aria-label":"Choose the right word",value:v,onChange:function(ev){var x=ev.target.value;if(!x)return;setV(x);if(x===g.answer){setBad(0);try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}if(!d.has(id))a(id,miss.current===0,{prompt:g.prompt||"",given:x,correct:g.answer})}else{miss.current++;setBad(function(n){return n+1});try{navigator.vibrate&&navigator.vibrate([25,40,25])}catch(e){}}}},H("option",{value:""},"\u2026"),g.options.map(function(o){return H("option",{key:o,value:o},o)}));return H(ro.Fragment,null,sel,bad>0&&H("span",{className:"gap-x "+(bad%2?"sa":"sb"),"aria-hidden":"true"},"\u2715"))}
function LvGapSwap(u,v,m){try{if(!u.gap)return m;var k=-1;for(var i=0;i<v.length;i++){if(v[i].kind==="word"&&v[i].text.toLowerCase()===u.gap.answer.toLowerCase()){k=i;break}}if(k<0)return m;var o=m.slice();o[k]=ro.createElement(LvGap,{key:"gap"+k,gap:Object.assign({},u.gap,{prompt:u.en})});return o}catch(x){return m}}
function LvPatFix(){var P={"rows": {"p01": {"mi {chiamo} Anna": "my name is Anna", "{sono} di Roma": "I'm from Rome", "{sto} bene": "I'm fine", "come ti {chiami}?": "what's your name?", "di dove {sei}?": "where are you from?", "come {stai}?": "how are you?"}, "p06": {"{Chi} è?": "Who is it?", "È Marco.": "It's Marco.", "{Che cos'}è?": "What is it?", "È un libro.": "It's a book."}, "p08": {"mi {piace} la pizza": "I like pizza", "mi {piace} leggere": "I like reading", "mi {piacciono} i gatti": "I like cats"}, "p10": {"il libro ross{o}": "the red book", "la casa ross{a}": "the red house", "i libri ross{i}": "the red books", "le case ross{e}": "the red houses", "il libro grand{e}": "the big book", "la casa grand{e}": "the big house", "le case grand{i}": "the big houses"}, "p11": {"libr{o} → libr{i}": "book → books", "cas{a} → cas{e}": "house → houses", "fior{e} → fior{i}": "flower → flowers", "città → città": "city → cities"}, "p13": {"{c'è} un castello": "there is a castle", "{ci sono} tre torri": "there are three towers"}, "p17": {"{vorrei} un caffè": "I'd like a coffee", "{vorrei} pagare": "I'd like to pay"}, "p21": {"come {stai}?": "how are you?", "{scusa}": "excuse me / sorry", "come ti {chiami}?": "what's your name?", "come {sta}?": "how are you? (formal)", "{scusi}": "excuse me (formal)", "come si {chiama}?": "what's your name? (formal)"}, "p22": {"vivo {a} Roma": "I live in Rome", "vado {a} Napoli": "I'm going to Naples", "vivo {in} Italia": "I live in Italy", "vado {in} Toscana": "I'm going to Tuscany"}, "p24": {"il libro {di} Marco": "Marco's book", "un bicchiere {d'}acqua": "a glass of water", "vengo {da} Roma": "I come from Rome", "{da} dove vieni?": "where are you from?", "vado {con} Anna": "I go with Anna", "un caffè {con} latte": "a coffee with milk", "un libro {su} Roma": "a book about Rome", "un film {su} Napoli": "a film about Naples", "un regalo {per} te": "a present for you", "studio {per} l'esame": "I study for the exam"}, "p71": {"sul": "on the (m. sing.)", "sulla": "on the (f. sing.)", "sui": "on the (m. pl.)", "sulle": "on the (f. pl.)", "dal": "from the (m. sing.)", "dalla": "from the (f. sing.)", "dai": "from the (m. pl.)", "dalle": "from the (f. pl.)"}, "p26": {"{del} pane": "some bread", "{della} pasta": "some pasta", "{dei} biscotti": "some biscuits", "{delle} mele": "some apples", "{un po' di} acqua": "a little water", "{un po' di} tempo": "a little time"}, "p27": {"il {mio} libro": "my book", "il {tuo} libro": "your book", "il {suo} libro": "his / her book", "il {nostro} libro": "our book", "la {mia} casa": "my house", "la {tua} casa": "your house", "la {sua} casa": "his / her house", "la {nostra} casa": "our house"}, "p28": {"{questo} libro": "this book", "{questa} casa": "this house", "{questi} libri": "these books", "{queste} case": "these houses", "{quel} libro": "that book", "{quella} casa": "that house", "{quei} libri": "those books", "{quelle} case": "those houses"}, "p29": {"{sempre}": "always", "{spesso}": "often", "{a volte}": "sometimes", "non… {mai}": "never", "{alle} due": "at two", "{all'}una": "at one", "{a} mezzogiorno": "at noon"}, "p30": {"vedo": "I see", "fa": "he / she does", "nasce": "is born", "c'è": "there is", "{ho visto}": "I saw", "{ha fatto}": "he / she did", "{è nato}": "was born", "{c'era}": "there was"}, "p31": {"mangi{ato}": "eaten", "vend{uto}": "sold", "dorm{ito}": "slept", "{ieri}": "yesterday", "due giorni {fa}": "two days ago", "la settimana {scorsa}": "last week"}, "p32": {"sono andat{o} / andat{a}": "I went (m. / f.)", "siamo arrivat{i} / arrivat{e}": "we arrived (m. / f.)", "andare, venire": "to go, to come", "partire, arrivare": "to leave, to arrive", "tornare, uscire": "to return, to go out", "nascere, restare": "to be born, to stay"}, "p34": {"mi è {piaciuto} il film": "I liked the film", "mi è {piaciuta} la pizza": "I liked the pizza", "mi sono {piaciuti} i musei": "I liked the museums", "mi sono {piaciute} le foto": "I liked the photos"}, "p39": {"{c'era} un castello": "there was a castle", "{c'erano} molte persone": "there were many people"}, "p40": {"{era} tardi": "it was late", "{dormivo}": "I was sleeping", "ogni giorno {andavo}": "every day I used to go", "{è arrivato}": "he arrived", "{ho sentito} un rumore": "I heard a noise", "ieri {sono andato}": "yesterday I went"}, "p41": {"{mentre}": "while", "{di solito}": "usually", "{ogni tanto}": "every now and then", "{ogni} giorno": "every day"}, "p42": {"Marco? {Lo} vedo.": "Marco? I see him.", "Il libro? {Lo} leggo.": "The book? I'm reading it.", "Anna? {La} conosco.": "Anna? I know her.", "La pizza? {La} mangio.": "The pizza? I'm eating it."}, "p43": {"I biscotti? {Li} compro io.": "The biscuits? I'll buy them.", "Le lettere? {Le} leggo stasera.": "The letters? I'll read them tonight."}, "p44": {"l'ho vist{o}": "I saw it (m.)", "l'ho comprat{a}": "I bought it (f.)", "li ho vist{i}": "I saw them (m.)", "le ho comprat{e}": "I bought them (f.)"}, "p49": {"il {più} bello": "the most beautiful", "la {più} alta": "the tallest", "il {migliore}": "the best", "il {peggiore}": "the worst", "bell{issimo}": "very beautiful", "buon{issimo}": "very good"}, "p50": {"parl{ando}": "speaking", "legg{endo}": "reading", "dorm{endo}": "sleeping"}, "p51": {"{sto per} partire": "I'm about to leave", "ho {appena} finito": "I've just finished"}, "p52": {"andare → {andrò}": "to go → I will go", "fare → {farò}": "to do → I will do", "essere → {sarò}": "to be → I will be", "avere → {avrò}": "to have → I will have"}, "p54": {"{vorrei}": "I would like", "{potresti}?": "could you?", "{potrebbe}?": "could you? (formal)", "mi {piacerebbe}": "I would love to", "{sarebbe} bello": "it would be nice"}, "p55": {"guard{a}!": "look!", "prend{i}!": "take!", "sent{i}!": "listen!", "vieni!": "come!", "va'!": "go!"}, "p57": {"il libro {che} leggo": "the book that I read", "la città {dove} abito": "the city where I live", "il giorno {quando}… / in cui…": "the day when…"}, "p58": {"{qualcuno}": "someone", "non… {nessuno}": "no one", "{qualcosa}": "something", "non… {niente}": "nothing", "{troppo}": "too much", "{abbastanza}": "enough"}, "p59": {"{secondo me}": "in my opinion", "{penso che}…": "I think that…", "{credo che}…": "I believe that…", "{penso di sì}": "I think so", "{credo di no}": "I don't think so"}, "p60": {"{prima}": "first", "{poi}": "then", "{dopo}": "after", "{alla fine}": "in the end"}}, "rw": {"p62": {"en": "Numbers 0 to 20: uno, una and the teens", "expl": "Only uno changes: it works like a / an (un libro, una casa). All the other numbers stay the same. From 11 to 16 the numbers end in -dici; from 17 to 19 the ten comes first: dici + sette = diciassette.", "table": [["with nouns", "|un libro|one book", "|una casa|one house", "|due libri|two books", "|tre case|three houses"], ["11 to 16: -dici", "|undici|11", "|dodici, tredici|12, 13", "|quattordici|14", "|quindici, sedici|15, 16"], ["17 to 20", "|diciassette|17 (ten + seven)", "|diciotto|18 (ten + eight)", "|diciannove|19 (ten + nine)", "|venti|20"]]}, "p61": {"en": "Colours and how they change", "expl": "Colours are adjectives, so they agree with the noun: rosso, rossa, rossi, rosse. Colours ending in -e (verde, marrone) have only two forms. A few never change: blu, rosa, viola. Colours come after the noun.", "table": [["four forms: -o, -a, -i, -e", "|il libro rosso|the red book", "|la casa rossa|the red house", "|i libri rossi|the red books", "|le case rosse|the red houses"], ["two forms: -e, -i", "|il libro verde|the green book", "|la casa verde|the green house", "|i libri verdi|the green books", "|le case verdi|the green houses"], ["no change", "|il libro blu|the blue book", "|le case blu|the blue houses", "|la borsa rosa|the pink bag", "|le borse viola|the purple bags"]]}, "p74": {"it": "Mia madre, i miei fratelli", "en": "Family and possessives", "expl": "With one family member in the singular, Italian drops the article: mia madre, tuo fratello. With plurals, with loro, and with affectionate words like mamma, the article comes back: i miei fratelli, il loro padre, la mia mamma. Family words often pair -o / -a: il figlio, la figlia.", "table": [["no article (singular)", "|mia madre|my mother", "|tuo fratello|your brother", "|nostra zia|our aunt", "|suo nonno|his / her grandfather"], ["article (plural, loro)", "|i miei fratelli|my brothers", "|le tue sorelle|your sisters", "|il loro padre|their father", "|la mia mamma|my mum"], ["masculine / feminine", "|il figlio / la figlia|son / daughter", "|il nonno / la nonna|grandfather / grandmother", "|lo zio / la zia|uncle / aunt", "|il cugino / la cugina|cousin"]]}, "p63": {"en": "Numbers 21 to 100: joining tens and units", "expl": "Tens and units are written as one word: venti + due = ventidue. With uno and otto the tens lose their last vowel: ventuno, ventotto, trentotto. A final tre takes an accent: ventitré, trentatré.", "table": [["the tens", "|venti, trenta|20, 30", "|quaranta, cinquanta|40, 50", "|sessanta, settanta|60, 70", "|ottanta, novanta, cento|80, 90, 100"], ["joined", "|venti + due = ventidue|22", "|trenta + cinque = trentacinque|35", "|novanta + nove = novantanove|99"], ["vowel drops", "|venti + uno = ventuno|21", "|venti + otto = ventotto|28", "|trenta + otto = trentotto|38"], ["accent on -tré", "|venti + tre = ventitré|23", "|trenta + tre = trentatré|33"]]}, "p65": {"en": "Days of the week: Monday vs every Monday", "expl": "The days are written in lowercase and are masculine, except la domenica: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. Say the day alone for one particular day (lunedì ho un esame). Add il or la for \"every\" (il lunedì, la domenica).", "table": [["one day (no article)", "|Sabato vado al mare.|On Saturday I go to the beach.", "|Lunedì ho un esame.|On Monday I have an exam.", "|Domenica sono a casa.|On Sunday I'm at home."], ["every week (il / la)", "|Il sabato vado al mare.|On Saturdays I go to the beach.", "|Il lunedì lavoro.|On Mondays I work.", "|La domenica non lavoro.|On Sundays I don't work."], ["asking", "|Che giorno è oggi?|What day is it today?", "|Oggi è lunedì.|Today is Monday."]]}, "p66": {"en": "Months: saying when", "expl": "The months are lowercase and masculine: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre. To say \"in\" a month, use a or in: a maggio, in maggio. Before a vowel, a often becomes ad: ad aprile, ad agosto.", "table": [["when?", "|a marzo / in marzo|in March", "|ad aprile / in aprile|in April", "|ad agosto / in agosto|in August", "|a dicembre|in December"], ["questions", "|Che mese è?|What month is it?", "|Quando è il tuo compleanno?|When is your birthday?", "|Il mio compleanno è a maggio.|My birthday is in May.", "|Sono nato in giugno.|I was born in June."]]}, "p67": {"en": "Seasons: saying when", "expl": "Two seasons are feminine (la primavera, l'estate) and two are masculine (l'autunno, l'inverno). To say \"in\" a season, use in: in primavera, in autunno. For summer and winter you can also say d'estate and d'inverno.", "table": [["the season", "|La primavera è bella.|Spring is beautiful.", "|L'estate è calda.|Summer is hot.", "|L'autunno è fresco.|Autumn is cool.", "|L'inverno è freddo.|Winter is cold."], ["when?", "|in primavera|in spring", "|d'estate / in estate|in summer", "|in autunno|in autumn", "|d'inverno / in inverno|in winter"]]}, "p76": {"en": "Where is it? Places and directions", "expl": "Ask with Dov'è + a singular noun and Dove sono + a plural. Place words like vicino a, accanto a, di fronte a and lontano da join with the article: a + il = al, a + la = alla, a + l' = all'. For directions: a destra, a sinistra, sempre dritto.", "table": [["asking where", "|Dov'è la stazione?|Where is the station?", "|Dove sono i bagni?|Where are the toilets?", "|Dov'è il museo?|Where is the museum?"], ["near, far, next to", "|vicino al mercato|near the market", "|accanto alla banca|next to the bank", "|di fronte all'ospedale|opposite the hospital", "|lontano dalla piazza|far from the square"], ["directions", "|a destra|to the right", "|a sinistra|to the left", "|sempre dritto|straight on"]]}, "p77": {"en": "Body and health: mi fa male, mi fanno male", "expl": "To say something hurts, use mi fa male + a singular noun and mi fanno male + a plural. You can also use ho mal di + a noun: ho mal di testa, ho mal di gola.", "table": [["one part", "|Mi fa male la testa.|My head hurts.", "|Mi fa male la schiena.|My back hurts.", "|Mi fa male lo stomaco.|My stomach hurts."], ["several parts", "|Mi fanno male i piedi.|My feet hurt.", "|Mi fanno male le gambe.|My legs hurt.", "|Mi fanno male le mani.|My hands hurt."], ["mal di, febbre, sto", "|Ho mal di testa.|I have a headache.", "|Ho mal di gola.|I have a sore throat.", "|Ho la febbre.|I have a fever.", "|Sto male.|I feel unwell."]]}, "p78": {"en": "Shopping: how much, I'll take it", "expl": "Ask the price with Quanto costa? for one thing and Quanto costano? for several. To say you'll buy something, use lo, la, li or le: lo prendo, la prendo, li prendo, le prendo.", "table": [["how much?", "|Quanto costa questa giacca?|How much is this jacket?", "|Quanto costano le scarpe?|How much are the shoes?"], ["I'll take it", "|Lo prendo.|I'll take it (m.).", "|La prendo.|I'll take it (f.).", "|Li prendo.|I'll take them (m.).", "|Le prendo.|I'll take them (f.)."], ["in the shop", "|Cerco una giacca.|I'm looking for a jacket.", "|Che taglia è?|What size is it?", "|Posso provarlo?|Can I try it on?"]]}, "p80": {"en": "Jobs and nationalities", "expl": "To say your job, use sono + the job, with no article: sono medico, sono insegnante. With fare you need the article: faccio il fornaio. Nationalities agree with the person: italiano / italiana. Words ending in -e (francese, inglese) stay the same.", "table": [["sono + job (no article)", "|Sono medico.|I'm a doctor.", "|Sono insegnante.|I'm a teacher.", "|Mia madre è ingegnere.|My mother is an engineer."], ["fare + article", "|Faccio il fornaio.|I'm a baker.", "|Faccio l'insegnante.|I'm a teacher.", "|Che lavoro fai?|What do you do?"], ["nationality", "|Marco è italiano.|Marco is Italian.", "|Anna è italiana.|Anna is Italian.", "|Pierre è francese.|Pierre is French.", "|Sophie è francese.|Sophie is French."]]}, "p64": {"en": "Numbers: hundreds, thousands, years and prices", "expl": "Hundreds are written as one word: duecento, trecento. One thousand is mille, but from two thousand on it becomes -mila: duemila, diecimila. Years are said as one long number. For prices, say the euros, then e, then the cents.", "table": [["hundreds", "|duecento|200 (due + cento)", "|cinquecento|500", "|centoventi|120 (cento + venti)"], ["thousands", "|mille|1,000", "|duemila|2,000 (due + mila)", "|diecimila|10,000", "|un milione|1,000,000"], ["years and prices", "|millenovecentocinquantotto|1958", "|duemilaventi|2020", "|un euro e venti|€1.20", "|due euro e cinquanta|€2.50"]]}, "p09": {"en": "Saying how old you are", "expl": "In Italian you \"have\" your age: ho + number + anni. Venti, trenta, quaranta lose their last vowel before anni: vent'anni, trent'anni. Ask with Quanti anni hai?", "table": [["ho + number + anni", "|Ho dieci anni.|I'm ten.", "|Ho venticinque anni.|I'm twenty-five.", "|Ho vent'anni.|I'm twenty.", "|Ha trent'anni.|He / she is thirty."], ["asking and answering", "|Quanti anni hai?|How old are you?", "|Quanti anni ha tua sorella?|How old is your sister?", "|Ho un anno.|I'm one year old."]]}}, "ex": {"p68": "To say the date, use il + number + month: il cinque maggio. The first of the month is the only ordinal: il primo gennaio. There is no word for \"of\".", "p69": "Use è l'una for one o'clock and sono le + number for the other hours: sono le tre. Add e un quarto, e mezza or meno un quarto. For \"at\", use alle + number, and all'una: alle otto, all'una.", "p75": "To order, name what you want and add per favore: un caffè, per favore. Vorrei + noun is more polite: vorrei un cornetto.", "p79": "Weather uses fa + caldo, freddo, bel tempo or brutto tempo. Some weather has its own verb: piove, nevica. Other weather uses c'è: c'è il sole, c'è la nebbia."}};for(var i=0;i<$n.length;i++){var p=$n[i],r=P.rw[p.id];if(r){if(r.it)p.it=r.it;if(r.en)p.en=r.en;p.table=r.table.map(function(c){return c.slice()});p.expl=r.expl}else{if(P.ex[p.id])p.expl=P.ex[p.id];var m=P.rows[p.id];if(m&&p.table)p.table=p.table.map(function(col){var o=[col[0]];for(var j=1;j<col.length;j++){var s=col[j];o.push(s.indexOf("|")<0&&m[s]!=null?"|"+s+"|"+m[s]:s)}return o})}if(p.table)p.table=p.table.map(function(col){var h=col[0];if(h.indexOf("|")<0&&col.length>1&&col.slice(1).every(function(s){return s.indexOf("|")===0&&s.indexOf("|",1)>0}))return[h+"|English"].concat(col.slice(1));return col})}}
function LvLerp(a,b,t){return a+(b-a)*t}
function LvMix(c1,c2,t){var p=function(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})},A=p(c1),B=p(c2);return"rgb("+A.map(function(v,i){return Math.round(v+(B[i]-v)*t)}).join(",")+")"}
function LvPlant(id,t){var H=ro.createElement,els=[],i,j;
if(id==="mais"){var cols=2+Math.round(t*4),rows=3+Math.round(t*10),w=32+t*36,h=58+t*100,x0=120-w/2,y1=170,y0=y1-h,mx=w*.1,my=h*.07,cw=(w-2*mx)/cols,ch=(h-2*my)/rows,kr=Math.min(cw,ch)*.4,kc=LvMix("#8a673a","#f4c430",t);
els.push(H("path",{key:"st",d:"M120 170 L120 188",stroke:"#6f9a3e",strokeWidth:6,strokeLinecap:"round"}));
els.push(H("path",{key:"hl",d:"M120 "+y1+" Q"+(120-w*1.25)+" "+(y1-h*.45)+" "+(120-w*.5)+" "+(y0+h*.3)+" Q"+(120-w*.15)+" "+(y1-h*.35)+" 120 "+y1,fill:"#7aa845"}));
els.push(H("path",{key:"hr",d:"M120 "+y1+" Q"+(120+w*1.25)+" "+(y1-h*.45)+" "+(120+w*.5)+" "+(y0+h*.3)+" Q"+(120+w*.15)+" "+(y1-h*.35)+" 120 "+y1,fill:"#6a9a3a"}));
els.push(H("rect",{key:"cob",x:x0,y:y0,width:w,height:h,rx:w/2.4,fill:LvMix("#a8895a","#f0d77a",t*.7)}));
for(i=0;i<rows;i++)for(j=0;j<cols;j++)els.push(H("circle",{key:"k"+i+"-"+j,cx:x0+mx+cw*(j+.5),cy:y0+my+ch*(i+.5),r:kr,fill:kc}));
return els}
if(id==="banana"){var rs=LvLerp(11,2.4,t),sc=LvMix("#2a1f17","#6a5a3d",t);
els.push(H("circle",{key:"peel",cx:120,cy:95,r:72,fill:"#e9c84a"}));
els.push(H("circle",{key:"pulp",cx:120,cy:95,r:63,fill:"#faf0c4"}));
for(i=0;i<9;i++){var an=i*Math.PI*2/9-Math.PI/2;els.push(H("circle",{key:"s"+i,cx:120+Math.cos(an)*38,cy:95+Math.sin(an)*38,r:rs,fill:sc}))}
els.push(H("circle",{key:"s9",cx:120,cy:95,r:rs*.8,fill:sc}));
return els}
var s=LvLerp(.8,1.45,t);
els.push(H("g",{key:"al",transform:"translate(120 98) rotate(-22) scale("+s+")"},H("path",{d:"M0 -44 C24 -44 32 -8 0 46 C-32 -8 -24 -44 0 -44 Z",fill:LvMix("#5a3f27","#dcb87e",t),stroke:LvMix("#3d2a19","#b48c52",t),strokeWidth:2.5}),H("ellipse",{cx:-8,cy:-14,rx:4,ry:12,fill:"#fff",opacity:.22})));
return els}
function LvThen({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),items=e.items,pre=d.has(e.id),
[cur,setCur]=ro.useState(0),[ts,setTs]=ro.useState(items.map(function(){return pre?1:0})),[seen,setSeen]=ro.useState(items.map(function(){return pre})),
it=items[cur],t=ts[cur],all=seen.every(Boolean),
setT=function(v){var n=ts.slice();n[cur]=v;setTs(n);if(v>=.97&&!seen[cur]){var s=seen.slice();s[cur]=!0;setSeen(s);if(s.every(Boolean)&&!d.has(e.id))a(e.id,!0,{prompt:e.en,given:s.length+"/"+s.length})}};
return H("section",{className:"ix ix-then"},H("p",{className:"ix-kicker"},"Prima e oggi"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"th-tabs",role:"group","aria-label":"Plant"},items.map(function(x,i){return H("button",{key:x.id,type:"button",className:"th-tab"+(i===cur?" on":"")+(seen[i]?" seen":""),"aria-pressed":i===cur,onClick:function(){setCur(i)}},x.it,seen[i]&&H("span",{className:"th-chk","aria-hidden":!0}," ✓"))})),
H("div",{className:"th-stage"},H("svg",{className:"th-svg",viewBox:"0 0 240 190","aria-hidden":!0},LvPlant(it.id,t))),
H("p",{className:"th-cap serif",lang:"it","aria-live":"polite"},t<.5?it.wild:it.now),
H("div",{className:"th-ctrl"},H("input",{type:"range",className:"th-range",min:0,max:100,value:Math.round(t*100),"aria-label":e.left+" – "+e.right,"aria-valuetext":t<.5?e.left:e.right,onChange:function(ev){setT(Number(ev.target.value)/100)}})),
H("div",{className:"th-ends small muted"},H("span",null,e.left),H("span",null,e.right)),
all&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en})))}
function LvMarket({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),can=je(),n=e.items.length,pre=d.has(e.id),
[seen,setSeen]=ro.useState(pre?e.items.map(function(x,i){return i}):[]),[cur,setCur]=ro.useState(null),
tap=function(i){setCur(i);var s=seen.indexOf(i)<0?seen.concat([i]):seen;setSeen(s);try{if(can)xe(Ye(e.items[i].it),.9)}catch(x){}if(s.length===n&&!d.has(e.id))a(e.id,!0,{prompt:e.en,given:s.length+"/"+n})};
return H("section",{className:"ix ix-market"},H("p",{className:"ix-kicker"},"Al mercato"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"mk-stall"},H("div",{className:"mk-awning","aria-hidden":!0}),H("div",{className:"mk-shelf",role:"group",style:{gridTemplateColumns:"repeat("+(n%4===0?4:3)+",1fr)"}},e.items.map(function(x,i){var sn=seen.indexOf(i)>=0;return H("button",{key:i,type:"button",className:"mk-item"+(sn?" seen":"")+(cur===i?" on":""),"aria-label":x.it+", "+x.en,onClick:function(){tap(i)}},H("span",{className:"mk-pile","aria-hidden":!0},H("span",{className:"p1"},x.pic),H("span",{className:"p3"},x.pic),H("span",{className:"p2"},x.pic)),H("span",{className:"mk-box","aria-hidden":!0},sn&&H("span",{className:"mk-tag"},x.it)))})),H("div",{className:"mk-counter","aria-hidden":!0})),
cur!==null&&H("p",{className:"mk-say",role:"status"},H("b",{className:"serif",lang:"it"},e.items[cur].it)," ",H("span",{className:"muted"},e.items[cur].en)," ",H(ma,{text:e.items[cur].it})),
seen.length===n&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en})))}
function LvDoor({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),pre=d.has(e.id),[cut,setCut]=ro.useState(pre),
doCut=function(){if(cut)return;setCut(!0);if(!d.has(e.id))a(e.id,!0,{prompt:e.en,given:"cut"})},
key=function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();doCut()}},
spikes=[0,1,2,3,4,5,6,7].map(function(i){var an=i*Math.PI/4;return H("line",{key:i,x1:Math.cos(an)*14,y1:Math.sin(an)*14,x2:Math.cos(an)*23,y2:Math.sin(an)*23,stroke:"#7a3e8e",strokeWidth:4,strokeLinecap:"round"})});
return H("section",{className:"ix ix-door"},H("p",{className:"ix-kicker"},"La porta della cellula"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"dr-stage"},H("svg",{className:"dr-svg",viewBox:"0 0 300 180"},
H("circle",{cx:205,cy:90,r:72,fill:cut?"#c4e6bb":"#eab0aa",stroke:cut?"#6ea35f":"#c4625a",strokeWidth:4,className:"dr-cell"}),
H("circle",{cx:222,cy:96,r:22,fill:cut?"#a5d29a":"#d98d86"}),
cut?H("path",{d:"M134 78 h-9 a9 9 0 0 0 0 24 h9",fill:"none",stroke:"#a89a82",strokeWidth:2,strokeDasharray:"4 3"}):H("g",{className:"dr-piece",role:"button",tabIndex:0,"aria-label":"Togli il pezzo della porta",onClick:doCut,onKeyDown:key,style:{cursor:"pointer"}},H("rect",{x:112,y:70,width:24,height:40,rx:8,fill:"#d9822b",stroke:"#8a4d12",strokeWidth:2.5}),H("circle",{cx:112,cy:90,r:11,fill:"#d9822b",stroke:"#8a4d12",strokeWidth:2.5}),H("circle",{className:"dr-pulse",cx:122,cy:90,r:26,fill:"none",stroke:"#d9822b",strokeWidth:3})),
H("g",{className:cut?"dr-virus bounce":"dr-virus",style:{transform:cut?undefined:"translate(78px,90px)"}},H("circle",{r:15,fill:"#9b59b6",stroke:"#7a3e8e",strokeWidth:3}),spikes,H("circle",{cx:-4,cy:-3,r:3,fill:"#fff",opacity:.6})),
cut&&H("text",{x:62,y:62,className:"dr-x",fontSize:26,fill:"#c4625a"},"✕"),
H("text",{x:78,y:148,textAnchor:"middle",fontSize:12,className:"dr-lbl"},e.labels.virus),
H("text",{x:124,y:46,textAnchor:"middle",fontSize:12,className:"dr-lbl"},e.labels.door),
H("text",{x:205,y:176,textAnchor:"middle",fontSize:12,className:"dr-lbl"},e.labels.cell),
!cut&&H("text",{x:124,y:66,textAnchor:"middle",fontSize:16,className:"dr-scis","aria-hidden":!0},"✂️"))),
H("p",{className:"dr-cap serif",role:"status","aria-live":"polite",lang:"it"},cut?e.after.it:e.before.it),
cut&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.after.it,en:e.after.en})))}
function LvDrive({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),pre=d.has(e.id),[g,setG]=ro.useState(pre?10:0),N=10,
nor=[1,1,1,2,1,1,2,1,1,1,1],dr=(function(){var q=.1,o=[1];for(var i=1;i<=10;i++){q=q+.6*q*(1-q);o.push(Math.min(N-1,Math.max(1,Math.round(q*N))))}return o})(),
next=function(){if(g>=10)return;var n=g+1;setG(n);if(n===10&&!d.has(e.id))a(e.id,!0,{prompt:e.en,given:"10"})},
panel=function(title,cnt,kind){var dots=[];for(var i=0;i<N;i++)dots.push(H("span",{key:i,className:"dv-dot"+(i<cnt?" on":"")+" "+kind},"🦟"));return H("div",{className:"dv-panel "+kind,"aria-label":title+": "+cnt+"/"+N},H("p",{className:"dv-title"},title),H("div",{className:"dv-dots","aria-hidden":!0},dots))};
return H("section",{className:"ix ix-drive"},H("p",{className:"ix-kicker"},"Il gene drive"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"dv-panels"},panel(e.normal,nor[g],"nor"),panel(e.drive,dr[g],"drv")),
H("div",{className:"dv-ctrl"},H("span",{className:"dv-gen",role:"status","aria-live":"polite"},H("b",null,g)," / 10"),
H("button",{className:"btn accent",type:"button",disabled:g>=10,onClick:next},e.next+" →")),
g>=10&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en})))}
function LvSickle({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),pre=d.has(e.id),[on,setOn]=ro.useState(pre),[k,setK]=ro.useState(pre?0:1),ref=ro.useRef(pre?0:1);
ro.useEffect(function(){var tgt=on?0:1,from=ref.current,t0=null,raf=0,red=!1;try{red=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(x){}
if(red){ref.current=tgt;setK(tgt);return}
function step(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/800),s=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,v=from+(tgt-from)*s;ref.current=v;setK(v);if(p<1)raf=requestAnimationFrame(step)}
raf=requestAnimationFrame(step);return function(){cancelAnimationFrame(raf)}},[on]);
var flip=function(){var n=!on;setOn(n);if(n&&!d.has(e.id))a(e.id,!0,{prompt:e.en,given:"on"})},
mix=function(c1,c2,t){var f=function(c,i){return parseInt(c.substr(1+i*2,2),16)},o="#";for(var i=0;i<3;i++){var v=Math.round(f(c1,i)+(f(c2,i)-f(c1,i))*t);o+=("0"+v.toString(16)).slice(-2)}return o},
shape=function(){var N=56,La=1+.5*k,b=1-.76*k,bh=Math.max(.001,1.3*k),Rc=La/bh,pts=[],sx=0,sy=0;for(var i=0;i<N;i++){var t=i/N*2*Math.PI,x=La*Math.cos(t),y=b*Math.sin(t),f=x/La*bh,px=(Rc-y)*Math.sin(f),py=Rc-(Rc-y)*Math.cos(f);pts.push([px,py]);sx+=px;sy+=py}
sx/=N;sy/=N;return pts.map(function(p,i){return(i?"L":"M")+((p[0]-sx)*22).toFixed(1)+" "+((p[1]-sy)*22).toFixed(1)}).join("")+"Z"},
d0=shape(),fill=mix("#e2554c","#8e2a2e",k),stroke=mix("#b3322d","#5e1519",k),
cells=[{x:58,y:86,r:-24},{x:128,y:82,r:28},{x:198,y:90,r:-52},{x:254,y:80,r:14}].map(function(c,i){return H("g",{key:i,transform:"translate("+c.x+" "+c.y+") rotate("+(c.r*k).toFixed(1)+")"},H("path",{d:d0,fill:fill,stroke:stroke,strokeWidth:2.5,strokeLinejoin:"round"}),H("ellipse",{rx:9,ry:9*(1-k),fill:"#7a1d1d",opacity:.22*(1-k)}))}),
pain=[{x:90,y:40},{x:226,y:44}].map(function(c,i){return H("text",{key:i,x:c.x,y:c.y,fontSize:18,textAnchor:"middle",opacity:k>.5?(k-.5)*2:0,"aria-hidden":!0},"⚡")});
return H("section",{className:"ix ix-sickle"},H("p",{className:"ix-kicker"},e.kicker),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"sk-stage"},H("svg",{className:"sk-svg",viewBox:"0 0 312 150","aria-hidden":!0},
H("rect",{x:6,y:28,width:300,height:94,rx:47,fill:"#f8ddd5",stroke:"#d9a89d",strokeWidth:3}),
H("g",{className:on?"sk-flow":""},cells),pain)),
H("div",{className:"sk-sw"},H("button",{type:"button",role:"switch","aria-checked":on,className:"sk-btn"+(on?" on":""),onClick:flip},H("span",{className:"sk-knob"})),H("span",{className:"sk-lab"},e.switch+": ",H("b",null,on?e.on:e.off))),
H("p",{className:"sk-cap serif",role:"status","aria-live":"polite",lang:"it"},on?e.after.it:e.before.it),
on&&d.has(e.id)&&H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.after.it,en:e.after.en})))}
function LvTree({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[ch,setCh]=ro.useState(null),[seen,setSeen]=ro.useState({});
var pick=function(id){setCh(id);if(seen[id])return;var s=Object.assign({},seen);s[id]=1;setSeen(s);if(s.body&&s.embryo&&!d.has(e.id))a(e.id,!0,{prompt:e.en,given:"both"})},
nodes=[{x:120,y:32,g:0},{x:60,y:96,g:1},{x:180,y:96,g:1},{x:30,y:160,g:2},{x:90,y:160,g:2},{x:150,y:160,g:2},{x:210,y:160,g:2}],
edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]],
lit=function(n){return ch==="embryo"||(ch==="body"&&n.g===0)},
cur=null;e.choices.forEach(function(c){if(c.id===ch)cur=c});
var lines=edges.map(function(p,i){var A=nodes[p[0]],B=nodes[p[1]],on=ch==="embryo";return H("line",{key:i,x1:A.x,y1:A.y,x2:B.x,y2:B.y,className:"tr-edge"+(on?" on":""),style:{transitionDelay:on?(B.g*.55-.25)+"s":"0s"}})}),
dots=nodes.map(function(n,i){var on=lit(n);return H("g",{key:i},H("circle",{cx:n.x,cy:n.y,r:17,className:"tr-node"+(on?" on":""),style:{transitionDelay:on?(n.g*.55)+"s":"0s"}}),H("circle",{cx:n.x,cy:n.y-4,r:5,className:"tr-head"+(on?" on":""),style:{transitionDelay:on?(n.g*.55)+"s":"0s"}}),H("path",{d:"M"+(n.x-8)+" "+(n.y+10)+"Q"+n.x+" "+(n.y-4)+" "+(n.x+8)+" "+(n.y+10),className:"tr-body"+(on?" on":""),style:{transitionDelay:on?(n.g*.55)+"s":"0s"}}))});
return H("section",{className:"ix ix-tree"},H("p",{className:"ix-kicker"},e.kicker),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"tr-btns",role:"group","aria-label":e.en},e.choices.map(function(c){return H("button",{key:c.id,type:"button",className:"tr-btn"+(ch===c.id?" on":""),"aria-pressed":ch===c.id,onClick:function(){pick(c.id)}},H("span",{lang:"it",className:"serif"},c.it))})),
H("div",{className:"tr-stage"},H("div",{className:"tr-labs","aria-hidden":!0},e.labels.map(function(l,i){return H("span",{key:i,lang:"it",className:"tr-lab"},l)})),
H("svg",{className:"tr-svg",viewBox:"0 0 240 192","aria-hidden":!0},lines,dots)),
H("div",{className:"tr-cap",role:"status","aria-live":"polite"},cur?H(ze,{as:"p",className:"serif",it:cur.after.it,en:cur.after.en}):null))}
function LvPaths({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[k,setK]=ro.useState(null);
var pick=function(i){setK(i);if(!d.has(e.id))a(e.id,!0,{prompt:e.en,given:e.roads[i].id})};
return H("section",{className:"ix ix-paths"},H("p",{className:"ix-kicker"},e.kicker),
H("div",{className:"pt-q","aria-hidden":!0},[0,1,2,3].map(function(i){return H("span",{key:i,className:"pt-dot"+(i===0?" on":"")})}),H("span",{lang:"it",className:"serif pt-ql"},e.quarter)),
H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"pt-list",role:"group","aria-label":e.en},e.roads.map(function(r,i){var on=k===i;
return H("div",{key:r.id,className:"pt-road tone-"+r.tag.tone+(on?" on":k!==null?" off":"")},
H("button",{type:"button",className:"pt-head","aria-expanded":on,onClick:function(){pick(i)}},
H("span",{className:"pt-n"},String(i+1)),
H("span",{className:"pt-t"},H("span",{lang:"it",className:"serif"},r.it),H("small",null,r.en)),
H("span",{lang:"it",className:"pt-tag serif"},r.tag.it)),
on&&H("div",{className:"pt-body glide"},
H(ze,{as:"p",className:"serif pt-detail",it:r.detail.it,en:r.detail.en}),
H("div",{className:"pt-pc"},
H("div",{className:"pt-pro"},H("b",{lang:"it",className:"serif"},e.pro.it),H(ze,{as:"p",className:"serif",it:r.pro.it,en:r.pro.en})),
H("div",{className:"pt-con"},H("b",{lang:"it",className:"serif"},e.con.it),H(ze,{as:"p",className:"serif",it:r.con.it,en:r.con.en})))))})),
k!==null&&H(ze,{as:"p",className:"serif pt-after",it:e.after.it,en:e.after.en}))}
function LvLine({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[k,setK]=ro.useState(null);
var pick=function(i){setK(i);if(!d.has(e.id))a(e.id,!0,{prompt:e.en,given:String(i)})},rows=[];
e.steps.forEach(function(s,i){var on=k!==null&&i<=k;
 rows.push(H("button",{key:"s"+i,type:"button",className:"ln-step"+(k===null?"":on?" yes":" no"),"aria-pressed":k===i,onClick:function(){pick(i)}},
  H("span",{className:"ln-n"},String(i+1)),H("span",{className:"ln-t"},H("span",{lang:"it",className:"serif"},s.it),H("small",null,s.en)),
  k!==null&&H("span",{lang:"it",className:"ln-tag serif"},on?e.yes.it:e.no.it)));
 if(k===i&&i<e.steps.length-1)rows.push(H("div",{key:"l"+i,className:"ln-mine glide","aria-hidden":!0},H("span",{lang:"it",className:"serif"},e.mine)))});
return H("section",{className:"ix ix-line"},H("p",{className:"ix-kicker"},e.kicker),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ln-list",role:"group","aria-label":e.en},rows),
k!==null&&H(ze,{as:"p",className:"serif ln-after",it:e.after.it,en:e.after.en}))}
function LvVoice({block:e}){var H=ro.createElement;
return H("figure",{className:"ix ix-voice"},H(ze,{as:"p",className:"ix-kicker",it:e.kicker.it,en:e.kicker.en}),
H("blockquote",{className:"vx-q"},H(ze,{as:"p",className:"serif",it:e.it,en:e.en})),
H("figcaption",{className:"vx-by"},e.whoEn?H(ze,{as:"b",className:"serif",it:e.who,en:e.whoEn}):H("b",null,e.who),H(ze,{as:"span",className:"vx-role",it:e.role.it,en:e.role.en})))}
function LvMore({block:e}){var H=ro.createElement,[o,setO]=xa.useState(!1);
return H("section",{className:"ix ix-more"+(o?" open":"")},
H("button",{type:"button",className:"mo-btn","aria-expanded":o,onClick:function(){setO(!o)}},
H("span",{className:"mo-plus","aria-hidden":!0},o?"–":"+"),
H("span",{className:"mo-t"},H("span",{lang:"it",className:"mo-k"},e.label.it),H("span",{lang:"it",className:"serif mo-title"},e.title.it),H("small",null,e.title.en))),
o&&H("div",{className:"mo-body glide"},H(ze,{as:"p",className:"serif",it:e.sentences.map(function(s){return s.it}).join(" "),en:e.sentences.map(function(s){return s.en}).join(" ")})))}
function T2({block:e}){let{result:a,done:i,journey:t}=ge(),o=e.a.seq.split("").findIndex((u,v)=>u!==e.b.seq[v]),[n,r]=(0,Li.useState)(i.has(e.id)),[s,l]=(0,Li.useState)([]),d=t.sources.find(u=>u.id===e.reveal.sourceId),c=u=>{n||(u===o?(r(!0),a(e.id,s.length===0)):l(v=>v.includes(u)?v:[...v,u]))},p=(u,v)=>u.split("").map((g,m)=>{var f;let b=`sd-letter ${(f=dr[g])!=null?f:""} ${n&&m===o?"found":""} ${v&&s.includes(m)?"miss":""}`;return v?(0,W.jsx)("button",{className:b,onClick:()=>c(m),"aria-label":`Letter ${m+1}: ${g}`,children:g},m):(0,W.jsx)("span",{className:b,children:g},m)});return(0,W.jsxs)("section",{className:"ix ix-spotdiff","aria-labelledby":`${e.id}-q`,children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Trova la differenza"}),(0,W.jsx)(ze,{id:`${e.id}-q`,it:e.prompt,en:e.en}),(0,W.jsxs)("div",{className:"sd-rows",children:[(0,W.jsx)("p",{className:"sd-label small",children:e.a.label}),(0,W.jsx)("div",{className:"sd-seq","aria-label":e.a.label,children:p(e.a.seq,!1)}),(0,W.jsx)("p",{className:"sd-label small",children:e.b.label}),(0,W.jsx)("div",{className:"sd-seq",role:"group","aria-label":`${e.b.label}: tap the different letter`,children:p(e.b.seq,!0)})]}),!n&&s.length>0&&(0,W.jsx)("p",{className:"small muted",children:"Not that one. Compare the two rows letter by letter."}),!n&&(0,W.jsx)("div",{className:"row",children:(0,W.jsx)(na,{onShow:()=>{r(!0),a(e.id,!1)}})}),n&&(0,W.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,W.jsxs)("p",{className:"reveal-lead",children:[e.a.seq[o]," \u2192 ",e.b.seq[o],": una sola lettera."]}),(0,W.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.reveal.it,en:e.reveal.en}),d&&!1&&(0,W.jsxs)("p",{className:"tiny",children:["Source:"," ",(0,W.jsx)("a",{href:d.url,target:"_blank",rel:"noreferrer",children:d.label})]})]})]})}
function Po({id:e}){let{journey:a}=ge(),i=a.sources.find(t=>t.id===e);return!1?(0,W.jsxs)("p",{className:"tiny",children:["Source:"," ",(0,W.jsx)("a",{href:i.url,target:"_blank",rel:"noreferrer",children:i.label})]}):null}
function L2({block:e}){let{journey:a}=ge(),{addCard:i,state:t}=oe(),o=!!t.cards[e.it];return(0,W.jsxs)("aside",{className:"ix ix-useful","aria-labelledby":`${e.id}-it`,children:[(0,W.jsxs)("div",{className:"row useful-head",children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Frase utile"}),(0,W.jsx)("span",{className:"spacer"}),(0,W.jsx)("button",{className:`chip sm ${o?"on":""}`,disabled:o,onClick:()=>i(e.it,e.en,{kind:"phrase",example:e.it,sentenceEn:e.en,courseId:a.lessonKey.split("/")[0]}),children:o?"\u2713 Saved":"+ Save"})]}),(0,W.jsx)(ze,{as:"p",id:`${e.id}-it`,className:"serif useful-it",it:e.it,en:e.en})]})}
function lh({block:e}){let{result:a}=ge(),[i,t]=(0,Li.useState)({}),[o,n]=(0,Li.useState)([]),r=(s,l)=>{s in i||(t(d=>({...d,[s]:l})),a(`${e.id}-${s}`,l===e.items[s].answer,{prompt:e.items[s].it,given:l?"Vero":"Falso",correct:e.items[s].answer?"Vero":"Falso"}))};return(0,W.jsxs)("section",{className:"ix ix-tf","aria-labelledby":`${e.id}-q`,children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Vero o falso?"}),(0,W.jsx)(ze,{id:`${e.id}-q`,it:e.prompt,en:e.en}),(0,W.jsx)("ol",{className:"tf-list",children:e.items.map((s,l)=>{let d=l in i,c=d&&i[l]===s.answer;return(0,W.jsxs)("li",{className:`tf-item ${d?c?"right":"wrong":""}`,children:[(0,W.jsxs)(PI,{as:"p",className:"serif tf-it",en:s.en,children:[s.it," ",(0,W.jsx)(ma,{text:s.it})]}),(0,W.jsx)("div",{className:"row tf-btns",role:"group","aria-label":"True or false",children:[!0,!1].map(p=>(0,W.jsx)("button",{className:`chip ${d&&i[l]===p?"on":""} ${d&&s.answer===p?"is-answer":""} ${d&&i[l]===p&&p!==s.answer?"bad":""}`,"aria-pressed":d&&i[l]===p,disabled:d,onClick:()=>r(l,p),children:p?"Vero":"Falso"},String(p)))}),d&&(0,W.jsxs)("div",{className:"tf-why",role:"status",children:[(0,W.jsxs)("p",{className:"small",children:[!o.includes(l)&&(c?(0,W.jsx)("span",{className:"fb-mark","aria-label":"Giusto",children:"\u2713 "}):(0,W.jsx)("strong",{children:"Non proprio. "})),(0,W.jsx)(ze,{as:"span",className:"",it:`${s.answer?"\xC8 vero.":"\xC8 falso."} ${s.why.it}`,en:s.why.en})]}),(0,W.jsx)(Po,{id:s.sourceId})]})]},l)})}),e.items.some((s,l)=>!(l in i))&&(0,W.jsx)("div",{className:"row",children:(0,W.jsx)(na,{onShow:()=>{let s=e.items.map((l,d)=>d).filter(l=>!(l in i));for(let l of s)a(`${e.id}-${l}`,!1,{prompt:e.items[l].it,given:"(shown)",correct:e.items[l].answer?"Vero":"Falso"});n(s),t(l=>({...l,...Object.fromEntries(s.map(d=>[d,e.items[d].answer]))}))}})})]})}
function ch({block:e}){let{result:a,done:i,journey:t}=ge(),o=(0,Li.useMemo)(()=>bi(e.pairs.map((m,b)=>b),Wi(e.id)),[e]),[n,r]=(0,Li.useState)(i.has(e.id)?e.pairs.map((m,b)=>b):[]),[s,l]=(0,Li.useState)(null),[d,c]=(0,Li.useState)(null),[p,u]=(0,Li.useState)(0),v=n.length===e.pairs.length,g=m=>{if(!(s===null||n.includes(m)))if(m===s){let b=[...n,m];r(b),l(null),c(null),b.length===e.pairs.length&&a(e.id,p===0)}else u(b=>b+1),c(m)};return(0,W.jsxs)("section",{className:"ix ix-match","aria-labelledby":`${e.id}-q`,children:[(0,W.jsxs)("p",{className:"ix-kicker",children:["Abbina",e.title?` \xB7 ${e.title.it}`:""]}),(0,W.jsx)(ze,{id:`${e.id}-q`,it:e.prompt,en:e.en}),(0,W.jsxs)("div",{className:"match-cols",children:[(0,W.jsx)("div",{className:"match-col",role:"group","aria-label":"Left column: pick one",children:e.pairs.map((m,b)=>(0,W.jsxs)("button",{className:`match-item ${s===b?"sel":""} ${n.includes(b)?"ok":""}`,"aria-pressed":s===b,disabled:n.includes(b),onClick:()=>{l(b),c(null)},children:[m.pic&&(0,W.jsx)("span",{className:"match-pic","aria-hidden":!0,children:m.pic}),(0,W.jsx)("span",{lang:"it",children:m.a})]},b))}),(0,W.jsx)("div",{className:"match-col",role:"group","aria-label":"Right column: pick its partner",children:(v?e.pairs.map((m,b)=>b):o).map(m=>(0,W.jsxs)("button",{className:`match-item right ${n.includes(m)?"ok":""} ${d===m?"miss":""}`,disabled:n.includes(m)||s===null,onClick:()=>g(m),children:[(0,W.jsx)("span",{children:e.pairs[m].b}),e.pairs[m].bEn&&n.includes(m)&&(0,W.jsxs)("span",{className:"tiny muted",children:[" \xB7 ",e.pairs[m].bEn]})]},m))})]}),!v&&!t.plainKickers&&(0,W.jsx)("p",{className:"small muted","aria-live":"polite",children:d!==null?"Not that one: try another.":s===null?"Tap a word on the left first.":"Now tap its partner on the right."}),!v&&(0,W.jsx)("div",{className:"row",children:(0,W.jsx)(na,{onShow:()=>{r(e.pairs.map((m,b)=>b)),a(e.id,!1)}})}),v&&e.done&&(0,W.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,W.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),(0,W.jsx)(Po,{id:e.done.sourceId})]})]})}
var gb=E(we());
var Ae=E(F()),vb="images/ffcaeee21d24.webp",fb=e=>e.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60),dh=e=>{var a;return((a=e.atlas)!=null?a:[]).filter(i=>i.shelf)};
function z2(e){let a=dh(e);return{books:a.filter(i=>i.shelf.kind==="book").length,quotes:a.filter(i=>i.shelf.kind==="quote").length}}
var bb=e=>`${e.quotes} ${e.quotes===1?"quote":"quotes"} \xB7 ${e.books} ${e.books===1?"book":"books"}`;
function P2(e,a,i,t="/atlas#bookshelf"){return{id:e,lessonId:"",title:a,fact:"",topic:"Libri",place:"",era:"",href:t,image:{src:"",alt:"",title:"",creator:"",license:"",sourceUrl:""},sources:[],savedAt:new Date().toISOString(),tags:["books"],shelf:i}}
var E2=(e,a,i)=>P2(`shelf:book:${fb(e)}-${fb(a)}`,e,{kind:"book",title:e,author:a,year:i}),M2=(e,a)=>P2(a!=null?a:`shelf:quote:${fb(e.text)}`,e.text,e);
function R2({id:e,quote:a,book:i}){var c,p;let{state:t,addAtlas:o,removeAtlas:n}=oe(),r=`shelf:quote:${e}`,s=E2(i.title,i.author,i.year),l=((c=t.atlas)!=null?c:[]).some(u=>u.id===r),d=((p=t.atlas)!=null?p:[]).some(u=>u.id===s.id);return(0,Ae.jsxs)("span",{className:"row shelf-btns",style:{gap:6,flexWrap:"wrap"},children:[(0,Ae.jsx)("button",{className:`chip sm ${l?"on":""}`,"aria-pressed":l,onClick:()=>l?n(r):o(M2(a,r)),children:l?"\u2713 Quote on my bookshelf":"Save this quote"})]})}
function D2(){let{state:e,addAtlas:a,removeAtlas:i}=oe(),t=dh(e),o=t.filter(p=>p.shelf.kind==="quote"),n=t.filter(p=>p.shelf.kind==="book"),[r,s]=(0,gb.useState)(null),[l,d]=(0,gb.useState)({title:"",author:"",text:"",who:""}),c=()=>{s(null),d({title:"",author:"",text:"",who:""})};return(0,Ae.jsxs)("div",{className:"bookshelf",children:[(0,Ae.jsxs)("div",{className:"bookshelf-head",children:[(0,Ae.jsx)("img",{src:vb,alt:""}),(0,Ae.jsxs)("div",{children:[(0,Ae.jsx)("h2",{style:{margin:0},children:"La mia libreria"}),(0,Ae.jsx)("p",{className:"topic-en",style:{margin:0},children:"My bookshelf"}),(0,Ae.jsx)("p",{className:"small muted",style:{margin:"6px 0 0"},children:bb({books:n.length,quotes:o.length})})]})]}),(0,Ae.jsxs)("section",{children:[(0,Ae.jsx)("h3",{className:"bs-h",children:"Le mie citazioni \xB7 my quotes"}),o.length===0&&(0,Ae.jsx)("p",{className:"small muted",children:"No quotes yet. Save one from a lesson, or add your own."}),(0,Ae.jsx)("ul",{className:"bs-quotes",children:o.map(p=>{let u=p.shelf;return(0,Ae.jsxs)("li",{children:[(0,Ae.jsxs)("p",{className:"serif bs-quote",children:["\xAB",u.text,"\xBB"]}),u.original&&(0,Ae.jsxs)("p",{className:"tiny muted",lang:"en",style:{margin:0},children:["\u201C",u.original,"\u201D"]}),(u.who||u.book)&&(0,Ae.jsx)("p",{className:"small muted",style:{margin:"4px 0 0"},children:[u.who,u.book&&(0,Ae.jsx)("i",{children:u.book},"b"),u.author].filter(Boolean).reduce((v,g,m)=>m?[...v,", ",g]:[g],[])}),(0,Ae.jsx)("button",{className:"icon-btn sm bs-remove","aria-label":"Remove this quote",onClick:()=>i(p.id),children:"\u2715"})]},p.id)})})]}),(0,Ae.jsxs)("section",{children:[(0,Ae.jsx)("h3",{className:"bs-h",children:"I miei libri \xB7 my books"}),n.length===0&&(0,Ae.jsx)("p",{className:"small muted",children:"No books yet. Add your favourites."}),(0,Ae.jsx)("ul",{className:"bs-books",children:n.map((p,u)=>{let v=p.shelf;return(0,Ae.jsxs)("li",{className:`bs-book c${u%5}`,children:[(0,Ae.jsx)("span",{className:"bs-spine","aria-hidden":"true"}),(0,Ae.jsxs)("span",{className:"bs-book-text",children:[(0,Ae.jsx)("b",{className:"serif",children:v.title}),(0,Ae.jsxs)("span",{className:"small muted",children:[v.author,v.year?`, ${v.year}`:""]})]}),(0,Ae.jsx)("button",{className:"icon-btn sm bs-remove","aria-label":`Remove ${v.title}`,onClick:()=>i(p.id),children:"\u2715"})]},p.id)})})]}),r===null?(0,Ae.jsxs)("div",{className:"row",style:{gap:8,flexWrap:"wrap"},children:[(0,Ae.jsx)("button",{className:"btn ghost sm",onClick:()=>s("book"),children:"+ Add a favourite book"}),(0,Ae.jsx)("button",{className:"btn ghost sm",onClick:()=>s("quote"),children:"+ Add a quote"})]}):(0,Ae.jsxs)("form",{className:"bs-form",onSubmit:p=>{p.preventDefault(),r==="book"&&l.title.trim()&&a(E2(l.title.trim(),l.author.trim())),r==="quote"&&l.text.trim()&&a(M2({kind:"quote",text:l.text.trim(),who:l.who.trim()||void 0,book:l.title.trim()||void 0})),c()},children:[r==="quote"&&(0,Ae.jsxs)("label",{className:"small",children:["The quote",(0,Ae.jsx)("textarea",{className:"input",rows:2,value:l.text,onChange:p=>d({...l,text:p.target.value})})]}),r==="quote"&&(0,Ae.jsxs)("label",{className:"small",children:["Who says it (optional)",(0,Ae.jsx)("input",{className:"input",value:l.who,onChange:p=>d({...l,who:p.target.value})})]}),(0,Ae.jsxs)("label",{className:"small",children:[r==="book"?"Title":"From which book (optional)",(0,Ae.jsx)("input",{className:"input",value:l.title,onChange:p=>d({...l,title:p.target.value})})]}),r==="book"&&(0,Ae.jsxs)("label",{className:"small",children:["Author",(0,Ae.jsx)("input",{className:"input",value:l.author,onChange:p=>d({...l,author:p.target.value})})]}),(0,Ae.jsxs)("div",{className:"row",style:{gap:8},children:[(0,Ae.jsx)("button",{className:"btn accent sm",type:"submit",disabled:r==="book"?!l.title.trim():!l.text.trim(),children:"Put it on the shelf"}),(0,Ae.jsx)("button",{className:"btn ghost sm",type:"button",onClick:c,children:"Cancel"})]})]})]})}
var A=E(F());
function ts({lead:e,it:a,en:i,sourceId:t}){return(0,A.jsxs)("div",{className:"reveal-card",role:"status",children:[e&&(0,A.jsx)("p",{className:"reveal-lead",children:e}),(0,A.jsx)(ze,{as:"p",className:"serif reveal-it",it:a,en:i}),(0,A.jsx)(Po,{id:t})]})}
function q2({block:e}){let{result:a,done:i,image:t}=ge(),[o,n]=(0,xa.useState)(i.has(e.id)?e.options.findIndex(l=>l.correct):null),[r,s]=(0,xa.useState)(!1);return(0,A.jsxs)("section",{className:"ix ix-pickimage","aria-labelledby":`${e.id}-q`,children:[(0,A.jsx)(ze,{id:`${e.id}-q`,it:e.q,en:e.en}),(0,A.jsx)("div",{className:"pick-grid",role:"group","aria-label":"Choose a picture",children:e.options.map((l,d)=>{let c=l.imageId?t(l.imageId):void 0,p=o===null?"":l.correct?"right":o===d?"wrong":"dim";return(0,A.jsxs)("button",{className:`pick-card ${p}`,disabled:o!==null,"aria-pressed":o===d,onClick:()=>{var u;n(d),a(e.id,!!l.correct,{prompt:e.q,given:l.it,correct:(u=e.options.find(v=>v.correct))==null?void 0:u.it})},children:[l.shape?(0,A.jsx)(EE,{shape:l.shape}):c&&(0,A.jsx)("img",{src:c.src,alt:c.alt}),(0,A.jsx)("span",{className:"serif",children:l.it}),(0,A.jsx)("small",{children:l.en})]},d)})}),o===null&&(0,A.jsx)("div",{className:"row",children:(0,A.jsx)(na,{onShow:()=>{var d;let l=e.options.findIndex(c=>c.correct);a(e.id,!1,{prompt:e.q,given:"(shown)",correct:(d=e.options[l])==null?void 0:d.it}),s(!0),n(l)}})}),o!==null&&(0,A.jsx)(ts,{lead:r?"Ecco!":e.options[o].correct?"Esatto!":"In realt\xE0\u2026",...e.reveal})]})}
function EE({shape:e}){let a={fill:"none",stroke:"currentColor",strokeWidth:3,strokeLinecap:"round"};return(0,A.jsxs)("svg",{viewBox:"0 0 80 80",className:"pick-shape","aria-hidden":"true",children:[e==="helix"&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M26 6 C 58 18, 58 30, 26 42 S -6 66, 26 78",...a,transform:"translate(14 -2)"}),(0,A.jsx)("path",{d:"M54 6 C 22 18, 22 30, 54 42 S 86 66, 54 78",...a,transform:"translate(-14 -2)"}),[14,26,52,64].map(i=>(0,A.jsx)("line",{x1:"30",y1:i,x2:"50",y2:i,...a,strokeWidth:2},i))]}),e==="ladder"&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("line",{x1:"28",y1:"6",x2:"28",y2:"74",...a}),(0,A.jsx)("line",{x1:"52",y1:"6",x2:"52",y2:"74",...a}),[16,30,44,58].map(i=>(0,A.jsx)("line",{x1:"28",y1:i,x2:"52",y2:i,...a,strokeWidth:2},i))]}),e==="ring"&&(0,A.jsx)("circle",{cx:"40",cy:"40",r:"26",...a}),e==="ball"&&(0,A.jsx)("circle",{cx:"40",cy:"40",r:"24",fill:"currentColor",opacity:"0.8"}),e==="zigzag"&&(0,A.jsx)("path",{d:"M14 20 L30 60 L42 20 L54 60 L66 20",...a,strokeLinejoin:"round"})]})}
function j2({block:e}){let{result:a,done:i}=ge(),t=e.target.toUpperCase(),[o,n]=(0,xa.useState)([]),[r,s]=(0,xa.useState)(null),[l,d]=(0,xa.useState)(0),[c,p]=(0,xa.useState)(i.has(e.id)),u=c?t:o.map(m=>{let[b,f]=m.split(":").map(Number);return e.words[b].it[f].toUpperCase()}).join(""),v=u.length===t.length,g=(m,b)=>{let f=`${m}:${b}`;if(!(v||o.includes(f)))if(e.words[m].it[b].toUpperCase()===t[o.length]){let h=[...o,f];n(h),s(null),h.length===t.length&&a(e.id,l===0)}else d(h=>h+1),s(f)};return(0,A.jsxs)("section",{className:"ix ix-letters","aria-labelledby":`${e.id}-q`,children:[(0,A.jsx)("p",{className:"ix-kicker",children:"Il gioco delle lettere"}),(0,A.jsx)("h3",{id:`${e.id}-q`,className:"ix-q",children:e.prompt}),(0,A.jsx)("p",{className:"ix-en",children:e.en}),(0,A.jsx)("div",{className:"lg-words",children:e.words.map((m,b)=>(0,A.jsxs)("div",{className:"lg-word",children:[(0,A.jsx)("div",{className:"lg-letters",role:"group","aria-label":`Letters of ${m.it}`,children:[...m.it].map((f,h)=>f===" "?(0,A.jsx)("span",{className:"lg-gap"},h):(0,A.jsx)("button",{className:`lg-letter ${o.includes(`${b}:${h}`)?"used":""} ${r===`${b}:${h}`?"miss":""}`,disabled:v||o.includes(`${b}:${h}`),onClick:()=>g(b,h),children:f.toUpperCase()},h))}),(0,A.jsxs)("p",{className:"tiny muted",children:[(0,A.jsx)("span",{className:"serif",children:m.it})," \xB7 ",m.en]})]},b))}),(0,A.jsx)("div",{className:"lg-target","aria-live":"polite",children:[...t].map((m,b)=>(0,A.jsx)("span",{className:`lg-slot ${b<u.length?"on":""}`,children:b<u.length?u[b]:""},b))}),!v&&(0,A.jsxs)("div",{className:"row",children:[(0,A.jsx)("p",{className:"small muted",children:r?"Not that letter: try another.":`Tap the letters in order. ${t.length-u.length} to go.`}),(0,A.jsx)("span",{className:"spacer"}),(0,A.jsx)(na,{onShow:()=>{p(!0),a(e.id,!1)}})]}),v&&(0,A.jsx)(ts,{lead:"Ecco!",...e.reveal})]})}
function ME({parts:e,test:a}){let i=e.has("studs"),t=e.has("hollow"),o=e.has("tubes"),n=[25,75,125,175],r=t?70:i?60:70;return(0,A.jsxs)("svg",{viewBox:"-20 0 260 210",className:"brick-art",role:"img","aria-label":`Two bricks seen from the side, cut open. ${i?"Studs on top. ":""}${t?"Hollow underneath. ":""}${o?"Tubes inside.":""}`,children:[(0,A.jsxs)("g",{className:`brick-top ${a}`,children:[t?(0,A.jsx)("path",{d:`M0 ${r} h200 v60 h-8 v-50 h-184 v50 h-8 z`,className:"brick-body"}):(0,A.jsx)("rect",{x:"0",y:r,width:"200",height:"60",rx:"2",className:"brick-body"}),i&&n.map(s=>(0,A.jsx)("rect",{x:s-15,y:r-10,width:"30",height:"10",rx:"2",className:"brick-body"},s)),t&&o&&[50,100,150].map(s=>(0,A.jsx)("rect",{x:s-9,y:r+10,width:"18",height:"50",className:"brick-tube"},s))]}),(0,A.jsxs)("g",{children:[(0,A.jsx)("rect",{x:"0",y:"130",width:"200",height:"60",rx:"2",className:"brick-body lower"}),i&&n.map(s=>(0,A.jsx)("rect",{x:s-15,y:"120",width:"30",height:"10",rx:"2",className:"brick-body lower"},s))]}),a==="click"&&(0,A.jsx)("text",{x:"100",y:"56",textAnchor:"middle",className:"brick-click",children:"click!"})]})}
function O2({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,xa.useState)(i.has(e.id)?e.steps.length:0),[n,r]=(0,xa.useState)(i.has(e.id)?"click":""),s=new Set(e.steps.slice(0,t).map(u=>u.part)),l=t?e.steps[t-1].part:"none",d=e.results.find(u=>u.part===l),c=t===e.steps.length,p=()=>{r(""),requestAnimationFrame(()=>r(c?"click":"slip")),c&&a(e.id,!0)};return(0,A.jsxs)("section",{className:"ix ix-brick","aria-labelledby":`${e.id}-q`,children:[(0,A.jsx)("p",{className:"ix-kicker",children:"Officina \xB7 build it"}),(0,A.jsx)("h3",{id:`${e.id}-q`,className:"ix-q",children:e.prompt}),(0,A.jsx)("p",{className:"ix-en",children:e.en}),(0,A.jsxs)("div",{className:"brick-wrap",children:[(0,A.jsx)(ME,{parts:s,test:n}),(0,A.jsx)("ol",{className:"brick-steps",children:e.steps.map((u,v)=>(0,A.jsxs)("li",{className:v<t?"on":v===t?"next":"",children:[(0,A.jsxs)("button",{className:"chip",disabled:v!==t,onClick:()=>{o(v+1),r("")},children:[v<t?"\u2713 ":"+ ",u.it]}),(0,A.jsxs)("span",{className:"tiny muted",children:[" ",u.en]})]},u.part))})]}),(0,A.jsxs)("div",{className:"row",children:[(0,A.jsx)("button",{className:"btn",onClick:p,children:e.test.it}),(0,A.jsx)("span",{className:"small muted",children:e.test.en})]}),n&&d&&!(c&&n==="click")&&(0,A.jsx)(ts,{lead:c?"Click!":"Oh no\u2026",it:d.it,en:d.en}),c&&n==="click"&&(0,A.jsx)(ts,{lead:"Click! Tiene!",...e.done})]})}
function RE({pick:e}){let a=e.face,i=e.hat,t=e.body,o=e.item;return(0,A.jsxs)("svg",{viewBox:"0 0 160 230",className:"fig-art",role:"img","aria-label":"Your toy figure (our own drawing)",children:[(0,A.jsx)("rect",{x:"44",y:"150",width:"72",height:"12",rx:"2",className:`fig-legs b-${t}`}),(0,A.jsx)("rect",{x:"44",y:"160",width:"34",height:"52",rx:"3",className:`fig-legs b-${t}`}),(0,A.jsx)("rect",{x:"82",y:"160",width:"34",height:"52",rx:"3",className:`fig-legs b-${t}`}),(0,A.jsx)("path",{d:"M52 98 L30 140",className:`fig-arm b-${t}`}),(0,A.jsx)("path",{d:"M108 98 L130 140",className:`fig-arm b-${t}`}),(0,A.jsx)("circle",{cx:"28",cy:"148",r:"8",className:"fig-skin"}),(0,A.jsx)("circle",{cx:"132",cy:"148",r:"8",className:"fig-skin"}),(0,A.jsx)("path",{d:"M52 92 H108 L118 150 H42 Z",className:`fig-torso b-${t}`}),t==="pirata"&&(0,A.jsx)("path",{d:"M47 112 H113 M45 126 H115 M43 140 H117",className:"fig-stripe"}),t==="astronauta"&&(0,A.jsx)("circle",{cx:"80",cy:"116",r:"11",className:"fig-badge"}),t==="cavaliere"&&(0,A.jsx)("path",{d:"M80 104 V140 M66 118 H94",className:"fig-cross"}),t==="cuoco"&&[108,122,136].map(n=>(0,A.jsx)("circle",{cx:"80",cy:n,r:"3",className:"fig-button"},n)),t==="esploratore"&&(0,A.jsx)("path",{d:"M58 96 L80 130 L102 96",className:"fig-strap"}),t==="poliziotto"&&(0,A.jsx)("path",{d:"M86 108 l6 -4 l6 4 v8 l-6 4 l-6 -4 z",className:"fig-badge"}),(0,A.jsx)("rect",{x:"70",y:"84",width:"20",height:"10",className:"fig-skin"}),(0,A.jsx)("rect",{x:"57",y:"40",width:"46",height:"46",rx:"12",className:"fig-skin"}),(0,A.jsx)("rect",{x:"70",y:"31",width:"20",height:"10",rx:"2",className:"fig-skin"}),(0,A.jsxs)("g",{className:"fig-face",children:[a==="occhiolino"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M68 58 h8"}),(0,A.jsx)("circle",{cx:"91",cy:"58",r:"3.4"})]}):a==="occhiali"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"70",cy:"58",r:"7",className:"fig-glass"}),(0,A.jsx)("circle",{cx:"90",cy:"58",r:"7",className:"fig-glass"}),(0,A.jsx)("path",{d:"M77 58 h6"}),(0,A.jsx)("circle",{cx:"70",cy:"58",r:"2.6"}),(0,A.jsx)("circle",{cx:"90",cy:"58",r:"2.6"})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"70",cy:"58",r:"3.4"}),(0,A.jsx)("circle",{cx:"90",cy:"58",r:"3.4"})]}),a==="sorpresa"?(0,A.jsx)("ellipse",{cx:"80",cy:"73",rx:"5",ry:"6"}):a==="barba"?(0,A.jsx)("path",{d:"M60 68 Q80 96 100 68 Q90 78 80 78 Q70 78 60 68 Z",className:"fig-beard"}):(0,A.jsx)("path",{d:"M68 70 Q80 81 92 70",className:"fig-smile"})]}),i==="capelli"&&(0,A.jsx)("path",{d:"M54 54 Q54 28 80 28 Q106 28 106 54 L100 46 Q80 38 60 46 Z",className:"fig-hair"}),i==="pirata"&&(0,A.jsxs)("g",{children:[(0,A.jsx)("path",{d:"M40 40 Q80 4 120 40 Q80 30 40 40 Z",className:"fig-pirate"}),(0,A.jsx)("circle",{cx:"80",cy:"26",r:"4",className:"fig-skull"})]}),i==="casco"&&(0,A.jsx)("path",{d:"M48 66 Q48 18 80 18 Q112 18 112 66 L104 66 Q104 30 80 30 Q56 30 56 66 Z",className:"fig-helmet"}),i==="elmo"&&(0,A.jsxs)("g",{children:[(0,A.jsx)("path",{d:"M52 76 V42 Q52 22 80 22 Q108 22 108 42 V76 H100 V52 H60 V76 Z",className:"fig-knight"}),(0,A.jsx)("path",{d:"M60 52 H100",className:"fig-visor"})]}),i==="cuoco"&&(0,A.jsx)("path",{d:"M58 42 H102 V30 Q112 14 98 10 Q92 0 80 6 Q68 0 62 10 Q48 14 58 30 Z",className:"fig-chef"}),i==="corona"&&(0,A.jsx)("path",{d:"M58 40 L58 20 L69 30 L80 14 L91 30 L102 20 L102 40 Z",className:"fig-crown"}),o==="spada"&&(0,A.jsx)("path",{d:"M132 148 L150 70 M124 132 L142 136",className:"fig-sword"}),o==="bandiera"&&(0,A.jsxs)("g",{children:[(0,A.jsx)("path",{d:"M132 156 V64",className:"fig-pole"}),(0,A.jsx)("path",{d:"M132 66 H156 L150 76 L156 86 H132 Z",className:"fig-flag"})]}),o==="pizza"&&(0,A.jsx)("path",{d:"M132 148 L160 118 Q150 108 138 112 Z",className:"fig-pizza"}),o==="mappa"&&(0,A.jsx)("rect",{x:"128",y:"112",width:"28",height:"22",rx:"2",className:"fig-map"}),o==="chiave"&&(0,A.jsx)("path",{d:"M132 148 L150 106 M146 100 a7 7 0 1 0 10 6",className:"fig-wrench"}),o==="libro"&&(0,A.jsx)("rect",{x:"126",y:"124",width:"22",height:"28",rx:"2",className:"fig-book"})]})}
function W2({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,xa.useState)(()=>Object.fromEntries(e.groups.map(p=>[p.key,0]))),[n,r]=(0,xa.useState)(new Set(i.has(e.id)?e.groups.map(p=>p.key):[])),s=(p,u)=>p.replace(/\{(\w+)\}/g,(v,g)=>{let m=e.groups.find(b=>b.key===g);return m?m.options[t[g]][u]:g}),l=Object.fromEntries(e.groups.map(p=>[p.key,p.options[t[p.key]].art])),d=n.size===e.groups.length,c=(p,u)=>{o(g=>({...g,[p]:u}));let v=new Set(n).add(p);r(v),v.size===e.groups.length&&!i.has(e.id)&&a(e.id,!0)};return(0,A.jsxs)("section",{className:"ix ix-fig","aria-labelledby":`${e.id}-q`,children:[(0,A.jsx)("p",{className:"ix-kicker",children:"Laboratorio \xB7 design it"}),(0,A.jsx)("h3",{id:`${e.id}-q`,className:"ix-q",children:e.prompt}),(0,A.jsx)("p",{className:"ix-en",children:e.en}),(0,A.jsxs)("div",{className:"fig-wrap",children:[(0,A.jsx)(RE,{pick:l}),(0,A.jsx)("div",{className:"fig-groups",children:e.groups.map(p=>(0,A.jsxs)("div",{className:"fig-group",role:"group","aria-label":p.en,children:[(0,A.jsxs)("p",{className:"small",children:[(0,A.jsx)("strong",{className:"serif",children:p.it})," ",(0,A.jsxs)("span",{className:"muted tiny",children:["\xB7 ",p.en]})]}),(0,A.jsx)("div",{className:"row fig-opts",children:p.options.map((u,v)=>(0,A.jsx)("button",{className:`chip ${t[p.key]===v&&n.has(p.key)?"on":""}`,"aria-pressed":t[p.key]===v,onClick:()=>c(p.key,v),title:u.en,children:u.it},u.art))})]},p.key))})]}),(0,A.jsxs)("div",{className:`reveal-card fig-says ${d?"":"soft"}`,"aria-live":"polite",children:[(0,A.jsx)("p",{className:"reveal-lead",children:d?"La tua figura:":"Choose one thing from each group\u2026"}),(0,A.jsxs)("p",{className:"serif reveal-it",children:[s(e.template.it,"it")," ",(0,A.jsx)(ma,{text:s(e.template.it,"it")})]}),(0,A.jsx)("p",{className:"muted small",children:s(e.template.en,"en")})]})]})}
function F2({block:e}){var f;let{result:a,done:i}=ge(),[t,o]=(0,xa.useState)(i.has(e.id)?e.rounds.length-1:0),[n,r]=(0,xa.useState)(e.rounds.map(h=>i.has(e.id)?h.options.findIndex(y=>y.real):null)),[s,l]=(0,xa.useState)(0),[d,c]=(0,xa.useState)([]),[p,u]=(0,xa.useState)(!1),v=e.rounds[t],g=n[t],m=t===e.rounds.length-1,b=(h,y=!1)=>{var N,R;let k=n.slice();k[t]=h,r(k);let _=s+(!y&&v.options[h].real?1:0);l(_);let x=y||d.length>0;y&&c([...d,t]),m&&a(e.id,!x,{prompt:(R=(N=e.title)==null?void 0:N.it)!=null?R:e.prompt,given:`${_}/${e.rounds.length}`})};return(0,A.jsxs)("section",{className:"ix ix-decide","aria-labelledby":`${e.id}-q`,children:[(0,A.jsx)(ze,{as:"p",className:"serif decide-lead",it:e.prompt,en:e.en}),(0,A.jsxs)("h3",{id:`${e.id}-q`,className:"ix-q",lang:"it",children:[v.q," ",(0,A.jsx)(ma,{text:v.q})," ",(0,A.jsx)(ba,{open:p,onClick:()=>u(!p)})]}),p&&(0,A.jsx)("span",{className:"en-reveal",children:v.en}),(0,A.jsx)("div",{className:"reveal-opts",role:"group","aria-label":"Your decision",children:v.options.map((h,y)=>{let k=g===null?"":h.real?"right":g===y?"chosen":"dim";return(0,A.jsxs)("button",{className:`reveal-opt ${k}`,disabled:g!==null,"aria-pressed":g===y,onClick:()=>b(y),children:[(0,A.jsx)("span",{className:"serif",children:h.it}),p&&(0,A.jsx)("small",{children:h.en})]},y)})}),g===null&&(0,A.jsx)("div",{className:"row",children:(0,A.jsx)(na,{onShow:()=>b(v.options.findIndex(h=>h.real),!0)})}),g!==null&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ts,{lead:d.includes(t)?void 0:v.options[g].real?(f=e.rightLead)!=null?f:"\u2713":"Che cosa \xE8 successo davvero:",...v.real}),!m&&(0,A.jsx)("div",{className:"row",children:(0,A.jsx)("button",{className:"btn",onClick:()=>{o(t+1),u(!1)},children:"Avanti \u2192"})})]})]})}
function $2({block:e}){let{image:a}=ge(),i=a(e.iconId),[t,o]=(0,xa.useState)(!1);return(0,A.jsxs)("figure",{className:"ix ix-quote","aria-labelledby":`${e.id}-who`,children:[(0,A.jsx)("div",{className:"quote-portrait",children:i!=null&&i.src?(0,A.jsx)("img",{src:i.src,alt:i.alt}):null}),(0,A.jsxs)("div",{className:"quote-body",children:[(0,A.jsxs)("blockquote",{className:"quote-bubble",children:[(0,A.jsxs)("p",{className:"serif quote-it",children:["\xAB",e.it,"\xBB ",(0,A.jsx)(ma,{text:e.it})]}),t?(0,A.jsxs)("p",{className:"quote-orig",lang:"en",children:["\u201C",e.original,"\u201D"]}):(0,A.jsx)("button",{className:"linklike tiny",onClick:()=>o(!0),children:"Read the original words"})]}),(0,A.jsxs)("figcaption",{children:[(0,A.jsx)("span",{id:`${e.id}-who`,className:"quote-who",children:e.who.name})," ",(0,A.jsx)(R2,{id:e.id,quote:{kind:"quote",text:e.it,original:e.original,who:e.who.name,book:e.work.title,author:e.work.author},book:e.work})]})]})]})}
function G2({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),n=e.items.length,
[st,setSt]=xa.useState(function(){return e.items.map(function(v){return was?{at:v.bin,ft:!0}:{at:null,ft:null}})}),
[sel,setSel]=xa.useState(null),[fb,setFb]=xa.useState(null),[bad,setBad]=xa.useState(null),
placed=st.filter(function(x){return x.at!==null}).length,all=placed===n,score=st.filter(function(x){return x.ft}).length,
binOf=function(id){return e.bins.find(function(b){return b.id===id})},
cs=sel!==null&&st[sel].at===null?sel:st.findIndex(function(x){return x.at===null}),
pick=function(i){if(st[i].at!==null)return;setSel(i);setFb(null)},
drop=function(b){if(cs<0)return;var sel=cs,it=e.items[sel],s=st.slice();
 if(it.bin===b){s[sel]={at:b,ft:s[sel].ft===null?!0:s[sel].ft};setSt(s);setFb({ok:!0,i:sel});setSel(null);
  if(s.every(function(x){return x.at!==null})&&!was){var sc=s.filter(function(x){return x.ft}).length;a(e.id,sc>=Math.ceil(n/2),{prompt:e.title.it,given:sc+"/"+n})}}
 else{s[sel]={at:null,ft:!1};setSt(s);setFb({ok:!1,i:sel});setBad(b);setTimeout(function(){setBad(null)},600)}},
cur=fb?e.items[fb.i]:null;
return H("section",{className:"ix ix-sort sx"+(e.look==="wall"?" look-wall":""),"aria-labelledby":e.id+"-q"},
H("p",{className:"ix-kicker"},e.title.it+" · "+placed+"/"+n),
H("p",{className:"small muted",id:e.id+"-q"},e.prompt+" ",H("span",{className:"tiny"},"("+e.en+")")),
!all&&H("div",{className:"sx-tray"},H("div",{className:"sx-pool",role:"group","aria-label":"Cards"},e.items.map(function(v,i){return st[i].at===null?H("button",{key:i,type:"button",className:"sx-chip serif"+(cs===i?" on":""),"aria-pressed":cs===i,onClick:function(){pick(i)}},v.it):null})),cs>=0&&H("p",{className:"sx-en",lang:"en"},e.items[cs].en)),
H("div",{className:"sx-bins sx-n"+e.bins.length,style:{"--n":e.bins.length},role:"group","aria-label":"Buckets"},e.bins.map(function(b,bi){
 return H("button",{key:b.id,type:"button",disabled:cs<0,className:"sx-bin c"+(bi%4)+(cs>=0?" ready":"")+(bad===b.id?" bad":""),onClick:function(){drop(b.id)},"aria-label":b.it+" ("+b.en+")"},
  H("span",{className:"sx-bh"},H("b",{className:"serif"},b.it),H("small",null,b.en)),
  H("span",{className:"sx-bl"},e.items.map(function(v,i){return st[i].at===b.id?H("span",{key:i,className:"sx-pill serif"},v.it):null})))})),
cur&&H(ts,{lead:fb.ok?"Esatto!":"Non proprio. Riprova.",it:cur.why.it,en:cur.why.en}),
all&&H("p",{className:"small"},H("b",null,score+"/"+n)," ",score===n?"Perfetto!":"Bene!"),
all&&e.done&&H(ts,{it:e.done.it,en:e.done.en}))}
function B2({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,xa.useState)(0),[n,r]=(0,xa.useState)(null),[s,l]=(0,xa.useState)(0),[d,c]=(0,xa.useState)(i.has(e.id)),p=(0,xa.useMemo)(()=>new Intl.NumberFormat("it-IT",{useGrouping:"always"}),[]),u=e.pairs[t],v=u.a.n>=u.b.n?"a":"b",g=m=>{if(n)return;r(m);let b=s+(m===v?1:0);l(b),t===e.pairs.length-1&&a(e.id,b>=Math.ceil(e.pairs.length/2))};return d?(0,A.jsxs)("section",{className:"ix ix-bigger",children:[(0,A.jsx)("p",{className:"ix-kicker",children:"Chi vince?"}),(0,A.jsx)("h3",{className:"ix-q",children:e.prompt}),(0,A.jsx)("ul",{className:"bigger-list",children:e.pairs.flatMap(m=>[m.a,m.b]).filter((m,b,f)=>f.findIndex(h=>h.it===m.it)===b).sort((m,b)=>b.n-m.n).map(m=>(0,A.jsxs)("li",{children:[(0,A.jsx)("span",{className:"serif",children:m.it})," ",(0,A.jsx)("span",{className:"tiny muted",children:m.en})," ",(0,A.jsx)("strong",{children:p.format(m.n)})," ",(0,A.jsx)("span",{className:"tiny",children:e.unit.it})]},m.it))}),(0,A.jsx)(Po,{id:e.sourceId})]}):(0,A.jsxs)("section",{className:"ix ix-bigger","aria-labelledby":`${e.id}-q`,children:[(0,A.jsxs)("p",{className:"ix-kicker",children:["Chi vince? \xB7 ",t+1,"/",e.pairs.length]}),(0,A.jsx)("h3",{id:`${e.id}-q`,className:"ix-q",children:e.prompt}),(0,A.jsx)("p",{className:"ix-en",children:e.en}),(0,A.jsx)("div",{className:"bigger-pair",role:"group","aria-label":"Choose the bigger one",children:["a","b"].map((m,b)=>(0,A.jsxs)("button",{className:`bigger-card ${n?m===v?"right":n===m?"wrong":"dim":""}`,disabled:!!n,onClick:()=>g(m),children:[(0,A.jsx)("span",{className:"serif",children:u[m].it}),(0,A.jsx)("small",{children:u[m].en}),n&&(0,A.jsxs)("strong",{className:"bigger-n",children:[p.format(u[m].n)," ",(0,A.jsx)("span",{className:"tiny",children:e.unit.it})]}),b===0&&(0,A.jsx)("span",{className:"bigger-vs","aria-hidden":!0,children:"o"})]},m))}),n&&(0,A.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,A.jsx)("p",{className:"reveal-lead",children:n===v?"Esatto!":"No, \xE8 l'altro!"}),u.note&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("p",{className:"serif reveal-it",children:[u.note.it," ",(0,A.jsx)(ma,{text:u.note.it})]}),(0,A.jsx)("p",{className:"muted small",children:u.note.en})]}),(0,A.jsx)("div",{className:"row",children:t<e.pairs.length-1?(0,A.jsx)("button",{className:"btn",onClick:()=>{o(t+1),r(null)},children:"Avanti \u2192"}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("p",{className:"small",children:[s,"/",e.pairs.length,"!"]}),(0,A.jsx)("button",{className:"btn ghost",onClick:()=>c(!0),children:"See them all, biggest first"})]})}),t===e.pairs.length-1&&(0,A.jsx)(Po,{id:e.sourceId})]})]})}
var ro=E(we());
var wi=E(we()),H2=E(uu());
var fe=E(F());
function RxNW(v,m){try{var out=[];for(var k=0;k<m.length;k++){var t=v[k]&&v[k].text||"",nx=v[k+1],pm;if(k+1<m.length&&(/['\u2019]$/.test(t)||/\u00ab\s*$/.test(t))){out.push(ro.createElement("span",{className:"nw",key:"nw"+k},m[k],m[k+1]));k++}else if(v[k]&&v[k].kind==="word"&&nx&&nx.kind!=="word"&&typeof nx.text==="string"&&(pm=/^[,.;:!?\u00bb)\u2026]+/.exec(nx.text))){out.push(ro.createElement("span",{className:"nw",key:"nw"+k},m[k],pm[0]));var rest=nx.text.slice(pm[0].length);if(rest)out.push(rest);k++}else out.push(m[k])}return out}catch(e){return m}}
function RxGlue(m,tools){try{if(!tools||!Array.isArray(m)||!m.length)return[m,tools];var last=m[m.length-1];return m.slice(0,-1).concat([ro.createElement("span",{className:"nw",key:"glue"},last,tools)])}catch(e){return[m,tools]}}
function RxName(tk,k){try{var t=tk[k];if(!t||t.kind!=="word")return!1;var c=t.text.charAt(0);if(c===c.toLowerCase())return!1;var first=-1;for(var i=0;i<tk.length;i++){if(tk[i].kind==="word"){first=i;break}}if(k===first)return!1;var nx0=null;for(var j0=k+1;j0<tk.length;j0++){if(tk[j0].kind==="word"){nx0=tk[j0];break}else if(tk[j0].text&&/[.!?\u00bb"]/.test(tk[j0].text))break}if(nx0){var nc0=nx0.text.charAt(0);if(nc0!==nc0.toLowerCase())return!0}var b=Ao(t.key);if(b&&/particle/i.test(an(b.tag))){var nx=null;for(var j=k+1;j<tk.length;j++){if(tk[j].kind==="word"){nx=tk[j];break}}var nc=nx?nx.text.charAt(0):"";return!!nx&&nc!==nc.toLowerCase()}return!b||/proper/i.test(an(b.tag))}catch(e){return!1}}
function Al({sentences:e,mode:a}){let[i,t]=(0,wi.useState)(null),[o,n]=(0,wi.useState)({}),[r,s]=(0,wi.useState)(null),[l,d]=(0,wi.useState)(null),{journey:c}=ge(),p=je();return(0,fe.jsxs)("div",{className:`story-p ${a.highlight?"hl":""} ${a.pick?"picking":""}`,children:[e.map(u=>{var f,h;if(u.bridge)return(0,fe.jsxs)("span",{className:"sent bridge",lang:"en",children:[u.it," "]},u.id);let v=ir(u.it),g=a.showEn||o[u.id],m=LvGapSwap(u,v,v.map((y,k)=>y.kind==="word"&&!a.pick&&!RxName(v,k)?(0,fe.jsx)("button",{className:`w ${y.target?"target":""} ${(i==null?void 0:i.sentence.id)===u.id&&i.index===k?"sel":""} ${(r==null?void 0:r.sid)===u.id&&r.index===k?"phrase-start":""}`,onClick:_=>{if(r&&r.sid===u.id){d({text:Jm(v,r.index,k),sentence:r.sentence,sentenceEn:r.sentenceEn}),s(null);return}s(null),t({sentence:u,tokens:v,index:k,anchor:_.currentTarget})},children:y.text},k):(0,fe.jsx)("span",{className:y.target?"target":void 0,children:y.text},k))),_nw=(m=RxNW(v,m)),b=(h=(f=a.pick)==null?void 0:f.marked)==null?void 0:h[u.id];return(0,fe.jsxs)("span",{className:`sent ${a.playing===u.id?"speaking":""}`,"data-sid":u.id,children:[a.pick?(0,fe.jsx)("button",{className:`sent-pick ${b!=null?b:""}`,onClick:()=>a.pick.onPick(u.id),"aria-label":`Choose: ${Ye(u.it)}`,children:m}):RxGlue(m,!a.pick&&(0,fe.jsxs)("span",{className:"sent-tools",children:[p&&(0,fe.jsx)("button",{className:"say","aria-label":"Listen to this sentence",onClick:()=>xe(Ye(u.it),a.rate),children:(0,fe.jsx)(Ne,{size:15})}),!a.showEn&&(0,fe.jsx)("button",{className:"en-toggle","aria-pressed":!!o[u.id],"aria-label":"Show the English translation of this sentence",onClick:()=>n(y=>({...y,[u.id]:!y[u.id]})),children:"EN"})]})),g&&(0,fe.jsx)("span",{className:"tr",children:u.en})," "]},u.id)}),i&&(0,fe.jsx)(V2,{sel:i,rate:a.rate,onClose:()=>t(null),onPhraseStart:()=>{s({sid:i.sentence.id,index:i.index,tokens:i.tokens,sentence:Ye(i.sentence.it),sentenceEn:i.sentence.en}),t(null)}}),r&&(0,fe.jsx)(Xm,{onCancel:()=>s(null)}),l&&(0,fe.jsx)(Zm,{phrase:l.text,sentence:l.sentence,sentenceEn:l.sentenceEn,courseId:c.lessonKey.split("/")[0],onClose:()=>d(null)})]})}
function ph({text:e,id:a,className:i}){let[t,o]=(0,wi.useState)(null),n=ir(e),mg=irm(e),r={id:a,it:e,en:""};return(0,fe.jsxs)("span",{className:`tap-text ${i!=null?i:""}`,lang:"it",children:[n.map((s,l)=>s.kind==="word"&&!RxName(n,l)&&!(/pron/.test(i||"")&&!Ao(s.key))?(0,fe.jsx)("button",{className:`w ${s.target?"ending":""} ${(t==null?void 0:t.index)===mg.map[l]?"sel":""}`,onClick:d=>o({sentence:r,tokens:mg.tokens,index:mg.map[l],anchor:d.currentTarget}),children:s.text},l):(0,fe.jsx)("span",{className:s.target?"ending":void 0,children:s.text},l)),t&&(0,fe.jsx)(V2,{sel:t,rate:.85,onClose:()=>o(null)})]})}
function V2({sel:e,onClose:a,rate:i}){var P,z,H;let t=(z=(P=(0,wi.useContext)(pn))==null?void 0:P.journey)!=null?z:{annotations:{},phrases:[],lessonKey:""},{addCard:o,state:n}=oe(),r=je(),s=(0,wi.useRef)(null),[l,d]=(0,wi.useState)({top:-999,left:0,below:!0}),[c,p]=(0,wi.useState)(null),[u,v]=(0,wi.useState)([]),g=e.tokens[e.index],m=(H=t.annotations[`${g.key}@${e.sentence.id}`])!=null?H:t.annotations[g.key],b=m?void 0:Ao(g.key),f=m!=null?m:b?{en:b.en,lemma:b.lemma,pos:an(b.tag),infl:void 0,role:void 0}:void 0,h=DE(t.phrases,e.tokens,e.index);(0,wi.useLayoutEffect)(()=>{let V=()=>{var K,me;let q=e.anchor.getBoundingClientRect(),S=Math.min(330,window.innerWidth-24),C=(me=(K=s.current)==null?void 0:K.offsetHeight)!=null?me:220,O=q.bottom+C+12<window.innerHeight||q.top<C+12;d({top:O?q.bottom+8:q.top-C-8,left:Math.max(12,Math.min(q.left+q.width/2-S/2,window.innerWidth-S-12)),below:O})};return V(),window.addEventListener("scroll",V,!0),window.addEventListener("resize",V),()=>{window.removeEventListener("scroll",V,!0),window.removeEventListener("resize",V)}},[e]),(0,wi.useEffect)(()=>{var S;(S=s.current)==null||S.focus({preventScroll:!0});let V=C=>{C.key==="Escape"&&(a(),e.anchor.focus({preventScroll:!0}))},q=C=>{s.current&&!s.current.contains(C.target)&&C.target!==e.anchor&&!c&&a()};return window.addEventListener("keydown",V),window.addEventListener("mousedown",q),()=>{window.removeEventListener("keydown",V),window.removeEventListener("mousedown",q)}},[e,a,c]);let y=f&&/verb/i.test(f.pos)&&!/particip|gerund/i.test(f.pos),k=f==null?void 0:f.lemma.replace(/\s*\+.*$/,"").replace(/si$/,"e").replace(/rsi$/,"re"),_=y&&k&&ao(k)?k:null,x=g.text.toLowerCase(),N=!!f,R=V=>!!n.cards[V]||u.includes(V);return(0,H2.createPortal)((0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsxs)("span",{ref:s,className:`wpop ${l.below?"below":"above"} ${e.anchor.closest(".journey.motion")?"anim":""}`,role:"dialog","aria-label":`About \xAB${g.text}\xBB`,tabIndex:-1,style:{top:l.top,left:l.left},children:[(0,fe.jsxs)("span",{className:"wpop-head",children:[(0,fe.jsx)("span",{className:"wpop-word",children:g.text}),r&&(0,fe.jsx)("button",{className:"icon-btn sm","aria-label":"Pronounce the word",onClick:()=>xe(g.text,i*.9),children:(0,fe.jsx)(Ne,{size:14})}),(0,fe.jsx)("span",{className:"spacer"}),(0,fe.jsx)("button",{className:"icon-btn sm","aria-label":"Close",onClick:a,children:"\u2715"})]}),f?(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("span",{className:"wpop-en",children:f.en}),f.lemma&&f.lemma.toLowerCase()!==g.text.toLowerCase()&&(0,fe.jsxs)("span",{className:"small muted",children:["from ",(0,fe.jsx)("b",{className:"serif",children:f.lemma})]})]}):(0,fe.jsx)("span",{className:"muted small",children:"No note for this word yet."}),h&&(0,fe.jsxs)("span",{className:"wpop-phrase",children:["Part of ",(0,fe.jsxs)("b",{children:["\xAB",h.it,"\xBB"]}),": ",h.en,h.note?` (${h.note})`:""]}),(0,fe.jsxs)("span",{className:"wpop-actions",children:[N&&(0,fe.jsx)("button",{className:"btn sm ghost",disabled:R(x),onClick:()=>{o(x,f.en,{lemma:f.lemma,pos:f.pos,example:Ye(e.sentence.it),sentenceEn:e.sentence.en,courseId:t.lessonKey.split("/")[0]||void 0}),v(V=>[...V,x])},children:R(x)?"Saved \u2713":"Save"}),h&&(0,fe.jsx)("button",{className:"btn sm ghost",disabled:R(h.it),onClick:()=>{o(h.it,h.en,{kind:"phrase",example:Ye(e.sentence.it),sentenceEn:e.sentence.en,courseId:t.lessonKey.split("/")[0]||void 0}),v(V=>[...V,h.it])},children:R(h.it)?"Expression saved \u2713":"Save the expression"}),_&&(0,fe.jsx)("button",{className:"btn sm ghost",onClick:()=>p(_),children:"All tenses"})]})]}),c&&(0,fe.jsx)(Km,{lemma:c,form:g.text,onClose:()=>p(null)})]}),document.body)}
function DE(e,a,i){let t=a.map((n,r)=>({t:n,i:r})).filter(n=>n.t.kind==="word"),o=t.findIndex(n=>n.i===i);for(let n of e){let r=ir(n.it).filter(s=>s.kind==="word").map(s=>s.key);for(let s=Math.max(0,o-r.length+1);s<=o;s++)if(r.every((l,d)=>{var c;return((c=t[s+d])==null?void 0:c.t.key)===l}))return n}return null}
var Wa=E(we());
var G=E(F());
function U2({block:e}){let{result:a,done:i,journey:t}=ge(),[o,n]=(0,Wa.useState)(i.has(e.id)?e.options.findIndex(d=>d.correct):null),[r,s]=(0,Wa.useState)(!1),l=t.sources.find(d=>d.id===e.reveal.sourceId);return(0,G.jsxs)("section",{className:"ix ix-reveal","aria-labelledby":`${e.id}-q`,children:[(0,G.jsx)("p",{className:"ix-kicker",children:t.level==="A1"?"Guess":"Indovina"}),(0,G.jsxs)("h3",{id:`${e.id}-q`,className:"ix-q",lang:"it",children:[e.q," ",(0,G.jsx)(ma,{text:e.q})," ",(0,G.jsx)(ba,{open:r,onClick:()=>s(!r)})]}),r&&(0,G.jsx)("span",{className:"en-reveal",children:e.en}),(0,G.jsx)("div",{className:"reveal-opts",role:"group","aria-label":"Choose one",children:e.options.map((d,c)=>{let p=o===null?"":d.correct?"right":o===c?"wrong":"dim";return(0,G.jsxs)("button",{className:`reveal-opt ${p}`,disabled:o!==null,"aria-pressed":o===c,onClick:()=>{var u;n(c),a(e.id,!!d.correct,{prompt:e.q,given:d.it,correct:(u=e.options.find(v=>v.correct))==null?void 0:u.it})},children:[(0,G.jsx)("span",{className:"serif",children:d.it}),r&&(0,G.jsx)("small",{children:d.en})]},c)})}),o!==null&&(0,G.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,G.jsx)("p",{className:"reveal-lead",children:e.options[o].correct?"Esatto!":"In realt\xE0\u2026"}),(0,G.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.reveal.it,en:e.reveal.en}),l&&!1&&(0,G.jsxs)("p",{className:"tiny",children:["Source:"," ",(0,G.jsx)("a",{href:l.url,target:"_blank",rel:"noreferrer",children:l.label})]})]})]})}
function uh({id:e,en:a,tiles:i,extra:t,note:o,hint:n,inline:r=!0}){let{result:s,done:l}=ge(),d=bi([...i,...t].map((y,k)=>({t:y,i:k})),Wi(e)),[c,p]=(0,Wa.useState)(l.has(e)?i.map((y,k)=>k):[]),[u,v]=(0,Wa.useState)(l.has(e)?"right":null),g=y=>y.map(k=>[...i,...t][k]).join(" "),m=i.join(" "),b=()=>{let y=dn(g(c))===dn(m);v(y?"right":"wrong"),s(e,y,{prompt:a,given:g(c),correct:m})},f=()=>{s(e,!1,{prompt:a,given:g(c)||"(shown)",correct:m}),p(i.map((y,k)=>k)),v("shown")},h=u==="right"||u==="shown";return(0,G.jsxs)("section",{className:`ix ix-tiles ${r?"":"ex"}`,children:[r&&(0,G.jsx)("p",{className:"ix-kicker",children:"Ricostruisci la frase"}),(0,G.jsx)("p",{className:"ix-q",children:a}),(0,G.jsxs)("div",{className:"tile-line","aria-label":"Your sentence","aria-live":"polite",children:[c.length===0&&(0,G.jsx)("span",{className:"muted small",children:"Tap the tiles in order."}),c.map((y,k)=>(0,G.jsx)("button",{className:"tile placed",disabled:h,onClick:()=>{p(_=>_.filter((x,N)=>N!==k)),v(null)},"aria-label":`Remove ${[...i,...t][y]}`,children:[...i,...t][y]},k))]}),(0,G.jsx)("div",{className:"tile-pool",children:d.map(({t:y,i:k})=>(0,G.jsx)("button",{className:"tile",disabled:c.includes(k)||h,onClick:()=>{p(_=>[..._,k]),v(null)},children:y},k))}),!h&&(0,G.jsxs)("div",{className:"row",children:[(0,G.jsx)("button",{className:"btn sm",disabled:c.length===0,onClick:b,children:"Check"}),c.length>0&&(0,G.jsx)("button",{className:"btn sm ghost",onClick:()=>{p([]),v(null)},children:"Clear"}),n&&(0,G.jsx)(Xr,{hint:n}),(0,G.jsx)(na,{onShow:f})]}),(0,G.jsx)(ft,{verdict:u,explain:h?`\xAB${m}\xBB${o?". "+o:""}`:o!=null?o:"Check the word order and the verb ending.",onRetry:()=>{p([]),v(null)}}),h&&(0,G.jsx)(ma,{text:m,label:"Listen to the sentence"})]})}
function Q2({block:e}){let{image:a,result:i}=ge(),[t,o]=(0,Wa.useState)(null),[n,r]=(0,Wa.useState)([]),s=a(e.imageId);if(!s)return null;if(s.placeholder||e.spots.length===0)return(0,G.jsx)(Oi,{id:e.imageId,className:"wide"});let l=e.spots.find(c=>c.id===t),d=c=>{if(o(c.id),!n.includes(c.id)){let p=[...n,c.id];r(p),p.length===e.spots.length&&i(e.id,!0)}};return(0,G.jsxs)("section",{className:"ix ix-hotspots",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Esplora l'immagine"}),(0,G.jsx)("p",{className:"ix-q",children:e.prompt}),(0,G.jsxs)("p",{className:"ix-en",children:[e.en," \xB7 ",n.length," of ",e.spots.length," found"]}),(0,G.jsxs)(Oi,{id:e.imageId,className:"wide",children:[e.spots.map((c,p)=>(0,G.jsx)("button",{className:`spot ${n.includes(c.id)?"seen":""} ${t===c.id?"open":""}`,style:{left:`${c.x}%`,top:`${c.y}%`},"aria-label":`Detail ${p+1}${n.includes(c.id)?`: ${c.it}, ${c.en}`:""}`,"aria-expanded":t===c.id,onClick:()=>d(c),children:p+1},c.id)),l&&(0,G.jsxs)("span",{className:`spot-pop ${l.x>45?"left":""}`,style:{left:`${l.x}%`,top:`${l.y}%`},role:"status",children:[(0,G.jsx)("b",{className:"serif",children:l.it})," ",(0,G.jsx)("span",{children:l.en}),(0,G.jsx)(ma,{text:l.it})]})]}),l&&(0,G.jsxs)("p",{className:"spot-line",role:"status",children:[(0,G.jsx)("b",{className:"serif",children:l.it})," ",(0,G.jsx)("span",{children:l.en})," ",(0,G.jsx)(ma,{text:l.it})]})]})}
function Y2({block:e,active:a,onActivate:i,marked:t}){let{done:o}=ge(),n=o.has(e.id)||t[e.answer]==="right",r=Object.values(t).includes("wrong")&&!n;return(0,G.jsxs)("section",{className:`ix ix-evidence ${a?"active":""}`,children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Trova la prova"}),(0,G.jsx)(ze,{as:"p",it:e.q,en:e.en}),n?(0,G.jsx)(ft,{verdict:"right",explain:e.explain}):a?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)("p",{className:"small evidence-instr",role:"status",children:["Now tap the sentence in the text above that proves it. ",r&&"That sentence doesn't prove it. Try another one."]}),(0,G.jsx)("button",{className:"btn sm ghost",onClick:()=>i(!1),children:"Cancel"})]}):(0,G.jsx)("button",{className:"btn sm",onClick:()=>i(!0),children:"Find it in the text"})]})}
function K2({block:e,rate:a}){let{sentence:i,result:t,done:o}=ge(),n=i(e.sentenceId),r=je(),[s,l]=(0,Wa.useState)(0),[d,c]=(0,Wa.useState)(""),[p,u]=(0,Wa.useState)(o.has(e.id)),[sk,setSk]=(0,Wa.useState)(!1);if((0,Wa.useEffect)(()=>()=>Uo(),[]),!n)return null;let v=Ye(n.it),g=new Set(dn(d).split(" ").filter(m=>m.length>2));return sk?(0,G.jsxs)("section",{className:"ix ix-audio",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Ascolta e scopri"}),(0,G.jsxs)("p",{className:"small muted",children:["Skipped for now. ",(0,G.jsx)("button",{className:"link-btn small",onClick:()=>setSk(!1),children:"Listen now"})]})]}):(0,G.jsxs)("section",{className:"ix ix-audio",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Ascolta e scopri"}),(0,G.jsx)("p",{className:"ix-q",children:e.prompt}),r?(0,G.jsxs)("div",{className:"row",children:[(0,G.jsxs)("button",{className:"btn sm",onClick:()=>{xe(v,a),l(m=>m+1)},children:[(0,G.jsx)(Ne,{size:15})," ",s?"Play again":"Play"]}),(0,G.jsx)("button",{className:"btn sm ghost",onClick:()=>{xe(v,.65),l(m=>m+1)},children:"Slower"})]}):(0,G.jsx)("p",{className:"small muted",children:"Your browser has no Italian voice, so you can't hear this one. You can still read the transcription."}),!p&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)("label",{className:"small",htmlFor:`${e.id}-g`,children:"Write what you understood (optional, Italian or English):"}),(0,G.jsx)("textarea",{id:`${e.id}-g`,rows:2,className:"input",value:d,onChange:m=>c(m.target.value)}),(0,G.jsx)("button",{className:"btn sm ghost",onClick:()=>{u(!0),t(e.id,!0)},children:"Reveal the transcription"}),(0,G.jsx)("button",{className:"btn sm ghost",onClick:()=>{setSk(!0),t(e.id,!0)},children:"Skip"})]}),p&&(0,G.jsxs)("div",{className:"reveal-card",children:[(0,G.jsx)("p",{className:"serif reveal-it",children:v.split(" ").map((m,b)=>(0,G.jsxs)("span",{className:g.has(dn(m))?"matched":void 0,children:[m," "]},b))}),(0,G.jsx)("p",{className:"muted small",children:n.en}),d&&(0,G.jsxs)("p",{className:"small",children:["You wrote: \xAB",d,"\xBB. Words you caught are underlined."]})]})]})}
function J2({block:e,mode:a}){let{result:i,journey:t}=ge(),[o,n]=(0,Wa.useState)(null),r=e.options.find(l=>l.id===o),s=t.sources.find(l=>l.id===(r==null?void 0:r.sourceId));return(0,G.jsxs)("section",{className:"ix ix-investigate",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Indaga"}),(0,G.jsx)(ze,{as:"p",it:e.prompt,en:e.en}),(0,G.jsx)("div",{className:"inv-opts",children:e.options.map(l=>(0,G.jsxs)("button",{className:`inv-opt ${o===l.id?"on":""}`,"aria-pressed":o===l.id,onClick:()=>{n(l.id),i(e.id,!0)},children:[(0,G.jsx)("span",{className:"serif",children:l.title}),(0,G.jsx)("small",{children:l.en})]},l.id))}),r&&(0,G.jsxs)("div",{className:"inv-body",children:[(0,G.jsx)(Al,{sentences:r.sentences,mode:{...a,pick:null}}),s&&!1&&(0,G.jsxs)("p",{className:"tiny",children:["Source:"," ",(0,G.jsx)("a",{href:s.url,target:"_blank",rel:"noreferrer",children:s.label})]})]})]})}
var yb=(e,a)=>e.map(i=>{var t,o;return`minmax(0, ${((o=(t=a(i))==null?void 0:t.ratio)!=null?o:4/3).toFixed(3)}fr)`}).join(" ");
function X2({block:e}){let{image:a}=ge();return(0,G.jsx)("div",{className:"img-row",style:{gridTemplateColumns:yb(e.imageIds,a)},children:e.imageIds.map(i=>(0,G.jsx)(Oi,{id:i},i))})}
function Z2({block:e}){let{result:a,done:i,journey:t}=ge(),o=e.spots.find(p=>p.correct),[n,r]=(0,Wa.useState)(i.has(e.id)?[o.id]:[]),s=n.includes(o.id),l=e.spots.find(p=>p.id===n[n.length-1]),d=t.sources.find(p=>p.id===e.reveal.sourceId),c=p=>{if(s||n.includes(p))return;let u=[...n,p];r(u),p===o.id?a(e.id,u.length===1):u.length===1&&a(e.id,!1)};return(0,G.jsxs)("section",{className:"ix ix-map",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Dove siamo?"}),(0,G.jsx)(ze,{as:"p",it:e.prompt,en:e.en}),(0,G.jsx)("div",{className:"map-wrap",children:(0,G.jsx)(Oi,{id:e.imageId,children:e.spots.map(p=>{let u=n.includes(p.id)?p.correct?"right":"wrong":"";return(0,G.jsxs)("button",{className:`map-pin ${u}`,style:{left:`${p.x}%`,top:`${p.y}%`},"aria-label":`${p.label}${u?`: ${p.it}`:""}`,disabled:s&&!p.correct,onClick:()=>c(p.id),children:[p.label,u&&(0,G.jsx)("span",{className:`map-pin-name${p.x>50?" left":""}`,children:p.it})]},p.id)})})}),!s&&l&&(0,G.jsxs)("p",{className:"fb wrong",role:"status",children:[(0,G.jsxs)("b",{children:["No: ",l.label," is ",l.it]})," ","(",l.en,"). Try another letter."]}),!s&&(0,G.jsx)(na,{onShow:()=>{n.length||a(e.id,!1),r([...n,o.id])}}),s&&(0,G.jsxs)("div",{className:"reveal-body",role:"status",children:[(0,G.jsx)("p",{className:"serif",children:e.reveal.it}),(0,G.jsx)("p",{className:"small muted",children:e.reveal.en}),d&&!1&&(0,G.jsxs)("p",{className:"tiny muted",children:["Source:"," ",(0,G.jsx)("a",{href:d.url,target:"_blank",rel:"noreferrer",children:d.label})]})]})]})}
function eC({block:e}){var H,V,q;let{result:a,done:i,journey:t}=ge(),[o,n]=(0,Wa.useState)(i.has(e.id)?e.targets.map(S=>S.id):[]),[r,s]=(0,Wa.useState)(null),[l,d]=(0,Wa.useState)({}),[c,p]=(0,Wa.useState)(!1),[u,v]=(0,Wa.useState)(null),[g,m]=(0,Wa.useState)(null),[b,f]=(0,Wa.useState)(null),h=t.sources.find(S=>S.id===e.sourceId),y=(V=r!=null?r:(H=e.targets.find(S=>!o.includes(S.id)))==null?void 0:H.id)!=null?V:null,k=e.targets.find(S=>S.id===y),_=(S,C,O)=>{let[K,me,Ee,pa]=S.box;return C>=K-3&&C<=K+Ee+3&&O>=me-3&&O<=me+pa+3},x=(S,C)=>{let O=o.includes(S)?o:[...o,S];n(O),v(S),s(null),f(null),m(null);let K=c||!C;C||p(!0),O.length===e.targets.length&&a(e.id,!K)},N=(S,C,O)=>{let K=e.targets.find(me=>me.id===S);o.includes(S)||(_(K,C,O)?x(S,!l[S]):(m({x:C,y:O}),d(me=>{var Ee;return{...me,[S]:((Ee=me[S])!=null?Ee:0)+1}}),f(K.id),v(null)))},R=S=>{let C=S.currentTarget.getBoundingClientRect();return{x:(S.clientX-C.left)/C.width*100,y:(S.clientY-C.top)/C.height*100}},P=e.targets.find(S=>S.id===u),z=e.targets.find(S=>S.id===b&&!o.includes(S.id));return(0,G.jsxs)("section",{className:"ix ix-findit",children:[(0,G.jsx)("p",{className:"ix-kicker",children:"Trova nell'immagine"}),e.title&&(0,G.jsx)(ze,{className:"find-title",it:e.title.it,en:e.title.en}),e.intro&&(0,G.jsx)("div",{className:"find-intro",children:e.intro.map(S=>(0,G.jsx)(ze,{as:"p",className:"serif",it:S.it,en:S.en},S.it))}),(0,G.jsx)(ze,{as:"p",className:"ix-q find-prompt",it:e.prompt,en:e.en}),(0,G.jsx)("div",{className:"word-bank","aria-label":"Names",children:e.targets.map(S=>(0,G.jsxs)("button",{className:`tile ${y===S.id&&!o.includes(S.id)?"held":""} ${o.includes(S.id)?"done":""}`,draggable:!o.includes(S.id),disabled:o.includes(S.id),"aria-pressed":y===S.id,onDragStart:C=>C.dataTransfer.setData("text/plain",S.id),onClick:()=>s(S.id),children:[o.includes(S.id)?"\u2713 ":"",S.it]},S.id))}),k&&!o.includes(k.id)&&(0,G.jsx)("div",{role:"status",children:(0,G.jsx)(ze,{as:"p",className:"find-task serif",it:`Trova ${k.it}.`,en:`Find ${k.en}: tap it in the picture.`},k.id)}),(0,G.jsxs)(Oi,{id:e.imageId,children:[(0,G.jsx)("div",{className:"find-layer",role:"button",tabIndex:0,"aria-label":k&&!o.includes(k.id)?`Tap where you see ${k.en}`:"All found",onClick:S=>k&&N(k.id,R(S).x,R(S).y),onDragOver:S=>S.preventDefault(),onDrop:S=>{S.preventDefault();let C=S.dataTransfer.getData("text/plain");e.targets.some(O=>O.id===C)&&N(C,R(S).x,R(S).y)},onKeyDown:S=>{(S.key==="Enter"||S.key===" ")&&k&&!o.includes(k.id)&&(S.preventDefault(),x(k.id,!1))}}),e.targets.filter(S=>{var C;return o.includes(S.id)||(k==null?void 0:k.id)===S.id&&((C=l[S.id])!=null?C:0)>=2}).map(S=>(0,G.jsx)("span",{className:`find-box ${o.includes(S.id)?"found":"hint"}`,style:{left:`${S.box[0]}%`,top:`${S.box[1]}%`,width:`${S.box[2]}%`,height:`${S.box[3]}%`},children:o.includes(S.id)&&(0,G.jsx)("span",{className:"find-label",children:S.it})},S.id)),g&&(0,G.jsx)("span",{className:"find-miss",style:{left:`${g.x}%`,top:`${g.y}%`},"aria-hidden":!0},`${g.x}-${g.y}`),P&&(0,G.jsxs)("span",{className:`find-pop ${P.box[0]>50?"left":""}`,style:{left:`${P.box[0]>50?P.box[0]:P.box[0]+P.box[2]}%`,top:`${P.box[1]+P.box[3]/2}%`},role:"status",children:[(0,G.jsx)(ze,{as:"span",className:"serif",it:P.success.it,en:P.success.en},P.id),(0,G.jsx)("span",{className:"row find-pop-tools",children:(0,G.jsx)("button",{className:"link-btn tiny",onClick:()=>v(null),"aria-label":"Close",children:"Close"})})]})]}),z&&(0,G.jsx)("div",{className:"fb wrong small",role:"status",children:(0,G.jsx)(ze,{as:"p",className:"",it:"No, non \xE8 qui.",en:`That's not ${z.en}. ${z.clue}`},`${z.id}-${(q=l[z.id])!=null?q:0}`)}),k&&!o.includes(k.id)&&(0,G.jsx)(na,{onShow:()=>x(k.id,!1)}),o.length===e.targets.length&&h&&!1&&(0,G.jsxs)("p",{className:"tiny muted",children:["Source:"," ",(0,G.jsx)("a",{href:h.url,target:"_blank",rel:"noreferrer",children:h.label})]})]})}
var Qe=E(we());
var wb=E(we());
var se=E(F());
function qE({visual:e}){return(0,se.jsxs)("svg",{viewBox:"0 0 200 28",className:"timeline","aria-hidden":!0,children:[(0,se.jsx)("line",{x1:"4",y1:"14",x2:"196",y2:"14",stroke:"currentColor",strokeOpacity:"0.3",strokeWidth:"2"}),e==="repeat"&&[30,60,90,120,150].map(a=>(0,se.jsx)("circle",{cx:a,cy:"14",r:"5",className:"tl-dot repeat"},a)),e==="once"&&(0,se.jsx)("circle",{cx:"120",cy:"14",r:"7",className:"tl-dot once"}),e==="now"&&(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("rect",{x:"150",y:"6",width:"44",height:"16",rx:"8",className:"tl-dot repeat"}),(0,se.jsx)("text",{x:"172",y:"18",textAnchor:"middle",fontSize:"10",fill:"currentColor",children:"oggi"})]})]})}
function jE({e}){let[a,i]=(0,wb.useState)(!1);return(0,se.jsxs)("div",{className:"spot-ex",children:[(0,se.jsxs)("p",{className:"serif",lang:"it",children:[(0,se.jsx)(ph,{text:e.it,id:`ex-${e.it.length}`})," ",(0,se.jsx)(ma,{text:e.it.replace(/[{}]/g,"")})," ",(0,se.jsx)(ba,{open:a,onClick:()=>i(!a)})]}),a&&(0,se.jsx)("p",{className:"small muted",children:e.en}),e.note&&(0,se.jsx)("span",{className:"spot-tag",children:e.note})]})}
function ExOpt({ex:e}){let[a,i]=(0,wb.useState)(!1);return(0,se.jsxs)("div",{className:"ex-opt",children:[(0,se.jsx)("button",{className:"btn sm ghost","aria-expanded":a,onClick:()=>i(!a),children:a?"Hide examples":`Show examples (${e.length})`}),a&&(0,se.jsx)("div",{className:"spot-examples",children:e.map(t=>(0,se.jsx)(jE,{e:t},t.it))})]})}
function irm(e){let t=ir(e),p=[];for(let o of e.matchAll(Z3))(o[1]||o[2])&&p.push([o.index,o.index+o[0].length]);let r=[],m=[],w=-1,pv=-1;for(let q=0;q<t.length;q++){let x=t[q];if(x.kind!=="word"){m.push(r.length),r.push(x);continue}w++;let c=r[r.length-1];if(c&&c.kind==="word"&&pv>=0&&/^[{}]+$/.test(e.slice(p[pv][1],p[w][0]))&&!/['\u2019]$/.test(c.text)){c.text+=x.text,c.key=c.key.replace(/~.*$/,"")+x.key,c.target=c.target||x.target,m.push(r.length-1)}else m.push(r.length),r.push({...x});pv=w}return{tokens:r,map:m}}
function glossOf(e){let a=[];for(let i of irm(e).tokens)if(i.kind==="word"){let t=Ao(i.key);t&&t.en&&!a.includes(t.en)&&a.push(t.en)}return a.join(" \xB7 ")}
function OE({s:e,hideTitle:a,glossEn:gl}){return(0,se.jsxs)(se.Fragment,{children:[e.title&&!a&&(0,se.jsx)("h4",{className:"slide-title",children:e.title}),e.sub&&(0,se.jsx)("p",{className:"small muted slide-sub",children:e.sub}),e.text&&(0,se.jsx)("p",{className:"spot-when",children:e.text}),e.signals&&(0,se.jsxs)("div",{className:"spot-signals","aria-label":"Signal words",children:[(0,se.jsx)("span",{className:"small muted",children:"Signal words:"}),e.signals.map(i=>(0,se.jsx)("span",{className:"signal",children:i},i))]}),e.formula&&(0,se.jsxs)("div",{className:"spot-formula","aria-label":e.formula.map(i=>`${i.it} (${i.label})`).join(" + "),children:[e.formula.map((i,t)=>(0,se.jsxs)("span",{className:"formula-bit",children:[t>0&&(0,se.jsx)("span",{className:"formula-plus","aria-hidden":!0,children:"+"}),(0,se.jsxs)("span",{className:`formula-box ${i.accent?"accent":""}`,children:[(0,se.jsx)("b",{className:"serif",children:i.it}),(0,se.jsx)("small",{children:i.label})]})]},t)),e.formulaEn&&(0,se.jsxs)("span",{className:"formula-bit",children:[(0,se.jsx)("span",{className:"formula-plus","aria-hidden":!0,children:"="}),(0,se.jsx)("span",{className:"formula-en",children:e.formulaEn})]})]}),e.columns&&(0,se.jsx)("div",{className:`spot-table ${e.columns.some(i=>i.rows.some(t=>t.it.includes("\u2192")))?"wide-rows":""}`,role:"table",children:e.columns.map(i=>(0,se.jsxs)("div",{className:`spot-col ${i.accent?"irregular":""}`,role:"rowgroup",children:[i.head.includes("|")?(0,se.jsx)("p",{className:`spot-verb tri-h ${i.head.split("|").length===2?"duo":""}`,role:"row",children:i.head.split("|").map((h,x)=>(0,se.jsx)("span",{role:"columnheader",children:h},x))}):(0,se.jsxs)("p",{className:"spot-verb",role:"columnheader",children:[i.head," ",i.tag&&(0,se.jsxs)("small",{children:["(",i.tag,")"]})]}),i.rows.map((t,o)=>(0,se.jsxs)("p",{role:"cell",className:t.en!=null?(t.left?"tri":"tri duo"):t.left?"":"solo",children:[t.left&&(0,se.jsx)(ph,{className:t.en!=null?"tri-l":"pron",text:t.left,id:`row-${i.head}-${o}-l`}),(0,se.jsxs)("span",{className:"cellrow",children:[(0,se.jsx)(ph,{text:t.it,id:`row-${i.head}-${o}`}),gl&&!t.left&&t.en==null&&glossOf(t.it)&&(0,se.jsx)("small",{className:"cellen",children:glossOf(t.it)})]}),t.en!=null&&(0,se.jsx)("span",{className:"cellen3",lang:"en",children:t.en})]},o))]},i.head))}),e.cards&&(0,se.jsx)("div",{className:"spot-contrast",children:e.cards.map((i,t)=>(0,se.jsxs)("div",{className:"contrast-card",children:[i.visual&&(0,se.jsx)(qE,{visual:i.visual}),(0,se.jsx)("p",{className:"spot-tag",children:i.label}),(0,se.jsx)("p",{className:"serif",children:(0,se.jsx)(aC,{text:i.it})}),(0,se.jsx)("p",{className:"small muted",children:i.en})]},t))}),e.examples&&e.examples.length>0&&(0,se.jsx)(ExOpt,{ex:e.examples}),e.fox&&(0,se.jsx)(un,{line:{expression:"curious",text:e.fox},side:"left"})]})}
function mh({g:e,onGrammarPage:a,noBack:nb}){var r,s,l,d;let ge=!!a,[i,t]=(0,wb.useState)(0),o=i===e.slides.length-1,n=Di[e.stepId];return(0,se.jsxs)("section",{className:"spotlight","aria-labelledby":"spot-title",children:[(0,se.jsx)("p",{className:"ix-kicker",children:n?`Pattern ${n.n}${e.slides[i].parts>1?` \xB7 Part ${e.slides[i].part+1} of ${e.slides[i].parts}`:""}`:"Pattern"}),!a&&!nb&&n&&e.slides[i].part>0&&(0,se.jsx)(LvPartBack,{stepId:e.stepId,part:e.slides[i].part}),(0,se.jsx)("h3",{id:"spot-title",className:"spot-title",children:n?n.it:(l=(s=wv[e.stepId])!=null?s:(r=Ys[e.stepId])==null?void 0:r.title)!=null?l:e.titleEn}),n&&(0,se.jsx)("p",{className:"spot-sub muted small",children:n.en}),null,(0,se.jsx)("div",{className:`slide ${e.slides.length===1?"single":""}`,"aria-live":"polite",children:(0,se.jsx)(OE,{s:e.slides[i],glossEn:!1,hideTitle:e.slides[i].title===((d=wv[e.stepId])!=null?d:"")})},i),e.slides.length>1&&(0,se.jsxs)("div",{className:"slide-nav",children:[i>0?(0,se.jsx)("button",{className:"btn sm ghost",onClick:()=>t(i-1),"aria-label":"Previous page",children:"\u2190"}):(0,se.jsx)("span",{className:"slide-nav-pad"}),(0,se.jsx)("span",{className:"slide-dots","aria-label":`Page ${i+1} of ${e.slides.length}`,children:e.slides.map((c,p)=>(0,se.jsx)("i",{className:p===i?"on":""},p))}),o?(0,se.jsx)("span",{className:"slide-nav-pad"}):(0,se.jsx)("button",{className:"btn sm accent slide-next",onClick:()=>t(i+1),children:"Next \u2192"})]})]})}
var iC={libro:"\u{1F4D6}",libri:"\u{1F4DA}",ricetta:"\u{1F4DD}",occhi:"\u{1F440}",occhio:"\u{1F441}\uFE0F",due:"\u270C\uFE0F",uno:"\u261D\uFE0F",tre:"3\uFE0F\u20E3",corpo:"\u{1F9CD}",cellula:"\u{1F9A0}",cellule:"\u{1F9A0}",lettera:"\u{1F524}",lettere:"\u{1F524}",sangue:"\u{1FA78}",cuore:"\u2764\uFE0F",mano:"\u270B",mani:"\u{1F64C}",testa:"\u{1F642}",capelli:"\u{1F487}",bocca:"\u{1F444}",naso:"\u{1F443}",orecchio:"\u{1F442}",piede:"\u{1F9B6}",mamma:"\u{1F469}",pap\u00E0:"\u{1F468}",madre:"\u{1F469}",padre:"\u{1F468}",famiglia:"\u{1F468}\u200D\u{1F469}\u200D\u{1F467}",bambino:"\u{1F476}",bambini:"\u{1F9D2}",figlio:"\u{1F466}",figlia:"\u{1F467}",fratello:"\u{1F466}",sorella:"\u{1F467}",nonno:"\u{1F474}",nonna:"\u{1F475}",amico:"\u{1F9D1}\u200D\u{1F91D}\u200D\u{1F9D1}",amica:"\u{1F9D1}\u200D\u{1F91D}\u200D\u{1F9D1}",uomo:"\u{1F468}",donna:"\u{1F469}",casa:"\u{1F3E0}",citt\u00E0:"\u{1F3D9}\uFE0F",strada:"\u{1F6E3}\uFE0F",scuola:"\u{1F3EB}",mare:"\u{1F30A}",montagna:"\u26F0\uFE0F",sole:"\u2600\uFE0F",luna:"\u{1F319}",stella:"\u2B50",acqua:"\u{1F4A7}",fuoco:"\u{1F525}",albero:"\u{1F333}",fiore:"\u{1F338}",cane:"\u{1F415}",gatto:"\u{1F408}",uccello:"\u{1F426}",pesce:"\u{1F41F}",cavallo:"\u{1F40E}",drago:"\u{1F409}",draghi:"\u{1F409}",animale:"\u{1F43E}",animali:"\u{1F43E}",pane:"\u{1F35E}",pasta:"\u{1F35D}",pizza:"\u{1F355}",vino:"\u{1F377}",caff\u00E8:"\u2615",latte:"\u{1F95B}",formaggio:"\u{1F9C0}",pomodoro:"\u{1F345}",uovo:"\u{1F95A}",uova:"\u{1F95A}",mela:"\u{1F34E}",farina:"\u{1F33E}",sale:"\u{1F9C2}",cibo:"\u{1F37D}\uFE0F",tempo:"\u23F3",giorno:"\u{1F4C5}",notte:"\u{1F303}",anno:"\u{1F5D3}\uFE0F",ora:"\u{1F550}",oggi:"\u{1F4C5}",domani:"\u{1F4C6}",ieri:"\u23EA",lavoro:"\u{1F4BC}",soldi:"\u{1F4B6}",porta:"\u{1F6AA}",finestra:"\u{1FA9F}",tavolo:"\u{1FA91}",letto:"\u{1F6CF}\uFE0F",macchina:"\u{1F697}",treno:"\u{1F686}",mattoncino:"\u{1F9F1}",mattoncini:"\u{1F9F1}",gioco:"\u{1F9F8}",giochi:"\u{1F9F8}",nave:"\u{1F6A2}",mappa:"\u{1F5FA}\uFE0F",tesoro:"\u{1F4B0}",spada:"\u{1F5E1}\uFE0F",vulcano:"\u{1F30B}",cenere:"\u{1F32B}\uFE0F",muro:"\u{1F9F1}",tempio:"\u{1F3DB}\uFE0F",gladiatore:"\u2694\uFE0F",foto:"\u{1F4F7}",musica:"\u{1F3B5}",colore:"\u{1F3A8}",gene:"\u{1F9EC}",geni:"\u{1F9EC}",dna:"\u{1F9EC}",scala:"\u{1FA9C}",forbici:"\u2702\uFE0F",batterio:"\u{1F9A0}",batteri:"\u{1F9A0}",virus:"\u{1F9A0}",medico:"\u{1F9D1}\u200D\u2695\uFE0F",costare:"\u{1F4B6}",costa:"\u{1F4B6}",pensare:"\u{1F4AD}",penso:"\u{1F4AD}",pensa:"\u{1F4AD}",essere:"\u{1F7F0}",avere:"\u{1F932}",fare:"\u{1F6E0}\uFE0F",andare:"\u{1F6B6}",venire:"\u{1F44B}",dire:"\u{1F4AC}",parlare:"\u{1F5E3}\uFE0F",vedere:"\u{1F440}",guardare:"\u{1F440}",sentire:"\u{1F442}",ascoltare:"\u{1F3A7}",mangiare:"\u{1F37D}\uFE0F",bere:"\u{1F964}",dormire:"\u{1F634}",leggere:"\u{1F4D6}",scrivere:"\u270D\uFE0F",aprire:"\u{1F4C2}",chiudere:"\u{1F512}",prendere:"\u{1FAF4}",dare:"\u{1F381}",sapere:"\u{1F9E0}",conoscere:"\u{1F91D}",capire:"\u{1F4A1}",imparare:"\u{1F393}",studiare:"\u{1F4DA}",lavorare:"\u{1F4BC}",giocare:"\u{1F3B2}",cantare:"\u{1F3A4}",ballare:"\u{1F483}",correre:"\u{1F3C3}",camminare:"\u{1F6B6}",nuotare:"\u{1F3CA}",volare:"\u{1F54A}\uFE0F",saltare:"\u{1F938}",cucinare:"\u{1F373}",comprare:"\u{1F6D2}",vendere:"\u{1F3F7}\uFE0F",pagare:"\u{1F4B3}",aspettare:"\u23F3",cercare:"\u{1F50D}",trovare:"\u{1F50E}",perdere:"\u{1F61F}",vincere:"\u{1F3C6}",amare:"\u2764\uFE0F",piacere:"\u{1F44D}",volere:"\u{1F64F}",potere:"\u{1F4AA}",dovere:"\u2611\uFE0F",uscire:"\u{1F6AA}",entrare:"\u{1F6AA}",tornare:"\u21A9\uFE0F",partire:"\u{1F9F3}",arrivare:"\u{1F3C1}",restare:"\u{1F4CD}",vivere:"\u{1F331}",morire:"\u{1F940}",nascere:"\u{1F423}",crescere:"\u{1F331}",cambiare:"\u{1F504}",usare:"\u{1F9F0}",tagliare:"\u2702\uFE0F",copiare:"\u{1F4C4}",costruire:"\u{1F3D7}\uFE0F",ricordare:"\u{1F9E0}",dimenticare:"\u{1F914}",chiamare:"\u{1F4DE}",chiamarsi:"\u{1F4DB}",abitare:"\u{1F3E0}",viaggiare:"\u2708\uFE0F",ridere:"\u{1F602}",piangere:"\u{1F622}",aiutare:"\u{1F91D}",rispondere:"\u{1F4AC}",chiedere:"\u2753",spiegare:"\u{1F9D1}\u200D\u{1F3EB}",scegliere:"\u{1F449}",mettere:"\u{1F4E5}",portare:"\u{1F392}",finire:"\u{1F3C1}",cominciare:"\u25B6\uFE0F",iniziare:"\u25B6\uFE0F",provare:"\u{1F9EA}",credere:"\u{1F64F}",grande:"\u{1F418}",piccolo:"\u{1F42D}",bello:"\u2728",nuovo:"\u{1F195}",vecchio:"\u{1F570}\uFE0F",caldo:"\u{1F525}",freddo:"\u2744\uFE0F"};
var D=E(F());
function aC({text:e}){let a=e.split(/([{}])/),i=!1;return(0,D.jsx)(D.Fragment,{children:a.map((t,o)=>t==="{"?(i=!0,null):t==="}"?(i=!1,null):i?(0,D.jsx)("mark",{className:"gmark",children:t},o):(0,D.jsx)("span",{children:t},o))})}
function Md({title:e,items:a,intro:i,eyebrow:t="Esercizi"}){let{journey:o,done:n,missed:r}=ge(),[s,l]=(0,Qe.useState)(0),d=a.filter(f=>f.kind!=="spotlight"),c=d.length>0&&d.every(f=>n.has(f.id)&&!r.has(f.id)),[p,u]=(0,Qe.useState)([]),[v,g]=(0,Qe.useState)(null),m=v?a.filter(f=>v.includes(f.id)):a,b=f=>u(h=>h.includes(f)?h:[...h,f]);return(0,D.jsxs)("div",{className:"expage",children:[(0,D.jsx)(Tg,{k:"practice",t:"Exercises"}),e&&(0,D.jsxs)("header",{className:"story-head",children:[(0,D.jsx)("h2",{className:"story-title",children:e})]}),i,v&&(0,D.jsxs)("p",{className:"review-note",role:"status",children:["Your ",v.length===1?"miss":"misses"," from this page, once more. Take your time."]}),(0,D.jsx)("ol",{className:"exlist",children:m.map((f,h)=>(0,D.jsxs)("li",{className:"excard",children:[(0,D.jsx)("span",{className:"exnum",children:h+1}),(0,D.jsx)(Nl,{ex:f,grammar:o.grammar,onMiss:()=>b(f.id)})]},`${f.id}-${s}`))}),c&&(0,D.jsx)(Il,{seed:a.length}),p.length>0&&(0,D.jsxs)("div",{className:"row revisit",children:[(0,D.jsxs)("button",{className:"btn ghost sm",onClick:()=>{g(p),u([]),l(f=>f+1),window.scrollTo({top:0,behavior:"smooth"})},children:["Revisit ",p.length," ",p.length===1?"mistake":"mistakes"]}),(0,D.jsx)("span",{className:"small muted",children:"They come back first in that step's Practice."})]}),v&&(0,D.jsx)("button",{className:"link-btn",onClick:()=>{g(null),l(f=>f+1)},children:"Show all exercises again"})]})}
function MkNum(n){var u=["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],t=["","","venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"];if(n<20)return u[n];if(n<100){var a=Math.floor(n/10),b=n%10,s=t[a];if(b===1||b===8)s=s.slice(0,-1);return s+(b===3?"tré":b?u[b]:"")}if(n<1000){var c=Math.floor(n/100),r=n%100,h=c===1?"cento":u[c]+"cento";if(r>=80&&r<90)h=h.slice(0,-1);return r?h+" "+MkNum(r):h}var k=Math.floor(n/1000),r2=n%1000,th=k===1?"mille":MkNum(k)+"mila";return r2?th+" "+MkNum(r2):th}
function MkFinish({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),ok0=d.has(e.id),[pk,setPk]=ro.useState(ok0?e.answer:""),[bad,setBad]=ro.useState(0),solved=pk===e.answer,ch=function(ev){var o=ev.target.value;if(!o||solved)return;setPk(o);if(o===e.answer){if(!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)};return solved?H(ze,{as:"p",className:"story-p fin-inline done",it:e.before+e.answer+e.after,en:e.en}):H("p",{className:"story-p fin-inline"},e.before,H("select",{className:"fin-sel"+(pk&&!solved?" bad":""),value:pk,onChange:ch,"aria-label":"Choose the missing word"},H("option",{value:""},"…"),e.options.map(function(o){return H("option",{key:o,value:o},o)})),e.after)}
function MkMake({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),ok0=d.has(e.id),[sel,setSel]=ro.useState(e.rows.map(function(r){return ok0?r.opts.findIndex(function(o){return o.goal}):0})),all=sel.every(function(v,i){return e.rows[i].opts[v].goal}),pick=function(i,j){var q=sel.slice();q[i]=j;setSel(q);if(q.every(function(v,k){return e.rows[k].opts[v].goal})&&!d.has(e.id))a(e.id,!0)},cur=function(i){return e.rows[i].opts[sel[i]]};return H("section",{className:"ix ix-make"},H(ze,{as:"p",className:"ix-q",it:e.prompt,en:e.en}),H("div",{className:"mk-poster"+(all?" done":"")},H("div",{className:"mk-scene","aria-hidden":!0},H("span",{className:"mk-who"},cur(0).pic),H("span",{className:"mk-where"},cur(1).pic)),H("p",{className:"mk-slogan serif"},cur(2).it)),e.rows.map(function(r,i){return H("div",{className:"mk-row",key:i},H("span",{className:"mk-label"},r.label.it),H("div",{className:"row mk-opts"},r.opts.map(function(o,j){return H("button",{key:j,className:"chip"+(sel[i]===j?" on":""),"aria-pressed":sel[i]===j,onClick:function(){pick(i,j)}},o.pic+" "+o.it)})))}),all&&e.done?H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en})):null)}
function IgKick(t){return ro.createElement("p",{className:"ix-kicker"},t)}
function IgStack({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[n,setN]=ro.useState(d.has(e.id)?e.count:0),fin=n>=e.count,m=n*e.unit,top=e.count*e.unit,lineY=100-e.line/top*100;
return H("section",{className:"ix ig-stack"},IgKick("Torri di ghiaccio"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-stack-wrap"},H("div",{className:"ig-stack-col","aria-hidden":!0},H("div",{className:"ig-stack-ice",style:{height:(100-lineY)+"%"}},H("span",null,"3 km")),
Array.from({length:n},function(_,i){return H("span",{key:i,className:"ig-tower",style:{bottom:(i*10)+"%"}},e.pic)})),
H("div",{className:"ig-stack-info"},H("p",{className:"serif ig-big"},n?e.say[n-1]:"—"),H("p",{className:"small muted"},m.toLocaleString("it-IT")+" m"),
!fin?H("button",{className:"btn sm",onClick:function(){var k=n+1;setN(k);MkSay(e.say[k-1]);if(k>=e.count&&!d.has(e.id))a(e.id,!0)}},"+ 🗼"):null)),
fin?H(MkDone,e.done):null)}
var IgSeaLand=[[],[[55,30],[100,22],[110,45],[96,60],[70,66],[52,50]],[[55,30],[100,22],[110,45],[130,60],[142,80],[112,100],[82,106],[62,80],[50,50]],[[55,30],[100,22],[110,45],[130,60],[160,90],[170,116],[134,140],[100,140],[80,115],[62,80],[50,50]]];
function IgSea({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),rev=!!e.reverse,start=rev?3:0,end=rev?0:3,[st,setSt]=ro.useState(d.has(e.id)?end:start),fin=st===end,pts=function(p){return p.map(function(q){return q.join(",")}).join(" ")},sea=[[55,30],[100,22],[110,45],[130,60],[160,90],[210,135],[260,180],[300,215],[300,260],[225,260],[185,220],[140,180],[100,140],[80,115],[62,80],[50,50]],idx=rev?3-st:st,txt=idx>0?e.steps[(rev?3-st:st)-1]:null;
return H("section",{className:"ix ig-sea"},IgKick(rev?"Il mare sale":"Il mare scende"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 300 260",className:"ig-sea-map",role:"img","aria-label":"Map of the Adriatic Sea"},
H("rect",{x:0,y:0,width:300,height:260,fill:"#efe3c8"}),H("polygon",{points:pts(sea),fill:"#8fbad6"}),
st>0?H("polygon",{points:pts(IgSeaLand[st]),fill:"#cfc39a",stroke:"#a89b6c",strokeWidth:1,className:"ig-sea-land"}):null,
st===3?H("path",{d:"M60 38 Q 95 60 128 62",fill:"none",stroke:"#7a3b1e",strokeWidth:2.5,strokeDasharray:"5 4"}):null,
[["Venezia",34,28],["Trieste",98,16],["Ancona",68,150],["Italia",30,205],["Croazia",185,88]].map(function(l){return H("text",{key:l[0],x:l[1],y:l[2],fontSize:11,fill:"#4a4037",fontFamily:"Inter,sans-serif"},l[0])}),
H("circle",{cx:60,cy:38,r:3,fill:"#4a4037"}),H("circle",{cx:100,cy:22,r:3,fill:"#4a4037"}),H("circle",{cx:100,cy:140,r:3,fill:"#4a4037"})),
txt?H(ze,{as:"p",className:"small",it:txt.it,en:txt.en}):null,
!fin?H("button",{className:"btn sm",onClick:function(){var k=rev?st-1:st+1;setSt(k);var t=e.steps[(rev?3-k:k)-1];if(t)MkSay(t.it);if(k===end&&!d.has(e.id))a(e.id,!0)}},e.button.it):null,
fin?H(MkDone,e.done):null)}
function IgCore({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[seen,setSeen]=ro.useState(d.has(e.id)?e.layers.map(function(_,i){return i}):[]),[cur,setCur]=ro.useState(null),all=seen.length===e.layers.length,c=cur!==null?e.layers[cur]:null;
return H("section",{className:"ix ig-core"},IgKick("La carota di ghiaccio"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-core-row"},H("div",{className:"ig-core-col",role:"group","aria-label":"Ice core layers"},e.layers.map(function(x,i){return H("button",{key:i,className:"ig-layer"+(x.cold?" cold":"")+(cur===i?" on":"")+(seen.includes(i)?" seen":""),onClick:function(){setCur(i);MkSay(x.it);var s=seen.includes(i)?seen:seen.concat([i]);setSeen(s);if(s.length===e.layers.length&&!d.has(e.id))a(e.id,!0)}},x.when)})),
H("div",{className:"ig-core-say"},c?H(ze,{as:"p",className:"serif",it:c.it,en:c.en}):H("p",{className:"small muted"},"↑ Tap a layer."))),
all?H(MkDone,e.done):null)}
function IgDress({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[on,setOn]=ro.useState(d.has(e.id)?e.parts.map(function(p){return p.key}):[]),[cur,setCur]=ro.useState(null),has=function(k){return on.includes(k)},all=on.length===e.parts.length,c=e.parts.find(function(p){return p.key===cur});
var body=has("pelo")?"#6b4a2b":"#9a9a96",fur=has("pelo");
return H("section",{className:"ix ig-dress"},IgKick("Da elefante a mammut"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 240 160",className:"ig-dress-svg",role:"img","aria-label":"An elephant turning into a mammoth"},
H("ellipse",{cx:120,cy:85,rx:68,ry:44,fill:body,stroke:has("grasso")?"#e8d9b0":"none",strokeWidth:has("grasso")?7:0}),
fur?H("path",{d:"M60 100 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20 l6 22 l6-20",fill:"none",stroke:"#5a3d22",strokeWidth:3}):null,
H("rect",{x:70,y:110,width:16,height:36,rx:5,fill:body}),H("rect",{x:150,y:110,width:16,height:36,rx:5,fill:body}),
H("circle",{cx:180,cy:62,r:28,fill:body}),
H("ellipse",{cx:166,cy:58,rx:has("orecchie")?8:20,ry:has("orecchie")?10:26,fill:has("orecchie")?"#5a3d22":"#8a8a86"}),
H("path",{d:"M200 70 Q 214 110 198 140",fill:"none",stroke:body,strokeWidth:11,strokeLinecap:"round"}),
H("path",{d:(has("zanne")||(!e.parts.some(function(p){return p.key==="zanne"})&&on.length>0))?"M196 80 Q 236 96 222 58":"M196 82 Q 212 92 210 84",fill:"none",stroke:"#f4ecd8",strokeWidth:5,strokeLinecap:"round"}),
H("path",{d:has("coda")?"M53 80 l-8 6":"M53 80 Q 36 96 40 118",fill:"none",stroke:body,strokeWidth:4,strokeLinecap:"round"}),
H("circle",{cx:188,cy:56,r:2.5,fill:"#1f1a15"})),
H("div",{className:"lvx-chips",role:"group"},e.parts.map(function(p){return H("button",{key:p.key,className:"lvx-chip"+(has(p.key)?" right":""),onClick:function(){setCur(p.key);MkSay(p.say.it);var n=has(p.key)?on:on.concat([p.key]);setOn(n);if(n.length===e.parts.length&&!d.has(e.id))a(e.id,!0)}},H("span",{className:"serif"},p.it),H("small",null,p.en))})),
c?H(ze,{as:"p",className:"small",it:c.say.it,en:c.say.en}):null,all?H(MkDone,e.done):null)}
function IgTeeth({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[n,setN]=ro.useState(d.has(e.id)?e.ordinals.length:1),fin=n>=e.ordinals.length;
return H("section",{className:"ix ig-teeth"},IgKick("Il nastro dei denti"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-teeth-row","aria-hidden":!0},e.ordinals.map(function(_,i){return H("span",{key:i,className:"ig-tooth"+(i<n-1?" gone":"")+(i===n-1?" on":"")},"🦷")})),
H("p",{className:"serif ig-big"},e.ordinals[n-1]),
!fin?H("button",{className:"btn sm",onClick:function(){var k=n+1;setN(k);MkSay(e.ordinals[k-1]);if(k>=e.ordinals.length&&!d.has(e.id))a(e.id,!0)}},e.button.it):H(ze,{as:"p",className:"small",it:e.after.it,en:e.after.en}),
fin?H(MkDone,e.done):null)}
function IgNames({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[op,setOp]=ro.useState(d.has(e.id)?e.cards.map(function(_,i){return i}):[]),all=op.length===e.cards.length,last=op.length?e.cards[op[op.length-1]]:null;
return H("section",{className:"ix ig-names"},IgKick("Il nome giusto?"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chips",role:"group"},e.cards.map(function(c,i){var o=op.includes(i);return H("button",{key:i,className:"lvx-chip ig-name"+(o?(c.ok?" right":" wrong"):""),onClick:function(){MkSay(c.say.it);var n=o?op:op.concat([i]);setOp(n);if(n.length===e.cards.length&&!d.has(e.id))a(e.id,!0)}},H("span",{className:"serif"},c.it),H("small",null,o?(c.ok?"✓":"✗"):"?"))})),
last?H(ze,{as:"p",className:"small",it:last.say.it,en:last.say.en}):null,all?H(MkDone,e.done):null)}
function IgGape({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),max=e.marks[e.marks.length-1].deg,[deg,setDeg]=ro.useState(d.has(e.id)?max:10),[said,setSaid]=ro.useState([]),fin=deg>=max,mk=e.marks.filter(function(m){return deg>=m.deg}).pop(),ang=Math.min(deg,max);
var move=function(v){setDeg(v);e.marks.forEach(function(m){if(v>=m.deg&&!said.includes(m.deg)){MkSay(m.it);setSaid(function(s){return s.concat([m.deg])})}});if(v>=max&&!d.has(e.id))a(e.id,!0)};
return H("section",{className:"ix ig-gape"},IgKick("Apri la bocca"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 280 220",className:"ig-gape-svg",role:"img","aria-label":"A Smilodon skull opening its jaw"},H("text",{x:8,y:20,fontSize:15,fontWeight:700,fill:"#4a4037",fontFamily:"Inter,sans-serif"},ang+"°"),H("path",{d:"M40 70 Q 52 40 110 34 Q 180 30 214 56 Q 222 66 210 76 L 196 74 L 60 82 Q 42 82 40 70 Z",fill:"#e9dfc7",stroke:"#8a7b5c",strokeWidth:2}),H("ellipse",{cx:150,cy:52,rx:11,ry:9,fill:"#8a7b5c"}),H("path",{d:"M66 80 Q 70 130 58 150 Q 80 128 84 80 Z",fill:"#fffaf0",stroke:"#8a7b5c",strokeWidth:1.5}),H("g",{transform:"rotate("+(-(ang-6))+" 200 78)"},H("path",{d:"M200 72 L 72 82 Q 64 96 84 98 L 200 86 Z",fill:"#d9cdae",stroke:"#8a7b5c",strokeWidth:2})),H("circle",{cx:200,cy:78,r:4,fill:"#8a7b5c"})),H("input",{type:"range",min:10,max:max,value:deg,"aria-label":"Jaw angle",className:"ig-range",onChange:function(v){move(+v.target.value)}}),
mk?H(ze,{as:"p",className:"small",it:mk.it,en:mk.en}):H("p",{className:"small muted"},"←  →"),fin?H(MkDone,e.done):null)}
function IgTrap({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[n,setN]=ro.useState(d.has(e.id)?e.panels.length:0),fin=n>=e.panels.length;
return H("section",{className:"ix ig-trap"},IgKick("La trappola"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-panels"},e.panels.map(function(p,i){var shown=i<n,next=i===n;return H("button",{key:i,className:"ig-panel"+(shown?" on":"")+(next?" next":""),disabled:!next,onClick:function(){MkSay(p.it);var k=n+1;setN(k);if(k>=e.panels.length&&!d.has(e.id))a(e.id,!0)}},H("span",{className:"lvx-pic","aria-hidden":!0},shown?p.pic:(i+1)),shown?H(ze,{as:"span",className:"serif small",it:p.it,en:p.en,say:!1}):null)})),
fin?H(MkDone,e.done):null)}
function IgHut({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),order=ro.useMemo(function(){return MkShuffle(e.pieces.map(function(_,i){return i}),e.id)},[e.id]),[got,setGot]=ro.useState(d.has(e.id)?e.pieces.length:0),[bad,setBad]=ro.useState(0),[miss,setMiss]=ro.useState(!1),fin=got===e.pieces.length;
return H("section",{className:"ix ig-hut"},IgKick("La capanna di ossa"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 240 140",className:"ig-hut-svg",role:"img","aria-label":"A hut being built"},H("line",{x1:10,y1:128,x2:230,y2:128,stroke:"#a89b6c",strokeWidth:2}),
got>0?H("g",null,Array.from({length:11},function(_,i){return H("path",{key:i,d:"M"+(30+i*17)+" 128 q 6 -18 14 0",fill:"#eadfc5",stroke:"#8a7b5c"})})):null,
got>1?H("g",null,Array.from({length:9},function(_,i){return H("line",{key:i,x1:44+i*19,y1:116,x2:120+(i-4)*6,y2:52,stroke:"#d9cdae",strokeWidth:6,strokeLinecap:"round"})})):null,
got>2?H("path",{d:"M100 126 Q 120 70 140 126",fill:"none",stroke:"#f4ecd8",strokeWidth:6,strokeLinecap:"round"}):null,
got>3?H("path",{d:"M34 118 Q 120 -10 206 118",fill:"#7a5a3a",opacity:.55}):null),
!fin?H("div",{className:"lvx-chips"},order.map(function(i){var p=e.pieces[i],used=i<got;return H("button",{key:i,className:"lvx-chip"+(used?" right":""),disabled:used,onClick:function(){if(i===got){MkSay(p.it+", "+p.role.it);setMiss(!1);var g=got+1;setGot(g);if(g===e.pieces.length&&!d.has(e.id))a(e.id,bad===0)}else{setMiss(!0);setBad(bad+1)}}},H("span",{className:"serif"},p.it),H("small",null,p.en))})):null,
got>0&&!fin?H(ze,{as:"p",className:"small",it:e.pieces[got-1].it+": "+e.pieces[got-1].role.it,en:e.pieces[got-1].en+": "+e.pieces[got-1].role.en}):null,
miss&&!fin?H(ze,{as:"p",className:"small muted",it:e.wrong.it,en:e.wrong.en}):null,fin?H(MkDone,e.done):null)}
function IgCraft({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[n,setN]=ro.useState(d.has(e.id)?e.steps.length:0),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=n>=e.steps.length,s=e.steps[n],pics=["🦴","🪵","📍","🪡","🪡"];
return H("section",{className:"ix ig-craft"},IgKick("Fai un ago"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-craft-track","aria-hidden":!0},e.steps.map(function(_,i){return H("span",{key:i,className:"ig-dot"+(i<n?" on":"")})}),H("span",{className:"lvx-pic"},pics[n])),
e.steps.slice(0,n).map(function(x,i){return H(ze,{key:i,as:"p",className:"serif small",it:x.before+x.answer+x.after,en:x.en})}),
!fin?H("div",null,H("p",{className:"serif"},s.before,H("span",{className:"ig-gap"},"___"),s.after),
H("div",{className:"lvx-chips"},MkShuffle(s.options,e.id+n).map(function(o){return H("button",{key:o,className:"lvx-chip"+(wrong===o?" wrong":""),onClick:function(){if(o===s.answer){MkSay(s.before+o+s.after);setWrong(null);var k=n+1;setN(k);if(k>=e.steps.length&&!d.has(e.id))a(e.id,bad===0)}else{setWrong(o);setBad(bad+1)}}},o)}))):null,
fin?H(MkDone,e.done):null)}
function IgPaint({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[pot,setPot]=ro.useState(null),[fill,setFill]=ro.useState(d.has(e.id)?Object.fromEntries(e.parts.map(function(p){return[p.id,p.pot]})):{}),[msg,setMsg]=ro.useState(null),col=function(id){var p=e.pots.find(function(x){return x.id===fill[id]});return p?p.color:"#f6efe1"},all=e.parts.every(function(p){return fill[p.id]});
var tap=function(p){if(!pot){setMsg({it:"Prima scegli un colore.",en:"Choose a colour first."});return}if(pot!==p.pot){setMsg({it:"Questo colore non va bene qui.",en:"That colour doesn't go here."});return}var f={...fill,[p.id]:pot};setFill(f);setMsg(p.say);MkSay(p.say.it);if(e.parts.every(function(x){return f[x.id]})&&!d.has(e.id))a(e.id,!0)};
var part=function(id,props,el){var p=e.parts.find(function(x){return x.id===id});return H(el||"path",{...props,fill:col(id),stroke:"#5a4632",strokeWidth:2,style:{cursor:"pointer"},role:"button","aria-label":p.it,onClick:function(){tap(p)}})};
return H("section",{className:"ix ig-paint"},IgKick("Dipingi il cavallo"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Colours"},e.pots.map(function(p){return H("button",{key:p.id,className:"lvx-chip"+(pot===p.id?" on":""),onClick:function(){setPot(p.id);MkSay(p.it)}},H("span",{className:"ig-pot",style:{background:p.color},"aria-hidden":!0}),H("span",{className:"serif"},p.it),H("small",null,p.en))})),
H("svg",{viewBox:"0 0 260 170",className:"ig-paint-svg"},H("rect",{x:0,y:0,width:260,height:170,rx:14,fill:"#e9dcc3"}),
part("corpo",{d:"M60 70 Q 70 40 130 44 Q 175 46 190 60 L 214 36 Q 232 40 228 56 L 204 82 Q 196 112 170 112 L 90 112 Q 58 108 60 70 Z"}),
part("pancia",{d:"M86 104 Q 130 124 172 104 L 168 112 L 92 112 Z"}),
part("criniera",{d:"M188 58 Q 196 34 214 30 Q 206 44 206 56 Z"}),
H("path",{d:"M82 110 L 76 150 M 102 112 L 104 152 M 160 112 L 156 152 M 178 108 L 184 150",stroke:"#5a4632",strokeWidth:5,strokeLinecap:"round"}),
H("path",{d:"M60 72 Q 40 86 44 112",fill:"none",stroke:"#5a4632",strokeWidth:4})),
H("div",{className:"lvx-chips"},e.parts.map(function(p){return H("button",{key:p.id,className:"lvx-chip"+(fill[p.id]?" right":""),onClick:function(){tap(p)}},H("span",{className:"serif"},p.it),H("small",null,p.en))})),
msg?H(ze,{as:"p",className:"small",it:msg.it,en:msg.en}):null,all?H(MkDone,e.done):null)}
function IgSuspects({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[put,setPut]=ro.useState(d.has(e.id)?e.cards.map(function(_,i){return i}):[]),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),cur=e.cards.findIndex(function(_,i){return!put.includes(i)}),fin=cur<0,c=fin?null:e.cards[cur];
return H("section",{className:"ix ig-sus"},IgKick("L'indagine"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ig-bins"},e.bins.map(function(b){return H("div",{key:b.id,className:"ig-bin"},H("p",{className:"ig-bin-h"},H("span",{"aria-hidden":!0},b.pic+" "),b.it),H("ul",null,e.cards.map(function(x,i){return put.includes(i)&&x.bin===b.id?H("li",{key:i,className:"small serif"},x.it):null})))})),
c?H("div",{className:"ig-card"},H(ze,{as:"p",className:"serif",it:c.it,en:c.en}),H("div",{className:"lvx-chips"},e.bins.map(function(b){return H("button",{key:b.id,className:"lvx-chip"+(wrong===b.id?" wrong":""),onClick:function(){if(b.id===c.bin){MkSay(c.it);setWrong(null);var p=put.concat([cur]);setPut(p);if(p.length===e.cards.length&&!d.has(e.id))a(e.id,bad===0)}else{setWrong(b.id);setBad(bad+1)}}},H("span",{"aria-hidden":!0},b.pic),H("span",{className:"serif"},b.it))}))):null,
fin?H(MkDone,e.done):null)}
function IgTimeline({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),sorted=e.events.map(function(_,i){return i}).sort(function(x,y){return e.events[y].years-e.events[x].years}),order=ro.useMemo(function(){return MkShuffle(e.events.map(function(_,i){return i}),e.id)},[e.id]),[got,setGot]=ro.useState(d.has(e.id)?sorted:[]),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=got.length===e.events.length;
return H("section",{className:"ix ig-time"},IgKick("La linea del tempo"),H(ze,{it:e.prompt,en:e.en}),
H("ol",{className:"ig-line"},got.map(function(i){var x=e.events[i];return H("li",{key:i},H("span",{className:"lvx-pic","aria-hidden":!0},x.pic),H("span",{className:"serif"},x.it),H("small",null,x.when.it))})),
!fin?H("div",{className:"lvx-chips"},order.filter(function(i){return!got.includes(i)}).map(function(i){var x=e.events[i];return H("button",{key:i,className:"lvx-chip"+(wrong===i?" wrong":""),onClick:function(){if(i===sorted[got.length]){MkSay(x.it+": "+x.when.it);setWrong(null);var g=got.concat([i]);setGot(g);if(g.length===e.events.length&&!d.has(e.id))a(e.id,bad===0)}else{setWrong(i);setBad(bad+1)}}},H("span",{className:"lvx-pic","aria-hidden":!0},x.pic),H("span",{className:"serif"},x.it),H("small",null,x.en))})):null,
wrong!==null&&!fin?H("p",{className:"small muted",role:"status"},"Not yet: which is the oldest left?"):null,fin?H(MkDone,e.done):null)}
function AaGurgle(vol){try{var C=window.AudioContext||window.webkitAudioContext;if(!C||vol<=0)return;var c=IeTok.c||(IeTok.c=new C()),t=c.currentTime,n=Math.floor(c.sampleRate*.7),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*(.55+.45*Math.sin(i/(c.sampleRate/23)));var s=c.createBufferSource();s.buffer=b;var f=c.createBiquadFilter();f.type="bandpass";f.frequency.setValueAtTime(520,t);f.frequency.linearRampToValueAtTime(900,t+.35);f.frequency.linearRampToValueAtTime(480,t+.7);f.Q.value=1.4;var g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.002,.6*vol),t+.06);g.gain.exponentialRampToValueAtTime(.0001,t+.68);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+.7)}catch(x){}}
function AaVent({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[r,setR]=ro.useState(was?e.rounds.length-1:0),[shown,setShown]=ro.useState(was),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),
R=e.rounds[r],night=R.when==="night",fin=shown&&r===e.rounds.length-1;
var pick=function(o){if(shown)return;if(o.id===R.ans){setWrong(null);setShown(!0);MkSay(R.say.it);if(r===e.rounds.length-1&&!was)a(e.id,bad===0)}else{setWrong(o.id);setBad(bad+1)}};
var next=function(){setR(r+1);setShown(!1);setWrong(null)};
var flow="aa-flow"+(night?" rev":"")+(shown?" on":"");
return H("section",{className:"ix aa-vent"},IgKick("Il termitaio respira"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 260 200",className:"aa-vent-svg"+(night?" night":""),role:"img","aria-label":night?"A termite mound at night":"A termite mound in the daytime"},
H("rect",{x:0,y:0,width:260,height:200,className:"aa-sky"}),night?H("circle",{cx:222,cy:30,r:12,fill:"#f1ead2"}):H("circle",{cx:222,cy:30,r:15,fill:"#f2b632"}),
H("rect",{x:0,y:178,width:260,height:22,fill:"#a98a5a"}),
H("path",{d:"M40 182 C52 120 78 40 112 16 Q130 6 148 16 C182 40 208 120 220 182 Z",className:"aa-mound"+(shown?(night?" cold":" warm"):"")}),
H("path",{d:"M112 40 L148 40 L146 170 L114 170 Z",fill:"#7d5f3c",opacity:.55}),
[["M70 172 L100 52","l"],["M190 172 L160 52","r"],["M100 52 Q115 30 130 40","tl"],["M160 52 Q145 30 130 40","tr"],["M130 44 L130 168","c"],["M130 172 Q100 182 70 172","bl"],["M130 172 Q160 182 190 172","br"]].map(function(p){return H("path",{key:p[1],d:p[0],className:flow,fill:"none"})}),
H("text",{x:152,y:150,className:"aa-lab"},e.labels.chimney),H("text",{x:58,y:120,className:"aa-lab",textAnchor:"middle"},e.labels.flutes),H("text",{x:204,y:120,className:"aa-lab",textAnchor:"middle"},e.labels.flutes),
!shown?H("text",{x:130,y:96,className:"aa-q",textAnchor:"middle"},"?"):null),
H("p",{className:"small muted aa-when"},(night?"🌙 ":"☀️ ")+R.whenIt),
H(ze,{as:"p",className:"serif",it:R.q.it,en:R.q.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Answer"},R.opts.map(function(o){return H("button",{key:o.id,className:"lvx-chip"+(shown&&o.id===R.ans?" right":wrong===o.id?" wrong":""),disabled:shown,onClick:function(){pick(o)}},H("span",{className:"serif"},o.it))})),
wrong&&!shown?H(ze,{as:"p",className:"small",it:e.wrong.it,en:e.wrong.en}):null,
shown?H(ze,{as:"p",className:"small",it:R.say.it,en:R.say.en}):null,
shown&&!fin?H("button",{className:"btn sm",onClick:next},e.nextBtn.it):null,fin?H(MkDone,e.done):null)}
function AaSky({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[guess,setGuess]=ro.useState(was?e.predict.opts.findIndex(function(o){return o.ok}):null),[h,setH]=ro.useState(was?e.max:e.start),[fin,setFin]=ro.useState(was),
us=Math.round(h*e.factor/10)*10,top=e.max*e.factor,big=e.marks[e.marks.length-1],nBig=us/big.m;
var slide=function(v){setH(v);if(v>=e.max&&!fin){setFin(!0);MkSay(e.done.it);if(!was)a(e.id,!!e.predict.opts[guess].ok)}};
var bars=e.marks.map(function(m){return{it:m.it,v:m.m,c:"#9aa6b2"}}).concat([{it:e.you.it,v:us,c:"#b5793f",me:!0}]);
return H("section",{className:"ix aa-sky"},IgKick("Se fossimo termiti"),H(ze,{it:e.prompt,en:e.en}),
H(ze,{as:"p",className:"serif",it:e.predict.q.it,en:e.predict.q.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Your guess"},e.predict.opts.map(function(o,i){return H("button",{key:i,className:"lvx-chip"+(guess===i?(fin?(o.ok?" right":" wrong"):" on"):fin&&o.ok?" right":""),disabled:guess!==null,onClick:function(){setGuess(i)}},H("span",{className:"serif"},o.it))})),
guess!==null?H("div",null,
H("div",{className:"aa-bars",role:"img","aria-label":"Heights compared"},bars.map(function(b,i){return H("div",{key:i,className:"aa-col"+(b.me?" me":"")},H("span",{className:"aa-col-v"},b.v+" m"),H("span",{className:"aa-col-bar",style:{height:Math.max(2,b.v/top*150)+"px",background:b.c}}),H("span",{className:"aa-col-l small"},b.it))})),
H("input",{type:"range",min:1,max:e.max,step:1,value:h,"aria-label":e.slider.en,className:"ig-range",onChange:function(x){slide(+x.target.value)}}),
H("p",{className:"serif ie-big"},"🐜 ",e.mound.it.replace("#",IeNum(h)+(h===1?" metro":" metri"))),
H("p",{className:"serif"},"🧍 ",e.line.it.replace("#",IeNum(us)),nBig>=1?H("small",{className:"muted"}," ("+e.count.it.replace("#",(Math.round(nBig*10)/10+"").replace(".",","))+")"):null),
!fin?H("p",{className:"small muted"},"⬆️ "+e.slider.it):null):null,
fin?H(MkDone,e.done):null)}
function AaCompass({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[o,setO]=ro.useState("eo"),[t,setT]=ro.useState(-1),[runs,setRuns]=ro.useState(was?{ns:!0,eo:!0}:{}),[ans,setAns]=ro.useState(was?e.ans:null),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),tm=ro.useRef([]),
both=runs.ns&&runs.eo,fin=ans===e.ans,T=e.temps[o],sunP=[[226,100],[130,22],[34,100]];
ro.useEffect(function(){return function(){tm.current.forEach(clearTimeout)}},[]);
var run=function(){tm.current.forEach(clearTimeout);setT(0);MkSay(e.say[o][0].it);tm.current=[setTimeout(function(){setT(1);MkSay(e.say[o][1].it)},2200),setTimeout(function(){setT(2);MkSay(e.say[o][2].it)},4400),setTimeout(function(){var q=Object.assign({},runs);q[o]=!0;setRuns(q)},5200)]};
var choose=function(id){if(fin)return;if(id===e.ans){setAns(id);setWrong(null);MkSay(e.right.it);if(!was)a(e.id,bad===0)}else{setWrong(id);setBad(bad+1)}};
return H("section",{className:"ix aa-compass"},IgKick("La bussola delle termiti"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Direction"},e.orients.map(function(x){return H("button",{key:x.id,className:"lvx-chip"+(o===x.id?" on":""),onClick:function(){tm.current.forEach(clearTimeout);setO(x.id);setT(-1)}},H("span",{className:"serif"},"↻ "+x.it))})),
H("svg",{viewBox:"0 0 260 200",className:"aa-comp-svg",role:"img","aria-label":"The mound seen from above"},
H("rect",{x:0,y:0,width:260,height:200,rx:12,fill:"#efe4c8"}),
H("text",{x:130,y:16,className:"aa-cp",textAnchor:"middle"},"N"),H("text",{x:130,y:194,className:"aa-cp",textAnchor:"middle"},"S"),H("text",{x:250,y:104,className:"aa-cp",textAnchor:"end"},"E"),H("text",{x:10,y:104,className:"aa-cp"},"O"),
H("path",{d:"M34 100 Q130 -10 226 100",fill:"none",stroke:"#d9a441",strokeDasharray:"3 5",strokeWidth:1.5}),
H("g",{className:"aa-wedge",style:{transform:"rotate("+(o==="ns"?0:90)+"deg)"}},H("ellipse",{cx:130,cy:110,rx:13,ry:52,fill:"#b8925c",stroke:"#7d5f3c",strokeWidth:2}),H("line",{x1:130,y1:60,x2:130,y2:160,stroke:"#7d5f3c",strokeWidth:1.5})),
t>=0?H("circle",{cx:sunP[t][0],cy:sunP[t][1],r:12,fill:"#f2b632",className:"aa-sun"}):null),
H("button",{className:"btn sm",onClick:run},"☀️ "+e.runBtn.it),
H("div",{className:"aa-therms"},e.times.map(function(x,i){var v=t>=i?T[i]:-1;return H("div",{key:i,className:"aa-therm"+(i===t?" now":"")},H("span",{className:"small"},x.it),H("span",{className:"aa-tbar"},H("span",{className:"aa-tbar-in t"+v,style:{width:(v<0?0:(v+1)*25)+"%"}})),H("span",{className:"small muted"},v<0?"…":e.words[v]))})),
t>=0?H(ze,{as:"p",className:"small",it:e.say[o][t].it,en:e.say[o][t].en}):null,
both?H("div",null,H(ze,{as:"p",className:"serif",it:e.q.it,en:e.q.en}),H("div",{className:"lvx-chips",role:"group","aria-label":"Answer"},e.orients.map(function(x){return H("button",{key:x.id,className:"lvx-chip"+(ans===x.id?" right":wrong===x.id?" wrong":""),disabled:fin,onClick:function(){choose(x.id)}},H("span",{className:"serif"},x.it))})),
wrong&&!fin?H(ze,{as:"p",className:"small",it:e.wrongMsg.it,en:e.wrongMsg.en}):null):H("p",{className:"small muted"},e.tryBoth.it),
fin?H(MkDone,e.done):null)}
function AaDam({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[r,setR]=ro.useState(was?e.need:0),[f,setF]=ro.useState(was?e.need:0),[msg,setMsg]=ro.useState(null),[win,setWin]=ro.useState(was?"ok":null),[bad,setBad]=ro.useState(0),
L=Math.min(r,f),fin=win==="ok",U=22,ground=178,water=ground-U*(1+L),ice=win?30:null;
var add=function(k){if(fin)return;setWin(null);if(k==="rami"){setR(r+1);setMsg(e.msgs.leak);MkSay(e.msgs.leak.it)}else{setF(f+1);setMsg(e.msgs.sealed);MkSay(e.msgs.sealed.it)}};
var winter=function(){if(L>=e.need){setWin("ok");setMsg(e.msgs.ok);MkSay(e.msgs.ok.it);if(!was)a(e.id,bad===0)}else{setWin("fail");setMsg(e.msgs.tooLow);MkSay(e.msgs.tooLow.it);setBad(bad+1)}};
var layers=[];for(var i=0;i<r;i++)layers.push(H("rect",{key:"r"+i,x:150-i*3,y:ground-U*(i+1),width:30+i*6,height:U,className:"aa-sticks"+(i<f?" mud":"")}));
return H("section",{className:"ix aa-dam"},IgKick("Il cantiere del castoro"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 300 200",className:"aa-dam-svg",role:"img","aria-label":"A river with a beaver dam and a lodge"},
H("rect",{x:0,y:0,width:300,height:200,fill:win?"#e6edf2":"#eaf3f7"}),
H("rect",{x:0,y:water,width:150,height:ground-water,className:"aa-pond"}),H("rect",{x:180,y:ground-U*.7,width:120,height:U*.7,className:"aa-pond"}),
r>0&&f<r?H("text",{x:196,y:ground-U*.9,className:"aa-drip"},"💧💧"):null,
H("path",{d:"M12 "+ground+" L14 84 Q46 24 80 84 L82 "+ground+" Z",fill:"#8a6a45",stroke:"#6b4f33",strokeWidth:2,strokeDasharray:"7 3"}),
H("rect",{x:40,y:ground-U*1.6,width:16,height:U*1.2,rx:5,fill:"#3e5a6e",className:"aa-door"}),
H("text",{x:100,y:ground-6,className:"aa-food"},"🌿🪵"),
ice?H("rect",{x:0,y:water,width:150,height:ice,className:"aa-ice"+(win==="fail"?" bad":"")}):null,
win==="ok"?H("text",{x:104,y:ground-34,className:"aa-swim"},"🦫"):null,
layers,H("rect",{x:0,y:ground,width:300,height:22,fill:"#a98a5a"})),
H("div",{className:"aa-btnrow"},H("button",{className:"btn sm",disabled:fin||r>=e.max,onClick:function(){add("rami")}},"🪵 "+e.btns.rami.it),H("button",{className:"btn sm",disabled:fin||f>=r,onClick:function(){add("fango")}},"🟫 "+e.btns.fango.it),H("button",{className:"btn sm",disabled:fin||r===0,onClick:winter},"❄️ "+e.btns.inverno.it)),
H("p",{className:"small muted"},"📏 "+e.level.it.replace("#",e.depths[L])),
msg?H(ze,{as:"p",className:"small",it:msg.it,en:msg.en}):null,fin?H(MkDone,e.done):null)}
function AaLeak({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[r,setR]=ro.useState(was?e.rounds.length:0),[taps,setTaps]=ro.useState({}),[found,setFound]=ro.useState(!1),[total,setTotal]=ro.useState(0),[ans,setAns]=ro.useState(was?e.speaker.ans:null),[wrong,setWrong]=ro.useState(null),[last,setLast]=ro.useState(null),
game=r<e.rounds.length,leak=game?e.rounds[r]:-1,fin=!game&&ans===e.speaker.ans,vols=[1,.45,.18,.05];
var tap=function(i){if(found||!game)return;var dd=Math.abs(i-leak),v=vols[Math.min(dd,3)];AaGurgle(v);var q=Object.assign({},taps);q[i]=v;setTaps(q);setLast(v);setTotal(total+1);if(dd===0){setFound(!0);MkSay(e.found.it)}};
var next=function(){setR(r+1);setTaps({});setFound(!1);setLast(null)};
var pick=function(o){if(fin)return;if(o.id===e.speaker.ans){setAns(o.id);setWrong(null);MkSay(e.speaker.say.it);if(!was)a(e.id,total<=e.rounds.length*3)}else setWrong(o.id)};
var spots=[];for(var i=0;i<e.spots;i++)spots.push(i);
return H("section",{className:"ix aa-leak"},IgKick("Dove perde la diga?"),H(ze,{it:e.prompt,en:e.en}),
game?H("div",null,H("p",{className:"small muted"},"🎧 "+e.round.it.replace("#",IeNum(r+1))),
H("div",{className:"aa-dambar",role:"group","aria-label":"Places along the dam"},spots.map(function(i){var v=taps[i],hit=found&&i===leak;return H("button",{key:i,className:"aa-spot"+(v!==void 0?" t":"")+(hit?" hit":""),onClick:function(){tap(i)},"aria-label":"Place "+(i+1)},
H("span",{className:"aa-ripple",style:{transform:"scale("+(v===void 0?0:.35+v)+")",opacity:v===void 0?0:.25+.75*v}}),H("span",{className:"aa-spot-pic"},hit?"🦫":v===void 0?"🪵":v>.4?"💦":v>.1?"💧":"·"))})),
H(ze,(function(){var m=found?e.found:last===null?e.start:last>.1?e.near:e.far;return{as:"p",className:"small",it:m.it,en:m.en}})()),
found?H("button",{className:"btn sm",onClick:next},e.nextBtn.it):null):
H("div",null,H("p",{className:"serif aa-speaker"},"🔊"),H(ze,{as:"p",className:"serif",it:e.speaker.q.it,en:e.speaker.q.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Answer"},e.speaker.opts.map(function(o){return H("button",{key:o.id,className:"lvx-chip"+(ans===o.id?" right":wrong===o.id?" wrong":""),disabled:fin,onClick:function(){pick(o)}},H("span",{className:"serif"},o.it))})),
wrong&&!fin?H(ze,{as:"p",className:"small",it:e.speaker.wrong.it,en:e.speaker.wrong.en}):null,fin?H(ze,{as:"p",className:"small",it:e.speaker.say.it,en:e.speaker.say.en}):null),
fin?H(MkDone,e.done):null)}
function AaBower({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[put,setPut]=ro.useState(was?e.items.filter(function(x){return x.blue}).slice(0,e.need).map(function(x){return x.id}):[]),[no,setNo]=ro.useState([]),[msg,setMsg]=ro.useState(null),
blues=put.length,fin=blues>=e.need;
var tap=function(x){if(fin||put.includes(x.id)||no.includes(x.id))return;if(x.blue){var p=put.concat([x.id]);setPut(p);setMsg(x.say);MkSay(x.say.it);if(p.length>=e.need&&!was){a(e.id,no.length<=1);MkSay(e.done.it)}}else{setNo(no.concat([x.id]));setMsg(x.say);MkSay(x.say.it)}};
return H("section",{className:"ix aa-bower"},IgKick("Il pergolato"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 260 150",className:"aa-bower-svg",role:"img","aria-label":"A bower of sticks with objects in front of it"},
H("rect",{x:0,y:0,width:260,height:150,fill:"#e4ecd6"}),H("rect",{x:0,y:112,width:260,height:38,fill:"#c9b48a"}),
[0,1,2,3,4,5,6].map(function(i){return H("g",{key:i},H("line",{x1:96+i*2,y1:118,x2:84+i*4,y2:28+i*3,className:"aa-stick"}),H("line",{x1:164-i*2,y1:118,x2:176-i*4,y2:28+i*3,className:"aa-stick"}))}),
H("text",{x:130,y:104,textAnchor:"middle",className:"aa-bird"+(fin?" happy":"")},"🐦"),
fin?H("text",{x:40,y:100,className:"aa-fem"},"🐦"):null,
put.map(function(id,i){var x=e.items.find(function(y){return y.id===id});return H("circle",{key:id,cx:70+i*40,cy:132,r:9,fill:x.color,className:"aa-deco"})})),
H("div",{className:"aa-pile",role:"group","aria-label":"Objects to collect"},e.items.map(function(x){var used=put.includes(x.id),rej=no.includes(x.id);return H("button",{key:x.id,className:"lvx-chip aa-item"+(used?" right":rej?" wrong":""),disabled:fin||used||rej,onClick:function(){tap(x)}},H("span",{className:"aa-dot",style:{background:x.color}}),H("span",{className:"serif"},x.it))})),
H("p",{className:"small muted"},"💙 "+IeNum(blues)+" / "+IeNum(e.need)),
msg?H(ze,{as:"p",className:"small",it:msg.it,en:msg.en}):null,fin?H(MkDone,e.done):null)}
function AaWeave({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[k,setK]=ro.useState(was?e.steps.length:0),[wrong,setWrong]=ro.useState(null),[look,setLook]=ro.useState(null),[gone,setGone]=ro.useState([]),[pick,setPick]=ro.useState(was?e.nests.find(function(n){return n.ok}).id:null),[bad,setBad]=ro.useState(0),
built=k>=e.steps.length,fin=!!pick,opts=ro.useMemo(function(){return MkShuffle(e.steps.map(function(s,i){return i}),e.id)},[e.id]);
var step=function(i){if(built)return;if(i===k){setK(k+1);setWrong(null);MkSay(e.steps[i].it)}else{setWrong(i);setBad(bad+1)}};
var choose=function(n){if(fin)return;if(n.ok){setPick(n.id);MkSay(e.done.it);if(!was)a(e.id,bad<=1)}else{setGone(gone.concat([n.id]));setBad(bad+1);MkSay(n.why.it)}};
var N=function(c,stage,w){return H("svg",{viewBox:"0 0 120 130",className:"aa-nest-svg",width:w||110},H("path",{d:"M10 10 Q60 0 110 12",stroke:"#6b4f33",strokeWidth:4,fill:"none"}),
stage>=1?H("path",{d:"M48 8 Q36 40 60 52 Q84 40 72 8",fill:"none",stroke:c,strokeWidth:6}):null,
stage>=2?H("ellipse",{cx:60,cy:56,rx:36,ry:30,fill:c,stroke:"#00000030",strokeWidth:2,className:"aa-weft"}):null,
stage>=3?H("path",{d:"M76 72 Q82 104 74 122 L90 122 Q96 100 88 70 Z",fill:c,stroke:"#00000030",strokeWidth:2}):null)};
return H("section",{className:"ix aa-weave"},IgKick("Il nido del tessitore"),H(ze,{it:e.prompt,en:e.en}),
!built?H("div",null,H("div",{className:"aa-weave-stage"},N("#7fae4e",k,130)),H("div",{className:"lvx-chips",role:"group","aria-label":"Next step"},opts.map(function(i){return H("button",{key:i,className:"lvx-chip"+(i<k?" right":wrong===i?" wrong":""),disabled:i<k,onClick:function(){step(i)}},H("span",{className:"serif"},(i<k?IeNum(i+1)+". ":"")+e.steps[i].it))})),
wrong!==null?H(ze,{as:"p",className:"small",it:e.order.it,en:e.order.en}):null):
H("div",null,H(ze,{as:"p",className:"serif",it:e.female.it,en:e.female.en}),
H("div",{className:"aa-nests"},e.nests.map(function(n){var g=gone.includes(n.id);return H("div",{key:n.id,className:"aa-nestcard"+(g?" gone":"")+(pick===n.id?" ok":"")},
H("button",{className:"aa-nestbtn",disabled:g,onClick:function(){setLook(n.id)},"aria-label":"Inspect nest"},N(n.color,n.stage,96)),
look===n.id||pick===n.id||g?H("ul",{className:"aa-feat small"},n.feat.map(function(f,j){return H("li",{key:j},f.it)})):H("p",{className:"small muted"},"🔍"),
look===n.id&&!fin&&!g?H("button",{className:"btn sm",onClick:function(){choose(n)}},e.chooseBtn.it):null,
g?H(ze,{as:"p",className:"small",it:n.why.it,en:n.why.en}):null)})),
fin?H(MkDone,e.done):null))}
function AaOrb({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),S=e.steps.length,[k,setK]=ro.useState(was?S:0),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),[ans,setAns]=ro.useState(was?e.catch.ans:null),[cw,setCw]=ro.useState(null),
built=k>=S,fin=ans===e.catch.ans;
var opts=ro.useMemo(function(){if(k>=S)return[];var rest=[];for(var i=k+1;i<S;i++)rest.push(i);var o=[k].concat(MkShuffle(rest,e.id+k).slice(0,2));return MkShuffle(o,e.id+"o"+k)},[k]);
var step=function(i){if(i===k){setK(k+1);setWrong(null);MkSay(e.steps[i].say.it)}else{setWrong(i);setBad(bad+1)}};
var pick=function(o){if(fin)return;if(o.id===e.catch.ans){setAns(o.id);setCw(null);MkSay(e.catch.say.it);if(!was)a(e.id,bad<=1)}else{setCw(o.id);setBad(bad+1)}};
var cx=100,cy=104,fr=[[22,30],[178,30],[168,180],[32,180]];
var ray=function(t){var dx=Math.cos(t),dy=Math.sin(t),best=1e9;[[22,30,178,30],[178,30,168,180],[168,180,32,180],[32,180,22,30]].forEach(function(s){var ex=s[2]-s[0],ey=s[3]-s[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)return;var u=((s[0]-cx)*ey-(s[1]-cy)*ex)/den,v=((s[0]-cx)*dy-(s[1]-cy)*dx)/den;if(u>0&&v>=0&&v<=1&&u<best)best=u});return[cx+dx*best,cy+dy*best]};
var rays=[];for(var i=0;i<16;i++){var t=i/16*Math.PI*2,p=ray(t);rays.push(H("line",{key:i,x1:cx,y1:cy,x2:p[0],y2:p[1],className:"aa-radius"}))}
var spiral=function(turns,r0,r1){var pts=[];for(var j=0;j<=turns*48;j++){var t=j/48*Math.PI*2,rr=r1-(r1-r0)*j/(turns*48),q=ray(t),lim=Math.hypot(q[0]-cx,q[1]-cy)-4,R=Math.min(rr,lim);pts.push((cx+Math.cos(t)*R).toFixed(1)+","+(cy+Math.sin(t)*R).toFixed(1))}return pts.join(" ")};
return H("section",{className:"ix aa-orb"},IgKick("Tessi la tela"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 200 200",className:"aa-orb-svg",role:"img","aria-label":"An orb web being built"},H("rect",{x:0,y:0,width:200,height:200,rx:12,fill:"#2f3b33"}),
H("line",{x1:0,y1:30,x2:200,y2:30,className:"aa-twig"}),H("line",{x1:22,y1:30,x2:178,y2:30,className:"aa-silk"+(k>=1?"":" hid")}),
k>=2?H("polygon",{points:fr.map(function(p){return p.join(",")}).join(" "),className:"aa-silk",fill:"none"}):null,
k>=2?H("polyline",{points:"100,30 100,104 32,180",className:"aa-silk",fill:"none"}):null,
k>=3?rays:null,
k===4?H("polyline",{points:spiral(4,14,80),className:"aa-aux",fill:"none"}):null,
k>=5?H("polyline",{points:spiral(13,12,84),className:"aa-sticky",fill:"none"}):null,
k>=6?H("text",{x:cx,y:cy+6,textAnchor:"middle",className:"aa-spider"},"🕷️"):null,
built&&!fin?H("text",{x:146,y:72,className:"aa-fly"},"🪰"):null,fin?H("text",{x:140,y:66,className:"aa-fly caught"},"🪰"):null),
!built?H("div",null,H("p",{className:"small muted"},IeNum(k+1)+" / "+IeNum(S)),H("div",{className:"lvx-chips aa-col1",role:"group","aria-label":"Next step"},opts.map(function(i){return H("button",{key:i,className:"lvx-chip"+(wrong===i?" wrong":""),onClick:function(){step(i)}},H("span",{className:"serif"},e.steps[i].it))})),
wrong!==null?H(ze,{as:"p",className:"small",it:e.order.it,en:e.order.en}):null,k>0?H(ze,{as:"p",className:"small",it:e.steps[k-1].say.it,en:e.steps[k-1].say.en}):null):
H("div",null,H(ze,{as:"p",className:"serif",it:e.catch.q.it,en:e.catch.q.en}),H("div",{className:"lvx-chips",role:"group","aria-label":"Answer"},e.catch.opts.map(function(o){return H("button",{key:o.id,className:"lvx-chip"+(ans===o.id?" right":cw===o.id?" wrong":""),disabled:fin,onClick:function(){pick(o)}},H("span",{className:"serif"},o.it))})),
cw&&!fin?H(ze,{as:"p",className:"small",it:e.catch.wrong.it,en:e.catch.wrong.en}):null,fin?H(ze,{as:"p",className:"small",it:e.catch.say.it,en:e.catch.say.en}):null),
fin?H(MkDone,e.done):null)}
function AaThread({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[guess,setGuess]=ro.useState(was?e.threads.findIndex(function(x){return x.res==="hold"}):null),[tried,setTried]=ro.useState(was?e.threads.map(function(x){return x.id}):[]),[cur,setCur]=ro.useState(null),[n,setN]=ro.useState(0),
fin=tried.length===e.threads.length,T=cur?e.threads.find(function(x){return x.id===cur}):null;
var test=function(x){setCur(x.id);setN(n+1);MkSay(x.say.it);if(!tried.includes(x.id)){var q=tried.concat([x.id]);setTried(q);if(q.length===e.threads.length&&!was)a(e.id,e.threads[guess].res==="hold")}};
return H("section",{className:"ix aa-thread"},IgKick("Il filo giusto"),H(ze,{it:e.prompt,en:e.en}),
H(ze,{as:"p",className:"serif",it:e.q.it,en:e.q.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Your guess"},e.threads.map(function(x,i){return H("button",{key:x.id,className:"lvx-chip"+(guess===i?(fin?(x.res==="hold"?" right":" wrong"):" on"):fin&&x.res==="hold"?" right":""),disabled:guess!==null,onClick:function(){setGuess(i)}},H("span",{className:"serif"},x.it))})),
guess!==null?H("div",null,
H("svg",{viewBox:"0 0 240 150",className:"aa-thread-svg",role:"img","aria-label":"A fly flying into a thread"},H("rect",{x:0,y:0,width:240,height:150,rx:12,fill:"#eef1ea"}),
H("rect",{x:8,y:60,width:10,height:40,fill:"#6b4f33"}),H("rect",{x:222,y:60,width:10,height:40,fill:"#6b4f33"}),
T?AaThreadAnim(T,n):H("path",{d:"M18 80 L222 80",stroke:"#999",strokeWidth:2,fill:"none"})),
H("div",{className:"aa-btnrow"},e.threads.map(function(x){return H("button",{key:x.id,className:"btn sm"+(tried.includes(x.id)?" ghost":""),onClick:function(){test(x)}},"🪰 → "+x.short)})),
T?H(ze,{as:"p",className:"small",it:T.say.it,en:T.say.en}):H("p",{className:"small muted"},e.hint.it)):null,
fin?H(MkDone,e.done):null)}
function AaThreadAnim(T,n){var H=ro.createElement,A=function(at,vals,kt,dur,beg){return H("animate",{attributeName:at,values:vals,keyTimes:kt,dur:dur||"1.6s",begin:beg||"0s",fill:"freeze"})},flat="M18 80 Q120 80 222 80",fly=function(v,kt){return H("text",{x:112,y:30,className:"aa-flyer"},"🪰",A("y",v,kt))};
if(T.res==="snap")return H("g",{key:n},H("path",{d:"M18 80 L120 80",stroke:T.color,className:"aa-line"},A("d","M18 80 L120 80;M18 80 L120 80;M18 80 L112 86;M18 80 L104 140","0;0.4;0.5;1")),H("path",{d:"M120 80 L222 80",stroke:T.color,className:"aa-line"},A("d","M120 80 L222 80;M120 80 L222 80;M128 86 L222 80;M136 140 L222 80","0;0.4;0.5;1")),fly("30;80;96;190","0;0.4;0.55;1"));
if(T.res==="bounce")return H("g",{key:n},H("path",{d:flat,stroke:T.color,className:"aa-line"},A("d",flat+";"+flat+";M18 80 Q120 160 222 80;M18 80 Q120 10 222 80;M18 80 Q120 100 222 80;"+flat,"0;0.35;0.55;0.7;0.85;1")),fly("30;80;118;40;-30;-30","0;0.35;0.55;0.7;0.85;1"));
return H("g",{key:n},H("path",{d:flat,stroke:T.color,className:"aa-line"},A("d",flat+";"+flat+";M18 80 Q120 150 222 80;M18 80 Q120 124 222 80","0;0.4;0.7;1")),fly("30;80;112;100","0;0.4;0.7;1"))}
function IeNum(n){var u=["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],t=["","","venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"];
function f(n){if(n<20)return u[n];if(n<100){var a=t[Math.floor(n/10)],b=n%10;if(b===1||b===8)a=a.slice(0,-1);return a+(b===0?"":b===3?"tré":u[b])}if(n<1000){var h=Math.floor(n/100),r=n%100,s=h===1?"cento":u[h]+"cento";if(r===0)return s;var w=r===3?"tré":f(r);if(Math.floor(r/10)===8)s=s.slice(0,-1);return s+w}var th=Math.floor(n/1000),r2=n%1000,s2=th===1?"mille":f(th)+"mila";return r2===0?s2:s2+(r2===3?"tré":f(r2))}
return f(Math.max(0,Math.round(n)))}
function IeTok(hollow){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var c=IeTok.c||(IeTok.c=new C()),o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type="triangle";o.frequency.setValueAtTime(hollow?170:880,t);if(hollow)o.frequency.exponentialRampToValueAtTime(110,t+.3);g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+(hollow?.38:.07));o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+(hollow?.4:.09))}catch(x){}}
function IeCrossing({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[got,setGot]=ro.useState(was?e.animals.map(function(_,i){return i}):[]),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),[last,setLast]=ro.useState(null),
cur=e.animals.findIndex(function(_,i){return!got.includes(i)}),fin=cur<0,c=fin?null:e.animals[cur],made=got.filter(function(i){return e.animals[i].way!=="no"}),stay=got.filter(function(i){return e.animals[i].way==="no"}),lx=last!==null?e.animals[last]:null;
var choose=function(w){if(!c)return;if(w.id===c.way){MkSay(c.say.it);setWrong(null);var g=got.concat([cur]);setGot(g);setLast(cur);if(g.length===e.animals.length&&!was)a(e.id,bad===0)}else{setWrong(w.id);setBad(bad+1)}};
return H("section",{className:"ix ie-cross"},IgKick("La traversata"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-sea-row","aria-hidden":!0},
H("div",{className:"ie-coast"},H("span",{className:"ie-place"},e.from.it),H("div",{className:"ie-left"},stay.map(function(i){return H("span",{key:i,className:"ie-stay"},e.animals[i].pic)}),c?H("span",{className:"ie-wait"},c.pic):null)),
H("div",{className:"ie-sea"},H("span",{className:"ie-km"},e.km),lx?H("span",{key:"m"+last,className:"ie-mover"+(lx.way==="no"?" back":"")},lx.pic):null),
H("div",{className:"ie-isle"},H("span",{className:"ie-place"},e.to.it),H("div",{className:"ie-arrived"},made.map(function(i){return H("span",{key:i,className:"ie-in"},e.animals[i].pic)})))),
c?H("div",{className:"ie-card"},H("p",{className:"serif ie-big"},H("span",{"aria-hidden":!0},c.pic+" "),c.it," ",H("small",{className:"muted"},"("+c.en+")")),
H("div",{className:"lvx-chips",role:"group","aria-label":"How it travels"},e.ways.map(function(w){return H("button",{key:w.id,className:"lvx-chip"+(wrong===w.id?" wrong":""),onClick:function(){choose(w)}},H("span",{className:"lvx-pic","aria-hidden":!0},w.pic),H("span",{className:"serif"},w.it),H("small",null,w.en))}))):null,
lx?H(ze,{as:"p",className:"small",it:lx.say.it,en:lx.say.en}):null,
wrong&&!fin?H("p",{className:"small muted",role:"status"},e.wrong.it):null,fin?H(MkDone,e.done):null)}
function IeShell({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[pick,setPick]=ro.useState(was?Object.fromEntries(e.islands.map(function(x){return[x.id,x.answer]})):{}),[bad,setBad]=ro.useState(0),
solved=function(x){return pick[x.id]===x.answer},all=e.islands.every(solved);
var choose=function(x,s){var p=Object.assign({},pick);p[x.id]=s;setPick(p);var ok=s===x.answer;MkSay(ok?x.right.it:x.wrong.it);var nb=bad+(ok?0:1);if(!ok)setBad(nb);if(e.islands.every(function(y){return p[y.id]===y.answer})&&!was)a(e.id,nb===0)};
var scene=function(x){var s=pick[x.id],dry=x.food==="cactus",ok=s===x.answer,saddle=s==="sella",body=saddle?"M24 92 Q26 62 52 58 Q80 54 96 40 Q112 50 114 92 Z":"M22 92 Q22 48 68 46 Q114 48 114 92 Z",
hx=dry?(saddle?150:128):138,hy=dry?(saddle?34:66):(s?96:80);
return H("svg",{viewBox:"0 0 200 120",className:"ie-shell-svg",role:"img","aria-label":x.en},
H("rect",{x:0,y:0,width:200,height:120,rx:12,fill:dry?"#efe3c8":"#e3ecd2"}),H("rect",{x:0,y:100,width:200,height:20,fill:dry?"#d8c49a":"#a9c07e"}),
dry?H("g",null,H("rect",{x:158,y:30,width:10,height:72,rx:4,fill:"#6f8f4e"}),H("ellipse",{cx:163,cy:28,rx:16,ry:9,fill:"#7fa35a"}),H("circle",{cx:156,cy:22,r:3,fill:"#e7c24a"})):H("g",null,[150,160,170,180].map(function(xx){return H("path",{key:xx,d:"M"+xx+" 104 l-4 -10 M"+xx+" 104 l0 -12 M"+xx+" 104 l4 -10",stroke:"#4f7a34",strokeWidth:2})})),
s?H("g",null,H("rect",{x:34,y:88,width:12,height:14,rx:3,fill:"#7d6a52"}),H("rect",{x:88,y:88,width:12,height:14,rx:3,fill:"#7d6a52"}),
H("path",{d:"M104 80 Q118 74 "+hx+" "+hy,fill:"none",stroke:"#7d6a52",strokeWidth:9,strokeLinecap:"round",className:"ie-neck"}),H("circle",{cx:hx,cy:hy,r:7,fill:"#7d6a52"}),
H("path",{d:body,fill:"#5c4a35",stroke:"#3d3124",strokeWidth:2}),H("path",{d:saddle?"M40 78 L60 64 M64 86 L84 62":"M40 78 L56 56 M68 86 L72 50 M92 80 L90 56",stroke:"#8a7556",strokeWidth:2}),
ok?H("text",{x:hx-8,y:hy-12,fontSize:14},"😋"):null):H("text",{x:56,y:80,fontSize:12,fill:"#7a6d60",fontFamily:"Inter,sans-serif"},"?"))};
return H("section",{className:"ix ie-shell"},IgKick("Il guscio giusto"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-isles"},e.islands.map(function(x){var s=pick[x.id];return H("div",{key:x.id,className:"ie-isle-card"+(s?(solved(x)?" ok":" no"):"")},
H("p",{className:"ie-isle-h"},H("b",{className:"serif"},x.it)," ",H("small",{className:"muted"},x.foodIt.it)),scene(x),
H("div",{className:"lvx-chips",role:"group","aria-label":"Shell"},e.shells.map(function(sh){return H("button",{key:sh.id,className:"lvx-chip"+(s===sh.id?(sh.id===x.answer?" right":" wrong"):""),disabled:solved(x),onClick:function(){choose(x,sh.id)}},H("span",{className:"serif"},sh.it),H("small",null,sh.en))})),
s?H(ze,{as:"p",className:"small",it:solved(x)?x.right.it:x.wrong.it,en:solved(x)?x.right.en:x.wrong.en}):null)})),all?H(MkDone,e.done):null)}
var IeBeakPath={grosso:"M44 18 Q60 24 66 31 Q58 40 44 44 Z",sottile:"M46 26 L76 31 L46 35 Z",lungo:"M46 25 Q72 27 88 37 Q70 34 46 36 Z",spina:"M46 26 L72 31 L46 35 Z",piccolo:"M46 27 L58 31 L46 34 Z"};
function IeBird({beak:b,chomp:c}){var H=ro.createElement;return H("svg",{viewBox:"0 0 100 60",className:"ie-bird"+(c?" chomp":""),"aria-hidden":!0},H("ellipse",{cx:22,cy:40,rx:20,ry:14,fill:"#8a7356"}),H("circle",{cx:34,cy:30,r:15,fill:"#6e5a43"}),H("circle",{cx:38,cy:26,r:2.6,fill:"#1f1a15"}),H("path",{d:IeBeakPath[b],fill:"#3b332b"}),b==="spina"?H("path",{d:"M70 31 L98 36",stroke:"#9b8a5c",strokeWidth:2.2,strokeLinecap:"round"}):null)}
function IeBeaks({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[n,setN]=ro.useState(was?e.rounds.length:0),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),[eat,setEat]=ro.useState(null),fin=n>=e.rounds.length,r=fin?null:e.rounds[n],prev=n>0?e.rounds[n-1]:null;
var choose=function(b){if(!r)return;if(b.id===r.beak){MkSay(r.say.it);setWrong(null);setEat(n);var k=n+1;setN(k);if(k>=e.rounds.length&&!was)a(e.id,bad===0)}else{setWrong(b.id);setBad(bad+1)}};
return H("section",{className:"ix ie-beaks"},IgKick("Il becco giusto"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-plates","aria-hidden":!0},e.rounds.map(function(x,i){return H("span",{key:i,className:"ie-plate"+(i<n?" eaten":"")+(i===n?" now":"")},x.pic)})),
r?H("p",{className:"serif ie-big"},H("span",{"aria-hidden":!0},r.pic+" "),r.it," ",H("small",{className:"muted"},"("+r.en+")")):null,
!fin?H("div",{className:"ie-beak-row",role:"group","aria-label":"Beaks"},e.beaks.map(function(b){return H("button",{key:b.id,className:"ie-beak-btn"+(wrong===b.id?" wrong":""),onClick:function(){choose(b)}},H(IeBird,{beak:b.id}),H("span",{className:"serif"},b.it),H("small",null,b.en))})):null,
prev?H("div",{className:"ie-ate",key:"ate"+n},H(IeBird,{beak:prev.beak,chomp:eat===n-1}),H(ze,{as:"p",className:"small",it:prev.say.it,en:prev.say.en})):null,
wrong&&!fin?H("p",{className:"small muted",role:"status"},e.wrong.it):null,fin?H(MkDone,e.done):null)}
function IeDrought({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[st,setSt]=ro.useState(was?e.steps.length:0),fin=st>=e.steps.length,
list=st>=3?e.next:e.beaks,alive=function(b){return st<2||st>=3||b>=e.cut},avg=function(arr){var s=0;arr.forEach(function(x){s+=x});return s/arr.length},
cur=st>=3?avg(e.next):st>=2?avg(e.beaks.filter(function(b){return b>=e.cut})):avg(e.beaks),base=avg(e.beaks),pct=Math.max(8,Math.min(100,(cur-5)/8*100));
var go=function(){var k=st+1;setSt(k);MkSay(e.steps[k-1].it);if(k>=e.steps.length&&!was)a(e.id,!0)};
return H("section",{className:"ix ie-drought"},IgKick("La siccità del 1977"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-seeds","aria-hidden":!0},Array.from({length:14},function(_,i){var big=i%4===0;return H("span",{key:i,className:"ie-seed"+(big?" big":"")+(st>=1&&!big?" gone":"")})})),
H("div",{className:"ie-flock",role:"img","aria-label":"Finches with beaks of different sizes"},list.map(function(b,i){return H("svg",{key:(st>=3?"n":"o")+i,viewBox:"0 0 64 40",className:"ie-finch"+(alive(b)?"":" dead")+(st>=3?" newb":"")},H("ellipse",{cx:22,cy:24,rx:14,ry:10,fill:"#8a7356"}),H("circle",{cx:32,cy:17,r:9,fill:"#6e5a43"}),H("circle",{cx:34,cy:15,r:1.6,fill:"#1f1a15"}),H("path",{d:"M40 "+(17-b*.6)+" L"+(42+b*.95)+" 17 L40 "+(17+b*.6)+" Z",fill:"#3b332b"}))})),
H("div",{className:"ie-meter"},H("span",{className:"small"},e.meter.it),H("span",{className:"ie-bar"},H("span",{className:"ie-bar-in",style:{width:pct+"%"}}),H("span",{className:"ie-bar-mark",style:{left:Math.max(8,Math.min(100,(base-5)/8*100))+"%"}}))),
st>0?H(ze,{as:"p",className:"serif",it:e.steps[st-1].it,en:e.steps[st-1].en}):null,
!fin?H("button",{className:"btn sm",onClick:go},e.steps[st].btn.it):null,fin?H(MkDone,e.done):null)}
var IeKey=[[180,176,104,212,96],[160,190,120,226,110],[120,205,150,238,130],[88,210,160,250,118],[60,210,160,280,74],[30,210,160,305,40],[0,210,160,345,5]];
function IeDrift({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[my,setMy]=ro.useState(was?0:180),[seen,setSeen]=ro.useState(was?e.stops.map(function(s){return s.mya}):[180]),
lerp=function(){for(var i=0;i<IeKey.length-1;i++){var A=IeKey[i],B=IeKey[i+1];if(my<=A[0]&&my>=B[0]){var t=(A[0]-my)/(A[0]-B[0]||1);return A.map(function(v,j){return v+(B[j]-v)*t})}}return IeKey[IeKey.length-1]},P=lerp(),
stop=e.stops.filter(function(s){return my<=s.mya}).pop()||e.stops[0],raft=my<=62&&my>=45,rt=(62-my)/17,fin=seen.length===e.stops.length;
var move=function(v){setMy(v);var add=e.stops.filter(function(s){return v<=s.mya&&!seen.includes(s.mya)});if(add.length){var nx=seen.concat(add.map(function(s){return s.mya}));setSeen(nx);MkSay(add[add.length-1].it);if(nx.length===e.stops.length&&!was)a(e.id,!0)}};
return H("section",{className:"ix ie-drift"},IgKick("Il viaggio dell'isola"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 320 230",className:"ie-drift-map",role:"img","aria-label":"Map: Madagascar and India drifting away from Africa"},
H("rect",{x:0,y:0,width:320,height:230,fill:"#cfe2ee"}),
H("path",{d:"M0 0 L120 0 L138 18 L150 42 L172 52 L198 56 L186 82 L164 106 L154 140 L140 178 L120 230 L0 230 Z",fill:"#dcc99c",stroke:"#a8935f",strokeWidth:1.5}),
H("text",{x:40,y:120,fontSize:13,fill:"#5a4a2a",fontFamily:"Inter,sans-serif",fontWeight:600},e.labels.africa),
H("g",{transform:"translate("+P[3]+","+P[4]+")"},H("path",{d:"M-18 -16 L22 -18 L26 6 L4 36 L-10 14 Z",fill:"#c9b98a",stroke:"#9c8a59",strokeWidth:1.5}),H("text",{x:-10,y:4,fontSize:10,fill:"#5a4a2a",fontFamily:"Inter,sans-serif"},e.labels.india)),
H("g",{transform:"translate("+P[1]+","+P[2]+")"},H("path",{d:"M-6 -24 L7 -22 L11 0 L5 24 L-6 22 L-10 0 Z",fill:"#b9c88a",stroke:"#7f9150",strokeWidth:1.5})),
H("text",{x:P[1]+14,y:P[2]+4,fontSize:10,fill:"#3e4a20",fontFamily:"Inter,sans-serif",fontWeight:600},e.labels.mad),
raft?H("text",{x:146+(P[1]-158)*rt,y:192-30*rt,fontSize:16},"🪵"):null),
H("input",{type:"range",min:0,max:180,step:1,value:180-my,"aria-label":e.unit.en,className:"ig-range",onChange:function(v){move(180-(+v.target.value))}}),
H("p",{className:"serif ie-big"},my===0?e.today.it:my+" "+e.unit.it),
H(ze,{as:"p",className:"small",it:stop.it,en:stop.en}),fin?H(MkDone,e.done):null)}
function IeTap({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),hollow=ro.useMemo(function(){return MkShuffle(Array.from({length:e.spots},function(_,i){return i}),e.id)[0]},[e.id]),
[tapped,setTapped]=ro.useState(was?[hollow]:[]),[st,setSt]=ro.useState(was?e.steps.length:0),[msg,setMsg]=ro.useState(null),found=tapped.includes(hollow),fin=found&&st>=e.steps.length;
var tap=function(i){if(found)return;IeTok(i===hollow);var m=i===hollow?e.empty:e.full;setMsg(m);MkSay(m.it);setTapped(tapped.includes(i)?tapped:tapped.concat([i]))};
var step=function(){var k=st+1;setSt(k);var s=e.steps[k-1];setMsg({it:s.it,en:s.en});MkSay(s.it);if(k>=e.steps.length&&!was)a(e.id,tapped.length<=3)};
return H("section",{className:"ix ie-tap"},IgKick("Toc toc"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-branch"},Array.from({length:e.spots},function(_,i){var t=tapped.includes(i),h=i===hollow;return H("button",{key:i,className:"ie-knock"+(t?(h?" hollow":" solid"):""),style:{left:(8+i*(84/(e.spots-1)))+"%"},disabled:found,"aria-label":"Knock "+(i+1)+(t?(h?": hollow":": solid"):""),onClick:function(){tap(i)}},t?(h?(st>=2?"🐛":st>=1?"🕳️":"!"):"·"):"✊")})),
msg?H(ze,{as:"p",className:"small",it:msg.it,en:msg.en}):H("p",{className:"small muted"},"✊ toc toc"),
found&&st<e.steps.length?H("button",{className:"btn sm",onClick:step},e.steps[st].btn.it):null,fin?H(MkDone,e.done):null)}
function IeScale({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[h,setH]=ro.useState(was?e.target:0),[o,setO]=ro.useState(0),[ok,setOk]=ro.useState(was),
tot=h+o*e.ostrich,diff=tot-e.target,bal=Math.abs(diff)<=e.tol,ang=bal?0:Math.max(-14,Math.min(14,-diff/e.target*24));
var upd=function(nh,no){setH(nh);setO(no);var t=nh+no*e.ostrich;if(Math.abs(t-e.target)<=e.tol){var parts=[];if(nh)parts.push(IeNum(nh)+" "+(nh===1?e.hen.one:e.hen.it));if(no)parts.push(IeNum(no)+" "+(no===1?e.ost.one:e.ost.it));MkSay(parts.join(" e "));if(!ok){setOk(!0);if(!was)a(e.id,!0)}}};
var line=[];if(h)line.push(IeNum(h)+" "+(h===1?e.hen.one:e.hen.it));if(o)line.push(IeNum(o)+" "+(o===1?e.ost.one:e.ost.it));
return H("section",{className:"ix ie-scale"},IgKick("La bilancia"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 300 190",className:"ie-scale-svg",role:"img","aria-label":"A balance: one giant egg against many small eggs"},
H("rect",{x:144,y:40,width:12,height:136,rx:4,fill:"#8a7356"}),H("rect",{x:110,y:172,width:80,height:10,rx:4,fill:"#6e5a43"}),
H("g",{transform:"rotate("+ang+" 150 40)",className:"ie-beam"},H("rect",{x:30,y:36,width:240,height:8,rx:4,fill:"#6e5a43"}),H("circle",{cx:150,cy:40,r:6,fill:"#4a3a2a"}),
H("line",{x1:40,y1:40,x2:24,y2:122,stroke:"#6e5a43",strokeWidth:1.5}),H("line",{x1:76,y1:40,x2:92,y2:122,stroke:"#6e5a43",strokeWidth:1.5}),
H("line",{x1:224,y1:40,x2:208,y2:122,stroke:"#6e5a43",strokeWidth:1.5}),H("line",{x1:260,y1:40,x2:276,y2:122,stroke:"#6e5a43",strokeWidth:1.5}),
H("path",{d:"M18 122 L98 122 L88 134 L28 134 Z",fill:"#c9b98a"}),H("path",{d:"M202 122 L282 122 L272 134 L212 134 Z",fill:"#c9b98a"}),
H("ellipse",{cx:58,cy:96,rx:21,ry:26,fill:"#efe6d0",stroke:"#b9a77a",strokeWidth:2}),
Array.from({length:Math.min(15,Math.ceil(h/10))},function(_,i){return H("ellipse",{key:"h"+i,cx:214+(i%5)*14,cy:115-Math.floor(i/5)*12,rx:5,ry:6.5,fill:"#f6efe1",stroke:"#c2ae80"})}),
Array.from({length:Math.min(9,o)},function(_,i){return H("ellipse",{key:"o"+i,cx:220+(i%3)*22,cy:110-Math.floor(i/3)*20,rx:9,ry:11,fill:"#e9e2cf",stroke:"#a8976b"})}))),
H("p",{className:"serif ie-big"},line.length?line.join(" + "):"—"),
H("div",{className:"lvx-chips"},H("button",{className:"lvx-chip",onClick:function(){upd(h+10,o)}},H("span",{className:"serif"},e.btns.hen.it),H("small",null,e.btns.hen.en)),
H("button",{className:"lvx-chip",onClick:function(){upd(h,o+1)}},H("span",{className:"serif"},e.btns.ost.it),H("small",null,e.btns.ost.en)),
diff>e.tol?H("button",{className:"lvx-chip",onClick:function(){h>=10?upd(h-10,o):upd(h,Math.max(0,o-1))}},H("span",{className:"serif"},e.btns.less.it),H("small",null,e.btns.less.en)):null,
H("button",{className:"lvx-chip",onClick:function(){setH(0);setO(0)}},H("span",{className:"serif"},e.btns.reset.it),H("small",null,e.btns.reset.en))),
tot===0?null:bal?null:H(ze,{as:"p",className:"small",it:diff<0?e.low.it:e.high.it,en:diff<0?e.low.en:e.high.en}),ok?H(MkDone,e.done):null)}
function IeJobs({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[hired,setHired]=ro.useState(was?Object.fromEntries(e.ads.map(function(x){return[x.id,x.answer]})):{}),[sel,setSel]=ro.useState(null),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),[last,setLast]=ro.useState(null),
open=e.ads.filter(function(x){return!hired[x.id]}),cur=sel&&!hired[sel]?e.ads.find(function(x){return x.id===sel}):open[0],fin=open.length===0,lx=last?e.ads.find(function(x){return x.id===last}):null,bird=function(id){return e.birds.find(function(b){return b.id===id})};
var hire=function(b){if(!cur)return;if(b.id===cur.answer){var h=Object.assign({},hired);h[cur.id]=b.id;setHired(h);setLast(cur.id);setWrong(null);setSel(null);MkSay(cur.say.it);if(Object.keys(h).length===e.ads.length&&!was)a(e.id,bad===0)}else{setWrong(b.id);setBad(bad+1)}};
return H("section",{className:"ix ie-jobs"},IgKick("Annunci di lavoro"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"ie-board"},e.ads.map(function(x){var h=hired[x.id],on=cur&&cur.id===x.id;return H("button",{key:x.id,className:"ie-ad"+(h?" taken":"")+(on?" on":""),disabled:!!h,onClick:function(){setSel(x.id);setWrong(null)}},
H("span",{className:"ie-ad-h"},e.head.it),H("span",{className:"serif ie-ad-t"},x.it),H("span",{className:"ie-gone small"},H("s",null,x.pic+" "+x.gone.it)," ",e.missing.it),
h?H("span",{className:"ie-stamp"},e.stamp.it+" "+bird(h).it):null)})),
cur?H("div",{className:"ie-card"},H(ze,{as:"p",className:"small",it:e.head.it+" "+cur.it,en:e.head.en+": "+cur.en}),H("div",{className:"lvx-chips",role:"group","aria-label":"Birds"},e.birds.map(function(b){var used=Object.values(hired).includes(b.id);return H("button",{key:b.id,className:"lvx-chip"+(wrong===b.id?" wrong":"")+(used?" right":""),disabled:used,onClick:function(){hire(b)}},H("span",{className:"serif"},b.it),H("small",null,b.en))}))):null,
lx?H(ze,{as:"p",className:"small",it:lx.say.it,en:lx.say.en}):null,wrong&&!fin?H("p",{className:"small muted",role:"status"},e.wrong.it):null,fin?H(MkDone,e.done):null)}
function IeEgg({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[v,setV]=ro.useState(was?e.real:e.start),[chk,setChk]=ro.useState(was),[guess,setGuess]=ro.useState(null),
sc=function(p){return Math.sqrt(p/e.real)},s=sc(chk?e.real:v),fb=guess===null?null:Math.abs(guess-e.real)<=3?e.close:guess<e.real?e.bigger:e.smaller;
var check=function(){setGuess(v);setChk(!0);MkSay(e.reveal.it);if(!was)a(e.id,Math.abs(v-e.real)<=5)};
return H("section",{className:"ix ie-egg"},IgKick("L'uovo del kiwi"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 240 160",className:"ie-egg-svg",role:"img","aria-label":"A kiwi with an egg inside it"},
H("path",{d:"M196 70 Q214 96 222 138",fill:"none",stroke:"#c7a878",strokeWidth:4,strokeLinecap:"round"}),
H("ellipse",{cx:110,cy:82,rx:78,ry:58,fill:"#8a6a45"}),H("circle",{cx:180,cy:62,r:24,fill:"#7a5c3b"}),H("circle",{cx:190,cy:56,r:2.6,fill:"#1f1a15"}),
H("rect",{x:84,y:132,width:8,height:22,rx:3,fill:"#c7a878"}),H("rect",{x:126,y:132,width:8,height:22,rx:3,fill:"#c7a878"}),
H("ellipse",{cx:110,cy:86,rx:42*s,ry:31*s,fill:"#f6efe1",stroke:"#d8c9a6",strokeWidth:2,className:"ie-egg-in"+(chk?" real":"")})),
!chk?H("div",null,H("input",{type:"range",min:e.min,max:e.max,step:1,value:v,"aria-label":e.label.en,className:"ig-range",onChange:function(x){setV(+x.target.value)}}),
H("p",{className:"serif ie-big"},IeNum(v)+" per cento ",H("small",{className:"muted"},e.label.it)),H("button",{className:"btn sm",onClick:check},e.check.it)):null,
chk&&fb?H(ze,{as:"p",className:"small",it:fb.it,en:fb.en}):null,
chk?H("div",{className:"ie-bars"},e.bars.map(function(b,i){return H("div",{key:i,className:"ie-barrow"},H("span",{className:"small"},b.it),H("span",{className:"ie-bar"},H("span",{className:"ie-bar-in",style:{width:(b.v/e.max*100)+"%"}})))}),
guess!==null?H("div",{className:"ie-barrow"},H("span",{className:"small"},"tu"),H("span",{className:"ie-bar"},H("span",{className:"ie-bar-in you",style:{width:(guess/e.max*100)+"%"}}))):null):null,
chk?H(ze,{as:"p",className:"serif",it:e.reveal.it,en:e.reveal.en}):null,chk?H(MkDone,e.done):null)}
function IeCount({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[n,setN]=ro.useState(was?e.years.length:0),[wrong,setWrong]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=n>=e.years.length,cur=n>0?e.years[n-1]:null,prevDots=n>1?Math.round(e.years[n-2].n/e.per):0,dots=cur?Math.round(cur.n/e.per):0,
order=ro.useMemo(function(){return MkShuffle(e.years.map(function(_,i){return i}),e.id)},[e.id]);
var tap=function(i){if(i!==n){setWrong(i);setBad(bad+1);return}setWrong(null);var y=e.years[i];MkSay(y.y+": "+IeNum(y.n)+" kākāpō");var k=n+1;setN(k);if(k>=e.years.length&&!was)a(e.id,bad===0)};
return H("section",{className:"ix ie-count"},IgKick("Conta i kākāpō"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Years"},order.map(function(i){var y=e.years[i],done=i<n;return H("button",{key:i,className:"lvx-chip"+(done?" right":"")+(wrong===i?" wrong":""),disabled:done,onClick:function(){tap(i)}},H("span",{className:"serif"},String(y.y)),H("small",null,done?String(y.n):"?"))})),
H("div",{className:"ie-dots","aria-hidden":!0},Array.from({length:dots},function(_,i){return H("span",{key:i,className:"ie-dot"+(i>=prevDots?" new":""),style:{animationDelay:(i>=prevDots?(i-prevDots)*18:0)+"ms"}})})),
H("p",{className:"small muted"},e.dot.it),
cur?H("p",{className:"serif ie-big"},cur.y+": "+IeNum(cur.n)," ",H("small",{className:"muted"},"("+cur.n+")")):null,
cur?H(ze,{as:"p",className:"small",it:cur.it,en:cur.en}):null,wrong!==null&&!fin?H("p",{className:"small muted",role:"status"},e.wrong.it):null,fin?H(MkDone,e.done):null)}
function IeFig({x:x,h:h,fill:f,arms:k}){var H=ro.createElement,u=h/170,head=11*u,top=200-h;return H("g",null,H("circle",{cx:x,cy:top+head,r:head,fill:f}),H("rect",{x:x-13*u,y:top+head*2+2*u,width:26*u,height:h*.36,rx:9*u,fill:f}),
H("rect",{x:x-11*u,y:top+head*2+h*.36,width:9*u,height:h*.47,rx:4*u,fill:f}),H("rect",{x:x+2*u,y:top+head*2+h*.36,width:9*u,height:h*.47,rx:4*u,fill:f}),
H("rect",{x:x-20*u,y:top+head*2+4*u,width:6*u,height:h*(k||.36),rx:3*u,fill:f}),H("rect",{x:x+14*u,y:top+head*2+4*u,width:6*u,height:h*(k||.36),rx:3*u,fill:f}))}
function IeHeight({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[h,setH]=ro.useState(e.start),[moved,setMoved]=ro.useState(was),r=e.her/h,lv=e.levels.find(function(l){return r<l.max}),cm=function(c){return c>=100?"un metro e "+IeNum(c-100):IeNum(c)+" centimetri"};
var move=function(v){setH(v);if(!moved){setMoved(!0);if(!was)a(e.id,!0)}};
return H("section",{className:"ix ie-height"},IgKick("Mettiti accanto"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 240 214",className:"ie-height-svg",role:"img","aria-label":"Two silhouettes side by side: you and the woman of Liang Bua"},
[50,100,150,200].map(function(c){return H("g",{key:c},H("line",{x1:18,x2:232,y1:200-c*.92,y2:200-c*.92,stroke:"#e2d7c4",strokeDasharray:"3 4"}),H("text",{x:2,y:204-c*.92,fontSize:8,fill:"#7a6d60",fontFamily:"Inter,sans-serif"},c))}),
H("line",{x1:10,x2:232,y1:200,y2:200,stroke:"#a89b6c",strokeWidth:2}),
H(IeFig,{x:80,h:h*.92,fill:"#7d8fa6"}),H(IeFig,{x:165,h:e.her*.92,fill:"#b4532a",arms:.42}),
H("text",{x:80,y:212,fontSize:10,textAnchor:"middle",fill:"#4a4037",fontFamily:"Inter,sans-serif"},e.you.it),H("text",{x:165,y:212,fontSize:10,textAnchor:"middle",fill:"#4a4037",fontFamily:"Inter,sans-serif"},e.she.it)),
H("input",{type:"range",min:e.min,max:e.max,step:1,value:h,"aria-label":"Your height in centimetres",className:"ig-range",onChange:function(v){move(+v.target.value)}}),
H("p",{className:"serif ie-big"},e.you.it+": "+cm(h)+" · "+e.she.it+": "+cm(e.her)),
moved&&lv?H(ze,{as:"p",className:"small",it:lv.it,en:lv.en}):null,moved?H(MkDone,e.done):null)}
function IeLayers({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[st,setSt]=ro.useState(was?e.steps.length:0),[ans,setAns]=ro.useState(was?0:null),fin=st>=e.steps.length,cur=st>0?e.steps[st-1]:null,needQ=cur&&cur.q&&ans===null,cut=st>=2,
lab=st<=2?e.dates[0]:e.dates[1];
var next=function(){var k=st+1;setSt(k);MkSay(e.steps[k-1].it);if(k>=e.steps.length&&!was)a(e.id,ans===null||e.steps[0].q.options[ans].ok===!0)};
var L=["#9a7b55","#b08d62","#c2a273","#a98d64","#8e7552"];
return H("section",{className:"ix ie-layers"},IgKick("Leggi la grotta"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 300 180",className:"ie-layers-svg",role:"img","aria-label":"A cross-section of the cave floor with layers of earth"},
H("path",{d:"M0 0 L300 0 L300 26 Q220 8 150 18 Q70 28 0 14 Z",fill:"#6b6259"}),
L.map(function(c,i){return H("rect",{key:i,x:0,y:40+i*26,width:300,height:26,fill:c})}),
cut?H("path",{d:"M150 40 Q168 120 214 132 Q262 118 286 40 Z",fill:"#d9c49a",stroke:"#8e7552",strokeDasharray:"4 3",className:"ie-fill"}):null,
cut?H("text",{x:186,y:86,fontSize:9,fill:"#4a4037",fontFamily:"Inter,sans-serif"},e.labels.young.it):null,
H("text",{x:8,y:156,fontSize:9,fill:"#f6efe1",fontFamily:"Inter,sans-serif"},e.labels.old.it),
H("text",{x:92,y:122,fontSize:18},"🦴"),H("text",{x:58,y:100,fontSize:14},"🪨"),
H("rect",{x:66,y:136,width:112,height:22,rx:6,fill:"#fffcf6",stroke:"#b4532a"}),H("text",{x:122,y:151,fontSize:11,textAnchor:"middle",fill:"#b4532a",fontFamily:"Inter,sans-serif",fontWeight:700},lab),
st>=3?H("g",null,H("rect",{x:6,y:44,width:88,height:20,rx:6,fill:"#fffcf6",stroke:"#5d6b38"}),H("text",{x:50,y:58,fontSize:9,textAnchor:"middle",fill:"#5d6b38",fontFamily:"Inter,sans-serif",fontWeight:700},"🪨 "+e.dates[2])):null,
st>=4?H("g",null,H("rect",{x:196,y:150,width:100,height:24,rx:6,fill:"#5d6b38"}),H("text",{x:246,y:166,fontSize:9,textAnchor:"middle",fill:"#fff",fontFamily:"Inter,sans-serif",fontWeight:700},"Mata Menge: "+e.dates[3])):null),
cur?H(ze,{as:"p",className:"serif",it:cur.it,en:cur.en}):null,
needQ?H("div",{className:"ie-card"},H(ze,{as:"p",className:"small",it:cur.q.it,en:cur.q.en}),H("div",{className:"lvx-chips"},cur.q.options.map(function(o,i){return H("button",{key:i,className:"lvx-chip",onClick:function(){setAns(i);MkSay(cur.q.why.it)}},H("span",{className:"serif"},o.it),H("small",null,o.en))}))):null,
cur&&cur.q&&ans!==null?H(ze,{as:"p",className:"small",it:(cur.q.options[ans].ok?"✓ ":"✗ ")+cur.q.why.it,en:cur.q.why.en}):null,
!fin&&!needQ?H("button",{className:"btn sm",onClick:next},e.steps[st].btn.it):null,fin?H(MkDone,e.done):null)}
function IeRule({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),was=d.has(e.id),[pred,setPred]=ro.useState(was?Object.fromEntries(e.animals.map(function(x){return[x.id,x.ans]})):{}),[t,setT]=ro.useState(was?100:0),
all=e.animals.every(function(x){return pred[x.id]}),fin=all&&t>=100,score=e.animals.filter(function(x){return pred[x.id]===x.ans}).length,ch=function(id){return e.choices.find(function(c){return c.id===id})};
var slide=function(v){setT(v);if(v>=100&&t<100){MkSay(e.done.it);if(!was)a(e.id,score>=Math.ceil(e.animals.length/2))}};
return H("section",{className:"ix ie-rule"},IgKick("La regola delle isole"),H(ze,{it:e.prompt,en:e.en}),
H("ul",{className:"ie-rule-list"},e.animals.map(function(x){var p=pred[x.id],sz=1+(x.f-1)*t/100;return H("li",{key:x.id,className:"ie-rule-row"+(fin?(p===x.ans?" ok":" no"):"")},
H("span",{className:"ie-rule-pic","aria-hidden":!0},H("span",{style:{transform:"scale("+sz+")"}},x.pic)),
H("div",{className:"ie-rule-main"},H("p",{className:"serif"},x.it," ",H("small",{className:"muted"},x.en)),
!fin?H("div",{className:"lvx-chips",role:"group","aria-label":"Prediction"},e.choices.map(function(c){return H("button",{key:c.id,className:"lvx-chip ie-mini"+(p===c.id?" on":""),disabled:t>0,onClick:function(){var q=Object.assign({},pred);q[x.id]=c.id;setPred(q)}},H("span",{className:"serif"},c.it))})):
H(ze,{as:"p",className:"small",it:(p===x.ans?"✓ ":"✗ ")+x.say.it,en:x.say.en})))})),
H("div",{className:"ie-rule-slider"+(all?"":" off")},H("input",{type:"range",min:0,max:100,step:1,value:t,disabled:!all,"aria-label":e.slider.en,className:"ig-range",onChange:function(v){slide(+v.target.value)}}),H("p",{className:"small muted"},"⏳ "+e.slider.it)),
fin?H("p",{className:"small"},H("b",null,score+"/"+e.animals.length)," ",score===e.animals.length?"Perfetto!":score>=e.animals.length/2?"Bene!":"Ora lo sai!"):null,fin?H(MkDone,e.done):null)}
var ClAnn_,ClAnn=()=>ClAnn_||(ClAnn_=Object.fromEntries(LLAPP.dictionary.PINA_.trim().split(`
`).map(function(e){return e.split("|")}).map(function(r){var e=r[0];return[e,{lemma:r[1]==="="?e.replace(/@.*$/,""):r[1],en:r[2],pos:r[3],infl:r[4]||void 0,role:r[5]||void 0}]})));
var PINB_={"id": "pinocchio", "title": "Le avventure di Pinocchio", "sub": "Storia di un burattino", "titleEn": "The Adventures of Pinocchio", "toc": [["I", "Come andò che Maestro Ciliegia, falegname trovò un pezzo di legno che piangeva e rideva come un bambino.", "How it happened that Master Cherry, a carpenter, found a piece of wood that cried and laughed like a child."], ["II"], ["III"], ["IV"], ["V"], ["VI"], ["VII"], ["VIII"], ["IX"], ["X"], ["XI"], ["XII"], ["XIII"], ["XIV"], ["XV"], ["XVI"], ["XVII"], ["XVIII"], ["XIX"], ["XX"], ["XXI"], ["XXII"], ["XXIII"], ["XXIV"], ["XXV"], ["XXVI"], ["XXVII"], ["XXVIII"], ["XXIX"], ["XXX"], ["XXXI"], ["XXXII"], ["XXXIII"], ["XXXIV"], ["XXXV"], ["XXXVI"]], "author": "Carlo Collodi", "year": 1883, "blurb": "A carpenter, a talking log and a puppet who can't stop getting into trouble.", "cover": {"src": "images/pinocchio-cover.avif", "alt": "Cover of a 1902 edition of Pinocchio: the wooden puppet in a pointed hat, with a fox and a cat peering over the title and a cricket at his feet", "credit": "Carlo Chiostri, 1902 · Public domain, via Wikimedia Commons"}, "level": "B1", "chapters": [{"n": 1, "title": "Capitolo I", "summary": {"id": "c1p0s1", "it": "Come andò che Maestro Ciliegia, falegname trovò un pezzo di legno che piangeva e rideva come un bambino.", "en": "How it happened that Master Cherry, a carpenter, found a piece of wood that cried and laughed like a child."}, "pages": [[[{"id": "c1p1s1", "it": "— C'era una volta....", "en": "— Once upon a time there was…"}], [{"id": "c1p2s1", "it": "— Un re! — diranno subito i miei piccoli lettori.", "en": "— A king! — my little readers will say at once."}], [{"id": "c1p3s1", "it": "— No, ragazzi, avete sbagliato.", "en": "— No, children, you're wrong."}, {"id": "c1p3s2", "it": "C'era una volta un pezzo di legno.", "en": "Once upon a time there was a piece of wood."}], [{"id": "c1p4s1", "it": "Non era un legno di lusso, ma un semplice pezzo da catasta, di quelli che d'inverno si mettono nelle stufe e nei caminetti per accendere il fuoco e per riscaldare le stanze.", "en": "It wasn't fancy wood, just a plain piece from the woodpile, the kind you put in stoves and fireplaces in winter to light the fire and warm the rooms."}], [{"id": "c1p5s1", "it": "Non so come andasse, ma il fatto gli è che un bel giorno questo pezzo di legno capitò nella bottega di un vecchio falegname, il quale aveva nome mastr'Antonio, se non che tutti lo chiamavano maestro Ciliegia, per via della punta del suo naso, che era sempre lustra e paonazza, come una ciliegia matura.", "en": "I don't know how it happened, but the fact is that one fine day this piece of wood turned up in the workshop of an old carpenter whose name was Master Antonio, except that everyone called him Master Cherry, because of the tip of his nose, which was always shiny and purplish-red, like a ripe cherry."}]], [[{"id": "c1p6s1", "it": "Appena maestro Ciliegia ebbe visto quel pezzo di legno, si rallegrò tutto; e dandosi una fregatina di mani per la contentezza, borbottò a mezza voce:", "en": "As soon as Master Cherry saw that piece of wood, he cheered right up; and rubbing his hands together with delight, he muttered under his breath:"}], [{"id": "c1p7s1", "it": "— Questo legno è capitato a tempo; voglio servirmene per fare una gamba di tavolino. —", "en": "— This wood has turned up just in time; I'll use it to make a leg for a little table. —"}], [{"id": "c1p8s1", "it": "Detto fatto, prese subito l'ascia arrotata per cominciare a levargli la scorza e a digrossarlo; ma quando fu lì per lasciare andare la prima asciata, rimase col braccio sospeso in aria, perchè sentì una vocina sottile sottile, che disse raccomandandosi:", "en": "No sooner said than done: he grabbed his sharpened axe to start stripping off the bark and rough-shaping it; but just as he was about to bring down the first blow, he froze with his arm in the air, because he heard a tiny, thin little voice, which said pleadingly:"}], [{"id": "c1p9s1", "it": "— Non mi picchiar tanto forte! —", "en": "— Don't hit me so hard! —"}], [{"id": "c1p10s1", "it": "Figuratevi come rimase quel buon vecchio di maestro Ciliegia!", "en": "Just imagine how good old Master Cherry felt!"}]], [[{"id": "c1p11s1", "it": "Girò gli occhi smarriti intorno alla stanza per vedere di dove mai poteva essere uscita quella vocina, e non vide nessuno!", "en": "He turned his bewildered eyes around the room to see where on earth that little voice could have come from, and he saw no one!"}, {"id": "c1p11s2", "it": "Guardò sotto il banco, e nessuno: guardò dentro un armadio che stava sempre chiuso, e nessuno; guardò nel corbello dei trucioli e della segatura, e nessuno; aprì l'uscio di bottega per dare un'occhiata anche sulla strada, e nessuno.", "en": "He looked under the workbench, and no one: he looked inside a cupboard that was always kept shut, and no one; he looked in the basket of wood shavings and sawdust, and no one; he opened the workshop door to take a look out in the street too, and no one."}, {"id": "c1p11s3", "it": "O dunque?...", "en": "So then?…"}], [{"id": "c1p12s1", "it": "— Ho capito; — disse allora ridendo e grattandosi la parrucca — si vede che quella vocina me la son figurata io.", "en": "— I see; — he said then, laughing and scratching his wig — I must have imagined that little voice."}, {"id": "c1p12s2", "it": "Rimettiamoci a lavorare. —", "en": "Let's get back to work. —"}], [{"id": "c1p13s1", "it": "E ripresa l'ascia in mano, tirò giù un solennissimo colpo sul pezzo di legno.", "en": "And taking the axe in his hand again, he brought down a tremendous blow on the piece of wood."}], [{"id": "c1p14s1", "it": "— Ohi! tu m'hai fatto male! — gridò rammaricandosi la solita vocina.", "en": "— Ouch! You've hurt me! — cried the same little voice, complaining."}]], [[{"id": "c1p15s1", "it": "Questa volta maestro Ciliegia restò di stucco, cogli occhi fuori del capo per la paura, colla bocca spalancata e colla lingua giù ciondoloni fino al mento, come un mascherone da fontana.", "en": "This time Master Cherry was struck dumb, with his eyes popping out of his head with fright, his mouth wide open and his tongue dangling down to his chin, like the stone face on a fountain."}], [{"id": "c1p16s1", "it": "Appena riebbe l'uso della parola, cominciò a dire tremando e balbettando dallo spavento:", "en": "As soon as he could speak again, he began to say, trembling and stammering with fear:"}], [{"id": "c1p17s1", "it": "— Ma di dove sarà uscita questa vocina che ha detto ohi?...", "en": "— But where can this little voice that said ouch have come from?…"}, {"id": "c1p17s2", "it": "Eppure qui non c'è anima viva.", "en": "And yet there isn't a living soul here."}, {"id": "c1p17s3", "it": "Che sia per caso questo pezzo di legno che abbia imparato a piangere e a lamentarsi come un bambino?", "en": "Could it be that this piece of wood has learnt to cry and complain like a child?"}, {"id": "c1p17s4", "it": "Io non lo posso credere.", "en": "I can't believe it."}, {"id": "c1p17s5", "it": "Questo legno eccolo qui; è un pezzo di legno da caminetto, come tutti gli altri, e a buttarlo sul fuoco, c'è da far bollire una pentola di fagioli....", "en": "Here's this wood, look; it's a piece of firewood, like all the rest, and if you throw it on the fire, it's enough to boil a pot of beans…."}, {"id": "c1p17s6", "it": "O dunque?", "en": "So then?"}, {"id": "c1p17s7", "it": "Che ci sia nascosto dentro qualcuno?", "en": "Could someone be hiding inside it?"}, {"id": "c1p17s8", "it": "Se c'è nascosto qualcuno, tanto peggio per lui.", "en": "If someone is hiding in there, so much the worse for him."}, {"id": "c1p17s9", "it": "Ora l'accomodo io! —", "en": "I'll sort him out now! —"}]], [[{"id": "c1p18s1", "it": "E così dicendo, agguantò con tutt'e due le mani quel povero pezzo di legno, e si pose a sbatacchiarlo senza carità contro le pareti della stanza.", "en": "And with that, he grabbed that poor piece of wood with both hands and started banging it mercilessly against the walls of the room."}], [{"id": "c1p19s1", "it": "Poi si messe in ascolto, per sentire se c'era qualche vocina che si lamentasse.", "en": "Then he stopped to listen, to hear if some little voice was complaining."}, {"id": "c1p19s2", "it": "Aspettò due minuti, e nulla; cinque minuti, e nulla; dieci minuti, e nulla!", "en": "He waited two minutes, and nothing; five minutes, and nothing; ten minutes, and nothing!"}], [{"id": "c1p20s1", "it": "— Ho capito — disse allora sforzandosi di ridere e arruffandosi la parrucca — si vede che quella vocina che ha detto ohi, me la son figurata io!", "en": "— I see — he said then, forcing himself to laugh and ruffling his wig — I must have imagined that little voice that said ouch!"}, {"id": "c1p20s2", "it": "Rimettiamoci a lavorare. —", "en": "Let's get back to work. —"}], [{"id": "c1p21s1", "it": "E perchè gli era entrato addosso una gran paura, si provò a canterellare per farsi un po' di coraggio.", "en": "And because a great fear had come over him, he tried humming a tune to give himself a bit of courage."}]], [[{"id": "c1p22s1", "it": "Intanto, posata da una parte l'ascia, prese in mano la pialla, per piallare e tirare a pulimento il pezzo di legno; ma nel mentre che lo piallava in su e in giù, sentì la solita vocina che gli disse ridendo:", "en": "Meanwhile, putting the axe to one side, he picked up the plane to plane the piece of wood smooth; but while he was planing it up and down, he heard the same little voice, which said to him, laughing:"}], [{"id": "c1p23s1", "it": "— Smetti! tu mi fai il pizzicorino sul corpo! —", "en": "— Stop it! You're tickling me all over! —"}], [{"id": "c1p24s1", "it": "Questa volta il povero maestro Ciliegia cadde giù come fulminato.", "en": "This time poor Master Cherry fell down as if struck by lightning."}, {"id": "c1p24s2", "it": "Quando riaprì gli occhi, si trovò seduto per terra.", "en": "When he opened his eyes again, he found himself sitting on the floor."}], [{"id": "c1p25s1", "it": "Il suo viso pareva trasfigurito, e perfino la punta del naso, di paonazza come era quasi sempre, gli era diventata turchina dalla gran paura.", "en": "His face looked transformed, and even the tip of his nose, instead of purplish-red as it nearly always was, had turned blue with terror."}]]], "roman": "I"}], "next": "Capitolo II"};var ClBooks={pinocchio:Object.defineProperty(PINB_,"annotations",{enumerable:!0,get:()=>LLAPP.dictionary?ClAnn():{}})};
function ClPagesOf(b){var out=[{kind:"cover"}];b.chapters.forEach(function(c){c.pages.forEach(function(p,i){out.push({kind:"text",ch:c,first:i===0,last:i===c.pages.length-1,paras:p})})});return out}
function ClStore(id,v){try{if(v===void 0){var n=parseInt(localStorage.getItem("linguaviva:classics:"+id)||"0",10);return isNaN(n)?0:n}localStorage.setItem("linguaviva:classics:"+id,String(v))}catch(x){return 0}}
function ClReduce(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(x){return!1}}
var ClMode={showEn:!1,highlight:!1,rate:.9};
function ClPara({sentences:e,side:a}){var H=ro.createElement;return a?H("div",{className:"rx-book"},H("div",{className:"rx-book-it"},H(Al,{sentences:e,mode:ClMode})),H("div",{className:"rx-book-en",lang:"en"},H("p",null,e.map(function(s){return s.en}).join(" ")))):H(Al,{sentences:e,mode:ClMode})}
function ClPage({b:b,p:p,side:side,n:n}){var H=ro.createElement;
if(p.kind==="cover")return H("div",{className:"cl-cover"},H("img",{src:b.cover.src,alt:b.cover.alt}));
var head=p.first?(side?H("div",{className:"rx-book cl-ch"},H("div",{className:"rx-book-it"},H("p",{className:"cl-ch-n"},p.ch.title),H("div",{className:"cl-ch-sum"},H(Al,{sentences:[p.ch.summary],mode:ClMode}))),H("div",{className:"rx-book-en",lang:"en"},H("p",{className:"cl-ch-n"},"Chapter "+p.ch.roman),H("p",{className:"cl-ch-sum-en"},p.ch.summary.en))):H("header",{className:"cl-ch"},H("p",{className:"cl-ch-n"},p.ch.title),H("div",{className:"cl-ch-sum"},H(Al,{sentences:[p.ch.summary],mode:ClMode})))):null;
return H("div",{className:"cl-text",lang:"it"},
H("div",{className:"cl-run","aria-hidden":!0},H("span",null,b.title),side?H("span",{lang:"en"},b.titleEn):null),
H("div",{className:"cl-body"},head,
p.paras.map(function(pa){return H(ClPara,{key:pa[0].id,sentences:pa,side:side})}),
p.last?H("div",{className:"cl-end"},H("p",{className:"cl-orn","aria-hidden":!0},"❦"),H("p",{className:"serif"},"Fine del capitolo "+p.ch.roman),b.next?H("p",{className:"small muted",lang:"en"},b.next+": coming soon"):null):null),
H("div",{className:"cl-run cl-folio","aria-hidden":!0},H("span",null,side?2*n-1:n),side?H("span",null,2*n):null))}
function ClReader({params:e}){var H=ro.createElement,b=ClBooks[e.bookId];b||Xs();
var pages=ro.useMemo(function(){return ClPagesOf(b)},[b]),
st=ro.useState(function(){var n=ClStore(b.id);return n>=0&&n<pages.length?n:0}),pg=st[0],setPg=st[1],
fs=ro.useState(null),flip=fs[0],setFlip=fs[1],
ss=ro.useState(!1),side=ss[0],setSide=ss[1],
ts=ro.useState(!1),toc=ts[0],setToc=ts[1],rs=ro.useState(null),ret=rs[0],setRet=rs[1],tocBtn=ro.useRef(null),
top=ro.useRef(null),touch=ro.useRef(null),
ctx=ro.useMemo(function(){return{journey:{annotations:b.annotations,phrases:[],lessonKey:"classics/"+b.id,level:"B1",sources:[]},result:function(){},done:new Set,missed:new Set,image:function(){},sentence:function(){}}},[b.id]);
function go(to,jump){if(to<0||to>=pages.length||to===pg)return;var rm=ClReduce();setRet(jump?{from:pg}:null);
if(!rm)setFlip({from:pg,to:to,dir:to>pg?"next":"prev",k:Date.now()});
setPg(to);ClStore(b.id,to);
var el=top.current;if(el){var r=el.getBoundingClientRect();if(r.top<0)window.scrollTo({top:window.scrollY+r.top-72,behavior:rm?"auto":"smooth"})}}
ro.useEffect(function(){function k(ev){var t=ev.target&&ev.target.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||ev.metaKey||ev.ctrlKey||ev.altKey)return;if(document.querySelector(".wpop-head,[role=dialog]"))return;if(ev.key==="ArrowRight")go(pg+1);else if(ev.key==="ArrowLeft")go(pg-1)}window.addEventListener("keydown",k);return function(){window.removeEventListener("keydown",k)}});
ro.useEffect(function(){if(!flip)return;var t=setTimeout(function(){setFlip(null)},780);return function(){clearTimeout(t)}},[flip&&flip.k]);
var under=flip&&flip.dir==="prev"?flip.from:pg,over=flip?(flip.dir==="next"?flip.from:flip.to):null,p=pages[pg],
spread=side&&p.kind==="text",
cls=function(i){return "cl-page "+(pages[i].kind==="cover"?"is-cover":"is-text")};
function inert(n){n&&n.setAttribute("inert","")}
return H(pn.Provider,{value:ctx},H("div",{className:"wrap cl-reader"+(spread?" spread":""),ref:top},
H("div",{className:"cl-bar"},H("nav",{className:"small muted crumbs","aria-label":"Breadcrumb"},H(ae,{href:"/topics/letteratura"},"Letteratura"),H("span",{className:"cl-crumb2"}," \xB7 Read the classics")),H("span",{className:"spacer"}),
ret?H("button",{className:"chip cl-ret",onClick:function(){go(ret.from)}},"\u21A9 Back to "+(ret.from===0?"the cover":"page "+ret.from)):null,
H("button",{className:"chip cl-toc-btn",ref:tocBtn,"aria-haspopup":"dialog","aria-expanded":toc,onClick:function(){setToc(!0)}},H(ClListIcon,null),H("span",{className:"cl-toc-lbl"},"Contents")),
p.kind==="text"?H("button",{className:"chip "+(side?"on":""),"aria-pressed":side,onClick:function(){setSide(!side)}},"EN"):null),
toc?H(ClToc,{b:b,pages:pages,pg:pg,onGo:function(i){setToc(!1);setTimeout(function(){go(i,!0)},ClReduce()?0:220)},onClose:function(){setToc(!1);setTimeout(function(){tocBtn.current&&tocBtn.current.focus()},0)}}):null,
H("div",{className:"cl-stage",onTouchStart:function(ev){var t=ev.touches[0];touch.current={x:t.clientX,y:t.clientY}},onTouchEnd:function(ev){var s=touch.current;touch.current=null;if(!s)return;var t=ev.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;if(Math.abs(dx)>70&&Math.abs(dy)<45){if(window.getSelection&&String(window.getSelection()))return;go(dx<0?pg+1:pg-1)}}},
H("article",{className:cls(under),key:"u"+under,"aria-live":"polite"},H(ClPage,{b:b,p:pages[under],side:side,n:under})),
flip?H("div",{className:cls(over)+" cl-flip cl-flip-"+flip.dir,key:"f"+flip.k,"aria-hidden":!0,ref:inert},H(ClPage,{b:b,p:pages[over],side:side,n:over}),H("span",{className:"cl-shade"})):null),
p.kind==="cover"?H("p",{className:"tiny muted cl-credit"},b.cover.credit):null,
H("nav",{className:"cl-nav","aria-label":"Pages"},
H("button",{className:"btn ghost",disabled:pg===0,onClick:function(){go(pg-1)}},"← Previous page"),
H("span",{className:"small muted cl-count"},p.kind==="cover"?"":p.ch.title),
H("button",{className:"btn",disabled:pg===pages.length-1,onClick:function(){go(pg+1)}},"Next page →"))))}
function ClShelf({ids:e}){var H=ro.createElement;return H("section",{className:"section",style:{paddingTop:8}},H("h2",null,"Read the classics"),
H("div",{className:"grid two"},e.map(function(id){var b=ClBooks[id],n=ClStore(id),tot=ClPagesOf(b).length-1,fin=n>=tot;
return H(ae,{key:id,href:"/classics/"+id,className:"card course-card"},
H("div",{className:"cover hue-gold photo"},H("img",{src:b.cover.src,alt:b.cover.alt,style:{objectPosition:"50% 30%"},loading:"lazy"}),
n>0?H("span",{className:"course-progress-tag "+(fin?"finished":"")},fin?"✓ Chapter 1 read":"Page "+n+" of "+tot,H("span",{className:"cpt-bar","aria-hidden":"true"},H("span",{style:{width:Math.round(n/tot*100)+"%"}}))):null),
H("div",{className:"body"},H("h3",{style:{marginBottom:2}},b.title),H("p",{className:"topic-en",style:{margin:0}},b.titleEn)))})))}
function ClListIcon(){var H=ro.createElement;return H("svg",{width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round"},H("path",{d:"M5.5 4h8M5.5 8h8M5.5 12h8"}),H("circle",{cx:2.4,cy:4,r:.9,fill:"currentColor",stroke:"none"}),H("circle",{cx:2.4,cy:8,r:.9,fill:"currentColor",stroke:"none"}),H("circle",{cx:2.4,cy:12,r:.9,fill:"currentColor",stroke:"none"}))}
function ClToc({b:b,pages:pages,pg:pg,onGo:onGo,onClose:onClose}){var H=ro.createElement,panel=ro.useRef(null),cs=ro.useState(!1),closing=cs[0],setClosing=cs[1];
function close(){if(closing)return;if(ClReduce())return onClose();setClosing(!0);setTimeout(onClose,200)}
ro.useEffect(function(){var el=panel.current,prev=document.body.style.overflow;document.body.style.overflow="hidden";var f=el&&el.querySelector("[aria-current=true]")||el&&el.querySelector("button");f&&f.focus({preventScroll:!0});
var cur=el&&el.querySelector(".cl-toc-row.cur");cur&&cur.scrollIntoView&&cur.scrollIntoView({block:"nearest"});
function k(ev){if(ev.key==="Escape"){ev.preventDefault();close()}else if(ev.key==="Tab"&&el){var q=el.querySelectorAll("button:not([disabled]),a[href]");if(!q.length)return;var a=q[0],z=q[q.length-1];if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}}}
document.addEventListener("keydown",k);return function(){document.removeEventListener("keydown",k);document.body.style.overflow=prev}},[]);
var p=pages[pg],cur=p.kind==="text"?p.ch:null,avail={};b.chapters.forEach(function(c){avail[c.roman]=c});
function first(c){for(var i=0;i<pages.length;i++)if(pages[i].kind==="text"&&pages[i].ch===c)return i;return 1}
var total=pages.length-1,pct=Math.round(Math.max(0,pg)/total*100);
return H("div",{className:"cl-toc-wrap"+(closing?" closing":"")},
H("div",{className:"cl-toc-back",onClick:close}),
H("div",{className:"cl-toc",role:"dialog","aria-modal":"true","aria-labelledby":"cl-toc-h",ref:panel},
H("div",{className:"cl-toc-top"},
H("img",{className:"cl-toc-thumb",src:b.cover.src,alt:""}),
H("div",{className:"cl-toc-meta"},H("p",{className:"cl-toc-title"},b.title),H("p",{className:"small muted",style:{margin:0}},b.author),
H("div",{className:"cl-toc-prog"},H("span",{className:"cl-toc-bar","aria-hidden":!0},H("span",{style:{width:pct+"%"}})),H("span",{className:"tiny muted"},pg===0?"Not started":pct+"% of "+(cur?cur.title.replace("Capitolo","chapter"):"chapter")))),
H("button",{className:"cl-toc-x","aria-label":"Close contents",onClick:close},"\u2715")),
H("h2",{id:"cl-toc-h",className:"cl-toc-h"},"Indice ",H("span",{className:"cl-toc-h-en",lang:"en"},"Contents")),
H("div",{className:"cl-toc-list"},
H("button",{className:"cl-toc-row"+(pg===0?" cur":""),"aria-current":pg===0?"true":void 0,onClick:function(){pg===0?close():onGo(0)}},H("span",{className:"cl-toc-n"}),H("span",{className:"cl-toc-t"},H("span",{className:"cl-toc-it"},"Copertina"),H("span",{className:"cl-toc-en",lang:"en"},"Cover"))),
b.toc.map(function(t){var c=avail[t[0]];if(!c)return null;var on=cur===c,fp=first(c),np=c.pages.length;
return H("button",{key:t[0],className:"cl-toc-row"+(on?" cur":""),"aria-current":on?"true":void 0,onClick:function(){pg===fp?close():onGo(fp)}},
H("span",{className:"cl-toc-n"},t[0]),
H("span",{className:"cl-toc-t"},H("span",{className:"cl-toc-it",lang:"it"},t[1]),H("span",{className:"cl-toc-en",lang:"en"},t[2]),
H("span",{className:"cl-toc-pg"},on?"Page "+(pg-fp+1)+" of "+np:np+" pages")))}),
H("p",{className:"cl-toc-soon-h"},"Coming soon"),
H("div",{className:"cl-toc-soon"},b.toc.filter(function(t){return!avail[t[0]]}).map(function(t){return H("span",{key:t[0],className:"cl-toc-lock","aria-label":"Chapter "+t[0]+", coming soon"},t[0])})))))}
function MkSay(t){try{xe(t,.9)}catch(e){}}
function MkShuffle(arr,seed){var a=arr.slice(),s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;for(var j=a.length-1;j>0;j--){s=(s*1103515245+12345)>>>0;var k=s%(j+1),t=a[j];a[j]=a[k];a[k]=t}return a}
function MkDone({it,en}){var H=ro.createElement;return H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:it,en:en}))}
function MkSeasons({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[seen,setSeen]=ro.useState(d.has(e.id)?e.seasons.map(function(s){return s.key}):[]),[cur,setCur]=ro.useState(null),all=seen.length===e.seasons.length,s=e.seasons.find(function(x){return x.key===cur});
return H("section",{className:"ix lvx-seasons"},H("p",{className:"ix-kicker"},"Le stagioni"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chips",role:"group","aria-label":"Seasons"},e.seasons.map(function(x){return H("button",{key:x.key,className:"lvx-chip"+(cur===x.key?" on":"")+(seen.includes(x.key)?" seen":""),onClick:function(){setCur(x.key);MkSay(x.it);var n=seen.includes(x.key)?seen:seen.concat([x.key]);setSeen(n);if(n.length===e.seasons.length&&!d.has(e.id))a(e.id,!0)}},H("span",{className:"lvx-pic","aria-hidden":!0},x.pic),H("span",{className:"serif"},x.it),H("small",null,x.en))})),
H("div",{className:"lvx-bottles","aria-hidden":!0},Array.from({length:10},function(_,i){return H("span",{key:i,className:"lvx-b"+(s&&i<s.n?" on":"")},"🥤")})),
s?H(ze,{as:"p",className:"small",it:s.say.it,en:s.say.en}):H("p",{className:"small muted"},"Tap a season."),
all&&e.done?H(MkDone,e.done):null)}
function MkPortrait({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),ok0=d.has(e.id),[pk,setPk]=ro.useState(ok0?e.lines.map(function(l){return l.answer}):e.lines.map(function(){return""})),[bad,setBad]=ro.useState(0),n=pk.filter(function(v,i){return v===e.lines[i].answer}).length,fin=n===e.lines.length;
return H("section",{className:"ix lvx-portrait"},H("p",{className:"ix-kicker"},"Il ritratto"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-frame"},H("div",{className:"lvx-face",style:{filter:"grayscale("+(1-n/e.lines.length)+")",opacity:.35+.65*n/e.lines.length},"aria-hidden":!0},e.pic),
H("div",{className:"lvx-lines"},e.lines.map(function(l,i){var good=pk[i]===l.answer;return good?H(ze,{key:i,as:"p",className:"serif lvx-line done",it:l.before+l.answer+l.after,en:l.en,say:!1}):H("p",{key:i,className:"serif lvx-line"},l.before,H("select",{className:"fin-sel"+(pk[i]?" bad":""),value:pk[i],"aria-label":"Choose the missing word",onChange:function(ev){var v=ev.target.value,c=pk.slice();c[i]=v;setPk(c);if(v!==l.answer){setBad(bad+1);return}if(c.every(function(x,j){return x===e.lines[j].answer})){MkSay(e.done.it);if(!d.has(e.id))a(e.id,bad===0)}}},H("option",{value:""},"…"),l.options.map(function(o){return H("option",{key:o,value:o},o)})),l.after)}))),
fin?H(MkDone,e.done):null)}
function MkSteps({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),order=ro.useMemo(function(){return MkShuffle(e.steps.map(function(_,i){return i}),e.id)},[e.id]),[got,setGot]=ro.useState(d.has(e.id)?e.steps.length:0),[miss,setMiss]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=got===e.steps.length;
return H("section",{className:"ix lvx-steps"},H("p",{className:"ix-kicker"},"La macchina dei fiocchi"),H(ze,{it:e.prompt,en:e.en}),
H("ol",{className:"lvx-track","aria-label":"Steps done"},e.steps.map(function(s,i){return H("li",{key:i,className:i<got?"on":""},H("span",{"aria-hidden":!0},i<got?s.pic:"·"),i<got?H("small",null,s.it):null)}),H("li",{className:"lvx-bowl"+(fin?" on":"")},fin?e.done.pic:"🥣")),
!fin?H("div",{className:"lvx-chips"},order.map(function(i){var s=e.steps[i],used=i<got;return H("button",{key:i,className:"lvx-chip"+(used?" seen":"")+(miss===i?" wrong":""),disabled:used,onClick:function(){if(i===got){MkSay(s.it);setMiss(null);var g=got+1;setGot(g);if(g===e.steps.length&&!d.has(e.id))a(e.id,bad===0)}else{setMiss(i);setBad(bad+1)}}},H("span",{className:"lvx-pic","aria-hidden":!0},s.pic),H("span",{className:"serif"},s.it),H("small",null,s.en))})):null,
miss!==null&&!fin?H("p",{className:"small muted",role:"status"},"Not yet: what comes first?"):null,
fin?H(MkDone,e.done):null)}
function MkWeekday({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[pk,setPk]=ro.useState(d.has(e.id)?e.answer:null),[bad,setBad]=ro.useState(0),fin=pk===e.answer;
return H("section",{className:"ix lvx-week"},H("p",{className:"ix-kicker"},"Il giorno dell'occhiolino"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-shop","aria-hidden":!0},H("span",{className:"lvx-grocer"},fin?"😉":pk?"🤷":"🧑‍🍳"),H("span",{className:"lvx-box"+(fin?" on":"")},"📦")),
H("div",{className:"lvx-days",role:"group","aria-label":"Days of the week"},e.days.map(function(x){return H("button",{key:x,className:"lvx-day"+(pk===x?(x===e.answer?" right":" wrong"):""),disabled:fin,onClick:function(){MkSay(x);setPk(x);if(x===e.answer){if(!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)}},x)})),
pk&&!fin?H(ze,{as:"p",className:"small",it:e.wrong.it,en:e.wrong.en}):null,
fin?H(MkDone,e.done):null)}
function MkCereal({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[gone,setGone]=ro.useState(d.has(e.id)),[pk,setPk]=ro.useState(d.has(e.id)?e.options.findIndex(function(o){return o.ok}):null),[bad,setBad]=ro.useState(0),fin=pk!==null&&e.options[pk].ok;
return H("section",{className:"ix lvx-cereal"},H("p",{className:"ix-kicker"},"La scatola"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-cbox"},H("div",{className:"lvx-cname"},e.name.map(function(w,i){return H("span",{key:i,className:i===e.remove&&gone?"gone":""},w)})),H("div",{className:"lvx-mascot","aria-hidden":!0},e.mascot),H("div",{className:"lvx-sugar","aria-hidden":!0},"✦ ✦ ✦")),
!gone?H("button",{className:"btn accent",onClick:function(){setGone(!0)}},e.button.it," · ",H("small",null,e.button.en)):
H("div",null,H(ze,{as:"p",className:"serif",it:e.q.it,en:e.q.en}),H("div",{className:"lvx-chips"},e.options.map(function(o,i){return H("button",{key:i,disabled:fin,className:"lvx-chip"+(pk===i?(o.ok?" right":" wrong"):""),onClick:function(){setPk(i);if(o.ok){if(!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)}},H("span",{className:"serif"},o.it),H("small",null,o.en))}))),
fin?H(MkDone,e.done):null)}
function MkAuction({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),last=e.bids.length-1,[i,setI]=ro.useState(d.has(e.id)?last:-1),fin=i===last,b=i>=0?e.bids[i]:null;
return H("section",{className:"ix lvx-auction"},H("p",{className:"ix-kicker"},"L'asta"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-board"},H("span",{className:"lvx-hammer","aria-hidden":!0},fin?"🔨":"👜"),H("b",{className:"lvx-price"},b?b.n.toLocaleString("it-IT")+".000.000 €":"…"),b?H("span",{className:"serif small"},b.it):null,fin?H("span",{className:"lvx-sold"},e.hammer.it):null),
!fin?H("button",{className:"btn accent",onClick:function(){var n=i+1;setI(n);MkSay(e.bids[n].it);if(n===last){window.setTimeout(function(){MkSay(e.hammer.it)},1600);if(!d.has(e.id))a(e.id,!0)}}},"🙋 ",e.button.it," · ",H("small",null,e.button.en)):null,
fin?H(MkDone,e.done):null)}
function MkSketch({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[on,setOn]=ro.useState(d.has(e.id)?e.parts.map(function(p){return p.key}):[]),fin=on.length===e.parts.length,has=function(k){return on.includes(k)};
return H("section",{className:"ix lvx-sketch"},H("p",{className:"ix-kicker"},"Lo schizzo"),H(ze,{it:e.prompt,en:e.en}),
H("svg",{viewBox:"0 0 200 220",className:"lvx-svg",role:"img","aria-label":"A sketch of a bag on a paper sick bag"},
H("path",{d:"M30 10 L170 10 L180 210 L20 210 Z",fill:"#f3ead6",stroke:"#cbb994"}),H("text",{x:100,y:30,textAnchor:"middle",fontSize:9,fill:"#a8977a"},"✈ · sacchetto"),
H("path",{d:"M45 105 L155 105 L162 190 L38 190 Z",fill:"none",stroke:"#1f1a15",strokeWidth:2.2,strokeLinejoin:"round"}),
has("handles")?H("g",{className:"lvx-draw"},H("path",{d:"M68 105 C68 62 92 62 92 105",fill:"none",stroke:"#1f1a15",strokeWidth:2.2}),H("path",{d:"M108 105 C108 62 132 62 132 105",fill:"none",stroke:"#1f1a15",strokeWidth:2.2})):null,
has("flap")?H("path",{className:"lvx-draw",d:"M45 105 L155 105 L150 135 L50 135 Z",fill:"none",stroke:"#1f1a15",strokeWidth:2}):null,
has("lock")?H("g",{className:"lvx-draw"},H("rect",{x:92,y:136,width:16,height:14,rx:2,fill:"none",stroke:"#b0452a",strokeWidth:2}),H("path",{d:"M95 136 C95 126 105 126 105 136",fill:"none",stroke:"#b0452a",strokeWidth:2})):null),
H("div",{className:"lvx-chips"},e.parts.map(function(p){return H("button",{key:p.key,className:"lvx-chip"+(has(p.key)?" seen":""),disabled:has(p.key),onClick:function(){MkSay(p.it);var n=on.concat([p.key]);setOn(n);if(n.length===e.parts.length&&!d.has(e.id))a(e.id,!0)}},H("span",{className:"serif"},p.it),H("small",null,p.en))})),
fin?H(MkDone,e.done):null)}
function MkShop({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),you=e.turns.map(function(t,i){return t.who==="you"?i:-1}).filter(function(i){return i>=0}),[step,setStep]=ro.useState(d.has(e.id)?e.turns.length:0),[pk,setPk]=ro.useState(""),[bad,setBad]=ro.useState(0),fin=step>=e.turns.length;
ro.useEffect(function(){if(step<e.turns.length&&e.turns[step].who==="them"){var t=window.setTimeout(function(){MkSay(e.turns[step].it);setStep(step+1)},450);return function(){window.clearTimeout(t)}}},[step]);
return H("section",{className:"ix lvx-shopx"},H("p",{className:"ix-kicker"},"In negozio"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-chat"},e.turns.slice(0,Math.min(step+1,e.turns.length)).map(function(t,i){if(t.who==="them")return i<step?H("div",{key:i,className:"lvx-msg them"},H("span",{"aria-hidden":!0},"🧑‍💼 "),H(ze,{as:"span",className:"serif",it:t.it,en:t.en})):null;
if(i<step)return H("div",{key:i,className:"lvx-msg you"},H(ze,{as:"span",className:"serif",it:t.before+t.answer+t.after,en:t.en,say:!1}));
return H("div",{key:i,className:"lvx-msg you open"},H("span",{className:"serif"},t.before),H("select",{className:"fin-sel"+(pk&&pk!==t.answer?" bad":""),value:pk,"aria-label":"Choose the word",onChange:function(ev){var v=ev.target.value;setPk(v);if(v===t.answer){MkSay(t.before+t.answer+t.after);setPk("");var n=i+1;setStep(n);if(i===you[you.length-1]&&!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)}},H("option",{value:""},"…"),t.options.map(function(o){return H("option",{key:o,value:o},o)})),H("span",{className:"serif"},t.after))})),
fin?H(MkDone,e.done):null)}
function MkClockFace({h,label}){var H=ro.createElement,ang=(h%12)*30;return H("figure",{className:"lvx-clock"},H("svg",{viewBox:"0 0 100 100",role:"img","aria-label":label+": "+h+":00"},H("circle",{cx:50,cy:50,r:46,fill:"#fffcf6",stroke:"#1f1a15",strokeWidth:2}),Array.from({length:12},function(_,i){var r=i*30*Math.PI/180;return H("line",{key:i,x1:50+38*Math.sin(r),y1:50-38*Math.cos(r),x2:50+43*Math.sin(r),y2:50-43*Math.cos(r),stroke:"#7a6d60",strokeWidth:i%3?1:2})}),H("line",{x1:50,y1:50,x2:50,y2:14,stroke:"#7a6d60",strokeWidth:2}),H("line",{className:"lvx-hand",x1:50,y1:50,x2:50,y2:26,stroke:"#b0452a",strokeWidth:4,strokeLinecap:"round",style:{transform:"rotate("+ang+"deg)",transformOrigin:"50px 50px"}}),H("circle",{cx:50,cy:50,r:3,fill:"#1f1a15"})),H("figcaption",{className:"small"},label))}
function MkClock({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[pk,setPk]=ro.useState(d.has(e.id)?e.answer:null),[bad,setBad]=ro.useState(0),fin=pk===e.answer;
return H("section",{className:"ix lvx-clocks"},H("p",{className:"ix-kicker"},"Il fuso orario"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-clockrow"},H(MkClockFace,{h:e.a.h,label:e.a.city}),H("span",{className:"lvx-plane","aria-hidden":!0},"✈️"),H(MkClockFace,{h:fin?e.b.h:12,label:e.b.city+(fin?"":" ?")})),
H(ze,{as:"p",className:"serif",it:e.q.it,en:e.q.en}),
H("div",{className:"lvx-chips"},e.options.map(function(o,i){return H("button",{key:i,disabled:fin,className:"lvx-chip"+(pk===i?(i===e.answer?" right":" wrong"):""),onClick:function(){setPk(i);MkSay(o.it);if(i===e.answer){if(!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)}},H("span",{className:"serif"},o.it),H("small",null,o.en))})),
fin?H(MkDone,e.done):null)}
function MkAltitude({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[seen,setSeen]=ro.useState(d.has(e.id)?e.marks.map(function(_,i){return i}):[]),[cur,setCur]=ro.useState(null),fin=seen.length===e.marks.length,m=cur!==null?e.marks[cur]:null;
return H("section",{className:"ix lvx-alt"},H("p",{className:"ix-kicker"},"Quanto in alto?"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-sky"},[0,10,20,30,40].map(function(k){return H("span",{key:k,className:"lvx-km",style:{bottom:"calc(22px + "+(k/e.max)+" * (100% - 50px))"}},k+" km")}),
e.marks.map(function(x,i){return H("button",{key:i,className:"lvx-mark"+(seen.includes(i)?" seen":"")+(cur===i?" on":""),style:{bottom:"calc(22px + "+(x.km/e.max)+" * (100% - 50px) - 22px)",left:(18+i*26)+"%"},"aria-label":x.it,onClick:function(){setCur(i);MkSay(x.it);var n=seen.includes(i)?seen:seen.concat([i]);setSeen(n);if(n.length===e.marks.length&&!d.has(e.id))a(e.id,!0)}},x.pic)}),
H("span",{className:"lvx-ground","aria-hidden":!0},"🏜️")),
m?H(ze,{as:"p",className:"serif",it:m.it,en:m.en}):H("p",{className:"small muted"},"Tap the markers."),
fin?H(MkDone,e.done):null)}
function MkPairs({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),words=ro.useMemo(function(){return MkShuffle(e.items.map(function(_,i){return i}),e.id)},[e.id]),[ok,setOk]=ro.useState(d.has(e.id)?e.items.map(function(_,i){return i}):[]),[sel,setSel]=ro.useState(null),[miss,setMiss]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=ok.length===e.items.length;
var pickWord=function(j){if(sel===null||ok.includes(j))return;if(j===sel){MkSay(e.items[j].it);var n=ok.concat([j]);setOk(n);setSel(null);setMiss(null);if(n.length===e.items.length&&!d.has(e.id))a(e.id,bad===0)}else{setMiss(j);setBad(bad+1)}};
return H("section",{className:"ix lvx-pairs"},H("p",{className:"ix-kicker"},"Ognuno con il suo compagno"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-pgrid"},H("div",{className:"lvx-col"},e.items.map(function(x,i){return H("button",{key:i,className:"lvx-pic-btn"+(sel===i?" on":"")+(ok.includes(i)?" seen":""),disabled:ok.includes(i),"aria-label":x.en,onClick:function(){setSel(i);setMiss(null)}},x.pic,ok.includes(i)?H("span",{className:"lvx-heart","aria-hidden":!0},"❤️"):null)})),
H("div",{className:"lvx-col"},words.map(function(j){var x=e.items[j];return H("button",{key:j,className:"lvx-chip"+(ok.includes(j)?" right":"")+(miss===j?" wrong":""),disabled:ok.includes(j)||sel===null,onClick:function(){pickWord(j)}},H("span",{className:"serif"},x.it),ok.includes(j)?H("small",null,x.en):null)}))),
sel===null&&!fin?H("p",{className:"small muted"},"Tap a bird, then its word."):null,
fin?H(MkDone,e.done):null)}
function MkBacio({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[open,setOpen]=ro.useState(d.has(e.id)?e.notes.map(function(_,i){return i}):[]),fin=open.length===e.notes.length;
return H("section",{className:"ix lvx-bacio"},H("p",{className:"ix-kicker"},"Apri il Bacio"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-baci"},e.notes.map(function(n,i){var o=open.includes(i);return H("div",{key:i,className:"lvx-bacio-item"+(o?" open":"")},H("button",{className:"lvx-foil","aria-label":"Open chocolate "+(i+1),disabled:o,onClick:function(){MkSay(n.it);var x=open.concat([i]);setOpen(x);if(x.length===e.notes.length&&!d.has(e.id))a(e.id,!0)}},o?"🍫":"✦"),o?H("div",{className:"lvx-note"},H(ze,{as:"p",className:"serif",it:n.it,en:n.en})):null)})),
fin?H(MkDone,e.done):null)}
function MkGift({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),ok0=d.has(e.id),[pk,setPk]=ro.useState(ok0?e.days.map(function(x){return x.answer}):e.days.map(function(){return""})),[bad,setBad]=ro.useState(0),fin=pk.every(function(v,i){return v===e.days[i].answer});
return H("section",{className:"ix lvx-gift"},H("p",{className:"ix-kicker"},"Chi regala a chi?"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-cal"},e.days.map(function(x,i){var good=pk[i]===x.answer;return H("div",{key:i,className:"lvx-page"+(good?" on":"")},H("div",{className:"lvx-date"},H("b",null,x.date.it),H("small",null,x.date.en)),
H("div",{className:"lvx-arrow","aria-hidden":!0},x.from,H("span",{className:"lvx-gift-ico"},good?x.gift:"→"),x.to),
good?H(ze,{as:"p",className:"serif",it:x.before+x.answer+x.after,en:x.en,say:!1}):H("p",{className:"serif"},x.before,H("select",{className:"fin-sel"+(pk[i]?" bad":""),value:pk[i],"aria-label":"Choose the word",onChange:function(ev){var v=ev.target.value,c=pk.slice();c[i]=v;setPk(c);if(v===x.answer){MkSay(x.before+v+x.after);if(c.every(function(y,j){return y===e.days[j].answer})&&!d.has(e.id))a(e.id,bad===0)}else setBad(bad+1)}},H("option",{value:""},"…"),x.options.map(function(o){return H("option",{key:o,value:o},o)})),x.after))})),
fin?H(MkDone,e.done):null)}
function MkLines({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),right=ro.useMemo(function(){return MkShuffle(e.pairs.map(function(_,i){return i}),e.id)},[e.id]),[ok,setOk]=ro.useState(d.has(e.id)?e.pairs.map(function(_,i){return i}):[]),[sel,setSel]=ro.useState(null),[miss,setMiss]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=ok.length===e.pairs.length,COL=["#b0452a","#3f7a4a","#3a5a9a","#a2742a","#7a4a8a","#2a8a8a"];
return H("section",{className:"ix lvx-linesx"},H("p",{className:"ix-kicker"},"Collega"),H(ze,{it:e.prompt,en:e.en}),
H("div",{className:"lvx-pgrid"},H("div",{className:"lvx-col"},e.pairs.map(function(p,i){var k=ok.indexOf(i);return H("button",{key:i,className:"lvx-chip"+(sel===i?" on":"")+(k>=0?" right":""),style:k>=0?{borderColor:COL[k%6]}:null,disabled:k>=0,onClick:function(){setSel(i);setMiss(null);MkSay(p.it)}},H("span",{className:"serif"},p.it))})),
H("div",{className:"lvx-col"},right.map(function(j){var k=ok.indexOf(j);return H("button",{key:j,className:"lvx-chip"+(k>=0?" right":"")+(miss===j?" wrong":""),style:k>=0?{borderColor:COL[k%6]}:null,disabled:k>=0||sel===null,onClick:function(){if(j===sel){var n=ok.concat([j]);setOk(n);setSel(null);setMiss(null);if(n.length===e.pairs.length)a(e.id,bad===0)}else{setMiss(j);setBad(bad+1);a(e.id+"#"+j,!1,{prompt:e.pairs[sel].it,given:e.pairs[j].en,correct:e.pairs[sel].en})}}},H("span",null,e.pairs[j].en))}))),
fin?H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H("b",null,"Tutto collegato!"))):H("div",{className:"row"},H(na,{onShow:function(){setOk(e.pairs.map(function(_,i){return i}));a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.pairs.map(function(p){return p.it+" = "+p.en}).join(", ")})}})))}
function MkTransform({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),[i,setI]=ro.useState(d.has(e.id)?e.items.length:0),[pk,setPk]=ro.useState(null),[sc,setSc]=ro.useState(0),fin=i>=e.items.length,it=e.items[i];
return H("section",{className:"ix lvx-trans"},H("p",{className:"ix-kicker"},"Trasforma la frase"),H(ze,{it:e.prompt,en:e.en}),
!fin?H("div",null,H("p",{className:"small muted"},(i+1)+" / "+e.items.length),H(ze,{as:"p",className:"serif lvx-from",it:it.from.it,en:it.from.en}),H("p",{className:"lvx-arrow-down","aria-hidden":!0},"↓"),
H("p",{className:"serif ex-prompt"},it.before,H("b",{className:"lvx-slot"},pk!==null&&it.options[pk]===it.answer?it.answer:"_____"),it.after),
H("div",{className:"lvx-chips"},it.options.map(function(o,j){var st=pk===null?"":o===it.answer?(pk===j?" right":""):(pk===j?" wrong":"");return H("button",{key:j,className:"lvx-chip"+st,disabled:pk!==null&&it.options[pk]===it.answer,onClick:function(){setPk(j);if(o===it.answer){MkSay(it.before+o+it.after);if(pk===null)setSc(sc+1)}else a(e.id+"#"+i,!1,{prompt:it.from.it,given:it.before+o+it.after,correct:it.before+it.answer+it.after})}},H("span",{className:"serif"},o))})),
pk!==null&&it.options[pk]===it.answer?H("div",{className:"row"},H("button",{className:"btn",onClick:function(){if(i===e.items.length-1)a(e.id,sc===e.items.length);setI(i+1);setPk(null)}},i===e.items.length-1?"Fine · done":"Avanti · next →")):pk!==null?H("p",{className:"small muted"},e.hint):null):
H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H("b",null,sc,"/",e.items.length)," ",e.explain)))}
function MkConj({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),chips=ro.useMemo(function(){return MkShuffle(e.rows.map(function(r){return r.a}),e.id)},[e.id]),[fill,setFill]=ro.useState(d.has(e.id)?e.rows.map(function(r){return r.a}):e.rows.map(function(){return null})),[sel,setSel]=ro.useState(null),[miss,setMiss]=ro.useState(null),[bad,setBad]=ro.useState(0),fin=fill.every(function(v,i){return v===e.rows[i].a});
return H("section",{className:"ix lvx-conj"},H("p",{className:"ix-kicker"},"Coniuga"),H(ze,{it:e.prompt,en:e.en}),
H("p",{className:"serif"},H("b",null,e.verb.it)," ",H("small",{className:"muted"},e.verb.en)),
H("table",{className:"lvx-table"},H("tbody",null,e.rows.map(function(r,i){return H("tr",{key:i},H("th",null,r.p),H("td",null,fill[i]?H("b",{className:"serif"},fill[i]):H("button",{className:"lvx-cell"+(miss===i?" wrong":""),disabled:sel===null,"aria-label":"Put the form here for "+r.p,onClick:function(){if(sel===null)return;if(sel===r.a){var c=fill.slice();c[i]=r.a;setFill(c);MkSay(r.p.split(" ")[0]+" "+r.a);setSel(null);setMiss(null);if(c.every(function(v,k){return v===e.rows[k].a}))a(e.id,bad===0)}else{setMiss(i);setBad(bad+1)}}},sel!==null?"＋":"…")))}))),
!fin?H("div",{className:"lvx-chips"},chips.map(function(c,k){var used=fill.includes(c);return used?null:H("button",{key:k,className:"lvx-chip"+(sel===c?" on":""),onClick:function(){setSel(c);setMiss(null)}},H("span",{className:"serif"},c))})):null,
!fin&&sel===null?H("p",{className:"small muted"},"Tap a form, then its row."):null,
fin?H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H("b",null,e.explain))):H("div",{className:"row"},H(na,{onShow:function(){setFill(e.rows.map(function(r){return r.a}));a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.explain})}})))}
function MkVault({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[lv,setLv]=ro.useState(d.has(e.id)?3:0),GEMS=[3,8,16,24],BAR=[88,62,36,16],last=lv===3,msg=last?e.openMsg:lv===0?e.closedMsg:{it:"Più diamanti: il prezzo scende.",en:"More diamonds: the price goes down."},price=last?e.low:lv===0?e.high:"più basso",more=function(){if(last){setLv(0);return}var n=lv+1;setLv(n);if(n===3&&!d.has(e.id))a(e.id,!0)};return H("section",{className:"ix ix-vault"},H("p",{className:"ix-kicker"},"I diamanti e il prezzo"),H(ze,{it:e.prompt,en:e.en}),H("div",{className:"vault-box open"},H("div",{className:"vault-gems","aria-hidden":!0},Array.from({length:24},function(_,i){return H("span",{key:i,className:"vgem"+(i<GEMS[lv]?" on":"")},"💎")}))),H("div",{className:"vault-price"},H("span",{className:"small muted"},"Prezzo"),H("div",{className:"vbar","aria-hidden":!0},H("i",{style:{width:BAR[lv]+"%"}})),H("b",null,price)),H("button",{className:"btn accent vault-big",onClick:more},H("span",{className:"vb-it"},last?"Ricomincia":"Metti più diamanti"),H("span",{className:"vb-en"},last?"Start again":"See what happens to the price when there are more diamonds")),H("div",{role:"status",style:{marginTop:10}},H(ze,{as:"p",className:"small",it:msg.it,en:msg.en,say:!1})),last&&e.done?H("div",{className:"reveal-card"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),H(Po,{id:e.done.sourceId})):null)}
function MkBill({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[p,setP]=ro.useState(d.has(e.id)?[0,0]:[null,null]),full=p[0]!==null&&p[1]!==null,ok=full&&e.slots[0].opts[p[0]].ok&&e.slots[1].opts[p[1]].ok,ch=function(i,j){var q=p.slice();q[i]=j;setP(q);if(q[0]!==null&&q[1]!==null&&e.slots[0].opts[q[0]].ok&&e.slots[1].opts[q[1]].ok){if(!d.has(e.id))a(e.id,!0);xe(e.say,.85)}};return H("section",{className:"ix ix-bill"},H("p",{className:"ix-kicker"},"Il cartellone"),H(ze,{it:e.prompt,en:e.en}),H("div",{className:"bill-board"+(ok?" lit":"")},H("span",{className:"bill-star","aria-hidden":!0},"✦"),H("p",{className:"bill-text serif bill-line"},"UN ",(function(i){return H("select",{className:"bill-sel","aria-label":"Parola "+(i+1),value:p[i]===null?"":String(p[i]),onChange:function(ev){if(ev.target.value!=="")ch(i,Number(ev.target.value))}},H("option",{value:""},"…"),e.slots[i].opts.map(function(o,j){return H("option",{key:j,value:String(j)},o.it)}))})(0)," È ",(function(i){return H("select",{className:"bill-sel","aria-label":"Parola "+(i+1),value:p[i]===null?"":String(p[i]),onChange:function(ev){if(ev.target.value!=="")ch(i,Number(ev.target.value))}},H("option",{value:""},"…"),e.slots[i].opts.map(function(o,j){return H("option",{key:j,value:String(j)},o.it)}))})(1)),H("span",{className:"bill-ring","aria-hidden":!0},"💍")),null,full&&!ok?H("p",{className:"small",role:"status"},H(ze,{as:"span",className:"",it:e.wrong.it,en:e.wrong.en,say:!1})):null,ok?H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),H(Po,{id:e.done.sourceId})):null)}
function MkBars({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[sh,setSh]=ro.useState(d.has(e.id)?e.rows.map(function(){return 1}):e.rows.map(function(){return 0})),all=sh.every(Boolean),tap=function(i){if(sh[i])return;var q=sh.slice();q[i]=1;setSh(q);if(q.every(Boolean)&&!d.has(e.id))a(e.id,!0)};return H("section",{className:"ix ix-bars"},H("p",{className:"ix-kicker"},"Quanti anelli?"),H(ze,{it:e.prompt,en:e.en}),e.rows.map(function(r,i){return H("div",{className:"bars-row",key:i},H("button",{className:"chip"+(sh[i]?" on":""),onClick:function(){tap(i)}},r.label),H("div",{className:"bars-dots","aria-hidden":!0},Array.from({length:r.total},function(_,k){return H("span",{key:k,className:"bdot"+(sh[i]&&k<r.n?" on":""),style:{transitionDelay:k*90+"ms"}},"💎")})),H("b",{className:"bars-n"},sh[i]?r.cap:"?"))}),all?H("div",{className:"reveal-card",role:"status"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),H(Po,{id:e.done.sourceId})):H("p",{className:"small muted"},"Tocca un periodo."))}
function MkSalary({block:e}){var H=ro.createElement,{result:a,done:d}=ge(),[sel,setSel]=ro.useState(d.has(e.id)?e.options.findIndex(function(o){return o.ok}):null),fmt=function(n){return new Intl.NumberFormat("it-IT",{useGrouping:"always"}).format(n)};return H("section",{className:"ix ix-sal"},H("p",{className:"ix-kicker"},"Quanto costa?"),H(ze,{it:e.prompt,en:e.en}),H("div",{className:"sal-box"},H("span",{className:"sal-tag"},"💶 ",fmt(e.salary)," € / mese"),H("span",{className:"sal-eq"},"× ",e.months," mesi = ?")),H("div",{className:"row sal-opts",role:"group","aria-label":"Choose the price"},e.options.map(function(o,i){return H("button",{key:i,className:"chip"+(sel===i?" on":"")+(sel!==null&&o.ok?" is-answer":""),disabled:sel!==null&&e.options[sel].ok,onClick:function(){setSel(i);if(o.ok){if(!d.has(e.id))a(e.id,!0);xe(MkNum(o.n)+" euro",.85)}}},fmt(o.n)," €")})),sel!==null?H("p",{className:"small",role:"status"},e.options[sel].ok?H("span",null,"✓ ",H("b",null,MkNum(e.options[sel].n)+" euro"),"."," ",H(ma,{text:MkNum(e.options[sel].n)+" euro"})):e.options[sel].it?e.options[sel].it:"Non proprio. Riprova."):null,sel!==null&&e.options[sel].ok&&e.done?H("div",{className:"reveal-card"},H(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),H(Po,{id:e.done.sourceId})):null)}
function MkOdd({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),[s,setS]=ro.useState(d.has(e.id)?e.odd:null),fin=s!==null&&s===e.odd;return H("section",{className:"ix ix-odd"},H("p",{className:"ix-kicker"},"Trova l'intruso"),H(ze,{it:e.prompt,en:e.en}),H("div",{className:"odd-grid",role:"group","aria-label":"Choose the odd one out"},e.items.map(function(o,i){var st=s===null?"":i===e.odd&&fin?"right":s===i?"wrong":"";return H("button",{key:i,className:"odd-card "+st,disabled:fin,onClick:function(){setS(i);if(i===e.odd)a(e.id,!0);else a(e.id,!1,{prompt:e.prompt,given:o.it,correct:e.items[e.odd].it})}},o.pic?H("span",{className:"odd-pic","aria-hidden":!0},o.pic):null,H("span",{className:"serif"},o.it),H("small",null,o.en))})),s!==null?H("div",{className:"fb "+(fin?"right":"wrong"),role:"status"},fin?H("p",null,H("span",{className:"fb-mark"},"✓")," ",H(ze,{as:"span",className:"",it:e.why.it,en:e.why.en,say:!1})):H("p",null,H("b",null,"Non proprio.")," Guarda ancora: quale non è come gli altri?")):H("div",{className:"row"},H(na,{onShow:function(){setS(e.odd);a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.items[e.odd].it})}})))}
function MkGaps({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),parts=e.text.split("___"),n=parts.length-1,[v,setV]=ro.useState(d.has(e.id)?e.answers.map(function(x){return x[0]}):e.answers.map(function(){return""})),[st,setSt]=ro.useState(d.has(e.id)?e.answers.map(function(){return"right"}):e.answers.map(function(){return null})),[tried,setTried]=ro.useState(!1),bank=ro.useMemo(function(){return bi(e.answers.map(function(x){return x[0]}).concat(e.extra||[]),Wi(e.id))},[e]),allOk=st.every(function(x){return x==="right"}),check=function(){var q=e.answers.map(function(ans,i){var r=_l(v[i],ans[0],ans.slice(1));return r==="right"?"right":"wrong"});setSt(q);var ok=q.every(function(x){return x==="right"});if(ok)a(e.id,!tried);else{if(!tried)a(e.id,!1,{prompt:e.text,given:v.join(", "),correct:e.answers.map(function(x){return x[0]}).join(", ")});setTried(!0)}};return H("section",{className:"ix ix-gaps"},H("p",{className:"ix-kicker"},"Completa il testo"),H(ze,{it:e.prompt,en:e.en}),H("p",{className:"gaps-text serif"},parts.map(function(p,i){return H(ro.Fragment,{key:i},p,i<n?H("input",{className:"input gap-in "+(st[i]||""),lang:"it",size:Math.max(6,e.answers[i][0].length+1),"aria-label":"Gap "+(i+1),value:v[i],readOnly:allOk,autoComplete:"off",autoCapitalize:"off",spellCheck:!1,onChange:function(ev){var q=v.slice();q[i]=ev.target.value;setV(q);if(st[i]==="wrong")setSt(st.map(function(x,j){return j===i?null:x}))}}):null)})),H("div",{className:"row gaps-bank","aria-label":"Word bank"},bank.map(function(w,i){return H("span",{key:i,className:"chip sm"},w)})),!allOk?H("div",{className:"row"},H("button",{className:"btn sm",disabled:!v.every(function(x){return x.trim()}),onClick:check},"Check"),H(na,{onShow:function(){if(!tried)a(e.id,!1,{prompt:e.text,given:"(shown)",correct:e.answers.map(function(x){return x[0]}).join(", ")});setTried(!0);setV(e.answers.map(function(x){return x[0]}));setSt(e.answers.map(function(){return"right"}))}})):null,allOk&&e.done?H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H(ze,{as:"span",className:"",it:e.done.it,en:e.done.en,say:!1}))):st.some(function(x){return x==="wrong"})?H("div",{className:"fb wrong",role:"status"},H("p",null,H("b",null,"Not quite."))," Check the red gaps and look at the word bank."):null)}
function MkListenQ({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),can=je(),[pl,setPl]=ro.useState(!1),[show,setShow]=ro.useState(!1),[qi,setQi]=ro.useState(d.has(e.id)?e.questions.length:0),[pick,setPick]=ro.useState(null),[score,setScore]=ro.useState(0),play=function(){if(pl){Uo();setPl(!1);return}setPl(!0);var go=function(i){if(i>=e.lines.length){setPl(!1);return}xe(e.lines[i],.85,function(){go(i+1)})};go(0)};ro.useEffect(function(){return function(){Uo()}},[]);var q=e.questions[qi],fin=qi>=e.questions.length;return H("section",{className:"ix ix-lq"},H("p",{className:"ix-kicker"},"Ascolta"),H(ze,{it:e.prompt,en:e.en,say:!1}),can?H("div",{className:"row"},H("button",{className:"btn sm"+(pl?"":" ghost"),onClick:play,"aria-pressed":pl},H(Ne,{size:15})," ",pl?"Stop":"Ascolta"),H("button",{className:"link-btn small",onClick:function(){setShow(!show)}},show?"Hide the text":"Show the text")):H("p",{className:"small muted"},"No Italian voice in this browser: read the text."),show||!can?H("blockquote",{className:"lq-text serif"},e.lines.map(function(l,i){return H("span",{key:i},l," ")})):null,!fin?H("div",{className:"lq-q"},H(ze,{as:"p",className:"serif",it:q.q.it,en:q.q.en,say:!1}),H("div",{className:"reveal-opts"},q.opts.map(function(o,i){var st=pick===null?"":o.ok?"right":pick===i?"wrong":"dim";return H("button",{key:i,className:"reveal-opt "+st,disabled:pick!==null,onClick:function(){setPick(i);if(o.ok)setScore(score+1)}},H("span",{className:"serif"},o.it),o.en?H("small",null,o.en):null)})),pick!==null?H("div",{className:"row"},H("button",{className:"btn",onClick:function(){var last=qi===e.questions.length-1,sc=score;if(last){a(e.id,sc>=Math.ceil(e.questions.length/2)&&sc===e.questions.length,{prompt:e.prompt,given:sc+"/"+e.questions.length});}setQi(qi+1);setPick(null)}},qi===e.questions.length-1?"Fine · done":"Avanti · next →")):null):H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H("b",null,score,"/",e.questions.length)," ",e.done?H(ze,{as:"span",className:"",it:e.done.it,en:e.done.en,say:!1}):null)))}
function MkHearNum({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),[v,setV]=ro.useState(d.has(e.id)?e.items.map(function(x){return String(x.n)}):e.items.map(function(){return""})),[st,setSt]=ro.useState(d.has(e.id)?e.items.map(function(){return"right"}):e.items.map(function(){return null})),[tried,setTried]=ro.useState(!1),can=je(),sayIt=function(x){xe(x.say?x.say:MkNum(x.n)+(x.unit?" "+x.unit:""),.8)},allOk=st.every(function(x){return x==="right"}),norm=function(s){return s.replace(/[.\s€]/g,"")},check=function(){var q=e.items.map(function(x,i){return norm(v[i])===String(x.n)?"right":"wrong"});setSt(q);if(q.every(function(x){return x==="right"}))a(e.id,!tried);else{if(!tried)a(e.id,!1,{prompt:e.prompt,given:v.join(", "),correct:e.items.map(function(x){return x.n}).join(", ")});setTried(!0)}};return H("section",{className:"ix ix-hn"},H("p",{className:"ix-kicker"},"Ascolta e scrivi"),H(ze,{it:e.prompt,en:e.en,say:!1}),can?null:H("p",{className:"small muted"},"No Italian voice in this browser: this one needs audio."),H("ul",{className:"hn-list"},e.items.map(function(x,i){return H("li",{key:i,className:"hn-row "+(st[i]||"")},H("button",{className:"btn sm ghost",onClick:function(){sayIt(x)},"aria-label":"Play number "+(i+1)},H(Ne,{size:15})," ",i+1),x.pre?H("span",{className:"hn-pre"},x.pre):null,H("input",{className:"input",inputMode:"numeric",lang:"it",value:v[i],readOnly:allOk,placeholder:"?","aria-label":"What number is "+(i+1)+"?",onChange:function(ev){var q=v.slice();q[i]=ev.target.value;setV(q);if(st[i]==="wrong")setSt(st.map(function(y,j){return j===i?null:y}))},onKeyDown:function(ev){if(ev.key==="Enter"&&v.every(function(y){return y.trim()}))check()}}),x.unit_show?H("span",{className:"hn-unit"},x.unit_show):null,H("span",{className:"translate-mark","aria-hidden":!0},st[i]==="right"?"✓":st[i]==="wrong"?"✗":""))})),!allOk?H("div",{className:"row"},H("button",{className:"btn sm",disabled:!v.every(function(y){return y.trim()}),onClick:check},"Check"),H(na,{onShow:function(){if(!tried)a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.items.map(function(x){return x.n}).join(", ")});setTried(!0);setV(e.items.map(function(x){return String(x.n)}));setSt(e.items.map(function(){return"right"}))}})):H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",e.items.map(function(x){return MkNum(x.n)}).join(" · "))))}
function MkPickImg({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),[i,setI]=ro.useState(d.has(e.id)?e.rounds.length:0),[pk,setPk]=ro.useState(null),[sc,setSc]=ro.useState(0),r=e.rounds[i],fin=i>=e.rounds.length;return H("section",{className:"ix ix-pi"},H("p",{className:"ix-kicker"},"Scegli l'immagine"),!fin?H("div",null,H(ze,{it:r.it,en:r.en,className:"serif ex-prompt",as:"p"}),H("div",{className:"pi-grid",role:"group","aria-label":"Choose the picture"},r.options.map(function(o,j){var st=pk===null?"":o.ok?"right":pk===j?"wrong":"dim";return H("button",{key:j,className:"pi-opt "+st,disabled:pk!==null,"aria-label":o.label||"option "+(j+1),onClick:function(){setPk(j);if(o.ok)setSc(sc+1)}},o.pic)})),pk!==null?H("div",{className:"row"},H("button",{className:"btn",onClick:function(){if(i===e.rounds.length-1)a(e.id,sc===e.rounds.length,{prompt:e.rounds[0].it+"…",given:sc+"/"+e.rounds.length});setI(i+1);setPk(null)}},i===e.rounds.length-1?"Fine · done":"Avanti · next →")):null):H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H("b",null,sc,"/",e.rounds.length))))}
function MkOrderPics({ex:e}){var H=ro.createElement,{result:a,done:d}=ge(),can=je(),[pl,setPl]=ro.useState(!1),idx=ro.useMemo(function(){return bi(e.lines.map(function(_,i){return i}),Wi(e.id))},[e]),[ch,setCh]=ro.useState(d.has(e.id)?e.lines.map(function(_,i){return i}):[]),[bad,setBad]=ro.useState(null),done=ch.length===e.lines.length,play=function(){if(pl){Uo();setPl(!1);return}setPl(!0);var go=function(i){if(i>=e.lines.length){setPl(!1);return}xe(e.lines[i].it,.85,function(){go(i+1)})};go(0)};ro.useEffect(function(){return function(){Uo()}},[]);var tap=function(i){if(ch.includes(i))return;if(i===ch.length){var q=ch.concat(i);setCh(q);setBad(null);if(q.length===e.lines.length)a(e.id,!0)}else{setBad(i);a(e.id,!1,{prompt:e.prompt,given:e.lines[i].pic,correct:e.lines[ch.length].pic})}};return H("section",{className:"ix ix-op"},H("p",{className:"ix-kicker"},"Ascolta e metti in ordine"),H(ze,{it:e.prompt,en:e.en,say:!1}),can?H("div",{className:"row"},H("button",{className:"btn sm"+(pl?"":" ghost"),onClick:play},H(Ne,{size:15})," ",pl?"Stop":"Ascolta")):H("p",{className:"small muted"},"No Italian voice: read the lines below."),!can?H("ol",{className:"small"},e.lines.map(function(l,i){return H("li",{key:i},l.it)})):null,H("div",{className:"op-slots","aria-label":"Your order"},e.lines.map(function(l,i){return H("span",{key:i,className:"op-slot"+(ch[i]!==undefined?" on":"")},ch[i]!==undefined?e.lines[ch[i]].pic:i+1)})),H("div",{className:"pi-grid",role:"group","aria-label":"Pictures"},idx.map(function(i){return H("button",{key:i,className:"pi-opt "+(ch.includes(i)?"right":bad===i?"wrong":""),disabled:ch.includes(i),"aria-label":e.lines[i].label||"picture",onClick:function(){tap(i)}},e.lines[i].pic)})),bad!==null?H("p",{className:"small",role:"status"},"Non ancora: ascolta ancora e prova di nuovo."):null,done&&e.done?H("div",{className:"fb right",role:"status"},H("p",null,H("span",{className:"fb-mark"},"✓")," ",H(ze,{as:"span",className:"",it:e.done.it,en:e.done.en,say:!1}))):H("div",{className:"row"},H(na,{onShow:function(){a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.lines.map(function(l){return l.pic}).join("")});setCh(e.lines.map(function(_,i){return i}))}})))}
function Nl({ex:e,grammar:a,onMiss:i=()=>{}}){let t=ge(),o={...t,result(r,s,l){s||i(),t.result(r,s,l)}},n=(()=>{switch(e.kind){case"spotlight":return(0,D.jsx)(mh,{g:a});case"order":return(0,D.jsx)(WE,{ex:e});case"build":return(0,D.jsx)(uh,{id:e.id,en:e.en,tiles:e.tiles,extra:e.extra,note:e.explain,hint:e.hint,inline:!1});case"explore":return(0,D.jsx)(FE,{ex:e});case"listen":return(0,D.jsx)($E,{ex:e});case"vocab":return(0,D.jsx)(GE,{ex:e});case"sounds":return(0,D.jsx)(QE,{ex:e});case"chat":return(0,D.jsx)(Sl,{block:e.block});case"odd":return(0,D.jsx)(MkOdd,{ex:e});case"gaps":return(0,D.jsx)(MkGaps,{ex:e});case"listenq":return(0,D.jsx)(MkListenQ,{ex:e});case"hearnum":return(0,D.jsx)(MkHearNum,{ex:e});case"pickimg":return(0,D.jsx)(MkPickImg,{ex:e});case"orderpics":return(0,D.jsx)(MkOrderPics,{ex:e});case"sort":return(0,D.jsx)(G2,{block:e.block});case"lines":return(0,D.jsx)(MkLines,{ex:e});case"transform":return(0,D.jsx)(MkTransform,{ex:e});case"conj":return(0,D.jsx)(MkConj,{ex:e});case"truefalse":return(0,D.jsx)(lh,{block:e.block})}})();return(0,D.jsx)(pn.Provider,{value:o,children:(0,D.jsx)("div",{className:"exbody",children:n})})}
function WE({ex:e}){let{result:a,done:i}=ge(),[t,o]=(0,Qe.useState)(()=>i.has(e.id)?e.items:bi(e.items,Wi(e.id))),[n,r]=(0,Qe.useState)(i.has(e.id)?"right":null),[s,l]=(0,Qe.useState)(null),d=(c,p)=>{if(p<0||p>=t.length)return;let u=[...t],[v]=u.splice(c,1);u.splice(p,0,v),o(u),r(null)};return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"ix-kicker",children:"Metti in ordine"}),(0,D.jsx)(ze,{as:"p",className:"serif ex-prompt",it:e.prompt,en:e.en}),(0,D.jsx)("ol",{className:"order-list",children:t.map((c,p)=>(0,D.jsxs)("li",{className:`order-card ${n==="right"?"right":""}`,draggable:n!=="right",onDragStart:()=>l(p),onDragOver:u=>u.preventDefault(),onDrop:()=>{s!==null&&d(s,p),l(null)},children:[(0,D.jsx)("span",{className:"order-n",children:p+1}),(0,D.jsx)("span",{className:"serif",children:c}),n!=="right"&&(0,D.jsxs)("span",{className:"order-move",children:[(0,D.jsx)("button",{className:"icon-btn sm","aria-label":`Move \xAB${c}\xBB up`,disabled:p===0,onClick:()=>d(p,p-1),children:"\u2191"}),(0,D.jsx)("button",{className:"icon-btn sm","aria-label":`Move \xAB${c}\xBB down`,disabled:p===t.length-1,onClick:()=>d(p,p+1),children:"\u2193"})]})]},c))}),n!=="right"&&(0,D.jsxs)("div",{className:"row",children:[(0,D.jsx)("button",{className:"btn sm",onClick:()=>{let c=t.every((p,u)=>p===e.items[u]);r(c?"right":"wrong"),a(e.id,c,{prompt:e.prompt,given:t.join(" \u2192 "),correct:e.items.join(" \u2192 ")})},children:"Check"}),(0,D.jsx)(Xr,{hint:e.hint}),(0,D.jsx)(na,{onShow:()=>{n!=="wrong"&&a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.items.join(" \u2192 ")}),o(e.items),r("right")}})]}),(0,D.jsx)(ft,{verdict:n,explain:n==="right"?e.explain:`${t.filter((c,p)=>c===e.items[p]).length} of ${e.items.length} are in the right place.`,hint:e.hint,onRetry:()=>r(null)})]})}
function FE({ex:e}){let{result:a,done:i,image:t}=ge(),[o,n]=(0,Qe.useState)(i.has(e.id)?Object.fromEntries(e.spots.map(f=>[f.id,f.it])):{}),[r,s]=(0,Qe.useState)(null),[l,d]=(0,Qe.useState)(null),[c,p]=(0,Qe.useState)(!1),u=(0,Qe.useMemo)(()=>bi(e.spots.map(f=>f.it),Wi(e.id)),[e]),v=t(e.imageId);if(!v||v.placeholder||e.spots.length===0)return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"ix-kicker",children:"Esplora l'immagine"}),(0,D.jsx)("p",{className:"small muted",children:"This activity needs its image, which is not available yet."})]});let g=(f,h)=>{let y=e.spots.find(k=>k.id===f);if(y.it===h){let k={...o,[f]:h};n(k),d(null),Object.keys(k).length===e.spots.length&&a(e.id,!0)}else d(`\xAB${h}\xBB isn't number ${e.spots.indexOf(y)+1}. Look again.`),a(e.id,!1,{prompt:e.prompt,given:h,correct:y.it});s(null)},m=Object.keys(o).length===e.spots.length,b=()=>{a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.spots.map(f=>f.it).join(", ")}),n(Object.fromEntries(e.spots.map(f=>[f.id,f.it]))),d(null),p(!0)};return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"ix-kicker",children:"Esplora l'immagine"}),(0,D.jsx)("p",{className:"serif ex-prompt",children:e.prompt}),(0,D.jsx)("p",{className:"small muted",children:e.en}),(0,D.jsx)("div",{className:"word-bank","aria-label":"Words",children:u.map(f=>(0,D.jsx)("button",{className:`tile ${r===f?"held":""}`,draggable:!0,disabled:Object.values(o).includes(f),"aria-pressed":r===f,onDragStart:h=>h.dataTransfer.setData("text/plain",f),onClick:()=>s(r===f?null:f),children:f},f))}),(0,D.jsx)(Oi,{id:e.imageId,className:"wide",children:e.spots.map((f,h)=>(0,D.jsx)("button",{className:`spot target ${o[f.id]?"seen":""}`,style:{left:`${f.x}%`,top:`${f.y}%`},"aria-label":o[f.id]?`${h+1}: ${o[f.id]}`:`Detail ${h+1}: place the selected word here`,onDragOver:y=>y.preventDefault(),onDrop:y=>g(f.id,y.dataTransfer.getData("text/plain")),onClick:()=>r&&!o[f.id]&&g(f.id,r),children:o[f.id]?(0,D.jsx)("span",{className:"spot-label",children:o[f.id]}):h+1},f.id))}),l&&(0,D.jsx)(ft,{verdict:"wrong",explain:l,hint:e.hint}),!m&&(0,D.jsx)(na,{onShow:b}),m&&(0,D.jsx)(ft,{verdict:c?"shown":"right",explain:e.explain})]})}
function $E({ex:e}){let{sentence:a,result:i,done:t}=ge(),o=je(),n=a(e.sentenceId),[r,s]=(0,Qe.useState)(""),[l,d]=(0,Qe.useState)(null),[c,p]=(0,Qe.useState)(t.has(e.id)?"right":null),[u,v]=(0,Qe.useState)(""),[sk,setSk]=(0,Qe.useState)(!1);if(!n)return null;let g=Ye(n.it);if(sk)return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"small muted",children:"Listening skipped for now."}),(0,D.jsx)("button",{className:"link-btn small",onClick:()=>setSk(!1),children:"Try it now"})]});return(0,D.jsxs)("section",{children:[o?(0,D.jsxs)("div",{className:"row",children:[(0,D.jsxs)("button",{className:"btn sm",onClick:()=>xe(g,.9),children:[(0,D.jsx)(Ne,{size:15})," Play"]}),(0,D.jsx)("button",{className:"btn sm ghost",onClick:()=>xe(g,.65),children:"Slower"}),c!=="right"&&c!=="shown"&&(0,D.jsx)("button",{className:"btn sm ghost",onClick:()=>{i(e.id,!1),setSk(!0)},children:"Skip"})]}):(0,D.jsxs)("p",{className:"small muted",children:["No Italian voice in this browser, so here is the sentence to read instead: \xAB",g,"\xBB"]}),e.mode==="gap"?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ze,{as:"p",className:"small ex-instr",it:"Scrivi la parola che manca.",en:"Write the missing word.",say:!1}),(0,D.jsx)(ze,{as:"p",className:"serif ex-prompt",it:e.gapped.replace("___",c==="right"||c==="shown"?`\xAB${e.answer}\xBB`:"_____"),en:n.en,say:c==="right"||c==="shown"}),c!=="right"&&c!=="shown"&&(0,D.jsxs)("form",{className:"row",onSubmit:m=>{m.preventDefault();let b=_l(r,e.answer,e.alt);v(b==="accent"?"Watch the accent.":"");let f=b!=="wrong";p(f?"right":"wrong"),i(e.id,f,{prompt:e.gapped,given:r,correct:e.answer})},children:[(0,D.jsx)("input",{className:"input","aria-label":"Missing word",value:r,onChange:m=>s(m.target.value),autoComplete:"off",autoCapitalize:"off",spellCheck:!1}),(0,D.jsx)("button",{className:"btn sm",disabled:!r.trim(),children:"Check"}),(0,D.jsx)(Xr,{hint:Td(e.answer)}),(0,D.jsx)(na,{onShow:()=>{i(e.id,!1,{prompt:e.gapped,given:r||"(shown)",correct:e.answer}),v(""),p("shown")}})]}),(0,D.jsx)(ft,{verdict:c,explain:c==="shown"?lb(e.answer):c==="right"?u:"",hint:Td(e.answer),onRetry:()=>{s(""),p(null)}})]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(ze,{as:"p",className:"small ex-instr",it:"Che cosa vuol dire?",en:"What does the sentence mean?",say:!1}),(0,D.jsx)("div",{className:"choice-col",children:e.options.map((m,b)=>(0,D.jsx)("button",{className:`opt wide ${l===b?b===e.answer?"right":"wrong":""}`,disabled:c==="right"||c==="shown",onClick:()=>{d(b);let f=b===e.answer;p(f?"right":"wrong"),i(e.id,f,{prompt:g,given:m,correct:e.options[e.answer]})},children:m},m))}),c!=="right"&&c!=="shown"&&(0,D.jsx)("div",{className:"row",children:(0,D.jsx)(na,{onShow:()=>{c===null&&i(e.id,!1,{prompt:g,given:"(shown)",correct:e.options[e.answer]}),d(e.answer),p("shown")}})}),(0,D.jsx)(ft,{verdict:c,explain:c==="shown"?e.options[e.answer]:c==="wrong"?e.explain:"",hint:e.hint,onRetry:()=>{d(null),p(null)}}),(c==="right"||c==="shown")&&(0,D.jsx)(ze,{as:"p",className:"serif ex-prompt",it:g,en:n.en})]})]})}
function GE({ex:e}){return e.mode==="images"?(0,D.jsx)(VE,{ex:e}):e.mode==="saved"?(0,D.jsx)(UE,{ex:e}):e.mode==="translate"?(0,D.jsx)(HE,{ex:e}):(0,D.jsx)(tC,{id:e.id,ex:e})}
function BE(){let{journey:e}=ge();return[...ub(e).map(a=>a.it),...(e.hook?e.hook.warmup:[]).map(a=>a.it),...rh(e.level).map(a=>a.word)]}
function HE({ex:e}){let{result:a,done:i,journey:t,words:o}=ge(),n=i.has(e.id),r=cb(),{state:s}=oe(),[l]=(0,Qe.useState)(()=>{let y=[],k=P=>y.some(z=>gt(z.answer)===gt(P)),_=P=>{var z,H;return(H=(z=e.items.find(V=>gt(V.answer)===gt(P)))==null?void 0:z.pic)!=null?H:iC[gt(P)]},x=P=>{var z,H;y.length<2&&!k(P.answer)&&y.push({...P,pic:(H=(z=P.pic)!=null?z:_(P.answer))!=null?H:"\u{1F4AC}"})},N=P=>P.kind!=="phrase"&&!/[.?!…]$/.test(P.it)&&P.it.trim().split(/\s+/).length<=3;return n?e.items.slice(0,2):(e.items.filter(P=>r(P.answer)).forEach(x),((P,z)=>[...P].sort((H,V)=>(_(z(V))?1:0)-(_(z(H))?1:0)))((o!=null?o:[]).filter(P=>N(P)&&r(P.it)),P=>P.it).forEach(P=>x({en:P.en,answer:P.it,alt:[gt(P.it)]})),bi(Object.values(s.cards).filter(P=>{var z;return((z=P.reps)!=null?z:0)>0&&N({it:P.word,kind:P.kind})}),Wi(e.id)).sort((P,z)=>(_(z.word)?1:0)-(_(P.word)?1:0)).forEach(P=>x({en:P.en,answer:P.word,alt:[gt(P.word)]})),(o!=null?o:[]).filter(N).forEach(P=>x({en:P.en,answer:P.it,alt:[gt(P.it)]})),e.items.forEach(x),y)}),[d,c]=(0,Qe.useState)(l.map(y=>n?y.answer:"")),[p,u]=(0,Qe.useState)(l.map(()=>n?"right":null)),[v,g]=(0,Qe.useState)(l.map(()=>!1)),[m,b]=(0,Qe.useState)(!1),f=p.every(y=>y==="right"||y==="shown"),h=()=>{let y=l.map((_,x)=>p[x]==="shown"?"shown":_l(d[x],_.answer,_.alt)==="wrong"?"wrong":"right");u(y);let k=y.every(_=>_==="right");(!m||k)&&a(e.id,k&&!m,{prompt:l.map(_=>_.en).join(", "),given:d.join(", "),correct:l.map(_=>_.answer).join(", ")}),k||b(!0)};return(0,D.jsxs)("section",{className:"translate",children:[(0,D.jsx)("h3",{className:"translate-title",children:t.level==="A1"?"Translate":"Traduci"}),(0,D.jsx)("ul",{className:"translate-list",children:l.map((y,k)=>{let _=p[k],x=_==="right"||_==="shown";return(0,D.jsxs)("li",{className:`translate-row ${_!=null?_:""}`,children:[(0,D.jsx)("span",{className:"translate-pic","aria-hidden":!0,children:y.pic}),(0,D.jsx)("span",{className:"translate-en",children:y.en}),(0,D.jsx)("input",{className:"input",lang:"it","aria-label":`\xAB${y.en}\xBB in Italian`,value:_==="shown"?y.answer:d[k],readOnly:x,onChange:N=>{let R=d.slice();R[k]=N.target.value,c(R),_==="wrong"&&u(p.map((P,z)=>z===k?null:P))},onKeyDown:N=>N.key==="Enter"&&d.every(R=>R.trim())&&h(),autoComplete:"off",autoCapitalize:"off",spellCheck:!1}),(0,D.jsx)("span",{className:"translate-mark","aria-hidden":!0,children:_==="right"?"\u2713":_==="wrong"?"\u2717":""}),!x&&(0,D.jsx)("button",{className:"link-btn tiny",type:"button",onClick:()=>g(v.map((N,R)=>N||R===k)),children:v[k]?Td(y.answer):"Hint"})]},k)})}),!f&&(0,D.jsxs)("div",{className:"row",children:[(0,D.jsx)("button",{className:"btn sm",onClick:h,disabled:!d.every((y,k)=>y.trim()||p[k]==="shown"),children:"Check"}),(0,D.jsx)(na,{onShow:()=>{m||a(e.id,!1,{prompt:l.map(y=>y.en).join(", "),given:d.join(", ")||"(shown)",correct:l.map(y=>y.answer).join(", ")}),b(!0),u(p.map(y=>y==="right"?y:"shown"))}})]})]})}
function tC({id:e,ex:a}){let{result:i,done:t}=ge(),[o,n]=(0,Qe.useState)(""),[r,s]=(0,Qe.useState)(t.has(e)?"right":null),[l,d]=(0,Qe.useState)(""),c=a.mode==="recall"?`How do you say \xAB${a.en}\xBB in Italian?`:a.sentence,[p,u]=(0,Qe.useState)(!1),v=je(),g=r==="right"||r==="shown",m=cb(),b=BE(),[f]=(0,Qe.useState)(()=>a.choices||t.has(e)||m(a.answer)?null:i2(a.answer,b,Wi(e)));if(f&&a.mode==="recall"&&!g)return(0,D.jsxs)("section",{className:"choose-word",children:[(0,D.jsx)(ze,{as:"p",className:"serif ex-prompt",it:`Come si dice \xAB${a.en}\xBB?`,en:c,say:!1}),(0,D.jsx)("div",{className:"row word-choices",role:"group","aria-label":"Choose the word",children:f.map(h=>(0,D.jsx)("button",{className:`btn sm ghost serif ${r==="wrong"&&o===h?"wrong":""}`,lang:"it",onClick:()=>{let y=h===a.answer;n(h),s(y?"right":"wrong"),i(e,y,{prompt:c,given:h,correct:a.answer})},children:h},h))}),(0,D.jsx)(na,{onShow:()=>{r===null&&i(e,!1,{prompt:c,given:"(shown)",correct:a.answer}),s("shown")}})]});if(f&&a.mode==="recall"&&g)return(0,D.jsx)("section",{className:"choose-word",children:(0,D.jsxs)("p",{className:"serif ex-prompt",lang:"it",children:[a.answer," ",(0,D.jsx)(ma,{text:a.answer})," \u2713"]})});if(f&&a.mode==="gap"&&(a={...a,choices:f}),a.choices&&a.mode==="gap"){let h=a.sentence.replace("___",g?a.answer:"\u2026");return(0,D.jsxs)("section",{className:"choose-word",children:[(0,D.jsxs)("p",{className:"serif ex-prompt",lang:"it",children:[a.sentence.split("___")[0],(0,D.jsx)("span",{className:`choose-gap ${g?"filled":""}`,children:g?a.answer:"\xA0"}),a.sentence.split("___")[1]," ",(0,D.jsxs)("span",{className:"sent-tools",children:[v&&(0,D.jsx)("button",{className:"say","aria-label":"Listen to this sentence",onClick:()=>xe(h,.9),children:(0,D.jsx)(Ne,{size:15})}),(0,D.jsx)("button",{className:"en-toggle","aria-pressed":p,"aria-label":"Show the English translation of this sentence",onClick:()=>u(!p),children:"EN"})]})]}),p&&(0,D.jsx)("p",{className:"small muted",children:a.en}),!g&&(0,D.jsx)("div",{className:"row word-choices",role:"group","aria-label":"Choose the word",children:a.choices.map(y=>(0,D.jsx)("button",{className:`btn sm ghost serif ${r==="wrong"&&o===y?"wrong":""}`,lang:"it",onClick:()=>{let k=y===a.answer;n(y),s(k?"right":"wrong"),i(e,k,{prompt:c,given:y,correct:a.answer})},children:y},y))}),r==="wrong"&&(0,D.jsxs)("p",{className:"small",style:{color:"var(--bad)"},children:["Not \xAB",o,"\xBB. Try another word!"]})]})}return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"ix-kicker",children:a.mode==="recall"?"Ricorda la parola":"Completa la frase"}),a.mode==="gap"?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)("p",{className:"serif ex-prompt",lang:"it",children:[a.sentence.replace("___",r==="right"||r==="shown"?`\xAB${a.answer}\xBB`:"_____")," ",(0,D.jsx)("button",{className:"en-toggle","aria-pressed":p,"aria-label":"Show the English translation of this sentence",onClick:()=>u(!p),children:"EN"})]}),p&&(0,D.jsx)("p",{className:"small muted",children:a.en})]}):(0,D.jsx)("p",{className:"serif ex-prompt",children:c}),a.from&&(0,D.jsxs)("p",{className:"tiny muted",children:["From your saved words: ",a.from]}),r!=="right"&&r!=="shown"&&(0,D.jsxs)("form",{className:"row",onSubmit:h=>{h.preventDefault();let y=_l(o,a.answer,a.alt);d(y==="accent"?" Watch the accent.":"");let k=y!=="wrong";s(k?"right":"wrong"),i(e,k,{prompt:c,given:o,correct:a.answer})},children:[(0,D.jsx)("input",{className:"input","aria-label":"Your answer",value:o,onChange:h=>n(h.target.value),autoComplete:"off",autoCapitalize:"off",spellCheck:!1}),(0,D.jsx)("button",{className:"btn sm",disabled:!o.trim(),children:"Check"}),(0,D.jsx)(Xr,{hint:Td(a.answer)}),(0,D.jsx)(na,{onShow:()=>{i(e,!1,{prompt:c,given:o||"(shown)",correct:a.answer}),d(""),s("shown")}})]}),(0,D.jsx)(ft,{verdict:r,explain:r==="right"?l.trim():r==="shown"?lb(a.answer):"",onRetry:()=>{n(""),s(null)}})]})}
function VE({ex:e}){let{result:a,done:i,image:t}=ge(),[o,n]=(0,Qe.useState)(null),[r,s]=(0,Qe.useState)(i.has(e.id)?Object.fromEntries(e.pairs.map(g=>[g.imageId,g.it])):{}),[l,d]=(0,Qe.useState)(!1),[c,p]=(0,Qe.useState)(!1),u=(0,Qe.useMemo)(()=>bi(e.pairs,Wi(e.id)+3),[e]),v=g=>{var b,f;if(!o)return;let m=((b=e.pairs.find(h=>h.imageId===g))==null?void 0:b.it)===o;if(m){let h={...r,[g]:o};s(h),Object.keys(h).length===e.pairs.length&&a(e.id,!0)}else a(e.id,!1,{prompt:e.prompt,given:o,correct:(f=e.pairs.find(h=>h.imageId===g))==null?void 0:f.it});d(!m),n(null)};return(0,D.jsxs)("section",{children:[(0,D.jsx)("p",{className:"ix-kicker",children:"Parole e immagini"}),(0,D.jsx)("p",{className:"serif ex-prompt",children:e.prompt}),(0,D.jsx)("p",{className:"small muted",children:"Tap a word, then its picture."}),(0,D.jsx)("div",{className:"word-bank",children:e.pairs.map(g=>(0,D.jsx)("button",{className:`tile ${o===g.it?"held":""}`,"aria-pressed":o===g.it,disabled:Object.values(r).includes(g.it),onClick:()=>n(g.it),children:g.it},g.it))}),(0,D.jsx)("div",{className:"img-match",children:u.map(g=>{var b;let m=t(g.imageId);return(0,D.jsxs)("button",{className:`img-choice ${r[g.imageId]?"done":""}`,onClick:()=>v(g.imageId),"aria-label":r[g.imageId]?`${m==null?void 0:m.alt}: ${r[g.imageId]}`:m==null?void 0:m.alt,children:[m!=null&&m.src&&!m.placeholder?(0,D.jsx)("img",{src:m.src,alt:""}):(0,D.jsx)("span",{className:"limg-placeholder small",children:m==null?void 0:m.alt}),(0,D.jsx)("span",{className:"img-label",children:(b=r[g.imageId])!=null?b:"?"})]},g.imageId)})}),l&&(0,D.jsx)(ft,{verdict:"wrong",explain:"That picture shows something else.",hint:e.hint}),Object.keys(r).length<e.pairs.length&&(0,D.jsx)(na,{onShow:()=>{a(e.id,!1,{prompt:e.prompt,given:"(shown)",correct:e.pairs.map(g=>g.it).join(", ")}),s(Object.fromEntries(e.pairs.map(g=>[g.imageId,g.it]))),d(!1),p(!0)}}),Object.keys(r).length===e.pairs.length&&(0,D.jsx)(ft,{verdict:c?"shown":"right",explain:e.explain})]})}
function UE({ex:e}){let{state:a}=oe(),{journey:i}=ge(),t=(0,Qe.useMemo)(()=>{let o=Object.values(a.cards).filter(s=>!s.word.includes(" ")&&s.word.length>2),n=[...Qm(i).map(s=>({it:Ye(s.it),en:s.en})),...da.flatMap(s=>s.modules.flatMap(l=>l.versions.flatMap(d=>d.reading.flat().map(c=>({it:Ye(c.it),en:c.en})))))];for(let s of bi(o,Wi(e.id))){let l=new RegExp(`(^|[^\\p{L}])${s.word}(?![\\p{L}])`,"iu"),d=n.find(c=>l.test(c.it)&&c.it!==s.example&&c.it.split(" ").length<=18);if(d)return{mode:"gap",sentence:d.it.replace(l,(c,p)=>`${p}___`),en:d.en,answer:s.word,from:`you saved \xAB${s.word}\xBB earlier; here it is in a new sentence`}}if(o[0])return{mode:"recall",en:o[0].en,answer:o[0].word,from:"a word from your deck"};let r=e.fallback[Wi(e.id)%e.fallback.length];return{mode:"gap",sentence:r.context,en:`(${r.en})`,answer:r.it}},[]);return(0,D.jsx)(tC,{id:e.id,ex:{...t,hint:t.from?`It's one of your saved words: it starts with \xAB${t.answer[0]}\xBB.`:e.hint,explain:e.explain}})}
function QE({ex:e}){let{result:a,done:i}=ge(),[t,o]=(0,Qe.useState)(i.has(e.id)?e.correct:null),n=t===e.correct;return(0,D.jsxs)("section",{children:[(0,D.jsx)(ze,{as:"p",className:"serif ex-prompt",it:"Quale frase suona giusta?",en:`Which one sounds right? (${e.en})`,say:!1}),(0,D.jsx)("div",{className:"choice-col",children:[e.a,e.b].map((r,s)=>(0,D.jsxs)("div",{className:"sounds-opt",children:[(0,D.jsx)("button",{className:`opt wide serif ${t===s?s===e.correct?"right":"wrong":""}`,disabled:n,onClick:()=>{o(s),a(e.id,s===e.correct,{prompt:e.en,given:r,correct:[e.a,e.b][e.correct]})},children:r}),(0,D.jsx)(ma,{text:r})]},s))}),!n&&(0,D.jsxs)("div",{className:"row",children:[t===null&&(0,D.jsx)(Xr,{hint:e.hint}),(0,D.jsx)(na,{onShow:()=>{t===null&&a(e.id,!1,{prompt:e.en,given:"(shown)",correct:[e.a,e.b][e.correct]}),o(e.correct)}})]}),t!==null&&(0,D.jsx)(ft,{verdict:n?"right":"wrong",explain:n?"":e.why,onRetry:()=>o(null)})]})}
function YE(e,a){var t;let i=[];for(let o of[...e.practice1,...e.practice2])o.kind!=="spotlight"&&a.has(o.id)&&i.push(o);for(let o of e.parts)for(let n of ht(o))n.type==="exercise"&&a.has(n.ex.id)&&i.push(n.ex),n.type==="tiles"&&a.has(n.id)&&i.push({id:n.id,kind:"build",en:n.en,tiles:n.tiles,extra:n.extra,tags:[],hint:"",explain:(t=n.note)!=null?t:""});return i}
function oC(){let{journey:e,missed:a}=ge(),[i]=(0,Qe.useState)(()=>YE(e,a).map(t=>({...t,id:`${t.id}~again`})));return(0,D.jsxs)("section",{className:"mistakes-review","aria-labelledby":"mr-title",children:[(0,D.jsx)("p",{className:"eyebrow",children:"Ripeti"}),(0,D.jsx)("h3",{id:"mr-title",className:"serif",children:"Your mistakes"}),i.length===0?(0,D.jsx)("p",{className:"muted",children:"No mistakes in this lesson so far. Nothing to repeat here."}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)("p",{className:"muted small",children:["The ",i.length===1?"exercise":`${i.length} exercises`," you got wrong earlier in this lesson, once more."]}),(0,D.jsx)("ol",{className:"exlist",children:i.map((t,o)=>(0,D.jsxs)("li",{className:"excard",children:[(0,D.jsx)("span",{className:"exnum",children:o+1}),(0,D.jsx)(Nl,{ex:t,grammar:e.grammar})]},t.id))})]})]})}
var mn=E(we());
var We=E(F()),nC={red:"rosso",blue:"blu",green:"verde",gold:"giallo"};
function rC({block:e}){let{result:a,done:i}=ge(),t=e.viruses.map(m=>e.wall.includes(m)),o=i.has(e.id),[n,r]=(0,mn.useState)(()=>new Set(o?t.flatMap((m,b)=>m?[b]:[]):[])),[s,l]=(0,mn.useState)(null),d=(0,mn.useRef)(0),c=(0,mn.useRef)(o),p=t.every((m,b)=>!m||n.has(b)),u=(m,b)=>{r(m),!c.current&&t.every((f,h)=>!f||m.has(h))&&(c.current=!0,a(e.id,b))},v=m=>{p||n.has(m)||(t[m]?u(new Set(n).add(m),d.current===0):(d.current++,l(null),requestAnimationFrame(()=>l(m))))},g=()=>{d.current++,u(new Set(t.flatMap((m,b)=>m?[b]:[])),!1)};return(0,We.jsxs)("section",{className:"ix ix-posters","aria-label":"Ricercati",children:[(0,We.jsxs)("div",{className:"pst-wall","aria-label":"Il muro",children:[(0,We.jsx)("p",{className:"ix-kicker",children:"Ricercati"}),(0,We.jsx)("ul",{children:e.wall.map(m=>(0,We.jsxs)("li",{children:[(0,We.jsx)(C2,{color:m}),(0,We.jsxs)("span",{className:"sr-only",children:["Ricercato: virus ",nC[m]]})]},m))})]}),(0,We.jsx)(ze,{as:"p",className:"pst-line",it:"Taglia i virus ricercati!",en:"Cut the wanted viruses!"}),(0,We.jsx)("ul",{className:"pst-cell","aria-label":"Dentro il batterio",children:e.viruses.map((m,b)=>(0,We.jsx)("li",{children:(0,We.jsxs)("button",{type:"button",className:`pst-v${n.has(b)?" is-cut":""}${s===b?" is-no":""}`,onClick:()=>v(b),onAnimationEnd:()=>s===b&&l(null),disabled:p||n.has(b),"aria-label":`Virus ${nC[m]}${n.has(b)?", tagliato":""}`,children:[n.has(b)?(0,We.jsx)(I2,{color:m}):(0,We.jsx)(_2,{color:m}),n.has(b)&&(0,We.jsx)(hb,{className:"pst-scissors"})]})},b))}),!p&&(0,We.jsx)("div",{className:"row",children:(0,We.jsx)(na,{onShow:g})}),p&&e.done&&(0,We.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,We.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),(0,We.jsx)(Po,{id:e.done.sourceId})]})]})}
function sC({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,mn.useState)(null),[n,r]=(0,mn.useState)(i.has(e.id)?1:0),s=(0,mn.useRef)(i.has(e.id)),l=t===null?null:e.cards[t],d=c=>{o(c),r(p=>p+1),s.current||(s.current=!0,a(e.id,!0))};return(0,We.jsxs)("section",{className:"ix ix-newposter","aria-label":"Una foto nuova",children:[(0,We.jsxs)("div",{className:"np-stage",children:[(0,We.jsx)(S2,{pic:l==null?void 0:l.pic,cut:!!l,className:"np-poster"},t!=null?t:"blank"),l&&(0,We.jsx)(hb,{className:"np-scissors"},`sc-${t}-${n}`),l&&(0,We.jsxs)("span",{className:"sr-only",children:["Sul poster: ",l.it]})]}),(0,We.jsx)("ul",{className:"np-cards","aria-label":"Scegli una foto",children:e.cards.map((c,p)=>(0,We.jsxs)("li",{children:[(0,We.jsx)("button",{type:"button",className:`np-card${t===p?" on":""}`,"aria-pressed":t===p,"aria-label":c.it,onClick:()=>d(p),children:(0,We.jsx)("span",{className:"np-pic","aria-hidden":!0,children:c.pic})}),(0,We.jsx)(ze,{as:"span",className:"serif np-label",it:c.it,en:c.en})]},c.it))}),l&&(0,We.jsxs)("div",{className:"np-says",role:"status",children:[(0,We.jsxs)("p",{className:"np-line",children:[(0,We.jsx)("span",{className:"fb-mark","aria-hidden":!0,children:"\u2713"})," ",(0,We.jsx)(ze,{as:"span",className:"serif",it:"Le forbici lo trovano e lo tagliano.",en:"The scissors find it and cut it."})]}),n<2&&(0,We.jsx)(ze,{as:"p",className:"serif np-more",it:"Prova un altro!",en:"Try another one!"})]},`says-${t}-${n}`),n>0&&e.done&&(0,We.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,We.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),(0,We.jsx)(Po,{id:e.done.sourceId})]})]})}
var ue=E(F()),KE=[{rate:.7,label:"Slow"},{rate:.85,label:"Normal"},{rate:1,label:"Fast"}];
function HookAns({block:e}){return(0,ue.jsx)(un,{line:{expression:"pleased",text:"You found the answer to my first question! "+e.en},optional:!1,side:"right"})}
var HA={"lego/anatra@A2":{"after":"a4","it":"Scale, sgabelli e assi da stiro: oggetti per la casa. I giocattoli sono arrivati dopo.","en":"Ladders, stools and ironing boards: things for the home. The toys came later."},"lego/anatra@A1":{"after":"a5","it":"Scale, sgabelli e assi da stiro. Non fa ancora giocattoli!","en":"Ladders, stools and ironing boards. No toys yet!"},"lego/mattoncino@A2":{"after":"b5","it":"Il segreto sono i tubi sotto il mattoncino, aggiunti nel 1958.","en":"The secret is the tubes under the brick, added in 1958."},"lego/mattoncino@A1":{"after":"b3","it":"Il segreto è sotto il mattoncino: i tubi!","en":"The secret is under the brick: the tubes!"},"lego/minifigure@A2":{"after":"c2","it":"Più di 8.000 personaggi, e ogni secondo ne nascono circa quindici!","en":"More than 8,000 characters, and about fifteen are made every second!"},"lego/minifigure@A1":{"after":"c1","it":"Più di 8.000!","en":"More than 8,000!"},"lego/crisi@A2":{"after":"a5","it":"LEGO faceva troppe cose: vestiti, gioielli, videogiochi, parchi e migliaia di pezzi speciali.","en":"LEGO was doing too many things: clothes, jewellery, video games, parks and thousands of special pieces."},"lego/crisi@A1":{"after":"a3","it":"LEGO fa troppe cose: vestiti, gioielli, videogiochi e tanti pezzi diversi.","en":"LEGO does too many things: clothes, jewellery, video games and lots of different pieces."},"lego/mondo@A2":{"after":"b4","it":"Più di nove miliardi: più minifigure che persone sulla Terra!","en":"More than nine billion: more minifigures than people on Earth!"},"lego/mondo@A1":{"after":"b3","it":"Più di nove miliardi! Più delle persone sulla Terra.","en":"More than nine billion! More than the people on Earth."},"draghi/perche@A2":{"after":"a2","it":"In tutti e tre, anche se quei popoli non avevano quasi contatti.","en":"In all three, even though those peoples had almost no contact."},"draghi/perche@A1":{"after":"a4","it":"In tutti e tre!","en":"In all three!"},"draghi/europei@A2":{"after":"a5","it":"Con l'astuzia: Krak ha riempito una pecora di zolfo, e il drago è esploso!","en":"With cunning: Krak filled a sheep with sulphur, and the dragon exploded!"},"draghi/europei@A1":{"after":"a5","it":"Con un'idea: una pecora con lo zolfo. Il drago è esploso!","en":"With an idea: a sheep full of sulphur. The dragon exploded!"},"draghi/asiatici@A2":{"after":"a3","it":"Soprattutto buona: in Cina il drago è un simbolo di forza e di fortuna, e porta la pioggia.","en":"Mostly good: in China the dragon is a symbol of strength and luck, and it brings the rain."},"draghi/asiatici@A1":{"after":"a2","it":"Buono! Il drago porta la pioggia.","en":"Good! The dragon brings the rain."},"draghi/famosi@A2":{"after":"a4","it":"Probabilmente Smaug, con i denti come spade. Sdentato, nel libro, è poco più grande di un topo!","en":"Probably Smaug, with teeth like swords. In the book, Toothless is hardly bigger than a mouse!"},"draghi/famosi@A1":{"after":"c2","it":"Sdentato! È piccolissimo, poco più grande di un topo.","en":"Toothless! He's tiny, hardly bigger than a mouse."},"draghi/se-esistessero@A2":{"after":"a4","it":"Sì, più o meno: il drago di Komodo è una lucertola gigante vera. Non vola e non sputa fuoco.","en":"Yes, sort of: the Komodo dragon is a real giant lizard. It doesn't fly or breathe fire."},"draghi/se-esistessero@A1":{"after":"a4","it":"Sì! Il drago di Komodo è vero: una lucertola gigante.","en":"Yes! The Komodo dragon is real: a giant lizard."}};
function withAns(e,a){let i=HA[e.id];if(!i)return a;let t=a.blocks.findIndex(o=>(o.type==="p"?o.sentences:o.type==="more"?o.blocks.flatMap(n=>n.type==="p"?n.sentences:[]):[]).some(n=>n.id===i.after));if(t<0)return a;let r=a.blocks.filter(o=>!(i.drop&&o.type==="reveal"&&o.id==="r-food")),l=r.findIndex(o=>o===a.blocks[t]);return{...a,blocks:[...r.slice(0,l+1),{type:"hookans",id:"hookans-"+e.id,q:e.hook.question,en:i.en,it:i.it},...r.slice(l+1)]}}
function hh({part:e0,intro:a}){let{result:i,journey:t}=ge(),e=withAns(t,e0),o=je(),[n,r]=(0,ro.useState)(!1),s=!1,[l,d]=(0,ro.useState)(.85),[c,p]=(0,ro.useState)(null),[u,v]=(0,ro.useState)(null),[g,m]=(0,ro.useState)({}),b=(0,ro.useRef)(0);(0,ro.useEffect)(()=>()=>Uo(),[]);let f=e.blocks.flatMap(_=>_.type==="p"?_.sentences.filter(x=>!x.bridge):[]),h=()=>{if(c){b.current++,Uo(),p(null);return}let _=++b.current,x=N=>{var R;if(_!==b.current||N>=f.length){_===b.current&&p(null);return}p(f[N].id),(R=document.querySelector(`[data-sid="${f[N].id}"]`))==null||R.scrollIntoView({block:"center",behavior:"smooth"}),xe(Ye(f[N].it),l,()=>x(N+1))};x(0)},y=e.blocks.find(_=>_.type==="evidence"&&_.id===u),k={showEn:n,highlight:s,rate:l,playing:c,pick:y&&y.type==="evidence"?{marked:g[y.id],onPick(_){var N,R;let x=_===y.answer;m(P=>({...P,[y.id]:{...P[y.id],[_]:x?"right":"wrong"}})),i(y.id,x,{prompt:y.q,given:(N=f.find(P=>P.id===_))==null?void 0:N.it,correct:(R=f.find(P=>P.id===y.answer))==null?void 0:R.it}),x&&setTimeout(()=>v(null),900)}}:null};return(0,ue.jsxs)("article",{className:"story",children:[(0,ue.jsxs)("header",{className:"story-head",children:[(0,ue.jsx)(Tg,{k:"story",t:`Story ${t.parts.indexOf(e0)+1} of ${t.parts.length}`}),(0,ue.jsx)("h2",{className:"story-title",children:e.title}),n&&(0,ue.jsx)("p",{className:"story-sub",children:e.titleEn})]}),(0,ue.jsxs)("div",{className:"story-tools",role:"toolbar","aria-label":"Reading tools",children:[o?(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("button",{className:`btn sm ${c?"":"ghost"}`,onClick:h,"aria-pressed":!!c,children:[(0,ue.jsx)(Ne,{size:15})," ",c?"Stop":"Listen"]}),(0,ue.jsxs)("label",{className:"speed",children:[(0,ue.jsx)("span",{className:"sr-only",children:"Playback speed"}),(0,ue.jsx)("select",{value:l,onChange:_=>d(Number(_.target.value)),children:KE.map(_=>(0,ue.jsx)("option",{value:_.rate,children:_.label},_.rate))})]})]}):(0,ue.jsx)("span",{className:"small muted",children:"Reading only: this browser has no Italian voice."}),(0,ue.jsx)("span",{className:"spacer"}),(0,ue.jsx)("button",{className:`chip ${n?"on":""}`,"aria-pressed":n,onClick:()=>r(!n),children:"EN"})]}),a,u&&(0,ue.jsx)("p",{className:"evidence-banner",role:"status",children:"Tap the sentence that proves it."}),e.blocks.map(function _(x,N){var R;switch(x.type){case"more":return(0,ue.jsx)(JE,{block:x,children:x.blocks.map(_)},x.id);case"p":return n?(0,ue.jsxs)("div",{className:"rx-book",children:[(0,ue.jsx)("div",{className:"rx-book-it",children:(0,ue.jsx)(Al,{sentences:x.sentences,mode:{...k,showEn:!1}})}),(0,ue.jsx)("div",{className:"rx-book-en",lang:"en","aria-label":"English",children:(0,ue.jsx)("p",{children:x.sentences.map(z=>z.en).filter(Boolean).join(" ")})})]},N):(0,ue.jsx)(Al,{sentences:x.sentences,mode:k},N);case"image":return(0,ue.jsx)(Oi,{id:x.imageId,className:x.float?`float-${x.float}${x.size?` ${x.size}`:""}`:"wide"},N);case"exercise":return(0,ue.jsx)("section",{className:"ix ix-exercise",children:(0,ue.jsx)(Nl,{ex:x.ex,grammar:t.grammar})},x.ex.id);case"reveal":return(0,ue.jsx)(U2,{block:x},x.id);case"hookans":return(0,ue.jsx)(HookAns,{block:x,level:t.level,showEn:n},x.id);case"tiles":return(0,ue.jsx)(uh,{id:x.id,en:x.en,tiles:x.tiles,extra:x.extra,note:x.note},x.id);case"hotspots":return(0,ue.jsx)(Q2,{block:x},x.id);case"evidence":return(0,ue.jsx)(Y2,{block:x,active:u===x.id,onActivate:P=>v(P?x.id:null),marked:(R=g[x.id])!=null?R:{}},x.id);case"audio":return(0,ue.jsx)(K2,{block:x,rate:l},x.id);case"investigate":return(0,ue.jsx)(J2,{block:x,mode:{...k,pick:null}},x.id);case"fox":return(0,ue.jsx)(un,{line:x.line,side:"right"},N);case"imagerow":return(0,ue.jsx)(X2,{block:x},N);case"mapquiz":return(0,ue.jsx)(Z2,{block:x},x.id);case"findit":return(0,ue.jsx)(eC,{block:x},x.id);case"zoom":return(0,ue.jsx)(A2,{block:x},x.id);case"basepair":return(0,ue.jsx)(N2,{block:x},x.id);case"guide":return(0,ue.jsx)(LvGuide,{block:x},x.id);case"then":return(0,ue.jsx)(LvThen,{block:x},x.id);case"market":return(0,ue.jsx)(LvMarket,{block:x},x.id);case"door":return(0,ue.jsx)(LvDoor,{block:x},x.id);case"drive":return(0,ue.jsx)(LvDrive,{block:x},x.id);case"sickle":return(0,ue.jsx)(LvSickle,{block:x},x.id);case"tree":return(0,ue.jsx)(LvTree,{block:x},x.id);case"paths":return(0,ue.jsx)(LvPaths,{block:x},x.id);case"line":return(0,ue.jsx)(LvLine,{block:x},x.id);case"voice":return(0,ue.jsx)(LvVoice,{block:x},x.id);case"readmore":return(0,ue.jsx)(LvMore,{block:x},x.id);case"spotdiff":return(0,ue.jsx)(T2,{block:x},x.id);case"useful":return(0,ue.jsx)(L2,{block:x},x.id);case"truefalse":return(0,ue.jsx)(lh,{block:x},x.id);case"match":return(0,ue.jsx)(ch,{block:x},x.id);case"posters":return(0,ue.jsx)(rC,{block:x},x.id);case"newposter":return(0,ue.jsx)(sC,{block:x},x.id);case"chat":return(0,ue.jsx)(Sl,{block:x},x.id);case"pickimage":return(0,ue.jsx)(q2,{block:x},x.id);case"lettergame":return(0,ue.jsx)(j2,{block:x},x.id);case"brick":return(0,ue.jsx)(O2,{block:x},x.id);case"minifig":return(0,ue.jsx)(W2,{block:x},x.id);case"decide":return(0,ue.jsx)(F2,{block:x},x.id);case"bigger":return(0,ue.jsx)(B2,{block:x},x.id);case"sort":return(0,ue.jsx)(G2,{block:x},x.id);case"quote":return(0,ue.jsx)($2,{block:x},x.id);case"vault":return(0,ue.jsx)(MkVault,{block:x},x.id);case"finish":return(0,ue.jsx)(MkFinish,{block:x},x.id);case"makeover":return(0,ue.jsx)(MkMake,{block:x},x.id);case"billboard":return(0,ue.jsx)(MkBill,{block:x},x.id);case"bars":return(0,ue.jsx)(MkBars,{block:x},x.id);case"salary":return(0,ue.jsx)(MkSalary,{block:x},x.id);case"seasons":return(0,ue.jsx)(MkSeasons,{block:x},x.id);case"portrait":return(0,ue.jsx)(MkPortrait,{block:x},x.id);case"steps":return(0,ue.jsx)(MkSteps,{block:x},x.id);case"weekday":return(0,ue.jsx)(MkWeekday,{block:x},x.id);case"cerealbox":return(0,ue.jsx)(MkCereal,{block:x},x.id);case"auction":return(0,ue.jsx)(MkAuction,{block:x},x.id);case"sketch":return(0,ue.jsx)(MkSketch,{block:x},x.id);case"shop":return(0,ue.jsx)(MkShop,{block:x},x.id);case"clock":return(0,ue.jsx)(MkClock,{block:x},x.id);case"altitude":return(0,ue.jsx)(MkAltitude,{block:x},x.id);case"pairs":return(0,ue.jsx)(MkPairs,{block:x},x.id);case"bacio":return(0,ue.jsx)(MkBacio,{block:x},x.id);case"stack":return(0,ue.jsx)(IgStack,{block:x},x.id);case"sealevel":return(0,ue.jsx)(IgSea,{block:x},x.id);case"icecore":return(0,ue.jsx)(IgCore,{block:x},x.id);case"dressup":return(0,ue.jsx)(IgDress,{block:x},x.id);case"teethbelt":return(0,ue.jsx)(IgTeeth,{block:x},x.id);case"nametags":return(0,ue.jsx)(IgNames,{block:x},x.id);case"gape":return(0,ue.jsx)(IgGape,{block:x},x.id);case"trap":return(0,ue.jsx)(IgTrap,{block:x},x.id);case"hut":return(0,ue.jsx)(IgHut,{block:x},x.id);case"craft":return(0,ue.jsx)(IgCraft,{block:x},x.id);case"paint":return(0,ue.jsx)(IgPaint,{block:x},x.id);case"suspects":return(0,ue.jsx)(IgSuspects,{block:x},x.id);case"timeline":return(0,ue.jsx)(IgTimeline,{block:x},x.id);case"crossing":return(0,ue.jsx)(IeCrossing,{block:x},x.id);case"shell":return(0,ue.jsx)(IeShell,{block:x},x.id);case"beaks":return(0,ue.jsx)(IeBeaks,{block:x},x.id);case"drought":return(0,ue.jsx)(IeDrought,{block:x},x.id);case"drift":return(0,ue.jsx)(IeDrift,{block:x},x.id);case"tapwood":return(0,ue.jsx)(IeTap,{block:x},x.id);case"scale":return(0,ue.jsx)(IeScale,{block:x},x.id);case"jobs":return(0,ue.jsx)(IeJobs,{block:x},x.id);case"eggguess":return(0,ue.jsx)(IeEgg,{block:x},x.id);case"counter":return(0,ue.jsx)(IeCount,{block:x},x.id);case"height":return(0,ue.jsx)(IeHeight,{block:x},x.id);case"layers":return(0,ue.jsx)(IeLayers,{block:x},x.id);case"islandrule":return(0,ue.jsx)(IeRule,{block:x},x.id);case"skyscale":return(0,ue.jsx)(AaSky,{block:x},x.id);case"vent":return(0,ue.jsx)(AaVent,{block:x},x.id);case"compass":return(0,ue.jsx)(AaCompass,{block:x},x.id);case"dam":return(0,ue.jsx)(AaDam,{block:x},x.id);case"leak":return(0,ue.jsx)(AaLeak,{block:x},x.id);case"bower":return(0,ue.jsx)(AaBower,{block:x},x.id);case"weave":return(0,ue.jsx)(AaWeave,{block:x},x.id);case"orbweb":return(0,ue.jsx)(AaOrb,{block:x},x.id);case"thread":return(0,ue.jsx)(AaThread,{block:x},x.id);case"giftcal":return(0,ue.jsx)(MkGift,{block:x},x.id)}})]})}
function JE({block:e,children:a}){let[i,t]=(0,ro.useState)(!1);return(0,ue.jsxs)("section",{className:`ix more ${i?"open":""}`,"aria-labelledby":`${e.id}-t`,children:[(0,ue.jsx)("p",{className:"ix-kicker",children:"Facoltativo \xB7 optional"}),(0,ue.jsx)("p",{id:`${e.id}-t`,className:"serif more-title",children:e.label}),(0,ue.jsx)("p",{className:"small muted",children:e.en}),i?(0,ue.jsx)("div",{className:"more-body",children:a}):(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsx)("div",{className:"row",children:(0,ue.jsx)("button",{className:"btn sm",onClick:()=>t(!0),"aria-expanded":!1,children:"Reveal: learn more"})}),(0,ue.jsx)("p",{className:"small muted more-skip",children:"Or end the story here: the button below takes you to the last exercise."})]})]})}
var Eo=E(we());
var le=E(F()),kb="draghi:my-dragon",fh=[{id:"rosso",it:"rosso",en:"red",hex:"#c0472b"},{id:"verde",it:"verde",en:"green",hex:"#3d7f3a"},{id:"blu",it:"blu",en:"blue",hex:"#2e62b3"},{id:"nero",it:"nero",en:"black",hex:"#3a3a3e"},{id:"dorato",it:"dorato",en:"golden",hex:"#d6a628"},{id:"viola",it:"viola",en:"purple",hex:"#7446ad"}],nM=fh.filter(e=>["rosso","verde","nero","dorato"].includes(e.id)),mC=[{id:"piccolo",it:"piccolo",en:"small"},{id:"grande",it:"grande",en:"big"},{id:"gigantesco",it:"gigantesco",en:"gigantic"}],hC=[{id:"fuoco",it:"fuoco",en:"fire"},{id:"ghiaccio",it:"ghiaccio",en:"ice"},{id:"fulmini",it:"fulmini",en:"lightning"}],gC=[{id:"pipistrello",it:"ali di pipistrello",en:"bat wings"},{id:"strappate",it:"ali strappate",en:"tattered wings"},{id:"nessuna",it:"senza ali",en:"no wings"}],rM=["Brina","Fumo","Lampo","Scintilla","Tempesta","Cenere","Ombra","Smeraldo","Grandine","Brace","Zaffiro","Vulcano","Nebbia","Tuono","Rubino","Bufera"],sM={name:"",colour:"rosso",size:"grande",breath:"fuoco",wings:"pipistrello",horns:"dritte"},Ll=(e,a)=>{var i;return(i=e.find(t=>t.id===a))!=null?i:e[0]};
function vh(e){let a=Ll(fh,e.colour),i=Ll(mC,e.size),t=Ll(hC,e.breath),o=Ll(gC,e.wings),n=e.name.trim()||"\u2026",r=[`Il mio drago si chiama ${n}.`,`\xC8 un drago ${i.it} e ${a.it}.`,o.id==="nessuna"?"Non ha le ali.":`Ha le ${o.it}.`,`Sputa ${t.it}!`],s=[`My dragon is called ${n}.`,`It's a ${i.en}, ${a.en} dragon.`,o.id==="nessuna"?"It has no wings.":`It has ${o.en}.`,`It breathes ${t.en}!`];return{it:r.join(" "),en:s.join(" ")}}
var lM={piccolo:.5,grande:.76,gigantesco:1},cM={"bg-landscape.jpg":"images/09fd81f2d63d.webp","body-blu.webp":"images/04d16b93108f.webp","body-dorato.webp":"images/6bcb9dd9d701.webp","body-nero.webp":"images/512efc440f78.webp","body-rosso.webp":"images/efd64d4014a0.webp","body-verde.webp":"images/d1f3cedda0f0.webp","body-viola.webp":"images/0db497703dd5.webp","fx-fire.webp":"images/49e22215315a.webp","fx-ice.webp":"images/201002e7398a.webp","fx-light.webp":"images/d6834f334f1a.webp","horn-branch.webp":"images/b30e4dbc2a45.webp","horn-curved.webp":"images/207f3a47616a.webp","horn-straight.webp":"images/60bf39e15bf0.webp","wing-bat-blu.webp":"images/8b054433044b.webp","wing-bat-dorato.webp":"images/b09b4299a9ca.webp","wing-bat-nero.webp":"images/4c41511e65a6.webp","wing-bat-rosso.webp":"images/2ea6f4307973.webp","wing-bat-verde.webp":"images/fcc3e01c4b0f.webp","wing-bat-viola.webp":"images/14e79cf84762.webp","wing-tatter-blu.webp":"images/64cb4a467265.webp","wing-tatter-dorato.webp":"images/bafb89646db6.webp","wing-tatter-nero.webp":"images/52b4e33899bc.webp","wing-tatter-rosso.webp":"images/37831e41fab0.webp","wing-tatter-verde.webp":"images/d6485171d138.webp","wing-tatter-viola.webp":"images/53230249d8b1.webp"},Rd=e=>{var a;return(a=cM[e])!=null?a:""},Tl=905,qt={w:591,h:304,x:20,y:Tl-304},dM=330,pM=520,uM={pipistrello:{file:e=>`wing-bat-${e}.webp`,w:186,h:167,root:[176,14]},strappate:{file:e=>`wing-tatter-${e}.webp`,w:189,h:167,root:[178,14]}},mM={dritte:{file:"horn-straight.webp",w:130,h:105,base:[122,100],at:[528,26],rot:0,scale:1,flip:!0},curve:{file:"horn-curved.webp",w:120,h:95,base:[112,22],at:[500,14],rot:24,scale:1.1},cervo:{file:"horn-branch.webp",w:134,h:126,base:[126,123],at:[508,32],rot:0,scale:1}},uC={fuoco:{file:"fx-fire.webp",w:299,h:117,tip:[2,97]},ghiaccio:{file:"fx-ice.webp",w:286,h:117,tip:[3,102]},fulmini:{file:"fx-light.webp",w:294,h:118,tip:[4,95]}};
function bh({d:e,fill:a,zoom:i}){var c,p;let t=Ll(fh,e.colour).id,o=(c=lM[e.size])!=null?c:.76,n=uM[e.wings],r=mM[e.horns],s=(p=uC[e.breath])!=null?p:uC.fuoco,l=[qt.x+570,qt.y+70],d="0 0 900 1000";if(i){let u=n?dM:r?pM:qt.y-20,v=(N,R)=>[330+(N-330)*o,Tl+(R-Tl)*o],[g,m]=v(qt.x+10,u),[b,f]=v(l[0]+(s.w-s.tip[0])*.6,Tl+30),h=Math.min(900,Math.max(b-g,(f-m)*1.1)*1.04),y=(g+b)/2,k=(m+f)/2,_=Math.max(0,Math.min(900-h,y-h/2)),x=Math.max(0,Math.min(1e3-h,k-h/2));d=`${_.toFixed(0)} ${x.toFixed(0)} ${h.toFixed(0)} ${h.toFixed(0)}`}return(0,le.jsxs)("svg",{viewBox:d,preserveAspectRatio:a?"xMidYMid slice":void 0,className:"dragon-art",role:"img","aria-label":vh(e).en,children:[(0,le.jsx)("image",{href:Rd("bg-landscape.jpg"),width:"900",height:"1000",preserveAspectRatio:"xMidYMid slice"}),(0,le.jsxs)("g",{transform:`translate(330 ${Tl}) scale(${o}) translate(-330 ${-Tl})`,children:[n&&(0,le.jsx)("g",{transform:`translate(${qt.x+428} ${qt.y+108}) rotate(48) scale(1.45) translate(${-n.root[0]} ${-n.root[1]})`,children:(0,le.jsx)("image",{href:Rd(n.file(t)),width:n.w,height:n.h})}),r&&(0,le.jsx)("g",{transform:`translate(${qt.x+r.at[0]} ${qt.y+r.at[1]}) rotate(${r.rot}) scale(${r.scale}) translate(${-r.base[0]} ${-r.base[1]})`,children:(0,le.jsx)("image",{href:Rd(r.file),width:r.w,height:r.h,transform:r.flip?`translate(${r.w} 0) scale(-1 1)`:void 0})}),(0,le.jsx)("image",{href:Rd(`body-${t}.webp`),x:qt.x,y:qt.y,width:qt.w,height:qt.h}),(0,le.jsx)("image",{href:Rd(s.file),x:l[0]-s.tip[0],y:l[1]-s.tip[1],width:s.w,height:s.h})]})]})}
function gh({label:e,en:a,opts:i,value:t,onPick:o,swatch:n}){return(0,le.jsxs)("div",{className:"dm-choice",role:"group","aria-label":a,children:[(0,le.jsx)("p",{className:"dm-label",children:e}),(0,le.jsx)("div",{className:"row",style:{gap:6},children:i.map(r=>(0,le.jsxs)("button",{type:"button",className:`chip ${t===r.id?"on":""}`,"aria-pressed":t===r.id,title:r.en,onClick:()=>o(r.id),children:[n&&(0,le.jsx)("span",{className:"dm-swatch",style:{background:n(r.id)},"aria-hidden":"true"}),r.it]},r.id))})]})}
function fC({journey:e,value:a,onChange:i}){var f;let{state:t,addAtlas:o}=oe(),n=je(),[r,s]=(0,Eo.useState)(a!=null?a:sM),[l,d]=(0,Eo.useState)(!1),c=(0,Eo.useRef)(!0);(0,Eo.useEffect)(()=>{if(c.current){c.current=!1;return}let h=setTimeout(()=>i(r),500);return()=>clearTimeout(h)},[r]);let p=(h,y)=>s(k=>({...k,[h]:y})),u=(0,Eo.useMemo)(()=>vh(r),[r]),v=(f=t.atlas)==null?void 0:f.find(h=>h.id===kb),g=!!(v!=null&&v.dragon)&&JSON.stringify(v.dragon)===JSON.stringify(r),m=r.name.trim().length>0,b=()=>{i(r),o(vC(e,r))};return(0,le.jsxs)("section",{className:"yours dragon-maker",children:[(0,le.jsxs)("header",{className:"story-head",children:[(0,le.jsx)("p",{className:"eyebrow",children:"Esercizi"}),(0,le.jsx)("h2",{className:"story-title",children:"Crea il tuo drago"})]}),(0,le.jsxs)("div",{className:"dm-grid",children:[(0,le.jsxs)("figure",{className:"dm-stage",children:[(0,le.jsx)(bh,{d:r}),(0,le.jsx)("figcaption",{className:"dm-name serif",children:r.name.trim()||"Come si chiama?"})]}),(0,le.jsxs)("div",{className:"dm-controls",children:[(0,le.jsxs)("div",{className:"dm-choice",children:[(0,le.jsx)("label",{className:"dm-label",htmlFor:"dm-name",children:"Il nome"}),(0,le.jsxs)("div",{className:"row",style:{gap:6},children:[(0,le.jsx)("input",{id:"dm-name",className:"input dm-input",value:r.name,maxLength:24,autoComplete:"off",spellCheck:!1,placeholder:"Scrivi il nome\u2026",onChange:h=>p("name",h.target.value)}),(0,le.jsx)("button",{type:"button",className:"btn sm ghost","aria-label":"A name at random",title:"A name at random",onClick:()=>{let h=rM.filter(y=>y!==r.name);p("name",h[Math.floor(Math.random()*h.length)])},children:"\u{1F3B2}"})]})]}),(0,le.jsx)(gh,{label:"Il colore",en:"Colour",opts:nM,value:r.colour,onPick:h=>p("colour",h),swatch:h=>Ll(fh,h).hex}),(0,le.jsx)(gh,{label:"Quanto \xE8 grande?",en:"Size",opts:mC,value:r.size,onPick:h=>p("size",h)}),(0,le.jsx)(gh,{label:"Che cosa sputa?",en:"What it breathes",opts:hC,value:r.breath,onPick:h=>p("breath",h)}),(0,le.jsx)(gh,{label:"Le ali",en:"Wings",opts:gC,value:r.wings,onPick:h=>p("wings",h)})]})]}),(0,le.jsxs)("div",{className:"dm-text",children:[(0,le.jsxs)("p",{className:"serif",lang:"it",style:{margin:0},children:[u.it," ",n&&(0,le.jsx)("button",{className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe(u.it,.85),children:(0,le.jsx)(Ne,{size:14})})," ",(0,le.jsx)(ba,{open:l,onClick:()=>d(!l)})]}),l&&(0,le.jsx)("span",{className:"en-reveal",children:u.en})]}),(0,le.jsxs)("div",{className:"row dm-save",children:[(0,le.jsx)("button",{className:"btn accent",disabled:!m||g,onClick:b,children:g?"\u2713 In Discoveries":v?"Update my specimen in Discoveries":"Add my dragon to Discoveries"}),!m&&(0,le.jsx)("span",{className:"small muted",children:"Give your dragon a name first."}),v&&(0,le.jsx)(ae,{href:"/atlas",className:"link-btn",children:"Open Discoveries"})]})]})}
function vC(e,a){let i=vh(a);return{id:kb,lessonId:e.id,title:a.name.trim(),fact:i.it,topic:e.atlas.topic,place:"Il mio drago",era:"",href:`/courses/${e.lessonKey}`,image:{src:"",alt:i.en,title:a.name.trim(),creator:"",license:"",sourceUrl:""},sources:[],savedAt:new Date().toISOString(),collectible:"specimen",tags:["dragons","fantasy"],dragon:a}}
function bC({journey:e,value:a,onBack:i}){var p;let{state:t,addAtlas:o}=oe(),[n,r]=(0,Eo.useState)(!1),s=(p=t.atlas)==null?void 0:p.find(u=>u.id===kb),l=a!=null?a:s==null?void 0:s.dragon;if(!l||!l.name.trim())return(0,le.jsxs)("section",{className:"funfact collect-specimen",children:[(0,le.jsx)("p",{className:"eyebrow",children:"Un esemplare \xB7 your specimen"}),(0,le.jsx)("h2",{className:"story-title",children:"Il tuo drago"}),(0,le.jsx)("p",{className:"story-sub",children:"This module's collectible is the dragon you create yourself."}),(0,le.jsx)("button",{className:"btn accent",onClick:i,children:"Create my dragon"})]});let d=vh(l),c=!!(s!=null&&s.dragon)&&JSON.stringify(s.dragon)===JSON.stringify(l);return(0,le.jsxs)("section",{className:"funfact collect-specimen dm-specimen",children:[(0,le.jsxs)("div",{className:"fact-fox",children:[(0,le.jsx)(Pe,{size:120,expression:e.fox.end.expression,className:"fact-fox-img"}),(0,le.jsx)("p",{className:"fact-fox-bubble",children:e.fox.end.text})]}),(0,le.jsx)("p",{className:"eyebrow",children:"Un esemplare \xB7 your specimen"}),(0,le.jsx)("h2",{className:"story-title",children:l.name}),(0,le.jsxs)("div",{className:"fact-body",children:[(0,le.jsx)("div",{className:"fact-frame dm-round",children:(0,le.jsx)(bh,{d:l,fill:!0,zoom:!0})}),(0,le.jsxs)("div",{className:"fact-text",children:[(0,le.jsxs)("p",{className:"serif fact-it",children:[d.it," ",(0,le.jsx)(ba,{open:n,onClick:()=>r(!n)})]}),n&&(0,le.jsx)("p",{className:"fact-en",children:d.en}),(0,le.jsxs)("div",{className:"row fact-actions",children:[(0,le.jsx)("button",{className:"btn accent",disabled:c,onClick:()=>o(vC(e,l)),children:c?"\u2713 In your collection":s?"Update it in Discoveries":"Add to Discoveries"}),(0,le.jsx)("button",{className:"link-btn",onClick:i,children:"Change my dragon"}),s&&(0,le.jsx)(ae,{href:"/atlas",className:"link-btn",children:"Open Discoveries"})]})]})]})]})}
var it=E(we());
var L=E(F());
function Ib({id:e,size:a=40}){var t;let i=rs[e].icon;return i.startsWith("svg:")?(0,L.jsx)("svg",{className:"ing-svg",viewBox:"0 0 40 40",width:a,height:a,"aria-hidden":"true",children:(t=hM[i.slice(4)])!=null?t:(0,L.jsx)("circle",{cx:"20",cy:"20",r:"12",fill:"#ddd"})}):(0,L.jsx)("span",{className:"ing-emoji",style:{fontSize:a*.8,width:a,height:a},"aria-hidden":"true",children:i})}
var hM={mozzarella:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("ellipse",{cx:"20",cy:"31",rx:"14",ry:"3",fill:"#000",opacity:"0.08"}),(0,L.jsx)("circle",{cx:"20",cy:"20",r:"12",fill:"#fbfaf4",stroke:"#d9d3c2",strokeWidth:"1.5"}),(0,L.jsx)("path",{d:"M12 16 Q16 11 22 12",fill:"none",stroke:"#fff",strokeWidth:"3",strokeLinecap:"round"}),(0,L.jsx)("path",{d:"M17 7 Q20 4 23 7 L21 9 Z",fill:"#f2efe4",stroke:"#d9d3c2"})]}),ricotta:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M6 22 H34 L31 33 H9 Z",fill:"#c98a4b",stroke:"#8a5a2b",strokeWidth:"1.2"}),(0,L.jsx)("path",{d:"M8 22 Q10 12 20 11 Q30 12 32 22 Z",fill:"#fbf8ef",stroke:"#ddd5c1",strokeWidth:"1.2"}),(0,L.jsx)("circle",{cx:"15",cy:"17",r:"1.2",fill:"#e9e2cf"}),(0,L.jsx)("circle",{cx:"23",cy:"15",r:"1.2",fill:"#e9e2cf"}),(0,L.jsx)("circle",{cx:"26",cy:"19",r:"1.2",fill:"#e9e2cf"})]}),pepe:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M8 28 Q20 20 32 28 Q20 34 8 28 Z",fill:"#efe6d2"}),[[13,25],[17,23],[21,24],[25,26],[15,28],[20,28],[24,29],[28,28],[18,20],[23,21]].map(([e,a],i)=>(0,L.jsx)("circle",{cx:e,cy:a,r:"2.1",fill:i%3?"#2b2420":"#4a3b31"},i))]}),lievito:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M8 18 L20 12 L32 18 L32 28 L20 34 L8 28 Z",fill:"#e8cf96",stroke:"#b8975a",strokeWidth:"1.2"}),(0,L.jsx)("path",{d:"M8 18 L20 24 L32 18 M20 24 V34",fill:"none",stroke:"#b8975a",strokeWidth:"1.2"})]}),zafferano:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M20 34 Q19 24 14 12 M20 34 Q21 24 26 12 M20 34 Q20 22 20 9",fill:"none",stroke:"#c0391b",strokeWidth:"2.6",strokeLinecap:"round"}),(0,L.jsx)("circle",{cx:"14",cy:"12",r:"2",fill:"#e05a1e"}),(0,L.jsx)("circle",{cx:"26",cy:"12",r:"2",fill:"#e05a1e"}),(0,L.jsx)("circle",{cx:"20",cy:"9",r:"2",fill:"#e05a1e"})]}),sfoglia:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M6 14 L30 10 L34 26 L10 30 Z",fill:"#f2d675",stroke:"#c9a84a",strokeWidth:"1.2"}),(0,L.jsx)("path",{d:"M9 18 L31 14 M10 22 L32 18 M11 26 L33 22",stroke:"#e4c25c",strokeWidth:"1"})]}),zucchero:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("rect",{x:"8",y:"18",width:"11",height:"11",rx:"1.5",fill:"#fff",stroke:"#d6d0c4"}),(0,L.jsx)("rect",{x:"20",y:"18",width:"11",height:"11",rx:"1.5",fill:"#fff",stroke:"#d6d0c4"}),(0,L.jsx)("rect",{x:"14",y:"7",width:"11",height:"11",rx:"1.5",fill:"#fff",stroke:"#d6d0c4"})]}),savoiardi:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("rect",{x:"5",y:"13",width:"30",height:"8",rx:"4",fill:"#e8b96a",stroke:"#b7863e",transform:"rotate(-8 20 17)"}),(0,L.jsx)("rect",{x:"5",y:"22",width:"30",height:"8",rx:"4",fill:"#efc57a",stroke:"#b7863e",transform:"rotate(4 20 26)"}),(0,L.jsx)("circle",{cx:"12",cy:"15",r:"0.9",fill:"#fff"}),(0,L.jsx)("circle",{cx:"20",cy:"14",r:"0.9",fill:"#fff"}),(0,L.jsx)("circle",{cx:"16",cy:"25",r:"0.9",fill:"#fff"}),(0,L.jsx)("circle",{cx:"26",cy:"26",r:"0.9",fill:"#fff"})]}),cacao:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("path",{d:"M6 30 Q20 12 34 30 Z",fill:"#6b3f26"}),(0,L.jsx)("path",{d:"M12 26 Q20 18 28 26",fill:"none",stroke:"#86553a",strokeWidth:"1.5"})]})};
function yC(e,a){let i=2166136261;for(let o of a)i=Math.imul(i^o.charCodeAt(0),16777619);let t=[...e];for(let o=t.length-1;o>0;o--){i=Math.imul(i^i>>>13,1274126177)>>>0;let n=i%(o+1);[t[o],t[n]]=[t[n],t[o]]}return t}
function gM(e,a){var i;return{id:_b(e.id),lessonId:(i=a==null?void 0:a.id)!=null?i:e.lessonKey,title:e.title,fact:e.intro.it,topic:"Cultura e cucina",place:e.region,era:"",href:`/courses/${e.lessonKey}`,image:{src:"",alt:e.titleEn,title:e.title,creator:"",license:"",sourceUrl:""},sources:[],savedAt:new Date().toISOString(),collectible:"recipe",tags:["food","italy"],recipe:e.id}}
function wC({journey:e,cooked:a,onCooked:i}){let t=xb(e.lessonKey).filter(o=>o.game);return t.length?(0,L.jsx)(L.Fragment,{children:t.map(o=>(0,L.jsx)(fM,{r:o,done:a.includes(o.id),onDone:()=>i(o.id)},o.id))}):null}
function fM({r:e,done:a,onDone:i}){let t=e.game,[o,n]=(0,it.useState)(!1),[r,s]=(0,it.useState)(a?"ready":"pick"),l=(0,it.useMemo)(()=>yC([...t.pick,...t.wrong.map(z=>z.id)],e.id),[t,e.id]),[d,c]=(0,it.useState)([]),[p,u]=(0,it.useState)(!1),[v,g]=(0,it.useState)(()=>{let z=yC(t.order.map((H,V)=>V),e.id+"steps");return z.every((H,V)=>H===V)?[...z.slice(1),z[0]]:z}),[m,b]=(0,it.useState)(null),[f,h]=(0,it.useState)(!1),y=(z,H)=>{h(!1),g(V=>{let q=[...V],[S]=q.splice(z,1);return q.splice(H,0,S),q})},k=z=>{var S;if(m===null)return;let H=(S=document.elementFromPoint(z.clientX,z.clientY))==null?void 0:S.closest("[data-slot]");if(!H)return;let V=Number(H.dataset.slot),q=v.indexOf(m);V!==q&&y(q,V)},_=()=>b(null),x=t.wrong.filter(z=>d.includes(z.id)),N=t.pick.filter(z=>!d.includes(z)),R=z=>{u(!1),c(H=>H.includes(z)?H.filter(V=>V!==z):[...H,z])},P=v.every((z,H)=>z===H);return(0,L.jsxs)("section",{className:"cook card",children:[(0,L.jsxs)("div",{className:"cook-head",children:[(0,L.jsx)("span",{className:"cook-dish","aria-hidden":"true",children:e.icon}),(0,L.jsxs)("div",{style:{minWidth:0},children:[(0,L.jsx)("p",{className:"eyebrow",style:{margin:0},children:"In cucina \xB7 cook it yourself"}),(0,L.jsx)("h3",{className:"cook-title",children:e.title}),(0,L.jsx)("p",{className:"topic-en",style:{margin:0},children:e.titleEn})]}),(0,L.jsx)("span",{className:"spacer"}),(0,L.jsx)(ba,{open:o,onClick:()=>n(!o),label:"Show the English for the cooking game"})]}),(0,L.jsxs)("ol",{className:"cook-steps","aria-label":"Steps",children:[(0,L.jsx)("li",{className:r==="pick"?"on":"done",children:"1 \xB7 Gli ingredienti"}),(0,L.jsx)("li",{className:r==="order"?"on":r==="ready"?"done":"",children:"2 \xB7 Il procedimento"}),(0,L.jsx)("li",{className:r==="ready"?"on":"",children:"3 \xB7 Buon appetito!"})]}),r==="pick"&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("p",{className:"cook-ask",children:["Che cosa serve? Scegli gli ingredienti giusti e mettili nella pentola.",o&&(0,L.jsx)("span",{className:"en-reveal",children:"What do you need? Pick the right ingredients and put them in the pot."})]}),(0,L.jsx)("div",{className:"cook-grid",children:l.map(z=>{let H=d.includes(z),V=p&&H&&t.wrong.some(q=>q.id===z);return(0,L.jsxs)("button",{type:"button",className:`ing-tile ${H?"on":""} ${V?"bad":""}`,"aria-pressed":H,onClick:()=>R(z),children:[(0,L.jsx)(Ib,{id:z,size:46}),(0,L.jsx)("span",{lang:"it",className:"ing-it",children:rs[z].it}),o&&(0,L.jsx)("span",{className:"ing-en",children:rs[z].en})]},z)})}),(0,L.jsxs)("div",{className:"cook-pot","aria-live":"polite",children:[(0,L.jsx)("span",{className:"pot-in",children:d.map(z=>(0,L.jsx)(Ib,{id:z,size:58},z))}),(0,L.jsxs)("svg",{viewBox:"0 0 120 70",className:"pot-svg","aria-hidden":"true",children:[(0,L.jsx)("path",{d:"M10 22 H110 V52 Q110 66 96 66 H24 Q10 66 10 52 Z",fill:"#5b4a3c"}),(0,L.jsx)("rect",{x:"4",y:"18",width:"112",height:"8",rx:"4",fill:"#6f5b4a"}),(0,L.jsx)("rect",{x:"0",y:"28",width:"12",height:"5",rx:"2.5",fill:"#6f5b4a"}),(0,L.jsx)("rect",{x:"108",y:"28",width:"12",height:"5",rx:"2.5",fill:"#6f5b4a"})]}),d.length===0&&(0,L.jsx)("span",{className:"pot-empty tiny",children:"la pentola \xE8 vuota"})]}),p&&(x.length>0||N.length>0)&&(0,L.jsxs)("div",{className:"cook-fox",children:[(0,L.jsx)(Pe,{size:56,expression:"thinking"}),(0,L.jsxs)("div",{children:[x.map(z=>(0,L.jsxs)("p",{style:{margin:"0 0 4px"},children:[(0,L.jsx)("b",{children:rs[z.id].it}),": ",z.why.it,o&&(0,L.jsx)("span",{className:"en-reveal",children:z.why.en})]},z.id)),N.length>0&&(0,L.jsxs)("p",{style:{margin:0},children:[N.length>1?`Mancano ancora ${N.length} ingredienti.`:"Manca ancora un ingrediente.",o&&(0,L.jsxs)("span",{className:"en-reveal",children:["Still missing: ",N.length," ingredient",N.length>1?"s":"","."]})]})]})]}),(0,L.jsxs)("div",{className:"row",children:[(0,L.jsx)("button",{className:"btn accent",disabled:d.length===0,onClick:()=>{u(!0),x.length===0&&N.length===0&&s("order")},children:"Controlla gli ingredienti"}),(0,L.jsx)("button",{className:"btn ghost",onClick:()=>{c([...t.pick]),u(!1)},children:"Show me the answer"})]})]}),r==="order"&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("p",{className:"cook-ask",children:["Perfetto! Ora metti i passaggi in ordine: trascinali su e gi\xF9.",o&&(0,L.jsx)("span",{className:"en-reveal",children:"Perfect! Now put the steps in order: drag them up and down."})]}),(0,L.jsx)("ol",{className:"cook-sort",onPointerMove:k,onPointerUp:_,onPointerCancel:_,children:v.map((z,H)=>(0,L.jsxs)("li",{"data-slot":H,className:`${m===z?"lifted":""} ${f?z===H?"good":"bad":""}`,onPointerDown:V=>{if(!V.target.closest("button")){V.preventDefault();try{V.currentTarget.parentElement.setPointerCapture(V.pointerId)}catch{}b(z),h(!1)}},children:[(0,L.jsx)("span",{className:"num",children:H+1}),(0,L.jsxs)("span",{className:"cook-sort-text",children:[t.order[z].it,o&&(0,L.jsx)("span",{className:"en-reveal",children:t.order[z].en})]}),(0,L.jsxs)("span",{className:"cook-sort-move",children:[(0,L.jsx)("button",{type:"button",className:"icon-btn sm","aria-label":"Move up",disabled:H===0,onClick:()=>y(H,H-1),children:"\u2191"}),(0,L.jsx)("button",{type:"button",className:"icon-btn sm","aria-label":"Move down",disabled:H===v.length-1,onClick:()=>y(H,H+1),children:"\u2193"})]}),(0,L.jsx)("span",{className:"cook-grip","aria-hidden":"true",children:"\u283F"})]},z))}),f&&!P&&(0,L.jsxs)("p",{className:"cook-hint",children:["Quasi! I passaggi in rosso non sono al posto giusto.",o&&(0,L.jsx)("span",{className:"en-reveal",children:"Almost! The steps in red are not in the right place."})]}),(0,L.jsxs)("div",{className:"row",children:[(0,L.jsx)("button",{className:"btn accent",onClick:()=>{h(!0),P&&(s("ready"),i())},children:"Controlla l'ordine"}),(0,L.jsx)("button",{className:"btn ghost",onClick:()=>{g(t.order.map((z,H)=>H)),h(!0)},children:"Show me the answer"})]})]}),r==="ready"&&(0,L.jsxs)("div",{className:"cook-ready",children:[(0,L.jsx)("span",{className:"cook-ready-dish","aria-hidden":"true",children:e.icon}),(0,L.jsxs)("div",{children:[(0,L.jsx)("p",{className:"serif",style:{fontSize:"1.4rem",margin:"0 0 4px"},children:"\xC8 pronto! Buon appetito!"}),(0,L.jsxs)("p",{className:"muted",style:{margin:0},children:[e.title," is ready. At the end of the lesson you can add the recipe to your cookbook."]})]})]})]})}
function kC({r:e}){let[a,i]=(0,it.useState)(!1);return(0,L.jsxs)("article",{className:"recipe-page",children:[(0,L.jsxs)("header",{className:"recipe-top",children:[(0,L.jsx)("span",{className:"recipe-dish","aria-hidden":"true",children:e.icon}),(0,L.jsxs)("div",{style:{minWidth:0},children:[(0,L.jsx)("h2",{className:"recipe-title",children:e.title}),(0,L.jsx)("p",{className:"topic-en",style:{margin:0},children:e.titleEn})]}),(0,L.jsx)("span",{className:"spacer"}),(0,L.jsx)(ba,{open:a,onClick:()=>i(!a),label:"Show the English for this recipe"})]}),(0,L.jsxs)("p",{className:"recipe-meta",children:[(0,L.jsxs)("span",{children:["\u{1F4CD} ",e.region]}),(0,L.jsxs)("span",{children:["\u{1F465} Per ",e.serves," persone",a?` \xB7 serves ${e.serves}`:""]}),(0,L.jsxs)("span",{children:["\u23F1 ",e.time.it,a?` \xB7 ${e.time.en}`:""]})]}),e.image&&(0,L.jsx)("figure",{className:"recipe-photo",children:(0,L.jsx)("img",{src:e.image.src,alt:e.image.alt})}),(0,L.jsxs)("p",{className:"recipe-intro serif",children:[e.intro.it,a&&(0,L.jsx)("span",{className:"en-reveal",children:e.intro.en})]}),(0,L.jsxs)("div",{className:"recipe-cols",children:[(0,L.jsxs)("section",{children:[(0,L.jsx)("h3",{className:"recipe-h",children:"Ingredienti"}),(0,L.jsx)("ul",{className:"recipe-ings",children:e.ingredients.map(t=>(0,L.jsxs)("li",{children:[(0,L.jsx)(Ib,{id:t.id,size:30}),(0,L.jsxs)("span",{children:[(0,L.jsx)("b",{lang:"it",children:rs[t.id].it.replace(/^(il|lo|la|i|gli|le|l') ?/,"")})," ",(0,L.jsx)("span",{className:"muted",children:t.qty}),a&&(0,L.jsxs)("span",{className:"en-reveal",children:[rs[t.id].en,", ",t.qtyEn]})]})]},t.id))})]}),(0,L.jsxs)("section",{children:[(0,L.jsx)("h3",{className:"recipe-h",children:"Procedimento"}),(0,L.jsx)("ol",{className:"recipe-steps",children:e.steps.map((t,o)=>(0,L.jsxs)("li",{children:[t.it,a&&(0,L.jsx)("span",{className:"en-reveal",children:t.en})]},o))})]})]}),e.tip&&(0,L.jsxs)("div",{className:"recipe-tip",children:[(0,L.jsx)(Pe,{size:52,expression:"pleased"}),(0,L.jsxs)("p",{style:{margin:0},children:[(0,L.jsx)("b",{children:"Il consiglio della volpe:"})," ",e.tip.it,a&&(0,L.jsx)("span",{className:"en-reveal",children:e.tip.en})]})]})]})}
function xC({journey:e,cooked:a}){let i=xb(e.lessonKey);return(0,L.jsxs)("section",{className:"funfact recipe-reward",children:[(0,L.jsxs)("div",{className:"fact-fox",children:[(0,L.jsx)(Pe,{size:120,expression:e.fox.end.expression,className:"fact-fox-img"}),(0,L.jsx)("p",{className:"fact-fox-bubble",children:e.fox.end.text})]}),i.map(t=>(0,L.jsx)(bM,{r:t,journey:e,cooked:!t.game||a.includes(t.id)},t.id))]})}
function vM({r:e}){return e.image?(0,L.jsx)("figure",{className:"rr-photo",children:(0,L.jsx)("img",{src:e.image.src,alt:e.image.alt})}):(0,L.jsx)("div",{className:"rr-plate",role:"img","aria-label":e.titleEn,children:(0,L.jsx)("span",{"aria-hidden":"true",children:e.icon})})}
function bM({r:e,journey:a,cooked:i}){var c;let{state:t,addAtlas:o}=oe(),[n,r]=(0,it.useState)(!1),[s,l]=(0,it.useState)(!1),d=!!((c=t.atlas)!=null&&c.some(p=>p.id===_b(e.id)));return(0,L.jsxs)("div",{className:"rr-one",children:[(0,L.jsx)("p",{className:"eyebrow",children:e.game?"Cucinata da te \xB7 cooked by you":"Una ricetta \xB7 a recipe"}),(0,L.jsx)("h2",{className:"story-title",children:i?"Complimenti, ce l'hai fatta!":e.title}),(0,L.jsxs)("div",{className:"fact-body",children:[(0,L.jsx)(vM,{r:e}),(0,L.jsxs)("div",{className:"fact-text",children:[(0,L.jsxs)("p",{className:"serif fact-it",children:[i&&e.game?(0,L.jsxs)(L.Fragment,{children:["Hai preparato la ricetta ",(0,L.jsxs)("b",{children:["\xAB",e.title,"\xBB"]}),". ",e.intro.it]}):i?e.intro.it:(0,L.jsxs)(L.Fragment,{children:["Prepara la ricetta ",(0,L.jsxs)("b",{children:["\xAB",e.title,"\xBB"]})," in \xABEsercizi\xBB, e poi potrai aggiungerla al tuo ricettario."]})," ",(0,L.jsx)(ba,{open:n,onClick:()=>r(!n)})]}),n&&(0,L.jsx)("p",{className:"fact-en",children:i&&e.game?`You made ${e.titleEn}. ${e.intro.en}`:i?e.intro.en:`Make the recipe \xAB${e.titleEn}\xBB in \xABEsercizi\xBB, then you can add it to your cookbook.`}),(0,L.jsx)("button",{className:"btn sm ghost",onClick:()=>l(!s),children:s?"Close the recipe":"See the recipe"}),i&&(0,L.jsxs)("div",{className:"rr-add",children:[(0,L.jsx)("img",{src:jd,alt:"",className:"rr-book-sm"}),(0,L.jsxs)("div",{style:{minWidth:0},children:[d?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("p",{className:"serif",style:{margin:"0 0 4px"},children:"\u2713 \xC8 nel tuo ricettario! Puoi aggiungere altre ricette pi\xF9 avanti, negli altri moduli."}),n&&(0,L.jsx)("p",{className:"fact-en",style:{margin:"0 0 6px"},children:"It's in your cookbook! You can add more recipes later, in other modules."})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("p",{className:"serif",style:{margin:"0 0 6px"},children:"Vuoi aggiungerla al tuo ricettario?"}),n&&(0,L.jsx)("p",{className:"fact-en",style:{margin:"0 0 6px"},children:"Do you want to add it to your cookbook?"})]}),(0,L.jsxs)("div",{className:"row",style:{gap:10,flexWrap:"wrap"},children:[!d&&(0,L.jsx)("button",{className:"btn accent sm",onClick:()=>o(gM(e,a)),children:"Add to my cookbook"}),(0,L.jsx)(ae,{href:"/atlas#cookbook",className:"link-btn",children:"View the cookbook in Discoveries"})]})]})]})]})]}),s&&(0,L.jsx)("div",{className:"rr-open",children:(0,L.jsx)(kC,{r:e})})]})}
function _C(){var r;let{state:e}=oe(),[a,i]=(0,it.useState)(null),t=new Set(((r=e.atlas)!=null?r:[]).filter(s=>s.recipe&&qd(s.recipe)).map(s=>s.recipe)),o=s=>{let[l,d]=s.lessonKey.split("/"),c=da.find(u=>u.id===l),p=c==null?void 0:c.modules.find(u=>u.id===d);return{c,m:p}},n=a?qd(a):void 0;return(0,L.jsxs)("div",{className:"cookbook",children:[(0,L.jsxs)("aside",{className:"cookbook-cover",children:[(0,L.jsx)("img",{src:jd,alt:"Il mio ricettario italiano, an old Italian cookbook with olives, tomatoes and a country villa on the cover"}),(0,L.jsxs)("p",{className:"serif cookbook-count",children:[t.size," di ",Dd.length," ricette"]})]}),(0,L.jsx)("div",{className:"cookbook-pages",children:n&&t.has(n.id)?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("button",{className:"link-btn",onClick:()=>i(null),children:"\u2190 Indice"}),(0,L.jsx)(kC,{r:n})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("ul",{className:"cookbook-index",children:Dd.map(s=>{let{c:l,m:d}=o(s),c=t.has(s.id);return(0,L.jsx)("li",{children:c?(0,L.jsxs)("button",{type:"button",className:"ci-row",onClick:()=>i(s.id),children:[(0,L.jsx)("span",{className:"ci-dish","aria-hidden":"true",children:s.icon}),(0,L.jsxs)("span",{className:"ci-name",children:[(0,L.jsx)("b",{className:"serif",children:s.title}),(0,L.jsx)("span",{className:"topic-en",children:s.titleEn})]})]}):(0,L.jsxs)("div",{className:"ci-row locked",children:[(0,L.jsx)("span",{className:"ci-dish","aria-hidden":"true",children:"\u{1F512}"}),(0,L.jsx)("span",{className:"ci-name",children:(0,L.jsx)("b",{className:"serif",children:s.title})})]})},s.id)})})]})})]})}
var IC=E(we());
var aa=E(F());
function CC({journey:e,courseId:a}){var v,g,m;let{state:i,addAtlas:t}=oe(),{image:o}=ge(),n=e.funFact,r=`${e.id}:fact`,s=(v=i.atlas)==null?void 0:v.some(b=>b.id===r),[l,d]=(0,IC.useState)(!1),c=o(n.imageId),p=e.sources.filter(b=>n.sourceIds.includes(b.id)),u=()=>{var f,h,y,k,_,x,N;let b={id:r,lessonId:e.id,title:n.title,fact:n.factEn,topic:e.atlas.topic,place:e.atlas.place,era:e.atlas.era,href:`/courses/${e.lessonKey}`,image:{src:c&&!c.placeholder?c.src:"",alt:(f=c==null?void 0:c.alt)!=null?f:"",title:(h=c==null?void 0:c.title)!=null?h:"",creator:(y=c==null?void 0:c.creator)!=null?y:"",license:(k=c==null?void 0:c.license)!=null?k:"",sourceUrl:(_=c==null?void 0:c.sourceUrl)!=null?_:""},sources:p.map(R=>({label:R.label,url:R.url})),savedAt:new Date().toISOString(),collectible:(x=n.kind)!=null?x:"fact",tags:(N=n.tags)!=null?N:[e.atlas.topic.toLowerCase()],...n.original?{original:n.original}:{}};t(b),d(!0)};return(0,aa.jsxs)("section",{className:`funfact collect-${(g=n.kind)!=null?g:"fact"}`,children:[(0,aa.jsx)(Tg,{k:"atlas",t:yM[(m=n.kind)!=null?m:"fact"]}),(0,aa.jsx)("h2",{className:"story-title",children:n.title}),(0,aa.jsx)("p",{className:"story-sub",children:n.titleEn}),(0,aa.jsxs)("div",{className:"fact-body",children:[(0,aa.jsx)("div",{className:"fact-frame",children:n.original?(0,aa.jsx)(Cb,{o:n.original}):(0,aa.jsx)(Oi,{id:n.imageId,className:"fact-img"})}),(0,aa.jsxs)("div",{className:"fact-text",children:[(0,aa.jsx)("div",{className:"serif fact-it",children:(0,aa.jsx)(Al,{sentences:[{id:"fact",it:n.fact,en:n.factEn}],mode:{showEn:!1,highlight:!1,rate:.9}})}),p.length>0&&!1&&(0,aa.jsxs)("p",{className:"tiny muted",children:["Sources:"," ",p.map((b,f)=>(0,aa.jsxs)("span",{children:[f>0&&" \xB7 ",(0,aa.jsx)("a",{href:b.url,target:"_blank",rel:"noreferrer",children:b.label})]},b.id))]}),(0,aa.jsxs)("div",{className:"row fact-actions",children:[(0,aa.jsxs)("span",{className:"atlas-add-wrap",children:[(0,aa.jsx)("button",{className:`btn ${s?"ghost saved":"atlas-add"} ${l?"pop":""}`,disabled:s,onClick:u,"aria-live":"polite",children:s?"\u2713 In your collection":(0,aa.jsxs)(aa.Fragment,{children:[(0,aa.jsx)("span",{className:"atlas-add-icon","aria-hidden":"true",children:"\u2726"})," Add to Discoveries"]})}),l&&(0,aa.jsx)("span",{className:"atlas-burst","aria-hidden":"true",children:Array.from({length:10},(b,f)=>(0,aa.jsx)("i",{style:{"--a":`${f*36}deg`}},f))})]}),s&&(0,aa.jsx)(ae,{href:"/atlas",className:"link-btn",children:"Open Discoveries"})]})]})]})]})}
var yM={fact:"Un fatto curioso \xB7 a fun fact for your Discoveries",artifact:"Un reperto \xB7 an artifact for your Discoveries",letter:"Un messaggio dal passato \xB7 a message from the past for your Discoveries",map:"Una mappa \xB7 a map for your Discoveries",specimen:"Un esemplare \xB7 a specimen for your Discoveries",quote:"Una citazione \xB7 a quote for your Discoveries",recipe:"Una ricetta \xB7 a recipe for your cookbook",journal:"Il diario \xB7 a page for your journal",world:"Il tuo mondo \xB7 your world",city:"La tua citt\xE0 \xB7 your city"};
function Cb({o:e,small:a}){return(0,aa.jsxs)("figure",{className:`orig-plaque ${a?"small":""}`,children:[(0,aa.jsx)("span",{className:"orig-lang",children:e.langName}),(0,aa.jsx)("blockquote",{lang:e.lang,className:"orig-text",children:e.text}),e.ref&&(0,aa.jsx)("figcaption",{className:"orig-ref",children:e.ref})]})}
var U=E(F()),SC=eo.findIndex(e=>e.key==="fact");
function yh({journey:e,courseTitle:a,courseId:i,levelSwitch:t}){var pa,Pa,ui,bt,yt,xi,Ot;let{state:o,ready:n,saveJourney:r,addMistake:s,recordLesson:l,recordGrammarAnswers:d}=oe(),[c]=Nd(),p=(pa=o.journeys)==null?void 0:pa[e.id],[u,v]=(0,ki.useState)(null),[g,m]=(0,ki.useState)(null),b=(0,ki.useRef)(null),f=(0,ki.useRef)(!1);(0,ki.useEffect)(()=>{f.current&&(f.current=!1,requestAnimationFrame(()=>ih(b.current)))}),(0,ki.useEffect)(()=>{var X;if(n&&!u){let J,PT=0,SB={};if(e.patterns){let L=SUBS(e.level);if(p&&p.subIdx!=null&&L[p.subIdx]&&L[p.subIdx].id===p.stepId){J=p.stepId;PT=L[p.subIdx].part}else{let cu=-1,at="";Object.values(o.journeys||{}).forEach(jn=>{jn&&jn.lv===e.level&&jn.subIdx!=null&&jn.lessonId!==e.id&&(jn.subAt||"")>at&&(at=jn.subAt,cu=jn.subIdx)});let ix=Math.max(0,Math.min(L.length-1,cu+1));J=L[ix].id;PT=L[ix].part;SB={subIdx:ix,subAt:new Date().toISOString(),lv:e.level}}}else J=p!=null&&p.stepId&&Ld(e).includes(p.stepId)&&!p.completedAt?p.stepId:l2(e,o);let Sa=p!=null&&p.words&&!p.completedAt?p.words:(X=e.makeItYours.blocks)!=null&&X.some(tt=>tt.type==="words")?f2(e,o):void 0;let rc={...p!=null?p:{lessonId:e.id,stage:0,done:[],missed:[],updatedAt:new Date().toISOString()},stepId:J,part:PT,...SB,words:Sa};v(rc),SB.subIdx!=null&&r(rc)}},[n,p,u,e,o]);let h=(0,ki.useMemo)(()=>c2(e,u==null?void 0:u.stepId,(u==null?void 0:u.part)||0),[e,u==null?void 0:u.stepId,u==null?void 0:u.part]),y=(0,ki.useCallback)(X=>{let J={...X,updatedAt:new Date().toISOString()};v(J),r(J)},[r]),k=(0,ki.useMemo)(()=>Qm(h),[h]),SD=(0,ki.useRef)(new Set()),_=(0,ki.useMemo)(()=>u?{journey:h,image:X=>h.images.find(J=>J.id===X),sentence:X=>k.find(J=>J.id===X),done:new Set(u.done.filter(X=>SD.current.has(X))),missed:new Set(u.missed),words:u.words,result(X,J,Sa){var tt,ee;J&&SD.current.add(X);v(_e=>{var Xe;if(!_e)return _e;let Je={..._e,done:J&&!_e.done.includes(X)?[..._e.done,X]:_e.done,missed:!J&&!_e.missed.includes(X)?[..._e.missed,X]:_e.missed,updatedAt:new Date().toISOString()};return r(Je),!J&&!_e.missed.includes(X)&&((Xe=eo[_e.stage])==null?void 0:Xe.key)==="practice2"&&Je.missed.filter(ii=>h.practice2.some($d=>$d.id===ii)).length===2&&m(Date.now()),Je}),!J&&(Sa!=null&&Sa.correct)&&s({lessonKey:h.lessonKey,stepId:/spotlight|sounds|build|t-/.test(X)?h.grammar.stepId:"",prompt:(tt=Sa.prompt)!=null?tt:"",given:(ee=Sa.given)!=null?ee:"",correct:Sa.correct})}}:null,[u,h,k,r,s]);let pnv=dd=>{if(!u)return;let pL=SUBS(e.level),pI=Math.max(0,Math.min(pL.length-1,(u.subIdx||0)+dd)),pW=pL[pI],pC=Xe=>h.practice1.some(Zq=>Xe===Zq.id||Xe.startsWith(Zq.id+"#")),pR={...u,stepId:pW.id,part:pW.part,subIdx:pI,subAt:new Date().toISOString(),lv:e.level,done:u.done.filter(Xe=>!pC(Xe)),missed:u.missed.filter(Xe=>!pC(Xe)),updatedAt:new Date().toISOString()};v(pR),r(pR)};if(!n||!u||!_)return(0,U.jsx)("div",{className:"narrow section muted",children:"Loading\u2026"});let x=X=>{let J={...u,stage:X};if(X>=SC&&!u.completedAt){J.completedAt=new Date().toISOString();let Sa=Xe=>{let ya=Xe.filter(ii=>J.done.includes(ii)||J.missed.includes(ii));return ya.length?Math.round(100*ya.filter(ii=>!J.missed.includes(ii)).length/ya.length):100},tt=h.parts.flatMap(Xe=>ht(Xe).filter(ya=>ya.type==="reveal"||ya.type==="evidence").map(ya=>"id"in ya?ya.id:"")),ee=["spotlight-check",...[...h.practice1,...h.practice2].filter(Xe=>Xe.tags.some(ya=>ya.startsWith("grammar:"))).map(Xe=>Xe.id),...h.parts.flatMap(Xe=>ht(Xe).flatMap(ya=>ya.type==="tiles"?[ya.id]:[]))];l({lessonKey:h.lessonKey,level:h.level,comprehension:Sa(tt),grammar:Sa(ee)},h.grammar.stepId);let Je=h.practice1.filter(Xe=>Xe.kind!=="spotlight"&&Xe.tags.includes(`grammar:${h.grammar.stepId}`)).flatMap(Xe=>Xe.kind==="chat"?Xe.block.turns.map((ya,ii)=>`${Xe.id}#${ii}`):[Xe.id]).filter(Xe=>J.done.includes(Xe)||J.missed.includes(Xe));d(h.grammar.stepId,Je.map(Xe=>!J.missed.includes(Xe)),!1)}y(J),m(null),f.current=!0},N=eo[Math.min(u.stage,eo.length-1)].key,P={hook:"Start reading",part1:"Continue the story",part2:"To the exercises",practice1:"On to the last part of the story",part3:"To the last exercise",yours:h.makeItYours.creator==="dragon"?"See your specimen":h.makeItYours.creator==="recipe"?"See your recipes":`See your ${({fact:"fun fact",artifact:"artifact",letter:"message from the past",map:"map",specimen:"specimen",quote:"quote"})[h.funFact.kind||"fact"]||"Atlas find"}`}[N],z=h.lessonKey.split("/")[1],H=et(i),q=(H?H.modules.slice(H.modules.findIndex(X=>X.id===z)+1).filter(X=>!X.comingSoon):[])[0],S=da.findIndex(X=>X.id===i),C=[...da.slice(S+1),...da.slice(0,Math.max(S,0))].find(X=>X.id!==i&&al(X)),O=q?(0,U.jsx)(ae,{className:"btn accent",href:`/courses/${i}/${q.id}`,children:"Next lesson \u2192"}):(0,U.jsx)(ae,{className:"btn accent",href:C?`/courses/${C.id}`:"/courses",children:"Next course \u2192"}),K=h.practice1.filter(X=>X.kind!=="spotlight").map(X=>X.id),me=h.parts.flatMap(X=>ht(X).flatMap(J=>J.type==="exercise"?[J.ex.id]:J.type==="posters"||J.type==="newposter"?[J.id]:[])),Ee=[...K,...me].every(X=>u.done.includes(X))&&![...K,...me].some(X=>u.missed.includes(X));return(0,U.jsx)(pn.Provider,{value:_,children:(0,U.jsxs)("div",{className:`journey ${c.motion?"motion":"still"} ${h.plainKickers?"plain-ix":""} level-${h.level.toLowerCase()}`,ref:b,children:[(0,U.jsxs)("div",{className:"journey-top narrow",children:[(0,U.jsxs)("nav",{className:"small muted crumbs","aria-label":"Breadcrumb",children:[(0,U.jsx)(ae,{href:`/courses/${i}`,children:a})," \xB7 ",t!=null?t:h.level]}),(0,U.jsx)(wM,{stage:u.stage,onJump:X=>x(X),reached:eo.length-1})]}),(0,U.jsxs)("div",{className:"stage narrow",children:[N==="hook"&&(0,U.jsx)(kM,{journey:h,prediction:u.prediction,onPredict:X=>y({...u,prediction:X})}),N==="part1"&&(0,U.jsx)(hh,{part:h.parts[0],intro:h.fox.part1?(0,U.jsx)(un,{line:h.fox.part1,tip:"part1",lesson:h.lessonKey}):void 0}),N==="part2"&&(0,U.jsx)(hh,{part:h.parts[1]}),N==="practice1"&&(0,U.jsxs)(U.Fragment,{children:[h.patterns&&u.stepId&&Di[u.stepId]&&(0,U.jsx)(PatParts,{stepId:u.stepId,part:u.part||0}),(0,U.jsx)(Md,{title:h.patterns?void 0:h.labels.practice1,eyebrow:"Pattern",items:h.practice1,intro:h.patterns?void 0:(0,U.jsx)(un,{line:h.fox.practice,tip:"practice",lesson:h.lessonKey})})]}),N==="part3"&&(0,U.jsx)(U.Fragment,{children:(0,U.jsx)(hh,{part:h.parts[2]})}),N==="practice2"&&(0,U.jsx)(Md,{eyebrow:"Ripasso",title:h.labels.practice2,items:h.practice2,intro:g?(0,U.jsx)(un,{line:h.fox.afterHard,tip:"afterHard",lesson:h.lessonKey}):void 0}),N==="practice2"&&(0,U.jsx)(oC,{}),N==="yours"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Tg,{k:"practice",t:h.makeItYours.creator?"Make it yours":"Exercises"}),h.makeItYours.creator&&h.fox.yours&&(0,U.jsx)(un,{line:h.fox.yours,tip:"yours",lesson:h.lessonKey}),h.makeItYours.creator==="dragon"&&(0,U.jsx)(fC,{journey:h,value:u.dragon,onChange:X=>y({...u,dragon:X})}),h.makeItYours.creator==="recipe"&&(0,U.jsx)(wC,{journey:h,cooked:(Pa=u.cooked)!=null?Pa:[],onCooked:X=>{var J;return y({...u,cooked:[...((J=u.cooked)!=null?J:[]).filter(Sa=>Sa!==X),X]})}}),(ui=h.makeItYours.blocks)==null?void 0:ui.map(X=>{var J;return X.type==="exercise"?(0,U.jsx)("section",{className:"ix ix-exercise",children:(0,U.jsx)(Nl,{ex:X.ex,grammar:h.grammar})},X.ex.id):X.type==="words"?(J=u.words)!=null&&J.length?(0,U.jsx)(y2,{id:X.id,words:u.words},X.id):null:X.type==="match"?(0,U.jsx)(ch,{block:X},X.id):X.type==="chat"?(0,U.jsx)(Sl,{block:X},X.id):(0,U.jsx)(lh,{block:X},X.id)}),h.makeItYours.creator==="dragon"||(bt=h.makeItYours.blocks)!=null&&bt.some(X=>X.type!=="words")?null:(0,U.jsx)(RebuildSents,{journey:h})]}),N==="fact"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(o2,{perfect:!!Ee,next:h.makeItYours.creator==="recipe"?{it:"Ora, ecco una ricetta per te!",en:"Now, here's a recipe for you!"}:h.makeItYours.creator==="dragon"?{it:"Ora, ecco il tuo drago!",en:"Now, here's your dragon!"}:(a=>({it:`Ora ${a[0]} per le tue scoperte.`,en:`Now, ${a[1]} for your Discoveries.`}))({fact:["un fatto curioso","a fun fact"],artifact:["un reperto","an artifact"],letter:["un messaggio dal passato","a message from the past"],map:["una mappa","a map"],specimen:["un esemplare","a specimen"],quote:["una citazione","a quote"]}[h.funFact.kind||"fact"]||["qualcosa","something"])}),h.makeItYours.creator==="dragon"?(0,U.jsx)(bC,{journey:h,value:u.dragon,onBack:()=>x(eo.findIndex(X=>X.key==="yours"))}):h.makeItYours.creator==="recipe"?(0,U.jsx)(xC,{journey:h,cooked:(Ot=u.cooked)!=null?Ot:[]}):(0,U.jsx)(CC,{journey:h,courseId:i}),(0,U.jsxs)("div",{className:"finish-choice",children:[(0,U.jsx)("p",{className:"serif",children:"Lesson complete. What next?"}),(0,U.jsxs)("div",{className:"row",children:[O,(0,U.jsx)("button",{className:"btn ghost",onClick:()=>x(eo.findIndex(X=>X.key==="practice2")),children:"Review Exercise (optional)"})]})]})]}),N==="practice2"&&(0,U.jsxs)("div",{className:"stage-nav",children:[(0,U.jsx)("button",{className:"btn ghost",onClick:()=>x(SC),children:"\u2190 Back to your Discoveries find"}),(0,U.jsx)("span",{className:"spacer"}),O]}),P&&(0,U.jsxs)("div",{className:"stage-nav",children:[u.stage>0&&(0,U.jsx)("button",{className:"btn ghost",onClick:()=>x(u.stage-1),children:"\u2190 Back"}),(0,U.jsx)("span",{className:"spacer"}),(0,U.jsxs)("button",{className:"btn accent",onClick:()=>x(u.stage+1),children:[P," \u2192"]})]})]},u.stage)]})})}
function RebuildSents({journey:e}){let a=(0,Li.useMemo)(()=>{let t=xE(e).filter(s=>s.en).map(s=>{let n=Ye(s.it).trim();return{it:n,en:s.en,w:n.split(/\s+/)}}).filter(s=>s.w.length>=3&&s.w.length<=10),o=[],n=Math.min(3,t.length);for(let r=0;r<n;r++){let s=t[Math.floor((r+.5)*t.length/n)];o.some(l=>l.it===s.it)||o.push(s)}return o},[e]);return a.length===0?null:(0,D.jsxs)("section",{className:"ix",children:[(0,D.jsx)(ze,{as:"p",className:"serif",it:"Ricostruisci le frasi.",en:"Rebuild three sentences from the story.",say:!1}),a.map((t,o)=>(0,D.jsx)(uh,{id:`${e.id}-rebuild-${o}`,en:t.en,tiles:t.w,extra:[],inline:!1},t.it))]})}
var TPIC={hook:"M12 4v4M12 16v4M4 12h4M16 12h4",story:"M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5C4.7 19 4 18.3 4 17.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z",practice:"M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z",atlas:"M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6L12 16.4 6.6 19.4l1.3-6L3.4 9.3l6-.7z"};
function Tg({k:e,t:a}){return(0,U.jsxs)("p",{className:"steptag",children:[(0,U.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,U.jsx)("path",{d:TPIC[e]})}),a]})}
function wM({stage:e,onJump:a,reached:i}){let t=eo.map((n,r)=>({n,r})).filter(n=>n.n.key!=="practice2"),I={hook:["hook","Intro"],part1:["story","Story"],part2:["story","Story"],part3:["story","Story"],practice1:["practice","Exercises"],yours:["practice","Exercises"],fact:["atlas","Atlas"]};return(0,U.jsx)("ol",{className:"jprogress","aria-label":`Step ${Math.min(e,t.length-1)+1} of ${t.length}`,children:t.map(({n,r})=>{let[k,w]=I[n.key]||["story","Story"];return(0,U.jsx)("li",{className:r<e?"done":r===e?"now":"",children:(0,U.jsx)("button",{disabled:r>i,onClick:()=>a(r),title:`${n.label} \xB7 ${w}`,"aria-current":r===e?"step":void 0,"aria-label":`${r+1}. ${n.label} (${w})`,children:(0,U.jsx)("span",{className:"dot",children:(0,U.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,U.jsx)("path",{d:TPIC[k]})})})})},n.key)})})}
function kM({journey:e,prediction:a,onPredict:i}){let t=je(),[o,n]=(0,ki.useState)([]),{addCard:r,state:s}=oe(),[hkTr,hkSet]=(0,ki.useState)(!1),hkEn=e.level!=="A2"||hkTr,l=e.hook;return(0,U.jsxs)("section",{className:"hook",children:[(0,U.jsx)(Tg,{k:"hook",t:"Intro"}),(0,U.jsx)("h1",{className:"hook-title",children:e.title}),(0,U.jsx)("p",{className:"hook-sub",children:e.titleEn}),l.imageIds?(0,U.jsx)("div",{className:"img-row hook-row",style:{gridTemplateColumns:yb(l.imageIds,d=>e.images.find(c=>c.id===d))},children:l.imageIds.map(d=>(0,U.jsx)(Oi,{id:d},d))}):(0,U.jsx)(Oi,{id:l.imageId,className:"wide"}),l.intro&&(0,U.jsx)(xM,{it:l.intro.it,en:l.intro.en}),l.question&&l.prediction&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("h2",{className:"hook-ask-title",children:"A question before you dive in\u2026"}),(0,U.jsxs)("div",{className:"fox-ask",children:[(0,U.jsx)(Pe,{size:60,expression:"curious",className:"fox-ask-fox"}),(0,U.jsxs)("div",{className:"fox-ask-bubble",children:[(0,U.jsxs)("p",{className:"fox-ask-q",children:[l.question," ",(0,U.jsx)(ma,{text:l.question})]}),hkEn&&(0,U.jsx)("p",{className:"hook-en",children:l.en}),a===void 0&&(0,U.jsxs)("p",{className:"fox-point",children:["Make a guess: pick your answer below ",(0,U.jsx)("span",{className:"fox-point-arrow","aria-hidden":!0,children:"\u2193"})]}),e.level==="A2"&&(0,U.jsx)("button",{className:"link-btn tiny",onClick:()=>hkSet(!hkTr),children:hkTr?"Hide translation":"Translation"})]})]}),(0,U.jsxs)("div",{className:"predict",role:"group","aria-label":"Your answer",children:[(0,U.jsx)("div",{className:"reveal-opts",children:l.prediction.options.map((d,c)=>(0,U.jsxs)("button",{className:`reveal-opt ${a===c?"chosen":""}`,"aria-pressed":a===c,onClick:()=>i(c),children:[(0,U.jsx)("span",{className:"serif",children:d.it}),hkEn&&(0,U.jsx)("small",{children:d.en})]},c))}),a!==void 0&&(0,U.jsxs)("div",{className:"fox-ask fox-after",role:"status",children:[(0,U.jsx)(Pe,{size:60,expression:"pleased",className:"fox-ask-fox"}),(0,U.jsxs)("div",{className:"fox-ask-bubble",children:[(0,U.jsxs)("p",{className:"fox-ask-q",lang:"it",children:["Vediamo se troviamo la risposta leggendo."," ",(0,U.jsx)(ma,{text:"Vediamo se troviamo la risposta leggendo."})]}),hkEn&&(0,U.jsx)("p",{className:"hook-en",children:"Let’s see if we can find the answer as we read."})]})]})]})]}),(0,U.jsxs)("div",{className:"warmup",children:[(0,U.jsx)("h2",{className:"hook-ask-title",children:"A vocabulary warm-up"}),null,(0,U.jsx)("ul",{className:"warm-cards",children:l.warmup.map((d,c)=>(0,U.jsxs)("li",{children:[(0,U.jsxs)("button",{className:`warm ${o.includes(c)?"flipped":""}`,"aria-pressed":o.includes(c),onClick:()=>{n(p=>p.includes(c)?p:[...p,c]);t&&xe(d.it,.8)},children:[(0,U.jsx)("span",{className:"serif warm-it",children:d.it}),(0,U.jsx)("span",{className:"warm-en",children:o.includes(c)?d.en:"?"})]})]},d.it))})]})]})}
function xM({it:e,en:a}){let[i,t]=(0,ki.useState)(!1);return(0,U.jsxs)("div",{className:"fox-ask fox-intro",children:[(0,U.jsx)(Pe,{size:60,expression:"pleased",className:"fox-ask-fox"}),(0,U.jsxs)("div",{className:"fox-ask-bubble",children:[(0,U.jsxs)("p",{className:"fox-ask-q",lang:"it",children:[e," ",(0,U.jsx)(ma,{text:e})," ",(0,U.jsx)("button",{className:"en-toggle","aria-pressed":i,onClick:()=>t(!i),"aria-label":"Show the English",children:"EN"})]}),i&&(0,U.jsx)("p",{className:"hook-en",children:a})]})]})}
var wh=E(we());
var Od=E(F()),AC=e=>`linguaviva:storylevel:${e}`;
function NC({a1:e,a2:a,courseId:i,courseTitle:t}){let{state:o,ready:n}=oe(),[r,s]=(0,wh.useState)(null);if((0,wh.useEffect)(()=>{if(!n||r)return;let p=null;try{p=localStorage.getItem(AC(a.lessonKey))}catch{}if(p==="A1"||p==="A2")return s(p);let u=[e,a].find(v=>{var g,m,b,f,h;return((b=(m=(g=o.journeys)==null?void 0:g[v.id])==null?void 0:m.stage)!=null?b:0)>0&&!((h=(f=o.journeys)==null?void 0:f[v.id])!=null&&h.completedAt)});s(u?u.level:Ki(o)==="A1"?"A1":"A2")},[n,r,o,e,a]),!r)return(0,Od.jsx)("div",{className:"narrow section muted",children:"Loading\u2026"});let l=p=>{s(p);try{localStorage.setItem(AC(a.lessonKey),p)}catch{}},d=r==="A1"?e:a,c=(0,Od.jsx)("span",{className:"level-switch",role:"group","aria-label":"Story level",children:["A1","A2"].map(p=>(0,Od.jsx)("button",{"aria-pressed":r===p,onClick:()=>l(p),title:p==="A1"?"Simple Italian":"All in Italian",children:p},p))});return(0,Od.jsx)(yh,{journey:d,courseId:i,courseTitle:t,levelSwitch:c},d.id)}
var Va=E(we());
var Fa=E(F()),TC=e=>[...e].reduce((a,i)=>a*31+i.charCodeAt(0)>>>0,11);
var j=E(F());
var jt=E(F());
function Sb({params:e}){let to=llNewPage(e.courseId);if(to){location.replace(to);return null}let a=nd(e.courseId,e.moduleId),i=et(e.courseId);if(!a||!i)return(0,jt.jsx)(Eb,{});return a.comingSoon?(0,jt.jsxs)("div",{className:"narrow section",children:[(0,jt.jsxs)("p",{className:"eyebrow",children:[i.titleIt," \xB7 coming soon"]}),(0,jt.jsx)("h1",{children:a.title}),(0,jt.jsx)("p",{className:"serif muted",children:a.titleEn}),(0,jt.jsx)("p",{children:"This lesson is being rewritten as an interactive story. It will be back soon."}),(0,jt.jsxs)(ae,{className:"btn",href:`/courses/${i.id}`,children:["Back to ",i.titleIt]})]}):a.journey&&a.journeyA1?(0,jt.jsx)(NC,{a1:a.journeyA1,a2:a.journey,courseId:e.courseId,courseTitle:i.titleIt},a.journey.lessonKey):a.journey?(0,jt.jsx)(yh,{journey:a.journey,courseId:e.courseId,courseTitle:i.titleIt},a.journey.id):(0,jt.jsx)(s2,{courseId:e.courseId,moduleId:e.moduleId},`${e.courseId}/${e.moduleId}`)}
var ss=E(we());
/* ===== LinguaLecta: practice & review with the new question formats (14 Dec 2026) =====
   Replaces the old practice formats (typed answers, letter tiles, picture picks, tables, old chats).
   Formats, from the board "Question formats for LinguaLecta lessons":
   4 Abbina · 6 Ascolta e scegli · 3 Completa la frase · 7 Tocca la parola · 9 Scrivi la parola
   5/N Metti in ordine · 8 Trova l'errore · 1 Scegli · V Al bar con la volpe (phrases).
   A word climbs four steps: Abbina → Ascolta → Completa / Tocca (in its sentence) → Scrivi. */
var PQ_BASIC=[["la casa","the house"],["mangiare","to eat"],["bello","beautiful"],["oggi","today"],["la strada","the street"],["dormire","to sleep"]];
var PQ_SMALL=["come","per","con","che","ma","di","a","in","e","su","tra","non","così","più","già","poi","solo","ogni","sempre","molto","ancora","anche","quando","dove","o","nella","nel","al","del","della","dai","dalla","si","secondo"];
var pqEsc=t=>String(t).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
var pqNorm=t=>String(t||"").toLowerCase().replace(/[’`]/g,"'").replace(/[.!?,;:«»"()]/g,"").replace(/\s+/g," ").trim();
var pqFlat=t=>pqNorm(t).normalize("NFD").replace(/[̀-ͯ]/g,"");
var pqSay=(t,r)=>{try{xe(t,r||.85)}catch(x){}};
var pqBare=w=>String(w||"").replace(/^(?:(?:il|lo|la|i|gli|le|un|uno|una)\s+|(?:l|un)['’]\s*)/i,"").trim();
/* an article needs a space after it: «lavorare» is not «la vorare» */
function pqFind(sent,w){let re=new RegExp(`(^|[^\\p{L}'])(${pqEsc(w)})(?![\\p{L}])`,"iu"),m=re.exec(sent||"");return m?{i:m.index+m[1].length,len:m[2].length,text:m[2]}:null}
function pqSplit(sent,w){let f=pqFind(sent,w);return f?{before:sent.slice(0,f.i).trim(),after:sent.slice(f.i+f.len).trim(),hit:f.text}:null}
/* ---------- items from your words ---------- */
function pqWordItems(cards,all){
 let pick=[],budget=0;for(let c of _P(cards,cards.length)){if(pick.length>=10)break;let cost=Rt(c)?1:Math.min(2,4-Math.min(c.stage||0,3));if(budget+cost>14)continue;pick.push(c);budget+=cost}
 let words=[...new Set(all.map(c=>c.word))],ens=[...new Set(all.map(c=>c.en).filter(Boolean))];
 let otherIt=c=>li([...words.filter(w=>w!==c.word),...PQ_BASIC.map(b=>b[0]).filter(w=>w!==c.word&&!words.includes(w))]),otherEn=c=>li([...ens.filter(x=>x!==c.en),...PQ_BASIC.map(b=>b[1]).filter(x=>x!==c.en&&!ens.includes(x))]);
 let ref=(c,st)=>({word:c.word,wordStage:st,en:c.en||""});
 let out=[],group=[];
 for(let c of pick){
  let mastered=Rt(c),start=mastered?3:Math.min(c.stage||0,3),bare=pqBare(c.word),small=c.ctx||PQ_SMALL.includes(bare.toLowerCase()),ex=c.example&&pqFind(c.example,bare)?c.example:null;
  for(let st=start;st<=Math.min(3,start+1);st++){
   let r=mastered?{word:c.word,en:c.en||""}:ref(c,st),id=`w${st}:${c.word}`;
   if(small&&!ex)continue; /* small words are practised only inside their sentence */
   if(st===0&&!small){group.push({c,r});continue}
   if(st===0||(st===1&&small)){let toks=ex.split(/\s+/),k=toks.findIndex(t=>pqNorm(t)===pqNorm(bare));if(k>=0){out.push({id,fmt:"tocca",source:"word",...r,ref:r,toks,ok:k,ask:`Quale parola vuol dire «${c.en}»?`,say:bare,en:c.sentenceEn});continue}}
   if(st===1){let sp=ex&&c.kind!=="phrase"?pqSplit(ex,bare):null;out.push(sp?{id,fmt:"ascolta",source:"word",ref:r,...r,line:ex,before:sp.before,after:sp.after,answer:sp.hit,options:li([sp.hit,...otherIt(c).map(pqBare).filter(w=>w&&!ex.toLowerCase().includes(w.toLowerCase())).slice(0,2)]),en:c.sentenceEn}
     :(out.length%2?{id,fmt:"scegli",source:"word",ref:r,...r,ask:`Cosa vuol dire «${c.word}»?`,term:c.word,options:li([c.en,...otherEn(c).slice(0,2)]),answer:c.en,say:c.word}:{id,fmt:"ascolta",source:"word",ref:r,...r,line:c.word,answer:c.word,options:li([c.word,...otherIt(c).slice(0,2)]),en:c.en}));continue}
   if(st===2){let sp=ex?pqSplit(ex,bare):null;
     if(sp){out.push({id,fmt:"completa",source:"word",ref:r,...r,before:sp.before,after:sp.after,answer:sp.hit,options:li([sp.hit,...otherIt(c).map(pqBare).filter(w=>w&&!ex.toLowerCase().includes(w.toLowerCase())).slice(0,2)]),say:ex,en:c.sentenceEn,explain:`«${c.word}» = ${c.en}`});continue}
     out.push({id,fmt:"scegli",source:"word",ref:r,...r,ask:`Come si dice «${c.en}»?`,options:li([c.word,...otherIt(c).slice(0,2)]),answer:c.word,say:c.word});continue}
   /* step 4: write it */
   let sp=ex?pqSplit(ex,bare):null;
   out.push(sp?{id,fmt:"scrivi",source:"word",ref:r,...r,before:sp.before,after:sp.after,answer:sp.hit,alt:[c.word],cue:c.en,en:c.sentenceEn,say:ex}
     :{id,fmt:"scrivi",source:"word",ref:r,...r,before:"",after:"",answer:c.word,alt:[bare],cue:c.en,say:c.word});
  }
 }
 /* step 1 for several words at once: Abbina (4 pairs; extra pairs from your other words if needed) */
 let groups=[];for(let k=0;k<group.length;k+=4)groups.push(group.slice(k,k+4));
 let gi=groups.map((g,n)=>{let pairs=g.map(({c,r})=>[c.word,c.en||"",r]),fill=li(all.filter(c=>!g.some(x=>x.c.word===c.word)&&c.en)).map(c=>[c.word,c.en,null]).concat(PQ_BASIC.map(b=>[b[0],b[1],null]));
   for(let f of fill){if(pairs.length>=4)break;if(!pairs.some(p=>p[0]===f[0]||p[1]===f[1]))pairs.push(f)}
   return{id:`wg:${n}:${g.map(x=>x.c.word).join("|")}`,fmt:"abbina",source:"word",pairs,order:li(pairs.map((_,i)=>i))}});
 return pqSpread([...gi,...out.filter(i=>i.fmt!=="scrivi"),...out.filter(i=>i.fmt==="scrivi")]);
}
/* never the same format twice in a row (keeps a word's steps in order) */
function pqSpread(a){let out=[],rest=[...a];while(rest.length){let last=out[out.length-1],k=rest.findIndex(x=>!last||x.fmt!==last.fmt);if(k<0)k=0;let it=rest[k];let w=it.word,earlier=rest.findIndex(x=>x.word&&x.word===w&&x.wordStage<it.wordStage);if(earlier>=0&&earlier!==k){it=rest[earlier];k=earlier}out.push(it);rest.splice(k,1)}return out}
/* ---------- items from grammar patterns (any old item is converted here) ---------- */
function pqSentence(it){let p=it.prompt||it.sentence||"";if(p.split("___").length!==2||!it.answer)return null;p=p.replace(/^(Complete the sentence:|Which word is missing\?|Type the missing word:)\s*/,"").replace(/\s*\([^)]*\)\s*$/,"");let s=p.replace("___",it.answer).trim(),w=s.split(/\s+/);return w.length<3||w.length>11||/[{}]/.test(s)?null:s}
function pqConvert(it,n){
 if(!it||it.fmt)return it;
 let base={id:it.id,source:it.source||"grammar",stepId:it.stepId,mistakeId:it.mistakeId,prompt:it.prompt||it.sentence||"",answer:it.answer,en:it.en,explain:it.explain,word:it.word,wordStage:it.wordStage,seed:it.seed};
 if(it.word)base.ref={word:it.word,wordStage:it.wordStage,en:(it.seed&&it.seed.en)||""};
 if((it.type==="build"||it.kind==="build")&&it.tiles){let t=it.tiles.join(" ");return{...base,fmt:"ordina",tiles:li([...it.tiles,...(it.extra||[]),...((it.extra||[]).length<2?pqTraps(it.tiles,2-(it.extra||[]).length,it.extra):[])]),target:t,head:it.en||"Metti in ordine.",answer:t}}
 let P=(base.prompt||"").replace(/^(Complete the sentence:|Which word is missing\?|Type the missing word:)\s*/,""),cue=(P.match(/\(([^)]*)\)\s*$/)||[])[1],bl=P.replace(/\s*\([^)]*\)\s*$/,"").split("___"),s=pqSentence(it),opts=(it.options||[]).filter(Boolean);
 if(bl.length===2&&opts.length){let wrong=opts.filter(o=>o!==it.answer&&!/\s/.test(o)),r=(n||0)%3;
  if(s&&r===1&&wrong.length)return{...base,fmt:"ordina",tiles:li([...s.split(/\s+/),wrong[0],...pqTraps(s.split(/\s+/),1,[wrong[0]])]),target:s,head:it.en||"Metti in ordine.",answer:s};
  if(s&&r===2&&wrong.length&&!/\s/.test(it.answer)){let bad=bl[0].trim().split(/\s+/).filter(Boolean),toks=[...bad,wrong[0],...bl[1].trim().split(/\s+/).filter(Boolean)];toks=toks.filter(Boolean);let k=bad.length;return{...base,fmt:"errore",toks,ok:k,fix:s}}
  return{...base,fmt:"completa",before:bl[0].trim(),after:bl[1].trim(),cue,options:li(opts.slice(0,3).includes(it.answer)?opts.slice(0,3):[it.answer,...opts.filter(o=>o!==it.answer).slice(0,2)]),say:s||void 0}}
 if(bl.length===2)return{...base,fmt:"scrivi",before:bl[0].trim(),after:bl[1].trim(),cue,alt:it.alt||[],say:s||void 0};
 if(opts.length)return{...base,fmt:"scegli",ask:P,options:li(opts),say:void 0};
 return{...base,fmt:"scrivi",before:"",after:"",ask:P,alt:it.alt||[]};
}
function pqPatItems(items){return pqSpread(items.map((it,n)=>pqConvert(it,n)).filter(Boolean))}
/* ---------- phrases: the fox chat (V) + Metti in ordine + Ascolta ---------- */
var PQCUE={"In bocca al lupo!":["Domani ho un esame importante…","Tomorrow I have an important exam…"],"Non vedo l'ora!":["Sabato andiamo al mare!","On Saturday we're going to the seaside!"],"Che bello!":["Guarda: nevica!","Look: it's snowing!"],"Piano piano.":["L'italiano è difficile…","Italian is hard…"],"Meno male!":["Ho trovato le chiavi!","I found the keys!"],"Magari!":["Forse vinci la lotteria!","Maybe you'll win the lottery!"],"Ci vediamo dopo!":["Adesso vado al lavoro.","I'm off to work now."],"Acqua in bocca!":["Ti dico un segreto…","I'll tell you a secret…"],"Che peccato!":["Il museo oggi è chiuso.","The museum is closed today."],"Buon appetito!":["Ecco la pizza!","Here's the pizza!"],"Non c'è problema.":["Scusa, sono in ritardo!","Sorry, I'm late!"],"Tutto a posto?":["Ahi! Sono caduta…","Ouch! I fell…"],"Un attimo!":["Sei pronto? Andiamo!","Are you ready? Let's go!"],"Che caldo!":["Oggi ci sono trentotto gradi!","It's thirty-eight degrees today!"],"Fa freddo.":["Perché hai la sciarpa?","Why are you wearing a scarf?"],"Come va?":["Ciao! Che piacere vederti!","Hi! How nice to see you!"],"A presto!":["Ciao, devo andare!","Bye, I have to go!"],"Non lo so.":["Dov'è la stazione?","Where's the station?"],"Mi piace molto.":["Ti piace la pizza?","Do you like pizza?"],"Sono stanco morto.":["Hai camminato venti chilometri?","You walked twenty kilometres?"],"Costa un occhio della testa.":["Quanto costa questa borsa?","How much is this bag?"],"Ho una fame da lupo!":["Hai fame?","Are you hungry?"],"Chi dorme non piglia pesci.":["Uffa, mi sono svegliato alle undici…","Ugh, I woke up at eleven…"],"Dai, andiamo!":["Il film comincia tra cinque minuti!","The film starts in five minutes!"]};
/* ---------- the runner (same props as before: items, title, onRestart, onClose, onFinish, endNote) ---------- */
var PQ_LABEL={abbina:"Abbina le coppie",ascolta:"Ascolta e scegli",completa:"Completa la frase",tocca:"Tocca la parola",scrivi:"Scrivi la parola",ordina:"Metti in ordine",errore:"Trova l'errore",scegli:"Scegli la risposta",chat:"Parla con la volpe"};
function Fd({items:e,title:a,onRestart:i,onClose:t,onFinish:o,endNote:n}){
 let[r]=(0,vn.useState)(()=>(e||[]).map((x,k)=>pqConvert(x,k)).filter(Boolean)),{addMistake:am,removeMistake:rm,reviewCard:rc,advanceWord:aw,state:p}=oe(),[v,setV]=(0,vn.useState)(0),[res,setRes]=(0,vn.useState)({}),[en,setEn]=(0,vn.useState)(!1);
 if(!r.length)return LLh("div",{className:"pq pq-empty"},LLh("p",null,"Nothing to practise here yet."));
 if(v>=r.length){let got=r.filter(x=>res[x.id]&&res[x.id].ok).length,pct=Math.round(100*got/r.length);
  return LLh("div",{className:"pq pq-end"},LLh("div",{className:"pq-k"},a),LLh("h2",null,got," of ",r.length," right"),n,
   LLh("div",{className:"pq-endfox"},(0,pi.jsx)(Pe,{size:64,expression:pct>=60?"wink":"thinking"}),LLh("p",null,pct===100?"Perfetto! Everything right.":pct>=60?"Bravo! The ones you missed will come back in your next round.":"A few slipped past. I've noted them: they'll come back until they stick.")),
   LLh("div",{className:"pq-endbtns"},i&&LLh("button",{type:"button",className:"pq-cta",onClick:i},"Another round"),t&&LLh("button",{type:"button",className:"pq-ghost",onClick:t},"Close")))}
 let it=r[v],x=res[it.id];
 let upd=(ref,ok)=>{if(!ref||!ref.word)return;let w=ref.word,seed=it.seed||ref.seed||(LLCOREM[w]&&!p.cards[w]?{en:LLCOREM[w][1],kind:"word",core:!0}:null)||(zd[w]?{en:zd[w].en||ref.en||"",kind:zd[w].kind}:null);if(!(p.cards[w]||seed))return;ref.wordStage!==void 0?aw(w,ref.wordStage,ok,seed):rc(w,ok?2:0)};
 let done=(ok,detail,skipped)=>{if(x)return;setRes({...res,[it.id]:{ok:!!ok,skipped:!!skipped}});if(skipped)return;
  if(it.fmt==="abbina")it.pairs.forEach((q,k)=>q[2]&&upd(q[2],!!(detail&&detail[k])));else upd(it.ref||(it.word?{word:it.word,wordStage:it.wordStage}:null),!!ok);
  it.source==="phrase"&&llPhResult(it,!!ok);it.gstep&&window.LLGrammar&&LLGrammar.practice(it.gstep,!!ok);it.mistakeId&&ok&&rm(it.mistakeId);!ok&&!it.mistakeId&&it.source==="grammar"&&!it.noMistake&&am({lessonKey:"quiz",stepId:it.stepId||"",prompt:it.prompt||"",given:"",correct:it.answer||""})};
 let next=()=>{let nv=v+1;if(nv>=r.length&&o)o(r.map(q=>q.id===it.id?!!(x&&x.ok):!!(res[q.id]&&res[q.id].ok)));setV(nv)};
 let C={abbina:PQMatch,ascolta:PQChoice,completa:PQChoice,scegli:PQChoice,tocca:PQTocca,scrivi:PQWrite,ordina:PQOrder,errore:PQError,chat:PQChat}[it.fmt]||PQChoice;
 let sayAll=it.say||it.line||(it.fmt==="completa"&&it.answer?[it.before,it.answer,it.after].join(" "):null);
 return LLh("div",{className:"pq"+(en?" en":"")},
  LLh("div",{className:"pq-top"},LLh("span",{className:"pq-k"},a," · ",PQ_LABEL[it.fmt]||""),LLh("span",{className:"pq-n"},v+1," / ",r.length)),
  LLh("div",{className:"pq-bar","aria-hidden":"true"},LLh("i",{style:{width:`${100*(v+(x?1:0))/r.length}%`}})),
  LLh("div",{className:"pq-tools"},sayAll&&it.fmt!=="ascolta"&&LLh("button",{type:"button",className:"pq-chip icon","aria-label":"Listen",onClick:()=>pqSay(sayAll)},LLic("sound",16,2)),LLh("button",{type:"button",className:"pq-chip"+(en?" on":""),"aria-pressed":en,onClick:()=>setEn(!en)},"EN")),
  (0,pi.jsx)(C,{it,x,done,en},it.id),
  x&&LLh("button",{type:"button",className:"pq-cta",onClick:next,autoFocus:!0},v+1<r.length?"Continua":"See my score"))}
function PQFb({x,it,good,bad,line,lineEn}){if(!x)return null;let ok=x.ok,sk=x.skipped;return LLh("div",{className:"pq-fb "+(sk?"skip":ok?"good":"bad")},LLh("b",null,sk?"Nessun problema!":ok?(good||"Giusto!"):(bad||"Quasi!")),line&&LLh("p",{lang:"it"},line),(lineEn||it.explain)&&LLh("p",{className:"pq-en2"},lineEn||it.explain))}
function PQSent({before,after,fill,state,cue}){return LLh("p",{className:"pq-sent",lang:"it"},before?before+" ":"",LLh("span",{className:"pq-blank "+(state||"")},fill||" "),after?(/^[.,!?;:]/.test(after)?"":" ")+after:"",cue&&LLh("span",{className:"pq-cue"}," (",cue,")"))}
/* 3 · 6 · 1: pick one (Completa, Ascolta e scegli, Scegli) */
function PQChoice({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null),lis=it.fmt==="ascolta";
 (0,vn.useEffect)(()=>{if(lis){let k=setTimeout(()=>pqSay(it.line,.85),350);return()=>clearTimeout(k)}},[it.id]);
 let pick=o=>{if(x)return;setPk(o);let ok=pqNorm(o)===pqNorm(it.answer);done(ok);pqSay(it.say||it.line||(it.before!==void 0&&it.fmt!=="scegli"?[it.before,it.answer,it.after].join(" "):o))};
 let st=o=>!x?"":pqNorm(o)===pqNorm(it.answer)?"right":o===pk?"wrong":"dim",full=it.before!==void 0&&(it.before||it.after);
 return LLh("div",{className:"pq-body"},
  lis&&LLh("div",{className:"pq-play"},LLh("button",{type:"button",className:"pq-playbig","aria-label":"Play",onClick:()=>pqSay(it.line,.85)},LLic("sound",40,2)),LLh("button",{type:"button",className:"pq-playslow",onClick:()=>pqSay(it.line,.55)},"slow")),
  it.term?LLh("h3",{className:"pq-term",lang:"it"},LLh("span",{className:"pq-tk"},it.tk||"Cosa vuol dire"),LLh("span",{className:"pq-tw"},it.term)):it.ask&&LLh("h3",{className:"pq-h",lang:"it"},it.ask),
  full&&(0,pi.jsx)(PQSent,{before:it.before,after:it.after,fill:x?it.answer:"",state:x?"ok":"",cue:it.cue}),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  LLh("div",{className:"pq-opts"+(it.fmt==="scegli"?" col":"")},it.options.map((o,k)=>LLh("button",{key:o+k,type:"button",className:"pq-opt "+st(o),disabled:!!x,onClick:()=>pick(o)},it.fmt==="scegli"&&LLh("span",{className:"pq-mk"},x&&st(o)==="right"?"✓":x&&st(o)==="wrong"?"✕":it.term?"":"ABC"[k]),o))),
  lis&&!x&&LLh("button",{type:"button",className:"pq-skip",onClick:()=>{done(!1,null,!0);pqSay(it.line)}},"I can't listen right now"),
  (0,pi.jsx)(PQFb,{x,it}))}
/* 4: Abbina le coppie */
function PQMatch({it,x,done}){let[sel,setSel]=(0,vn.useState)(null),[ok,setOk]=(0,vn.useState)([]),[bad,setBad]=(0,vn.useState)(null),[miss,setMiss]=(0,vn.useState)({});
 let tap=(side,k)=>{if(x||ok.includes(k))return;setBad(null);if(!sel||sel.side===side){setSel({side,k});side==="it"&&pqSay(it.pairs[k][0]);return}
  if(sel.k===k){let n=[...ok,k];setOk(n);setSel(null);pqSay(it.pairs[k][0]);if(n.length===it.pairs.length)done(Object.keys(miss).length===0,it.pairs.map((_,j)=>!miss[j]))}
  else{let b={};b[sel.side]=sel.k;b[side]=k;setBad(b);setMiss({...miss,[sel.k]:1,[k]:1});setSel(null);setTimeout(()=>setBad(null),700)}};
 let cls=(side,k)=>"pq-opt pq-pair "+(ok.includes(k)?"right":bad&&bad[side]===k?"wrong":sel&&sel.side===side&&sel.k===k?"sel":"");
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},"Trova le coppie"),
  ok.length===it.pairs.length?LLh("div",{className:"pq-paired"},it.pairs.map((q,k)=>LLh("div",{key:k,className:"pq-prow",style:{animationDelay:k*.09+"s"}},LLh("span",{className:"pq-opt pq-pair right",lang:"it"},q[0]),LLh("span",{className:"pq-pl","aria-hidden":"true"}),LLh("span",{className:"pq-opt pq-pair right"},q[1])))):
  LLh("div",{className:"pq-match"},LLh("div",null,it.pairs.map((q,k)=>LLh("button",{key:k,type:"button",className:cls("it",k),lang:"it",disabled:ok.includes(k),onClick:()=>tap("it",k)},q[0]))),
   LLh("div",null,it.order.map(k=>LLh("button",{key:k,type:"button",className:cls("en",k),disabled:ok.includes(k),onClick:()=>tap("en",k)},it.pairs[k][1])))),
  x&&LLh("div",{className:"pq-fb "+(x.ok?"good":"bad")},LLh("b",null,x.ok?"Perfetto! Tutte le coppie giuste.":"Fatto! Le coppie sbagliate tornano presto.")))}
/* 7: Tocca la parola */
function PQTocca({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null);
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},it.ask),
  LLh("p",{className:"pq-tocca",lang:"it"},it.toks.map((t,k)=>LLh("button",{key:k,type:"button",disabled:!!x,className:"pq-tw "+(x?k===it.ok?"ok":k===pk?"no":"":""),onClick:()=>{if(x)return;setPk(k);done(k===it.ok);pqSay(it.say||it.toks[it.ok])}},t))),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  (0,pi.jsx)(PQFb,{x,it,bad:"Quasi! È «"+it.toks[it.ok].replace(/[.,!?;:]/g,"")+"»."}))}
/* 9: Scrivi la parola (accents optional) */
function PQWrite({it,x,done,en}){let[val,setVal]=(0,vn.useState)(""),[acc,setAcc]=(0,vn.useState)(!1),ans=[it.answer,...(it.alt||[])].filter(Boolean);
 let check=()=>{if(x||!val.trim())return;let g=val.trim(),ok=ans.some(a=>pqNorm(a)===pqNorm(g)),near=!ok&&ans.some(a=>pqFlat(a)===pqFlat(g));setAcc(near);done(ok||near);it.say&&pqSay(it.say)};
 return LLh("div",{className:"pq-body"},
  LLh("h3",{className:"pq-h"},it.ask||(it.cue&&!it.before&&!it.after?`Come si dice «${it.cue}»?`:"Scrivi la parola che manca.")),
  (it.before||it.after)&&(0,pi.jsx)(PQSent,{before:it.before,after:it.after,fill:x?it.answer:"",state:x?"ok":"",cue:it.cue&&(it.before||it.after)?it.cue:null}),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  LLh("form",{className:"pq-write",onSubmit:k=>{k.preventDefault();check()}},LLh("input",{className:"pq-input"+(x?x.ok?" ok":" no":""),lang:"it",value:val,disabled:!!x,autoComplete:"off",autoCapitalize:"off",spellCheck:!1,"aria-label":"Your answer",placeholder:"Scrivi qui…",onChange:k=>setVal(k.target.value)}),!x&&LLh("button",{className:"pq-cta small",disabled:!val.trim()},"Controlla")),
  (0,pi.jsx)(PQFb,{x,it,good:acc?"Giusto! Attento all'accento:":"Giusto!",bad:"Quasi! La risposta è:",line:x&&(!x.ok||acc)?it.answer:null}))}
/* 5 / N: Metti in ordine (with a trap tile) */
function PQOrder({it,x,done}){let tiles=(0,vn.useMemo)(()=>it.tiles.map((t,k)=>({t,k})),[it.id]),[o,setO]=(0,vn.useState)([]),[shown,setShown]=(0,vn.useState)(!1),need=it.target.split(/\s+/).length;
 /* stuck? show the sentence in the right order (counts as not right) */
 let show=()=>{if(x)return;let used=[],n=it.target.split(/\s+/).map(w=>{let k=tiles.findIndex(q=>!used.includes(q.k)&&pqNorm(q.t)===pqNorm(w));if(k<0)k=tiles.findIndex(q=>!used.includes(q.k));used.push(k);return k});setO(n);setShown(!0);done(!1,null,!0);pqSay(it.say||it.target)};
 let add=k=>{if(x||o.includes(k))return;let n=[...o,k];setO(n);pqSay(tiles[k].t.replace(/[.,!?]/g,""));if(n.length===need){let g=n.map(q=>tiles[q].t).join(" ");setTimeout(()=>{done(pqNorm(g)===pqNorm(it.target));pqSay(it.say||it.target)},350)}};
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},it.head),
  LLh("div",{className:"pq-line"},o.length?o.map(k=>LLh("button",{key:k,type:"button",className:"pq-tile "+(x?x.ok?"ok":shown?"":"no":""),disabled:!!x,onClick:()=>setO(o.filter(q=>q!==k))},tiles[k].t)):LLh("span",{className:"pq-hint"},"Tocca le parole in ordine")),
  LLh("div",{className:"pq-bank"},tiles.map(({t,k})=>LLh("button",{key:k,type:"button",className:"pq-tile"+(o.includes(k)?" ghost":""),disabled:!!x||o.includes(k),onClick:()=>add(k)},t))),
  !x&&LLh("button",{type:"button",className:"pq-skip",onClick:show},"Show the answer"),
  (0,pi.jsx)(PQFb,{x,it,bad:shown?"Ecco la frase giusta:":"Quasi! La frase giusta è:",line:x?it.target:null}))}
/* 8: Trova l'errore */
function PQError({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null);
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},"Trova l'errore"),LLh("p",{className:"pq-en2 show"},"One word is wrong. Tap it."),
  LLh("p",{className:"pq-tocca",lang:"it"},it.toks.map((t,k)=>LLh("button",{key:k,type:"button",disabled:!!x,className:"pq-tw "+(x?k===it.ok?"no":k===pk?"miss":"":""),onClick:()=>{if(x)return;setPk(k);done(k===it.ok);pqSay(it.fix)}},t))),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  (0,pi.jsx)(PQFb,{x,it,good:"Trovato! La frase giusta è:",bad:"Quasi! La frase giusta è:",line:x?it.fix:null}))}
/* V: Al bar con la volpe (fox chat: the fox speaks first, you answer twice, 3 replies) */
function PQChat({it,x,done}){let[t,setT]=(0,vn.useState)(0),[w,setW]=(0,vn.useState)({}),[open,setOpen]=(0,vn.useState)({}),[err,setErr]=(0,vn.useState)(0),[ok,setOk]=(0,vn.useState)(null),[typing,setTyping]=(0,vn.useState)(!1),tm=(0,vn.useRef)([]);
 (0,vn.useEffect)(()=>{let k=setTimeout(()=>pqSay(it.turns[0].fox.it),500);return()=>{clearTimeout(k);tm.current.forEach(clearTimeout)}},[it.id]);
 let msgs=[];for(let q=0;q<=Math.min(t,it.turns.length-1);q++){msgs.push({fox:1,...it.turns[q].fox});if(q<t){let r=it.turns[q].opts.find(z=>z.ok);msgs.push(r)}}if(t>=it.turns.length)msgs.push({fox:1,...it.end});
 if(typing)msgs.pop();
 let cur=t<it.turns.length&&!typing?it.turns[t]:null;
 let pick=(o,k)=>{if(ok!==null)return;if(o.ok){let n=t+1;setOk(k);pqSay(o.it);
   tm.current.push(setTimeout(()=>{setOk(null);setT(n);setTyping(!0);
     tm.current.push(setTimeout(()=>{setTyping(!1);pqSay(n<it.turns.length?it.turns[n].fox.it:it.end.it);if(n>=it.turns.length)done(err===0)},950))},600))}
  else{setW({...w,[t+"-"+k]:1});setErr(err+1);pqSay(o.it)}};
 return LLh("div",{className:"pq-body pq-chat"},msgs.map((m,k)=>LLh("div",{key:k,className:m.fox?"pq-cfox":"pq-cme"},m.fox&&(0,pi.jsx)(Pe,{size:40,expression:"sly"}),
   LLh("button",{type:"button",className:"pq-cb "+(m.fox?"fox":"me"),lang:"it",onClick:()=>{setOpen({...open,[k]:!open[k]});pqSay(m.it)}},m.it,open[k]&&LLh("span",{className:"pq-cen"},m.en)))),
  typing&&LLh("div",{key:"typing",className:"pq-cfox"},(0,pi.jsx)(Pe,{size:40,expression:"sly"}),LLh("div",{className:"pq-cb fox pq-typing","aria-label":"…"},LLh("i"),LLh("i"),LLh("i"))),
  cur&&LLh("div",{className:"pq-copts"},cur.opts.map((o,k)=>{let bad=w[t+"-"+k],good=ok===k;return LLh("button",{key:t+"-"+k,type:"button",className:"pq-copt"+(bad?" no":"")+(good?" ok":""),lang:"it",disabled:!!bad||ok!==null,onClick:()=>pick(o,k)},o.it,bad&&LLh("span",{className:"pq-cen"},o.en))})))}
var ce=E(F()),qM=[{id:"track",label:"Pattern track"},{id:"quiz",label:"Quizzes"}];
function Sheet({onClose:e,children:a}){(0,ss.useEffect)(()=>{let i=t=>{t.key==="Escape"&&!document.querySelector(".wpop")&&e()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[]);return(0,ce.jsx)("div",{className:"sheet-dim",onClick:e,children:(0,ce.jsxs)("div",{className:"sheet",role:"dialog","aria-modal":"true",onClick:i=>i.stopPropagation(),children:[(0,ce.jsx)("div",{className:"sheet-grab"}),(0,ce.jsx)("button",{className:"sheet-x","aria-label":"Close",onClick:e,children:"\xD7"}),a]})})}
var MC=E(we());
var RC=E(F());
function Nb(){let e=Wx();return(0,MC.useEffect)(()=>e.replace("/words"),[e]),(0,RC.jsx)("div",{className:"narrow section muted",children:"Opening My Words\u2026"})}
var ur=E(we());
var Lb=E(we());
var Fi=E(F()),FM=[{level:"A1",hint:"I'm just starting."},{level:"A2",hint:"I can handle the present tense and simple conversations."},{level:"B1",hint:"I know the main past tenses and can read simple articles."},{level:"B2",hint:"I read comfortably and know the subjunctive."}];
function DC({onDone:e,compact:a}){var l,d,c,p;let{state:i,setProfile:t}=oe(),[o,n]=(0,Lb.useState)((d=(l=i.profile)==null?void 0:l.displayName)!=null?d:""),[r,s]=(0,Lb.useState)((p=(c=i.profile)==null?void 0:c.startLevel)!=null?p:"A2");return(0,Fi.jsxs)("div",{children:[!a&&(0,Fi.jsx)("h3",{children:"Tell us where you're starting"}),(0,Fi.jsx)("p",{className:"muted small",children:"Your level decides which version of each lesson you see. Your grammar track keeps every step open, so you can still practise the earlier ones. You can change this later."}),(0,Fi.jsxs)("div",{className:"field",children:[(0,Fi.jsx)("label",{htmlFor:"dn",children:"What should we call you? (optional)"}),(0,Fi.jsx)("input",{id:"dn",value:o,onChange:u=>n(u.target.value),placeholder:"Your first name"})]}),(0,Fi.jsx)("div",{className:"level-opts",children:FM.map(u=>(0,Fi.jsxs)("button",{type:"button",className:`level-opt ${r===u.level?"on":""}`,onClick:()=>s(u.level),children:[(0,Fi.jsx)("b",{children:u.level}),(0,Fi.jsx)("span",{className:"small",children:Ks[u.level]}),(0,Fi.jsx)("div",{className:"small muted",children:u.hint})]},u.level))}),(0,Fi.jsx)("div",{className:"row",style:{marginTop:18},children:(0,Fi.jsx)("button",{className:"btn accent",onClick:()=>{t(o.trim(),r),e==null||e()},children:"Save my level"})})]})}
var be=E(F());
function zb(){let{state:e,ready:a,resetGuest:n}=oe(),[r,s]=(0,ur.useState)(!1),[h,y]=(0,ur.useState)(!1);return a?(0,be.jsxs)("div",{className:"narrow section stack",children:[(0,be.jsxs)("div",{children:[(0,be.jsx)("p",{className:"eyebrow",children:"Your account"}),(0,be.jsx)("h1",{children:"Sign in"})]}),(0,be.jsx)("div",{className:"notice",children:"Accounts aren't switched on for this copy of LinguaLecta yet, so you're learning as a guest and your progress is saved in this browser."}),(0,be.jsxs)("div",{className:"card",children:[(0,be.jsxs)("div",{className:"row",children:[(0,be.jsx)("h3",{style:{margin:0},children:"Your level"}),(0,be.jsx)("span",{className:"spacer"}),e.profile&&!h&&(0,be.jsx)("button",{className:"btn ghost sm",onClick:()=>y(!0),children:"Change"})]}),e.profile&&!h?(0,be.jsxs)("p",{style:{marginTop:10,marginBottom:0},children:[e.profile.displayName&&(0,be.jsxs)(be.Fragment,{children:["Name: ",(0,be.jsx)("b",{children:e.profile.displayName})," \xB7 "]}),"Starting level ",(0,be.jsx)("b",{children:e.profile.startLevel})," \xB7 current level ",(0,be.jsx)("b",{children:Ki(e)})]}):(0,be.jsx)("div",{style:{marginTop:10},children:(0,be.jsx)(DC,{compact:!0,onDone:()=>y(!1)})})]}),(0,be.jsxs)("div",{className:"card",children:[(0,be.jsx)("h3",{children:"Your progress"}),(0,be.jsxs)("p",{className:"muted",style:{margin:0},children:[Object.entries(e.grammar).filter(([_,x])=>/^p\d\d$/.test(_)&&x.status==="mastered").length," patterns Mastered \xB7"," ",Object.keys(e.results).length," lessons completed \xB7 ",Object.keys(e.cards).length," words in your deck \xB7"," ",e.notes.length," notes \xB7 ",e.mistakes.length," saved mistakes"]}),null]}),(0,be.jsxs)("div",{className:"card ll-reset",children:[(0,be.jsx)("h3",{children:"Total reset"}),(0,be.jsx)("p",{className:"muted",style:{marginTop:4},children:"Start completely fresh on this device: your level, lessons, courses, words, notes, collections, the fox's look and settings are all wiped. You'll start again as a brand-new learner."}),(0,be.jsx)("div",{className:"row",style:{marginTop:12,flexWrap:"wrap",gap:8},children:r?(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)("span",{className:"small",style:{flexBasis:"100%"},children:"Are you sure? This can't be undone."}),(0,be.jsx)("button",{className:"btn sm ll-reset-yes",onClick:()=>{try{n()}catch(_){}try{Object.keys(localStorage).filter(k=>/^(linguaviva|lingualecta)[:]/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(_){}try{sessionStorage.clear()}catch(_){}location.replace(location.pathname)},children:"Yes, reset everything"}),(0,be.jsx)("button",{className:"btn ghost sm",onClick:()=>s(!1),children:"Cancel"})]}):(0,be.jsx)("button",{className:"btn ghost sm ll-reset-go",onClick:()=>s(!0),children:"Reset everything"})})]})]}):(0,be.jsx)("div",{className:"narrow section muted",children:"Loading\u2026"})}
var vn=E(we());
var $M=E(F()),qC=(e,a)=>`story:${e}/${a}`;
var Z=E(F());
function jC(e,a){var i;e.image||(e={...e,image:{src:"",alt:""}});return{id:e.id,icon:e.icon,kind:!e.collectible||e.collectible==="blueprint"?"fact":e.collectible,title:e.title,subtitle:[e.place,e.era].filter(Boolean).join(" \xB7 "),text:e.fact,art:e.dragon?(0,Z.jsx)(bh,{d:e.dragon,fill:!0,zoom:!0}):void 0,dragon:!!e.dragon,image:e.image.src&&!e.original?{src:e.image.src,alt:e.image.alt}:void 0,tags:(i=e.tags)!=null&&i.length?e.tags:[e.topic.toLowerCase()],href:e.href,hrefLabel:"Back to the lesson",credit:e.image.src&&!e.original?(0,Z.jsxs)(Z.Fragment,{children:["Image:"," ",e.image.sourceUrl?(0,Z.jsx)("a",{href:e.image.sourceUrl,target:"_blank",rel:"noreferrer",children:e.image.creator||e.image.title}):e.image.creator||e.image.title,e.image.license?`, ${e.image.license}`:""]}):void 0,sources:e.sources,original:e.original,savedAt:e.savedAt,remove:a}}
var ye=E(F());
function Pb(){var _;let{state:e,ready:a,removeAtlas:i}=oe(),[o,n]=(0,vn.useState)("collection"),[r,s]=(0,vn.useState)(!1),[l,d]=(0,vn.useState)(!1);(0,vn.useEffect)(()=>{if(!r&&!l)return;let x=N=>{N.key==="Escape"&&(s(!1),d(!1))};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[r,l]),(0,vn.useEffect)(()=>{window.location.hash==="#cookbook"&&s(!0),window.location.hash==="#bookshelf"&&d(!0)},[]);let c=x=>{n(x);try{history.replaceState(null,"",llAddress(x==="collection"?"/atlas":"/atlas#"+x))}catch{}},u=(0,vn.useMemo)(()=>{var R,P,z,H;let x=((R=e.atlas)!=null?R:[]).filter(V=>V.recipe&&qd(V.recipe)),N=[{id:"cookbook",kind:"cookbook",title:"Il mio ricettario",subtitle:`${x.length} ${x.length===1?"ricetta":"ricette"}`,image:{src:jd,alt:"Il mio ricettario italiano"},tags:["food"],savedAt:(P=x.map(V=>V.savedAt).sort().pop())!=null?P:"",onOpen:()=>s(!0)},{id:"bookshelf",kind:"bookshelf",title:"La mia libreria",subtitle:bb(z2(e)),image:{src:vb,alt:"La mia libreria: a bookcase of favourite books"},tags:["books"],savedAt:(z=dh(e).map(V=>V.savedAt).sort().pop())!=null?z:"",onOpen:()=>d(!0)},...((H=e.atlas)!=null?H:[]).filter(V=>V.kind!=="story"&&!V.recipe&&!V.shelf).map(V=>jC(V,()=>i(V.id)))];return N},[e,i]);if(!a)return(0,ye.jsx)("div",{className:"wrap section muted",children:"Loading\u2026"});let v=(_=e.atlas)!=null?_:[],g=new Set(v.filter(x=>x.kind==="story").map(x=>x.id)),m=(x,N,R)=>{var P,z;return Object.keys(e.results).some(H=>H.startsWith(`${x}/${N}@`))||!!R&&!!((z=(P=e.journeys)==null?void 0:P[R])!=null&&z.completedAt)},b=da.flatMap(x=>x.modules.filter(N=>!N.comingSoon).map(N=>{var R,P;return{c:x,m:N,done:N.journeyA1?m(x.id,N.id,(R=N.journey)==null?void 0:R.id)||m(x.id,N.id,N.journeyA1.id):m(x.id,N.id,(P=N.journey)==null?void 0:P.id),marked:g.has(qC(x.id,N.id))}}).filter(N=>N.done||N.marked)),f=da.filter(x=>b.some(N=>N.c.id===x.id)||nm(x,e).started).map(x=>{let N=x.modules.map(R=>{let P=b.find(z=>z.c.id===x.id&&z.m.id===R.id);return{m:R,done:!!(P!=null&&P.done),marked:!!(P!=null&&P.marked)}});return{c:x,mods:N,doneCount:N.filter(R=>R.done).length}});return(0,ye.jsxs)("div",{className:"atlas-page",children:[(0,ye.jsxs)("div",{className:"wrap atlas-head",children:[null,null]}),o==="collection"&&(0,ye.jsx)(LDisc,{pieces:u,state:e}),r&&(0,ye.jsx)("div",{className:"modal-back",onClick:()=>s(!1),children:(0,ye.jsxs)("div",{className:"card modal cookbook-modal",role:"dialog","aria-label":"Il mio ricettario",onClick:x=>x.stopPropagation(),children:[(0,ye.jsx)("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>s(!1),children:"\u2715"}),(0,ye.jsx)(_C,{})]})}),l&&(0,ye.jsx)("div",{className:"modal-back",onClick:()=>d(!1),children:(0,ye.jsxs)("div",{className:"card modal bookshelf-modal",role:"dialog","aria-label":"La mia libreria",onClick:x=>x.stopPropagation(),children:[(0,ye.jsx)("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>d(!1),children:"\u2715"}),(0,ye.jsx)(D2,{})]})}),(0,ye.jsxs)("div",{className:"wrap section",style:{paddingTop:8},children:[o==="stories"&&(f.length===0?(0,ye.jsx)(UM,{text:"No stories yet. Finish a lesson, or tap \xAB\u2606 Bookmark\xBB on any lesson to keep it here for later."}):(0,ye.jsx)("div",{className:"atlas-courses",children:f.map(({c:x,mods:N,doneCount:R})=>{var P,z;return(0,ye.jsx)("section",{className:"card atlas-course compact",children:(0,ye.jsxs)("div",{className:"atlas-course-head",children:[((P=x.photo)==null?void 0:P.src)&&(0,ye.jsx)("img",{src:x.photo.src,alt:"",className:"atlas-course-img"}),(0,ye.jsxs)("div",{style:{minWidth:0},children:[(0,ye.jsx)("p",{className:"eyebrow",style:{margin:0},children:(z=tr(x.topicId))==null?void 0:z.title}),(0,ye.jsx)("h2",{className:"atlas-course-title",children:x.titleIt}),(0,ye.jsxs)("p",{className:"small muted",style:{margin:0},children:[R," of ",N.length," ",N.length===1?"story":"stories"," completed"]}),(0,ye.jsx)("div",{className:"atlas-course-bar","aria-hidden":!0,children:(0,ye.jsx)("span",{style:{width:`${100*R/Math.max(1,N.length)}%`}})})]}),(0,ye.jsx)("span",{className:"spacer"}),(0,ye.jsx)(ae,{className:"btn sm",href:`/courses/${x.id}`,children:R<N.filter(H=>!H.m.comingSoon).length?"Continue":"Open"})]})},x.id)})}))]})]})}
function UM({text:e}){return(0,ye.jsxs)("div",{className:"card atlas-empty",children:[(0,ye.jsx)(Pe,{size:72,expression:"curious"}),(0,ye.jsxs)("div",{children:[(0,ye.jsx)("p",{className:"serif",style:{fontSize:"1.2rem"},children:"Nothing here yet."}),(0,ye.jsx)("p",{className:"muted",children:e}),(0,ye.jsx)(ae,{className:"btn sm",href:"/library#courses",children:"Explore the topics"})]})]})}
var ls=E(F());
function Eb(){return(0,ls.jsxs)("div",{className:"narrow section",style:{textAlign:"center"},children:[(0,ls.jsx)(Pe,{size:120}),(0,ls.jsx)("h1",{children:"Pagina non trovata"}),(0,ls.jsx)("p",{className:"muted",children:"This page doesn't exist. The fox looked everywhere."}),(0,ls.jsx)(ae,{href:"/",className:"btn",children:"Back to the homepage"})]})}
Xc();
var pi=E(F());
window.__nav=Kc;
/* ===== LinguaLecta: Home, collections, streak (hand-written additions) ===== */
var LLh=(t,p,...c)=>(0,pi.jsx)(t,{...(p||{}),children:c.length===0?void 0:c.length===1?c[0]:c});
var llDayKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function llDays(e){let S=new Set;try{JSON.parse(localStorage.getItem("lingualecta:days")||"[]").forEach(k=>S.add(k))}catch{}Object.values(e.results||{}).forEach(r=>{r&&r.completedAt&&S.add(llDayKey(new Date(r.completedAt)))});(e.atlas||[]).forEach(a=>{a&&a.savedAt&&S.add(llDayKey(new Date(a.savedAt)))});return S}
function llStreakInfo(e){let S=llDays(e),t=new Date;t.setHours(12,0,0,0);let a=[...S].sort(),o={n:0,best:0,fr:0,frozen:new Set,S,today:!1};if(!a.length)return o;
 let d=new Date(a[0]+"T12:00:00"),end=new Date(t),run=0,best=0,fr=0,frozen=new Set;end.setDate(end.getDate()-1);
 let hit=()=>{run++;best=Math.max(best,run);run%7===0&&(fr=Math.min(2,fr+1))};
 for(let i=0;d<=end&&i<4000;i++){let k=llDayKey(d);S.has(k)?hit():run>0&&fr>0?(fr--,frozen.add(k)):(run=0);d.setDate(d.getDate()+1)}
 let dt=S.has(llDayKey(t));dt&&hit();return{n:run,best,fr,frozen,S,today:dt}}
function llFlameKind(n){return n<=0?"grey":n<7?"orange":n<30?"gold":n<100?"blue":"purple"}
var LLFLC={grey:["#f3ede4","#d9cdbb","#b3a48f"],orange:["#ffb347","#f2711c","#c4401a"],gold:["#fff1a8","#f2c45c","#c98a1a"],blue:["#c9f2ff","#5ad7ff","#1b6bd8"],purple:["#f1d9ff","#b77cff","#6b3fb0"]};
function llFlameSvg(k,size){let c=LLFLC[k]||LLFLC.orange,id="llf"+k+size;return`<svg width="${size}" height="${Math.round(size*56/48)}" viewBox="0 0 48 56" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><path d="M24 2 C27 14 40 20 40 36 C40 47 33 54 24 54 C15 54 8 47 8 36 C8 27 13 22 16 16 C17 22 20 25 23 25 C21 16 21 8 24 2 Z" fill="url(#${id})"/><path d="M24 30 C26 36 31 38 31 44 C31 49 28 52 24 52 C20 52 17 49 17 44 C17 40 19 38 21 35 C22 38 23 39 24 39 C23 36 23 33 24 30 Z" fill="${c[0]}" opacity=".85"/></svg>`}
var LLSNOW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3f7fa3" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/></svg>';
var llPlayable=c=>!!c.externalHref||c.modules.some(m=>!m.comingSoon);
function llIce(){try{return JSON.parse(localStorage.getItem("lingualecta:iceage:v4")||localStorage.getItem("lingualecta:iceage:v3"))}catch{return null}}
/* LinguaLecta (14 Dec 2026): the Ice Age course has 4 lessons on one page; it writes a summary to lingualecta:iceage:course */
var LLICE=[["mammut","Il mammut lanoso","The woolly mammoth","images/ig-mammut-909a3b.avif"],["smilodonte","La tigre dai denti a sciabola","The sabre-toothed cat","images/ig-smilo-model-nhm.avif"],["bradipo","Il bradipo gigante","The giant ground sloth","images/ig-megatherium-model.avif"],["metalupo","Il metalupo","The dire wolf","images/ig-direwolf-restoration.avif"]];
function llIceSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:iceage:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});if(!L.mammut){let o=llIce();if(o)L.mammut={done:!!o.done,step:o.step||0,total:o.total||13}}
 let n=LLICE.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||(L.mammut&&L.mammut.done?"smilodonte":"mammut"),cur=LLICE.find(x=>x[0]===curId)||LLICE[0],cs=L[cur[0]]||{};
 let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));
 return{L,n,all:n===LLICE.length,cur,mid:!cs.done&&(cs.step||0)>0,p:Math.min(1,(n+(n<LLICE.length?part:0))/LLICE.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* LinguaLecta (20 Dec 2026): the pasta course (lessons/pasta, 4 lessons) writes its summary to lingualecta:pasta:course */
var LLPASTA=[["marcopolo","Chi ha inventato la pasta?","Who invented pasta?","images/1be14b3af268.avif"],["napoli","I mangiamaccheroni","The macaroni-eaters of Naples","images/c473c6dd433e.avif"],["forme","Perché tante forme?","Why so many shapes?","images/78b057793c90.avif"],["carbonara","La carbonara","Let's cook a carbonara","images/4783cecb1a94.avif"]];
function llPastaSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:pasta:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});
 let n=LLPASTA.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"marcopolo",cur=LLPASTA.find(x=>x[0]===curId)||LLPASTA[0],cs=L[cur[0]]||{};
 let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));
 return{L,n,all:n===LLPASTA.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLPASTA.length?part:0))/LLPASTA.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* LinguaLecta (22 Dec 2026): the pizza course (lessons/pizza, 4 lessons) writes its summary to lingualecta:pizza:course */
var LLPIZZA=[["portafoglio","Pizza a portafoglio","Street pizza in old Naples","images/pizza-venditore-1858.avif"],["pomodoro","Il pomodoro arriva dall'America","The tomato comes from America","images/pizza-sanmarzano.avif"],["margherita","La Margherita","A pizza for the queen?","images/pizza-margherita.avif"],["forno","Facciamo la pizza","Let's make a pizza","images/pizza-forno.avif"]];
function llPizzaSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:pizza:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});
 let n=LLPIZZA.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"portafoglio",cur=LLPIZZA.find(x=>x[0]===curId)||LLPIZZA[0],cs=L[cur[0]]||{};
 let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));
 return{L,n,all:n===LLPIZZA.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLPIZZA.length?part:0))/LLPIZZA.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* LinguaLecta (24 Dec 2026): the DNA course (lessons/dna, 5 lessons) writes its summary to lingualecta:dna:course */ var LLDNA=[["castello","Il DNA in un castello","DNA in a castle","images/066d314705ca.jpg"],["lettere","Quattro lettere","Four letters","images/470e322e5a02.avif"],["elica","La scala a chiocciola","The spiral staircase","images/4a5134abd119.avif"],["ricetta","Il libro di ricette","The recipe book","images/c1b26b89792f.avif"],["errore","Un errore di stampa","A misprint","images/cfce5591d6c3.avif"]];
function llDnaSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:dna:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLDNA.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"castello",cur=LLDNA.find(x=>x[0]===curId)||LLDNA[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLDNA.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLDNA.length?part:0))/LLDNA.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* CRISPR (lessons/crispr, 8 lessons; was parts 1 and 2): summary in lingualecta:crispr:course */ var LLCR1=[["yogurt","Una guerra nello yogurt","A war in the yogurt","images/a255b5beaa98.avif"],["saline","Le saline di Alicante","The salt pans of Alicante","images/a029546bf65a.jpg"],["memoria","La memoria dei batteri","The bacteria's memory","images/be344de0795a.avif"],["forbici","Le forbici con il GPS","Scissors with GPS","images/971d735c0dce.avif"],["taglio","Taglia, cuci, correggi","Cut, stitch, correct","images/470e322e5a02.avif"],["victoria","La cura di Victoria","Victoria's cure","images/cr2-sangue.svg"],["kj","Il piccolo KJ","Little KJ","images/cr2-kj.svg"],["piatto","CRISPR nel piatto","CRISPR on your plate","images/pizza-sanmarzano.avif"]];
function llCrMerged(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr:course"))}catch{}if(c)return c;let o1=null,o2=null;try{o1=JSON.parse(localStorage.getItem("lingualecta:crispr1:course"));o2=JSON.parse(localStorage.getItem("lingualecta:crispr2:course"))}catch{}if(!o1&&!o2)return null;let L=Object.assign({},o1&&o1.lessons||{},o2&&o2.lessons||{});return{lessons:L,cur:o2&&Object.values(o2.lessons||{}).some(x=>x&&(x.done||x.step>0))?o2.cur:o1&&o1.cur||"yogurt",t:Math.max(o1&&o1.t||0,o2&&o2.t||0)}}
function llCr1Sum(){let c=llCrMerged();let L=Object.assign({},c&&c.lessons||{});let n=LLCR1.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"yogurt",cur=LLCR1.find(x=>x[0]===curId)||LLCR1[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLCR1.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLCR1.length?part:0))/LLCR1.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* CRISPR 2 "Chi decide?" (lessons/crispr-chi, 5 lessons): summary in lingualecta:crispr-chi:course */ var LLCR2=[["maiali","Il maiale che non si ammala","The pig that doesn't get ill","images/ph-piglet.avif"],["zanzare","Le zanzare di Terni","The mosquitoes of Terni","images/ph-mosquito.avif"],["lupi","Il ritorno del metalupo","The return of the dire wolf","images/ig-direwolf-restoration.avif"],["gemelle","Due gemelle in Cina","Twin girls in China","images/cc-embrione.svg"],["decide","Chi decide?","Who decides?","images/2c742f916d27.avif"]];
function llCr2Sum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:crispr-chi:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLCR2.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"maiali",cur=LLCR2.find(x=>x[0]===curId)||LLCR2[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLCR2.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLCR2.length?part:0))/LLCR2.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* Pompei (lessons/pompei, 6 lessons): summary in lingualecta:pompei:course */ var LLPOM=[["mattina","Una mattina a Pompei","A morning in Pompeii","images/15e5f99bb491.avif"],["muri","I muri parlano","The walls talk","images/a9393a364074.avif"],["anfiteatro","Gladiatori all'anfiteatro","Gladiators at the amphitheatre","images/78061279c3a5.avif"],["vesuvio","Il giorno del Vesuvio","The day of Vesuvius","images/bb00af548d4a.avif"],["calchi","Le forme nella cenere","The shapes in the ash","images/5b87f77d8fda.avif"],["scavi","Pompei ritrovata","Pompeii rediscovered","images/c03378667f17.avif"]];
function llPomSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:pompei:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLPOM.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"mattina",cur=LLPOM.find(x=>x[0]===curId)||LLPOM[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLPOM.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLPOM.length?part:0))/LLPOM.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
/* I marchi italiani (lessons/marchi, 8 lessons): summary in lingualecta:marchi:course */ var LLMAR=[["nutella","Nutella","Nutella","images/ph-nut1.avif"],["moka","La moka Bialetti","The Bialetti moka pot","images/ph-moka1.avif"],["barilla","Barilla","Barilla","images/ph-spaghetti.avif"],["vespa","Vespa","Vespa","images/ph-vespa2.avif"],["cinquecento","Fiat 500","Fiat 500","images/ph-fiat2.avif"],["ferrari","Ferrari","Ferrari","images/mk-ferrari.svg"],["olivetti","Olivetti","Olivetti","images/ph-lettera.avif"],["occhiali","Luxottica","Luxottica","images/ph-agordo.avif"]];
function llMarSum(){let c=null;try{c=JSON.parse(localStorage.getItem("lingualecta:marchi:course"))}catch{}let L=Object.assign({},c&&c.lessons||{});let n=LLMAR.filter(x=>L[x[0]]&&L[x[0]].done).length,curId=c&&c.cur||"nutella",cur=LLMAR.find(x=>x[0]===curId)||LLMAR[0],cs=L[cur[0]]||{};let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));return{L,n,all:n===LLMAR.length,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:Math.min(1,(n+(n<LLMAR.length?part:0))/LLMAR.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
function LLink({c,href,className,children}){return c&&c.externalHref?LLh("a",{href:c.externalHref,className},children):(0,pi.jsx)(ae,{href:href||`/courses/${c.id}`,className,children})}
function LCover({c,src,className}){let u=src||c&&c.photo&&c.photo.src;return u?LLh("img",{src:u,alt:"",className,loading:"lazy",style:c&&c.photo&&!src?{objectPosition:c.photo.position}:void 0}):LLh("span",{className:`${className} ll-drawn hue-${c?c.hue:"gold"}`},(0,pi.jsx)(on,{name:c?c.motif:"star",className:"ll-motif"}))}
function llContinue(e){let ia=llIce(),ice=da.find(c=>c.id==="animali-glaciali"),is=llIceSum(),pa=da.find(c=>c.id==="pasta-pizza"),ps=llPastaSum(),pz=da.find(c=>c.id==="pizza"),zs=llPizzaSum();
 let paK=pa&&ps.any&&!ps.all?{c:pa,src:ps.cur[3],title:ps.cur[1],en:ps.cur[2],p:ps.p,mid:ps.mid}:null,iceT=0;try{iceT=(JSON.parse(localStorage.getItem("lingualecta:iceage:course"))||{}).t||0}catch{}
 let pzK=pz&&zs.any&&!zs.all?{c:pz,src:zs.cur[3],title:zs.cur[1],en:zs.cur[2],p:zs.p,mid:zs.mid}:null;
 let dz=da.find(c=>c.id==="dna"),ds=llDnaSum(),dzK=dz&&ds.any&&!ds.all?{c:dz,src:ds.cur[3],title:ds.cur[1],en:ds.cur[2],p:ds.p,mid:ds.mid}:null; let c1=da.find(c=>c.id==="crispr1"),c1s=llCr1Sum(),c1K=c1&&c1s.any&&!c1s.all?{c:c1,src:c1s.cur[3],title:c1s.cur[1],en:c1s.cur[2],p:c1s.p,mid:c1s.mid}:null; let c2=da.find(c=>c.id==="crispr2"),c2s=llCr2Sum(),c2K=c2&&c2s.any&&!c2s.all?{c:c2,src:c2s.cur[3],title:c2s.cur[1],en:c2s.cur[2],p:c2s.p,mid:c2s.mid}:null; let pm=da.find(c=>c.id==="pompei"),pms=llPomSum(),pmK=pm&&pms.any&&!pms.all?{c:pm,src:pms.cur[3],title:pms.cur[1],en:pms.cur[2],p:pms.p,mid:pms.mid}:null; let mk=da.find(c=>c.id==="marchi-italiani"),mks=llMarSum(),mkK=mk&&mks.any&&!mks.all?{c:mk,src:mks.cur[3],title:mks.cur[1],en:mks.cur[2],p:mks.p,mid:mks.mid}:null; if(mkK&&mks.t>=Math.max(pmK?pms.t:0,c2K?c2s.t:0,c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return mkK; if(pmK&&pms.t>=Math.max(mkK?mks.t:0,c2K?c2s.t:0,c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return pmK; if(c2K&&c2s.t>=Math.max(pmK?pms.t:0,c1K?c1s.t:0,dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c2K; if(c1K&&c1s.t>=Math.max(dzK?ds.t:0,pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return c1K; if(dzK&&ds.t>=Math.max(pzK?zs.t:0,paK?ps.t:0,ice&&is.any&&!is.all?iceT:0))return dzK; if(pzK&&(!(ice&&is.any&&!is.all)||zs.t>iceT)&&(!paK||zs.t>ps.t))return pzK;
 if(paK&&(!(ice&&is.any&&!is.all)||ps.t>iceT))return paK;
 if(ice&&is.any&&!is.all)return{c:ice,src:is.cur[3],title:is.cur[1],en:is.cur[2],p:is.p,mid:is.mid};
 if(pa&&is.all&&!ps.all)return{c:pa,src:LLPASTA[0][3],title:pa.titleIt,en:pa.title,p:0,forYou:!0};
 if(pz&&ps.all&&!zs.all)return{c:pz,src:LLPIZZA[0][3],title:pz.titleIt,en:pz.title,p:0,forYou:!0};
 /* LinguaLecta (13 Dec 2026): for now the Home card always opens the new Ice Age course, not older courses such as "The Ice Age" (era-glaciale). Later this will depend on what the learner uses. */
 if(ice)return{c:ice,src:"images/ig-mammut-909a3b.avif",title:ice.titleIt,en:ice.title,p:ia&&ia.done?1:0,forYou:!(ia&&ia.done)};
 let done=(c,m)=>Object.keys(e.results).some(k=>k.startsWith(`${c.id}/${m.id}@`)),last=c=>Math.max(0,...Object.values(e.results).filter(r=>r.lessonKey&&r.lessonKey.startsWith(c.id+"/")).map(r=>+new Date(r.completedAt)||0));
 let cand=da.filter(c=>!c.externalHref&&(e.enrollments[c.id]||c.modules.some(m=>done(c,m)))).map(c=>({c,m:c.modules.find(m=>!m.comingSoon&&!done(c,m)),t:last(c)})).filter(x=>x.m).sort((a,b)=>b.t-a.t)[0];
 if(cand){let pl=cand.c.modules.filter(m=>!m.comingSoon),dn=pl.filter(m=>done(cand.c,m)).length,img=typeof hI=="function"?hI(cand.m):null;return{c:cand.c,href:`/courses/${cand.c.id}/${cand.m.id}`,src:img&&img.src,title:cand.m.title,en:cand.m.titleEn,p:dn/Math.max(1,pl.length)}}
 let fy=llForYou(e,ia,done,last);return fy?{c:fy,title:fy.titleIt,en:fy.title,p:0,forYou:!0}:null}
/* "For you": nothing in progress. Recommend a course like the one finished most recently (same topic first), else the Ice Age course. */
function llForYou(e,ia,done,last){let ice=da.find(c=>c.id==="animali-glaciali"),iceT=ia&&ia.done?Math.max(1,...(e.atlas||[]).filter(x=>String(x.id).startsWith("animali-glaciali/")).map(x=>+new Date(x.savedAt)||0)):0;
 let started=c=>c.id==="animali-glaciali"?!!(ia&&ia.step>0):c.id==="pasta-pizza"?llPastaSum().any:c.id==="pizza"?llPizzaSum().any:c.id==="dna"?llDnaSum().any:c.id==="crispr1"?llCr1Sum().any:c.id==="crispr2"?llCr2Sum().any:c.id==="pompei"?llPomSum().any:c.id==="marchi-italiani"?llMarSum().any:!!e.enrollments[c.id]||c.modules.some(m=>done(c,m));
 let ok=c=>llPlayable(c)&&!started(c);
 let past=da.filter(started).map(c=>({c,t:c.id==="animali-glaciali"?iceT:c.id==="pasta-pizza"?llPastaSum().t:c.id==="pizza"?llPizzaSum().t:c.id==="dna"?llDnaSum().t:c.id==="crispr1"?llCr1Sum().t:c.id==="crispr2"?llCr2Sum().t:c.id==="pompei"?llPomSum().t:c.id==="marchi-italiani"?llMarSum().t:last(c)})).sort((a,b)=>b.t-a.t);
 if(!past.length)return ice&&ok(ice)?ice:da.find(ok)||null;
 let words=c=>new Set(`${c.title} ${c.titleIt}`.toLowerCase().match(/[a-zà-ù]{4,}/g)||[]);
 let near={luoghi:["storia","cultura"],storia:["luoghi","cultura","geopolitica","filosofia","miti"],scienza:["natura","business"],business:["scienza","geopolitica"],cultura:["luoghi","storia","letteratura"],natura:["scienza","luoghi"],filosofia:["storia","letteratura"],miti:["fantasy","storia","letteratura"],letteratura:["filosofia","miti","cultura"],fantasy:["miti","letteratura"],sport:["cultura","business"],geopolitica:["storia","business"]};
 let pick=(p,inTopic)=>{let w=words(p);return da.filter(c=>ok(c)&&inTopic(c)).map(c=>({c,s:[...words(c)].filter(x=>w.has(x)).length+(c.externalHref?.5:0)})).sort((a,b)=>b.s-a.s).map(x=>x.c)[0]};
 let inT=t=>c=>c.topicId===t||(c.alsoIn||[]).includes(t);
 for(let{c:p}of past){let r=pick(p,inT(p.topicId));if(r)return r}
 for(let{c:p}of past)for(let t of near[p.topicId]||[]){let r=pick(p,inT(t));if(r)return r}
 return llTrending().find(ok)||da.find(ok)||null}
function llTrending(){let pool=da.filter(llPlayable),by={};pool.forEach(c=>{(by[c.topicId]=by[c.topicId]||[]).push(c)});let tops=Object.keys(by),seed=Math.floor(Date.now()/864e5),out=[];
 tops.sort((a,b)=>((a.charCodeAt(0)*31+seed)%97)-((b.charCodeAt(0)*31+seed)%97));
 tops.forEach(t=>{let L=by[t].slice().sort((a,b)=>(+!!b.photo)-(+!!a.photo)||(+!!b.externalHref)-(+!!a.externalHref));out.push(L[seed%Math.min(2,L.length)]||L[0])});return out.slice(0,8)}
function llName(e,u){let n=e.profile&&e.profile.displayName;if(n&&n.trim())return n.trim().split(/\s+/)[0];let m=u&&u.email;if(m){let f=m.split("@")[0].split(/[._-]/)[0];if(f&&/^[a-z]+$/i.test(f))return f[0].toUpperCase()+f.slice(1).toLowerCase()}return""}
/* LinguaLecta: fox line on Home. Italian; a tap shows the English (looks the same). Rotates each time the app opens. */
var LLSAY=[["Ciao! Iniziamo?","Hi! Shall we start?"],["Ciao! Una storia?","Hi! A story?"],["Vediamo!","Let's see!"],["Ciao! Ci sei?","Hi! Are you in?"],["Si va?","Shall we go?"]],LLSAYMID=["Dove eravamo?","Where were we?"],llSayN=null;
function LFoxSay({mid}){let[en,setEn]=(0,vn.useState)(!1);if(llSayN===null){let n=0;try{n=+(localStorage.getItem("lingualecta:foxsay")||0)||0;localStorage.setItem("lingualecta:foxsay",String(n+1))}catch{n=Math.floor(Math.random()*LLSAY.length)}llSayN=n%LLSAY.length}let l=mid?LLSAYMID:LLSAY[llSayN];return LLh("span",{className:"ll-say-b",lang:en?"en":"it",onClick:()=>setEn(v=>!v),style:{WebkitTapHighlightColor:"transparent",userSelect:"none",WebkitUserSelect:"none"}},LLh("i",{"aria-hidden":"true"}),en?l[1]:l[0])}
function LHome(){let{state:e,ready:a,user:u}=oe();if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");let k=llContinue(e),T=llTrending().filter(c=>!(k&&k.forYou&&c.id===k.c.id));
 let nm=llName(e,u);return LLh("div",{className:"wrap ll-home"},
  k&&LLh("section",{className:"ll-sec"},LLh("div",{className:"ll-say"},LLh("span",{className:"ll-say-fox"},(0,pi.jsx)(LFoxAlive,{size:64})),(0,pi.jsx)(LFoxSay,{mid:!k.forYou})),
   (0,pi.jsx)(LLink,{c:k.c,href:k.href,className:"ll-cont",children:[(0,pi.jsx)(LCover,{c:k.c,src:k.src,className:"ll-cont-img"},"i"),LLh("span",{key:"g",className:"ll-cont-shade"}),k.mid&&LLh("span",{key:"c",className:"ll-cont-tag"},LLh("svg",{viewBox:"0 0 24 24",width:13,height:13,"aria-hidden":"true"},LLh("path",{d:"M12 4a8 8 0 1 0 8 8",fill:"none",stroke:"currentColor",strokeWidth:2.6,strokeLinecap:"round"}),LLh("path",{d:"M10.5 8.6v6.8l5.4-3.4z",fill:"currentColor"})),"Continue"),LLh("span",{key:"t",className:"ll-cont-text"},LLh("span",{className:"ll-cont-title"},k.title),LLh("span",{className:"ll-cont-en"},k.en),!k.forYou&&LLh("span",{className:"ll-bar"},LLh("i",{style:{width:`${Math.round(100*k.p)}%`}}))),LLh("span",{key:"p",className:"ll-play","aria-hidden":"true"},LLh("svg",{viewBox:"0 0 24 24",width:22,height:22},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))]})),
  LLh("section",{className:"ll-sec"},LLh("div",{className:"ll-h-row"},LLh("h2",{className:"ll-h"},"Trending"),(0,pi.jsx)(ae,{href:"/library",className:"ll-more",children:"All"})),
   LLh("div",{className:"ll-rail"},T.map(c=>(0,pi.jsx)(LLink,{c,className:"ll-tcard",children:[(0,pi.jsx)(LCover,{c,className:"ll-tcard-img"},"i"),LLh("span",{key:"g",className:"ll-tcard-shade"}),LLh("span",{key:"n",className:"ll-tcard-text"},LLh("span",{className:"ll-tcard-title"},c.titleIt),LLh("span",{className:"ll-tcard-en"},c.title))]},c.id)))),
  LLh("section",{className:"ll-sec"},LLh("h2",{className:"ll-h"},"Practise Italian"),(0,pi.jsx)(LPractise,{e,mode:"home"}),(0,pi.jsx)(LPTiles,{e})))}
/* Discoveries as collections */
function LLib(){return LLh("div",{className:"lb-grid"},tm.map(t=>{let inner=[LLh("span",{key:"i",className:t.photo?"lb-img":`lb-img ll-drawn hue-${t.hue}`},t.photo?LLh("img",{src:t.photo.src,alt:"",loading:"lazy",style:{objectPosition:t.photo.position}}):(0,pi.jsx)(on,{name:t.motif,className:"ll-motif"})),LLh("span",{key:"b",className:"lb-bar"},LLh("span",{className:"lb-it"},t.titleIt),LLh("span",{className:"lb-en"},t.title))];return t.comingSoon?LLh("div",{key:t.id,className:"lb-tile soon","aria-label":`${t.title}: coming soon`},inner):(0,pi.jsx)(ae,{href:`/topics/${t.id}`,className:"lb-tile",children:inner},t.id)}))}
/* ===== LinguaLecta: Home F, Italian page, Phrases, Discoveries G (hand-written additions, 13 Dec 2026) ===== */
var LLPH=[
 {it:"In bocca al lupo!",en:"Good luck!",w:[["In","in"],["bocca","mouth"],["al","to the"],["lupo!","wolf"]]},
 {it:"Non vedo l'ora!",en:"I can't wait!",w:[["Non","not"],["vedo","I see"],["l'ora!","the hour"]]},
 {it:"Che bello!",en:"How lovely!",w:[["Che","how, what"],["bello!","beautiful"]]},
 {it:"Piano piano.",en:"Little by little.",w:[["Piano","slowly"],["piano.","slowly"]]},
 {it:"Meno male!",en:"Thank goodness!",w:[["Meno","less"],["male!","bad"]]},
 {it:"Magari!",en:"I wish! If only!",w:[["Magari!","if only, maybe"]]},
 {it:"Ci vediamo dopo!",en:"See you later!",w:[["Ci","each other"],["vediamo","we see"],["dopo!","later"]]},
 {it:"Acqua in bocca!",en:"Keep it secret!",w:[["Acqua","water"],["in","in"],["bocca!","mouth"]]},
 {it:"Che peccato!",en:"What a pity!",w:[["Che","what"],["peccato!","sin, pity"]]},
 {it:"Buon appetito!",en:"Enjoy your meal!",w:[["Buon","good"],["appetito!","appetite"]]},
 {it:"Non c'è problema.",en:"No problem.",w:[["Non","not"],["c'è","there is"],["problema.","problem"]]},
 {it:"Tutto a posto?",en:"All good?",w:[["Tutto","everything"],["a","in"],["posto?","place"]]},
 {it:"Un attimo!",en:"Just a moment!",w:[["Un","a"],["attimo!","moment"]]},
 {it:"Che caldo!",en:"It's so hot!",w:[["Che","what"],["caldo!","heat, hot"]]},
 {it:"Fa freddo.",en:"It's cold.",w:[["Fa","it makes"],["freddo.","cold"]]},
 {it:"Come va?",en:"How's it going?",w:[["Come","how"],["va?","it goes"]]},
 {it:"A presto!",en:"See you soon!",w:[["A","to, until"],["presto!","soon"]]},
 {it:"Non lo so.",en:"I don't know.",w:[["Non","not"],["lo","it"],["so.","I know"]]},
 {it:"Mi piace molto.",en:"I like it a lot.",w:[["Mi","to me"],["piace","it pleases"],["molto.","a lot"]]},
 {it:"Sono stanco morto.",en:"I'm dead tired.",w:[["Sono","I am"],["stanco","tired"],["morto.","dead"]]},
 {it:"Costa un occhio della testa.",en:"It costs an arm and a leg.",w:[["Costa","it costs"],["un","an"],["occhio","eye"],["della","of the"],["testa.","head"]]},
 {it:"Ho una fame da lupo!",en:"I'm starving!",w:[["Ho","I have"],["una","a"],["fame","hunger"],["da","like a"],["lupo!","wolf"]]},
 {it:"Chi dorme non piglia pesci.",en:"The early bird catches the worm.",w:[["Chi","who"],["dorme","sleeps"],["non","not"],["piglia","catches"],["pesci.","fish"]]},
 {it:"Dai, andiamo!",en:"Come on, let's go!",w:[["Dai,","come on"],["andiamo!","let's go"]]}
];
var llBare=t=>t.replace(/[!?.,;:]+$/,"");
/* ===== LinguaLecta: Phrases = your phrases + everyday phrases in situations (20 Dec 2026) =====
   6 everyday situations x 8 phrases, each practised as a fox scene; the 24 expressions above are the 7th group.
   Progress per phrase in localStorage "lingualecta:phprog" {it:{ok,no}}; learned at 3 right answers. Scenes played: "lingualecta:scenes". */
var LLSIT=[{"id": "saluti", "it": "Saluti", "en": "Hello and goodbye", "who": "a neighbour", "end": {"it": "Ciao, a presto!", "en": "Bye, see you soon!"}, "ph": [{"it": "Ciao!", "en": "Hi!", "w": [["Ciao!", "hi, bye"]], "cue": ["Ehi, ciao!", "Hey, hi!"]}, {"it": "Buongiorno!", "en": "Good morning!", "w": [["Buongiorno!", "good morning"]], "cue": ["Sono le otto di mattina…", "It's eight in the morning…"]}, {"it": "Buonasera!", "en": "Good evening!", "w": [["Buonasera!", "good evening"]], "cue": ["Sono le sette di sera…", "It's seven in the evening…"]}, {"it": "Come stai?", "en": "How are you?", "w": [["Come", "how"], ["stai?", "you are"]], "cue": ["Ciao! Che piacere vederti!", "Hi! So nice to see you!"]}, {"it": "Sto bene, grazie.", "en": "I'm fine, thanks.", "w": [["Sto", "I am"], ["bene,", "well"], ["grazie.", "thanks"]], "cue": ["Come stai?", "How are you?"]}, {"it": "Arrivederci!", "en": "Goodbye!", "w": [["Arrivederci!", "goodbye"]], "cue": ["Allora, io vado.", "Right, I'm off."]}, {"it": "A domani!", "en": "See you tomorrow!", "w": [["A", "until"], ["domani!", "tomorrow"]], "cue": ["Ci vediamo domani?", "See you tomorrow?"]}, {"it": "Buona giornata!", "en": "Have a nice day!", "w": [["Buona", "good"], ["giornata!", "day"]], "cue": ["Grazie di tutto, ciao!", "Thanks for everything, bye!"]}]}, {"id": "conoscersi", "it": "Conoscersi", "en": "Meeting someone", "who": "someone at a party", "end": {"it": "Piacere di conoscerti!", "en": "Nice to meet you!"}, "ph": [{"it": "Come ti chiami?", "en": "What's your name?", "w": [["Come", "how"], ["ti", "yourself"], ["chiami?", "you call"]], "cue": ["Ciao! Sono nuova qui.", "Hi! I'm new here."]}, {"it": "Mi chiamo Anna.", "en": "My name is Anna.", "w": [["Mi", "myself"], ["chiamo", "I call"], ["Anna.", "Anna"]], "cue": ["Come ti chiami?", "What's your name?"]}, {"it": "Piacere!", "en": "Nice to meet you!", "w": [["Piacere!", "pleasure"]], "cue": ["Io mi chiamo Volpe.", "My name is Fox."]}, {"it": "Di dove sei?", "en": "Where are you from?", "w": [["Di", "from"], ["dove", "where"], ["sei?", "you are"]], "cue": ["Non sei italiana, vero?", "You're not Italian, are you?"]}, {"it": "Sono di Londra.", "en": "I'm from London.", "w": [["Sono", "I am"], ["di", "from"], ["Londra.", "London"]], "cue": ["Di dove sei?", "Where are you from?"]}, {"it": "Abito a Milano.", "en": "I live in Milan.", "w": [["Abito", "I live"], ["a", "in"], ["Milano.", "Milan"]], "cue": ["E dove abiti adesso?", "And where do you live now?"]}, {"it": "Che lavoro fai?", "en": "What do you do?", "w": [["Che", "what"], ["lavoro", "work"], ["fai?", "you do"]], "cue": ["Io lavoro in una libreria.", "I work in a bookshop."]}, {"it": "Sto imparando l'italiano.", "en": "I'm learning Italian.", "w": [["Sto", "I am"], ["imparando", "learning"], ["l'italiano.", "Italian"]], "cue": ["Parli molto bene!", "You speak very well!"]}]}, {"id": "bar", "it": "Al bar e al ristorante", "en": "Eating and drinking", "who": "the waiter", "end": {"it": "Ecco a te! Buon appetito.", "en": "Here you are! Enjoy."}, "ph": [{"it": "Un tavolo per due, per favore.", "en": "A table for two, please.", "w": [["Un", "a"], ["tavolo", "table"], ["per", "for"], ["due,", "two"], ["per", "for"], ["favore.", "favour"]], "cue": ["Buonasera! Quante persone?", "Good evening! How many people?"]}, {"it": "Vorrei un caffè.", "en": "I'd like a coffee.", "w": [["Vorrei", "I would like"], ["un", "a"], ["caffè.", "coffee"]], "cue": ["Cosa prendi?", "What will you have?"]}, {"it": "Per me un'acqua.", "en": "A water for me.", "w": [["Per", "for"], ["me", "me"], ["un'acqua.", "a water"]], "cue": ["E da bere?", "And to drink?"]}, {"it": "Prendo la pizza.", "en": "I'll have the pizza.", "w": [["Prendo", "I take"], ["la", "the"], ["pizza.", "pizza"]], "cue": ["Avete deciso?", "Have you decided?"]}, {"it": "Senza zucchero, grazie.", "en": "No sugar, thanks.", "w": [["Senza", "without"], ["zucchero,", "sugar"], ["grazie.", "thanks"]], "cue": ["Zucchero?", "Sugar?"]}, {"it": "È buonissimo!", "en": "It's delicious!", "w": [["È", "it is"], ["buonissimo!", "very good"]], "cue": ["Ti piace il tiramisù?", "Do you like the tiramisu?"]}, {"it": "Il conto, per favore.", "en": "The bill, please.", "w": [["Il", "the"], ["conto,", "bill"], ["per", "for"], ["favore.", "favour"]], "cue": ["Desideri altro?", "Would you like anything else?"]}, {"it": "Posso pagare con la carta?", "en": "Can I pay by card?", "w": [["Posso", "can I"], ["pagare", "to pay"], ["con", "with"], ["la", "the"], ["carta?", "card"]], "cue": ["Sono venti euro.", "That's twenty euros."]}]}, {"id": "negozio", "it": "In negozio", "en": "Shopping", "who": "the shop owner", "end": {"it": "Grazie a te, torna presto!", "en": "Thank you, come back soon!"}, "ph": [{"it": "Quanto costa?", "en": "How much is it?", "w": [["Quanto", "how much"], ["costa?", "it costs"]], "cue": ["Ti piace questa borsa?", "Do you like this bag?"]}, {"it": "È troppo caro.", "en": "It's too expensive.", "w": [["È", "it is"], ["troppo", "too"], ["caro.", "expensive"]], "cue": ["Costa trecento euro.", "It costs three hundred euros."]}, {"it": "Mi piace.", "en": "I like it.", "w": [["Mi", "to me"], ["piace.", "it pleases"]], "cue": ["Che ne dici di questo cappello?", "What do you think of this hat?"]}, {"it": "Non mi piace.", "en": "I don't like it.", "w": [["Non", "not"], ["mi", "to me"], ["piace.", "it pleases"]], "cue": ["E questo, giallo e verde?", "And this one, yellow and green?"]}, {"it": "Preferisco questo.", "en": "I prefer this one.", "w": [["Preferisco", "I prefer"], ["questo.", "this one"]], "cue": ["Il rosso o il blu?", "The red one or the blue one?"]}, {"it": "Posso provarlo?", "en": "Can I try it on?", "w": [["Posso", "can I"], ["provarlo?", "try it on"]], "cue": ["È la tua taglia.", "It's your size."]}, {"it": "Basta così, grazie.", "en": "That's all, thanks.", "w": [["Basta", "enough"], ["così,", "like this"], ["grazie.", "thanks"]], "cue": ["Altro?", "Anything else?"]}, {"it": "Grazie mille!", "en": "Thanks a lot!", "w": [["Grazie", "thanks"], ["mille!", "a thousand"]], "cue": ["Ecco il tuo resto.", "Here's your change."]}]}, {"id": "giro", "it": "In giro", "en": "Finding your way", "who": "a stranger in the street", "end": {"it": "Prego! Buona passeggiata.", "en": "You're welcome! Enjoy your walk."}, "ph": [{"it": "Scusi, dov'è la stazione?", "en": "Excuse me, where's the station?", "w": [["Scusi,", "excuse me"], ["dov'è", "where is"], ["la", "the"], ["stazione?", "station"]], "cue": ["Posso aiutarti?", "Can I help you?"]}, {"it": "Dov'è il bagno?", "en": "Where's the toilet?", "w": [["Dov'è", "where is"], ["il", "the"], ["bagno?", "bathroom"]], "cue": ["Hai bisogno di qualcosa?", "Do you need anything?"]}, {"it": "Come arrivo al museo?", "en": "How do I get to the museum?", "w": [["Come", "how"], ["arrivo", "I get"], ["al", "to the"], ["museo?", "museum"]], "cue": ["Cerchi qualcosa?", "Are you looking for something?"]}, {"it": "È lontano?", "en": "Is it far?", "w": [["È", "it is"], ["lontano?", "far"]], "cue": ["La stazione è dopo il ponte.", "The station is after the bridge."]}, {"it": "A destra.", "en": "On the right.", "w": [["A", "on"], ["destra.", "right"]], "cue": ["Dov'è l'uscita?", "Where's the exit?"]}, {"it": "A sinistra.", "en": "On the left.", "w": [["A", "on"], ["sinistra.", "left"]], "cue": ["E la biglietteria?", "And the ticket office?"]}, {"it": "Sempre dritto.", "en": "Straight on.", "w": [["Sempre", "always"], ["dritto.", "straight"]], "cue": ["Devo girare?", "Do I have to turn?"]}, {"it": "Andiamo!", "en": "Let's go!", "w": [["Andiamo!", "let's go"]], "cue": ["Il treno parte tra cinque minuti!", "The train leaves in five minutes!"]}]}, {"id": "capire", "it": "Quando non capisci", "en": "When you don't understand", "who": "someone who talks very fast", "end": {"it": "Va bene, adesso parlo piano!", "en": "All right, I'll speak slowly now!"}, "ph": [{"it": "Non capisco.", "en": "I don't understand.", "w": [["Non", "not"], ["capisco.", "I understand"]], "cue": ["Domani-alle-otto-davanti-al-duomo-va-bene?", "Tomorrow at eight in front of the cathedral, OK?"]}, {"it": "Puoi ripetere?", "en": "Can you say that again?", "w": [["Puoi", "can you"], ["ripetere?", "repeat"]], "cue": ["Il-treno-parte-dal-binario-sette!", "The train leaves from platform seven!"]}, {"it": "Più lentamente, per favore.", "en": "More slowly, please.", "w": [["Più", "more"], ["lentamente,", "slowly"], ["per", "for"], ["favore.", "favour"]], "cue": ["Ecco-il-caffè-un-euro-e-venti-grazie!", "Here's the coffee, one euro twenty, thanks!"]}, {"it": "Come si dice in italiano?", "en": "How do you say it in Italian?", "w": [["Come", "how"], ["si", "one"], ["dice", "says"], ["in", "in"], ["italiano?", "Italian"]], "cue": ["Cerchi una parola?", "Looking for a word?"]}, {"it": "Che cosa significa?", "en": "What does it mean?", "w": [["Che", "what"], ["cosa", "thing"], ["significa?", "it means"]], "cue": ["Ho tanto sonno: sbadiglio!", "I'm so sleepy: I'm yawning!"]}, {"it": "Scusi.", "en": "Sorry.", "w": [["Scusi.", "excuse me, sorry"]], "cue": ["Ahi! Il mio piede!", "Ouch! My foot!"]}, {"it": "Non ho capito bene.", "en": "I didn't quite understand.", "w": [["Non", "not"], ["ho", "I have"], ["capito", "understood"], ["bene.", "well"]], "cue": ["Hai capito tutto?", "Did you understand everything?"]}, {"it": "Puoi aiutarmi?", "en": "Can you help me?", "w": [["Puoi", "can you"], ["aiutarmi?", "help me"]], "cue": ["Sembri un po' perso.", "You look a bit lost."]}]}];
LLSIT.forEach(S=>S.ph.forEach(p=>{p.sit=S.id;PQCUE[p.it]=p.cue}));
var LLEXPR=LLPH.slice();
LLSIT.push({id:"espressioni",it:"Modi di dire",en:"Everyday expressions",who:"a friend",end:{it:"Perfetto! Parli come un italiano.",en:"Perfect! You talk like an Italian."},ph:LLEXPR.filter(p=>PQCUE[p.it]).map(p=>(p.sit="espressioni",p))});
LLPH.unshift(...LLSIT.slice(0,6).flatMap(S=>S.ph));
var LLPHSRC={mix:{t:"Mix",s:"Half your phrases, half everyday phrases"},mine:{t:"Your phrases",s:"Only the phrases you saved"},every:{t:"Everyday phrases",s:"Real situations, played with the fox"}};
function llPhProg(){try{let a=JSON.parse(localStorage.getItem("lingualecta:phprog")||"{}");return a&&typeof a==="object"?a:{}}catch{return{}}}
function llPhLearned(it,g){let r=(g||llPhProg())[it];return!!r&&r.ok>=3}
function llScenes(){try{let a=JSON.parse(localStorage.getItem("lingualecta:scenes")||"[]");return Array.isArray(a)?a:[]}catch{return[]}}
function llPhResult(it,ok){try{let g=llPhProg(),ps=it.fmt==="chat"?(it.phrases||[]):[it.phrase].filter(Boolean);ps.forEach(p=>{let r=g[p]||{ok:0,no:0};ok?r.ok++:r.no++;g[p]=r});localStorage.setItem("lingualecta:phprog",JSON.stringify(g));let d=llScenes(),add=ok?[it.scene,...ps.map(p=>(llSitOf(p)||{}).id)].filter(Boolean):[];add.forEach(x=>d.includes(x)||d.push(x));add.length&&localStorage.setItem("lingualecta:scenes",JSON.stringify(d))}catch{}}
function llNextSit(){let d=llScenes();return LLSIT.find(S=>!d.includes(S.id))||LLSIT[0]}
function llSitOf(it){return LLSIT.find(S=>S.ph.some(p=>p.it===it))}
/* phrases not learned yet first, then the rest, each part shuffled */
function llPhOrder(a){let g=llPhProg();return[...li(a.filter(p=>!llPhLearned(p.it,g))),...li(a.filter(p=>llPhLearned(p.it,g)))]}
function llPhPools(){let sv=llPhrasesSaved(),mine=LLPH.filter(p=>sv.includes(p.it)),d=llScenes(),every=LLSIT.filter(S=>d.includes(S.id)).flatMap(S=>S.ph),nx=llNextSit();if(every.length<6)every=[...every,...nx.ph.filter(p=>!every.includes(p))];every=every.filter(p=>!sv.includes(p.it));return{mine:llPhOrder(mine),every:llPhOrder(every),nx}}
/* a fox scene: 3 turns from one situation, wrong answers come from other situations */
function llScene(S,ps){let g=llPhProg(),pick=(ps&&ps.length>=2?ps:llPhOrder(S.ph)).filter(p=>PQCUE[p.it]).slice(0,3),others=LLPH.filter(q=>q.sit!==S.id&&PQCUE[q.it]);
 return{id:"ph:scene:"+S.id+":"+pick.map(p=>p.it).join("|"),fmt:"chat",source:"phrase",scene:S.id,phrases:pick.map(p=>p.it),turns:pick.map(p=>({fox:{it:PQCUE[p.it][0],en:PQCUE[p.it][1]},opts:li([{it:p.it,en:p.en,ok:!0},...li(others).slice(0,2).map(q=>({it:q.it,en:q.en}))])})),end:S.end}}
/* Metti in ordine: wrong tiles that look right (another form of a word in the sentence), so order questions aren't too easy. Keeps the word's capital and its . ! ? so the first and last tiles don't give the answer away. */
var LLTRAP={il:["la","lo"],la:["il","le"],lo:["il","la"],i:["le","gli"],le:["i","la"],gli:["i","le"],un:["una","uno"],una:["un","uno"],uno:["un","una"],al:["alla","allo"],alla:["al","alle"],del:["della","dei"],della:["del","delle"],nel:["nella","nei"],nella:["nel","nelle"],sul:["sulla"],in:["nel","a"],a:["al","in"],di:["da","del"],da:["di","dal"],per:["di","da"],con:["col","come"],non:["no","né"],no:["non"],"è":["e","sono"],e:["è","ed"],"c'è":["ci","c'era"],ci:["mi","ti"],mi:["me","ti"],ti:["te","mi"],me:["mi"],lo:["la","li"],che:["chi","cosa"],chi:["che"],come:["con","cosa"],sono:["è","siamo"],ho:["ha","hai"],ha:["ho","hanno"],hai:["ha","ho"],va:["vai","vado"],fa:["fai","faccio"],sei:["è","siete"],siamo:["sono","siete"],molto:["molta","molti"],tutto:["tutti","tutta"],buon:["buono","buona"],buono:["buona","buon"],bello:["bella","bel"],grazie:["grazia"],prego:["prega"],quanto:["quanta","quanti"],questo:["questa","questi"],quello:["quella","quel"]};
function llTrapOf(w){let m=w.match(/^(.*?)([.!?,;:»]*)$/),core=m[1],tail=m[2],cap=/^[A-ZÀ-Ý]/.test(core),lw=core.toLowerCase(),out=[];
 if(LLTRAP[lw])out.push(...LLTRAP[lw]);
 else if(lw.length>2&&/^[a-zà-ù']+$/.test(lw)){
  if(/iamo$/.test(lw))out.push(...li([lw.replace(/iamo$/,"ate"),lw.replace(/iamo$/,"ete")]));
  else if(/[aeiou]i$/.test(lw)||/[àèéìòù]$/.test(lw)){}
  else if(/o$/.test(lw))out.push(lw.slice(0,-1)+"a",lw.slice(0,-1)+"i");
  else if(/a$/.test(lw))out.push(lw.slice(0,-1)+"e",lw.slice(0,-1)+"o");
  else if(/e$/.test(lw))out.push(lw.slice(0,-1)+"i",lw.slice(0,-1)+"a");
  else if(/i$/.test(lw))out.push(lw.slice(0,-1)+"e",lw.slice(0,-1)+"o")}
 return out.map(t=>(cap?t.charAt(0).toUpperCase()+t.slice(1):t)+tail)}
function pqTraps(words,n,have){let seen=new Set([...words,...(have||[])].map(pqNorm)),out=[],cand=[];
 words.forEach((w,i)=>llTrapOf(w).forEach((t,j)=>cand.push({t,i,j})));
 /* one per word first, starting with the first and last word (they carry the capital and the !), then the rest */
 let order=li(cand).sort((a,b)=>a.j-b.j||(+(b.i===0||b.i===words.length-1))-(+(a.i===0||a.i===words.length-1))),used=new Set;
 for(let pass=0;pass<2&&out.length<n;pass++)for(let c of order){if(out.length>=n)break;if(pass===0&&used.has(c.i))continue;let k=pqNorm(c.t);if(!k||seen.has(k))continue;seen.add(k);used.add(c.i);out.push(c.t)}
 return out}
function llPhOne(p,f){let pool=LLPH.filter(q=>q.sit!==p.sit||q===p);
 if(f==="scegli"){let o=li(pool.filter(q=>q!==p&&q.en!==p.en)).slice(0,2).map(q=>q.it);return{id:"ph:s:"+p.it,fmt:"scegli",source:"phrase",phrase:p.it,ask:`Come si dice «${p.en}»?`,term:p.en,tk:"Come si dice",options:li([p.it,...o]),answer:p.it,say:p.it}}
 if(f==="ordina"){let t=p.it.split(/\s+/);if(t.length<2)f="significa";else return{id:"ph:o:"+p.it,fmt:"ordina",source:"phrase",phrase:p.it,tiles:li([...t,...pqTraps(t,t.length>=4?3:2)]),target:p.it,head:p.en,answer:p.it,say:p.it}}
 if(f==="significa"){let o=li(pool.filter(q=>q!==p&&q.en!==p.en)).slice(0,2).map(q=>q.en);return{id:"ph:m:"+p.it,fmt:"scegli",source:"phrase",phrase:p.it,ask:`Cosa vuol dire «${p.it}»?`,term:p.it,options:li([p.en,...o]),answer:p.en,say:p.it}}
 let cand=p.w.map(([t])=>llBare(t)).filter(t=>t.length>2),ans=cand.sort((a,b)=>b.length-a.length)[0]||llBare(p.w[0][0]),sp=pqSplit(p.it,ans)||{before:"",after:"",hit:ans};
 let others=li(LLPH.flatMap(q=>q.w.map(([t])=>llBare(t))).filter(x=>x.length>2&&x.toLowerCase()!==ans.toLowerCase())).filter((x,q,a)=>a.indexOf(x)===q).slice(0,2);
 return{id:"ph:a:"+p.it,fmt:"ascolta",source:"phrase",phrase:p.it,line:p.it,before:sp.before,after:sp.after,answer:sp.hit,options:li([sp.hit,...others]),en:p.en}}
/* a practice session: src mix | mine | every; at most one fox chat; one=Everything (a single phrase item, yours first) */
function pqPhraseItems(n,one,src){src=src||"mix";let{mine,every,nx}=llPhPools();if(src==="mine"&&!mine.length)src="every";if(src==="mix"&&!mine.length)src="every";
 let order=src==="mine"?mine:src==="every"?every:(()=>{let o=[],a=mine.slice(),b=every.slice();while(a.length||b.length){b.length&&o.push(b.shift());a.length&&o.push(a.shift())}return o})();
 if(one){let p=(mine[0]&&Math.random()<.6)?mine[0]:order[0];return p?[llPhOne(p,li(["ordina","ascolta","scegli","significa"])[0])]:[]}
 let kinds=["ordina","ascolta",Math.random()<.5?"chat":"scegli","significa","ascolta","ordina","scegli","significa","ascolta","ordina"].slice(0,n),out=[],k=0,used=new Set;
 for(let f of kinds){if(f==="chat"){let ch=src==="mine"?(mine.length>=2?llScene(llSitOf(mine[0].it)||nx,mine.slice(0,3)):null):llScene(src==="every"||!mine.length?nx:llSitOf((every[0]||nx.ph[0]).it)||nx);if(ch){ch.phrases.forEach(x=>used.add(x));out.push(ch);continue}f="scegli"}
  let p=null;for(let t=0;t<order.length&&!p;t++){let q=order[(k+t)%order.length];if(!used.has(q.it))p=q}k++;if(!p)p=order[k%Math.max(1,order.length)];if(!p)break;used.add(p.it);out.push(llPhOne(p,f))}
 return out}
/* a scene session from the Phrases page: the scene, then 3 short questions on its phrases */
function llSceneItems(id){let S=LLSIT.find(x=>x.id===id)||LLSIT[0],ord=llPhOrder(S.ph),kinds=["ascolta","ordina","significa","scegli","ordina","ascolta","significa","scegli"],out=ord.slice(0,8).map((p,i)=>llPhOne(p,kinds[i]));if(Math.random()<.35&&ord.length>=3){let ch=llScene(S,ord.slice(0,2));ch.turns.length>=2&&out.splice(3,0,ch)}return pqVary(out)}
function LPhPick({onPick,onClose}){let mine=llPhrasesSaved().length;return(0,pi.jsx)(Sheet,{onClose,children:LLh("div",{className:"lps"},
 LLh("div",{className:"lps-fox"},(0,pi.jsx)(Pe,{size:46,expression:"curious"}),LLh("span",{className:"lps-bubble"},"Which phrases?")),
 ["mix","mine","every"].map(k=>{let K=LLPHSRC[k],off=k!=="every"&&!mine;return LLh("button",{key:k,type:"button",className:"lps-opt lw-opt"+(k==="mix"?" first":""),disabled:off,onClick:()=>onPick(k)},LLh("span",{className:"lps-ic lw-ic-"+(k==="mix"?"mix":k==="mine"?"mine":"ph")},k==="mix"?LLh("span",{className:"lw-half ph","aria-hidden":"true"}):LLic(k==="mine"?"phrases":"check",20)),LLh("span",{className:"lps-t"},LLh("b",null,K.t),LLh("span",null,off?"Save a phrase first":K.s)),LLh("span",{className:"lps-chev"},LLic("chev",18,2.2)))}))})}
function llPhraseToday(){let d=new Date,k=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,1))/864e5),S=llNextSit(),g=llPhProg(),a=S.ph.filter(p=>!llPhLearned(p.it,g));a.length||(a=LLPH);return a[(k+d.getFullYear())%a.length]}
function llPhrasesSaved(){try{let a=JSON.parse(localStorage.getItem("lingualecta:phrases")||"[]");return Array.isArray(a)?a:[]}catch{return[]}}
function llSavePhrase(it){let a=llPhrasesSaved();if(!a.includes(it)){a.unshift(it);try{localStorage.setItem("lingualecta:phrases",JSON.stringify(a))}catch{}}return a}
function LPhrase({p,className}){let[w,setW]=(0,vn.useState)(null);(0,vn.useEffect)(()=>{if(w===null)return;let f=()=>setW(null);let t=setTimeout(()=>document.addEventListener("click",f),0);return()=>{clearTimeout(t);document.removeEventListener("click",f)}},[w]);
 return LLh("span",{className:"lp-phrase "+(className||""),lang:"it"},p.w.map(([t,g],i)=>LLh("span",{key:i,className:"lp-wrap"},LLh("button",{type:"button",className:"lp-w"+(w===i?" on":""),onClick:ev=>{ev.preventDefault();ev.stopPropagation();setW(w===i?null:i);xe(llBare(t),.85)}},t,w===i&&LLh("span",{className:"lp-tip",role:"tooltip"},llBare(t).toLowerCase()," · ",g)),i<p.w.length-1?" ":"")))}
var LLI={
 words:'<rect x="5" y="4" width="12" height="15" rx="2"></rect><path d="M8 4V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2"></path><path d="M8 9h6M8 12h4"></path>',
 grammar:'<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"></path><path d="M8 8h6M8 11h4"></path>',
 phrases:'<path d="M4 5h16v10H9l-5 4z"></path><path d="M8 9h8M8 12h5"></path>',
 review:'<path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path>',
 mistakes:'<circle cx="12" cy="12" r="9"></circle><path d="M12 7v6M12 16.5v.5"></path>',
 sound:'<path d="M4 9v6h4l5 4V5L8 9z"></path><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"></path>',
 plus:'<path d="M12 5v14M5 12h14"></path>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"></path>',chev:'<path d="M9 5l7 7-7 7"></path>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>'};
var LLic=(k,s=22,sw=1.9)=>LLh("svg",{width:s,height:s,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:sw,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:LLI[k]}});
var LLsvg=(html,cls)=>LLh("span",{className:cls,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:html}});
function llWordItems(e,n,src){src=src||"mix";let mine=llMine(e),core=llCoreCards(e,6),pool=[...mine,...core,...LLCORE.slice(0,40).map(c=>Js(c[0],c[1],{kind:"word"}))];
 let A=src==="core"?[]:pqWordItems(mine,pool),B=src==="mine"?[]:pqWordItems(core,pool).map(llCoreSeed);
 if(src==="mine")return A.slice(0,n);if(src==="core")return B.slice(0,n);
 let half=Math.ceil(n/2),a=A.slice(0,Math.max(half,n-B.length)),b=B.slice(0,n-a.length);a=A.slice(0,n-b.length);
 let out=[],i=0,j=0;while(out.length<a.length+b.length){if(i<a.length&&(j>=b.length||out.length%2===0))out.push(a[i++]);else out.push(b[j++])}
 let w=out.filter(x=>x.fmt!=="scrivi"),wr=out.filter(x=>x.fmt==="scrivi");return pqSpread([...w,...wr])}
function llPhraseItems(n,src){return pqPhraseItems(n,!1,src)}
function llMistakeItems(e,n){let ids=[...new Set((e.mistakes||[]).map(m=>m.stepId).filter(Boolean))].slice(0,3),out=[];ids.forEach(x=>{try{out.push(...K_(x,e.mistakes,4).filter(i=>i.mistakeId))}catch{}});return out.slice(0,n)}
/* "Everything" (the board's practice mix): mistakes first, then words climbing their steps, 2 grammar, 1 fox chat, and a Scrivi at the end */
function llMix(e){let m=llMistakeItems(e,2),w=llWordItems(e,10,"mix"),g=llGPractice().slice(0,2),p=pqPhraseItems(1,!0),wr=w.filter(i=>i.fmt==="scrivi"),wo=w.filter(i=>i.fmt!=="scrivi"),body=pqSpread([...wo.slice(0,4),...g,...p]),out=[...m,...body,...wr.slice(0,1)],seen=new Set;return out.filter(i=>!seen.has(i.id)&&seen.add(i.id)).slice(0,10)}
var LLKIND={all:{t:"Everything",s:"A bit of everything",ic:"review",bg:"#fdeee0",fg:"#c4561f",build:e=>llMix(e)},words:{t:"Words",s:"Your words, core words or a mix",ic:"words",bg:"#fdeee0",fg:"#c4561f",build:e=>llWordItems(e,10,"mix")},grammar:{t:"Grammar",s:"The grammar you've met",ic:"grammar",bg:"#e6effa",fg:"#2f6aa8",build:e=>llGPractice()},phrases:{t:"Phrases",s:"Yours, everyday or a mix",ic:"phrases",bg:"#e7f4ea",fg:"#2f7a4a",build:()=>llPhraseItems(10,"mix")},mistakes:{t:"Your mistakes",s:"Things you got wrong",ic:"mistakes",bg:"#fbe7e4",fg:"#b0302a",build:e=>llMistakeItems(e,10)}};
function llCounts(e){let all=Object.values(e.cards||{}),cards=all.filter(c=>!c.core),learn=cards.filter(c=>!Rt(c)).length,g=llGMet().length,ph=llPhrasesSaved().length,mi=(e.mistakes||[]).length;return{words:cards.length,learned:all.filter(Rt).length,wordsDue:Math.min(learn||5,10),grammar:g,phrases:ph,mistakes:mi,all:Math.min(12,Math.min(learn||5,5)+Math.min(g*2,4)+2+Math.min(mi,2))}}
/* every practice round has 10 exercises: the chosen kind first, built again with new picks if short, then topped up from the general mix */
function llTen(build,e,n){n=n||10;let out=[],seen=new Set,cnt={},cap=f=>f==="chat"?1:f==="abbina"?2:3;
 let take=a=>{for(let it of a||[]){if(out.length>=n)break;let x=pqConvert(it,out.length);if(!x||seen.has(x.id))continue;let f=x.fmt;if((cnt[f]||0)>=cap(f))continue;seen.add(x.id);cnt[f]=(cnt[f]||0)+1;out.push(x)}};
 for(let t=0;t<6&&out.length<n;t++){try{take(pqVary(build()))}catch{}}
 for(let t=0;t<4&&out.length<n;t++){try{take(pqVary(llMix(e)))}catch{}}
 let w=out.filter(i=>i.fmt!=="scrivi"),wr=out.filter(i=>i.fmt==="scrivi");return[...pqSpread(w),...wr]}
/* a practice round needs the example sentences */
function LSession(p){return(0,pi.jsx)(LLWait,{need:["practice","dictionary"],view:()=>(0,pi.jsx)(LRound,p)})}
function LRound({e,kind,onClose}){let[round,setRound]=(0,vn.useState)(1),items=(0,vn.useMemo)(()=>{try{let[k,src]=String(kind).split(":");return llTen(()=>k==="gstep"?llGPractice(src):k==="scene"?llSceneItems(src):k==="words"?llWordItems(e,10,src||"mix"):k==="phrases"?llPhraseItems(10,src||"mix"):LLKIND[k].build(e),e)}catch(x){return[]}},[kind,round]),[k0,s0]=String(kind).split(":"),tt=k0==="words"&&s0?LLWSRC[s0].t:k0==="phrases"&&s0?LLPHSRC[s0].t:k0==="scene"?((LLSIT.find(x=>x.id===s0)||{}).it||"Scena"):k0==="gstep"?(((window.LLGrammar&&LLGrammar.STEPS.find(x=>x.id===s0))||{}).name||"Grammar"):k0==="grammar"?"Grammar":"Practise";return(0,pi.jsx)(Sheet,{onClose,children:(0,pi.jsx)(Fd,{title:tt,items,onRestart:()=>setRound(r=>r+1),onClose},kind+round)})}
function LPractiseSheet({e,onPick,onClose}){let n=llCounts(e);return(0,pi.jsx)(Sheet,{onClose,children:LLh("div",{className:"lps"},
 LLh("div",{className:"lps-fox"},(0,pi.jsx)(Pe,{size:46,expression:"curious"}),LLh("span",{className:"lps-bubble"},"What shall we practise?")),
 ["all","words","grammar","phrases","mistakes"].map(k=>{let K=LLKIND[k],c=k==="all"?n.all:k==="words"?n.wordsDue:k==="grammar"?n.grammar:k==="phrases"?(n.phrases||LLPH.length):n.mistakes,off=k==="mistakes"&&!n.mistakes;return LLh("button",{key:k,type:"button",className:"lps-opt"+(k==="all"?" first":""),disabled:off,onClick:()=>onPick(k)},LLh("span",{className:"lps-ic",style:{background:K.bg,color:K.fg}},LLic(K.ic,20)),LLh("span",{className:"lps-t"},LLh("b",null,K.t),LLh("span",null,K.s)),LLh("b",{className:"lps-n"},c),LLh("span",{className:"lps-chev"},LLic("chev",18,2.2)))}))})}
function LPractise({e,mode}){let[open,setOpen]=(0,vn.useState)(null),n=llCounts(e);return LLh("div",{className:"lpr"},
 LLh("button",{type:"button",className:"lpr-big",onClick:()=>setOpen(mode==="sheet"?"pick":"all")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,mode==="sheet"?"Practise":"Review"),LLh("span",null,n.all," to review")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
 open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k==="words"?"wpick":k==="phrases"?"ppick":k),onClose:()=>setOpen(null)}),
 open==="ppick"&&(0,pi.jsx)(LPhPick,{onPick:k=>setOpen("phrases:"+k),onClose:()=>setOpen(null)}),
 open==="wpick"&&(0,pi.jsx)(LWordPick,{e,onPick:k=>setOpen("words:"+k),onClose:()=>setOpen(null)}),
 open&&open!=="pick"&&open!=="wpick"&&open!=="ppick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}
function LPTiles({e}){let n=llCounts(e);let T=(h,k,num,label,sub)=>(0,pi.jsx)(ae,{href:h,className:"lpt lpt-"+k,children:[LLh("span",{key:"i",className:"lpt-ic"},LLic(k,20)),num!==null&&LLh("b",{key:"n",className:"lpt-n"},num),LLh("span",{key:"l",className:"lpt-l"},label),LLh("span",{key:"s",className:"lpt-s"},sub)]},k);return LLh("div",{className:"lpt-row"},T("/mywords","words",null,"Words",`${n.words} saved`),T("/grammar","grammar",null,"Grammar",`${n.grammar} ${n.grammar===1?"step":"steps"}`),T("/phrases","phrases",null,"Phrases",`${n.phrases} saved`))}
/* ===== LinguaLecta: Words = your words + core words (14 Dec 2026) =====
   200 core words (10 groups of 20) from the app's own A1/A2 lists. Practise words: your words, core words or a mix (half and half).
   A core word practised for the first time is stored as a card with core:true; saving it in a lesson makes it yours (core:false). */
var LLCOREG=[["Everyday verbs", "A1"], ["More verbs", "A1"], ["People and places", "A1"], ["Time", "A1"], ["Describing", "A1"], ["Story verbs", "A2"], ["Ideas", "A2"], ["History and society", "A2"], ["Nature", "A2"], ["Linking and judging", "A2"], ["Food and drink", "A1"], ["At home", "A1"], ["Body and health", "A1"], ["Around town", "A1"], ["Everyday words", "A1"]];
var LLCORE=[["essere", "to be", 0, "A1"], ["avere", "to have", 0, "A1"], ["fare", "to do", 0, "A1"], ["andare", "to go", 0, "A1"], ["venire", "to come", 0, "A1"], ["stare", "to stay; to be", 0, "A1"], ["dire", "to say", 0, "A1"], ["sapere", "to know", 0, "A1"], ["potere", "can", 0, "A1"], ["volere", "to want", 0, "A1"], ["dovere", "must", 0, "A1"], ["vedere", "to see", 0, "A1"], ["parlare", "to speak", 0, "A1"], ["capire", "to understand", 0, "A1"], ["mangiare", "to eat", 0, "A1"], ["bere", "to drink", 0, "A1"], ["vivere", "to live", 0, "A1"], ["trovare", "to find", 0, "A1"], ["prendere", "to take", 0, "A1"], ["arrivare", "to arrive", 0, "A1"], ["conoscere", "to know", 1, "A1"], ["pensare", "to think", 1, "A1"], ["credere", "to believe", 1, "A1"], ["cercare", "to look for", 1, "A1"], ["mettere", "to put", 1, "A1"], ["lasciare", "to leave", 1, "A1"], ["aprire", "to open", 1, "A1"], ["chiudere", "to close", 1, "A1"], ["lavorare", "to work", 1, "A1"], ["imparare", "to learn", 1, "A1"], ["dormire", "to sleep", 1, "A1"], ["aspettare", "to wait", 1, "A1"], ["tornare", "to come back", 1, "A1"], ["uscire", "to go out", 1, "A1"], ["iniziare", "to start", 1, "A1"], ["finire", "to finish", 1, "A1"], ["aiutare", "to help", 1, "A1"], ["portare", "to bring", 1, "A1"], ["ricordare", "to remember", 1, "A1"], ["diventare", "to become", 1, "A1"], ["persona", "person", 2, "A1"], ["uomo", "man", 2, "A1"], ["donna", "woman", 2, "A1"], ["bambino", "child", 2, "A1"], ["amico", "friend", 2, "A1"], ["famiglia", "family", 2, "A1"], ["madre", "mother", 2, "A1"], ["padre", "father", 2, "A1"], ["figlio", "son", 2, "A1"], ["gente", "people", 2, "A1"], ["casa", "house", 2, "A1"], ["città", "city", 2, "A1"], ["paese", "country; village", 2, "A1"], ["strada", "road", 2, "A1"], ["piazza", "square", 2, "A1"], ["mare", "sea", 2, "A1"], ["montagna", "mountain", 2, "A1"], ["fiume", "river", 2, "A1"], ["scuola", "school", 2, "A1"], ["lavoro", "work", 2, "A1"], ["giorno", "day", 3, "A1"], ["notte", "night", 3, "A1"], ["mattina", "morning", 3, "A1"], ["sera", "evening", 3, "A1"], ["oggi", "today", 3, "A1"], ["domani", "tomorrow", 3, "A1"], ["ieri", "yesterday", 3, "A1"], ["adesso", "now", 3, "A1"], ["tempo", "time; weather", 3, "A1"], ["settimana", "week", 3, "A1"], ["mese", "month", 3, "A1"], ["anno", "year", 3, "A1"], ["volta", "time (once", 3, "A1"], ["sempre", "always", 3, "A1"], ["mai", "never", 3, "A1"], ["spesso", "often", 3, "A1"], ["già", "already", 3, "A1"], ["ancora", "still", 3, "A1"], ["prima", "before", 3, "A1"], ["dopo", "after", 3, "A1"], ["grande", "big", 4, "A1"], ["piccolo", "small", 4, "A1"], ["alto", "tall", 4, "A1"], ["basso", "short", 4, "A1"], ["lungo", "long", 4, "A1"], ["nuovo", "new", 4, "A1"], ["vecchio", "old", 4, "A1"], ["giovane", "young", 4, "A1"], ["bello", "beautiful", 4, "A1"], ["buono", "good", 4, "A1"], ["facile", "easy", 4, "A1"], ["difficile", "difficult", 4, "A1"], ["importante", "important", 4, "A1"], ["famoso", "famous", 4, "A1"], ["caldo", "hot", 4, "A1"], ["freddo", "cold", 4, "A1"], ["forte", "strong", 4, "A1"], ["diverso", "different", 4, "A1"], ["primo", "first", 4, "A1"], ["ultimo", "last", 4, "A1"], ["decidere", "to decide", 5, "A2"], ["riuscire", "to manage", 5, "A2"], ["spiegare", "to explain", 5, "A2"], ["raccontare", "to tell", 5, "A2"], ["scoprire", "to discover", 5, "A2"], ["costruire", "to build", 5, "A2"], ["creare", "to create", 5, "A2"], ["crescere", "to grow", 5, "A2"], ["cadere", "to fall", 5, "A2"], ["ricevere", "to receive", 5, "A2"], ["seguire", "to follow", 5, "A2"], ["raggiungere", "to reach", 5, "A2"], ["proteggere", "to protect", 5, "A2"], ["esistere", "to exist", 5, "A2"], ["accadere", "to happen", 5, "A2"], ["apparire", "to appear", 5, "A2"], ["sviluppare", "to develop", 5, "A2"], ["ottenere", "to get", 5, "A2"], ["immaginare", "to imagine", 5, "A2"], ["riconoscere", "to recognise", 5, "A2"], ["idea", "idea", 6, "A2"], ["motivo", "reason", 6, "A2"], ["causa", "cause", 6, "A2"], ["risultato", "result", 6, "A2"], ["errore", "mistake", 6, "A2"], ["successo", "success", 6, "A2"], ["scelta", "choice", 6, "A2"], ["esperienza", "experience", 6, "A2"], ["conoscenza", "knowledge", 6, "A2"], ["ricordo", "memory (of something)", 6, "A2"], ["sogno", "dream", 6, "A2"], ["speranza", "hope", 6, "A2"], ["verità", "truth", 6, "A2"], ["libertà", "freedom", 6, "A2"], ["guerra", "war", 6, "A2"], ["pace", "peace", 6, "A2"], ["cambiamento", "change", 6, "A2"], ["scopo", "purpose", 6, "A2"], ["progetto", "project", 6, "A2"], ["differenza", "difference", 6, "A2"], ["secolo", "century", 7, "A2"], ["epoca", "era", 7, "A2"], ["passato", "past", 7, "A2"], ["futuro", "future", 7, "A2"], ["inizio", "beginning", 7, "A2"], ["fine", "end", 7, "A2"], ["cultura", "culture", 7, "A2"], ["tradizione", "tradition", 7, "A2"], ["arte", "art", 7, "A2"], ["scienza", "science", 7, "A2"], ["società", "society", 7, "A2"], ["governo", "government", 7, "A2"], ["legge", "law", 7, "A2"], ["popolazione", "population", 7, "A2"], ["cittadino", "citizen", 7, "A2"], ["straniero", "foreigner", 7, "A2"], ["regione", "region", 7, "A2"], ["confine", "border", 7, "A2"], ["edificio", "building", 7, "A2"], ["ponte", "bridge", 7, "A2"], ["natura", "nature", 8, "A2"], ["pianta", "plant", 8, "A2"], ["foglia", "leaf", 8, "A2"], ["seme", "seed", 8, "A2"], ["campo", "field", 8, "A2"], ["isola", "island", 8, "A2"], ["costa", "coast", 8, "A2"], ["valle", "valley", 8, "A2"], ["roccia", "rock", 8, "A2"], ["pietra", "stone", 8, "A2"], ["ghiaccio", "ice", 8, "A2"], ["clima", "climate", 8, "A2"], ["temperatura", "temperature", 8, "A2"], ["ambiente", "environment", 8, "A2"], ["deserto", "desert", 8, "A2"], ["oceano", "ocean", 8, "A2"], ["vulcano", "volcano", 8, "A2"], ["insetto", "insect", 8, "A2"], ["lupo", "wolf", 8, "A2"], ["orso", "bear", 8, "A2"], ["vero", "true", 9, "A2"], ["falso", "false", 9, "A2"], ["antico", "ancient", 9, "A2"], ["moderno", "modern", 9, "A2"], ["possibile", "possible", 9, "A2"], ["necessario", "necessary", 9, "A2"], ["utile", "useful", 9, "A2"], ["strano", "strange", 9, "A2"], ["pericoloso", "dangerous", 9, "A2"], ["sicuro", "safe", 9, "A2"], ["pesante", "heavy", 9, "A2"], ["profondo", "deep", 9, "A2"], ["scuro", "dark", 9, "A2"], ["raro", "rare", 9, "A2"], ["quindi", "so", 9, "A2"], ["infatti", "in fact", 9, "A2"], ["invece", "instead", 9, "A2"], ["comunque", "anyway", 9, "A2"], ["quasi", "almost", 9, "A2"], ["almeno", "at least", 9, "A2"], ["pane", "bread", 10, "A1"], ["acqua", "water", 10, "A1"], ["caffè", "coffee", 10, "A1"], ["latte", "milk", 10, "A1"], ["vino", "wine", 10, "A1"], ["birra", "beer", 10, "A1"], ["carne", "meat", 10, "A1"], ["pesce", "fish", 10, "A1"], ["frutta", "fruit", 10, "A1"], ["verdura", "vegetables", 10, "A1"], ["formaggio", "cheese", 10, "A1"], ["uovo", "egg", 10, "A1"], ["pasta", "pasta", 10, "A1"], ["riso", "rice", 10, "A1"], ["zucchero", "sugar", 10, "A1"], ["sale", "salt", 10, "A1"], ["colazione", "breakfast", 10, "A1"], ["pranzo", "lunch", 10, "A1"], ["cena", "dinner", 10, "A1"], ["bicchiere", "glass", 10, "A1"], ["camera", "bedroom", 11, "A1"], ["cucina", "kitchen", 11, "A1"], ["letto", "bed", 11, "A1"], ["tavolo", "table", 11, "A1"], ["sedia", "chair", 11, "A1"], ["porta", "door", 11, "A1"], ["finestra", "window", 11, "A1"], ["bagno", "bathroom", 11, "A1"], ["chiave", "key", 11, "A1"], ["telefono", "phone", 11, "A1"], ["libro", "book", 11, "A1"], ["macchina", "car", 11, "A1"], ["bicicletta", "bicycle", 11, "A1"], ["borsa", "bag", 11, "A1"], ["vestito", "dress", 11, "A1"], ["scarpa", "shoe", 11, "A1"], ["soldi", "money", 11, "A1"], ["regalo", "present", 11, "A1"], ["lettera", "letter", 11, "A1"], ["foto", "photo", 11, "A1"], ["testa", "head", 12, "A1"], ["occhio", "eye", 12, "A1"], ["mano", "hand", 12, "A1"], ["piede", "foot", 12, "A1"], ["braccio", "arm", 12, "A1"], ["gamba", "leg", 12, "A1"], ["cuore", "heart", 12, "A1"], ["dente", "tooth", 12, "A1"], ["orecchio", "ear", 12, "A1"], ["naso", "nose", 12, "A1"], ["capelli", "hair", 12, "A1"], ["faccia", "face", 12, "A1"], ["schiena", "back", 12, "A1"], ["malato", "ill", 12, "A1"], ["medico", "doctor", 12, "A1"], ["ospedale", "hospital", 12, "A1"], ["dolore", "pain", 12, "A1"], ["febbre", "fever", 12, "A1"], ["stanco", "tired", 12, "A1"], ["salute", "health", 12, "A1"], ["negozio", "shop", 13, "A1"], ["mercato", "market", 13, "A1"], ["stazione", "station", 13, "A1"], ["treno", "train", 13, "A1"], ["autobus", "bus", 13, "A1"], ["aereo", "plane", 13, "A1"], ["biglietto", "ticket", 13, "A1"], ["albergo", "hotel", 13, "A1"], ["chiesa", "church", 13, "A1"], ["museo", "museum", 13, "A1"], ["banca", "bank", 13, "A1"], ["farmacia", "chemist's", 13, "A1"], ["ufficio", "office", 13, "A1"], ["parco", "park", 13, "A1"], ["centro", "centre", 13, "A1"], ["supermercato", "supermarket", 13, "A1"], ["giardino", "garden", 13, "A1"], ["spiaggia", "beach", 13, "A1"], ["aeroporto", "airport", 13, "A1"], ["cinema", "cinema", 13, "A1"], ["rosso", "red", 14, "A1"], ["bianco", "white", 14, "A1"], ["nero", "black", 14, "A1"], ["verde", "green", 14, "A1"], ["blu", "blue", 14, "A1"], ["giallo", "yellow", 14, "A1"], ["presto", "early", 14, "A1"], ["tardi", "late", 14, "A1"], ["subito", "at once", 14, "A1"], ["insieme", "together", 14, "A1"], ["forse", "maybe", 14, "A1"], ["molto", "very", 14, "A1"], ["poco", "little", 14, "A1"], ["troppo", "too much", 14, "A1"], ["tutto", "all", 14, "A1"], ["niente", "nothing", 14, "A1"], ["qualcosa", "something", 14, "A1"], ["qualcuno", "someone", 14, "A1"], ["perché", "why", 14, "A1"], ["quando", "when", 14, "A1"]];
var LLCOREM=Object.fromEntries(LLCORE.map(c=>[c[0],c]));
var LLWSRC={mix:{t:"Mix",s:"Half your words, half core words",ic:"review"},mine:{t:"Your words",s:"Only the words you saved",ic:"words"},core:{t:"Core words",s:"The words everyone needs",ic:"grammar"}};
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
   LLh("p",{className:"lw-sub"},"The words everyone needs."),
   order.map(gi=>{let g=LLCOREG[gi],ws=LLCORE.filter(c=>c[2]===gi),d=ws.filter(c=>llCoreStat(e,c[0])==="learned").length,st=ws.filter(c=>llCoreStat(e,c[0])!=="new").length;return LLh("button",{key:gi,type:"button",className:"lw-grp",onClick:()=>setGrp(gi)},LLh("span",{className:"lw-gt"},LLh("b",null,g[0])),LLh("span",{className:"lw-gn"},d,"/",ws.length),LLh("span",{className:"lw-bar","aria-hidden":"true"},LLh("i",{style:{width:`${100*st/ws.length}%`},className:"st"}),LLh("i",{style:{width:`${100*d/ws.length}%`}})))})),
  open==="wpick"&&(0,pi.jsx)(LWordPick,{e,onPick:k=>setOpen("words:"+k),onClose:()=>setOpen(null)}),
  open&&open.startsWith("words:")&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}),
  all&&(0,pi.jsx)(Sheet,{onClose:()=>setAll(!1),children:LLh("div",{className:"lw-sheet"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your words"),LLh("span",null,mine.length)),mine.map(row))}),
  grp!==null&&(0,pi.jsx)(Sheet,{onClose:()=>setGrp(null),children:LLh("div",{className:"lw-sheet"},LLh("div",{className:"lw-h"},LLh("h2",null,LLCOREG[grp][0])),
   LLCORE.filter(c=>c[2]===grp).map(c=>{let st=llCoreStat(e,c[0]);return LLh("button",{key:c[0],type:"button",className:"lw-row",onClick:()=>setDet({word:c[0],en:c[1]})},LLh("b",null,c[0]),LLh("span",null,c[1]),st==="learned"?LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)):st==="learning"?LLh("i",{className:"lw-dot","aria-label":"Learning"}):null)}))}),
  det&&(()=>{let S=(e.cards||{})[det.word];return(0,pi.jsx)(Sheet,{onClose:()=>setDet(null),children:LLh("div",{className:"lw-det"},
   LLh("div",{className:"lw-det-h"},LLh("h2",null,det.word),LLh("button",{type:"button",className:"icon-btn sm","aria-label":`Pronounce ${det.word}`,onClick:()=>xe(det.word,.8)},LLic("sound",16,2))),
   LLh("p",{className:"lw-det-en"},(S&&S.en)||det.en),
   LLh("p",{className:"lw-det-st"},!S?"Not practised yet":Rt(S)?"Learned":"Still learning"),
   S&&S.example&&S.example!==S.word&&LLh("div",{className:"lw-det-ex"},LLh("p",{lang:"it"},S.example),S.sentenceEn&&LLh("p",null,S.sentenceEn)),
   det.mine&&S&&LLh("button",{type:"button",className:"link-btn small lw-rm",onClick:()=>{rmv(S.word),setDet(null)}},"Remove from your words"))})})())}
/* ===== LinguaLecta: Grammar page + grammar practice from the grammar path (20 Dec 2026) =====
   Steps come from lessons/shared/ll-grammar.js (window.LLGrammar), the same file the lessons use to fill their grammar slots.
   Your grammar = steps met in lessons; Next on your path; tap a step = its Spotlight + Practise this. Practice answers move the step's score. */
function llGOver(){try{return window.LLGrammar?LLGrammar.overview():[]}catch{return[]}}
function llGMet(){return llGOver().filter(x=>x.met||x.started)}
function llGItems(S){let out=[],ch=S.choices||[];
 (S.rows||[]).forEach((r,k)=>{let say=[r.a,r.ok,r.b].join(" ").replace(/\s+/g," ").replace(/\s+([.,!?])/g,"$1").trim(),bad=ch.filter(c=>c!==r.ok);
  out.push({id:`g:${S.id}:c${k}`,fmt:"completa",source:"grammar",noMistake:!0,gstep:S.id,before:r.a,after:r.b,answer:r.ok,options:li(ch.slice()),en:r.en,say});
  if(bad.length){let A=r.a.split(/\s+/).filter(Boolean),B=r.b.split(/\s+/).filter(Boolean),w=bad[k%bad.length],toks=[...A,A.length?w:w.charAt(0).toUpperCase()+w.slice(1),...B];out.push({id:`g:${S.id}:e${k}`,fmt:"errore",source:"grammar",noMistake:!0,gstep:S.id,toks,ok:A.length,fix:say,en:r.en})}});
 if(S.order){let o=S.order,t=o.words.join(" ");out.push({id:`g:${S.id}:o`,fmt:"ordina",source:"grammar",noMistake:!0,gstep:S.id,tiles:li([...o.words,o.trap,...pqTraps(o.words,1,[o.trap])]),target:t,head:o.head,answer:t,say:t})}
 if(S.chat)out.push({id:`g:${S.id}:chat`,fmt:"chat",source:"grammar",noMistake:!0,gstep:S.id,turns:S.chat,end:{it:"Bravo! Te lo ricordi bene.",en:"Well done! You remember it well."}});
 return out}
/* weakest met steps first (a brand-new learner practises the first step of the path) */
function llGPractice(only){let all=llGOver(),met=all.filter(x=>x.met||x.started).sort((a,b)=>(a.score==null?-1:a.score)-(b.score==null?-1:b.score));if(!met.length&&all.length)met=[all[0]];
 let first=only?all.filter(x=>x.step.id===only):[],rest=met.filter(x=>x.step.id!==only).slice(0,4);
 return[...li(first.flatMap(x=>llGItems(x.step))),...li(rest.flatMap(x=>llGItems(x.step)))]}
function llGWords(S){return(S.hl||[]).join(" · ")}
function LGSpot({S}){let[en,setEn]=(0,vn.useState)(!1),[more,setMore]=(0,vn.useState)(!1),hl=t=>{let H=(S.hl||[]).map(x=>x.toLowerCase());return String(t).split(/(\s+)/).map((w,k)=>H.includes(w.replace(/[.,!?:;«»()]/g,"").toLowerCase())?LLh("b",{key:k},w):w)};
 return LLh("div",{className:"gs-card"+(en?" en":"")},LLh("span",{className:"gs-pill"},"Grammar Spotlight"),LLh("div",{className:"gs-t"},S.title),
  LLh("p",{className:"gs-rule"},hl(S.ruleEn||S.rule)),
  LLh("div",{className:"gs-pairs"},(S.pairs||[]).map((p,k)=>LLh("div",{key:k,className:"gs-pair"},LLh("b",null,p.w),LLh("span",{className:"gs-m"},p.m),LLh("span",{className:"gs-ex",lang:"it"},hl(p.ex)),LLh("span",{className:"gs-en"},p.exEn)))),
  LLh("div",{className:"gs-tools"},LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe((S.pairs||[]).map(p=>p.ex).join(" "),.85)},LLic("sound",16,2)),LLh("button",{type:"button",className:"gs-enb"+(en?" on":""),"aria-pressed":en,onClick:()=>setEn(!en)},"EN"),S.more?LLh("button",{type:"button",className:"gs-more",onClick:t=>{t.stopPropagation();setMore(!0)}},"More about this rule ›"):null),more?LLh(LGMore,{S,onClose:()=>setMore(!1)}):null)}
function LGrammar(){let{state:e,ready:a}=oe(),[open,setOpen]=(0,vn.useState)(null),[sheet,setSheet]=(0,vn.useState)(null),[path,setPath]=(0,vn.useState)(!1),[,tick]=(0,vn.useState)(0);
 if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");
 let all=llGOver(),met=all.filter(x=>x.met||x.started),nx=all.find(x=>!x.met&&!x.started)||null,learned=met.filter(x=>x.learned).length;
 let close=()=>{setOpen(null);tick(t=>t+1)};
 let right=x=>x.learned?LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)):x.started&&x.score==null?LLh("span",{className:"gr-new"},"New"):LLh("span",{className:"lw-gn"},`${x.score==null?0:x.score}%`);
 let row=x=>LLh("button",{key:x.step.id,type:"button",className:"gr-row",onClick:()=>setSheet(x.step.id)},LLh("span",{className:"gr-t"},LLh("b",null,x.step.name),LLh("span",{lang:"it"},llGWords(x.step))),right(x),!x.learned&&!(x.started&&x.score==null)&&LLh("span",{className:"lw-bar gr","aria-hidden":"true"},LLh("i",{style:{width:`${Math.max(4,x.score||0)}%`}})));
 let S=sheet&&all.find(x=>x.step.id===sheet);
 return LLh("div",{className:"wrap it2 lw gr"},LLh("div",{className:"it2-head"},LLh("h1",null,"Grammar")),
  LLh("button",{type:"button",className:"lpr-big gr-big",onClick:()=>setOpen("grammar")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise grammar"),LLh("span",null,"10 questions on what you've met")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your grammar"),LLh("span",null,met.length?`${learned} of ${met.length} learned`:"")),
   met.length?met.map(row):LLh("div",{className:"lw-empty"},(0,pi.jsx)(Pe,{size:52,expression:"curious"}),LLh("p",null,"The grammar you meet in stories shows up here."))),
  nx&&LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Next on your path")),
   LLh("button",{type:"button",className:"gr-row next",onClick:()=>setSheet(nx.step.id)},LLh("span",{className:"gr-t"},LLh("b",null,nx.step.name),LLh("span",{lang:"it"},llGWords(nx.step))),LLh("span",{className:"gr-soon"},"In your next stories")),
   LLh("button",{type:"button",className:"lw-more",onClick:()=>setPath(!0)},`See the whole path`,LLic("chev",16,2.2))),
  open&&(0,pi.jsx)(LSession,{e,kind:open,onClose:close}),
  path&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setPath(!1),children:LLh("div",{className:"lw-sheet gr"},LLh("div",{className:"lw-h"},LLh("h2",null,"The grammar path")),
   all.map(x=>LLh("button",{key:x.step.id,type:"button",className:"gr-row path"+(x.met||x.started?"":" later"),onClick:()=>{setPath(!1);setSheet(x.step.id)}},LLh("span",{className:"gr-n"},x.n),LLh("span",{className:"gr-t"},LLh("b",null,x.step.name),LLh("span",{lang:"it"},llGWords(x.step))),x.met||x.started?right(x):x===nx?LLh("span",{className:"gr-soon"},"Next"):null)))}),
  S&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setSheet(null),children:LLh("div",{className:"lw-sheet gr"},
   LLh("div",{className:"ph-sh"},LLh("h2",null,S.step.name),LLh("span",null,S.learned?"Learned":S.met||S.started?`${S.score==null?0:S.score}% · still learning`:S===nx?"Next on your path":"Later on your path")),
   (0,pi.jsx)(LGSpot,{S:S.step}),
   S.met||S.started?LLh("button",{type:"button",className:"btn accent gr-go",onClick:()=>setOpen("gstep:"+S.step.id)},"Practise this"):LLh("p",{className:"lw-sub gr-later"},"It comes up in your stories when you get there."))}))}
/* ---- Grammar Spotlight "More about this rule" pop-up (24 Dec 2026) ---- */
function llGmText(t){return String(t||"").split(/\*([^*]+)\*/).map((x,i)=>i%2?LLh("b",{key:i,className:"gm-it"},x):x)}
function llGmHl(t,H){H=(H||[]).map(x=>x.toLowerCase());return String(t).split(/(\s+)/).map((w,k)=>H.includes(w.replace(/[.,!?:;«»()]/g,"").toLowerCase())?LLh("b",{key:k},w):w)}
function LGMore({S,onClose}){let M=S.more||{},T=M.table;
 (0,vn.useEffect)(()=>{let k=t=>{t.key==="Escape"&&(t.stopPropagation(),onClose())};window.addEventListener("keydown",k,!0);return()=>window.removeEventListener("keydown",k,!0)},[]);
 return LLh("div",{className:"gm-ov",onClick:t=>{t.stopPropagation();onClose()}},LLh("div",{className:"gm-panel",role:"dialog","aria-modal":"true",onClick:t=>t.stopPropagation()},
  LLh("div",{className:"gm-top"},LLh("span",{className:"gs-pill"},"More about this rule"),LLh("button",{type:"button",className:"gm-x","aria-label":"Close",onClick:onClose},"×")),
  LLh("div",{className:"gs-t"},S.title),
  LLh("p",{className:"gm-rule"},llGmHl(S.ruleEn||S.rule,S.hl)),
  M.lead?LLh("p",{className:"gm-lead"},llGmText(M.lead)):null,
  LLh("ul",{className:"gm-pts"},(M.points||[]).map((p,k)=>LLh("li",{key:k},llGmText(p)))),
  T?LLh("div",{className:"gm-tbl"},LLh("table",null,LLh("tbody",null,T.head&&T.head.some(Boolean)?LLh("tr",null,T.head.map((h,k)=>LLh("th",{key:k},h))):null,T.rows.map((r,k)=>LLh("tr",{key:k},r.map((c,j)=>LLh("td",{key:j,className:j===0&&T.head&&T.head[0]===""?"who":""},c))))))):null,
  LLh("div",{className:"gm-h"},"More examples"),
  LLh("div",{className:"gm-ex"},(M.examples||[]).map((e,k)=>LLh("button",{key:k,type:"button",className:"gm-e",onClick:()=>xe(e.it,.85)},LLh("span",{className:"gm-eit",lang:"it"},llGmHl(e.it,e.hl)),LLh("span",{className:"gm-een"},e.en),LLh("span",{className:"gm-es"},LLic("sound",16,2))))),
  M.tip?LLh("div",{className:"gm-tip"},LLh("b",null,"Tip"),LLh("span",null,llGmText(M.tip))):null,
  LLh("button",{type:"button",className:"gr-big gm-ok",onClick:onClose},"Got it")))}
/* ---- Home F ---- */
function LHomeHead(){let{state:e,user:i,ready:t}=oe(),p=llPhraseToday(),I=t?llStreakInfo(e):{n:0,best:0},n=I.n,fk=llFlameKind(n),[sp,setSp]=(0,vn.useState)(!1),[pulse]=(0,vn.useState)(()=>{try{return!localStorage.getItem("lingualecta:pillpulse")}catch{return!1}});(0,vn.useEffect)(()=>{if(pulse)try{localStorage.setItem("lingualecta:pillpulse","1")}catch{}},[]);return LLh("header",{className:"header home-header hhf"},sp&&(0,LI.createPortal)((0,pi.jsx)(LStreakPage,{e,onClose:()=>setSp(!1)}),document.body),LLh("div",{className:"wrap hhf-in"},
 LLh("span",{className:"hhf-spacer"}),
 LLh("span",{className:"hhf-right"},LLh("button",{type:"button",className:"hhf-streak k-"+fk+(pulse?" pulse":""),"aria-label":`${n} days in a row. Open your streak`,onClick:()=>setSp(!0)},LLsvg(llFlameSvg(fk,22),"hhf-fl"),LLh("b",null,n),LLh("svg",{className:"hhf-chev",viewBox:"0 0 24 24",width:14,height:14,"aria-hidden":"true"},LLh("path",{d:"M9 5l7 7-7 7",fill:"none",stroke:"currentColor",strokeWidth:2.6,strokeLinecap:"round",strokeLinejoin:"round"}))),
  (0,pi.jsx)(ae,{href:"/account",className:"profile-btn"+(I.best>=365?" laurel":""),"aria-label":(t&&i?"Your profile":"Sign in")+(I.best>=365?" · 365-day streak":""),children:LLh("svg",{viewBox:"0 0 24 24",width:22,height:22,"aria-hidden":"true"},LLh("circle",{cx:12,cy:8.2,r:4,fill:"currentColor"}),LLh("path",{d:"M4.5 20.5c.6-4.1 3.7-6.6 7.5-6.6s6.9 2.5 7.5 6.6",fill:"currentColor"}))}))))}
/* ---- Italian page ---- */
function LItalian(){let{state:e,ready:a}=oe(),p=llPhraseToday(),[saved,setSaved]=(0,vn.useState)(()=>llPhrasesSaved().includes(p.it));if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");let lvl=Ki(e),cards=llMine(e),recent=cards.slice(-3).reverse();
 return LLh("div",{className:"wrap it2"},
  LLh("div",{className:"it2-head"},LLh("h1",null,"Italian"),LLh("span",{className:"it2-lvl"},lvl)),
  LLh("section",{className:"it2-fox","aria-label":"Phrase of the day"},(0,pi.jsx)(LFoxAlive,{size:64,full:!0}),(0,pi.jsx)(LPhraseDay,{p})),
  (0,pi.jsx)(LPractise,{e,mode:"sheet"}),
  (0,pi.jsx)(LPTilesBig,{e}),
  recent.length>0&&LLh("section",{className:"it2-recent"},LLh("div",{className:"ll-h-row"},LLh("h2",null,"Recently saved"),(0,pi.jsx)(ae,{href:"/mywords",className:"ll-more",children:"All"})),recent.map(c=>LLh("div",{key:c.word,className:"it2-row"},LLh("b",null,c.word),LLh("span",null,c.en)))))}
function LPTilesBig({e}){let n=llCounts(e);let T=(h,k,num,label,sub)=>(0,pi.jsx)(ae,{href:h,className:"lpt big lpt-"+k,children:[LLh("span",{key:"i",className:"lpt-ic"},LLic(k,20)),LLh("b",{key:"n",className:"lpt-n"},num),LLh("span",{key:"l",className:"lpt-l"},label),LLh("span",{key:"s",className:"lpt-s"},sub)]},k);return LLh("div",{className:"lpt-row"},T("/mywords","words",n.words,"Words",`${n.learned} mastered`),T("/grammar","grammar",n.grammar,"Grammar",n.grammar===1?"pattern":"patterns"),T("/phrases","phrases",n.phrases,"Phrases","saved"))}
/* ---- Phrases page ---- */
function LPhrases(){let{state:e}=oe(),[sv,setSv]=(0,vn.useState)(llPhrasesSaved()),[open,setOpen]=(0,vn.useState)(null),[sit,setSit]=(0,vn.useState)(null),[all,setAll]=(0,vn.useState)(!1),[,tick]=(0,vn.useState)(0),g=llPhProg(),d=llScenes(),mine=LLPH.filter(p=>sv.includes(p.it)),nx=llNextSit();
 let close=()=>{setOpen(null);tick(t=>t+1)};
 let row=p=>LLh("div",{key:p.it,className:"ph-row"},LLh("div",{className:"ph-t"},(0,pi.jsx)(LPhrase,{p}),LLh("span",{className:"ph-en"},p.en)),llPhLearned(p.it,g)&&LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)),LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe(p.it,.85)},LLic("sound",16,2)),sv.includes(p.it)?LLh("span",{className:"ph-ok","aria-label":"Saved"},LLic("check",16,2.4)):LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Save",onClick:()=>setSv([...llSavePhrase(p.it)])},LLic("plus",16,2.2)));
 let S=sit&&LLSIT.find(x=>x.id===sit);
 return LLh("div",{className:"wrap it2 ph lw"},LLh("div",{className:"it2-head"},LLh("h1",null,"Phrases")),
  LLh("button",{type:"button",className:"lpr-big",onClick:()=>setOpen("ppick")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise phrases"),LLh("span",null,"Yours, everyday or a mix")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your phrases"),LLh("span",null,mine.length?`${mine.length} saved`:"")),
   mine.length?[...mine.slice(0,5).map(row),mine.length>5&&LLh("button",{key:"more",type:"button",className:"lw-more",onClick:()=>setAll(!0)},`See all ${mine.length}`,LLic("chev",16,2.2))]
   :LLh("div",{className:"lw-empty"},(0,pi.jsx)(Pe,{size:52,expression:"curious"}),LLh("p",null,"Tap + on any phrase to save it here."))),
  LLh("section",{className:"lw-sec"},LLh("div",{className:"lw-h"},LLh("h2",null,"Everyday phrases")),
   LLSIT.map(S=>{let n=S.ph.filter(p=>llPhLearned(p.it,g)).length,done=d.includes(S.id),next=S===nx&&!done;return LLh("button",{key:S.id,type:"button",className:"lw-grp ph-sit",onClick:()=>setSit(S.id)},LLh("span",{className:"lw-gt"},LLh("b",null,S.it),done?LLh("i",{className:"lw-ok","aria-label":"Practised"},LLic("check",12,2.8)):next?LLh("span",{className:"ph-next"},"Next"):null),LLh("span",{className:"lw-gn"},n,"/",S.ph.length),LLh("span",{className:"ph-sen"},S.en),LLh("span",{className:"lw-bar ph","aria-hidden":"true"},LLh("i",{style:{width:`${100*n/S.ph.length}%`}})))})),
  open==="ppick"&&(0,pi.jsx)(LPhPick,{onPick:k=>setOpen("phrases:"+k),onClose:()=>setOpen(null)}),
  open&&open!=="ppick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:close}),
  all&&(0,pi.jsx)(Sheet,{onClose:()=>setAll(!1),children:LLh("div",{className:"lw-sheet ph"},LLh("div",{className:"lw-h"},LLh("h2",null,"Your phrases"),LLh("span",null,mine.length)),mine.map(row))}),
  S&&!open&&(0,pi.jsx)(Sheet,{onClose:()=>setSit(null),children:LLh("div",{className:"lw-sheet ph"},
   LLh("div",{className:"ph-sh"},LLh("h2",null,S.it),LLh("span",null,S.en)),
   LLh("button",{type:"button",className:"btn accent sm ph-go",onClick:()=>setOpen("scene:"+S.id)},"Practise"),
   S.ph.map(row))}))}
/* ---- Discoveries G ---- */
var LLCOLS=[["cookbook","Cookbook"],["atlas","Atlas"],["bestiary","Bestiary"],["planetarium","Planetarium"],["laboratorium","Laboratorium"],["wardrobe","Wardrobe"]];
var LLLOOKS=["Adventurer","Scholar","Ice Explorer","Chef","Pizzaiolo","Scientist","Virus Hunter","Doctor","Racer","Jungle Explorer","Ranger","Pilot","Captain","Pirate","Wizard","Knight","Astronaut","Poet","Royal","Centurion"];
function llLookOpen(e,n){llStateNow=e||llStateNow;if(n==="Adventurer"||n==="Scholar")return!0;if(n==="Centurion")return!!llStateNow&&llStreakInfo(llStateNow).best>=100;return LLFinds.lookOpen(n)}
function llObjIcon(p){let id=String(p.id||"");if(p.icon&&LLSVG.obj[p.icon])return LLSVG.obj[p.icon];if(/mammut|zanna|tusk/i.test(id+" "+(p.title||"")))return LLSVG.obj.zanna;if(/artiglio|claw/i.test(id+" "+(p.title||"")))return LLSVG.obj.artiglio;return null}
/* ===== LinguaLecta: animals (14 Dec 2026). Another animal can replace the fox. Locked = grey silhouette + "?".
   Unlock: Fox from the start · Arctic Fox at 20 words · then each milestone gives 1 pick from its group of 3 (courses: 4):
   50/100/150 words · 10/20/30 grammar patterns · 25/50/75 phrases · 10/15/20/25 courses · legendary creatures 25/35/45 courses.
   Storage: lingualecta:animals (picked keys), lingualecta:animal (main animal). ===== */
var LLANIM={"fox": "<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Fox\"><g transform=\"translate(14 13) scale(0.0857142857)\"><g transform=\"translate(-509 25)\">\n    <path fill=\"#ef760d\" d=\"M856 205 C791 107 699 22 652 16 C641 12 634 18 628 31 C583 113 580 238 620 346 L545 438 Q541 443 546 445 Q570 449 588 459 Q558 474 547 494 Q542 499 549 500 C578 506 591 519 612 547 C684 643 799 721 903 753 Q927 761 946 755 C1059 721 1172 642 1244 548 C1264 519 1282 506 1308 500 Q1315 498 1310 492 Q1297 474 1270 459 Q1290 449 1312 445 Q1317 444 1312 437 L1239 346 C1275 238 1279 110 1233 31 C1226 18 1217 12 1207 17 C1157 24 1070 108 1009 205 Q932 192 856 205 Z\"/>\n    <path fill=\"#552702\" d=\"M658 69 Q723 104 787 215 Q718 235 651 285 C630 214 632 134 658 69 Z M1201 69 Q1228 134 1222 202 Q1220 248 1208 285 Q1143 235 1078 215 Q1136 107 1201 69 Z\"/>\n    <path fill=\"#fdf1e2\" d=\"M645 494 C695 505 744 519 789 521 C845 524 895 561 928 583 C961 561 1011 524 1067 521 C1112 519 1164 505 1208 494 C1212 511 1176 573 1131 621 C1069 687 990 743 944 754 Q928 758 913 754 C849 736 774 684 722 626 C681 581 654 532 645 494 Z\"/>\n    <g fill=\"#482101\">\n      <path d=\"M728 301 C754 277 799 271 837 289 C848 294 861 303 863 311 C865 318 857 324 850 319 C811 293 772 295 733 311 C726 314 724 308 728 301 Z\"/>\n      <path d=\"M982 307 C988 303 994 308 1002 307 C1032 297 1068 266 1094 268 C1108 269 1122 278 1128 289 Q1130 296 1123 293 C1111 286 1101 281 1087 285 C1052 296 1022 321 997 328 C986 332 980 323 979 316 Q979 310 982 307 Z\"/>\n      <rect x=\"645\" y=\"394\" width=\"60\" height=\"30\" rx=\"8\"/>\n      <rect x=\"1151\" y=\"394\" width=\"57\" height=\"30\" rx=\"8\"/>\n      <path d=\"M882 404 Q928 374 975 404 L969 426 Q928 399 887 426 Z\"/>\n      <path d=\"M928 531 C955 531 982 539 984 553 C986 570 956 592 935 598 Q928 601 921 598 C899 592 871 572 870 555 C869 539 899 531 928 531 Z\"/>\n      <circle cx=\"809\" cy=\"419\" r=\"34\"/>\n      <circle cx=\"1056\" cy=\"419\" r=\"34\"/>\n    </g>\n    <g fill=\"none\" stroke=\"#482101\" stroke-width=\"20\">\n      <circle cx=\"791\" cy=\"422\" r=\"91\"/>\n      <circle cx=\"1065\" cy=\"422\" r=\"91\"/>\n    </g>\n    <g fill=\"#fffaf4\">\n      <circle cx=\"823\" cy=\"405\" r=\"8.5\"/>\n      <circle cx=\"1070\" cy=\"406\" r=\"8.5\"/>\n    </g>\n    <g fill=\"none\" stroke=\"#482101\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n      <path d=\"M928 595 V645\" stroke-width=\"13\"/>\n      <path d=\"M848 619 C864 641 895 650 924 645 C978 649 1020 610 1047 575\" stroke-width=\"14\"/>\n      <path d=\"M1034 569 Q1048 567 1057 582\" stroke-width=\"9\"/>\n    </g>\n  </g></g></svg>", "arctic_fox": "<img src=\"images/animals/arctic_fox.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "pug": "<img src=\"images/animals/pug.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "wolf": "<img src=\"images/animals/wolf.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "rhino": "<img src=\"images/animals/rhino.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "elephant": "<img src=\"images/animals/elephant.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "tiger": "<img src=\"images/animals/tiger.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "jaguar": "<img src=\"images/animals/jaguar.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "dragon": "<img src=\"images/animals/dragon.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "kraken": "<img src=\"images/animals/kraken.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">", "griffin": "<img src=\"images/animals/griffin.svg\" alt=\"\" draggable=\"false\" loading=\"lazy\">"};
var LLANIMALS=[["fox", "Fox", "La volpe", "start"], ["arctic_fox", "Arctic Fox", "La volpe artica", "first"], ["wolf", "Wolf", "Il lupo", "streak"], ["pug", "Pug", "Il carlino", "streak"], ["rhino", "Rhino", "Il rinoceronte", "courses"], ["elephant", "Elephant", "L'elefante", "courses"], ["tiger", "Tiger", "La tigre", "courses"], ["jaguar", "Jaguar", "Il giaguaro", "courses"], ["dragon", "Dragon", "Il drago", "fantasy"], ["kraken", "Kraken", "Il kraken", "fantasy"], ["griffin", "Griffin", "Il grifone", "fantasy"]];
var LLAGRP={first:{need:[20],what:"words mastered",how:"Master your first 20 words and the Arctic Fox joins you.",go:"/mywords",btn:"Practise words"},
 words:{need:[50,100,150],what:"words mastered",how:"Master 50 words, then choose 1 of these 3.",go:"/mywords",btn:"Practise words"},
 grammar:{need:[20,40,60],what:"grammar patterns mastered",how:"Master 20 grammar patterns, then choose 1 of these 3.",go:"/grammar",btn:"Practise grammar"},
 streak:{need:[10,15],what:"days in a row",how:"Keep a 10-day streak, then choose 1 of these 2.",go:"/",btn:"Today's lesson"},
 courses:{need:[10,20,30,40],what:"courses",how:"Finish 10 full courses, then choose 1 of these 4.",go:"/library",btn:"Find a course"},
 fantasy:{need:[30,60,90],what:"days in a row",how:"Keep a 30-day streak, then choose your first legendary creature.",go:"/",btn:"Today's lesson"}};
function llCoursesDone(e){let r=Object.keys(e.results||{}),n=0;for(let id in LLMOVED)new Set(r.filter(k=>k.startsWith(id+"/")).map(k=>k.split("@")[0])).size>=LLMOVED[id].n&&n++;for(let c of da){if(c.externalHref){if(c.id==="animali-glaciali"&&llIceSum().all||c.id==="pasta-pizza"&&llPastaSum().all||c.id==="pizza"&&llPizzaSum().all||c.id==="dna"&&llDnaSum().all||c.id==="crispr1"&&llCr1Sum().all||c.id==="crispr2"&&llCr2Sum().all||c.id==="pompei"&&llPomSum().all||c.id==="marchi-italiani"&&llMarSum().all)n++;continue}let pl=(c.modules||[]).filter(m=>!m.comingSoon);if(pl.length&&pl.every(m=>r.some(k=>k.startsWith(`${c.id}/${m.id}@`))))n++}return n}
function llGramMastered(e){let n=0;try{Ni.forEach(x=>{try{vo(e,x.id)==="mastered"&&n++}catch{}})}catch{}return n}
function llAniHave(e,g){let c=llCounts(e);return g==="first"||g==="words"?c.learned:g==="grammar"?llGramMastered(e):g==="streak"||g==="fantasy"?llStreakInfo(e).best:g==="courses"?llCoursesDone(e):0}
function llAniPicked(){try{let a=JSON.parse(localStorage.getItem("lingualecta:animals")||"[]");return Array.isArray(a)?a:[]}catch{return[]}}
function llAniPick(k){try{let a=llAniPicked();a.includes(k)||a.push(k);localStorage.setItem("lingualecta:animals",JSON.stringify(a))}catch{}}
function llAniMain(){try{return localStorage.getItem("lingualecta:animal")||"fox"}catch{return"fox"}}
function llAniSetMain(k){try{k==="fox"?localStorage.removeItem("lingualecta:animal"):localStorage.setItem("lingualecta:animal",k)}catch{}}
function llAniOpen(e,k){let a=LLANIMALS.find(x=>x[0]===k);if(!a)return!1;if(a[3]==="start")return!0;if(a[3]==="first")return llAniHave(e,"first")>=20;return llAniPicked().includes(k)}
function llAniPicks(e,g){let G=LLAGRP[g];if(!G||g==="first")return 0;let have=llAniHave(e,g),reached=G.need.filter(n=>have>=n).length,used=llAniPicked().filter(k=>(LLANIMALS.find(x=>x[0]===k)||[])[3]===g).length;return Math.max(0,reached-used)}
function llAniNext(e,g){let G=LLAGRP[g],have=llAniHave(e,g);return G.need.find(n=>have<n)||G.need[G.need.length-1]}
function llAniHow(e,g,need){let n=llAniPicked().filter(k=>(LLANIMALS.find(x=>x[0]===k)||[])[3]===g).length;return g==="first"?"Master 20 words to unlock this animal.":g==="words"?`Master ${need} words to be able to choose this animal.`:g==="grammar"?`Master ${need} grammar patterns to be able to choose this animal.`:g==="streak"?`Keep a ${need}-day streak to be able to choose this animal.`:g==="courses"?`Finish ${need} full courses to be able to choose this animal.`:n?`Keep a ${need}-day streak to be able to choose this creature.`:"Keep a 30-day streak to be able to choose your first legendary creature."}
function LAnimalDetail({e,k,main,onMain,onPick,onClose}){let[buy,setBuy]=(0,vn.useState)(!1),a=LLANIMALS.find(x=>x[0]===k),g=a[3],G=LLAGRP[g],on=llAniOpen(e,k),pk=!on&&llAniPicks(e,g)>0,have=G?llAniHave(e,g):0,need=G?llAniNext(e,g):0,grp=LLANIMALS.filter(x=>x[3]===g);
 let row=grp.length>1&&LLh("div",{className:"ds2-anirow"},grp.map(x=>{let o=llAniOpen(e,x[0]);return LLh("span",{key:x[0],className:"ds2-animini"+(o?"":" locked")+(x[0]===k?" me":"")},LLsvg(LLANIM[x[0]],"ds2-anisvg"),LLh("b",null,x[1]))}));
 return LLh("div",{className:"modal-back",onClick:onClose},LLh("div",{className:"card modal ds2-detail ds2-anidet",role:"dialog","aria-label":a[1],onClick:x=>x.stopPropagation()},
  LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:onClose},"✕"),
  LLh("span",{className:"ds2-anibig"+(on?"":" locked")},LLsvg(LLANIM[k],"ds2-anisvg"),!on&&LLh("span",{className:"ds2-aniq"},"?")),
  LLh("h2",null,a[1]),LLh("p",{className:"muted ds2-anit"},a[2]),
  on?LLh("div",{className:"ds2-wear"},main===k?LLh("span",{className:"ds2-wearing"},"Your animal"):LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>onMain(k)},"Make it my animal"))
  :pk?LLh("div",{className:"ds2-anipk"},LLh("p",null,"You reached ",have," ",G.what,"! Choose 1 of these:"),row,LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>onPick(k)},"Choose the ",a[1]))
  :LLh("div",{className:"ds2-anihow"},LLh("p",null,llAniHow(e,g,need)),(0,pi.jsx)(ae,{href:G.go,className:"btn sm",children:G.btn}),LLh("button",{type:"button",className:"ds2-buy",onClick:()=>setBuy(!0)},"Get it now · $1.50"),buy&&LLh("p",{className:"small muted"},"Payments are coming soon."))))}
var LLQ2={"animali-glaciali":["Secondo te, quanti chili di piante mangiava un mammut ogni giorno?","How many kilos of plants do you think a mammoth ate every day?"],
 "isole-evoluzione":["Secondo te, quale animale bussa sul legno per trovare la cena?","Which animal knocks on wood to find its dinner?"],
 "architetti-animali":["Secondo te, quanto può pesare il nido di un uccello tessitore?","How much do you think a weaver bird nest can weigh?"],
 "supervulcani":["Secondo te, c'è un supervulcano vicino a Napoli?","Is there a supervolcano near Naples?"],
 "pompei":["Secondo te, perché a Pompei c'è ancora del pane di 2.000 anni fa?","Why is there still 2,000-year-old bread in Pompeii?"],
 "pirati":["Secondo te, c'erano anche donne pirata?","Were there women pirates too?"],
 "creature-fantasy":["Secondo te, da dove viene l'idea dell'unicorno?","Where do you think the idea of the unicorn comes from?"],
 "universi":["Secondo te, perché Tolkien ha inventato prima le lingue e poi le storie?","Why did Tolkien invent the languages before the stories?"],
 "elon-musk":["Secondo te, un razzo può tornare a terra e volare di nuovo?","Can a rocket land again and fly once more?"],
 "filosofia-greca":["Secondo te, perché Socrate diceva di sapere di non sapere?","Why did Socrates say he knew that he knew nothing?"],
 "toscana":["Secondo te, al Palio di Siena può vincere un cavallo senza fantino?","Can a horse without a rider win the Palio of Siena?"]};
function llEsc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function llCStarted(id){if(id==="animali-glaciali")return llIceSum().any;if(id==="pasta-pizza")return llPastaSum().any;if(id==="pizza")return llPizzaSum().any;if(id==="dna")return llDnaSum().any;if(id==="crispr1")return llCr1Sum().any;if(id==="crispr2")return llCr2Sum().any;if(id==="pompei")return llPomSum().any;if(id==="marchi-italiani")return llMarSum().any;let e=llStateRef();return Object.keys(e&&e.results||{}).some(k=>k.startsWith(id+"/"))}
function llCFull(id){if(id==="animali-glaciali")return llIceSum().all;if(id==="pasta-pizza")return llPastaSum().all;if(id==="pizza")return llPizzaSum().all;if(id==="dna")return llDnaSum().all;if(id==="crispr1")return llCr1Sum().all;if(id==="crispr2")return llCr2Sum().all;if(id==="pompei")return llPomSum().all;if(id==="marchi-italiani")return llMarSum().all;let c=et(id),e=llStateRef();if(!c)return!1;let r=Object.keys(e&&e.results||{}),pl=(c.modules||[]).filter(m=>!m.comingSoon);return pl.length>0&&pl.every(m=>r.some(k=>k.startsWith(`${id}/${m.id}@`)))}
var llStateNow=null;
function llStateRef(){return llStateNow||{}}
function llIceDone(k){let s=llIceSum();return!!(s.L[k]&&s.L[k].done)}
function llTopicsLiked(){let e=llStateRef(),t=new Set;Object.keys(e.results||{}).forEach(k=>{let c=et(k.split("/")[0]);c&&t.add(c.topicId||c.topic)});llIceSum().any&&t.add("natura");t.size||t.add("natura");return t}
function llPerTe(cid){let c=LLFinds.COURSES[cid]&&et(cid);return!!c&&llTopicsLiked().has(c.topicId||c.topic)}
function llSortPT(items){let lk=items.filter(x=>!x.on),pt=lk.filter(x=>llPerTe(x.course)),rest=lk.filter(x=>!llPerTe(x.course));pt.forEach(x=>x.pt=!0);return items.filter(x=>x.on).concat(pt,rest)}
var LLSEAL='<span class="cl2-seal" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#f2c45c" stroke-width="2.6" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10.5" rx="2.6" fill="#f2c45c"/><circle cx="12" cy="15.4" r="1.7" fill="#2b2420"/></svg></span>';
var LLPT='';
function llBack(label,dark){return`<button class="cl2-back${dark?" dark":""}" data-a="close" aria-label="Back to Discoveries"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>${label||"Discoveries"}</span></button>`}
var LLPLATE='<svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="56" rx="42" ry="34" fill="#f4ece0"/><ellipse cx="50" cy="54" rx="34" ry="27" fill="#fffaf2" stroke="#e5d9c4"/><ellipse cx="50" cy="52" rx="22" ry="16" fill="#e7b45a"/><ellipse cx="44" cy="48" rx="6" ry="4" fill="#f6d68a"/></svg>';
/* ---------- catalogue ---------- */
var LLCOL2=[["cookbook","Cookbook","Il ricettario","#c4452f"],["atlas","Atlas","L'atlante","#2f7a8a"],["bestiary","Bestiary","Il bestiario","#4f7a35"],["timemachine","Time machine","La macchina del tempo","#3b3f8c"],["planetarium","Planetarium","Il planetario","#1c2a4a"],["laboratorium","Laboratorium","Il laboratorio","#2f8f6a"],["herbarium","Herbarium","L'erbario","#5e9a45"],["gallery","Gallery","La galleria","#b8862a"]];
var LLAT2=[["pompei","Pompei","at_pompei","pompei","40°45′N · 14°29′E",55.3,21.2,"Nel 79 d.C. il Vesuvio copre la città di cenere in due giorni.","In AD 79 Vesuvius buried the town in ash in two days."],
 ["roma","Roma","at_roma","roma-antica","41°54′N · 12°29′E",54.4,20.0,"Secondo la leggenda, Romolo fonda Roma nel 753 a.C.","Legend says Romulus founded Rome in 753 BC."],
 ["venezia","Venezia","at_venezia","tradizioni","45°26′N · 12°20′E",54.2,18.4,"La città è costruita su più di cento isole, unite da centinaia di ponti.","The city is built on more than a hundred islands, joined by hundreds of bridges."],
 ["labrea","Los Angeles","","animali-glaciali","34°03′N · 118°21′W",17.8,24.5,"Nel lago di catrame di La Brea sono rimasti intrappolati migliaia di animali dell'era glaciale.","Thousands of Ice Age animals were trapped in the La Brea tar pits."],
 ["galapagos","Galápagos","","isole-evoluzione","0°50′S · 91°08′W",23.8,45.7,"Qui Darwin osserva tartarughe giganti diverse da isola a isola.","Here Darwin saw giant tortoises that differ from island to island."],
 ["yellowstone","Yellowstone","","supervulcani","44°26′N · 110°35′W",21.0,21.0,"Sotto il parco dorme un supervulcano.","A supervolcano sleeps under the park."],
 ["nassau","Nassau","","pirati","25°03′N · 77°20′W",29.2,30.6,"All'inizio del Settecento era una repubblica di pirati.","In the early 1700s it was a pirate republic."],
 ["atene","Atene","","filosofia-greca","37°58′N · 23°43′E",58.3,21.6,"Qui Socrate parla con i giovani nella piazza, l'agorà.","Here Socrates talked with young people in the square, the agora."],
 ["karakorum","Karakorum","","gengis-khan","47°12′N · 102°50′E",74.5,16.0,"Era la capitale dell'impero mongolo.","It was the capital of the Mongol Empire."]];
var LLBE2=[["metalupo","Il metalupo","Aenocyon dirus","animali-glaciali","metalupo","Più grande di un lupo, cacciava in branco. Nel 2021 il DNA ha mostrato che non era un vero lupo.","Bigger than a wolf, it hunted in packs. In 2021 DNA showed it was not a true wolf."],
 ["smilodonte","Lo smilodonte","Smilodon fatalis","animali-glaciali","smilodonte","Non era una tigre ma un grande felino, con denti lunghi come una matita.","Not a tiger but a big cat, with teeth as long as a pencil."],
 ["tartaruga","La tartaruga gigante","Chelonoidis niger","isole-evoluzione","","Può vivere più di cent'anni.","It can live for more than a hundred years."],
 ["castoro","Il castoro","Castor fiber","architetti-animali","","Costruisce dighe con rami e fango.","It builds dams with branches and mud."],
 ["trex","Il T. rex","Tyrannosaurus rex","dinosauri","","Il suo morso era tra i più forti di sempre.","Its bite was among the strongest ever."],
 ["drago","Il drago","Draco fabulosus","creature-fantasy","","Esiste solo nei racconti, ma in quasi tutto il mondo.","It exists only in stories, but almost all over the world."]];
var LLTM2=[["Preistoria",[["lyuba","42.000 anni fa","Lyuba nel ghiaccio","tm_lyuba","animali-glaciali","Un piccolo mammut di un mese cade nel fango e resta nel ghiaccio. Nel 2007 un pastore di renne la trova quasi intatta.","A one-month-old baby mammoth fell into mud and stayed in the ice. In 2007 a reindeer herder found her almost intact."],
   ["mammut","4.000 anni fa","L'ultimo mammut","tm_mammut","animali-glaciali","Gli ultimi mammut vivono sull'isola di Wrangel, quando in Egitto ci sono già le piramidi.","The last mammoths lived on Wrangel Island, when Egypt already had pyramids."],
   ["asteroide","66 milioni di anni fa","L'asteroide","","dinosauri","Un asteroide cade in Messico e finisce l'età dei dinosauri.","An asteroid hit Mexico and ended the age of the dinosaurs."]]],
 ["Antico Egitto",[["piramide","2560 a.C.","La Grande Piramide","","mitologia-egizia","Finisce la Grande Piramide di Giza.","The Great Pyramid of Giza is finished."]]],
 ["Roma antica",[["vesuvio","79 d.C.","Il Vesuvio","","pompei","Il Vesuvio copre Pompei di cenere.","Vesuvius covers Pompeii in ash."]]],
 ["Medioevo",[["gengis","1206","Gengis Khan","","gengis-khan","Temujin diventa Gengis Khan.","Temujin becomes Genghis Khan."]]],
 ["Rinascimento",[["david","1504","Il David","","rinascimento","Il David di Michelangelo arriva in piazza a Firenze.","Michelangelo's David is put up in the square in Florence."]]],
 ["Età moderna",[["barbanera","1718","Barbanera","","pirati","Finisce la storia del pirata Barbanera.","The story of the pirate Blackbeard ends."]]],
 ["Novecento",[["eniac","1946","Il primo computer","","primo-computer","L'ENIAC pesa 27 tonnellate e riempie una stanza.","ENIAC weighs 27 tonnes and fills a room."]]]];
var LLPL2=[["terra","La Terra","","",82,0,"Il nostro pianeta, il terzo dal Sole: l'unico dove sappiamo che c'è vita.","Our planet, the third from the Sun: the only one where we know there is life."],
 ["luna","La Luna","pl_luna","dei-greci-romani",82,48,"Il nostro satellite. I Romani la chiamavano Luna, i Greci Selene.","Our satellite. The Romans called it Luna, the Greeks Selene."],
 ["saturno","Saturno","pl_saturno","dei-greci-romani",150,90,"Nel 1610 Galileo pensa che abbia due «orecchie»: erano gli anelli!","In 1610 Galileo thought it had two 'ears': they were the rings!"],
 ["venere","Venere","","dei-greci-romani",50,20,"Il pianeta più caldo, con il nome della dea dell'amore.","The hottest planet, named after the goddess of love."],
 ["marte","Marte","","elon-musk",114,26,"Il pianeta rosso, dove qualcuno vuole andare a vivere.","The red planet, where some people want to go and live."],
 ["giove","Giove","","dei-greci-romani",114,30,"Il pianeta più grande, con il nome del re degli dèi.","The biggest planet, named after the king of the gods."],
 ["sole","Il Sole","","mitologia-egizia",0,0,"Per gli Egizi era il dio Ra.","For the Egyptians it was the god Ra."]];
var LLHB2=[["basilico","Il basilico","Ocimum basilicum","hb_basilico","pasta-pizza","Il nome viene dal greco basilikós, «del re». In Liguria è il cuore del pesto.","Its name comes from Greek basilikós, 'royal'. In Liguria it is the heart of pesto."],
 ["olivo","L'olivo","Olea europaea","hb_olivo","roma-antica","I Romani usavano l'olio per cucinare, per la luce e per la pelle.","The Romans used olive oil for cooking, for light and for their skin."],
 ["baobab","Il baobab","Adansonia","","isole-evoluzione","In Madagascar crescono sei specie di baobab.","Six species of baobab grow in Madagascar."],
 ["felce","La felce gigante","Cyathea","","dinosauri","Le felci esistevano già prima dei dinosauri.","Ferns existed even before the dinosaurs."],
 ["cipresso","Il cipresso","Cupressus sempervirens","","toscana","Le file di cipressi sono il simbolo delle colline toscane.","Rows of cypresses are the symbol of the Tuscan hills."],
 ["papiro","Il papiro","Cyperus papyrus","","mitologia-egizia","Gli Egizi ci scrivevano sopra.","The Egyptians wrote on it."]];
var LLGA2=[["mosaico","Cave canem","Mosaico · Pompei, I secolo","ga_mosaico","pompei","«Cave canem» vuol dire «attenti al cane». Era all'ingresso di una casa di Pompei.","'Cave canem' means 'beware of the dog'. It was at the entrance of a house in Pompeii."],
 ["affresco","L'affresco","Pittura · Pompei, I secolo","ga_affresco","pompei","Si dipinge sull'intonaco ancora bagnato.","It is painted on plaster that is still wet."],
 ["apollo","Apollo","Statua greca","","dei-greci-romani","Il dio della luce e della musica.","The god of light and music."],
 ["lupa","La Lupa capitolina","Bronzo · Roma","","roma-antica","La lupa che, nella leggenda, nutre Romolo e Remo.","The she-wolf who, in the legend, fed Romulus and Remus."],
 ["lascaux","Le pitture di Lascaux","Grotta · Francia","","era-glaciale","Cavalli e tori dipinti circa 17.000 anni fa.","Horses and bulls painted about 17,000 years ago."],
 ["david","Il David","Marmo · Firenze, 1504","","rinascimento","Michelangelo lo scolpisce da un solo blocco di marmo.","Michelangelo carved it from a single block of marble."]];
/* ---------- found state ----------
   One find per course, from the treasure chest (ll-finds.js). The finds of single lessons are from before the locks:
   only learners who had them still see them. */
function llFindOf(k,id){return Object.keys(LLFinds.FINDS).find(c=>LLFinds.FINDS[c].pool===k&&LLFinds.FINDS[c].item===id)}
function llFindItem(c,x){let f=LLFinds.FINDS[c];return Object.assign(x||{id:f.item},{name:f.it,course:c,find:c,it:f.fact,en:f.factEn,on:LLFinds.got(c),art:`<svg viewBox="0 0 400 400" width="100%" height="100%" aria-hidden="true"><image href="${LLFinds.img(c)}" width="400" height="400"/></svg>`})}
function llHasCourse(k,x){return!!x.find||k!=="cookbook"&&!!LLFinds.COURSES[x.course]}
function llColItems(k,e){let A=e.atlas||[],X3=llColItems3(k,e);if(X3)return X3;
 if(k==="cookbook"){let got=new Set(A.filter(V=>V.recipe).map(V=>V.recipe));return Dd.map(r=>({id:r.id,name:r.title,course:(r.lessonKey||"pasta-pizza").split("/")[0],on:got.has(r.id),art:LLA2[{tiramisu:"cb_tiramisu"}[r.id]]||LLPLATE,r})).map(x=>{let c=llFindOf(k,x.id);return c?Object.assign(llFindItem(c,x),{name:x.r.title,on:x.on||LLFinds.got(c)}):x})}
 if(k==="atlas")return LLAT2.map(x=>({id:x[0],name:x[1],art:LLA2[x[2]]||"",course:x[3],coord:x[4],px:x[5],py:x[6],it:x[7],en:x[8],on:x[3]==="animali-glaciali"?llIceSum().n>=2:llCStarted(x[3])}));
 if(k==="bestiary"){let B=A.filter(V=>V.collectible==="bestiary").map(V=>V.beast);return[llFindItem("crispr1",{id:"fago",lat:"Batteriofago"})].concat(LLBE2.map(x=>({id:x[0],name:x[1],lat:x[2],course:x[3],old:!!x[4],art:x[4]&&LLSVG.beast[x[4]]||"",it:x[5],en:x[6],on:x[4]?B.includes(x[4])||LLFinds.had(x[3],x[4]):llCStarted(x[3])})).filter(x=>x.on||!x.old))}
 if(k==="timemachine"){let o=[];LLTM2.forEach(([era,ms])=>ms.forEach(m=>o.push({id:m[0],era,year:m[1],name:m[2],art:LLA2[m[3]]||"",course:m[4],it:m[5],en:m[6],on:m[4]==="animali-glaciali"?llIceDone("mammut"):llCStarted(m[4])})));return o}
 if(k==="planetarium")return LLPL2.map(x=>({id:x[0],name:x[1],art:x[0]==="terra"?LLEARTH:LLA2[x[2]]||llBall({venere:"#e8c27a",marte:"#d0603a",giove:"#d9a873",sole:"#ffc94a"}[x[0]]||"#ccc"),course:x[3],r:x[4],it:x[6],en:x[7],on:x[0]==="terra"||llCStarted(x[3])}));
 if(k==="laboratorium")return LLLB2.map(x=>{let c=llFindOf(k,x[0]),y={id:x[0],sym:x[1],name:x[2],cat:x[3],art:LLA2[x[4]]||"",course:x[5],old:!!x[8],it:x[6],en:x[7],on:x[8]?LLFinds.had(x[5],x[8]):llCStarted(x[5])};return c?llFindItem(c,y):y}).filter(x=>x.find||!x.old||x.on).map((x,i)=>Object.assign(x,{n:i+1}));
 if(k==="herbarium")return LLHB2.map(x=>({id:x[0],name:x[1],lat:x[2],art:LLA2[x[3]]||"",course:x[4],it:x[5],en:x[6],on:llCStarted(x[4])}));
 if(k==="gallery")return LLGA2.map(x=>({id:x[0],name:x[1],sub:x[2],art:LLA2[x[3]]||"",course:x[4],it:x[5],en:x[6],on:llCStarted(x[4])}));
 return[]}
/* ---------- inside views ---------- */
function llLockTag(x,attr){return`data-a="lock:${x.id}"`}
function llPageCookbook(items){let on=items.filter(x=>x.on),off=llSortPT(items).filter(x=>!x.on);
 return`<div class="cl2-cb-cover">${llBack("Discoveries",1)}<div class="cl2-cb-frame"><span class="cl2-kick gold">COOKBOOK</span><h1>Il Ricettario</h1><span><b>${on.length}</b> di ${items.length} ricette</span></div><i class="cl2-cb-ribbon"></i></div>
 <div class="cl2-cb-page"><div class="cl2-cb-head"><b>Indice</b><span>LE TUE RICETTE</span></div>
 ${on.map((x,i)=>`<button class="cl2-cb-row" data-a="item:${x.id}"><span class="cl2-art">${x.art}</span><span class="cl2-cb-t"><b>${llEsc(x.name)}</b><i>${llEsc(x.r.region||"")}</i></span><span class="cl2-dots"></span><span class="cl2-pg">p. ${12+i*6}</span></button>`).join("")}
 <div class="cl2-div"><span>Ricette ancora nascoste</span></div>
 ${off.map(x=>`<button class="cl2-cb-row off" ${llLockTag(x)}><span class="cl2-ring">${LLSEAL}</span><span class="cl2-cb-t"><b>${llEsc(x.name)}</b>${x.pt?LLPT:""}</span><span class="cl2-chev">›</span></button>`).join("")}</div>`}
function llPageAtlas(items){let on=items.filter(x=>x.on),off=llSortPT(items).filter(x=>!x.on);
 let pins=on.map(x=>`<span class="cl2-pin on" data-a="item:${x.id}" style="left:${x.px}%;top:${x.py}%"></span>`).join("");
 return`<div class="cl2-at-head">${llBack("Discoveries",1)}<div class="cl2-at-title"><svg viewBox="0 0 100 100" width="54" height="54"><circle cx="50" cy="50" r="46" fill="none" stroke="#d9b45a" stroke-width="2"/><path d="M50 8 L57 50 L50 92 L43 50Z" fill="#d9b45a"/><path d="M8 50 L50 43 L92 50 L50 57Z" fill="#b8913c"/><circle cx="50" cy="50" r="4" fill="#17394a"/></svg><div><span class="cl2-kick gold">ATLAS</span><h1>L'Atlante</h1></div><span class="cl2-count"><b>${on.length}</b> / ${items.length}</span></div></div>
 <div class="cl2-at-body"><div class="cl2-map"><img src="images/1e83c9688922.png" alt="World map with your places pinned">${pins}</div>
 <p class="cl2-sec">INDICE DEI LUOGHI</p>
 ${on.map(x=>`<button class="cl2-at-row" data-a="item:${x.id}"><span class="cl2-art">${x.art||llPinArt()}</span><span><b>${x.name}</b><small>${x.coord}</small></span></button>`).join("")}
 ${off.map(x=>`<button class="cl2-at-row off" ${llLockTag(x)}><span class="cl2-ring">${LLSEAL}</span><span><b>${x.name}</b>${x.pt?LLPT:""}</span></button>`).join("")}</div>`}
function llPinArt(){return'<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 12 C34 12 24 24 24 38 C24 58 50 86 50 86 C50 86 76 58 76 38 C76 24 66 12 50 12Z" fill="#c0392b"/><circle cx="50" cy="38" r="10" fill="#fff"/></svg>'}
function llPageBestiary(items){let on=items.filter(x=>x.on),off=llSortPT(items).filter(x=>!x.on);
 return`<div class="cl2-be-head">${llBack("Discoveries",1)}<div class="cl2-be-frame"><span class="cl2-be-emb">${LLE2.bestiary}</span><div><span class="cl2-kick gold">BESTIARY · TAVOLE NATURALISTICHE</span><h1>Il Bestiario</h1></div><span class="cl2-count"><b>${on.length}</b> / ${items.length}</span></div></div>
 <div class="cl2-be-grid">${on.map((x,i)=>`<button class="cl2-plate" data-a="item:${x.id}"><span class="cl2-plate-in"><span class="cl2-kick green">TAVOLA ${["I","II","III","IV","V","VI"][i]||i+1}</span><span class="cl2-plate-art">${x.art}</span><b>${x.name}</b><i>${x.lat}</i></span></button>`).join("")}
 ${off.map(x=>`<button class="cl2-plate off" ${llLockTag(x)}><span class="cl2-plate-in"><span class="cl2-kick">TAVOLA ?</span><span class="cl2-plate-art">${LLSEAL}</span><b>${x.name}</b></span></button>`).join("")}</div>`}
var LLTM4='<div class="cl2-tm4"><svg class="cl2-tm4-ring" viewBox="0 0 340 340" aria-hidden="true"><defs><linearGradient id="tm4b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".45" stop-color="#c9902e"/><stop offset="1" stop-color="#7a4f14"/></linearGradient><radialGradient id="tm4g" cx=".5" cy=".5" r=".5"><stop offset=".8" stop-color="#5ad7ff" stop-opacity="0"/><stop offset=".9" stop-color="#5ad7ff" stop-opacity=".35"/><stop offset="1" stop-color="#5ad7ff" stop-opacity="0"/></radialGradient></defs><circle cx="170" cy="170" r="170" fill="url(#tm4g)"/><circle cx="170" cy="170" r="150" fill="none" stroke="#101a46" stroke-width="27"/><circle cx="170" cy="170" r="163.5" fill="none" stroke="url(#tm4b)" stroke-width="4"/><circle cx="170" cy="170" r="136.5" fill="none" stroke="url(#tm4b)" stroke-width="3"/><g class="cl2-tm4-spin"><g stroke="#ffcf8a" stroke-width="1.2" opacity=".75"><path d="M170 9 V16" transform="rotate(20 170 170)"/><path d="M170 9 V13" transform="rotate(25 170 170)"/><path d="M170 9 V16" transform="rotate(30 170 170)"/><path d="M170 9 V16" transform="rotate(50 170 170)"/><path d="M170 9 V13" transform="rotate(55 170 170)"/><path d="M170 9 V16" transform="rotate(60 170 170)"/><path d="M170 9 V13" transform="rotate(65 170 170)"/><path d="M170 9 V16" transform="rotate(70 170 170)"/><path d="M170 9 V16" transform="rotate(90 170 170)"/><path d="M170 9 V13" transform="rotate(95 170 170)"/><path d="M170 9 V16" transform="rotate(100 170 170)"/><path d="M170 9 V13" transform="rotate(105 170 170)"/><path d="M170 9 V16" transform="rotate(110 170 170)"/><path d="M170 9 V16" transform="rotate(130 170 170)"/><path d="M170 9 V13" transform="rotate(135 170 170)"/><path d="M170 9 V16" transform="rotate(140 170 170)"/><path d="M170 9 V13" transform="rotate(145 170 170)"/><path d="M170 9 V16" transform="rotate(150 170 170)"/><path d="M170 9 V16" transform="rotate(170 170 170)"/><path d="M170 9 V13" transform="rotate(175 170 170)"/><path d="M170 9 V16" transform="rotate(180 170 170)"/><path d="M170 9 V13" transform="rotate(185 170 170)"/><path d="M170 9 V16" transform="rotate(190 170 170)"/><path d="M170 9 V16" transform="rotate(210 170 170)"/><path d="M170 9 V13" transform="rotate(215 170 170)"/><path d="M170 9 V16" transform="rotate(220 170 170)"/><path d="M170 9 V13" transform="rotate(225 170 170)"/><path d="M170 9 V16" transform="rotate(230 170 170)"/><path d="M170 9 V16" transform="rotate(250 170 170)"/><path d="M170 9 V13" transform="rotate(255 170 170)"/><path d="M170 9 V16" transform="rotate(260 170 170)"/><path d="M170 9 V13" transform="rotate(265 170 170)"/><path d="M170 9 V16" transform="rotate(270 170 170)"/><path d="M170 9 V16" transform="rotate(290 170 170)"/><path d="M170 9 V13" transform="rotate(295 170 170)"/><path d="M170 9 V16" transform="rotate(300 170 170)"/><path d="M170 9 V13" transform="rotate(305 170 170)"/><path d="M170 9 V16" transform="rotate(310 170 170)"/><path d="M170 9 V16" transform="rotate(330 170 170)"/><path d="M170 9 V13" transform="rotate(335 170 170)"/><path d="M170 9 V16" transform="rotate(340 170 170)"/><path d="M170 9 V13" transform="rotate(345 170 170)"/><path d="M170 9 V16" transform="rotate(350 170 170)"/><path d="M170 9 V16" transform="rotate(370 170 170)"/><path d="M170 9 V13" transform="rotate(375 170 170)"/></g><g fill="#8fe6ff" font-family="Inter, sans-serif" font-size="11" font-weight="800" letter-spacing="1" text-anchor="middle"><text x="170" y="25" transform="rotate(0 170 170)">2025</text><text x="170" y="25" transform="rotate(40 170 170)">1969</text><text x="170" y="25" transform="rotate(80 170 170)">1718</text><text x="170" y="25" transform="rotate(120 170 170)">1504</text><text x="170" y="25" transform="rotate(160 170 170)">1206</text><text x="170" y="25" transform="rotate(200 170 170)">79 d.C.</text><text x="170" y="25" transform="rotate(240 170 170)">−2560</text><text x="170" y="25" transform="rotate(280 170 170)">−42.000</text><text x="170" y="25" transform="rotate(320 170 170)">−66 MLN</text></g></g></svg><svg class="cl2-tm4-ball" viewBox="0 0 20 20" aria-hidden="true"><defs><radialGradient id="tm4r" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb4a0"/><stop offset=".45" stop-color="#e2352a"/><stop offset="1" stop-color="#8e1410"/></radialGradient></defs><circle cx="10" cy="10" r="9" fill="url(#tm4r)"/></svg><img class="cl2-tm4-img" src="images/timemachine.svg" alt="The time machine: a glass dome with the fox inside, a brass dial, gauges, pipes and a lever"><span class="cl2-tm4-fox"></span></div>';
function llPageTime(items){let eras=[];items.forEach(x=>{let g=eras.find(y=>y[0]===x.era);g||(g=[x.era,[]],eras.push(g));g[1].push(x)});let on=items.filter(x=>x.on).length,pts=new Set(llSortPT(items.slice()).filter(x=>x.pt).map(x=>x.id));
 return`<div class="cl2-tm-bg"></div><div class="cl2-vortex"></div><div class="cl2-tm">${llBack("Discoveries",1)}
 <div class="cl2-tm-top"><span class="cl2-kick cyan">LA MACCHINA DEL TEMPO</span><span class="cl2-tm-n"><b>${on}</b> / ${items.length} momenti</span></div>
 ${LLTM4}<p class="cl2-tm-hint">Tap a moment and the ${llAniName(llAniCur()).toLowerCase()} travels there.</p>
 <div class="cl2-tl"><span class="cl2-tl-line"></span>${eras.map(([era,ms])=>`<div class="cl2-era"><span class="cl2-node"></span><b class="cl2-era-t">${era.toUpperCase()}</b><div class="cl2-era-g">${ms.filter(m=>m.on).concat(ms.filter(m=>!m.on)).map(m=>m.on?`<button class="cl2-mo" data-a="item:${m.id}"><span class="cl2-mo-art">${m.art||llClockArt()}</span><span><b>${m.year}</b><small>${m.name}</small></span></button>`:`<button class="cl2-mo off" ${llLockTag(m)}>${LLSEAL}<span><b>${m.year}</b><small>· · ·</small></span></button>`).join("")}</div></div>`).join("")}</div></div>`}
var LLEARTH='<svg viewBox="0 0 100 100" width="100%" height="100%"><defs><radialGradient id="llEa" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9fe0ff"/><stop offset=".5" stop-color="#2f7fd8"/><stop offset="1" stop-color="#0d2c6a"/></radialGradient><clipPath id="llEc"><circle cx="50" cy="50" r="40"/></clipPath><radialGradient id="llEs" cx=".3" cy=".25" r=".9"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#7fd0ff" opacity=".25"/><circle cx="50" cy="50" r="40" fill="url(#llEa)"/><g clip-path="url(#llEc)" fill="#4fb35a"><path d="M22 30c6-6 16-8 22-4 4 3 2 8-3 10-4 2-3 7-8 9-6 2-12-2-13-8-1-3 0-5 2-7z"/><path d="M56 22c7-2 15 1 19 7 2 4-2 6-6 5-3 0-4 4-8 4-5 0-8-4-8-8 0-4 1-7 3-8z"/><path d="M52 50c5-3 12-1 15 4 3 5 1 12-4 16-4 3-6 9-11 9-4 0-5-5-4-9 1-4-3-7-3-11 0-4 4-7 7-9z"/><path d="M24 60c4-2 9 0 10 4 1 5-3 8-7 8-4 0-6-3-6-6 0-3 1-5 3-6z"/></g><g clip-path="url(#llEc)" fill="#fff" opacity=".75"><path d="M18 42c8-3 16-2 22 1-7 1-15 2-22-1z"/><path d="M58 40c7-2 14-1 20 2-6 1-13 1-20-2z"/><path d="M36 78c9-2 18-1 26 2-9 1-18 1-26-2z"/></g><circle cx="50" cy="50" r="40" fill="url(#llEs)"/></svg>';
function llBall(c){return`<svg viewBox="0 0 100 100" width="100%" height="100%"><defs><radialGradient id="bl${c.slice(1)}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".4" stop-color="${c}"/><stop offset="1" stop-color="#2a1a10"/></radialGradient></defs><circle cx="50" cy="50" r="40" fill="url(#bl${c.slice(1)})"/></svg>`}
function llClockArt(){return'<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="40" fill="#1c2a6a" stroke="#ffcf8a" stroke-width="5"/><path d="M50 50 V24 M50 50 L66 60" stroke="#ffcf8a" stroke-width="5" stroke-linecap="round"/></svg>'}
function llPagePlanet(items,level){let on=items.filter(x=>x.on);
 let zoom=`<div class="cl2-zoom"><button data-a="zin" aria-label="Zoom in">+</button>${["Universo","Galassia","Sistema"].map((l,i)=>`<span class="${i===level?"on":""}"><small>${l}</small><i></i></span>`).join("")}<button data-a="zout" aria-label="Zoom out">−</button></div>`;
 let crumbs=["Universo","La Via Lattea","Il Sistema solare"].slice(0,level+1).map((p,i)=>i===level?`<b>${p}</b>`:p).join(" › ");
 let head=`<div class="cl2-pl-head"><span class="cl2-kick blue">PLANETARIUM</span><h1>${["L'universo","La Via Lattea","Il Sistema solare"][level]}</h1><span class="cl2-crumbs">${crumbs}</span></div>`;
 let body="";
 if(level===2){let dur={venere:36,terra:56,luna:56,marte:72,giove:90,saturno:110},del={venere:-5,terra:-30,luna:-33,marte:-40,giove:-12,saturno:-60},orbit=x=>`<div class="cl2-orb" style="animation-duration:${dur[x.id]}s;animation-delay:${del[x.id]}s"><div style="left:${x.r}px;animation-duration:${dur[x.id]}s;animation-delay:${del[x.id]}s"><button data-a="item:${x.id}" class="cl2-pl-p"><span class="cl2-art">${x.art}</span><small>${x.name}</small></button></div></div>`;
  let lockp=(x,l,t,s)=>`<button class="cl2-pl-q" style="left:${l}px;top:${t}px" ${llLockTag(x)}><span style="width:${s}px;height:${s}px">?</span><small>${x.name}</small></button>`;
  let pos={venere:[210,124,20],marte:[67,198,26],giove:[279,208,30],luna:[140,100,18],saturno:[300,40,24],sole:[175,160,0]};
  body=`<div class="cl2-sys"><svg viewBox="0 0 350 340" width="350" height="340"><g fill="none" stroke="#5b6fb8" stroke-opacity=".45"><circle cx="175" cy="160" r="50"/><circle cx="175" cy="160" r="82"/><circle cx="175" cy="160" r="114"/><circle cx="175" cy="160" r="150"/></g><circle cx="175" cy="160" r="40" fill="#ffcf5a" opacity=".18"/><circle cx="175" cy="160" r="20" fill="#ffc94a"/></svg>
  ${items.filter(x=>x.on&&x.id!=="sole").map(orbit).join("")}${items.filter(x=>!x.on&&x.id!=="sole").map(x=>lockp(x,...pos[x.id])).join("")}</div>
  <p class="cl2-sec blue">STILL IN THE DARK</p>${llSortPT(items.slice()).filter(x=>!x.on).map(x=>`<button class="cl2-pl-row" ${llLockTag(x)}>${LLSEAL}<b>${x.name}</b>${x.pt?LLPT:""}</button>`).join("")}`}
 else body=`<div class="cl2-space">${level===0?LLSPACE0:LLSPACE1.replace(">2 / 9<",">"+on.length+" / "+items.length+"<")}</div>`;
 return`<div class="cl2-pl-bg"></div><div class="cl2-pl">${llBack("Discoveries",1)}${head}${body}</div>${zoom}${level<2?`<span class="cl2-pinch">Pinch or use + and − to zoom</span>`:""}`}
function llPageLab(items){let cats={bio:["#2f8f6a","#e3f4ec","Biologia"],min:["#7a5cc4","#eee8fb","Minerali"],tec:["#2f6fb8","#e4eefa","Tecnologia"]},on=items.filter(x=>x.on).length,pt=new Set(llSortPT(items.slice()).filter(x=>x.pt).slice(0,3).map(x=>x.id));
 return`<div class="cl2-lb-head">${llBack("Discoveries",1)}<div class="cl2-lb-t"><span class="cl2-kick mint">LABORATORIUM</span><h1>Il laboratorio</h1><span><b>${on}</b> / ${items.length} elementi scoperti</span><i class="cl2-lb-bar"><i style="width:${Math.round(100*on/items.length)}%"></i></i></div>${LLFLASK}</div>
 <div class="cl2-lb-body"><div class="cl2-lb-h"><b>La tavola delle scoperte</b><span>${Object.values(cats).map(c=>`<span><i style="background:${c[0]}"></i>${c[2]}</span>`).join("")}</span></div>
 <div class="cl2-lb-grid">${items.map(x=>{let c=cats[x.cat];return x.on?`<button class="cl2-el" style="background:${c[1]};border-color:${c[0]};color:${c[0]}" data-a="item:${x.id}"><span class="cl2-el-n"><span>${x.n}</span><b>${x.sym}</b></span><span class="cl2-el-art">${x.art||`<b class="cl2-el-big">${x.sym}</b>`}</span><span class="cl2-el-name">${x.name}</span></button>`:`<button class="cl2-el off" style="border-color:${c[0]}66" ${llLockTag(x)}><span class="cl2-el-n"><span>${x.n}</span><b>?</b></span><span class="cl2-el-art">${LLSEAL}</span><span class="cl2-el-name">${x.name}</span></button>`}).join("")}</div></div>`}
function llPageHerb(items){let on=items.filter(x=>x.on),off=llSortPT(items).filter(x=>!x.on);
 return`<div class="cl2-hb">${llBack()}<div class="cl2-hb-head"><div><span class="cl2-kick green">HERBARIUM</span><h1>L'erbario</h1><span><b>${on.length}</b> piante pressate su ${items.length}</span></div></div>
 <div class="cl2-hb-grid">${on.map((x,i)=>`<button class="cl2-sheet" style="--r:${[-1.5,1.2,-1,1.4][i%4]}deg" data-a="item:${x.id}"><i class="cl2-tape"></i><span class="cl2-sheet-art">${x.art||LLE2.herbarium}</span><span class="cl2-label"><b>${x.name}</b><i>${x.lat}</i></span></button>`).join("")}
 ${off.map((x,i)=>`<button class="cl2-sheet off" style="--r:${[1,-1.2,1.4,-.8][i%4]}deg" ${llLockTag(x)}><i class="cl2-tape g"></i><span class="cl2-sheet-art dash">${LLSEAL}</span><b class="cl2-sheet-n">${x.name}</b></button>`).join("")}</div></div>`}
function llPageGallery(items){let on=items.filter(x=>x.on),off=llSortPT(items).filter(x=>!x.on);
 let SZ=[[104,124],[124,82],[120,120],[96,124],[124,96],[110,140],[132,92],[100,100]],ix=0,frame=(x,inner,dark)=>{let z=SZ[ix++%SZ.length];return`<span class="cl2-frame"><span class="cl2-canvas${dark?" dark":""}" style="width:${z[0]}px;height:${z[1]}px">${inner}</span></span><span class="cl2-plaque"><b>${x.name}</b><small>${dark?"Ancora nascosta":x.sub}</small></span>`};
 return`<div class="cl2-ga-bg"></div><div class="cl2-ga">${llBack("Discoveries",1)}<div class="cl2-ga-head"><span class="cl2-kick gold">GALLERY</span><h1>La galleria</h1><span>Sala I · ${on.length} opere su ${items.length}</span></div>
 <div class="cl2-ga-grid">${on.map(x=>`<button class="cl2-work" data-a="item:${x.id}">${frame(x,x.art||LLE2.gallery)}</button>`).join("")}${off.map(x=>`<button class="cl2-work" ${llLockTag(x)}>${frame(x,LLSEAL,1)}</button>`).join("")}</div></div>`}
/* ---------- an opened item ---------- */
function llDetail(k,x,en){if(x.find&&k!=="cookbook"){let s=(LLSKIN3[k]||{bestiary:["#233d2c","#e9dfbf","Il Bestiario","#f1ead4"],laboratorium:["#145847","#e6f5ee","Il laboratorio","#f3f8f5"]}[k]),C=et(x.course);
  return`<div class="cl2-d cl2-d-find" style="background:${s[3]};color:#1f1a15"><div class="cl2-d-top" style="background:${s[0]};color:${s[1]}">${llBack(s[2],1)}<button class="cl2-en${en?" on":""}" data-a="en">EN</button></div><div class="cl2-d-body">${LLFinds.card(x.find,{en:!!en})}${C?`<span class="cl2-found">Trovato in: ${llEsc(C.titleIt)}</span>`:""}</div></div>`}
 if(LLX3[k])return llDetail3(k,x,en);let T=(it,e)=>en?e:it,found=c=>{let C=et(c);return C?`<span class="cl2-found">Trovato in: ${llEsc(C.titleIt)}</span>`:""},enb=`<button class="cl2-en${en?" on":""}" data-a="en">EN</button>`;
 if(k==="cookbook"){let r=x.r,ing=(r.ingredients||[]).map(g=>{let n=rs[g.id];return`<div class="cl2-ing"><b>${llEsc(en?g.qtyEn:g.qty)}</b><span>${llEsc(n?(en?n.en:n.it):g.id)}</span></div>`}).join(""),st=(r.steps||[]).map((s,i)=>`<div class="cl2-step"><span>${i+1}</span><p>${llEsc(en?s.en:s.it)}</p></div>`).join("");
  return`<div class="cl2-d cl2-d-cb"><div class="cl2-d-top cb">${llBack("Il Ricettario",1)}${enb}</div><div class="cl2-cb-hero"><span class="cl2-plate-big">${x.art}</span></div>
  <div class="cl2-d-sheet cb"><span class="cl2-kick red">RICETTA · ${llEsc((r.region||"").toUpperCase())}</span><h1>${llEsc(en?r.titleEn:r.title)}</h1><div class="cl2-meta"><span>${r.serves||4} ${en?"servings":"persone"}</span><span>·</span><span>${llEsc(r.time?(en?r.time.en:r.time.it):"")}</span></div>
  ${r.intro?`<div class="cl2-note">${llEsc(en?r.intro.en:r.intro.it)}</div>`:""}<span class="cl2-lab red">${en?"INGREDIENTS":"INGREDIENTI"}</span>${ing}<span class="cl2-lab red" style="margin-top:18px">${en?"METHOD":"PREPARAZIONE"}</span>${st}${found(x.course)}</div></div>`}
 let skin={atlas:["#17394a","#efe2c4","L'Atlante","#f3ead3","#2f6a7a"],bestiary:["#233d2c","#e9dfbf","Il Bestiario","#f1ead4","#4f6b3a"],timemachine:["#0b1a5c","#eef3ff","La macchina del tempo","#050a26","#5ad7ff"],planetarium:["#0d1430","#e6ecff","Il planetario","#070a1c","#9fb4ff"],laboratorium:["#145847","#e6f5ee","Il laboratorio","#f3f8f5","#2f8f6a"],herbarium:["#efe9d6","#1f1a15","L'erbario","#efe9d6","#5e7a3e"],gallery:["#6e1f24","#f6e7c6","La galleria","#fbf4e6","#8a2a2a"]}[k];
 let dark=k==="timemachine"||k==="planetarium";
 let art=k==="planetarium"&&x.id==="saturno"?LLA2.pl_saturno_big:x.art||LLE2[k];
 let kick={atlas:x.coord,bestiary:x.lat,timemachine:x.era,planetarium:"",laboratorium:x.sym?"ELEMENTO N. "+x.n:"",herbarium:x.lat,gallery:x.sub}[k]||"";
 return`<div class="cl2-d cl2-d-${k}${dark?" dark":""}" style="background:${skin[3]};color:${dark?"#eef3ff":"#1f1a15"}"><div class="cl2-d-top" style="background:${skin[0]};color:${skin[1]}">${llBack(skin[2],1)}${enb}<div class="cl2-d-artw"><span class="cl2-d-art ${k}">${art}</span></div></div>
 <div class="cl2-d-body">${k==="timemachine"?`<b class="cl2-year">${x.year}</b>`:""}<span class="cl2-kick" style="color:${skin[4]}">${llEsc(String(kick).toUpperCase())}</span><h1>${llEsc(x.name)}</h1><p>${llEsc(T(x.it,x.en))}</p>${found(x.course)}</div></div>`}
/* ---------- the locked sheet: the courses that unlock it ----------
   No course for it yet? Then it says LLSOONTXT. Courses with rewards are in COURSES in ll-finds.js */
var LLSOONTXT="placeholder";
function LLockSheet({kicker,title,sub,cid,more,streak,art,onClose}){let c=LLFinds.COURSES[cid]&&et(cid),q=c&&LLQ2[cid];return LLh("div",{className:"cl2-sheet-back",onClick:onClose},LLh("div",{className:"cl2-lsheet",role:"dialog","aria-label":title,onClick:x=>x.stopPropagation()},
 LLh("span",{className:"cl2-grab"}),
 LLh("div",{className:"cl2-ls-head"},LLh("span",{className:"cl2-ls-prev"},art),LLh("div",null,LLh("span",{className:"cl2-kick red"},kicker),LLh("b",null,title),LLh("span",null,sub)),LLh("button",{className:"icon-btn sm","aria-label":"Close",onClick:onClose},"✕")),
 !c&&!streak&&LLh("div",{className:"cl2-ls-ph"},LLSOONTXT),
 more&&more.length>1&&LLh("div",{className:"cl2-ls-set"},more.map(id=>LLh("span",{key:id,className:LLFinds.full(id)?"ok":""},LLh("b",null,LLFinds.full(id)?"✓":LLFinds.count(id)+"/"+LLFinds.COURSES[id].n),(et(id)||{}).titleIt))),
 c&&LLh("div",{className:"cl2-ls-card"},LLh("div",{className:"cl2-ls-photo"},(0,pi.jsx)(LCover,{c,className:"cl2-ls-img"}),LLh("span",{className:"cl2-ls-shade"}),LLh("span",{className:"cl2-ls-chip"},String(c.topicId||c.topic||"").toUpperCase()," · ",LLFinds.COURSES[cid].n," LESSONS"),LLh("span",{className:"cl2-ls-t"},LLh("b",null,c.titleIt),LLh("span",null,c.title))),
  q&&LLh("div",{className:"cl2-ls-q"},LLh("span",null,"?"),LLh("div",null,LLh("b",null,q[0]),LLh("span",null,q[1])))),
 c&&(0,pi.jsx)(LLink,{c,className:"cl2-ls-go",children:LLFinds.count(cid)?"Continue the course":"Find out: start the course"}),
 LLh("button",{className:"cl2-ls-later",onClick:onClose},"Maybe later")))}
/* ---------- a collection page (all sub-pages) ---------- */
/* the fox (or chosen animal) inside the time machine: wears the chosen look, sly face that winks */
function LTmFox(){let[w,setW]=(0,vn.useState)(!1);(0,vn.useEffect)(()=>{try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch{}let t2,t=setInterval(()=>{setW(!0);t2=setTimeout(()=>setW(!1),520)},5600);return()=>{clearInterval(t);clearTimeout(t2)}},[]);
 let{state:E}=oe(),am=llAniCur();am!=="fox"&&!llAniOpen(E,am)&&(am="fox");
 let lk=llLookWorn();lk&&!(LLLOOK[lk]&&llLookOpen(E,lk))&&(lk="");
 return LLh("span",{className:"cl2-tm4-fx",style:!lk&&am!=="fox"?{marginBottom:6}:void 0},lk?(0,pi.jsx)(LFoxLook,{look:lk,ani:am,expression:w?"wink":"sly",size:74}):(0,pi.jsx)(LAniHead,{ani:am,size:am==="fox"?68:62,expression:w?"wink":"sly"}))}
function LCollection2({k,e,onClose}){let pg=(0,vn.useRef)(null),[slot,setSlot]=(0,vn.useState)(null),[item,setItem]=(0,vn.useState)(null),[lock,setLock]=(0,vn.useState)(null),[en,setEn]=(0,vn.useState)(!1),[lv,setLv]=(0,vn.useState)(2),[,setTk]=(0,vn.useState)(0);llStateNow=e;
 let items=llColItems(k,e);
 let html=LLX3[k]?LLX3[k](items):k==="cookbook"?llPageCookbook(items):k==="atlas"?llPageAtlas(items):k==="bestiary"?llPageBestiary(items):k==="timemachine"?llPageTime(items):k==="planetarium"?llPagePlanet(items,lv):k==="laboratorium"?llPageLab(items):k==="herbarium"?llPageHerb(items):llPageGallery(items);
 let it=item&&items.find(x=>String(x.id)===item);
 let tap=ev=>{let t=ev.target.closest("[data-a]");if(!t)return;let a=t.getAttribute("data-a");if(a==="close")item?(setItem(null),setEn(!1)):onClose();else if(a==="en")setEn(v=>!v);else if(a==="zin")setLv(v=>Math.min(2,v+1));else if(a==="zout")setLv(v=>Math.max(0,v-1));else if(/^g[vwd]:/.test(a))llMark(a[1],a.slice(3)),setTk(v=>v+1);else if(a.startsWith("item:"))setItem(a.slice(5));else if(a.startsWith("lock:"))setLock(a.slice(5))};
 let lk=lock&&items.find(x=>String(x.id)===lock);
 (0,vn.useLayoutEffect)(()=>{let n=k==="timemachine"&&!it&&pg.current?pg.current.querySelector(".cl2-tm4-fox"):null;n!==slot&&setSlot(n)});
 return LLh("div",{className:"cl2-overlay cl2-"+k},
  it?LLh("div",{className:"cl2-page",onClick:tap,dangerouslySetInnerHTML:{__html:llDetail(k,it,en)}}):LLh("div",{className:"cl2-page",ref:pg,onClick:tap,dangerouslySetInnerHTML:{__html:html}}),
  slot&&!it&&(0,LI.createPortal)((0,pi.jsx)(LTmFox,{}),slot),
  lk&&(0,pi.jsx)(LLockSheet,{kicker:"LOCKED · "+((LLCOL2.concat(LLCOLIT).find(c=>c[0]===k)||[])[1]||"").toUpperCase(),title:lk.name,sub:lk.find?"Finish every lesson to open this course's chest.":llHasCourse(k,lk)?"Found somewhere in this course.":"Unlocked by:",cid:llHasCourse(k,lk)?lk.course:"",art:LLh("span",{className:"cl2-ls-seal",dangerouslySetInnerHTML:{__html:LLSEAL}}),onClose:()=>setLock(null)}))}
/* ---------- fox looks ---------- */
/* before the locks (Dec 2026) one archived course gave one look: write down once what a learner already has */
var LLLOOKC={"Jungle Explorer":"isole-evoluzione","Ranger":"architetti-animali","Pilot":"supervulcani","Pirate":"pirati","Wizard":"creature-fantasy","Knight":"universi","Astronaut":"elon-musk","Poet":"filosofia-greca","Royal":"toscana"};
LLFinds.keepLooks(()=>{let now=llStateNow,L=[];try{llStateNow=JSON.parse(localStorage.getItem("linguaviva:v1"))||{};L=Object.keys(LLLOOKC).filter(k=>llCFull(LLLOOKC[k]))}catch{}llStateNow=now;return L});
/* open looks first, then the looks of a set of courses (SETS in ll-finds.js), then the ones that wait for a set */
function llLookSorted(e){llStateNow=e;let open=LLLOOKS.filter(n=>llLookOpen(e,n)),lk=LLLOOKS.filter(n=>!llLookOpen(e,n));return open.concat(lk.filter(n=>LLFinds.SETS[n]),lk.filter(n=>!LLFinds.SETS[n]))}
var LLFLASK="<svg width=\"150\" height=\"150\" viewBox=\"0 0 150 150\" aria-hidden=\"true\" style=\"position: absolute; right: -6px; top: 34px\">\n    <defs><linearGradient id=\"lbL\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7cf2c8\"/><stop offset=\"1\" stop-color=\"#21b08a\"/></linearGradient></defs>\n    <path d=\"M60 22 H90 M66 22 V62 L34 118 Q28 130 42 130 H108 Q122 130 116 118 L84 62 V22\" fill=\"rgba(255,255,255,.08)\" stroke=\"#bfeedd\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <path d=\"M50 92 H100 L114 118 Q118 126 108 126 H42 Q32 126 36 118Z\" fill=\"url(#lbL)\" opacity=\".9\"/>\n    <g fill=\"#e9fff7\" opacity=\".9\"><circle cx=\"62\" cy=\"108\" r=\"4\"/><circle cx=\"80\" cy=\"100\" r=\"3\"/><circle cx=\"92\" cy=\"114\" r=\"5\"/><circle cx=\"74\" cy=\"78\" r=\"3\"/><circle cx=\"80\" cy=\"60\" r=\"2.4\"/><circle cx=\"72\" cy=\"44\" r=\"2\"/></g>\n  </svg>";
/* ===== LinguaLecta: Museum, Hall of Fame and the Italian collections (20 Dec 2026).
   Museum (was "Objects") is the first collection; Hall of Fame = busts of remarkable people.
   "Italian Collections" row replaces the Objects row. Every item belongs to a course; found = that course
   started (Ice Age items: the right lesson done). Items with no course yet say "coming soon". ===== */
var LLCOLIT=[["wonders","Wonders of Italy","Le meraviglie d'Italia","#b0452c"],["italianway","The Italian Way","All'italiana","#c27a1d"],["madeinitaly","Made in Italy","Made in Italy","#1f5f8a"],["travelguide","Travel Guide","La guida di viaggio","#2f6b3f"],["wild","Wild Italy","L'Italia selvaggia","#3f7a5a"],["pantry","Italian Pantry","La dispensa","#9a5b2a"],["calendar","Italian Calendar","Il calendario","#7a3fa0"],["bucketlist","Italian Bucket List","Da fare in Italia","#c4452f"],["bookshelf","Italian Bookshelf","La libreria","#5a4636"]];
LLCOL2.unshift(["museum","Museum","Il museo","#8a5a2b"],["halloffame","Hall of Fame","I grandi","#6b5b4a"]);
var LLITMAP="<path d=\"m1291.1 366.79c-0.2-0.24-0.3-0.48-0.5-0.72 0.8-0.09 0.9 0.15 0.5 0.72\"/><path d=\"m1253.6 294.65c1-1.07 3.6-0.17 3.5-2.4 0-0.9-0.7-1.3-1.3-1.92-0.3-0.32-0.6-0.69-0.9-1.04 0.8-0.48 1.7-1.55 1.2-2.13 0.9 0.24 1.9 1.12 2.8 0.78 1.3-0.42 1.8-0.22 3-0.13 0.7 0.06 1.7-0.87 2-1.46 0.3-0.46 0.3-0.86 0-1.28 0.8-0.22 1.4-0.87 1.9-1.51 0.9 0.55 0.6 1.27 1.1 2.05 0.4 0.75 1.1 0.95 1.8 1.57 0.2 0.24 0.3 0.95 1.2 1.53 0.3 0.19 0.2-1.85 0.9-2.48 0.7-0.7 1-1.16 1.1-2.31 0.1-1.96 0.8-0.57 1.2-0.11 0.7 0.78 1 0.9 1.9 0.58 1.5-0.52 1.5 0.59 2.6 1.11 0.1-0.66 0.6-1.32-0.2-1.7-0.8-0.35 0.2-1.69 0.7-1.79 0.5-0.09 1 0.61 1.4 0.73 1 0.27 0.1-1.32 0.2-1.64 0.2-0.62 0.3-0.83 0.4-1.12 0.6 0.07 2.2 0.55 2.5 0.74 1 0.48 1.6-0.77 2.2-1.28 0.7-0.66 1.9-0.48 2.8-0.42 1.5 0.08 2.9-1.01 4.3-0.72-1.6 0.94 1.6 3.4 2.5 3.68 2.7 0.85 4.5-0.01 7.2 0.77-0.1 1-1.2 1.69-1.7 2.32 0.6 0.34 1.2 0.71 1.9 0.87-0.6 0.67-1.5 1.65-0.2 2.01-0.8 0.96 0.4 1.32 0.8 1.4 1 0.19 1.2 1.76-0.2 1.48 1-2.08-1.7-0.91-2.2-0.72-0.3-1.43-2-0.13-2.5 0.19-0.6 0.35-1.1 0.67-1.7 0.97-0.4 0.19-3.7 1.26-1.7 0.21-0.5 0.11-1.2 0.04-1.7 0.43-0.3 0.28-0.2 1.43-0.8 1.3 0 0.33 1.2 2.04 1.4 2.07 1.8 0.5 0.6 3.16-0.4 1.96-2.1 3.68 2.6 7.19 5.1 8.8 1.2 0.79 3.2 1.34 4.1 2.58 1.2 1.8 1.9 4.17 2.7 6.22 0.9 2.64 4.4 5.34 6.8 6.47 1.9 0.84 2.8 1.1 4.9 0.83 0.7-0.1 4.1-0.59 3.7 1.15-0.2 0.83-2.6 1.6-1.7 2.61 0.9 1.1 3.4 1.72 4.7 2.18 2 0.72 3.8 1.44 5.5 2.79 1.7 1.38 3.9 1.79 5.6 3.32 1.1 1.02 2.6 2.1 2.3 3.8 0 0.39-0.1 2.14-0.7 2.2-0.8 0.07-1.8-0.4-2.2-1.09-0.9-1.5-0.8-3.25-3.1-3.02-1.9 0.19-2.2-1.01-2.5-1.69-1.9 0.33-2.3 0.31-3.5 2.1-0.8 1.11-1.3 2.5-1.6 3.82-0.3 1.51 1.6 1.87 2.6 2.35 1.7 0.77 2 1.96 2.2 3.65 0.2 2.85-4.7 0.8-4.2 4.24 0.2 1.68-0.3 1.81-1.3 2.96-0.9 0.97-1.6 2.16-2.7 2.95-1 0.75-1.9 0.33-2.4-0.76-0.8-1.66 1.6-2.42 1.7-3.93 0.1-0.51-0.2-1.13 0.2-1.59 0.6-0.76 1.7-0.19 2-1.18 0.3-0.85-0.8-1.82-1-2.6-0.3-1.22-0.4-2.29-1.1-3.4-0.7-1.33-0.9-3.32-1.9-4.44-0.6-0.67-1.1-0.51-1.6-0.02-0.8 0.58-1.5-0.61-1.9-0.98-0.6-0.42-1.4-0.31-1.6-1.15-0.1-0.69 0.4-0.9 0-1.75-0.8-1.84-2.9-1.88-4.4-0.92 0.8-1.18 0.5-2.28-1.1-2.12-1.2 0.12-1.8-1.64-2.3-2.46-0.7-1.47-1.6-0.62-2.9-0.98-0.6-0.2-1.3-0.51-2-0.34-1.5 0.35-0.5 0.16-1.6-0.69-1-0.84-2.3-1.07-3.3-1.99-1.1-1.02-1.8-2.54-3-3.41-1.1-0.75-1.5-0.56-2.3-1.73-0.7-1.23-2.6-2.67-4.1-1.76 0.8-1.41-2.6-5.04-3.8-4.86 0.1-0.02-1.9-5.76-2-6.13-0.7-3.37-3-3-5.4-4.63-2.5-1.69-5.7-2.61-7.8 0.12-0.8 0.96-1.4 2.08-2.5 2.68-0.4 0.22-4 1.37-3.8 0.44 0.2-0.68 2.9-3.68-0.3-2.54-1.9 0.68-5.6-2.35-3.2-4.32 0.9-0.7 0.7-1.29-0.3-1.8-1.7-0.84-2.1-2.12-1.9-2.21\"/><path d=\"m1265.5 335.04c-0.3-0.58-0.8-0.94-1.1-1.44-0.6-0.94-0.1-1.81-0.3-2.81 1.9 2.15 4.4-0.42 5.8-1.7 0.6-0.47 1.3-1.27 2.1-0.77 0.5 0.32 0.9 1.18 1.6 0.82-0.2 0.55 0 0.9 0.6 0.93-0.2 0.2-0.5 0.39-0.7 0.58 1.5-0.06 2.1 3.36 1.8 4.39-0.3 0.89-1.6 1.37-0.8 2.42 0.8 1.04 0 3.68 0 4.93-0.1 0.94 0 2.88-0.9 3.47-0.9 0.55-2.3-0.54-3.3-0.45-0.5 0.76-0.3 2.88-1.8 2.63-1.4-0.24-1.5 0.14-2.2-1.26-0.1 0.24-0.3 0.48-0.5 0.72-0.3-0.21-0.5-0.45-0.6-0.72 1.2-0.25 0.5-1.04 0.4-2.11 0-1.32 0.1-2.63 0.2-3.94 0.3 0.19 0.5 0.38 0.8 0.57-0.1-0.45 0.1-0.93 0-1.38-0.1-0.49-0.9-0.31-1-0.9-0.1-0.52 0.6-1.22 0.6-1.83 0-0.79-0.9-1.41-0.7-2.15\"/><path d=\"m1279.7 315.46c-0.7-0.44-1.5-0.06-2.2-0.58 0.7-0.34 1.6-0.26 2.2-0.79 0.1 0.45 0.1 0.91 0 1.37\"/><path d=\"m1297.1 359.59c-0.9-0.03-2.2-0.3-2.7-1.07-1.2-1.67 1.2-2.92 1.7-3.97 1.1 1.57 1.8 0.67 3.1-0.02 1.9-1.05 3.2 1.86 5.4 1.4 1.2-0.27 2.5-0.06 3.7-0.28 1.2-0.21 2.3-1.39 3.4-1.39 1 0.01 1.2 0.75 2.2 0.08 0.6-0.44 2.3-1.22 3-0.8-0.9 1.15-1.8 2.51-2.4 3.86-0.4 0.95-1.6 2.83-1.4 3.86 0.3 0.89 1.9 2.22 1.4 3.23-0.4 0.86-1.6 1.5-1 2.59-1.1 0.27-2.5 0.15-3.6-0.19-1.6-0.48-1.5-2.32-3-2.93-1.6-0.66-3.3-0.75-4.8-1.61-1.6-0.88-3.1-2.71-5-2.76\"/>",LLITCTX="<path d=\"m1188.5 276.43c-0.3-0.34-0.6-0.63-1-0.86 0.1 0.56 0.4 0.96 1 0.86\"/><path d=\"m1194.7 279.67c-0.2-0.46-0.2-0.63-0.8-0.5 0.3 0.16 0.6 0.33 0.8 0.5\"/><path d=\"m1200.2 286.01c-0.3-0.58-1-0.45-1.5-0.36 0.5 0.01 1 0.13 1.5 0.36\"/><path d=\"m1200.5 288.96c0.5-0.71-0.1-1.91-1-1.44 0.4 0.4 0.8 0.88 1 1.44\"/><path d=\"m1178 270.09c0.8-0.42 1.9-0.68 2.9-0.5 0.4-1.51-1.7-0.47-2.1-1.51 0.9-0.31 2-0.2 3-0.15-0.8-0.13-1.8 0.14-1.3-0.79-0.5-0.03-2.5 1.08-2.7 0.11-0.4-1.33 1.7-2.13 2.6-2.32 1.3-0.25 2.5-0.36 3.8-0.32 1.9 0.05 3.1-1.75 5.1-1.5-0.2 0.66 2.3 2.99 3 2.71 0.4-0.23 0.9-0.49 1.3-0.78 0.9-0.52 0.9 0.16 1.7 0.31 0.7 0.14 1.3-0.47 1.4 0.78 0.5-0.34-0.3-0.76 0.2-1.32 0.4-0.58 0.6 0.3 1 0.39 0.9 0.24 2 0 2.9-0.15-1.9-0.55-1.2-3.22-1.1-4.6 0.1-0.68-0.9-1.36-1.3-1.83-0.6-0.81 0-2.05-0.9-2.71 0.7 0.11 1.3 0.43 1.9 0.57 0.7 0.15 1.6-0.55 2.2-0.24 1 0.49-0.2 1.96 1.2 2.73 0.3 0.22 1-0.18 1.4-0.18 1.2-0.01 2.3 0.38 3.5 0.6 1.1 0.21 2 0.18 3-0.39 0.9-0.51 2.2-0.5 3-1.07-0.7 0.25-1.8 0.38-2.4 0.02-1.3-0.73 1.7-2.53 2.1-2.75 1.6-0.69 3.3-0.61 4.9-1.24 0.9-0.36 2.2-2.45 3.3-1.87-1-0.64-0.4-5.06 0.4-5.89 0.8-0.81 5-2.29 6-1.39 0.6 0.46-0.5 2.21 1.1 2.6 1.6 0.4 1.2 0.04 2.4 0.38 1.1 0.33 0.7 1.16 1.6 1.56 1.1 0.53 2.2-0.09 2 1.59 0.7-0.42 1.8-0.32 2.5-0.09 1.3 0.45 0.7 2.04 0.5 2.97 0.8 0.14 1.8 0.41 2.7 0.07 0.8-0.34 1-1.31 1.9-1.65 0.1 0.53-0.2 2.93 0.6 2.95 1 0.04 3.2 1.46 3.5 2.48-0.1-0.29 4.1 0.38 4.3 0.4 1 0.09 1.8-0.12 2.6 0.71 0.6 0.66 1.1 1.7 2 1.95 0.2-0.1 0.4-0.24 0.5-0.44 0.3-0.32 0.5 0.11 0.8 0.15 0.2 0.07 0.2 0.2 0.2 0.38-0.1 0.39 0.8 0.18 1 0.19 1 0.09 1.6-0.54 2.5 0.18 1 0.77 3.1 0.91 4.4 1.13-1.6 1.36-3 2.86-3.5 4.89-0.2 0.98-0.8 1.89-1 2.88-0.1 0.65 0.1 0.92-0.1 1.75-0.3 1.01 0.4 1.85-0.3 2.48-0.5 0.53-1 1.03-1.8 0.96-0.7-0.07-0.8-1.13-1.7-0.65-0.6 0.35-0.7 1.46 0.4 1.3-0.8 0.82-1.5 1.8-2.4 2.52-0.5 0.35-1.1 0.73-1.6 1.12-0.4 0.39-0.4 1.16-0.8 1.61-0.6 0.78-1.8 1.14-2 2.23 0.2 0.38 0.2 0.76 0.3 1.15-0.1 0.71-0.8 0.97-1.1 1.59 1.2-0.15 1.6-0.56 2-1.69 0.3-1.12 2.3-1.03 3.2-0.8 1 0.28 0.3 1.93 1 2.73 1.3 1.39 0.5 1.91-0.6 2.86 0.6 0.85 2.8 2.44 2.2 3.7-0.4 0.84-3.6 2-3.5 2.14 0 0.99 1.9 1.84 2.6 2.41 0.9 0.82-1.3 2.28-1 3.36 0.4 1.32 2.9 2.81 4.2 2.28 1.7-0.67 1.5 0.3 0.8 1.42-1.5 2.68-4.4 4.03-7 5.78 0.2 0.25 0.3 0.49 0.5 0.72-1 0.14-1.8 0.64-2.7 0.96-1 0.34-1.6-0.2-2.5-0.13-1.4 0.11-2.3-1.05-3.9-0.9 0.6-1.73-2.2-0.4-2.3-1.41 0.2-0.31 0.5-0.39 0.9-0.25 0-0.56-0.4-0.88-0.9-0.86 0.4 0.73 0 0.84-0.6 0.87-1.1 0.06-1.2-0.01-1.5-1.3 0.4 2.58-0.3 0.93-2 0.93-0.9 0-1.7-0.61-2.7-0.65-1.1-0.06-2.4 1.25-3.4 1.72-0.8 0.36-3.6 1.41-3.5 2.5 0 0.35-0.1 0.69-0.3 0.99-0.4 0.4-0.4 0.76 0.1 1.07 0.4 1.25 0.2 1.88 0.9 3.09-0.7 0.19-1.3-0.15-2-0.11s-1 0.6-1.7 0.78c-1.5 0.41-2.4-1.16-3.9-0.1-0.1 0.07-2.1-0.88-2.3-1.04-0.6-0.42 0.7-0.37-0.2-0.98-0.5-0.35-1.5-0.5-1.9 0.08-0.2-1.29-1.7-0.75-2.4-1.36-1.1-0.85-3.3-1.39-3 0.64-1.1-0.17-2.5-0.48-3.7-0.25-0.7 0.12-1.1 0.31-1.7-0.21-1-0.91-0.9-0.54-2-0.55-1-0.01-5.9-3.26-6.5-1.94-0.9-0.39-0.2-1.07-0.2-1.72 0.1-0.78-2.2-0.43-2.6-1.02 2.8-1.06 3.1-5.02 3.6-7.6 0.2-1.01 0.4-2.61 1.2-3.33 1.2-1.05-0.4-1.2-0.5-0.01-0.2-2.44 0.3-5.42 1.4-7.64 1 0.57 2 1.25 2.4 2.38 0.1 0.5 0.2 1.01 0.3 1.51 0.2 0.64 0.9 0.73 0.9 1.51 0.2-1-0.8-1.78-0.9-2.73-0.1-1.47-0.6-2.46-1.9-3.17-0.6-0.3-1.2-0.71-1.6-1.15-0.8-0.71 1.2-0.35 1.5 0-0.9-0.44-0.9-4.29-0.4-5.04-1.2 0.83-4-0.81-4.5-1.92-0.5-0.97-1.6-1.48-1.8-2.63-0.2-1.04 1.7-2.18-0.7-2.29 0.2-0.33 0.3-0.94 0.7-1.19 0.9-0.64 1.7 0.43 2.6 0.54-1.5-1.01-2.2-0.67-3.7-0.46-0.9 0.1-2.4-1.08-0.9-1.27-0.4-0.4-0.3-0.67 0.5-0.79-1.2-0.28-2.8 0.64-3.7-0.36 0.5 0 1-0.12 1.4-0.36-0.9-0.6-2.5-0.36-2.8 0.87 0-0.8-0.9-1.55 0-2.23-0.4 0.87-2 0.81-1-0.29-2 1.73-4.6-2.21-6.7-0.07-0.8-1.12-1.5-1.81-2.8-2.1\"/><path d=\"m1267.2 318.12c0.4-0.42 0.5-1.26 1-1.54 1.1-0.55 2.4-0.69 3.4-1.38 0.9-0.62 0.3-2.37 1.5-2.27 0.2 2.2 1.2 5.36 0.7 7.49-0.5 2.24-1.6 4.39-2.6 6.48-0.4-0.59-3.9-1.88-2-2.66-0.5-0.12-1-0.32-1.5-0.58 0.5-0.31 0.9-0.83 0.8-1.44-1 0.24-1.1-0.89-0.5-1.44-0.9-0.21-1.4-1.34-0.3-1.58-0.2-0.33-0.4-0.69-0.5-1.08\"/><path d=\"m1249.5 286.15c0.3-0.44 0.5-0.86 0.8-1.27 0.3-0.65-0.2-1.17 0-1.77 0.4-0.91 1.9-1.62 2-1.91 0.2-1.17 0.8-1.91 2.4-2.85 0.9-0.51 1.5-1.58 2.4-2.42-1.7 0.19-0.7-2.34 0.6-1.14 1.5 1.29 2.1-0.83 3.5-1.02-0.7 0.84 2.9 0.19 3.6 0.23 1.3 0.06 2.3 0.11 2.6-0.72-1 0.37-1.2-0.56-0.3-0.87 0.4-0.12 0.7 0.01 1.3 0.24 0.9 0.37 2.1 0.39 2.3 0.46 1.1 0.42 2.5 0.58 3.4 1.37 1.2 1.04-0.5 2.74-0.7 3.89 2.3-0.28 2.4 1.38 4.3 1.74 0.8 0.16 1.1-1.37 2-1.12 1.1 0.29 0.2 1.45 0.1 1.99-0.1 0.41 0.8 1.7-0.1 1.73-0.7 0.02-1.2-1.18-1.8-0.62-0.2 0.2-1 1.38-0.5 1.63 1 0.44 0.4 0.77 0.3 1.71-1-0.38-1-1.39-2.2-1.15-1.1 0.23-1.3 0.47-2.2-0.43-0.1-0.09-1.1-1.85-1.3-0.41-0.1 1.31-0.1 1.63-1 2.62-1.2 1.27-0.2 4.24-2.1 1.4-0.4-0.63-0.9-0.94-1.5-1.38-0.9-0.68-0.6-1.97-1.5-2.6-0.5 0.65-1.1 1.3-1.9 1.52 0.9 1.04-1.1 2.89-2.2 2.78-2.1-0.19-3.8 1.14-5.4-0.55-0.6-0.6-1.4-1.22-1.2-2.16 0.3-1.31-0.8-1.63-1.9-1.51-1.9 0.19-1.5 2.53-3.8 2.59\"/><path d=\"m1273.8 276.57c0.7-1.23 0.5-0.88 0.2-2-0.1-0.39 5.4-0.22 4.1 2 1.6-0.04 1.6-1.51 2-2.66 0.6 0.59 2.2 0.6 3 0.52-0.7 0.35 1.2 0.95 1.5 0.87 0.4 0.23 1.2-0.44 1.9-0.67 1.3-0.82 3.6-1.42 5.1-0.92 0-0.27 0-0.55-0.1-0.81 0.8 0.1 2.1 0.74 2.8 0.38 1.6-0.76 1.4 1.02 2.4 1.39 0.8 0.3 1.2-1.65 0.5-1.75-0.9-0.12-0.4-1.15-0.5-1.61-0.1-0.62-0.7-0.8-0.9-1.36-0.7-1.42 3-1.9 3.7-2.4 0.6-0.42 0.1-2.28 1.3-1.83 1.6 0.6 0.7-1.04 1-2.48 1.2 0.3 2.5 2.1 3.8 2.27 2.3-0.59 2.5-0.03 2.7 0.05 0.1-0.7 0.4-1.38 1.1-1.6 0.9-0.29 0.8-0.92 0.9-2.07 1.5-0.13 3.3 0.56 4.7 1.02 0.4-0.25 2.7 1.54 4.4 1.13 1.3-0.31 3.9-0.45 4.1 1.12 0 0.19 0.1 0.95 0.2 1.62 0.2 0.74 0.1 1.81 0.4 2.35 0.6 0.75 1.3 0.88 1.2 1.36 0 0.47-0.9 1.29-1.2 2.22-0.7 1.76-1.5-0.48-3.2 0.18-0.7 0.29 2.6 0.97 0.7 1.97-1.6 0.78-1.2 2.84-0.7 4.02-1.1-0.24-3.9 1.42-3 2.88-1.6-0.99-2.3 0.14-3.8 0.28-1.1 0.1-1.8-0.41-2.8-0.21-0.8 0.16-2.5 1.75-3.1 2.06-1.1 0.59-4-0.75-5.1-0.91-2.9-0.42-5.5-0.07-8.5-1-0.9-0.29-4.3-2.71-2.6-3.75-1-0.21-1.8 0.51-2.7 0.65-1.4 0.19-2.6 0.01-4 0.4-0.8 0.23-1.4 1.71-2.3 1.47-0.8-0.25-1.6-0.45-2.5-0.67-0.7-0.17-0.3-1-0.8-1.08-0.5-0.09-0.9 0.44-1.2 0.84-0.6 0.75-2.4-0.31-2.9-0.83-0.5-0.56-1.3-0.65-1.6-0.65 0.3-0.66 0.2-1.26-0.2-1.79\"/><path d=\"m1301 287.58c-0.1-0.62 0.5-1.37 0.9-1.72-0.7-0.15-1.3-0.53-1.9-0.86 1.5-1.65 0.8-2.65 2.7-2.2 0.7 0.17 4.9 1.64 5.5 1.11 1.2-1.06 2.2-2.23 3.9-2.12 1 0.06 2.1 0.51 2.9-0.02 0.9-0.53 2-0.58 2.9-0.01-0.8-0.97 0.4-2.49 1.4-1.65 0.8 0.65 1.8 2.28 2.5 3.16-0.9-0.12-3.5-0.8-2.1 0.86-0.8-0.03-1.2-0.56-1.6 0.37-0.1 0.52-2.1 0.99-2.7 1.34-0.5 0.28 0.4 1.65 0.3 2.24 0 0.92-2.2 0.99-3 1.74 0.3 0.12 0.6 0.42 1 0.5-0.7 0.14-0.2 2.44-1.4 1.65-1.5-0.91-2.8-0.49-4.2-1.79-0.4 1.1-2 2.05-3.2 1.5-0.5-0.22-0.5-0.23-0.9 0.16-0.6 0.59-1.9 0.08-2.6-0.08 0.8-0.66 2.3-0.91 1.8-1.94-0.5-0.81-2.6-0.6-1.5-1.94\"/><path d=\"m1301.3 291.84c0.5 0.12 1 0.24 1.5 0.35 0.7 0.14 1.2-0.48 1.5-0.6 0.2-0.06 1.6 1.33 3.7-1.35 1.3 1.28 2.4 0.81 3.8 1.6 1.9 1.03 1-1.24 1.8-1.44-0.4-0.08-0.7-0.39-1-0.5 2.8-2.05 3.5 0.11 2.5-3.79-0.2-0.49 2.3-0.94 2.7-1.33 0.7-0.6 0-0.39 0.7-0.82 0-0.01 1 0.24 1.1 0.25-1.9-2.17 1.7-1.3 2.4-0.59 0.5 0.51 3.2 2.14 3.6 2.63 1.4 1.63 3.5 2.42 5.8 3.16 5.4 0.3 3-1.11 5.3-1.44 0-0.52 0.4 0.58 0.7 1.23 0.5 0.94 0.1 2.15 1.4 2.21-2.2 1.59 2.8 2.5 2.3 2.83l-2.3 0.55c0.8 1.19-0.2 3.15-1.7 1.98-1-1.77-0.9-0.84-1.4-1.32-1-0.34-1.8-0.54-2.8-0.29-1 0.27-0.9-0.52-1.9 0.03-0.8 0.41-1.3-0.01-2-0.18-1.7-0.04-3.2-0.58-4.8-1.04-1.1 0.11 0.5 0.6-1.3 0.11-1.4-0.36-1.5-0.02-1.9 0.8-1 1.77-1.1 0.99-2.8-0.26-2.2-1.62-1.9 1.34-1.8 2.44 0.1 0.69-0.1 0.81 0.6 1.12 0.6 0.27 1.7 0.94 2.1 1.56 1 1.29 0 3.09 2 4.25 1.9 1.11 3 2.96 4.7 4.27 1.4 1.06 2.1 2.37 3.3 3.44 1.5 1.29 0.7 2.77-0.9 0.82-1.8-2.02-6.1-4.97-8.9-3.93-0.7 0.27-1.1-0.01-1.5-0.62-0.6-0.76-0.3-0.96-1.4-1.51-1.6-0.79-3.8-2.6-4.4-4.32 1-0.18 1.9-0.03 2.9 0.14-1.3-0.95-2.9-1.66-3.8-3.06-0.8-1.17-0.3-2.66-1-3.82-0.7-1.02-2.1-1.99-3.3-2.3-0.8-0.24-1.6 2.22-1.4 2.85-0.4-0.16-0.5-0.05-0.8-0.36-0.1 0.82-0.3 1.7-1 2.3-0.5-0.39-2.1-2.44-1.3-3.1-0.9 0.21-1.4-2.28-1.6-3.02 0.2 0.02 0.4 0.05 0.6 0.07\"/><path d=\"m1306.7 295.94c-0.4-0.43-0.6-0.94-0.4-1.51 0.8 1.37 1 2.96 1.4 4.47-0.9-0.15-1.8-2.25-1-2.96\"/><path d=\"m1307.9 300.41c-0.4-0.5-0.8-0.98-1.2-1.44 0.5 0.37 0.9 0.86 1.2 1.44\"/><path d=\"m1308.5 295.94c-0.6-0.06-1.8-1.39-0.7-1.72 0.8-0.24 1.3 1.44 1.9 1.72-0.4 0.4-0.8 0.4-1.2 0\"/><path d=\"m1309 297.38c0.3 0.15 0.5 0.29 0.8 0.44-0.7 0.3-0.9 0.16-0.8-0.44\"/><path d=\"m1310.5 302.78c-0.3-0.19-0.5-0.38-0.7-0.57 0.3 0.1 0.5 0.29 0.7 0.57\"/><path d=\"m1311.2 300.7c-0.7-0.68-1.4-1.37-1.9-2.24 0.9 1.22 2.5 1.67 3.3 2.88-0.7 0.54-1.1-0.11-1.4-0.64\"/><path d=\"m1311.3 304.08c-0.3-0.22-0.5-0.43-0.7-0.65 0.9 0.07 1.1 1.17 1.8 1.59-0.5-0.12-0.9-0.43-1.1-0.94\"/><path d=\"m1312.9 304.3c-0.2-0.17-0.5-0.34-0.7-0.51 0.4 0.01 0.6 0.18 0.7 0.51\"/><path d=\"m1312.9 305.52c0.6 0.31 1.1 0.7 1.5 1.15-0.5-0.26-1.1-0.61-1.5-1.15\"/><path d=\"m1315.7 307.25c0.2 0.12 0.5 0.24 0.8 0.36-0.3-0.09-0.6-0.21-0.8-0.36\"/><path d=\"m1319.8 308.69c0.2-0.03 0.4-0.05 0.7-0.07-0.2 0.09-0.5 0.12-0.7 0.07\"/><path d=\"m1320.9 310.2c-0.2-0.12-0.5-0.24-0.7-0.36 0.3 0 0.5 0.12 0.7 0.36\"/><path d=\"m1323.1 310.78c-0.8-0.01-1.7-0.19-1.8-1.08 1-0.04 2 0.1 2.9 0.43-0.3 0.36-0.7 0.58-1.1 0.65\"/><path d=\"m1324.4 313.87c-0.4-0.11-1-0.19-1.5-0.21 0.9-0.78 2.8-0.65 3.8-0.08-0.8 0.24-1.6-0.16-2.3 0.29\"/><path d=\"m1325.7 312c-1.4 0.05-2.9-0.08-4.4-0.5 1.7-0.56 3.5 0.34 5.2 0.28-0.3 0.08-0.5 0.15-0.8 0.22\"/><path d=\"m1329.9 313.94c0.8-0.65 1.7 0.34 2.7 1.24 1.3 1.13 4.1 1.36 3.2 2.44-1.1-0.16-3.1-1.8-4-2.53-0.8-0.64-1.9-0.54-2.8-0.86-1-0.34-1.8-1.23-3-1.08 1.2-0.9 3.5 0.5 4.4 1.23-0.1-0.15-0.3-0.29-0.5-0.44\"/><path d=\"m1330.6 315.6c-0.8-0.25-1.5-0.35-2.3-0.5 0.8-0.17 1.6 0.11 2.3 0.5\"/><path d=\"m1293.2 306.46l0.5-0.69 0.7 0.54-0.6 0.59-0.6-0.44\"/><path d=\"m1294.4 311.71c7.8 0 7.8-12.03 0-12.03-7.7 0-7.7 12.03 0 12.03\"/><path d=\"m1294.5 323.71l-0.1 0.03-0.1-0.04 0.1-0.08 0.1-0.02\"/><path d=\"m1309.4 374.85c-0.8-0.08-1.6-0.82-1.2-1.65 0.6 0.34 2 0.77 1.2 1.65\"/><path d=\"m1310 381.24c7.7 0 7.7-12.02 0-12.02s-7.7 12.02 0 12.02\"/><path d=\"m1259 389.9c0.1-0.85 0.9-1.17 1.5-1.64 1-0.73 1.1-1.38 2.1-2.19 0.9-0.64 1.5-1.84 1.9-2.91 0.6-2.14 0.4-3.81 0.5-5.86 0.1-1.29-0.7-2.42-0.5-3.71 0.2-1.48 1.8-4.28-0.6-4.78 0.9-0.98 2.3-1.49 2.9-2.65 0.3-0.43 0.1-1.16 0.7-1.33 0.6-0.19 1 0 1.6-0.55 1.1-1.18 2.2-1.71 3.8-2.15 0.7-0.21 1.7-0.76 2.5-0.45 0.9 0.37 0 0.81 0.1 1.51 0.8 0 1-0.38 0.5-1.01 1.4 0.31 1.8 0.09 2.4 1.37 0.2 0.56-0.5 0.61 0.2 1.15 0.6 0.41 0.7 1.12 0.2 1.58 0-0.04 0.6 0.67 1.2 0.41 0.9-0.34 1.6-1.02 2.2-1.6 0.3-0.22 1.2-1.21 1.7-1.02 1 0.47 0.9 1.49 0.4 2.33-0.9 1.63-4 3.18-4.1 5.03 0 1.39 0.8 3.06 2 3.73 1.9 1.02 1.9 1.07 2.3 3.25 0.6 2.73-1.3 5.58-3.4 7.24-2.1 1.65-5.3 2.58-3.3 5.79 0.5 0.7 1.1 1.37 1.9 1.72 0.8 0.39 1.2-0.15 2-0.04 0.3 0.04 0.4 1.32 0.6 1.59 0.4 0.66 1.5-1.28 2.1-1.07 0.8 0.3 0.2 0.96 0.5 1.51 0.3 0.77 1.5 1.47 0.3 1.59 0.6 0.69 2-0.07 2.6 0.72 0.5 0.66-0.3 3.24-0.1 4.21 0.2 1.45 1.3 2.07-0.3 3.02-1.6 0.94-4.8 1.99-5.7 3.28-0.5 0.43-0.4 1.66-1.1 1.96-1.6 0.64-3.1 1.17-2.5 3.59 0.5 1.94 1.3 3.46 0.1 5.36-1.3 2.21-2.4 3.06-4.7 4.07-0.6-3.62-1.6-7.1-2.3-10.67-0.7-3.71-1.1-5.84-4.2-7.58-1.5-0.81-2.1-1.79-2.5-3.41-0.3-1.42-1-2.43-2.3-3.19-0.6-0.38-1.2-0.69-1.7-1.37-0.4-0.7-0.3-1.64-0.7-2.35-0.9-1.46-1.4-3.02-0.8-4.48\"/><path d=\"m1316.4 295.22c-0.1-2.34 1.9-0.68 2.8 0.06 1 0.79 1.6 0.12 2-0.89 0.4-0.96 1.9-0.31 2.6-0.18 0.1-0.94 4 0.65 4.9 0.65 0.6 0 1.8 0.63 2.3 0.28 1.1-0.81 0.8 0.16 1.9-0.06 1.2-0.28 2.3 0.03 3.5 0.5 1 0.4 0.3 1.35 1.6 1.41 0.8 0.05 1.9-0.8 2.5-0.45 1.2 0.55 0.2 2.07-0.2 2.69-1.5 2.04 0.1 2.73 1.6 3.87 2.6 1.95-0.7 0.98-1.1 1.53 0 0.07 1.8 2.33 1.8 2.89 0 0.48-3.4 1.14-4 0.95-0.2 0.91 1 1.27 0.6 2.23-0.6-1.84-3.3 0.49-2.4 2.02-2.8-0.63 0.8 3.94-1 3.91-1.1-0.02-3-1.37-3.9-2.05-0.4-0.36-0.5-0.79-1.1-0.87s-0.8 0.49-1.4-0.35c1.9-0.02-1.6-3.01-2-3.42-1.7-2.1-2.9-2.81-4.5-4.53-0.7-0.89-1.8-1.35-2.6-2.19-0.9-0.98-0.3-2.56-1.2-3.66-0.7-0.83-1.6-1.04-2.4-1.63-0.4-0.29-0.2-2.07-0.3-2.71\"/><path d=\"m1335.7 316.61c1.9-0.31-1.9-4.53 1.1-3.89-0.9-1.52 1.8-3.86 2.4-2.02 0.4-0.96-0.8-1.32-0.6-2.23 1.2 0.4 1.5 1.12 2.5 2 1.4 1.19 1.8 1.73 3.4 2.55 0.7 0.32 2.5 0.11 2.9 0.8 0.6 1.06-0.9 0.98-1.1 1.11-0.5 0.41 1.3 1.5 0.4 1.96-0.6 0.31-1.3 0.71-1.9-0.03-0.2-0.4-0.4-1.24-1.1-0.52-1.6 1.83-2.1 3.87-1.4 6.24-1.1-0.66-2.4-1.86-3.1-2.94-0.3-0.33-2.3-2.01-2.7-1.95 0.7-0.32 0.6-0.26 1.4 0.14 0-1.22-2.5 0.82-2.2-1.22\"/><path d=\"m1342.3 333.09c0.3-0.66 0.7-1.45 0.4-2.23 1.1 0.17 0.5-2.25 0.7-3.03 0.2-0.61-0.7-0.64-0.4-1.41 0.3-0.58 0.5-1.18 0.6-1.8 0.2-1.06 0-2.23-1.3-1.89-0.6-1.6-0.5-3.75 0.5-5.09 0.8-1.1 0.9-2.84 2.1-0.8 0.7 1.29 1.8-1.53 2.9 0.56 0.3 0.43 0.2 0.75 0.6 1.09 0.7 0.67 1.1-0.02 2.2 1.44 0.2 0.25 0.4 1.8 0.4 3.01-1.2 0.72 0.2 1.87-0.9 2.43 0 0.44 0.4 0.77 0.6 1.14 0 0.32 0.1 0.48-0.1 0.75-0.1 0.7 0.5 1.62 0.9 1.99 0.6 0.44 0.4 1.53 1.4 1.41s1 0.48 1.3 1.18c1.2 2.7-0.8 2.07-1.4 3.78-0.3 0.57-0.9 1.9-1.5 2.25-1.7 0.88-1.6 0.81-1 2.42-1.5-0.18 0.5 0.9-1.5 1.23-1.1 0.19-1.5-0.45-1.6-1.36-0.4-2.39-3.6-3.25-4.9-5.12 0.4 0.07 0.8 0.34 1 0.79 0.7-0.83-0.7-1.36 0-1.66-0.4-0.28-0.8-0.64-1-1.08\"/>",llPiecesNow=[];
var LLMESI=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
function llOn3(c){return!!c&&llCStarted(c)}
function llMarks(){try{return JSON.parse(localStorage.getItem("lingualecta:marks")||"{}")||{}}catch{return{}}}
function llMark(kind,id){let m=llMarks();m[kind]=m[kind]||{};m[kind][id]?delete m[kind][id]:(m[kind][id]=1,kind==="v"&&m.w&&delete m.w[id],kind==="w"&&m.v&&delete m.v[id]);try{localStorage.setItem("lingualecta:marks",JSON.stringify(m))}catch{}}
function llMarked(kind,id){let m=llMarks();return!!(m[kind]&&m[kind][id])}
function llColItems3(k,e){
 if(k==="museum"){let P=(llPiecesNow||[]).filter(p=>!["cookbook","bookshelf","world","recipe","bestiary"].includes(p.kind)),used=new Set();
  let L=LLMU3.map(x=>{let c=llFindOf(k,x[0]),old=!!x[4]||x[0]==="tavoletta",pc=P.find(p=>{let ic=llObjIcon(p);return ic&&ic===LLSVG.obj[x[2]]});pc&&used.add(pc);let y={id:x[0],name:x[1],art:LLSVG.obj[x[2]]||"",course:x[3],old,it:x[5],en:x[6],on:!!pc||(x[4]?LLFinds.had(x[3],x[4]):old?LLFinds.hadStart(x[3]):llOn3(x[3]))};return c?Object.assign(llFindItem(c,y),{on:!!pc||LLFinds.got(c)}):y}).filter(x=>x.find||!x.old||x.on);
  P.filter(p=>!used.has(p)&&!L.some(x=>x.find&&x.on&&x.name===p.title)).forEach((p,i)=>L.unshift({id:"pz"+i,name:p.title||"",art:llObjIcon(p)||(p.image&&p.image.src?`<img src="${llEsc(p.image.src)}" alt="">`:LLE3.museum),course:String(p.id||"").split("/")[0],it:p.factIt||p.fact||"",en:p.fact||"",on:!0}));return L}
 if(k==="halloffame")return LLHF3.map(x=>({id:x[0],name:x[1],years:x[2],art:LLBUST[x[0]],course:x[4],it:x[5],en:x[6],on:x[0]==="jefferson"?llIceDone("bradipo"):llOn3(x[4])}));
 if(k==="wonders")return LLWO3.map(x=>({id:x[0],name:x[1],kind:x[2],mx:x[3],my:x[4],course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
 if(k==="italianway")return LLWAY3.map((x,i)=>({id:x[0],name:x[1],n:i+1,course:x[2],it:x[3],en:x[4],on:llOn3(x[2])}));
 if(k==="madeinitaly")return LLMADE3.map(x=>{let c=llFindOf(k,x[0]),old=x[4]==="marchi-italiani",y={id:x[0],name:x[1],year:x[2],col:x[3],art:LLMIART[x[0]]||"",course:x[4],old,it:x[5],en:x[6],on:old?LLFinds.hadStart(x[4]):llOn3(x[4])};return c?llFindItem(c,y):y}).filter(x=>x.find||!x.old||x.on);
 if(k==="travelguide")return LLGUIDE3.map(x=>({id:x[0],name:x[1],city:x[2],type:x[3],course:x[4],it:x[5],en:x[6],mx:x[7],my:x[8],on:llOn3(x[4])}));
 if(k==="wild")return LLWILD3.map(x=>({id:x[0],name:x[1],region:x[2],kind:x[3],art:LLSCAPE[x[0]],course:x[4],it:x[5],en:x[6],on:llOn3(x[4])}));
 if(k==="pantry")return LLPAN3.map(x=>({id:x[0],name:x[1],region:x[2],kind:x[3],col:x[4],art:LLPAART[x[0]]||"",course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
 if(k==="calendar")return LLCAL3.map(x=>({id:x[0],name:x[1],month:x[2],when:x[3],place:x[4],course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
 if(k==="bucketlist")return LLBUCK3.map(x=>({id:x[0],name:x[1],course:x[2],it:x[3],en:x[4],on:llOn3(x[2])}));
 if(k==="bookshelf")return LLBOOK3.map(x=>({id:x[0],name:x[1],author:x[2],kind:x[3],year:x[4],col:x[5],course:x[6],it:x[7],en:x[8],on:llOn3(x[6])}));
 return null}
function ll3Head(k,kick,title,on,n,sub){return`<div class="cl3-head cl3-h-${k}">${llBack("Discoveries",1)}<div class="cl3-hrow"><span class="cl3-hemb">${LLE3[k]}</span><div class="cl3-ht"><span class="cl3-kick">${kick}</span><h1>${title}</h1>${sub?`<span class="cl3-hsub">${sub}</span>`:""}</div><span class="cl3-count"><b>${on}</b> / ${n}</span></div></div>`}
function ll3Split(items){return{on:items.filter(x=>x.on),off:llSortPT(items).filter(x=>!x.on)}}
var LLLEFT=["roma","napoli"];
function ll3Pin(x,col,lab){let v=llMarked("v",x.id),w=llMarked("w",x.id),g=v?`<circle r="2.2" fill="#2f6b3f" stroke="#fff" stroke-width=".5"/><path d="M-1.05 .05 L-.3 .85 L1.15 -.8" stroke="#fff" stroke-width=".6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:w?`<path d="M0 2 C-2.7 .2 -2.5 -2.1 -.95 -2.1 C-.45 -2.1 0 -1.7 0 -1.25 C0 -1.7 .45 -2.1 .95 -2.1 C2.5 -2.1 2.7 .2 0 2Z" fill="#d9534f" stroke="#fff" stroke-width=".45"/>`:`<circle r="3.2" fill="${col}" opacity=".22"/><circle r="1.35" fill="${col}" stroke="#fff" stroke-width=".45"/>`;
 return`<g class="cl3-pin" transform="translate(${x.mx} ${x.my})" data-a="item:${x.id}" role="button" aria-label="${llEsc(x.name)}"><g class="cl3-pi"><circle r="3.8" fill="transparent"/>${g}${lab?`<text x="${LLLEFT.includes(x.id)?-2.6:2.6}" y=".9" text-anchor="${LLLEFT.includes(x.id)?"end":"start"}" class="cl3-plab${x.kind==="Città"?"":" minor"}">${llEsc(lab)}</text>`:""}</g></g>`}
function ll3Map(pts,col,labs,note){let map=`<svg class="cl3-map" viewBox="1238 272 112 100" role="img" aria-label="Map of Italy"><rect x="1238" y="272" width="112" height="100" fill="#cfe3ea"/><g fill="#efe6d2" stroke="#d6c9ad" stroke-width=".25">${LLITCTX}</g><g fill="#f7efe0" stroke="#b9a37a" stroke-width=".35">${LLITMAP}</g>${labs||""}${pts.map(x=>ll3Pin(x,col,x.lab)).join("")}</svg>`;
 return`<div class="cl3-mapw"><div class="cl3-mapsc">${map}</div>${pts.length?`<button class="cl3-zoom" type="button" aria-label="Zoom" onclick="var w=this.parentNode,z=w.classList.toggle('z'),c=w.firstChild;if(z){c.scrollLeft=(c.scrollWidth-c.clientWidth)*.45;c.scrollTop=(c.scrollHeight-c.clientHeight)*.5}"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15 15l5 5M8 10.5h5M10.5 8v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`:`<span class="cl3-mapnote">${note}</span>`}</div><div class="cl3-maplg"><span><i style="background:${col}"></i>trovato</span><span><i class="v">${LLIC3.check}</i>visitato</span><span><i class="w">${LLIC3.heart}</i>da visitare</span></div>`}
function ll3Marks(x){return`<button class="cl3-mk v${llMarked("v",x.id)?" on":""}" data-a="gv:${x.id}" aria-pressed="${llMarked("v",x.id)}" aria-label="Visited">${LLIC3.check}</button><button class="cl3-mk w${llMarked("w",x.id)?" on":""}" data-a="gw:${x.id}" aria-pressed="${llMarked("w",x.id)}" aria-label="Wishlist">${LLIC3.heart}</button>`}
var LLQ3='<span class="cl3-q" aria-hidden="true">?</span>';
var LLX3={
 museum(items){let{on,off}=ll3Split(items),c=(x,lk)=>`<button class="cl3-case${lk?" locked":""}" ${lk?llLockTag(x):`data-a="item:${x.id}"`}><span class="cl3-glass">${lk?LLQ3:`<span class="cl3-obj">${x.art}</span>`}</span><span class="cl3-ped"></span><span class="cl3-plq">${llEsc(x.name)}</span></button>`;
  return`<div class="cl3 cl3-mu">${ll3Head("museum","MUSEUM · SALA DEGLI OGGETTI","Il Museo",on.length,items.length)}<div class="cl3-mu-grid">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 halloffame(items){let{on,off}=ll3Split(items),c=(x,lk)=>`<button class="cl3-niche${lk?" locked":""}" ${lk?llLockTag(x):`data-a="item:${x.id}"`}><span class="cl3-arch"><span class="cl3-bust">${x.art}</span>${lk?LLQ3:""}</span><span class="cl3-nplq"><b>${llEsc(x.name)}</b>${lk?"":`<small>${llEsc(x.years)}</small>`}</span></button>`;
  return`<div class="cl3 cl3-hf">${ll3Head("halloffame","HALL OF FAME","I grandi della storia",on.length,items.length)}<div class="cl3-hf-grid">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 wonders(items){let{on,off}=ll3Split(items),v=on.filter(x=>llMarked("v",x.id)).length,w=on.filter(x=>llMarked("w",x.id)).length;
  on.forEach(x=>x.lab=x.name.replace(/^(Il|La|Lo|L') ?/,""));let labs="";
  return`<div class="cl3 cl3-wo">${ll3Head("wonders","WONDERS OF ITALY","Le meraviglie d'Italia",on.length,items.length,`${v} visitati · ${w} da visitare`)}${ll3Map(on,"#b0452c",labs,"Start a course to put your first place on the map.")}
  <div class="cl3-list">${on.map(x=>`<div class="cl3-row"><button class="cl3-pmain" data-a="item:${x.id}"><span class="cl3-type" style="color:#b0452c">${llEsc(x.kind)}</span><b>${llEsc(x.name)}</b></button>${ll3Marks(x)}</div>`).join("")}${off.map(x=>`<button class="cl3-row locked" ${llLockTag(x)}>${LLSEAL}<b>${llEsc(x.name)}</b></button>`).join("")}</div></div>`},
 italianway(items){let{on,off}=ll3Split(items),c=(x,lk)=>`<button class="cl3-rule${lk?" locked":""}" ${lk?llLockTag(x):`data-a="item:${x.id}"`}><span class="cl3-rn">${lk?LLSEAL:"N. "+x.n}</span><b>${llEsc(x.name)}</b>${lk?"":`<span>${llEsc(x.it)}</span>`}</button>`;
  return`<div class="cl3 cl3-wa">${ll3Head("italianway","THE ITALIAN WAY · IL GALATEO","All'italiana",on.length,items.length,"Le regole che nessuno ti spiega")}<div class="cl3-wa-list">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 madeinitaly(items){let{on,off}=ll3Split(items),c=(x,lk)=>`<button class="cl3-prod${lk?" locked":""}" ${lk?llLockTag(x):`data-a="item:${x.id}"`} style="--pc:${x.col}"><span class="cl3-part">${x.art}${lk?LLQ3:""}</span><span class="cl3-pinfo">${lk?LLSEAL:`<span class="cl3-year">${x.year}</span>`}<b>${llEsc(x.name)}</b></span></button>`;
  return`<div class="cl3 cl3-mi">${ll3Head("madeinitaly","MADE IN ITALY","Made in Italy",on.length,items.length,"Invenzioni, marchi e mestieri")}<div class="cl3-mi-grid">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 travelguide(items){let cities=[...new Set(items.map(x=>x.city))],v=items.filter(x=>x.on&&llMarked("v",x.id)).length,w=items.filter(x=>x.on&&llMarked("w",x.id)).length;
  let row=x=>x.on?`<div class="cl3-place"><button class="cl3-pmain" data-a="item:${x.id}"><span class="cl3-type">${llEsc(x.type)}</span><b>${llEsc(x.name)}</b></button><button class="cl3-mk v${llMarked("v",x.id)?" on":""}" data-a="gv:${x.id}" aria-pressed="${llMarked("v",x.id)}" aria-label="Visited">${LLIC3.check}</button><button class="cl3-mk w${llMarked("w",x.id)?" on":""}" data-a="gw:${x.id}" aria-pressed="${llMarked("w",x.id)}" aria-label="Wishlist">${LLIC3.heart}</button></div>`:`<button class="cl3-place locked" ${llLockTag(x)}>${LLSEAL}<b>${llEsc(x.name)}</b></button>`;
  return`<div class="cl3 cl3-tg">${ll3Head("travelguide","TRAVEL GUIDE · LA MIA GUIDA","La guida di viaggio",items.filter(x=>x.on).length,items.length,`${v} visitati · ${w} da visitare`)}${ll3Map(items.filter(x=>x.on),"#2f6b3f",Object.keys(LLGCITY).filter(c=>items.some(x=>x.on&&x.city===c)).map(c=>`<text x="${(LLGCITY[c][0]-3).toFixed(2)}" y="${(LLGCITY[c][1]+4.6).toFixed(2)}" class="cl3-plab city">${llEsc(c)}</text>`).join(""),"Start a course to put your first place on the map.")}${cities.map(c=>`<section class="cl3-city"><h2>${llEsc(c)}</h2>${items.filter(x=>x.city===c).sort((a,b)=>b.on-a.on).map(row).join("")}</section>`).join("")}</div>`},
 wild(items){let{on,off}=ll3Split(items),c=(x,lk)=>`<button class="cl3-card${lk?" locked":""}" ${lk?llLockTag(x):`data-a="item:${x.id}"`}><span class="cl3-scape">${x.art}${lk?LLQ3:""}</span><b>${llEsc(x.name)}</b>${lk?"":`<small>${llEsc(x.region)}</small>`}</button>`;
  return`<div class="cl3 cl3-wi">${ll3Head("wild","WILD ITALY","L'Italia selvaggia",on.length,items.length,"Montagne, vulcani, laghi e sentieri")}<div class="cl3-wi-grid">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 pantry(items){let{on,off}=ll3Split(items),all=on.concat(off),c=x=>`<button class="cl3-pan${x.on?"":" locked"}" ${x.on?`data-a="item:${x.id}"`:llLockTag(x)}><span class="cl3-pfood">${x.art}${x.on?"":LLQ3}</span><span class="cl3-ptag"><b>${llEsc(x.name)}</b>${x.on?`<small>${llEsc(x.region)}</small>`:LLSEAL}</span></button>`;
  let rows=[];for(let i=0;i<all.length;i+=2)rows.push(all.slice(i,i+2));
  return`<div class="cl3 cl3-pa">${ll3Head("pantry","ITALIAN PANTRY · LA DISPENSA","La dispensa",on.length,items.length,"Cosa comprare, ordinare e assaggiare")}<div class="cl3-cupboard">${rows.map(r=>`<div class="cl3-prow">${r.map(c).join("")}</div><div class="cl3-pplank"></div>`).join("")}</div></div>`},
 calendar(items){let on=items.filter(x=>x.on).length;
  return`<div class="cl3 cl3-ca">${ll3Head("calendar","ITALIAN CALENDAR","Il calendario",on,items.length,"Feste e tradizioni, mese per mese")}<div class="cl3-months">${LLMESI.map((m,i)=>{let ev=items.filter(x=>x.month===i+1);return`<div class="cl3-month${ev.length?"":" empty"}"><span class="cl3-mname">${m}</span><div class="cl3-evs">${ev.map(x=>x.on?`<button class="cl3-ev" data-a="item:${x.id}"><b>${llEsc(x.name)}</b><small>${llEsc(x.place)}</small></button>`:`<button class="cl3-ev locked" ${llLockTag(x)}>${LLSEAL}<b>${llEsc(x.name)}</b></button>`).join("")}</div></div>`}).join("")}</div></div>`},
 bucketlist(items){let{on,off}=ll3Split(items),d=items.filter(x=>x.on&&llMarked("d",x.id)).length,c=(x,lk)=>lk?`<button class="cl3-ticket locked" ${llLockTag(x)}><span class="cl3-tk">${LLSEAL}<b>${llEsc(x.name)}</b></span><span class="cl3-stub">?</span></button>`:`<div class="cl3-ticket"><button class="cl3-tk" data-a="item:${x.id}"><b>${llEsc(x.name)}</b><small>${llEsc(x.it)}</small></button><button class="cl3-stub${llMarked("d",x.id)?" on":""}" data-a="gd:${x.id}" aria-pressed="${llMarked("d",x.id)}" aria-label="Done">${LLIC3.check}<span>Fatto</span></button></div>`;
  return`<div class="cl3 cl3-bu">${ll3Head("bucketlist","ITALIAN BUCKET LIST","Da fare in Italia",on.length,items.length,`${d} fatte`)}<div class="cl3-bu-list">${on.map(x=>c(x)).join("")}${off.map(x=>c(x,1)).join("")}</div></div>`},
 bookshelf(items){let{on,off}=ll3Split(items),all=on.concat(off),sp=x=>x.on?`<button class="cl3-spine" data-a="item:${x.id}" style="--bc:${x.col}"><span>${llEsc(x.name)}</span><i>${llEsc(x.kind)}</i></button>`:`<button class="cl3-spine locked" ${llLockTag(x)}><span>${llEsc(x.name)}</span>${LLSEAL}</button>`;
  let rows=[];for(let i=0;i<all.length;i+=5)rows.push(all.slice(i,i+5));
  return`<div class="cl3 cl3-bo">${ll3Head("bookshelf","ITALIAN BOOKSHELF","La libreria",on.length,all.length,"Libri, film e canzoni da godere in italiano")}${rows.map(r=>`<div class="cl3-books">${r.map(sp).join("")}</div><div class="cl3-plank"></div>`).join("")}</div>`}
};
var LLIC3={check:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',heart:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/></svg>'};
var LLSKIN3={museum:["#5a3a1f","#f6ead6","Il Museo","#fbf5ea","#8a5a2b"],halloffame:["#2f3a33","#efe9dc","I grandi","#f4f1ea","#6b5b4a"],wonders:["#7a2a1c","#fbe9df","Le meraviglie d'Italia","#fbf4ec","#b0452c"],italianway:["#7a4a10","#fbefd9","All'italiana","#fcf6ea","#c27a1d"],madeinitaly:["#123a56","#e4f0f8","Made in Italy","#f3f7fa","#1f5f8a"],travelguide:["#1f4a2b","#e6f2e8","La guida di viaggio","#f4f8f2","#2f6b3f"],wild:["#24503a","#e6f2ea","L'Italia selvaggia","#f2f7f2","#3f7a5a"],pantry:["#5e3516","#f8ead8","La dispensa","#fbf4ea","#9a5b2a"],calendar:["#4a2366","#f2e8fa","Il calendario","#f8f4fb","#7a3fa0"],bucketlist:["#7a1f16","#fbe5df","Da fare in Italia","#fcf4f1","#c4452f"],bookshelf:["#3a2a20","#f2e8dc","La libreria","#f8f3ec","#5a4636"]};
function llDetail3(k,x,en){let s=LLSKIN3[k],T=(a,b)=>en?b:a,C=x.course&&et(x.course);
 let kick={museum:"",halloffame:x.years,wonders:x.kind,italianway:"N. "+x.n,madeinitaly:x.year,travelguide:(x.city||"")+" · "+(x.type||""),wild:x.region,pantry:(x.region||"")+" · "+(x.kind||""),calendar:(x.when||"")+" · "+(x.place||""),bucketlist:"Da fare",bookshelf:(x.author||"")+" · "+(x.kind||"")+" · "+(x.year||"")}[k]||"";
 let art=k==="halloffame"?`<span class="cl3-dbust">${x.art}</span>`:k==="wild"?`<span class="cl3-dscape">${x.art}</span>`:k==="museum"?`<span class="cl3-dobj">${x.art}</span>`:k==="bookshelf"?`<span class="cl3-dbook" style="--bc:${x.col}"><b>${llEsc(x.name)}</b><small>${llEsc(x.author)}</small></span>`:k==="madeinitaly"||k==="pantry"?`<span class="cl3-dart">${x.art}</span>`:`<span class="cl3-demb">${LLE3[k]}</span>`;
 let marks=k==="travelguide"||k==="wonders"?`<div class="cl3-dmarks"><button class="cl3-dm${llMarked("v",x.id)?" on":""}" data-a="gv:${x.id}">${LLIC3.check} ${en?"Visited":"Visitato"}</button><button class="cl3-dm w${llMarked("w",x.id)?" on":""}" data-a="gw:${x.id}">${LLIC3.heart} ${en?"Wishlist":"Da visitare"}</button></div>`:k==="bucketlist"?`<div class="cl3-dmarks"><button class="cl3-dm${llMarked("d",x.id)?" on":""}" data-a="gd:${x.id}">${LLIC3.check} ${en?"Done":"Fatto"}</button></div>`:"";
 return`<div class="cl2-d cl3-d cl3-d-${k}" style="background:${s[3]};color:#1f1a15"><div class="cl2-d-top" style="background:${s[0]};color:${s[1]}">${llBack(s[2],1)}<button class="cl2-en${en?" on":""}" data-a="en">EN</button><div class="cl2-d-artw">${art}</div></div>
 <div class="cl2-d-body"><span class="cl2-kick" style="color:${s[4]}">${llEsc(String(kick).toUpperCase())}</span><h1>${llEsc(x.name)}</h1><p>${llEsc(T(x.it,x.en))}</p>${marks}${C?`<span class="cl2-found">Trovato in: ${llEsc(C.titleIt)}</span>`:""}</div></div>`}
function LDisc({pieces,state:e}){llStateNow=e;llPiecesNow=pieces||[];let[open,setOpen]=(0,vn.useState)(null),[col,setCol]=(0,vn.useState)(null),[look,setLook]=(0,vn.useState)(null),[wornL,setWornL]=(0,vn.useState)(llLookWorn),[ani,setAni]=(0,vn.useState)(null),[col2,setCol2]=(0,vn.useState)(null),[aniMain,setAniMain]=(0,vn.useState)(llAniMain),[,setAniTick]=(0,vn.useState)(0);(0,vn.useEffect)(()=>{let f=x=>x.key==="Escape"&&(setOpen(null),setCol(null),setLook(null),setAni(null),setCol2(null));return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[]);
 let cook=pieces.find(p=>p.kind==="cookbook"),objs=pieces.filter(p=>!["cookbook","bookshelf","world","recipe","bestiary"].includes(p.kind)),nRec=(e.atlas||[]).filter(V=>V.recipe&&qd(V.recipe)).length,nAll=Dd.length,beasts=(e.atlas||[]).filter(V=>V.collectible==="bestiary"),nB=Object.keys(LLSVG.beast).length;
 let slots=Math.max(6,Math.ceil((objs.length+1)/3)*3);
 let lessonOf=p=>{let m=String(p.id||"").match(/^([a-z0-9-]+)\/([a-z0-9-]+)/);if(!m)return null;let c=et(m[1]);if(!c)return null;let md=(c.modules||[]).find(x=>x.id===m[2]);return{c,title:md?md.title:c.titleIt,sub:c.titleIt+(md?" · Lezione "+((c.modules.indexOf(md))+1):"")}};
 return LLh("div",{className:"wrap ds2"},LLsvg(LLSVG.foxsym,"ds2-sym"),
  LLh("h2",{className:"ds2-h"},"Collections"),
  LLh("div",{className:"cl2-grid"},LLCOL2.map(([k,name,it,col])=>{let L=llColItems(k,e),n=L.filter(x=>x.on).length;return LLh("button",{key:k,type:"button",className:"cl2-tile",onClick:()=>setCol2(k)},LLsvg(LLE2[k],"cl2-emb"),LLh("span",{style:{minWidth:0,flex:1}},LLh("b",null,name),LLh("small",null,n," / ",L.length),LLh("span",{className:"cl2-tbar"},LLh("i",{style:{width:Math.round(100*n/Math.max(1,L.length))+"%",background:col}}))))})),
  LLh("h2",{className:"ds2-h"},"Italian Collections"),
  LLh("div",{className:"cl2-grid"},LLCOLIT.map(([k,name,it,col])=>{let L=llColItems(k,e),n=L.filter(x=>x.on).length;return LLh("button",{key:k,type:"button",className:"cl2-tile",onClick:()=>setCol2(k)},LLsvg(LLE2[k],"cl2-emb"),LLh("span",{style:{minWidth:0,flex:1}},LLh("b",null,name),LLh("small",null,n," / ",L.length),LLh("span",{className:"cl2-tbar"},LLh("i",{style:{width:Math.round(100*n/Math.max(1,L.length))+"%",background:col}}))))})),
  LLh("h2",{className:"ds2-h"},llAniName(llAniCur())+" Looks"),
  LLh("div",{className:"ds2-rail"},llLookSorted(e).map(n=>{let on=llLookOpen(e,n),worn=on&&wornL===n;return LLh("button",{key:n,type:"button",className:"ds2-look"+(on?"":" locked")+(worn?" worn":""),onClick:()=>setLook(n)},LLh("span",{className:"ds2-fox"},(0,pi.jsx)(LFoxLook,{look:n,size:58})),LLh("span",{className:"ds2-name"},n),!on&&LLh("span",{className:"ds2-q2"},"?"),worn&&LLh("span",{className:"ds2-worn"},LLic("check",11,3)))})),
  LLh("h2",{className:"ds2-h"},"Animals"),
  LLh("div",{className:"ds2-rail"},LLANIMALS.map(([k,name,it,g])=>{let on=llAniOpen(e,k),pk=!on&&llAniPicks(e,g)>0,isMain=on&&aniMain===k;return LLh("button",{key:k,type:"button",className:"ds2-look ds2-ani"+(on?"":" locked")+(isMain?" worn":"")+(pk?" pick":"")+(g==="fantasy"?" legend":""),onClick:()=>setAni(k)},LLh("span",{className:"ds2-anibox"},LLsvg(LLANIM[k],"ds2-anisvg"),!on&&LLh("span",{className:"ds2-aniq"},"?")),LLh("span",{className:"ds2-name"},name),isMain&&LLh("span",{className:"ds2-worn"},LLic("check",11,3)),pk&&LLh("span",{className:"ds2-anipick"},"Choose!"))})),
  col2&&(0,pi.jsx)(LCollection2,{k:col2,e,onClose:()=>setCol2(null)}),
  ani&&(0,pi.jsx)(LAnimalDetail,{e,k:ani,main:aniMain,onMain:k=>{llAniSetMain(k);setAniMain(k)},onPick:k=>{llAniPick(k);setAniTick(x=>x+1)},onClose:()=>setAni(null)}),
  open&&LLh("div",{className:"modal-back",onClick:()=>setOpen(null)},LLh("div",{className:"card modal dc-detail ds2-detail",role:"dialog","aria-label":open.title,onClick:x=>x.stopPropagation()},
   LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>setOpen(null)},"✕"),
   (()=>{let ic=llObjIcon(open);return ic?LLsvg(ic,"ds2-big"):LLh("div",{className:"dc-detail-vis"},open.original?(0,pi.jsx)(Cb,{o:open.original}):open.art?open.art:open.image?LLh("img",{src:open.image.src,alt:open.image.alt||""}):null)})(),
   LLh("h2",null,open.title),open.text&&LLh("p",{className:"dc-text"},open.text),
   (()=>{let L=lessonOf(open);return L?(0,pi.jsx)(LLink,{c:L.c,className:"ds2-found",children:[(0,pi.jsx)(LCover,{c:L.c,className:"ds2-found-img"},"i"),LLh("span",{key:"t",className:"ds2-found-t"},LLh("span",{className:"ds2-found-k"},"Trovata in"),LLh("b",null,L.title),LLh("span",null,L.sub)),LLh("span",{key:"c",className:"ds2-found-c"},LLic("chev",18,2.2))]}):open.href?(0,pi.jsx)(ae,{href:open.href,className:"btn sm",children:open.hrefLabel||"Open"}):null})(),
   !llObjIcon(open)&&open.credit&&LLh("p",{className:"small muted dc-credit"},open.credit))),
  col&&LLh("div",{className:"modal-back",onClick:()=>setCol(null)},LLh("div",{className:"card modal ds2-detail",role:"dialog","aria-label":col,onClick:x=>x.stopPropagation()},LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>setCol(null)},"✕"),LLsvg(LLSVG.col[col],"ds2-big"),LLh("h2",null,(LLCOLS.find(c=>c[0]===col)||[])[1]),col==="bestiary"?LLh("div",{className:"ds2-beasts"},Object.keys(LLSVG.beast).map(k=>{let b=beasts.find(x=>x.beast===k),L=b&&lessonOf(b);return b?LLh("div",{key:k,className:"ds2-beast"},LLsvg(LLSVG.beast[k],"ds2-beastart"),LLh("b",null,b.title),LLh("p",null,b.fact),L&&LLh("span",{className:"ds2-beastsub"},"Trovato in: ",L.title)):LLh("div",{key:k,className:"ds2-beast locked"},LLh("span",{className:"ds2-beastq"},"?"),LLh("b",null,"???"),LLh("p",{className:"muted"},"Find it in the Ice Age course."))})):LLh("div",{className:"ds2-empty"},Array.from({length:6},(_,i)=>LLh("span",{key:i},"?"))),col==="bestiary"?(beasts.length<nB&&LLh("p",{className:"muted"},beasts.length," of ",nB," beasts found.")):LLh("p",{className:"muted"},"Fills up as you explore new courses."))),
  look&&!llLookOpen(e,look)&&(0,pi.jsx)(LLockSheet,{kicker:"MYSTERY LOOK",title:"Who could this be?",sub:look==="Centurion"?"Centurion · keep a 100-day streak to unlock it.":LLFinds.SETS[look]?look+" · finish all these courses to unlock it.":look+" · unlocked by:",streak:look==="Centurion",more:LLFinds.SETS[look]&&LLFinds.SETS[look].courses,cid:LLFinds.SETS[look]&&LLFinds.SETS[look].courses.find(id=>!LLFinds.full(id)),art:LLh("span",{className:"ds2-fox cl2-silfox"},(0,pi.jsx)(LFoxLook,{look,size:54})),onClose:()=>setLook(null)}),
  look&&llLookOpen(e,look)&&LLh("div",{className:"modal-back",onClick:()=>setLook(null)},LLh("div",{className:"card modal ds2-detail",role:"dialog","aria-label":look,onClick:x=>x.stopPropagation()},LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>setLook(null)},"✕"),LLh("span",{className:"ds2-big ds2-bigfox"},(0,pi.jsx)(LFoxLook,{look,size:140})),LLh("h2",null,look),wornL===look?LLh("div",{className:"ds2-wear"},LLh("span",{className:"ds2-wearing"},"Wearing"),LLh("button",{type:"button",className:"ds2-wbtn off",onClick:()=>{llSetLook("");setWornL("")}},"Take off")):LLh("div",{className:"ds2-wear"},LLh("span",{className:"ds2-wearing",style:{visibility:"hidden"}},"Wearing"),LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>{llSetLook(look);setWornL(look)}},"Wear")))))}
/* ===== LinguaLecta: topic page (hand-written, 13 Dec 2026) ===== */
function llPct(e,c){if(c.id==="animali-glaciali"){let is=llIceSum();return is.all?1:is.p}if(c.id==="pasta-pizza"){let ps=llPastaSum();return ps.all?1:ps.p}if(c.id==="pizza"){let zs=llPizzaSum();return zs.all?1:zs.p}if(c.id==="dna"){let ds=llDnaSum();return ds.all?1:ds.p}if(c.id==="crispr1"){let cs=llCr1Sum();return cs.all?1:cs.p}if(c.id==="crispr2"){let cs=llCr2Sum();return cs.all?1:cs.p}if(c.id==="pompei"){let cs=llPomSum();return cs.all?1:cs.p}if(c.id==="marchi-italiani"){let cs=llMarSum();return cs.all?1:cs.p}let pl=(c.modules||[]).filter(m=>!m.comingSoon);if(!pl.length)return 0;let R=Object.keys(e.results||{}),d=pl.filter(m=>R.some(k=>k.startsWith(`${c.id}/${m.id}@`))).length;return d/pl.length}
function LTopic({params:P}){let{state:e}=oe(),a=tr(P.topicId);if(!a)return(0,pi.jsx)(Eb,{});let all=om(a.id),play=l=>!!l.externalHref||l.modules.some(d=>!d.comingSoon),ok=all.filter(play),fresh=ok.filter(l=>l.externalHref),arch=ok.filter(l=>!l.externalHref),soon=all.filter(l=>!play(l));
 let n=fresh.length,sub=a.title+(n?` · ${n} ${n===1?"course":"courses"}`:"");
 let big=c=>{let p=llPct(e,c),L=c.lessonCount||(c.modules||[]).length;return(0,pi.jsx)(LLink,{c,className:"tp-card",children:[(0,pi.jsx)(LCover,{c,className:"tp-card-img"},"i"),LLh("span",{key:"g",className:"tp-shade"}),L>0&&LLh("span",{key:"m",className:"tp-chip"},L," ",L===1?"lesson":"lessons"),LLh("span",{key:"t",className:"tp-text"},LLh("span",{className:"tp-title"},c.titleIt),LLh("span",{className:"tp-en"},c.title),p>0&&LLh("span",{className:"ll-bar"},LLh("i",{style:{width:`${Math.round(100*p)}%`}}))),LLh("span",{key:"p",className:"ll-play","aria-hidden":"true"},LLh("svg",{viewBox:"0 0 24 24",width:22,height:22},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))]},c.id)};
 let small=(c,isSoon)=>{let inner=[(0,pi.jsx)(LCover,{c,className:"tp-sm-img"},"i"),LLh("span",{key:"g",className:"tp-shade"}),isSoon&&LLh("span",{key:"s",className:"tp-chip sm"},"Soon"),LLh("span",{key:"t",className:"tp-sm-text"},LLh("b",null,c.titleIt),LLh("span",null,c.title))];return isSoon?LLh("div",{key:c.id,className:"tp-sm soon","aria-disabled":"true"},inner):(0,pi.jsx)(LLink,{c,className:"tp-sm",children:inner},c.id)};
 let soonTopic=s=>LLh("div",{key:s.title,className:"tp-sm soon","aria-disabled":"true"},LLh("span",{className:"tp-sm-img ll-drawn hue-gold"},(0,pi.jsx)(on,{name:s.motif,className:"ll-motif"})),LLh("span",{className:"tp-shade"}),LLh("span",{className:"tp-chip sm"},"Soon"),LLh("span",{className:"tp-sm-text"},LLh("b",null,s.titleIt),LLh("span",null,s.title)));
 return LLh("div",{className:"tp"},
  LLh("div",{className:"tp-hero"},a.photo?LLh("img",{src:a.photo.src,alt:"",style:{objectPosition:a.photo.position}}):LLh("span",{className:`tp-hero-drawn ll-drawn hue-${a.hue}`},(0,pi.jsx)(on,{name:a.motif,className:"ll-motif"})),LLh("span",{className:"tp-hero-fade"}),
   (0,pi.jsx)(ae,{href:"/library",className:"tp-back","aria-label":"Back to the library",children:LLh("svg",{viewBox:"0 0 24 24",width:20,height:20,"aria-hidden":"true"},LLh("path",{d:"M15 5l-7 7 7 7",fill:"none",stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",strokeLinejoin:"round"}))}),
   LLh("div",{className:"tp-head"},LLh("h1",null,a.titleIt),LLh("span",null,sub))),
  LLh("div",{className:"wrap tp-body"},
   fresh.length>0&&LLh("div",{className:"tp-list"},fresh.map(big)),
   a.classics&&(0,pi.jsx)(ClShelf,{ids:a.classics}),
   (soon.length>0||a.soon.length>0)&&LLh("section",null,LLh("h2",null,"Coming soon"),LLh("div",{className:"tp-grid"},soon.map(c=>small(c,!0)),a.soon.map(soonTopic))),
   arch.length>0&&LLh("section",null,LLh("h2",null,"Archivio"),LLh("div",{className:"tp-grid"},arch.map(c=>small(c,!1))))))}
/* the fox on Home and the Italian page: gentle bob, now and then a wink (13 Dec 2026) */
function LFoxAlive({size,full}){let[w,setW]=(0,vn.useState)(!1);(0,vn.useEffect)(()=>{try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch{}let t2,t=setInterval(()=>{setW(!0);t2=setTimeout(()=>setW(!1),520)},5600);return()=>{clearInterval(t);clearTimeout(t2)}},[]);let{state:E}=oe(),am=llAniCur();am!=="fox"&&!llAniOpen(E,am)&&(am="fox");let lk=llLookWorn();lk&&!(LLLOOK[lk]&&llLookOpen(E,lk))&&(lk="");return LLh("span",{className:"fox-alive"+(lk?" dressed":"")+(am!=="fox"&&!lk?" ll-ani":""),style:am!=="fox"&&!lk?{width:size,height:size}:void 0},lk?(0,pi.jsx)(LFoxLook,{look:lk,ani:am,expression:w?"wink":"sly",hat:!full,size:full?Math.round(size*1.5):size}):(0,pi.jsx)(LAniHead,{ani:am,size,expression:w?"wink":"sly"}))}
/* ===== LinguaLecta: fox outfits the fox can wear (13 Dec 2026) ===== */
function llLookWorn(){try{return localStorage.getItem("lingualecta:foxlook")||""}catch{return""}}
function llSetLook(n){try{n?localStorage.setItem("lingualecta:foxlook",n):localStorage.removeItem("lingualecta:foxlook")}catch{}}
/* ===== LinguaLecta: the chosen animal wears the looks (14 Dec 2026) ===== */
/* where each animal sits under a look: its glasses line up with the fox's (21 Dec 2026) */ var LLAFIT={"wolf": [-0.8, -10.7, 101.6], "jaguar": [-0.8, -7.5, 101.6], "tiger": [-0.8, -6.8, 101.6], "elephant": [1.6, -1.8, 96], "rhino": [-0.8, -4.8, 101.6], "dragon": [-0.8, -7.9, 101.6], "kraken": [2, -1.5, 96], "griffin": [-0.8, -6.2, 101.6], "arctic_fox": [8.4, 3.2, 83.2], "pug": [6.2, 4.8, 87.7], "elephant/Astronaut": [9.4, 5.8, 81.3], "dragon/Astronaut": [9.4, 2.5, 81.3], "kraken/Astronaut": [9.4, 3.5, 81.3]};
function llAniCur(){let k=llAniMain();return k!=="fox"&&LLANIM[k]?k:"fox"}
function llAniName(k){let a=LLANIMALS.find(x=>x[0]===k);return a?a[1]:"Fox"}
function llAniHeadEl(ani,size,expression){let h=Pe({size,expression});return h}
function LAniHead({ani,size,expression}){ani=ani||llAniCur();if(ani==="fox")return llAniHeadEl(ani,size,expression||"sly");return LLh("span",{style:{display:"inline-block",width:size,height:size}},LLsvg(LLANIM[ani],"ll-anisvg"))}
function LFoxLook({look,expression,size,hat,ani}){ani=ani||llAniCur();let L=LLLOOK[look],head=llAniHeadEl("fox",72,expression||"sly");if(!L)return ani==="fox"?head:(0,pi.jsx)(LAniHead,{ani,size});let D=hat?0:7,lab={role:"img","aria-label":"The fox as "+look},defs=LLh("defs",{dangerouslySetInnerHTML:{__html:L.d}}),H=LLh("g",{transform:"translate(0 "+D+")"},ani==="fox"?LLh("g",{transform:"translate(14 6) scale(0.0857142857) translate(-509 25)"},head.props.children):LLh("image",{href:"images/animals/"+ani+".svg",x:(LLAFIT[ani+"/"+look]||LLAFIT[ani]||[13])[0],y:(LLAFIT[ani+"/"+look]||LLAFIT[ani]||[0,11])[1],width:(LLAFIT[ani+"/"+look]||LLAFIT[ani]||[0,0,74])[2],height:(LLAFIT[ani+"/"+look]||LLAFIT[ani]||[0,0,72])[2]||72,preserveAspectRatio:"xMidYMid meet"}),LLh("g",{dangerouslySetInnerHTML:{__html:L.h}}));return hat?LLh("svg",{...lab,width:Math.round(size*88/72),height:Math.round(size*88/72),viewBox:"6 -6 88 88",overflow:"visible"},defs,H):LLh("svg",{...lab,"aria-label":llAniName(ani)+" as "+look,width:size,height:Math.round(size*1.12),viewBox:"0 0 100 112"},defs,LLh("g",{transform:"translate(0 "+D+")",dangerouslySetInnerHTML:{__html:L.b}}),LLh("g",{dangerouslySetInnerHTML:{__html:L.c}}),H)}
/* ===== LinguaLecta: phrase of the day, tap to translate (13 Dec 2026) ===== */
function LPhraseDay({p}){let[open,setOpen]=(0,vn.useState)(!1),[play,setPlay]=(0,vn.useState)(!1),[saved,setSaved]=(0,vn.useState)(()=>llPhrasesSaved().includes(p.it)),tm=(0,vn.useRef)(0);(0,vn.useEffect)(()=>()=>clearTimeout(tm.current),[]);
 let tap=()=>{if(open){setOpen(!1);setPlay(!1);clearTimeout(tm.current);return}setOpen(!0);setPlay(!0);xe(p.it,.85);clearTimeout(tm.current);tm.current=setTimeout(()=>setPlay(!1),900+p.it.length*75)};
 return LLh("div",{className:"it2-card pd"+(open?" open":"")},LLh("i",{className:"pd-tail","aria-hidden":"true"}),
  LLh("span",{className:"pd-top"},LLh("span",{className:"it2-k"},"Phrase of the day"),play&&LLh("span",{className:"pd-wave","aria-hidden":"true"},LLh("i",null),LLh("i",null),LLh("i",null),LLh("i",null),LLh("i",null))),
  LLh("button",{type:"button",className:"pd-ph",lang:"it",onClick:tap,"aria-expanded":open},open?p.w.map(([t,g],i)=>LLh("span",{key:i,className:"pd-w"},LLh("b",null,t),LLh("span",{lang:"en"},g))):p.it),
  open&&LLh("p",{className:"pd-en"},p.en),
  LLh("span",{className:"pd-foot"},open?null:LLh("span",{className:"pd-hint"},"Tap to translate"),LLh("button",{type:"button",className:"it2-pill"+(saved?" on":""),onClick:()=>{llSavePhrase(p.it);setSaved(!0)}},LLic(saved?"check":"plus",16,2.2),saved?"Saved":"Save")))}
/* ===== LinguaLecta: a milestone opens a new animal → confetti + choose 1 of 2-3 (14 Dec 2026) ===== */
var LLCHEER_K={first:"WORDS MASTERED",words:"WORDS MASTERED",grammar:"GRAMMAR PATTERNS MASTERED",streak:"DAYS IN A ROW",courses:"COURSES FINISHED",fantasy:"DAYS IN A ROW"};
function llCheerSeen(){try{return JSON.parse(localStorage.getItem("lingualecta:anicheer")||"{}")||{}}catch{return{}}}
function llCheerMark(g,n){try{let o=llCheerSeen();o[g]=n;localStorage.setItem("lingualecta:anicheer",JSON.stringify(o))}catch{}}
function llCheerDue(e){let seen=llCheerSeen();
 if(llAniHave(e,"first")>=20&&!seen.first)return{g:"first",n:1,at:20,opts:["arctic_fox"]};
 for(let g of["streak","courses","fantasy"]){let G=LLAGRP[g],have=llAniHave(e,g),reached=G.need.filter(n=>have>=n).length;if(reached>(seen[g]||0)&&llAniPicks(e,g)>0){let opts=LLANIMALS.filter(x=>x[3]===g&&!llAniPicked().includes(x[0])).map(x=>x[0]).slice(0,3);if(opts.length)return{g,n:reached,at:G.need[reached-1],opts}}}
 return null}
function LConfetti(){let r=(0,vn.useRef)(null);(0,vn.useEffect)(()=>{let cv=r.current;if(!cv)return;try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch{}
 let W=cv.width=cv.offsetWidth*2,H=cv.height=cv.offsetHeight*2,x=cv.getContext("2d"),C=["#c4561f","#f2c45c","#2f6b3f","#3f7fa3","#e2352a","#9a6be0","#ffffff"],P=Array.from({length:150},(_,i)=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.38,vx:(Math.random()-.5)*W*.022,vy:-Math.random()*H*.02-H*.006,s:6+Math.random()*10,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:C[i%C.length],t:Math.random()<.3})),raf,t0=performance.now();
 let f=now=>{let el=now-t0;x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=H*.00045;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.max(0,1-el/3600);x.fillStyle=p.c;p.t?(x.beginPath(),x.arc(0,0,p.s/2.4,0,6.3),x.fill()):x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});el<3600&&(raf=requestAnimationFrame(f))};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)},[]);
 return LLh("canvas",{ref:r,className:"llc-conf","aria-hidden":"true"})}
function LAniCelebrate(){let{state:E,ready:R}=oe(),[due,setDue]=(0,vn.useState)(null),[sel,setSel]=(0,vn.useState)(null),[done,setDone]=(0,vn.useState)(null),[tick,setTick]=(0,vn.useState)(0);
 (0,vn.useEffect)(()=>{if(R===!1||due||done)return;let t=setTimeout(()=>{let d=llCheerDue(E);d&&(setDue(d),setSel(d.opts.length===1?d.opts[0]:null))},900);return()=>clearTimeout(t)},[E,R,due,done,tick]);
 if(!due)return null;
 let close=()=>{llCheerMark(due.g,due.n);setDue(null);setDone(null);setSel(null);setTick(x=>x+1)};
 let G=due.g,first=G==="first",leg=G==="fantasy",kick=due.at+(G==="streak"||G==="fantasy"?"-DAY STREAK":" "+LLCHEER_K[G]);
 if(done){let a=LLANIMALS.find(x=>x[0]===done);return LLh("div",{className:"llc-back",onClick:close},LLh("div",{className:"llc-card",role:"dialog","aria-label":a[1]+" is yours",onClick:x=>x.stopPropagation()},
  LLh("span",{className:"llc-one"},LLsvg(LLANIM[done],"ds2-anisvg")),LLh("h2",null,a[2]+(a[2].startsWith("La ")?" è tua!":" è tuo!")),LLh("p",{className:"llc-sub"},"The "+a[1]+" is yours. You can try the looks on it too."),
  LLh("button",{type:"button",className:"llc-go",onClick:()=>{llAniSetMain(done);close();try{window.dispatchEvent(new Event("storage"))}catch{}}},"Make it my animal"),
  LLh("button",{type:"button",className:"llc-later",onClick:close},"Not now")))}
 let pick=k=>{first||llAniPick(k);llCheerMark(due.g,due.n);setDone(k)};
 return LLh("div",{className:"llc-back"},(0,pi.jsx)(LConfetti,{}),LLh("div",{className:"llc-card"+(leg?" leg":""),role:"dialog","aria-label":"Complimenti! A new animal"},
  LLh("span",{className:"llc-kick"},kick),LLh("h2",null,"Complimenti!"),
  LLh("p",{className:"llc-sub"},first?"A new animal joins you.":leg?(due.n>1?"Choose your next legendary creature.":"Choose your first legendary creature."):"Choose your new animal: pick 1 of these "+due.opts.length+"."),
  LLh("div",{className:"llc-opts n"+due.opts.length},due.opts.map(k=>{let a=LLANIMALS.find(x=>x[0]===k);return LLh("button",{key:k,type:"button",className:"llc-opt"+(sel===k?" on":""),"aria-pressed":sel===k,onClick:()=>setSel(k)},LLh("span",{className:"llc-art"},LLsvg(LLANIM[k],"ds2-anisvg")),LLh("b",null,a[1]),LLh("small",null,a[2]))})),
  LLh("button",{type:"button",className:"llc-go",disabled:!sel,onClick:()=>sel&&pick(sel)},sel?(first?"Welcome the ":"Choose the ")+llAniName(sel):"Tap an animal"),
  !first&&LLh("button",{type:"button",className:"llc-later",onClick:close},"Choose later in Discoveries")))}
/* ===== LinguaLecta: streak page (tap the flame on Home), freezes and the "Bentornato" note (14 Dec 2026) ===== */
var LLSTREAKR=[[3,"Prima scintilla","Your first spark."],[7,"Fiamma d'oro","A gold flame and your first streak freeze."],[10,"Choose an animal","Wolf, Hyena or Forest Hog."],[15,"Second animal","One of the two that are left."],[20,"Third animal","The last one of the group."],[30,"Legendary creature","Dragon, Kraken or Griffin, and a blue flame."],[60,"Second legendary","One of the two that are left."],[90,"Third legendary","The last legendary creature."],[100,"Fiamma viola","A purple flame and the Centurion look."],[365,"Un anno intero","A golden laurel on your profile."]];
function LStreakPage({e,onClose}){let I=llStreakInfo(e),n=I.n,best=I.best,fk=llFlameKind(n),t=new Date,mon=new Date(t);mon.setDate(t.getDate()-(t.getDay()+6)%7);
 (0,vn.useEffect)(()=>{let f=x=>x.key==="Escape"&&onClose();window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f)},[onClose]);
 let L=["L","M","M","G","V","S","D"],today=llDayKey(t);
 let week=L.map((l,k)=>{let d=new Date(mon);d.setDate(mon.getDate()+k);let key=llDayKey(d),on=I.S.has(key),fr=I.frozen.has(key),isT=key===today;return LLh("li",{key:k,className:"lsp-day"+(on?" on":"")+(fr?" fr":"")+(isT?" today":"")},LLh("span",{className:"lsp-dot"},on?LLsvg(llFlameSvg(fk==="grey"?"orange":fk,18),"lsp-dfl"):fr?LLsvg(LLSNOW,"lsp-dfl"):null),LLh("span",{className:"lsp-l"},l))});
 let nx=LLSTREAKR.find(r=>r[0]>best),togo=nx?Math.max(1,nx[0]-n):0,grp=nx?(nx[0]<=20&&nx[0]>=10?"streak":nx[0]>=30&&nx[0]<=90?"fantasy":""):"",anis=grp?LLANIMALS.filter(x=>x[3]===grp&&!llAniPicked().includes(x[0])).map(x=>x[0]):[];
 return LLh("div",{className:"lsp-back",role:"dialog","aria-label":"Your streak"},LLh("div",{className:"lsp"},
  LLh("button",{type:"button",className:"lsp-x","aria-label":"Close",onClick:onClose},"✕"),
  LLh("div",{className:"lsp-hero"},LLsvg(llFlameSvg(fk,70),"lsp-big"),LLh("b",{className:"lsp-n"},n),LLh("span",{className:"lsp-sub"},"giorni di fila · days in a row")),
  LLh("ol",{className:"lsp-card lsp-week"},week),
  nx&&LLh("div",{className:"lsp-card lsp-next"},LLh("span",{className:"lsp-kick"},"NEXT REWARD · "+nx[0]+" DAYS"),
   LLh("div",{className:"lsp-nrow"},anis.length?LLh("div",{className:"lsp-anis"},anis.map(k=>LLh("span",{key:k,className:"lsp-ani"},LLsvg(LLANIM[k],"ds2-anisvg")))):LLsvg(llFlameSvg(llFlameKind(nx[0]),34),"lsp-nfl"),
    LLh("span",null,togo===1?"1 more day: ":togo+" more days in a row: ",grp==="fantasy"?"choose a legendary creature.":grp?(nx[0]===10?"choose an animal.":"choose another animal."):nx[2])),
   LLh("span",{className:"lsp-bar"},LLh("i",{style:{width:Math.min(100,Math.round(100*n/nx[0]))+"%"}}))),
  LLh("ol",{className:"lsp-card lsp-ladder"},LLSTREAKR.map(([d,ti,tx])=>{let ok=best>=d;return LLh("li",{key:d,className:ok?"ok":""},LLsvg(llFlameSvg(ok?llFlameKind(d):"grey",20),"lsp-lfl"),LLh("b",null,d," days"),LLh("span",null,LLh("strong",null,ti),LLh("small",null,tx)),ok&&LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M5 12l5 5 9-10",fill:"none",stroke:"#2f6b3f",strokeWidth:2.6,strokeLinecap:"round",strokeLinejoin:"round"})))}))))}
function LFreezeNote(){let{state:E,ready:R}=oe(),[show,setShow]=(0,vn.useState)(null);
 (0,vn.useEffect)(()=>{if(R===!1||show)return;let I=llStreakInfo(E),y=new Date;y.setDate(y.getDate()-1);let k=llDayKey(y);let seen="";try{seen=localStorage.getItem("lingualecta:frzseen")||""}catch{}if(I.frozen.has(k)&&seen!==k&&I.n>0)setShow({k,n:I.n})},[E,R]);
 if(!show)return null;let close=()=>{try{localStorage.setItem("lingualecta:frzseen",show.k)}catch{}setShow(null)};
 return LLh("div",{className:"llc-back lfz",onClick:close},LLh("div",{className:"llc-card",role:"dialog","aria-label":"Bentornato! A freeze saved your streak",onClick:x=>x.stopPropagation()},
  LLh("div",{className:"lfz-top"},(0,pi.jsx)(LAniHead,{size:72,expression:"pleased"}),LLh("span",{className:"lfz-snow"},LLsvg(LLSNOW,"lfz-s"))),
  LLh("h2",null,"Bentornato!"),LLh("p",{className:"lfz-it"},"Ieri hai riposato: una pausa ha salvato la tua serie.",LLh("i",null,"You rested yesterday: a freeze saved your streak.")),
  LLh("span",{className:"lfz-pill"},LLsvg(llFlameSvg(llFlameKind(show.n),22),"hhf-fl"),show.n," giorni"),
  LLh("button",{type:"button",className:"llc-go",onClick:close},"Today's lesson")))}
function LTabs(){let e=Ox(),I=d=>(0,pi.jsx)("svg",{viewBox:"0 0 24 24",width:26,height:26,fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:d.map((x,k)=>(0,pi.jsx)("path",{d:x},k))}),
T=[{h:"/",l:"Home",on:e==="/",i:["M3 10.5 12 3l9 7.5","M5 9.5V21h5v-6h4v6h5V9.5"]},
{h:"/library",l:"Library",on:e.startsWith("/library")||e.startsWith("/topics")||e.startsWith("/courses")||e.startsWith("/classics"),i:["M4 4.5h5v15H4z","M10 4.5h5v15h-5z","M16 6l4-1 3 14-4 1z"]},
{h:"/atlas",l:"Discoveries",on:e.startsWith("/atlas"),i:["M7 4h10l4 5.5L12 21 3 9.5z","M3 9.5h18","M10 4 8 9.5 12 21l4-11.5L14 4"]},
{h:"/words",l:"Italian",on:["/words","/review","/quiz","/grammar","/notebook"].includes(e),flag:!0}];
return(0,pi.jsx)("nav",{className:"tabbar","aria-label":"Main",children:(0,pi.jsx)("div",{className:"tabbar-inner",children:T.map(t=>(0,pi.jsxs)(ae,{href:t.h,className:t.on?"tab active":"tab","aria-current":t.on?"page":void 0,children:[t.flag?(0,pi.jsxs)("svg",{viewBox:"0 0 26 26",width:26,height:26,"aria-hidden":"true",className:"tab-flag",children:[(0,pi.jsx)("rect",{x:3,y:6,width:20,height:14,rx:3.5,fill:"#fff"}),(0,pi.jsx)("path",{d:"M6.5 6h3.2v14H6.5A3.5 3.5 0 0 1 3 16.5v-7A3.5 3.5 0 0 1 6.5 6z",fill:"#009246"}),(0,pi.jsx)("path",{d:"M16.3 6h3.2A3.5 3.5 0 0 1 23 9.5v7a3.5 3.5 0 0 1-3.5 3.5h-3.2z",fill:"#ce2b37"}),(0,pi.jsx)("rect",{x:3,y:6,width:20,height:14,rx:3.5,fill:"none",stroke:"currentColor",strokeOpacity:.35,strokeWidth:1})]}):I(t.i),(0,pi.jsx)("span",{children:t.l})]},t.h))})})}
/* ===== parts that load when they are needed (27 Dec 2026) =====
   app/courses/<id>.js: the lessons of an old course, when one of them is opened.
   app/practice.js: example sentences for the practice pages; app/dictionary.js: the dictionary.
   The last two are fetched quietly once the first page is up. */
var LLWAITING={},LLDONE={};
function llLoad(file){return LLWAITING[file]||(LLWAITING[file]=new Promise((ok,no)=>{let s=document.createElement("script");s.src="app/"+file+".js";s.onload=()=>{LLDONE[file]=1;ok()};s.onerror=()=>{s.remove();delete LLWAITING[file];no()};document.head.appendChild(s)}))}
LLAPP.course=(id,stories)=>et(id).modules.forEach(m=>{let x=stories[m.id];if(x)["journey","journeyA1"].forEach(k=>{if(x[k]){Object.assign(m[k],x[k]);delete m[k].later}})});
function llStoryReady(id,mod){let m=et(id)&&nd(id,mod);return!m||![m.journey,m.journeyA1].some(j=>j&&j.later)}
function LLWait({need,view}){let[,again]=(0,LLR.useState)(0),[bad,setBad]=(0,LLR.useState)(!1),miss=need.filter(f=>!LLAPP[f]&&!LLDONE[f]),ok=!miss.length;
(0,LLR.useEffect)(()=>{if(ok||bad)return;let on=!0;Promise.all(miss.map(llLoad)).then(()=>on&&again(n=>n+1),()=>on&&setBad(!0));return()=>{on=!1}},[miss.join(),bad]);
if(ok)return view();
return(0,pi.jsx)("div",{className:"narrow section muted",children:bad?(0,pi.jsxs)(pi.Fragment,{children:[(0,pi.jsx)("p",{children:"This page couldn't load. Check your connection and try again."}),(0,pi.jsx)("button",{className:"btn",onClick:()=>setBad(!1),children:"Try again"})]}):"Loading\u2026"})}
addEventListener("load",()=>setTimeout(()=>["dictionary","practice"].forEach(f=>llLoad(f).catch(()=>{})),1500));
function QM(){let e=Jc(),a=e.split("/").filter(Boolean);try{if(a.length===0)return(0,pi.jsx)(LHome,{});if(e==="/library")return(0,pi.jsx)(Xv,{});if(a[0]==="courses"&&a.length===2)return(0,pi.jsx)(sb,{params:{courseId:a[1]}},e);if(a[0]==="courses"&&a.length===3)return(0,pi.jsx)(LLWait,{need:["dictionary",...llStoryReady(a[1],a[2])?[]:["courses/"+a[1]]],view:()=>(0,pi.jsx)(Sb,{params:{courseId:a[1],moduleId:a[2]}})},e);if(e==="/grammar")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LGrammar,{})},e);if(e==="/mywords")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LWords,{})},e);if(e==="/phrases")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LPhrases,{})},e);if(a[0]==="topics"&&a.length===2)return(0,pi.jsx)(LTopic,{params:{topicId:a[1]}},e);if(a[0]==="classics"&&a.length===2)return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(ClReader,{params:{bookId:a[1]}})},e);if(e==="/words"||e==="/review")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LItalian,{})},e);if(e==="/quiz")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(Nb,{})},e);if(e==="/notebook")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LItalian,{})},e);if(e==="/account")return(0,pi.jsx)(zb,{});if(e==="/atlas")return(0,pi.jsx)(Pb,{})}catch{}return(0,pi.jsx)(Eb,{})}
function YM(){return(0,pi.jsxs)(Mx,{children:[(0,pi.jsx)(Fx,{}),(0,pi.jsx)("main",{children:(0,pi.jsx)(QM,{})}),(0,pi.jsx)(LTabs,{}),(0,pi.jsx)(LAniCelebrate,{}),(0,pi.jsx)(LFreezeNote,{})]})}
(0,WC.createRoot)(document.getElementById("root")).render((0,pi.jsx)(YM,{}));
})(window.LLAPP=window.LLAPP||{});
;
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
