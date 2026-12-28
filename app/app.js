/* LinguaLecta, the main app: Home, Library, Discoveries, Italian, and the reader for the classics. */
(function(LLAPP){
var {E,F,Gr,He,Mb,Rb,WC,fi,pt,uu,we}=LLAPP.react;
var {$n,B_,Di,G_,H_,Ks,Ku,Ni,V_,Ys,fo}=LLAPP.grammar;
var {Dd,LLA2,LLBUST,LLCAL3,LLE2,LLE3,LLGCITY,LLGUIDE3,LLHF3,LLLB2,LLLOOK,LLMADE3,LLMIART,LLMU3,LLPAART,LLPAN3,LLSCAPE,LLSPACE0,LLSPACE1,LLSVG,LLWAY3,LLWILD3,LLWO3,rs}=LLAPP.pictures;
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
function Ki(e){var t,o,n,r;let a=(o=(t=Ni.find(s=>vo(e,s.id)!=="mastered"))==null?void 0:t.level)!=null?o:"B1",i=(r=(n=e.profile)==null?void 0:n.startLevel)!=null?r:"A1";return pt.indexOf(i)>pt.indexOf(a)?i:a}
function Js(e,a,i={}){return{word:e,en:a,due:new Date().toISOString(),intervalDays:0,ease:2.5,reps:0,...i}}
function kv(e,a){let{intervalDays:i,ease:t,reps:o}=e;a===0?(o=0,i=0,t=Math.max(1.3,t-.2)):(o+=1,o===1?i=a===3?3:1:o===2?i=a===1?3:6:i=Math.round(i*(a===1?1.2:a===3?t*1.3:t)),t=Math.max(1.3,t+(a===3?.15:a===1?-.15:0)));let n=new Date(Date.now()+(i===0?10*6e4:i*864e5)).toISOString();return{...e,intervalDays:i,ease:t,reps:o,due:n}}
var Rx=E(F()),Du="linguaviva:v1";
function Lx(){try{let e=localStorage.getItem(Du);if(e)return{...Gr(),...JSON.parse(e)}}catch{}return Gr()}
function kT(e){try{localStorage.setItem(Du,JSON.stringify(e))}catch{}}
var zx=()=>typeof crypto!="undefined"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;
var Ex=(0,fi.createContext)(null);
function Mx({children:e}){let[a,i]=(0,fi.useState)(Gr),[t,o]=(0,fi.useState)(!1),c=(0,fi.useCallback)(()=>{i(Lx()),o(!0)},[]);(0,fi.useEffect)(()=>{c()},[c]);let p=(0,fi.useRef)(a);p.current=a;let u=(0,fi.useCallback)(g=>{let b=g(p.current);p.current=b,i(b),kT(b)},[]),v={state:a,ready:t,setProfile(g,m){let b=new Date().toISOString();u(f=>{var h,y;return{...f,profile:{displayName:g,startLevel:m,createdAt:(y=(h=f.profile)==null?void 0:h.createdAt)!=null?y:b}}})},addMistake(g){let m={...g,id:zx(),createdAt:new Date().toISOString()};u(b=>({...b,mistakes:[m,...b.mistakes].slice(0,500)}))},removeMistake(g){u(m=>({...m,mistakes:m.mistakes.filter(b=>b.id!==g)}))},addCard(g,m,b={}){if(a.cards[g])return!1;let f=Js(g,m,b);return u(h=>h.cards[g]?h:{...h,cards:{...h.cards,[g]:f}}),!0},reviewCard(g,m){let b=a.cards[g];if(!b)return;let f=kv(b,m);u(h=>({...h,cards:{...h.cards,[g]:f}}))},advanceWord(g,m,b,f){var _,x;let h=(_=a.cards[g])!=null?_:f?Js(g,f.en,{...f,stage:0}):void 0;if(!h)return;let y=(x=h.stage)!=null?x:0,k={...kv(h,b?2:0),stage:b&&y===m?Math.min(4,y+1):y};u(N=>({...N,cards:{...N.cards,[g]:k}}))},removeCard(g){u(m=>{let b={...m.cards};return delete b[g],{...m,cards:b}})},resetGuest(){try{localStorage.removeItem(Du)}catch{}i(Gr())}};return(0,Rx.jsx)(Ex.Provider,{value:v,children:e})}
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
typeof window!="undefined"&&"speechSynthesis"in window&&(window.speechSynthesis.onvoiceschanged=()=>{Zc=Bx()});
var Ou=E(we());
function je(){let[e,a]=(0,Ou.useState)(!1);return(0,Ou.useEffect)(()=>a(ju()),[]),e}
var Zs=E(F());
function Ne({size:e=16}){return(0,Zs.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Zs.jsx)("path",{d:"M11 5 6 9H2v6h4l5 4V5z"}),(0,Zs.jsx)("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),(0,Zs.jsx)("path",{d:"M19 5a10 10 0 0 1 0 14"})]})}
/* the course list: lessons/shared/ll-courses.js, and the planned courses in app/catalog.js */
var da=LLAPP.catalog,al=e=>!!e.externalHref||e.modules.some(a=>!a.comingSoon);
/* a course with its own lesson page: /courses/<id> goes there */
function llNewPage(id){let c=et(id);return c&&c.externalHref||""}
function et(e){return da.find(a=>a.id===e)}
function il(e){return[e.journeyA1,e.journey].filter(a=>!!a)}
function ht(e){return e.blocks.flatMap(a=>a.type==="more"?[a,...a.blocks]:[a])}
var z_="A-Za-z\xC0-\xD6\xD8-\xF6\xF8-\xFF\u0100-\u017E",Z3=new RegExp(`(a\\.C\\.|d\\.C\\.)|([${z_}]+['\u2019]?)(~[a-z0-9]+)?|([{}])|([^${z_}{}]+)`,"g");
function ir(e){var t;let a=[],i=!1;for(let o of e.matchAll(Z3))if(o[1])a.push({kind:"word",text:o[1],key:o[1].toLowerCase(),target:i});else if(o[2]){let n=o[2].replace("\u2019","'"),r=n.toLowerCase()+((t=o[3])!=null?t:"");a.push({kind:"word",text:n,key:r,target:i})}else o[4]?i=o[4]==="{":o[5]&&a.push({kind:"punct",text:o[5],target:i});return a}
function Ye(e){return e.replace(/[{}]/g,"").replace(/~[a-z0-9]+/g,"")}
var Rv=null;
function eP(){let e=new Map;for(let a of LLAPP.dictionary.L_)for(let i of a.split(`
`)){let t=i.trim();if(!t||t.startsWith("#"))continue;let[o,n,r,s]=t.split("|").map(c=>c.trim()),l=o.toLowerCase(),d=o.replace(/~.*$/,"");e.set(l,{form:d,lemma:n==="="||!n?d:n,en:r,tag:s!=null?s:""})}return e}
function aP(){return LLAPP.dictionary?Rv||(Rv=eP()):new Map}
function Ao(e){var i;let a=aP(),k=e.replace(/~[a-z0-9]+$/,"");return(i=a.get(e))!=null?i:a.get(k)||(typeof GLOSS!=="undefined"&&GLOSS[k]?{en:GLOSS[k],lemma:LEMMA[k]||k,tag:""}:void 0)}
var iP={n:"noun",propn:"proper noun",v:"verb",adj:"adjective",adv:"adverb",art:"article",prep:"preposition","prep+art":"preposition + article",pron:"pronoun",rel:"relative pronoun",refl:"reflexive pronoun",conj:"conjunction",num:"number",interj:"interjection",det:"determiner",poss:"possessive",m:"masculine",f:"feminine",s:"singular",pl:"plural",inf:"infinitive",pres:"present",pp:"past participle",pr:"passato remoto",impf:"imperfect",fut:"future",cond:"conditional",cong:"subjunctive",congimpf:"imperfect subjunctive",imp:"imperative",ger:"gerund",aux:"auxiliary","1s":"1st person sing.","2s":"2nd person sing.","3s":"3rd person sing.","1p":"1st person pl.","2p":"2nd person pl.","3p":"3rd person pl.",comp:"comparative",sup:"superlative",dir:"direct object",ind:"indirect object",part:"particle",impers:"impersonal",pass:"passive"};
function an(e){if(!e)return"";let[a,i]=e.split(":"),t=a.trim().split(/\s+/).map(o=>{var n;return(n=iP[o])!=null?n:o}).join(", ");return i?`${t} (${i.trim()})`:t}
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
function W_(e,a){let i=[],t=new Set;for(let o of a)for(let{s:n}of Yu(o,e)){let r=pP(e,n.it);!r||t.has(r.sentence)||(t.add(r.sentence),i.push({id:`s:${e.id}:${o.id}:${n.id}`,type:"choice",source:"grammar",prompt:r.sentence,en:n.en,options:r.choices,answer:r.answer,stepId:e.id}))}return i}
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
var Br="Creative Commons, source not recorded yet",tm=[{id:"luoghi",title:"Places & Travel",titleIt:"Luoghi e viaggi",blurb:"Cities, coasts and journeys, and the Italian you need on the road.",motif:"road",hue:"lapis",photo:{src:"images/3b520a86cea9.avif",alt:"The colourful houses of Positano climbing a green cliff above the blue sea",position:"center 50%",credit:"Bernard Gagnon, CC BY 4.0, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Positano_(Italy)_03.jpg"},soon:[]},{id:"storia",title:"History",titleIt:"Storia",blurb:"Emperors, artists and ordinary people, from Pompeii to the Renaissance.",motif:"column",hue:"terracotta",photo:{src:"images/475ece5c3673.avif",alt:"The Parthenon on the Acropolis of Athens against a deep blue sky",position:"center 40%",credit:Br},soon:[]},{id:"scienza",title:"Science & Technology",titleIt:"Scienza e tecnologia",blurb:"The discoveries and inventions that are changing how we live.",motif:"flask",hue:"olive",photo:{src:"images/73aef65e5eec.avif",alt:"Two young scientists in lab coats and safety glasses working with a pipette at a laboratory bench",position:"center 40%",credit:Br},soon:[]},{id:"business",title:"Business",titleIt:"Economia e impresa",blurb:"Brands, founders and the stories behind famous products.",motif:"bag",hue:"gold",photo:{src:"images/075d0ac2018a.avif",alt:"A stack of coins on colourful banknotes",position:"center 55%",credit:Br},soon:[]},{id:"cultura",title:"Culture & Cuisine",titleIt:"Cultura e cucina",blurb:"Food, fashion and traditions, and why Italians care so much about them.",motif:"cup",hue:"lapis",photo:{src:"images/c856ce7107e0.avif",alt:"A pizza with tomatoes, olives, basil and cured ham",position:"center 50%",credit:Br},soon:[]},{id:"natura",title:"Nature",titleIt:"Natura",blurb:"Volcanoes, islands, animals and the deep history of our planet.",motif:"leaf",hue:"olive",photo:{src:"images/8831729f0520.avif",alt:"A Tyrannosaurus rex in a forest of ferns and conifers, with mountains behind",position:"center 35%",credit:"AI-generated illustration"},soon:[]},{id:"filosofia",title:"Philosophy & Psychology",titleIt:"Filosofia e psicologia",blurb:"Big questions, from the thinkers of ancient Athens to the science of the mind.",motif:"column",hue:"gold",photo:{src:"images/2c742f916d27.avif",alt:"Raphael's fresco The School of Athens: philosophers talking under a great arched hall",position:"center 40%",credit:"Raphael, The School of Athens, public domain, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"},soon:[]},{id:"miti",title:"Myths & Legends",titleIt:"Miti e leggende",blurb:"Gods, heroes and monsters, from Rome's she-wolf to the legends of every town.",motif:"mask",hue:"terracotta",photo:{src:"images/2014e010c233.avif",alt:"The bronze Capitoline She-wolf feeding the twins Romulus and Remus",position:"center 45%",credit:"Daderot, public domain, via Wikimedia Commons",source:"https://commons.wikimedia.org/wiki/File:Capitoline_she-wolf_-_Musei_Capitolini_-_Rome,_Italy_-_DSC05797.jpg"},soon:[]},{id:"arte",title:"Art & Literature",titleIt:"Arte e letteratura",blurb:"Painters and poets, from Dante and Botticelli to Elena Ferrante: the works that shaped Italy and the world.",motif:"book",hue:"gold",soon:[],photo:{src:"images/sv-hayez.avif",alt:"A painting: a man in a brown cloak and hat kisses a woman in a pale blue silk dress",position:"center 35%",credit:"Francesco Hayez, «Il bacio», 1859, Wikimedia Commons",license:"Public domain",source:"https://commons.wikimedia.org/wiki/File:El_Beso_(Pinacoteca_de_Brera,_Mil%C3%A1n,_1859).jpg"},classics:["pinocchio"]},{id:"pop",title:"Film, Music & Pop Culture",titleIt:"Cinema, musica e cultura pop",blurb:"Films, songs, series and the dragons, vampires and robots we all know: the stories behind the stories we love.",motif:"star",hue:"lapis",photo:{src:"images/topic-pop.jpg",alt:"A singer in a long golden dress on a rock on a concert stage, with red sparks of light all around her",position:"center 40%",credit:"Wojciech Pędzich, Wikimedia Commons",license:"CC BY 4.0",source:"https://commons.wikimedia.org/wiki/File:Alyona_alyona_and_Jerry_Heil,_final,,_Eurovision_2024_08.jpg"},soon:[]},{id:"sport",title:"Sports",titleIt:"Sport",blurb:"Football, cycling, Formula 1 and the passions that stop a whole country.",motif:"road",hue:"olive",soon:[],photo:{src:"images/1a91890e368b.avif",alt:"A tennis player in a blue shirt tossing the ball up to serve on a red clay court",position:"center 30%",credit:Br}},{id:"attualita",title:"Current Affairs",titleIt:"Attualità",blurb:"Politics, power and the news behind the headlines, in Italy and around the world.",motif:"compass",hue:"terracotta",soon:[],photo:{src:"images/47c2a4d8ff2d.avif",alt:"A politician speaking at a lectern, in front of a glowing red market chart",position:"center 30%",credit:Br},comingSoon:!0}],tr=e=>tm.find(a=>a.id===e),om=e=>[...da.filter(a=>a.topicId===e),...da.filter(a=>{var i;return(i=a.alsoIn)==null?void 0:i.includes(e)})];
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
function mI({index:e}){let[a,i]=(0,rm.useState)(""),t=(0,rm.useMemo)(()=>pI(e,a),[e,a]),z=(0,rm.useMemo)(()=>LLScenes.find(a),[a]),[more,setMore]=(0,rm.useState)(!1),o=a.trim().length>=2;return(0,Xa.jsxs)("div",{className:"course-search",role:"search",children:[(0,Xa.jsxs)("label",{className:"cs-box",children:[(0,Xa.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"cs-icon",children:[(0,Xa.jsx)("circle",{cx:"11",cy:"11",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),(0,Xa.jsx)("path",{d:"M16 16l4.5 4.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),(0,Xa.jsx)("span",{className:"sr-only",children:"Search the courses and scenes"}),(0,Xa.jsx)("input",{type:"search",value:a,onChange:n=>{i(n.target.value);setMore(!1)},placeholder:"Search a topic, e.g. gladiators",autoComplete:"off"})]}),o&&(0,Xa.jsx)("div",{className:"cs-results","aria-live":"polite",children:t.length+z.length===0?(0,Xa.jsxs)("p",{className:"small muted cs-none",children:["Nothing about \xAB",a.trim(),"\xBB yet. Try another word."]}):[t.length>0&&LLh("h2",{key:"ch"},"Courses"),t.length>0&&LLh("ul",{key:"c"},t.map(({e:n})=>LLh("li",{key:n.id},LLh(ae,{href:`/courses/${n.id}`,className:"cs-hit"},n.photo?LLh("img",{src:llSmall(n.photo),onError:llFull(n.photo),alt:""}):LLh("i",{className:"cs-np"}),LLh("span",{className:"cs-t"},LLh("b",{lang:"it"},uI(n.titleIt)),LLh("span",null,uI(n.title),!n.ready&&" \xB7 coming soon")),LLh("em",null,"Course"))))),
 z.length>0&&LLh("h2",{key:"sh"},"Scenes"),z.length>0&&LLh("ul",{key:"s"},(more?z:z.slice(0,3)).map(n=>LLh("li",{key:n.k},LLh("a",{href:`scenes/?s=${n.k}&from=library`,className:"cs-hit scene"},LLh("i",{dangerouslySetInnerHTML:{__html:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LLScenes.CIAK}</svg>`}}),LLh("span",{className:"cs-t"},LLh("b",{lang:"it"},n.it),LLh("span",null,n.en," \xB7 ",n.min,"\xA0min")),LLh("em",null,"Scene"))))),z.length>3&&!more&&LLh("button",{key:"m",type:"button",className:"cs-more",onClick:()=>setMore(!0)},"Show all ",z.length," scenes")]})]})}
var La=E(F()),MP=da.map(e=>{var i,t,o;let a=[e.topicId,...(i=e.alsoIn)!=null?i:[]].map(tr).filter(n=>n!==void 0);return{id:e.id,titleIt:e.titleIt,title:e.title,tagline:e.tagline,topic:(o=(t=a[0])==null?void 0:t.title)!=null?o:"",ready:al(e),photo:e.photo&&e.photo.src,fields:[`${e.titleIt} ${e.title}`,[e.tagline,...a.flatMap(n=>[n.title,n.titleIt])].join(" "),e.modules.flatMap(n=>[n.title,n.titleEn]).join(" "),[e.description,...e.modules.map(n=>n.blurb)].join(" ")]}});
function Xv(){return(0,La.jsx)("div",{className:"wrap lib",children:(0,La.jsxs)("section",{className:"section home-gallery lib-gallery",id:"courses",children:[(0,La.jsx)(mI,{index:MP}),(0,La.jsx)(LLib,{})]})})}
var qi=E(F());
function ld({href:e,n:a,title:i,titleEn:t,motif:o,hue:n,image:r,status:s,soon:l}){let d=(0,qi.jsxs)(qi.Fragment,{children:[r?(0,qi.jsx)("img",{className:"mt-img",src:r.src,alt:r.alt,loading:"lazy"}):(0,qi.jsx)("span",{className:`mt-drawn hue-${n}`,"aria-hidden":"true",children:(0,qi.jsx)(on,{name:o,className:"mt-motif"})}),s&&(0,qi.jsx)("span",{className:"mt-status",children:s}),(0,qi.jsxs)("span",{className:"mt-text",children:[(0,qi.jsxs)("span",{className:"mt-num",children:["Modulo ",a]}),(0,qi.jsx)("span",{className:"mt-title",children:i}),(0,qi.jsx)("span",{className:"mt-en",children:t})]})]});return e&&!l?(0,qi.jsx)(ae,{href:e,className:"module-tile",children:d}):(0,qi.jsx)("div",{className:"module-tile soon","aria-disabled":"true",children:d})}
var Ke=E(F());
function fI({courseId:e}){let a=et(e),{ready:t}=oe();if(!t)return(0,Ke.jsx)("div",{className:"wrap section muted",children:"Loading\u2026"});let o=tr(a.topicId);return(0,Ke.jsxs)("div",{className:"wrap",children:[(0,Ke.jsx)("section",{className:"course-hero",children:(0,Ke.jsxs)("div",{children:[(0,Ke.jsxs)("nav",{className:"small muted crumbs","aria-label":"Breadcrumb",children:[(0,Ke.jsx)(ae,{href:"/library#courses",children:"Topic gallery"}),o&&(0,Ke.jsxs)(Ke.Fragment,{children:[" ","\xB7 ",(0,Ke.jsx)(ae,{href:`/topics/${o.id}`,children:o.title})]})]}),(0,Ke.jsx)("h1",{style:{marginBottom:8},children:a.titleIt}),(0,Ke.jsx)("p",{className:"serif",style:{fontSize:"1.25rem",fontStyle:"italic",color:"var(--ink-2)"},children:a.title}),(0,Ke.jsx)("p",{className:"muted",style:{maxWidth:640},children:Uu(a.description)})]})}),(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsx)("div",{className:"section-head",style:{marginTop:8},children:(0,Ke.jsxs)("div",{children:[(0,Ke.jsx)("h2",{children:"Modules"}),(0,Ke.jsx)("p",{className:"muted",style:{margin:0},children:"The lessons of this course are being written. Here is what's coming."})]})}),(0,Ke.jsx)("div",{className:"module-grid",style:{marginBottom:48},children:a.modules.map(s=>(0,Ke.jsx)(gI,{m:s,hue:a.hue},s.id))})]})]})}
function gI({m:e,hue:a}){return(0,Ke.jsx)(ld,{n:e.n,title:e.title,titleEn:e.titleEn,motif:e.motif,hue:a,soon:!0,status:(0,Ke.jsx)("span",{className:"status soon-badge",children:"Coming soon"})})}
var I=E(F()),sn=500;
var re="#2f261d";
var to=E(we()),LI=E(uu());
var ci=E(we());
var oo=E(F());
function ba({open:e,onClick:a,label:i="Show the English translation"}){return(0,oo.jsx)("button",{type:"button",className:"en-toggle","aria-pressed":e,"aria-label":i,onClick:a,children:"EN"})}
var T=E(F());
var rb=E(F());
function sb({params:e}){let to=llNewPage(e.courseId);if(to){location.replace(to);return null}let a=et(e.courseId);if(!a)return(0,rb.jsx)(Eb,{});return(0,rb.jsx)(fI,{courseId:a.id})}
var Dt=E(we());
var pe=E(F()),pn=(0,Dt.createContext)(null);
function ge(){let e=(0,Dt.useContext)(pn);if(!e)throw new Error("useLesson outside a lesson");return e}
var ZI="linguaviva:prefs",e2={fox:!0,motion:!0};
function Nd(){let[e,a]=(0,Dt.useState)(e2);return(0,Dt.useEffect)(()=>{try{let o=localStorage.getItem(ZI);o&&a({...e2,...JSON.parse(o)})}catch{}let t=o=>a(o.detail);return window.addEventListener("lv-prefs",t),()=>window.removeEventListener("lv-prefs",t)},[]),[e,t=>{let o={...e,...t};a(o);try{localStorage.setItem(ZI,JSON.stringify(o))}catch{}window.dispatchEvent(new CustomEvent("lv-prefs",{detail:o}))}]}
function RxTip(t,l){try{var k="linguaviva:tips",d=JSON.parse(localStorage.getItem(k)||"{}"),a=d[t]||[];if(a.includes(l))return!0;if(a.length>=2)return!1;a.push(l);d[t]=a;localStorage.setItem(k,JSON.stringify(d));return!0}catch(e){return!0}}
function un({line:e,optional:a=!0,side:i="right",children:t,tip:tp,lesson:ls}){let[o]=Nd(),[n,r]=(0,Dt.useState)(!1),[tk]=(0,Dt.useState)(()=>tp?RxTip(tp,ls||""):!0);return n||!tk||a&&!o.fox?null:(0,pe.jsxs)("aside",{className:`foxpop ${i} ${o.motion?"anim":""}`,"aria-label":"Tip from the fox",children:[(0,pe.jsx)(Pe,{size:64,expression:e.expression,className:"foxpop-fox"}),(0,pe.jsxs)("div",{className:"foxpop-bubble",children:[(0,pe.jsx)("p",{children:e.text}),t,a&&(0,pe.jsx)("button",{className:"foxpop-close","aria-label":"Dismiss the fox's tip",onClick:()=>r(!0),children:"\u2715"})]})]})}
function na({onShow:e}){return(0,pe.jsx)("button",{type:"button",className:"link-btn small show-answer",onClick:e,children:"Show answer"})}
function ma({text:e,rate:a=.9,label:i="Listen"}){return je()?(0,pe.jsx)("button",{className:"say","aria-label":i,onClick:()=>xe(Ye(e),a),children:(0,pe.jsx)(Ne,{size:16})}):null}
function bi(e,a){let i=[...e],t=a;for(let o=i.length-1;o>0;o--){t=(t*9301+49297)%233280;let n=Math.floor(t/233280*(o+1));[i[o],i[n]]=[i[n],i[o]]}return i}
var Wi=e=>[...e].reduce((a,i)=>a+i.charCodeAt(0),7);
function ze({it:e,en:a,id:i,className:t="ix-q",as:o="h3",say:n=!0}){let[r,s]=(0,Dt.useState)(!1);return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)(o,{id:i,className:t,lang:"it",children:[e,n&&(0,pe.jsxs)(pe.Fragment,{children:[" ",(0,pe.jsx)(ma,{text:e})]}),a&&(0,pe.jsxs)(pe.Fragment,{children:[" ",(0,pe.jsx)(ba,{open:r,onClick:()=>s(!r)})]})]}),a&&r&&(0,pe.jsx)("span",{className:"en-reveal",children:a})]})}
var t2=[{it:"Perfetto!",en:"Perfect!"},{it:"Bravissimo!",en:"Brilliant!"},{it:"Tutto giusto!",en:"All correct!"},{it:"Fantastico!",en:"Fantastic!"},{it:"Complimenti!",en:"Well done!"}];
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
var yi=E(we());
var sa=E(F());
function y2({id:e,words:a}){let{result:i,done:t}=ge(),{advanceWord:o}=oe(),n=je(),r=t.has(e),s=(0,yi.useMemo)(()=>bi(a.map((S,C)=>C),Wi(e+a.map(S=>S.it).join())),[e,a]),[l,d]=(0,yi.useState)(r?a.map((S,C)=>C):[]),[c,p]=(0,yi.useState)(null),[u,v]=(0,yi.useState)(null),[g,m]=(0,yi.useState)(0),b=(0,yi.useRef)();(0,yi.useEffect)(()=>()=>clearTimeout(b.current),[]);let f=S=>{p(S),v(null),xe(a[S].it,.85)},h=S=>{c===null||l.includes(S)||(S===c?(d(C=>[...C,S]),p(null)):(m(C=>C+1),v(S),b.current=setTimeout(()=>v(null),900)))},y=(0,yi.useMemo)(()=>bi(a.map((S,C)=>C),Wi(e)+3),[e,a]),[k,_]=(0,yi.useState)(r?a.length:0),[x,N]=(0,yi.useState)(null),[R,P]=(0,yi.useState)(r),[hd,setHd]=(0,yi.useState)(r?a.map((S,C)=>C):[]),[sk,setSk]=(0,yi.useState)(!1),z=l.length===a.length,H=!n||k>=a.length,V=y[k];(0,yi.useEffect)(()=>{if(!1){let S=setTimeout(()=>xe(a[y[k]].it,.85),350);return()=>clearTimeout(S)}},[z,k,n,a,y,r]);let q=S=>{S===V?(_(C=>C+1),N(null),setHd(C=>[...C,S])):(m(C=>C+1),N(S))};return(0,yi.useEffect)(()=>{var S,C;if(!(!z||R)){for(let O of a)o(O.it,0,!0,{en:O.en,kind:O.kind,example:(S=O.example)==null?void 0:S.it,sentenceEn:(C=O.example)==null?void 0:C.en});P(!0),i(e,g===0)}},[z,H,R,a,o,i,e,g]),(0,sa.jsxs)(sa.Fragment,{children:[n&&(0,sa.jsxs)("section",{className:"ix ix-words ix-listen","aria-labelledby":`${e}-lq`,children:[(0,sa.jsx)(ze,{id:`${e}-lq`,it:"Ascolta e tocca la parola!",en:"Listen and tap the word!",say:!1}),sk?(0,sa.jsxs)("p",{className:"small muted",children:["Skipped for now. ",(0,sa.jsx)("button",{className:"link-btn small",onClick:()=>setSk(!1),children:"Listen now"})]}):(0,sa.jsxs)(sa.Fragment,{children:[!H&&(0,sa.jsxs)("div",{className:"row",style:{gap:8,margin:"4px 0 12px"},children:[(0,sa.jsxs)("button",{className:"btn sm",onClick:()=>xe(a[V].it,.8),"aria-label":"Listen again",children:[(0,sa.jsx)(Ne,{size:16})," Ascolta"]}),(0,sa.jsxs)("span",{className:"small muted","aria-live":"polite",children:[k+1," / ",a.length]}),(0,sa.jsx)("button",{className:"btn sm ghost",onClick:()=>setSk(!0),children:"Skip"})]}),(0,sa.jsx)("div",{className:"mem-pick",role:"group","aria-label":"Words",children:a.map((S,C)=>(0,sa.jsx)("button",{className:`match-item ${hd.includes(C)?"ok":""} ${x===C?"miss":""}`,disabled:hd.includes(C)||H,onClick:()=>q(C),lang:"it",children:S.it},S.it))})]})]}),(0,sa.jsxs)("section",{className:"ix ix-words","aria-labelledby":`${e}-q`,children:[!z&&(0,sa.jsxs)(sa.Fragment,{children:[(0,sa.jsx)(ze,{id:`${e}-q`,it:"Abbina le parole!",en:"Match the words with their meaning."}),(0,sa.jsxs)("div",{className:"match-cols",children:[(0,sa.jsx)("div",{className:"match-col",role:"group","aria-label":"Italian words",children:a.map((S,C)=>(0,sa.jsx)("button",{className:`match-item ${c===C?"sel":""} ${l.includes(C)?"ok":""}`,"aria-pressed":c===C,disabled:l.includes(C),onClick:()=>f(C),children:(0,sa.jsx)("span",{lang:"it",children:S.it})},S.it))}),(0,sa.jsx)("div",{className:"match-col",role:"group","aria-label":"Meanings",children:s.map(S=>(0,sa.jsx)("button",{className:`match-item right ${l.includes(S)?"ok":""} ${u===S?"miss":""}`,disabled:l.includes(S)||c===null,onClick:()=>h(S),children:a[S].en},S))})]}),(0,sa.jsx)("div",{className:"row",children:(0,sa.jsx)(na,{onShow:()=>{m(S=>S+1),d(a.map((S,C)=>C))}})})]}),z&&(0,sa.jsxs)("div",{className:"words-done",children:[(0,sa.jsx)(ze,{as:"p",className:"serif reveal-it",it:"Bravo! Le trovi in My Words.",en:"Well done! You'll find them in My Words.",say:!1}),(0,sa.jsx)("ul",{className:"words-done-list",children:a.map(S=>(0,sa.jsx)("li",{children:(0,sa.jsx)(ze,{as:"span",className:"serif",it:S.it,en:S.en})},S.it))})]})]})]})}
var Li=E(we());
var B=E(F()),w2="0,-31 12,-25 12,-11 0,-5 -12,-11 -12,-25";
function k2({stripes:e}){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("path",{className:"bact-ph-leg",d:"M-5 19 L-14 11 L-19 26 M5 19 L14 11 L19 26 M-3 20 L-8 15 L-9 26 M3 20 L8 15 L9 26"}),(0,B.jsx)("rect",{className:"bact-ph-tail",x:"-5",y:"-3",width:"10",height:"21",rx:"1.5"}),e&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("rect",{className:"bact-ph-s1",x:"-5",y:"0.6",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-s2",x:"-5",y:"6.2",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-s3",x:"-5",y:"11.8",width:"10",height:"3.8"}),(0,B.jsx)("rect",{className:"bact-ph-tail-edge",x:"-5",y:"-3",width:"10",height:"21",rx:"1.5"})]}),(0,B.jsx)("rect",{className:"bact-ph-plate",x:"-8",y:"17",width:"16",height:"4",rx:"2"}),(0,B.jsx)("rect",{className:"bact-ph-plate",x:"-6.5",y:"-6",width:"13",height:"4",rx:"2"})]})}
function is({stripes:e=!1}){return(0,B.jsxs)("g",{children:[(0,B.jsx)(k2,{stripes:e}),(0,B.jsx)("polygon",{className:"bact-ph-head",points:w2}),(0,B.jsx)("path",{className:"bact-ph-facet",d:"M-12 -25 L0 -19 L12 -25 M0 -19 V-5"})]})}
function as({x:e,y:a,r:i=0,s:t=1,children:o,className:n}){return(0,B.jsx)("g",{className:n,transform:`translate(${e} ${a}) rotate(${i}) scale(${t})`,children:o})}
var LE="M-26 0 C-26 -16 -8 -6 0 -13 C10 -21 28 -14 26 0 C24 14 10 6 0 13 C-10 20 -26 16 -26 0 Z";
function x2({art:e}){switch(e){case"yogurt":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art",children:[(0,B.jsx)("ellipse",{cx:"80",cy:"150",rx:"62",ry:"6",className:"bact-shadow"}),(0,B.jsx)("path",{d:"M30 80 L40 140 Q41 150 52 150 H108 Q119 150 120 140 L130 80 Z",className:"bact-cup"}),(0,B.jsx)("path",{d:"M34.5 104 H125.5 L121.5 128 H38.5 Z",className:"bact-cup-label"}),(0,B.jsx)("circle",{cx:"80",cy:"116",r:"7",className:"bact-cup-mark"}),(0,B.jsx)("ellipse",{cx:"80",cy:"80",rx:"50",ry:"12",className:"bact-cup"}),(0,B.jsx)("ellipse",{cx:"80",cy:"81",rx:"43",ry:"8.5",className:"bact-yogurt"}),(0,B.jsx)("path",{d:"M58 82 q10 -7 20 -1 t22 -2",className:"bact-swirl"}),(0,B.jsx)("path",{d:"M150 50 L190 16",className:"bact-spoon-handle"}),(0,B.jsx)("ellipse",{cx:"136",cy:"56",rx:"27",ry:"15",transform:"rotate(-24 136 56)",className:"bact-spoon"}),(0,B.jsx)("path",{d:"M113 60 C110 44 128 34 142 36 C156 36 162 48 156 56 C150 68 120 74 113 60 Z",className:"bact-yogurt"}),[[124,56,20],[134,46,-30],[142,56,70],[150,46,10],[130,63,-10],[146,42,60]].map(([a,i,t],o)=>(0,B.jsx)("rect",{x:a-3.2,y:i-1.6,width:"6.4",height:"3.2",rx:"1.6",transform:`rotate(${t} ${a} ${i})`,className:"bact-germ"},o)),[[62,80],[92,84],[104,78]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"1.3",className:"bact-germ"},t)),(0,B.jsx)("circle",{cx:"136",cy:"52",r:"31",className:"z-target-ring"})]});case"bacterium":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art",children:[(0,B.jsx)("path",{d:"M160 84 q8 -14 14 0 t12 0 t10 -4",className:"bact-flagellum"}),(0,B.jsx)("path",{d:"M40 42 L36 31 M70 40 V28 M104 40 L106 28 M136 44 L142 33 M44 119 L40 130 M76 121 V133 M110 121 L112 133 M138 117 L144 127",className:"bact-pili"}),(0,B.jsx)("rect",{x:"14",y:"40",width:"150",height:"81",rx:"40.5",className:"bact-wall"}),(0,B.jsx)("rect",{x:"21",y:"47",width:"136",height:"67",rx:"33.5",className:"bact-inside"}),(0,B.jsx)(as,{x:88,y:80,s:1.35,children:(0,B.jsx)("path",{d:LE,className:"bact-dna"})}),[[40,70],[46,94],[134,66],[140,90],[66,60],[116,102],[72,104],[112,58]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"2.6",className:"bact-dot"},t))]});case"phage-land":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("path",{d:"M-10 170 V131 Q100 104 210 131 V170 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M-10 170 V139 Q100 112 210 139 V170 Z",className:"bact-inside"}),(0,B.jsx)("path",{d:"M22 150 q14 -12 28 -2 t26 0",className:"bact-dna"}),(0,B.jsx)("path",{d:"M150 150 q10 -10 22 -3 t20 -2",className:"bact-dna"}),(0,B.jsx)("path",{d:"M100 110 q-7 9 0 18 t0 18",className:"bact-inject"}),(0,B.jsx)("path",{d:"M66 8 v13 M134 8 v13 M56 24 v9 M144 24 v9",className:"bact-motion"}),(0,B.jsxs)(as,{x:100,y:71.5,s:1.8,children:[(0,B.jsx)(is,{}),(0,B.jsx)("path",{d:"M-5 -21 q5 -5 6 1 t5 2 M-5 -13 q4 -4 9 0",className:"bact-ph-dna"})]}),(0,B.jsx)(as,{x:172,y:52,s:.62,r:8,className:"bact-far",children:(0,B.jsx)(is,{})}),(0,B.jsx)(as,{x:26,y:40,s:.5,r:-10,className:"bact-far",children:(0,B.jsx)(is,{})})]});case"phage-copies":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("rect",{x:"6",y:"22",width:"188",height:"116",rx:"58",className:"bact-wall"}),(0,B.jsx)("rect",{x:"13",y:"29",width:"174",height:"102",rx:"51",className:"bact-inside"}),(0,B.jsx)("path",{d:"M34 66 q8 -8 16 0 M150 112 q8 6 16 -2 M96 120 q8 -6 14 2 M158 60 q6 -8 14 -2",className:"bact-dna bact-broken"}),[[104,80,40],[136,86,-30],[64,110,80],[68,50,-60]].map(([a,i,t],o)=>(0,B.jsx)("rect",{x:a-2.5,y:i-8,width:"5",height:"16",rx:"1.5",transform:`rotate(${t} ${a} ${i})`,className:"bact-ph-tail"},o)),[[118,50,20],[150,104,-15],[34,86,10],[98,100,-25]].map(([a,i,t],o)=>(0,B.jsxs)(as,{x:a,y:i+9,r:t,s:.5,children:[(0,B.jsx)("polygon",{className:"bact-ph-head",points:w2}),(0,B.jsx)("path",{className:"bact-ph-facet",d:"M-12 -25 L0 -19 L12 -25 M0 -19 V-5"})]},o)),[[52,70,-25],[88,62,12],[124,110,170],[160,78,35],[76,92,-75],[130,68,-12]].map(([a,i,t],o)=>(0,B.jsx)(as,{x:a,y:i,r:t,s:.5,children:(0,B.jsx)(is,{})},o)),[[44,104],[108,42],[170,96],[146,44],[84,118]].map(([a,i],t)=>(0,B.jsx)("circle",{cx:a,cy:i,r:"2.2",className:"bact-dot"},t))]});case"burst":return(0,B.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art bact-art bact-c-red",children:[(0,B.jsx)("polygon",{className:"bact-flash",points:"100,40 109,58 128,50 124,70 146,80 124,90 128,110 109,102 100,120 91,102 72,110 76,90 54,80 76,70 72,50 91,58"}),(0,B.jsxs)("g",{transform:"rotate(-9 40 80) translate(-6 0)",children:[(0,B.jsx)("path",{d:"M72 50 H42 A30 30 0 0 0 42 110 H72 L63 99 L76 89 L62 77 L74 64 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M40 66 q8 -8 16 0 t-4 16",className:"bact-dna bact-broken"})]}),(0,B.jsxs)("g",{transform:"rotate(9 160 80) translate(6 0)",children:[(0,B.jsx)("path",{d:"M128 50 H158 A30 30 0 0 1 158 110 H128 L137 99 L124 89 L138 77 L126 64 Z",className:"bact-wall"}),(0,B.jsx)("path",{d:"M146 96 q8 6 14 -4",className:"bact-dna bact-broken"})]}),(0,B.jsx)("path",{d:"M100 66 v-10 M100 94 v10 M88 70 l-6 -8 M112 70 l6 -8 M88 90 l-6 8 M112 90 l6 8",className:"bact-motion"}),[[100,26,0,.6],[66,30,-32,.5],[136,32,32,.5],[100,134,180,.6],[64,130,212,.5],[136,130,148,.5]].map(([a,i,t,o],n)=>(0,B.jsx)(as,{x:a,y:i,r:t,s:o,children:(0,B.jsx)(is,{})},n))]})}}
var W=E(F()),dr={A:"b-a",T:"b-t",C:"b-c",G:"b-g"};
function PE({art:e}){switch(e){case"body":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsxs)("g",{className:"z-body",children:[(0,W.jsx)("circle",{cx:"100",cy:"24",r:"15"}),(0,W.jsx)("path",{d:"M100 50 V96",strokeWidth:"34"}),(0,W.jsx)("path",{d:"M80 52 L66 96 M120 52 L134 96",strokeWidth:"11"}),(0,W.jsx)("path",{d:"M91 104 L88 148 M109 104 L112 148",strokeWidth:"14"})]}),(0,W.jsx)("circle",{cx:"110",cy:"72",r:"8",className:"z-target"})]});case"cell":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("ellipse",{cx:"100",cy:"80",rx:"84",ry:"66",className:"z-cell"}),[[44,52],[150,60],[60,118],[146,116],[96,34]].map(([a,i],t)=>(0,W.jsx)("ellipse",{cx:a,cy:i,rx:"9",ry:"5",className:"z-organelle",transform:`rotate(${t*37} ${a} ${i})`},t)),(0,W.jsx)("circle",{cx:"104",cy:"84",r:"30",className:"z-nucleus"}),(0,W.jsx)("circle",{cx:"104",cy:"84",r:"30",className:"z-target-ring"})]});case"nucleus":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("circle",{cx:"100",cy:"80",r:"70",className:"z-nucleus"}),[0,1,2,3,4,5].map(a=>(0,W.jsx)("path",{d:`M${50+a*17} ${40+a%2*14} q 12 ${22+a*3} -4 ${44-a*2} t 8 ${30-a}`,className:`z-thread t${a%3}`},a)),(0,W.jsx)("g",{transform:"translate(120 90) rotate(20)",children:(0,W.jsx)("path",{d:"M-12 -18 L12 18 M12 -18 L-12 18",className:"z-chromo-small"})})]});case"chromosome":return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[(0,W.jsx)("path",{d:"M62 16 C 96 60, 96 100, 62 144",className:"z-chromo"}),(0,W.jsx)("path",{d:"M138 16 C 104 60, 104 100, 138 144",className:"z-chromo"}),(0,W.jsx)("circle",{cx:"100",cy:"80",r:"9",className:"z-centromere"}),[30,50,110,130].map(a=>(0,W.jsx)("line",{x1:a<80?70+(a-30)*.4:70+(130-a)*.4,y1:a,x2:a<80?82+(a-30)*.4:82+(130-a)*.4,y2:a,className:"z-band"},a))]});case"helix":{let a=Array.from({length:13},(i,t)=>t);return(0,W.jsxs)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:[a.map(i=>{let t=12+i*11.3,o=100+44*Math.sin(i*.62),n=100-44*Math.sin(i*.62),r=["AT","CG","TA","GC"][i%4];return(0,W.jsxs)("g",{children:[(0,W.jsx)("line",{x1:o,y1:t,x2:(o+n)/2,y2:t,className:`z-rung ${dr[r[0]]}`}),(0,W.jsx)("line",{x1:(o+n)/2,y1:t,x2:n,y2:t,className:`z-rung ${dr[r[1]]}`})]},i)}),(0,W.jsx)("path",{d:a.map(i=>`${i?"L":"M"}${(100+44*Math.sin(i*.62)).toFixed(1)} ${(12+i*11.3).toFixed(1)}`).join(" "),className:"z-backbone"}),(0,W.jsx)("path",{d:a.map(i=>`${i?"L":"M"}${(100-44*Math.sin(i*.62)).toFixed(1)} ${(12+i*11.3).toFixed(1)}`).join(" "),className:"z-backbone"})]})}case"yogurt":case"bacterium":case"phage-land":case"phage-copies":case"burst":return(0,W.jsx)(x2,{art:e});case"letters":return(0,W.jsx)("svg",{viewBox:"0 0 200 160","aria-hidden":!0,className:"zoom-art",children:["AT","CG","GC","TA"].map((a,i)=>(0,W.jsxs)("g",{transform:`translate(0 ${18+i*36})`,children:[(0,W.jsx)("rect",{x:"28",y:"0",width:"64",height:"26",rx:"8",className:`z-base ${dr[a[0]]}`}),(0,W.jsx)("rect",{x:"108",y:"0",width:"64",height:"26",rx:"8",className:`z-base ${dr[a[1]]}`}),(0,W.jsx)("text",{x:"60",y:"18",textAnchor:"middle",className:"z-letter",children:a[0]}),(0,W.jsx)("text",{x:"140",y:"18",textAnchor:"middle",className:"z-letter",children:a[1]}),(0,W.jsx)("line",{x1:"92",y1:"13",x2:"108",y2:"13",className:"z-bond"})]},i))})}}
function A2({block:e}){let{result:a,done:i}=ge(),[t,o]=(0,Li.useState)(i.has(e.id)?e.levels.length-1:0),n=e.levels.length,r=c=>{let p=Math.max(0,Math.min(n-1,c));o(p),p===n-1&&!i.has(e.id)&&a(e.id,!0)},s=e.levels[t],[l,d]=(0,Li.useState)(!1);return(0,W.jsxs)("section",{className:"ix ix-zoom","aria-labelledby":`${e.id}-t`,children:[(0,W.jsx)("p",{className:"ix-kicker",children:"Esplora \xB7 zoom"}),(0,W.jsx)("h3",{id:`${e.id}-t`,className:"ix-q",children:e.title.it}),(0,W.jsxs)("div",{className:"zoom-stage",children:[(0,W.jsxs)("div",{className:"zoom-pic",children:[(0,W.jsx)(PE,{art:s.art}),(0,W.jsxs)("span",{className:"zoom-scale",children:[t+1,"/",n]})]},t),(0,W.jsxs)("div",{className:"zoom-text","aria-live":"polite",children:[(0,W.jsx)("p",{className:"zoom-label",children:(0,W.jsx)("b",{className:"serif",children:s.label})}),(0,W.jsxs)("p",{className:"serif zoom-it",children:[s.it," ",(0,W.jsx)(ma,{text:s.it})," ",(0,W.jsx)("button",{className:"en-toggle","aria-pressed":l,"aria-label":"Show the English",onClick:()=>d(!l),children:"EN"})]}),l&&(0,W.jsx)("p",{className:"small muted",children:s.en})]})]}),(0,W.jsxs)("div",{className:"zoom-controls",children:[(0,W.jsx)("button",{className:"btn sm ghost",onClick:()=>r(t-1),disabled:t===0,"aria-label":"Zoom out",children:"\u2212 Zoom out"}),(0,W.jsx)("input",{type:"range",min:0,max:n-1,value:t,onChange:c=>r(Number(c.target.value)),"aria-label":"Zoom level","aria-valuetext":s.label}),(0,W.jsx)("button",{className:"btn sm",onClick:()=>r(t+1),disabled:t===n-1,"aria-label":"Zoom in",children:"Zoom in +"})]})]})}
function LvGap({gap:g}){var H=ro.createElement,{result:a,done:d}=ge(),id=g.id,was=d.has(id),[v,setV]=ro.useState(was?g.answer:""),[bad,setBad]=ro.useState(0),miss=ro.useRef(0),fresh=ro.useRef(!was);if(v===g.answer){var P=[];if(fresh.current){for(var k=0;k<10;k++){var an=k/10*6.283+.3,r=20+(k%3)*9;P.push(H("i",{key:k,style:{"--dx":Math.round(Math.cos(an)*r)+"px","--dy":Math.round(Math.sin(an)*r-6)+"px","--c":["#d9822b","#5aa469","#e4b94a","#b8532a"][k%4],animationDelay:(k%3)*30+"ms"}}))}}return H("span",{className:"gap-ok"+(fresh.current?" pop":""),lang:"it"},g.answer,fresh.current&&H("span",{className:"gap-burst","aria-hidden":"true"},P))}var sel=H("select",{className:"gap-sel"+(bad?" bad "+(bad%2?"sa":"sb"):""),"aria-label":"Choose the right word",value:v,onChange:function(ev){var x=ev.target.value;if(!x)return;setV(x);if(x===g.answer){setBad(0);try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}if(!d.has(id))a(id,miss.current===0,{prompt:g.prompt||"",given:x,correct:g.answer})}else{miss.current++;setBad(function(n){return n+1});try{navigator.vibrate&&navigator.vibrate([25,40,25])}catch(e){}}}},H("option",{value:""},"\u2026"),g.options.map(function(o){return H("option",{key:o,value:o},o)}));return H(ro.Fragment,null,sel,bad>0&&H("span",{className:"gap-x "+(bad%2?"sa":"sb"),"aria-hidden":"true"},"\u2715"))}
function LvGapSwap(u,v,m){try{if(!u.gap)return m;var k=-1;for(var i=0;i<v.length;i++){if(v[i].kind==="word"&&v[i].text.toLowerCase()===u.gap.answer.toLowerCase()){k=i;break}}if(k<0)return m;var o=m.slice();o[k]=ro.createElement(LvGap,{key:"gap"+k,gap:Object.assign({},u.gap,{prompt:u.en})});return o}catch(x){return m}}
function LvPatFix(){var P={"rows": {"p01": {"mi {chiamo} Anna": "my name is Anna", "{sono} di Roma": "I'm from Rome", "{sto} bene": "I'm fine", "come ti {chiami}?": "what's your name?", "di dove {sei}?": "where are you from?", "come {stai}?": "how are you?"}, "p06": {"{Chi} è?": "Who is it?", "È Marco.": "It's Marco.", "{Che cos'}è?": "What is it?", "È un libro.": "It's a book."}, "p08": {"mi {piace} la pizza": "I like pizza", "mi {piace} leggere": "I like reading", "mi {piacciono} i gatti": "I like cats"}, "p10": {"il libro ross{o}": "the red book", "la casa ross{a}": "the red house", "i libri ross{i}": "the red books", "le case ross{e}": "the red houses", "il libro grand{e}": "the big book", "la casa grand{e}": "the big house", "le case grand{i}": "the big houses"}, "p11": {"libr{o} → libr{i}": "book → books", "cas{a} → cas{e}": "house → houses", "fior{e} → fior{i}": "flower → flowers", "città → città": "city → cities"}, "p13": {"{c'è} un castello": "there is a castle", "{ci sono} tre torri": "there are three towers"}, "p17": {"{vorrei} un caffè": "I'd like a coffee", "{vorrei} pagare": "I'd like to pay"}, "p21": {"come {stai}?": "how are you?", "{scusa}": "excuse me / sorry", "come ti {chiami}?": "what's your name?", "come {sta}?": "how are you? (formal)", "{scusi}": "excuse me (formal)", "come si {chiama}?": "what's your name? (formal)"}, "p22": {"vivo {a} Roma": "I live in Rome", "vado {a} Napoli": "I'm going to Naples", "vivo {in} Italia": "I live in Italy", "vado {in} Toscana": "I'm going to Tuscany"}, "p24": {"il libro {di} Marco": "Marco's book", "un bicchiere {d'}acqua": "a glass of water", "vengo {da} Roma": "I come from Rome", "{da} dove vieni?": "where are you from?", "vado {con} Anna": "I go with Anna", "un caffè {con} latte": "a coffee with milk", "un libro {su} Roma": "a book about Rome", "un film {su} Napoli": "a film about Naples", "un regalo {per} te": "a present for you", "studio {per} l'esame": "I study for the exam"}, "p71": {"sul": "on the (m. sing.)", "sulla": "on the (f. sing.)", "sui": "on the (m. pl.)", "sulle": "on the (f. pl.)", "dal": "from the (m. sing.)", "dalla": "from the (f. sing.)", "dai": "from the (m. pl.)", "dalle": "from the (f. pl.)"}, "p26": {"{del} pane": "some bread", "{della} pasta": "some pasta", "{dei} biscotti": "some biscuits", "{delle} mele": "some apples", "{un po' di} acqua": "a little water", "{un po' di} tempo": "a little time"}, "p27": {"il {mio} libro": "my book", "il {tuo} libro": "your book", "il {suo} libro": "his / her book", "il {nostro} libro": "our book", "la {mia} casa": "my house", "la {tua} casa": "your house", "la {sua} casa": "his / her house", "la {nostra} casa": "our house"}, "p28": {"{questo} libro": "this book", "{questa} casa": "this house", "{questi} libri": "these books", "{queste} case": "these houses", "{quel} libro": "that book", "{quella} casa": "that house", "{quei} libri": "those books", "{quelle} case": "those houses"}, "p29": {"{sempre}": "always", "{spesso}": "often", "{a volte}": "sometimes", "non… {mai}": "never", "{alle} due": "at two", "{all'}una": "at one", "{a} mezzogiorno": "at noon"}, "p30": {"vedo": "I see", "fa": "he / she does", "nasce": "is born", "c'è": "there is", "{ho visto}": "I saw", "{ha fatto}": "he / she did", "{è nato}": "was born", "{c'era}": "there was"}, "p31": {"mangi{ato}": "eaten", "vend{uto}": "sold", "dorm{ito}": "slept", "{ieri}": "yesterday", "due giorni {fa}": "two days ago", "la settimana {scorsa}": "last week"}, "p32": {"sono andat{o} / andat{a}": "I went (m. / f.)", "siamo arrivat{i} / arrivat{e}": "we arrived (m. / f.)", "andare, venire": "to go, to come", "partire, arrivare": "to leave, to arrive", "tornare, uscire": "to return, to go out", "nascere, restare": "to be born, to stay"}, "p34": {"mi è {piaciuto} il film": "I liked the film", "mi è {piaciuta} la pizza": "I liked the pizza", "mi sono {piaciuti} i musei": "I liked the museums", "mi sono {piaciute} le foto": "I liked the photos"}, "p39": {"{c'era} un castello": "there was a castle", "{c'erano} molte persone": "there were many people"}, "p40": {"{era} tardi": "it was late", "{dormivo}": "I was sleeping", "ogni giorno {andavo}": "every day I used to go", "{è arrivato}": "he arrived", "{ho sentito} un rumore": "I heard a noise", "ieri {sono andato}": "yesterday I went"}, "p41": {"{mentre}": "while", "{di solito}": "usually", "{ogni tanto}": "every now and then", "{ogni} giorno": "every day"}, "p42": {"Marco? {Lo} vedo.": "Marco? I see him.", "Il libro? {Lo} leggo.": "The book? I'm reading it.", "Anna? {La} conosco.": "Anna? I know her.", "La pizza? {La} mangio.": "The pizza? I'm eating it."}, "p43": {"I biscotti? {Li} compro io.": "The biscuits? I'll buy them.", "Le lettere? {Le} leggo stasera.": "The letters? I'll read them tonight."}, "p44": {"l'ho vist{o}": "I saw it (m.)", "l'ho comprat{a}": "I bought it (f.)", "li ho vist{i}": "I saw them (m.)", "le ho comprat{e}": "I bought them (f.)"}, "p49": {"il {più} bello": "the most beautiful", "la {più} alta": "the tallest", "il {migliore}": "the best", "il {peggiore}": "the worst", "bell{issimo}": "very beautiful", "buon{issimo}": "very good"}, "p50": {"parl{ando}": "speaking", "legg{endo}": "reading", "dorm{endo}": "sleeping"}, "p51": {"{sto per} partire": "I'm about to leave", "ho {appena} finito": "I've just finished"}, "p52": {"andare → {andrò}": "to go → I will go", "fare → {farò}": "to do → I will do", "essere → {sarò}": "to be → I will be", "avere → {avrò}": "to have → I will have"}, "p54": {"{vorrei}": "I would like", "{potresti}?": "could you?", "{potrebbe}?": "could you? (formal)", "mi {piacerebbe}": "I would love to", "{sarebbe} bello": "it would be nice"}, "p55": {"guard{a}!": "look!", "prend{i}!": "take!", "sent{i}!": "listen!", "vieni!": "come!", "va'!": "go!"}, "p57": {"il libro {che} leggo": "the book that I read", "la città {dove} abito": "the city where I live", "il giorno {quando}… / in cui…": "the day when…"}, "p58": {"{qualcuno}": "someone", "non… {nessuno}": "no one", "{qualcosa}": "something", "non… {niente}": "nothing", "{troppo}": "too much", "{abbastanza}": "enough"}, "p59": {"{secondo me}": "in my opinion", "{penso che}…": "I think that…", "{credo che}…": "I believe that…", "{penso di sì}": "I think so", "{credo di no}": "I don't think so"}, "p60": {"{prima}": "first", "{poi}": "then", "{dopo}": "after", "{alla fine}": "in the end"}}, "rw": {"p62": {"en": "Numbers 0 to 20: uno, una and the teens", "expl": "Only uno changes: it works like a / an (un libro, una casa). All the other numbers stay the same. From 11 to 16 the numbers end in -dici; from 17 to 19 the ten comes first: dici + sette = diciassette.", "table": [["with nouns", "|un libro|one book", "|una casa|one house", "|due libri|two books", "|tre case|three houses"], ["11 to 16: -dici", "|undici|11", "|dodici, tredici|12, 13", "|quattordici|14", "|quindici, sedici|15, 16"], ["17 to 20", "|diciassette|17 (ten + seven)", "|diciotto|18 (ten + eight)", "|diciannove|19 (ten + nine)", "|venti|20"]]}, "p61": {"en": "Colours and how they change", "expl": "Colours are adjectives, so they agree with the noun: rosso, rossa, rossi, rosse. Colours ending in -e (verde, marrone) have only two forms. A few never change: blu, rosa, viola. Colours come after the noun.", "table": [["four forms: -o, -a, -i, -e", "|il libro rosso|the red book", "|la casa rossa|the red house", "|i libri rossi|the red books", "|le case rosse|the red houses"], ["two forms: -e, -i", "|il libro verde|the green book", "|la casa verde|the green house", "|i libri verdi|the green books", "|le case verdi|the green houses"], ["no change", "|il libro blu|the blue book", "|le case blu|the blue houses", "|la borsa rosa|the pink bag", "|le borse viola|the purple bags"]]}, "p74": {"it": "Mia madre, i miei fratelli", "en": "Family and possessives", "expl": "With one family member in the singular, Italian drops the article: mia madre, tuo fratello. With plurals, with loro, and with affectionate words like mamma, the article comes back: i miei fratelli, il loro padre, la mia mamma. Family words often pair -o / -a: il figlio, la figlia.", "table": [["no article (singular)", "|mia madre|my mother", "|tuo fratello|your brother", "|nostra zia|our aunt", "|suo nonno|his / her grandfather"], ["article (plural, loro)", "|i miei fratelli|my brothers", "|le tue sorelle|your sisters", "|il loro padre|their father", "|la mia mamma|my mum"], ["masculine / feminine", "|il figlio / la figlia|son / daughter", "|il nonno / la nonna|grandfather / grandmother", "|lo zio / la zia|uncle / aunt", "|il cugino / la cugina|cousin"]]}, "p63": {"en": "Numbers 21 to 100: joining tens and units", "expl": "Tens and units are written as one word: venti + due = ventidue. With uno and otto the tens lose their last vowel: ventuno, ventotto, trentotto. A final tre takes an accent: ventitré, trentatré.", "table": [["the tens", "|venti, trenta|20, 30", "|quaranta, cinquanta|40, 50", "|sessanta, settanta|60, 70", "|ottanta, novanta, cento|80, 90, 100"], ["joined", "|venti + due = ventidue|22", "|trenta + cinque = trentacinque|35", "|novanta + nove = novantanove|99"], ["vowel drops", "|venti + uno = ventuno|21", "|venti + otto = ventotto|28", "|trenta + otto = trentotto|38"], ["accent on -tré", "|venti + tre = ventitré|23", "|trenta + tre = trentatré|33"]]}, "p65": {"en": "Days of the week: Monday vs every Monday", "expl": "The days are written in lowercase and are masculine, except la domenica: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. Say the day alone for one particular day (lunedì ho un esame). Add il or la for \"every\" (il lunedì, la domenica).", "table": [["one day (no article)", "|Sabato vado al mare.|On Saturday I go to the beach.", "|Lunedì ho un esame.|On Monday I have an exam.", "|Domenica sono a casa.|On Sunday I'm at home."], ["every week (il / la)", "|Il sabato vado al mare.|On Saturdays I go to the beach.", "|Il lunedì lavoro.|On Mondays I work.", "|La domenica non lavoro.|On Sundays I don't work."], ["asking", "|Che giorno è oggi?|What day is it today?", "|Oggi è lunedì.|Today is Monday."]]}, "p66": {"en": "Months: saying when", "expl": "The months are lowercase and masculine: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre. To say \"in\" a month, use a or in: a maggio, in maggio. Before a vowel, a often becomes ad: ad aprile, ad agosto.", "table": [["when?", "|a marzo / in marzo|in March", "|ad aprile / in aprile|in April", "|ad agosto / in agosto|in August", "|a dicembre|in December"], ["questions", "|Che mese è?|What month is it?", "|Quando è il tuo compleanno?|When is your birthday?", "|Il mio compleanno è a maggio.|My birthday is in May.", "|Sono nato in giugno.|I was born in June."]]}, "p67": {"en": "Seasons: saying when", "expl": "Two seasons are feminine (la primavera, l'estate) and two are masculine (l'autunno, l'inverno). To say \"in\" a season, use in: in primavera, in autunno. For summer and winter you can also say d'estate and d'inverno.", "table": [["the season", "|La primavera è bella.|Spring is beautiful.", "|L'estate è calda.|Summer is hot.", "|L'autunno è fresco.|Autumn is cool.", "|L'inverno è freddo.|Winter is cold."], ["when?", "|in primavera|in spring", "|d'estate / in estate|in summer", "|in autunno|in autumn", "|d'inverno / in inverno|in winter"]]}, "p76": {"en": "Where is it? Places and directions", "expl": "Ask with Dov'è + a singular noun and Dove sono + a plural. Place words like vicino a, accanto a, di fronte a and lontano da join with the article: a + il = al, a + la = alla, a + l' = all'. For directions: a destra, a sinistra, sempre dritto.", "table": [["asking where", "|Dov'è la stazione?|Where is the station?", "|Dove sono i bagni?|Where are the toilets?", "|Dov'è il museo?|Where is the museum?"], ["near, far, next to", "|vicino al mercato|near the market", "|accanto alla banca|next to the bank", "|di fronte all'ospedale|opposite the hospital", "|lontano dalla piazza|far from the square"], ["directions", "|a destra|to the right", "|a sinistra|to the left", "|sempre dritto|straight on"]]}, "p77": {"en": "Body and health: mi fa male, mi fanno male", "expl": "To say something hurts, use mi fa male + a singular noun and mi fanno male + a plural. You can also use ho mal di + a noun: ho mal di testa, ho mal di gola.", "table": [["one part", "|Mi fa male la testa.|My head hurts.", "|Mi fa male la schiena.|My back hurts.", "|Mi fa male lo stomaco.|My stomach hurts."], ["several parts", "|Mi fanno male i piedi.|My feet hurt.", "|Mi fanno male le gambe.|My legs hurt.", "|Mi fanno male le mani.|My hands hurt."], ["mal di, febbre, sto", "|Ho mal di testa.|I have a headache.", "|Ho mal di gola.|I have a sore throat.", "|Ho la febbre.|I have a fever.", "|Sto male.|I feel unwell."]]}, "p78": {"en": "Shopping: how much, I'll take it", "expl": "Ask the price with Quanto costa? for one thing and Quanto costano? for several. To say you'll buy something, use lo, la, li or le: lo prendo, la prendo, li prendo, le prendo.", "table": [["how much?", "|Quanto costa questa giacca?|How much is this jacket?", "|Quanto costano le scarpe?|How much are the shoes?"], ["I'll take it", "|Lo prendo.|I'll take it (m.).", "|La prendo.|I'll take it (f.).", "|Li prendo.|I'll take them (m.).", "|Le prendo.|I'll take them (f.)."], ["in the shop", "|Cerco una giacca.|I'm looking for a jacket.", "|Che taglia è?|What size is it?", "|Posso provarlo?|Can I try it on?"]]}, "p80": {"en": "Jobs and nationalities", "expl": "To say your job, use sono + the job, with no article: sono medico, sono insegnante. With fare you need the article: faccio il fornaio. Nationalities agree with the person: italiano / italiana. Words ending in -e (francese, inglese) stay the same.", "table": [["sono + job (no article)", "|Sono medico.|I'm a doctor.", "|Sono insegnante.|I'm a teacher.", "|Mia madre è ingegnere.|My mother is an engineer."], ["fare + article", "|Faccio il fornaio.|I'm a baker.", "|Faccio l'insegnante.|I'm a teacher.", "|Che lavoro fai?|What do you do?"], ["nationality", "|Marco è italiano.|Marco is Italian.", "|Anna è italiana.|Anna is Italian.", "|Pierre è francese.|Pierre is French.", "|Sophie è francese.|Sophie is French."]]}, "p64": {"en": "Numbers: hundreds, thousands, years and prices", "expl": "Hundreds are written as one word: duecento, trecento. One thousand is mille, but from two thousand on it becomes -mila: duemila, diecimila. Years are said as one long number. For prices, say the euros, then e, then the cents.", "table": [["hundreds", "|duecento|200 (due + cento)", "|cinquecento|500", "|centoventi|120 (cento + venti)"], ["thousands", "|mille|1,000", "|duemila|2,000 (due + mila)", "|diecimila|10,000", "|un milione|1,000,000"], ["years and prices", "|millenovecentocinquantotto|1958", "|duemilaventi|2020", "|un euro e venti|€1.20", "|due euro e cinquanta|€2.50"]]}, "p09": {"en": "Saying how old you are", "expl": "In Italian you \"have\" your age: ho + number + anni. Venti, trenta, quaranta lose their last vowel before anni: vent'anni, trent'anni. Ask with Quanti anni hai?", "table": [["ho + number + anni", "|Ho dieci anni.|I'm ten.", "|Ho venticinque anni.|I'm twenty-five.", "|Ho vent'anni.|I'm twenty.", "|Ha trent'anni.|He / she is thirty."], ["asking and answering", "|Quanti anni hai?|How old are you?", "|Quanti anni ha tua sorella?|How old is your sister?", "|Ho un anno.|I'm one year old."]]}}, "ex": {"p68": "To say the date, use il + number + month: il cinque maggio. The first of the month is the only ordinal: il primo gennaio. There is no word for \"of\".", "p69": "Use è l'una for one o'clock and sono le + number for the other hours: sono le tre. Add e un quarto, e mezza or meno un quarto. For \"at\", use alle + number, and all'una: alle otto, all'una.", "p75": "To order, name what you want and add per favore: un caffè, per favore. Vorrei + noun is more polite: vorrei un cornetto.", "p79": "Weather uses fa + caldo, freddo, bel tempo or brutto tempo. Some weather has its own verb: piove, nevica. Other weather uses c'è: c'è il sole, c'è la nebbia."}};for(var i=0;i<$n.length;i++){var p=$n[i],r=P.rw[p.id];if(r){if(r.it)p.it=r.it;if(r.en)p.en=r.en;p.table=r.table.map(function(c){return c.slice()});p.expl=r.expl}else{if(P.ex[p.id])p.expl=P.ex[p.id];var m=P.rows[p.id];if(m&&p.table)p.table=p.table.map(function(col){var o=[col[0]];for(var j=1;j<col.length;j++){var s=col[j];o.push(s.indexOf("|")<0&&m[s]!=null?"|"+s+"|"+m[s]:s)}return o})}if(p.table)p.table=p.table.map(function(col){var h=col[0];if(h.indexOf("|")<0&&col.length>1&&col.slice(1).every(function(s){return s.indexOf("|")===0&&s.indexOf("|",1)>0}))return[h+"|English"].concat(col.slice(1));return col})}}
function Po({id:e}){let{journey:a}=ge(),i=a.sources.find(t=>t.id===e);return!1?(0,W.jsxs)("p",{className:"tiny",children:["Source:"," ",(0,W.jsx)("a",{href:i.url,target:"_blank",rel:"noreferrer",children:i.label})]}):null}
function ch({block:e}){let{result:a,done:i,journey:t}=ge(),o=(0,Li.useMemo)(()=>bi(e.pairs.map((m,b)=>b),Wi(e.id)),[e]),[n,r]=(0,Li.useState)(i.has(e.id)?e.pairs.map((m,b)=>b):[]),[s,l]=(0,Li.useState)(null),[d,c]=(0,Li.useState)(null),[p,u]=(0,Li.useState)(0),v=n.length===e.pairs.length,g=m=>{if(!(s===null||n.includes(m)))if(m===s){let b=[...n,m];r(b),l(null),c(null),b.length===e.pairs.length&&a(e.id,p===0)}else u(b=>b+1),c(m)};return(0,W.jsxs)("section",{className:"ix ix-match","aria-labelledby":`${e.id}-q`,children:[(0,W.jsxs)("p",{className:"ix-kicker",children:["Abbina",e.title?` \xB7 ${e.title.it}`:""]}),(0,W.jsx)(ze,{id:`${e.id}-q`,it:e.prompt,en:e.en}),(0,W.jsxs)("div",{className:"match-cols",children:[(0,W.jsx)("div",{className:"match-col",role:"group","aria-label":"Left column: pick one",children:e.pairs.map((m,b)=>(0,W.jsxs)("button",{className:`match-item ${s===b?"sel":""} ${n.includes(b)?"ok":""}`,"aria-pressed":s===b,disabled:n.includes(b),onClick:()=>{l(b),c(null)},children:[m.pic&&(0,W.jsx)("span",{className:"match-pic","aria-hidden":!0,children:m.pic}),(0,W.jsx)("span",{lang:"it",children:m.a})]},b))}),(0,W.jsx)("div",{className:"match-col",role:"group","aria-label":"Right column: pick its partner",children:(v?e.pairs.map((m,b)=>b):o).map(m=>(0,W.jsxs)("button",{className:`match-item right ${n.includes(m)?"ok":""} ${d===m?"miss":""}`,disabled:n.includes(m)||s===null,onClick:()=>g(m),children:[(0,W.jsx)("span",{children:e.pairs[m].b}),e.pairs[m].bEn&&n.includes(m)&&(0,W.jsxs)("span",{className:"tiny muted",children:[" \xB7 ",e.pairs[m].bEn]})]},m))})]}),!v&&!t.plainKickers&&(0,W.jsx)("p",{className:"small muted","aria-live":"polite",children:d!==null?"Not that one: try another.":s===null?"Tap a word on the left first.":"Now tap its partner on the right."}),!v&&(0,W.jsx)("div",{className:"row",children:(0,W.jsx)(na,{onShow:()=>{r(e.pairs.map((m,b)=>b)),a(e.id,!1)}})}),v&&e.done&&(0,W.jsxs)("div",{className:"reveal-card",role:"status",children:[(0,W.jsx)(ze,{as:"p",className:"serif reveal-it",it:e.done.it,en:e.done.en}),(0,W.jsx)(Po,{id:e.done.sourceId})]})]})}
var A=E(F());
function ts({lead:e,it:a,en:i,sourceId:t}){return(0,A.jsxs)("div",{className:"reveal-card",role:"status",children:[e&&(0,A.jsx)("p",{className:"reveal-lead",children:e}),(0,A.jsx)(ze,{as:"p",className:"serif reveal-it",it:a,en:i}),(0,A.jsx)(Po,{id:t})]})}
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
var G=E(F());
function irm(e){let t=ir(e),p=[];for(let o of e.matchAll(Z3))(o[1]||o[2])&&p.push([o.index,o.index+o[0].length]);let r=[],m=[],w=-1,pv=-1;for(let q=0;q<t.length;q++){let x=t[q];if(x.kind!=="word"){m.push(r.length),r.push(x);continue}w++;let c=r[r.length-1];if(c&&c.kind==="word"&&pv>=0&&/^[{}]+$/.test(e.slice(p[pv][1],p[w][0]))&&!/['\u2019]$/.test(c.text)){c.text+=x.text,c.key=c.key.replace(/~.*$/,"")+x.key,c.target=c.target||x.target,m.push(r.length-1)}else m.push(r.length),r.push({...x});pv=w}return{tokens:r,map:m}}
var D=E(F());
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
H("div",{className:"cl-bar"},H("nav",{className:"small muted crumbs","aria-label":"Breadcrumb"},H(ae,{href:"/topics/arte"},"Arte e letteratura"),H("span",{className:"cl-crumb2"}," \xB7 Read the classics")),H("span",{className:"spacer"}),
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
var le=E(F());
var it=E(we());
var L=E(F());
var j=E(F());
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
/* Italian you can tap: every word opens its little card (a word without a meaning is plain text). Never before the answer when the meaning would give it away */
var pqTap=(t,k)=>t?(0,pi.jsx)(ph,{text:String(t),id:"pq",className:"pron"},k):null;
/* how long a sentence may be: listening is harder than reading */
var PQ_HEAR=8,PQ_READ=12,pqLen=t=>String(t||"").trim().split(/\s+/).length;
/* ---------- items from your words ---------- */
function pqWordItems(cards,all){
 let pick=[],budget=0;for(let c of _P(cards,cards.length)){if(pick.length>=10)break;let cost=Rt(c)?1:Math.min(2,4-Math.min(c.stage||0,3));if(budget+cost>14)continue;pick.push(c);budget+=cost}
 let words=[...new Set(all.map(c=>c.word))],ens=[...new Set(all.map(c=>c.en).filter(Boolean))];
 let otherIt=c=>li([...words.filter(w=>w!==c.word),...PQ_BASIC.map(b=>b[0]).filter(w=>w!==c.word&&!words.includes(w))]),otherEn=c=>li([...ens.filter(x=>x!==c.en),...PQ_BASIC.map(b=>b[1]).filter(x=>x!==c.en&&!ens.includes(x))]);
 let ref=(c,st)=>({word:c.word,wordStage:st,en:c.en||""});
 let out=[],group=[];
 for(let c of pick){
  let mastered=Rt(c),start=mastered?3:Math.min(c.stage||0,3),bare=pqBare(c.word),small=c.ctx||PQ_SMALL.includes(bare.toLowerCase()),ex=c.example&&pqLen(c.example)<=PQ_READ&&pqFind(c.example,bare)?c.example:null;
  for(let st=start;st<=Math.min(3,start+1);st++){
   let r=mastered?{word:c.word,en:c.en||""}:ref(c,st),id=`w${st}:${c.word}`;
   if(small&&!ex)continue; /* small words are practised only inside their sentence */
   if(st===0&&!small){group.push({c,r});continue}
   if(st===0||(st===1&&small)){let toks=ex.split(/\s+/),k=toks.findIndex(t=>pqNorm(t)===pqNorm(bare));if(k>=0){out.push({id,fmt:"tocca",source:"word",...r,ref:r,toks,ok:k,ask:`Quale parola vuol dire «${c.en}»?`,say:bare,en:c.sentenceEn});continue}}
   if(st===1){let sp=ex&&c.kind!=="phrase"&&pqLen(ex)<=PQ_HEAR?pqSplit(ex,bare):null;out.push(sp?{id,fmt:"ascolta",source:"word",ref:r,...r,line:ex,before:sp.before,after:sp.after,answer:sp.hit,options:li([sp.hit,...otherIt(c).map(pqBare).filter(w=>w&&!ex.toLowerCase().includes(w.toLowerCase())).slice(0,2)]),en:c.sentenceEn}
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
  if(s&&r===2&&wrong.length&&!/\s/.test(it.answer)){let bad=bl[0].trim().split(/\s+/).filter(Boolean),toks=[...bad,li(wrong)[0],...bl[1].trim().split(/\s+/).filter(Boolean)];toks=toks.filter(Boolean);let k=bad.length;return{...base,fmt:"errore",toks,ok:k,fix:s}}
  return{...base,fmt:"completa",before:bl[0].trim(),after:bl[1].trim(),cue,options:li(opts.slice(0,3).includes(it.answer)?opts.slice(0,3):[it.answer,...opts.filter(o=>o!==it.answer).slice(0,2)]),say:s||void 0}}
 if(bl.length===2)return{...base,fmt:"scrivi",before:bl[0].trim(),after:bl[1].trim(),cue,alt:it.alt||[],say:s||void 0};
 if(opts.length)return{...base,fmt:"scegli",ask:P,options:li(opts),say:void 0};
 return{...base,fmt:"scrivi",before:"",after:"",ask:P,alt:it.alt||[]};
}
function pqPatItems(items){return pqSpread(items.map((it,n)=>pqConvert(it,n)).filter(Boolean))}
/* ---------- phrases: the fox chat (V) + Metti in ordine + Ascolta ---------- */
var PQCUE={"In bocca al lupo!":["Domani ho un esame importante…","Tomorrow I have an important exam…"],"Non vedo l'ora!":["Sabato andiamo al mare!","On Saturday we're going to the seaside!"],"Che bello!":["Guarda: nevica!","Look: it's snowing!"],"Piano piano.":["L'italiano è difficile…","Italian is hard…"],"Meno male!":["Ho trovato le chiavi!","I found the keys!"],"Magari!":["Forse vinci la lotteria!","Maybe you'll win the lottery!"],"Ci vediamo dopo!":["Adesso vado al lavoro.","I'm off to work now."],"Acqua in bocca!":["Ti dico un segreto…","I'll tell you a secret…"],"Che peccato!":["Il museo oggi è chiuso.","The museum is closed today."],"Buon appetito!":["Ecco la pizza!","Here's the pizza!"],"Non c'è problema.":["Scusa, sono in ritardo!","Sorry, I'm late!"],"Tutto a posto?":["Ahi! Sono caduta…","Ouch! I fell…"],"Un attimo!":["Sei pronto? Andiamo!","Are you ready? Let's go!"],"Che caldo!":["Oggi ci sono trentotto gradi!","It's thirty-eight degrees today!"],"Fa freddo.":["Perché hai la sciarpa?","Why are you wearing a scarf?"],"Come va?":["Ciao! Che piacere vederti!","Hi! How nice to see you!"],"A presto!":["Ciao, devo andare!","Bye, I have to go!"],"Non lo so.":["Dov'è la stazione?","Where's the station?"],"Mi piace molto.":["Ti piace la pizza?","Do you like pizza?"],"Sono stanco morto.":["Hai camminato venti chilometri?","You walked twenty kilometres?"],"Costa un occhio della testa.":["Quanto costa questa borsa?","How much is this bag?"],"Ho una fame da lupo!":["Hai fame?","Are you hungry?"],"Chi dorme non piglia pesci.":["Uffa, mi sono svegliato alle undici…","Ugh, I woke up at eleven…"],"Dai, andiamo!":["Il film comincia tra cinque minuti!","The film starts in five minutes!"]};
/* ---------- your progress: words, phrases and grammar, on the last page of a round ----------
   Every word, phrase and grammar step has a part between 0 and 1 (1 = learned): so one right answer already moves the line.
   The line runs to the next goal, not to the end of everything: 300 words is far away, 10 is not. */
var PQ_GOALS={words:[5,10,25,50,100,150,200,300],phrases:[3,6,12,24,48,72],grammar:[3,6,10,15,22]};
function llProg(e){let w={},ph={},g={},pr=llPhProg();Object.values(e.cards||{}).forEach(c=>{w[c.word]=Rt(c)?1:Math.min(c.stage||0,3)/4});LLPH.forEach(p=>{let r=pr[p.it];r&&r.ok&&(ph[p.it]=Math.min(r.ok,3)/3)});llGOver().forEach(x=>{(x.met||x.started)&&(g[x.step.id]=x.learned?1:Math.min(x.score||0,95)/100)});return{words:w,phrases:ph,grammar:g}}
function PQProg({was,now}){let[on,setOn]=(0,vn.useState)(!1);(0,vn.useEffect)(()=>{let k=setTimeout(()=>setOn(!0),350);return()=>clearTimeout(k)},[]);
 let sum=o=>Object.values(o).reduce((a,b)=>a+b,0),full=o=>Object.values(o).filter(v=>v>=1).length;
 let rows=[["words","Words","word","words"],["phrases","Phrases","phrase","phrases"],["grammar","Grammar","step","steps"]].map(([k,t,one,many])=>{let a=was[k],b=now[k],n=full(b),goal=PQ_GOALS[k].find(x=>x>n)||Math.max(n,1),up=Object.keys(b).filter(x=>b[x]>(a[x]||0)).length,pc=o=>Math.min(100,Math.max(0,100*sum(o)/goal));
  return LLh("div",{key:k,className:"pqp-row pqp-"+k},LLh("span",{className:"pqp-ic"},LLic(k,20)),LLh("div",{className:"pqp-t"},LLh("b",null,t),up>0&&LLh("span",{className:"pqp-up","aria-label":`${up} ${up===1?one:many} stronger`},"+"+up)),LLh("span",{className:"pqp-goal"},LLh("b",null,n)," learned, goal ",goal),
   LLh("span",{className:"pqp-bar",role:"img","aria-label":`${n} ${many} learned, next goal ${goal}`},LLh("i",{className:"new",style:{width:(on?pc(b):pc(a))+"%"}}),LLh("i",{style:{width:Math.min(pc(a),pc(b))+"%"}})))});
 return LLh("section",{className:"pqp"},LLh("h3",null,"Your Italian"),rows)}
/* ---------- the runner (same props as before: items, title, onRestart, onClose, onFinish, endNote) ---------- */
var PQ_LABEL={abbina:"Abbina le coppie",ascolta:"Ascolta e scegli",completa:"Completa la frase",tocca:"Tocca la parola",scrivi:"Scrivi la parola",ordina:"Metti in ordine",errore:"Trova l'errore",scegli:"Scegli la risposta",chat:"Parla con la volpe"};
function Fd({items:e,title:a,onRestart:i,onClose:t,onFinish:o,endNote:n}){
 let[r]=(0,vn.useState)(()=>(e||[]).map((x,k)=>pqConvert(x,k)).filter(Boolean)),{addMistake:am,removeMistake:rm,reviewCard:rc,advanceWord:aw,state:p}=oe(),[v,setV]=(0,vn.useState)(0),[res,setRes]=(0,vn.useState)({}),[en,setEn]=(0,vn.useState)(!1),[was]=(0,vn.useState)(()=>llProg(p));
 if(!r.length)return LLh("div",{className:"pq pq-empty"},LLh("p",null,"Nothing to practise here yet."));
 if(v>=r.length){let got=r.filter(x=>res[x.id]&&res[x.id].ok).length,pct=Math.round(100*got/r.length);
  return LLh("div",{className:"pq pq-end"},LLh("div",{className:"pq-k"},a),LLh("h2",null,got," of ",r.length," right"),n,
   LLh("div",{className:"pq-endfox"},(0,pi.jsx)(Pe,{size:64,expression:pct>=60?"wink":"thinking"}),LLh("p",null,pct===100?"Perfetto! Everything right.":pct>=60?"Benissimo! The ones you missed will come back in your next round.":"A few slipped past. I've noted them: they'll come back until they stick.")),
   (0,pi.jsx)(PQProg,{was,now:llProg(p)}),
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
function PQFb({x,it,good,bad,line,lineEn}){if(!x)return null;let ok=x.ok,sk=x.skipped;return LLh("div",{className:"pq-fb "+(sk?"skip":ok?"good":"bad")},LLh("b",null,sk?"Nessun problema!":ok?(good||"Giusto!"):(bad||"Quasi!")),line&&LLh("p",{lang:"it"},pqTap(line)),(lineEn||it.explain)&&LLh("p",{className:"pq-en2"},lineEn||it.explain))}
function PQSent({before,after,fill,state,cue}){return LLh("p",{className:"pq-sent",lang:"it"},pqTap(before),before?" ":"",LLh("span",{className:"pq-blank "+(state||"")},fill?pqTap(fill):" "),after?(/^[.,!?;:]/.test(after)?"":" "):"",pqTap(after),cue&&LLh("span",{className:"pq-cue"}," (",cue,")"))}
/* 3 · 6 · 1: pick one (Completa, Ascolta e scegli, Scegli) */
function PQChoice({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null),lis=it.fmt==="ascolta";
 (0,vn.useEffect)(()=>{if(lis){let k=setTimeout(()=>pqSay(it.line,.85),350);return()=>clearTimeout(k)}},[it.id]);
 let pick=o=>{if(x)return;setPk(o);let ok=pqNorm(o)===pqNorm(it.answer);done(ok);pqSay(it.say||it.line||(it.before!==void 0&&it.fmt!=="scegli"?[it.before,it.answer,it.after].join(" "):o))};
 let st=o=>!x?"":pqNorm(o)===pqNorm(it.answer)?"right":o===pk?"wrong":"dim",full=it.before!==void 0&&(it.before||it.after),itOpts=!(it.term&&!it.tk)&&!/^Cosa vuol dire/.test(it.ask||"");
 return LLh("div",{className:"pq-body"},
  lis&&LLh("div",{className:"pq-play"},LLh("button",{type:"button",className:"pq-playbig","aria-label":"Play",onClick:()=>pqSay(it.line,.85)},LLic("sound",40,2)),LLh("button",{type:"button",className:"pq-playslow",onClick:()=>pqSay(it.line,.55)},"slow")),
  it.term?LLh("h3",{className:"pq-term",lang:"it"},LLh("span",{className:"pq-tk"},it.tk||"Cosa vuol dire"),LLh("span",{className:"pq-tw"},x&&!it.tk?pqTap(it.term):it.term)):it.ask&&LLh("h3",{className:"pq-h",lang:"it"},it.ask),
  full&&(0,pi.jsx)(PQSent,{before:it.before,after:it.after,fill:x?it.answer:"",state:x?"ok":"",cue:it.cue}),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  LLh("div",{className:"pq-opts"+(it.fmt==="scegli"?" col":"")},it.options.map((o,k)=>LLh(x?"div":"button",{key:o+k,type:x?void 0:"button",className:"pq-opt "+st(o),onClick:x?void 0:()=>pick(o)},it.fmt==="scegli"&&LLh("span",{className:"pq-mk"},x&&st(o)==="right"?"✓":x&&st(o)==="wrong"?"✕":it.term?"":"ABC"[k]),x&&itOpts?pqTap(o):o))),
  lis&&!x&&LLh("button",{type:"button",className:"showans",onClick:()=>{done(!1,null,!0);pqSay(it.line)}},"I can't listen right now"),
  (0,pi.jsx)(PQFb,{x,it}))}
/* 4: Abbina le coppie */
function PQMatch({it,x,done}){let[sel,setSel]=(0,vn.useState)(null),[ok,setOk]=(0,vn.useState)([]),[bad,setBad]=(0,vn.useState)(null),[miss,setMiss]=(0,vn.useState)({});
 let tap=(side,k)=>{if(x||ok.includes(k))return;setBad(null);if(!sel||sel.side===side){setSel({side,k});side==="it"&&pqSay(it.pairs[k][0]);return}
  if(sel.k===k){let n=[...ok,k];setOk(n);setSel(null);pqSay(it.pairs[k][0]);if(n.length===it.pairs.length)done(Object.keys(miss).length===0,it.pairs.map((_,j)=>!miss[j]))}
  else{let b={};b[sel.side]=sel.k;b[side]=k;setBad(b);setMiss({...miss,[sel.k]:1,[k]:1});setSel(null);setTimeout(()=>setBad(null),700)}};
 let cls=(side,k)=>"pq-opt pq-pair "+(ok.includes(k)?"right":bad&&bad[side]===k?"wrong":sel&&sel.side===side&&sel.k===k?"sel":"");
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},"Trova le coppie"),
  ok.length===it.pairs.length?LLh("div",{className:"pq-paired"},it.pairs.map((q,k)=>LLh("div",{key:k,className:"pq-prow",style:{animationDelay:k*.09+"s"}},LLh("span",{className:"pq-opt pq-pair right",lang:"it"},pqTap(q[0])),LLh("span",{className:"pq-pl","aria-hidden":"true"}),LLh("span",{className:"pq-opt pq-pair right"},q[1])))):
  LLh("div",{className:"pq-match"},LLh("div",null,it.pairs.map((q,k)=>LLh("button",{key:k,type:"button",className:cls("it",k),lang:"it",disabled:ok.includes(k),onClick:()=>tap("it",k)},q[0]))),
   LLh("div",null,it.order.map(k=>LLh("button",{key:k,type:"button",className:cls("en",k),disabled:ok.includes(k),onClick:()=>tap("en",k)},it.pairs[k][1])))),
  x&&LLh("div",{className:"pq-fb "+(x.ok?"good":"bad")},LLh("b",null,x.ok?"Perfetto! Tutte le coppie giuste.":"Fatto! Le coppie sbagliate tornano presto.")))}
/* 7: Tocca la parola */
function PQTocca({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null);
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},it.ask),
  LLh("p",{className:"pq-tocca",lang:"it"},it.toks.map((t,k)=>x?LLh("span",{key:k,className:"pq-tw "+(k===it.ok?"ok":k===pk?"no":"")},pqTap(t)):LLh("button",{key:k,type:"button",className:"pq-tw",onClick:()=>{setPk(k);done(k===it.ok);pqSay(it.say||it.toks[it.ok])}},t))),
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
  LLh("div",{className:"pq-line"},o.length?o.map(k=>x?LLh("span",{key:k,className:"pq-tile "+(x.ok?"ok":shown?"":"no")},pqTap(tiles[k].t)):LLh("button",{key:k,type:"button",className:"pq-tile",onClick:()=>setO(o.filter(q=>q!==k))},tiles[k].t)):null),
  LLh("div",{className:"pq-bank"},tiles.map(({t,k})=>LLh("button",{key:k,type:"button",className:"pq-tile"+(o.includes(k)?" ghost":""),disabled:!!x||o.includes(k),onClick:()=>add(k)},t))),
  !x&&LLh("button",{type:"button",className:"showans",onClick:show},"Show the answer"),
  (0,pi.jsx)(PQFb,{x,it,bad:shown?"Ecco la frase giusta:":"Quasi! La frase giusta è:",line:x?it.target:null}))}
/* 8: Trova l'errore */
function PQError({it,x,done,en}){let[pk,setPk]=(0,vn.useState)(null);
 return LLh("div",{className:"pq-body"},LLh("h3",{className:"pq-h"},"Trova l'errore"),LLh("p",{className:"pq-en2 show"},"One word is wrong. Tap it."),
  LLh("p",{className:"pq-tocca",lang:"it"},it.toks.map((t,k)=>x?LLh("span",{key:k,className:"pq-tw "+(k===it.ok?"no":k===pk?"miss":"")},k===it.ok?t:pqTap(t)):LLh("button",{key:k,type:"button",className:"pq-tw",onClick:()=>{setPk(k);done(k===it.ok);pqSay(it.fix)}},t))),
  (en||x)&&it.en&&LLh("p",{className:"pq-en2"},it.en),
  (0,pi.jsx)(PQFb,{x,it,good:"Trovato! La frase giusta è:",bad:"Quasi! La frase giusta è:",line:x?it.fix:null}))}
/* V: Al bar con la volpe (fox chat: the fox speaks first, you answer twice, 3 replies) */
function PQChat({it,x,done,en}){let[t,setT]=(0,vn.useState)(0),[w,setW]=(0,vn.useState)({}),[open,setOpen]=(0,vn.useState)({}),[err,setErr]=(0,vn.useState)(0),[ok,setOk]=(0,vn.useState)(null),[typing,setTyping]=(0,vn.useState)(!1),tm=(0,vn.useRef)([]);
 (0,vn.useEffect)(()=>{let k=setTimeout(()=>pqSay(it.turns[0].fox.it),500);return()=>{clearTimeout(k);tm.current.forEach(clearTimeout)}},[it.id]);
 let msgs=[];for(let q=0;q<=Math.min(t,it.turns.length-1);q++){msgs.push({fox:1,...it.turns[q].fox});if(q<t){let r=it.turns[q].opts.find(z=>z.ok);msgs.push(r)}}if(t>=it.turns.length)msgs.push({fox:1,...it.end});
 if(typing)msgs.pop();
 let cur=t<it.turns.length&&!typing?it.turns[t]:null;
 let pick=(o,k)=>{if(ok!==null)return;if(o.ok){let n=t+1;setOk(k);pqSay(o.it);
   tm.current.push(setTimeout(()=>{setOk(null);setT(n);setTyping(!0);
     tm.current.push(setTimeout(()=>{setTyping(!1);pqSay(n<it.turns.length?it.turns[n].fox.it:it.end.it);if(n>=it.turns.length)done(err===0)},950))},600))}
  else{setW({...w,[t+"-"+k]:1});setErr(err+1);pqSay(o.it)}};
 return LLh("div",{className:"pq-body pq-chat"},msgs.map((m,k)=>LLh("div",{key:k,className:m.fox?"pq-cfox":"pq-cme"},m.fox&&(0,pi.jsx)(Pe,{size:40,expression:"sly"}),
   LLh("div",{className:"pq-cb "+(m.fox?"fox":"me"),lang:"it",onClick:ev=>{let w=ev.target.closest(".w");setOpen({...open,[k]:w?!0:!open[k]});w||pqSay(m.it)}},pqTap(m.it),(open[k]||en)&&LLh("span",{className:"pq-cen"},m.en)))),
  typing&&LLh("div",{key:"typing",className:"pq-cfox"},(0,pi.jsx)(Pe,{size:40,expression:"sly"}),LLh("div",{className:"pq-cb fox pq-typing","aria-label":"…"},LLh("i"),LLh("i"),LLh("i"))),
  cur&&LLh("div",{className:"pq-copts"},cur.opts.map((o,k)=>{let bad=w[t+"-"+k],good=ok===k;return LLh("button",{key:t+"-"+k,type:"button",className:"pq-copt"+(bad?" no":"")+(good?" ok":""),lang:"it",disabled:!!bad||ok!==null,onClick:()=>pick(o,k)},o.it,bad&&LLh("span",{className:"pq-cen"},o.en))})))}
var ce=E(F());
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
var ye=E(F());
function Pb(){let{state:e,ready:a}=oe();return a?(0,ye.jsxs)("div",{className:"atlas-page",children:[(0,ye.jsx)("div",{className:"wrap atlas-head"}),(0,ye.jsx)(LDisc,{state:e}),(0,ye.jsx)("div",{className:"wrap section",style:{paddingTop:8}})]}):(0,ye.jsx)("div",{className:"wrap section muted",children:"Loading\u2026"})}
var ls=E(F());
function Eb(){return(0,ls.jsxs)("div",{className:"narrow section",style:{textAlign:"center"},children:[(0,ls.jsx)(Pe,{size:120}),(0,ls.jsx)("h1",{children:"Pagina non trovata"}),(0,ls.jsx)("p",{className:"muted",children:"This page doesn't exist. The fox looked everywhere."}),(0,ls.jsx)(ae,{href:"/",className:"btn",children:"Back to the homepage"})]})}
Xc();
var pi=E(F());
window.__nav=Kc;
/* ===== LinguaLecta: Home, collections, streak (hand-written additions) ===== */
var LLh=(t,p,...c)=>(0,pi.jsx)(t,{...(p||{}),children:c.length===0?void 0:c.length===1?c[0]:c});
var llDayKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function llDays(e){let S=new Set;try{JSON.parse(localStorage.getItem("lingualecta:days")||"[]").forEach(k=>S.add(k))}catch{}Object.values(e.results||{}).forEach(r=>{r&&r.completedAt&&S.add(llDayKey(new Date(r.completedAt)))});return S}
function llStreakInfo(e){let S=llDays(e),t=new Date;t.setHours(12,0,0,0);let a=[...S].sort(),o={n:0,best:0,fr:0,frozen:new Set,S,today:!1};if(!a.length)return o;
 let d=new Date(a[0]+"T12:00:00"),end=new Date(t),run=0,best=0,fr=0,ex=0,won=LLScenes.state().freezes,frozen=new Set;end.setDate(end.getDate()-1);
 let hit=()=>{run++;best=Math.max(best,run);run%7===0&&(fr=Math.min(2,fr+1))};
 for(let i=0;d<=end&&i<4000;i++){let k=llDayKey(d);ex+=won.filter(x=>x===k).length;S.has(k)?hit():run>0&&fr+ex>0?(fr>0?fr--:ex--,frozen.add(k)):(run=0);d.setDate(d.getDate()+1)}
 let dt=S.has(llDayKey(t));dt&&hit();ex+=won.filter(x=>x===llDayKey(t)).length;return{n:run,best,fr:fr+ex,frozen,S,today:dt}}
function llFlameKind(n){return n<=0?"grey":n<7?"orange":n<30?"gold":n<100?"blue":"purple"}
var LLFLC={grey:["#f3ede4","#d9cdbb","#b3a48f"],orange:["#ffb347","#f2711c","#c4401a"],gold:["#fff1a8","#f2c45c","#c98a1a"],blue:["#c9f2ff","#5ad7ff","#1b6bd8"],purple:["#f1d9ff","#b77cff","#6b3fb0"]};
function llFlameSvg(k,size){let c=LLFLC[k]||LLFLC.orange,id="llf"+k+size;return`<svg width="${size}" height="${Math.round(size*56/48)}" viewBox="0 0 48 56" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient></defs><path d="M24 2 C27 14 40 20 40 36 C40 47 33 54 24 54 C15 54 8 47 8 36 C8 27 13 22 16 16 C17 22 20 25 23 25 C21 16 21 8 24 2 Z" fill="url(#${id})"/><path d="M24 30 C26 36 31 38 31 44 C31 49 28 52 24 52 C20 52 17 49 17 44 C17 40 19 38 21 35 C22 38 23 39 24 39 C23 36 23 33 24 30 Z" fill="${c[0]}" opacity=".85"/></svg>`}
var LLSNOW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3f7fa3" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3"/></svg>';
var llPlayable=c=>!!c.externalHref||c.modules.some(m=>!m.comingSoon);
/* where a learner is in a course from lessons/ (the list is lessons/shared/ll-courses.js); null for other courses.
   L = saved lessons, n = finished, all, any = started, cur = current lesson [id,it,en,picture], mid = halfway, t = last visit, p = part done (0-1) */
function llSum(id){let k=window.LLCourses.find(c=>c.id===id);if(!k)return null;let c=null;try{c=JSON.parse(localStorage.getItem(k.key))}catch{}
 let L=LLFinds.lessonsOf(id),S=k.lessons,is=x=>!!(L[x[0]]&&L[x[0]].done),n=S.filter(is).length,cur=S.find(x=>x[0]===(c&&c.cur))||S.find(x=>!is(x))||S[0],cs=L[cur[0]]||{},all=n===S.length;
 let part=cs.done?0:Math.min(.95,(cs.step||0)/Math.max(1,cs.total||13));
 return{L,n,all,cur,mid:!cs.done&&(cs.step||0)>0,t:c&&c.t||0,p:all?1:Math.min(1,(n+part)/S.length),any:n>0||Object.values(L).some(x=>x&&x.step>0)}}
function LLink({c,href,className,children}){return c&&c.externalHref?LLh("a",{href:c.externalHref,className},children):(0,pi.jsx)(ae,{href:href||`/courses/${c.id}`,className,children})}
/* small cards use the light copy images/small/<name>.avif (made by tools/small.sh); if it is missing the full photo is shown */
var llSmall=u=>u&&u.replace(/^images\/([\w-]+)\.(?:avif|jpg)$/,"images/small/$1.avif"),llFull=u=>e=>{let i=e.currentTarget;if(!i.dataset.full){i.dataset.full=1;i.src=u}};
function LCover({c,src,className,small}){let u=src||c&&c.photo&&c.photo.src;return u?LLh("img",{src:small?llSmall(u):u,onError:small?llFull(u):void 0,alt:"",className,loading:"lazy",style:c&&c.photo&&!src?{objectPosition:c.photo.position}:void 0}):LLh("span",{className:`${className} ll-drawn hue-${c?c.hue:"gold"}`},(0,pi.jsx)(on,{name:c?c.motif:"star",className:"ll-motif"}))}
/* the Home card: the course the learner is in the middle of (last visited first); otherwise the next one in the list after the course finished last */
function llContinue(){let A=window.LLCourses.map(k=>({k,c:et(k.id),s:llSum(k.id)})),last=l=>l.reduce((a,b)=>!a||b.s.t>=a.s.t?b:a,null),now=last(A.filter(x=>x.s.any&&!x.s.all));
 if(now)return{c:now.c,src:now.s.cur[3],title:now.s.cur[1],en:now.s.cur[2],p:now.s.p,mid:now.s.mid,where:`${now.k.short||now.c.titleIt} \xB7 Lesson ${now.k.lessons.indexOf(now.s.cur)+1} of ${now.k.lessons.length}`};
 let i=A.indexOf(last(A.filter(x=>x.s.all))),nx=[...A.slice(i+1),...A.slice(0,i+1)].find(x=>!x.s.all),f=nx||A[0];
 return{c:f.c,src:f.k.lessons[0][3],title:f.c.titleIt,en:f.c.title,p:nx?0:1,forYou:!!nx,size:nx&&`${f.k.lessons.length} short lessons`}}
/* Trending on Home: courses the learner has not started yet (all of them when there are none left); skip = the course on the big card */
var llLessonN=c=>c.lessonCount||(c.modules||[]).filter(m=>!m.comingSoon).length;
function llTrending(e,skip){let all=da.filter(c=>llPlayable(c)&&c.id!==skip),isNew=c=>{let s=llSum(c.id);return s?!s.any:!llPct(e,c)},pool=all.filter(isNew),by={};pool.length||(pool=all);pool.forEach(c=>{(by[c.topicId]=by[c.topicId]||[]).push(c)});let tops=Object.keys(by),seed=Math.floor(Date.now()/864e5),out=[];
 tops.sort((a,b)=>((a.charCodeAt(0)*31+seed)%97)-((b.charCodeAt(0)*31+seed)%97));
 tops.forEach(t=>{let L=by[t].slice().sort((a,b)=>(+!!b.photo)-(+!!a.photo)||(+!!b.externalHref)-(+!!a.externalHref));out.push(L[seed%Math.min(2,L.length)]||L[0])});return out.slice(0,8)}
function llName(e,u){let n=e.profile&&e.profile.displayName;if(n&&n.trim())return n.trim().split(/\s+/)[0];let m=u&&u.email;if(m){let f=m.split("@")[0].split(/[._-]/)[0];if(f&&/^[a-z]+$/i.test(f))return f[0].toUpperCase()+f.slice(1).toLowerCase()}return""}
/* LinguaLecta: fox line on Home. Italian; a tap shows the English (looks the same). Rotates each time the app opens. */
var LLSAY=[["Ciao! Iniziamo?","Hi! Shall we start?"],["Ciao! Una storia?","Hi! A story?"],["Vediamo!","Let's see!"],["Ciao! Ci sei?","Hi! Are you in?"],["Si va?","Shall we go?"]],LLSAYMID=["Dove eravamo?","Where were we?"],llSayN=null;
function LFoxSay({mid}){let[en,setEn]=(0,vn.useState)(!1);if(llSayN===null){let n=0;try{n=+(localStorage.getItem("lingualecta:foxsay")||0)||0;localStorage.setItem("lingualecta:foxsay",String(n+1))}catch{n=Math.floor(Math.random()*LLSAY.length)}llSayN=n%LLSAY.length}let l=mid?LLSAYMID:LLSAY[llSayN];return LLh("span",{className:"ll-say-b",lang:en?"en":"it",onClick:()=>setEn(v=>!v),style:{WebkitTapHighlightColor:"transparent",userSelect:"none",WebkitUserSelect:"none"}},LLh("i",{"aria-hidden":"true"}),en?l[1]:l[0])}
function LHome(){let{state:e,ready:a,user:u}=oe();if(!a)return LLh("div",{className:"wrap section muted"},"Loading…");let k=llContinue(),T=llTrending(e,k.c.id);
 let nm=llName(e,u);return LLh("div",{className:"wrap ll-home"},
  k&&LLh("section",{className:"ll-sec"},LLh("div",{className:"ll-say"},LLh("span",{className:"ll-say-fox"},(0,pi.jsx)(LFoxAlive,{size:64})),(0,pi.jsx)(LFoxSay,{mid:!k.forYou})),
   (0,pi.jsx)(LLink,{c:k.c,href:k.href,className:"ll-cont",children:[(0,pi.jsx)(LCover,{c:k.c,src:k.src,className:"ll-cont-img"},"i"),LLh("span",{key:"g",className:"ll-cont-shade"}),k.mid&&LLh("span",{key:"c",className:"ll-cont-tag"},LLh("svg",{viewBox:"0 0 24 24",width:13,height:13,"aria-hidden":"true"},LLh("path",{d:"M12 4a8 8 0 1 0 8 8",fill:"none",stroke:"currentColor",strokeWidth:2.6,strokeLinecap:"round"}),LLh("path",{d:"M10.5 8.6v6.8l5.4-3.4z",fill:"currentColor"})),"Continue"),LLh("span",{key:"t",className:"ll-cont-text"},k.where&&LLh("span",{className:"ll-cont-where"},k.where),LLh("span",{className:"ll-cont-title"},k.title),LLh("span",{className:"ll-cont-en"},k.en),k.size&&LLh("span",{className:"ll-cont-where"},k.size),!k.forYou&&LLh("span",{className:"ll-bar"},LLh("i",{style:{width:`${Math.round(100*k.p)}%`}}))),LLh("span",{key:"p",className:"ll-play","aria-hidden":"true"},LLh("svg",{viewBox:"0 0 24 24",width:22,height:22},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))]})),
  LLh("section",{className:"ll-sec"},LLh("div",{className:"ll-h-row"},LLh("h2",{className:"ll-h"},"Trending"),(0,pi.jsx)(ae,{href:"/library",className:"ll-more",children:"All"})),
   LLh("div",{className:"ll-rail"},T.map(c=>(0,pi.jsx)(LLink,{c,className:"ll-tcard",children:[(0,pi.jsx)(LCover,{c,small:!0,className:"ll-tcard-img"},"i"),LLh("span",{key:"g",className:"ll-tcard-shade"}),LLh("span",{key:"n",className:"ll-tcard-text"},LLh("span",{className:"ll-tcard-title"},c.titleIt),LLh("span",{className:"ll-tcard-en"},c.title),LLh("span",{className:"ll-tcard-n"},llLessonN(c),llLessonN(c)===1?" lesson":" lessons"))]},c.id)))),
  LLh("section",{className:"ll-sec"},LLh("h2",{className:"ll-h"},"Practise Italian"),(0,pi.jsx)(LAction,{}),(0,pi.jsx)(LPractise,{e,mode:"home"})))}
/* Discoveries as collections */
function LLib(){return LLh("div",{className:"lb-grid"},tm.map(t=>{let inner=[LLh("span",{key:"i",className:t.photo?"lb-img":`lb-img ll-drawn hue-${t.hue}`},t.photo?LLh("img",{src:llSmall(t.photo.src),onError:llFull(t.photo.src),alt:"",loading:"lazy",style:{objectPosition:t.photo.position}}):(0,pi.jsx)(on,{name:t.motif,className:"ll-motif"})),LLh("span",{key:"b",className:"lb-bar"},LLh("span",{className:"lb-it"},t.titleIt),LLh("span",{className:"lb-en"},t.title))];return t.comingSoon?LLh("div",{key:t.id,className:"lb-tile soon","aria-label":`${t.title}: coming soon`},inner,LLh("span",{key:"s",className:"ll-cont-tag lb-soon"},"Coming soon")):(0,pi.jsx)(ae,{href:`/topics/${t.id}`,className:"lb-tile",children:inner},t.id)}))}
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
/* phrases from Italian in Action: once saved, they are on the Phrases page and in its practice */
Object.keys(LLScenes.PHRASES).forEach(it=>{LLPH.some(p=>p.it===it)||LLPH.push({it,en:LLScenes.PHRASES[it],w:it.split(" ").map((t,i)=>[t,LLScenes.GLOSSES[it][i]]),sit:"scene"})});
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
var LLKIND={all:{t:"Everything",s:"A bit of everything",ic:"review",bg:"#fdeee0",fg:"#c4561f",build:e=>llMix(e)},words:{t:"Words",s:"Your words, core words or a mix",ic:"words",bg:"#fdeee0",fg:"#c4561f",build:e=>llWordItems(e,10,"mix")},grammar:{t:"Grammar",s:"The grammar you've met",ic:"grammar",bg:"#f0e9fa",fg:"#7a5cae",build:e=>llGPractice()},phrases:{t:"Phrases",s:"Yours, everyday or a mix",ic:"phrases",bg:"#e7f4ea",fg:"#2f7a4a",build:()=>llPhraseItems(10,"mix")},mistakes:{t:"Your mistakes",s:"Things you got wrong",ic:"mistakes",bg:"#fbe7e4",fg:"#b0302a",build:e=>llMistakeItems(e,10)}};
function llCounts(e){let all=Object.values(e.cards||{}),cards=all.filter(c=>!c.core),learn=cards.filter(c=>!Rt(c)).length,g=llGMet().length,ph=llPhrasesSaved().length,mi=(e.mistakes||[]).length;return{words:cards.length,learned:all.filter(Rt).length,wordsDue:Math.min(learn||5,10),grammar:g,phrases:ph,mistakes:mi}}
/* every practice round has 10 exercises: the chosen kind first, built again with new picks if short, then topped up from the general mix */
/* the wrong words of the last questions "Trova l'errore": the next one is always another word */
var LLWRONG=[],pqWrong=it=>pqNorm(it.toks[it.ok]);
function llTen(build,e,n){n=n||10;let out=[],seen=new Set,cnt={},cap=f=>f==="chat"?1:f==="abbina"?2:3;
 let take=a=>{for(let it of a||[]){if(out.length>=n)break;let x=pqConvert(it,out.length);if(!x||seen.has(x.id))continue;let f=x.fmt;if((cnt[f]||0)>=cap(f))continue;if(f==="errore"){let w=pqWrong(x);if(LLWRONG.includes(w))continue;LLWRONG=[w,...LLWRONG].slice(0,6)}seen.add(x.id);cnt[f]=(cnt[f]||0)+1;out.push(x)}};
 for(let t=0;t<6&&out.length<n;t++){try{take(pqVary(build()))}catch{}}
 for(let t=0;t<4&&out.length<n;t++){try{take(pqVary(llMix(e)))}catch{}}
 let w=out.filter(i=>i.fmt!=="scrivi"),wr=out.filter(i=>i.fmt==="scrivi");return[...pqSpread(w),...wr]}
/* a practice round needs the example sentences */
function LSession(p){return(0,pi.jsx)(LLWait,{need:["practice","dictionary","words"],view:()=>(0,pi.jsx)(LRound,p)})}
function LRound({e,kind,onClose}){let[round,setRound]=(0,vn.useState)(1),items=(0,vn.useMemo)(()=>{try{let[k,src]=String(kind).split(":");return llTen(()=>k==="gstep"?llGPractice(src):k==="scene"?llSceneItems(src):k==="words"?llWordItems(e,10,src||"mix"):k==="phrases"?llPhraseItems(10,src||"mix"):LLKIND[k].build(e),e)}catch(x){return[]}},[kind,round]),[k0,s0]=String(kind).split(":"),tt=k0==="words"&&s0?LLWSRC[s0].t:k0==="phrases"&&s0?LLPHSRC[s0].t:k0==="scene"?((LLSIT.find(x=>x.id===s0)||{}).it||"Scena"):k0==="gstep"?(((window.LLGrammar&&LLGrammar.STEPS.find(x=>x.id===s0))||{}).name||"Grammar"):k0==="grammar"?"Grammar":"Practise";return(0,pi.jsx)(Sheet,{onClose,children:(0,pi.jsx)(Fd,{title:tt,items,onRestart:()=>setRound(r=>r+1),onClose},kind+round)})}
function LPractiseSheet({e,onPick,onClose}){let n=llCounts(e);return(0,pi.jsx)(Sheet,{onClose,children:LLh("div",{className:"lps"},
 LLh("div",{className:"lps-fox"},(0,pi.jsx)(Pe,{size:46,expression:"curious"}),LLh("span",{className:"lps-bubble"},"What shall we practise?")),
 ["all","words","grammar","phrases","mistakes"].map(k=>{let K=LLKIND[k],c=k==="all"?10:k==="words"?n.wordsDue:k==="grammar"?n.grammar:k==="phrases"?(n.phrases||LLPH.length):n.mistakes,off=k==="mistakes"&&!n.mistakes;return LLh("button",{key:k,type:"button",className:"lps-opt"+(k==="all"?" first":""),disabled:off,onClick:()=>onPick(k)},LLh("span",{className:"lps-ic",style:{background:K.bg,color:K.fg}},LLic(K.ic,20)),LLh("span",{className:"lps-t"},LLh("b",null,K.t),LLh("span",null,K.s)),LLh("b",{className:"lps-n"},c),LLh("span",{className:"lps-chev"},LLic("chev",18,2.2)))}))})}
/* Italian in Action (scenes/): the blue button on Home, and the card on the Italian page */
var LLACTPLAY=LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"}));
function llNextScene(){return LLScenes.recommended()[0]||LLScenes.BIG.find(s=>!LLScenes.played(s))||LLScenes.BIG[0]}
function LAction(){let p=llNextScene().c.photo.src;return LLh("a",{className:"lpr-big lact",href:"scenes/"},LLh("img",{className:"lpr-bic",src:llSmall(p),onError:llFull(p),alt:""}),LLh("span",{className:"lpr-bt"},LLh("b",null,"Italian in Action"),LLh("span",null,"Play your next scene")),LLh("span",{className:"lpr-play"},LLACTPLAY))}
function LActionCard(){let s=llNextScene(),p=s.img||s.c.photo.src;return LLh("section",{className:"lacts"},LLh("div",{className:"ll-h-row"},LLh("h2",null,"Italian in Action"),LLh("a",{href:"scenes/",className:"ll-more"},"See all")),
 LLh("a",{className:"lactc",href:`scenes/?s=${s.k}&from=italian`},LLh("img",{src:llSmall(p),onError:llFull(p),alt:""}),LLh("span",{className:"lactt"},LLh("b",{lang:"it"},s.it),LLh("span",null,LLScenes.recommended()[0]===s?"Recommended for you":`${s.en} \xB7 ${s.min} min`)),LLh("span",{className:"lactg"},"Azione!")))}
function LPractise({e}){let[open,setOpen]=(0,vn.useState)(null),n=llCounts(e);return LLh("div",{className:"lpr"},
 LLh("button",{type:"button",className:"lpr-big",onClick:()=>setOpen("pick")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise"),LLh("span",null,"10 quick questions")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
 open==="pick"&&(0,pi.jsx)(LPractiseSheet,{e,onPick:k=>setOpen(k==="words"?"wpick":k==="phrases"?"ppick":k),onClose:()=>setOpen(null)}),
 open==="ppick"&&(0,pi.jsx)(LPhPick,{onPick:k=>setOpen("phrases:"+k),onClose:()=>setOpen(null)}),
 open==="wpick"&&(0,pi.jsx)(LWordPick,{e,onPick:k=>setOpen("words:"+k),onClose:()=>setOpen(null)}),
 open&&open!=="pick"&&open!=="wpick"&&open!=="ppick"&&(0,pi.jsx)(LSession,{e,kind:open,onClose:()=>setOpen(null)}))}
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
 /* more mistakes for this step, each with another wrong word in another place */
 (S.wrong||[]).forEach((w,k)=>out.push({id:`g:${S.id}:w${k}`,fmt:"errore",source:"grammar",noMistake:!0,gstep:S.id,toks:w.toks,ok:w.ok,fix:w.fix,en:w.en}));
 if(S.order){let o=S.order,t=o.words.join(" ");out.push({id:`g:${S.id}:o`,fmt:"ordina",source:"grammar",noMistake:!0,gstep:S.id,tiles:li([...o.words,o.trap,...pqTraps(o.words,1,[o.trap])]),target:t,head:o.head,answer:t,say:t})}
 if(S.chat)out.push({id:`g:${S.id}:chat`,fmt:"chat",source:"grammar",noMistake:!0,gstep:S.id,turns:S.chat,end:{it:"Perfetto! Te lo ricordi bene.",en:"Perfect! You remember it well."}});
 return out}
/* weakest met steps first (a brand-new learner practises the first step of the path) */
function llGPractice(only){let all=llGOver(),met=all.filter(x=>x.met||x.started).sort((a,b)=>(a.score==null?-1:a.score)-(b.score==null?-1:b.score));if(!met.length&&all.length)met=[all[0]];
 let first=only?all.filter(x=>x.step.id===only):[],rest=met.filter(x=>x.step.id!==only).slice(0,4);
 return[...li(first.flatMap(x=>llGItems(x.step))),...li(rest.flatMap(x=>llGItems(x.step)))]}
function llGWords(S){return(S.hl||[]).join(" · ")}
function LGSpot({S}){let[en,setEn]=(0,vn.useState)(!1),[more,setMore]=(0,vn.useState)(!1),hl=t=>llGmHl(t,S.hl);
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
function llGmHl(t,H){H=(H||[]).filter(Boolean).slice().sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));if(!H.length)return String(t);return String(t).split(new RegExp("(?<![A-Za-zÀ-ÿ'])("+H.join("|")+")(?![A-Za-zÀ-ÿ])","i"+"g")).map((w,k)=>k%2?LLh("b",{key:k},w):w)}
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
  (0,pi.jsx)(LPractise,{e}),
  (0,pi.jsx)(LPTilesBig,{e}),
  (0,pi.jsx)(LActionCard,{}),
  recent.length>0&&LLh("section",{className:"it2-recent"},LLh("div",{className:"ll-h-row"},LLh("h2",null,"Recently saved"),(0,pi.jsx)(ae,{href:"/mywords",className:"ll-more",children:"All"})),recent.map(c=>LLh("div",{key:c.word,className:"it2-row"},LLh("b",null,c.word),LLh("span",null,c.en)))))}
/* the three tiles: your own numbers; a tile that is still at zero says how much there is to learn */
function LPTilesBig({e}){let n=llCounts(e);let T=(h,k,num,label,sub)=>(0,pi.jsx)(ae,{href:h,className:"lpt big lpt-"+k,children:[LLh("span",{key:"i",className:"lpt-ic"},LLic(k,20)),LLh("b",{key:"n",className:"lpt-n"},num),LLh("span",{key:"l",className:"lpt-l"},label),LLh("span",{key:"s",className:"lpt-s"},sub)]},k);let sit=LLSIT.slice(0,6).reduce((a,S)=>a+S.ph.length,0),steps=window.LLGrammar.STEPS.length;return LLh("div",{className:"lpt-row"},n.words||n.learned?T("/mywords","words",n.words,"Words",`${n.learned} mastered`):T("/mywords","words",LLCORE.length,"Words","to learn"),T("/grammar","grammar",n.grammar||steps,"Grammar",n.grammar===1?"step":"steps"),n.phrases?T("/phrases","phrases",n.phrases,"Phrases","saved"):T("/phrases","phrases",sit,"Phrases","to learn"))}
/* ---- Phrases page ---- */
function LPhrases(){let{state:e}=oe(),[sv,setSv]=(0,vn.useState)(llPhrasesSaved()),[open,setOpen]=(0,vn.useState)(null),[sit,setSit]=(0,vn.useState)(null),[all,setAll]=(0,vn.useState)(!1),[,tick]=(0,vn.useState)(0),g=llPhProg(),d=llScenes(),mine=LLPH.filter(p=>sv.includes(p.it)),nx=llNextSit();
 let close=()=>{setOpen(null);tick(t=>t+1)};
 let row=p=>LLh("div",{key:p.it,className:"ph-row"},LLh("div",{className:"ph-t"},(0,pi.jsx)(LPhrase,{p}),LLh("span",{className:"ph-en"},p.en)),llPhLearned(p.it,g)&&LLh("i",{className:"lw-ok","aria-label":"Learned"},LLic("check",14,2.6)),LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Listen",onClick:()=>xe(p.it,.85)},LLic("sound",16,2)),sv.includes(p.it)?LLh("span",{className:"ph-ok","aria-label":"Saved"},LLic("check",16,2.4)):LLh("button",{type:"button",className:"icon-btn sm","aria-label":"Save",onClick:()=>setSv([...llSavePhrase(p.it)])},LLic("plus",16,2.2)));
 let S=sit&&LLSIT.find(x=>x.id===sit);
 return LLh("div",{className:"wrap it2 ph lw"},LLh("div",{className:"it2-head"},LLh("h1",null,"Phrases")),
  LLh("button",{type:"button",className:"lpr-big ph-big",onClick:()=>setOpen("ppick")},LLh("span",{className:"lpr-bic"},LLic("review",24)),LLh("span",{className:"lpr-bt"},LLh("b",null,"Practise phrases"),LLh("span",null,"Yours, everyday or a mix")),LLh("span",{className:"lpr-play"},LLh("svg",{viewBox:"0 0 24 24",width:18,height:18,"aria-hidden":"true"},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))),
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
var LLLOOKS=["Adventurer","Scholar","Ice Explorer","Chef","Pizzaiolo","Scientist","Virus Hunter","Doctor","Racer","Jungle Explorer","Ranger","Pilot","Captain","Pirate","Wizard","Knight","Astronaut","Poet","Royal","Centurion"];
function llLookOpen(e,n){llStateNow=e||llStateNow;if(n==="Adventurer"||n==="Scholar")return!0;if(n==="Centurion")return!!llStateNow&&llStreakInfo(llStateNow).best>=100;return LLFinds.lookOpen(n)}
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
function llCoursesDone(e){let r=Object.keys(e.results||{}),n=0;for(let c of da){if(c.externalHref){llSum(c.id).all&&n++;continue}let pl=(c.modules||[]).filter(m=>!m.comingSoon);if(pl.length&&pl.every(m=>r.some(k=>k.startsWith(`${c.id}/${m.id}@`))))n++}return n}
function llGramMastered(e){let n=0;try{Ni.forEach(x=>{try{vo(e,x.id)==="mastered"&&n++}catch{}})}catch{}return n}
function llAniHave(e,g){let c=llCounts(e);return g==="first"||g==="words"?c.learned:g==="grammar"?llGramMastered(e):g==="streak"||g==="fantasy"?llStreakInfo(e).best:g==="courses"?llCoursesDone(e):0}
function llAniPicked(){try{let a=JSON.parse(localStorage.getItem("lingualecta:animals")||"[]");return Array.isArray(a)?a:[]}catch{return[]}}
/* the animals of a group that were chosen there; animals won with scenes do not use up a choice */
function llAniOwn(g){let s=LLScenes.state().animals;return llAniPicked().filter(k=>!s.includes(k)&&(LLANIMALS.find(x=>x[0]===k)||[])[3]===g).length}
function llAniPick(k){try{let a=llAniPicked();a.includes(k)||a.push(k);localStorage.setItem("lingualecta:animals",JSON.stringify(a))}catch{}}
function llAniMain(){try{return localStorage.getItem("lingualecta:animal")||"fox"}catch{return"fox"}}
function llAniSetMain(k){try{k==="fox"?localStorage.removeItem("lingualecta:animal"):localStorage.setItem("lingualecta:animal",k)}catch{}}
function llAniOpen(e,k){let a=LLANIMALS.find(x=>x[0]===k);if(!a)return!1;if(a[3]==="start")return!0;if(a[3]==="first")return llAniHave(e,"first")>=20;return llAniPicked().includes(k)}
function llAniPicks(e,g){let G=LLAGRP[g];if(!G||g==="first")return 0;let have=llAniHave(e,g),reached=G.need.filter(n=>have>=n).length,used=llAniOwn(g);return Math.max(0,reached-used)}
function llAniNext(e,g){let G=LLAGRP[g],have=llAniHave(e,g);return G.need.find(n=>have<n)||G.need[G.need.length-1]}
function llAniHow(e,g,need){let n=llAniOwn(g);return g==="first"?"Master 20 words to unlock this animal.":g==="words"?`Master ${need} words to be able to choose this animal.`:g==="grammar"?`Master ${need} grammar patterns to be able to choose this animal.`:g==="streak"?`Keep a ${need}-day streak to be able to choose this animal.`:g==="courses"?`Finish ${need} full courses to be able to choose this animal.`:n?`Keep a ${need}-day streak to be able to choose this creature.`:"Keep a 30-day streak to be able to choose your first legendary creature."}
function LAnimalDetail({e,k,main,onMain,onPick,onClose}){let[buy,setBuy]=(0,vn.useState)(!1),a=LLANIMALS.find(x=>x[0]===k),g=a[3],G=LLAGRP[g],on=llAniOpen(e,k),pk=!on&&llAniPicks(e,g)>0,have=G?llAniHave(e,g):0,need=G?llAniNext(e,g):0,grp=LLANIMALS.filter(x=>x[3]===g);
 let row=grp.length>1&&LLh("div",{className:"ds2-anirow"},grp.map(x=>{let o=llAniOpen(e,x[0]);return LLh("span",{key:x[0],className:"ds2-animini"+(o?"":" locked")+(x[0]===k?" me":"")},LLsvg(LLANIM[x[0]],"ds2-anisvg"),LLh("b",null,x[1]))}));
 return LLh("div",{className:"modal-back",onClick:onClose},LLh("div",{className:"card modal ds2-detail ds2-anidet",role:"dialog","aria-label":a[1],onClick:x=>x.stopPropagation()},
  LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:onClose},"✕"),
  LLh("span",{className:"ds2-anibig"+(on?"":" locked")},LLsvg(LLANIM[k],"ds2-anisvg"),!on&&LLh("span",{className:"ds2-aniq"},"?")),
  LLh("h2",null,a[1]),LLh("p",{className:"muted ds2-anit"},a[2]),
  on?LLh("div",{className:"ds2-wear"},main===k?LLh("span",{className:"ds2-wearing"},"Your animal"):LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>onMain(k)},"Make it my animal"))
  :pk?LLh("div",{className:"ds2-anipk"},LLh("p",null,"You reached ",have," ",G.what,"! Choose 1 of these:"),row,LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>onPick(k)},"Choose the ",a[1]))
  :LLh("div",{className:"ds2-anihow"},LLh("p",null,llAniHow(e,g,need)),(0,pi.jsx)(ae,{href:G.go,className:"btn sm",children:G.btn}),LLh("button",{type:"button",className:"ds2-buy",onClick:()=>setBuy(!0)},"Get it now · $1.50"),buy&&LLh("p",{className:"small muted"},"Payments are coming soon."))))}
function llEsc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function llCStarted(id){let s=llSum(id);if(s)return s.any;let e=llStateRef();return Object.keys(e&&e.results||{}).some(k=>k.startsWith(id+"/"))}
var llStateNow=null;
function llStateRef(){return llStateNow||{}}
function llIceDone(k){let s=llSum("animali-glaciali");return!!(s.L[k]&&s.L[k].done)}
function llTopicsLiked(){let e=llStateRef(),t=new Set;Object.keys(e.results||{}).forEach(k=>{let c=et(k.split("/")[0]);c&&t.add(c.topicId||c.topic)});llSum("animali-glaciali").any&&t.add("natura");t.size||t.add("natura");return t}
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
 ["yellowstone","Yellowstone","","supervulcani","44°26′N · 110°35′W",21.0,21.0,"Sotto il parco dorme un supervulcano.","A supervolcano sleeps under the park."],
 ["nassau","Nassau","","pirati","25°03′N · 77°20′W",29.2,30.6,"All'inizio del Settecento era una repubblica di pirati.","In the early 1700s it was a pirate republic."],
 ["atene","Atene","","filosofia-greca","37°58′N · 23°43′E",58.3,21.6,"Qui Socrate parla con i giovani nella piazza, l'agorà.","Here Socrates talked with young people in the square, the agora."],
 ["karakorum","Karakorum","","gengis-khan","47°12′N · 102°50′E",74.5,16.0,"Era la capitale dell'impero mongolo.","It was the capital of the Mongol Empire."]];
var LLBE2=[["trex","Il T. rex","Tyrannosaurus rex","dinosauri","Il suo morso era tra i più forti di sempre.","Its bite was among the strongest ever."],
 ];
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
   One find per course, from the treasure chest (ll-finds.js). */
function llFindOf(k,id){return Object.keys(LLFinds.FINDS).find(c=>LLFinds.FINDS[c].pool===k&&LLFinds.FINDS[c].item===id)}
function llFindItem(c,x){let f=LLFinds.FINDS[c];return Object.assign(x||{id:f.item},{name:f.it,course:c,find:c,it:f.fact,en:f.factEn,on:LLFinds.got(c),art:`<svg viewBox="0 0 400 400" width="100%" height="100%" aria-hidden="true"><image href="${LLFinds.img(c)}" width="400" height="400"/></svg>`})}
function llHasCourse(k,x){return!!x.find||k!=="cookbook"&&!!LLFinds.COURSES[x.course]}
/* every find of a course is in its collection, also when the lists above have no place for it yet.
   "more" of the find in ll-courses.js fills in the small texts of that collection (years, lat, sub, year, col, sym, cat) */
var LLMORE={cookbook:{r:{}},laboratorium:{sym:"?",cat:"bio"},bestiary:{lat:""},madeinitaly:{year:"",col:"#1f5f8a"},herbarium:{lat:""},gallery:{sub:""},halloffame:{years:""}};
function llColItems(k,e){let L=llColItemsOwn(k,e);Object.keys(LLFinds.FINDS).forEach(c=>{let f=LLFinds.FINDS[c];if(f.pool!==k||L.some(x=>x.find===c))return;let i=L.findIndex(x=>x.id===f.item),x=llFindItem(c,Object.assign({},LLMORE[k],i<0?{id:f.item}:L[i],f.more));if(i<0)L.push(x);else L[i]=x});if(k==="laboratorium")L.forEach((x,i)=>x.n=i+1);return L}
function llColItemsOwn(k,e){let X3=llColItems3(k,e);if(X3)return X3;
 if(k==="cookbook")return Dd.map(r=>({id:r.id,name:r.title,course:(r.lessonKey||"pasta-pizza").split("/")[0],on:!1,art:LLA2[{tiramisu:"cb_tiramisu"}[r.id]]||LLPLATE,r})).map(x=>{let c=llFindOf(k,x.id);return c?Object.assign(llFindItem(c,x),{name:x.r.title}):x});
 if(k==="atlas")return LLAT2.map(x=>({id:x[0],name:x[1],art:LLA2[x[2]]||"",course:x[3],coord:x[4],px:x[5],py:x[6],it:x[7],en:x[8],on:x[3]==="animali-glaciali"?llSum("animali-glaciali").n>=2:llCStarted(x[3])}));
 if(k==="bestiary")return LLBE2.map(x=>({id:x[0],name:x[1],lat:x[2],course:x[3],art:"",it:x[4],en:x[5],on:llCStarted(x[3])}));
 if(k==="timemachine"){let o=[];LLTM2.forEach(([era,ms])=>ms.forEach(m=>o.push({id:m[0],era,year:m[1],name:m[2],art:LLA2[m[3]]||"",course:m[4],it:m[5],en:m[6],on:m[4]==="animali-glaciali"?llIceDone("mammut"):llCStarted(m[4])})));return o}
 if(k==="planetarium")return LLPL2.map(x=>({id:x[0],name:x[1],art:x[0]==="terra"?LLEARTH:LLA2[x[2]]||llBall({venere:"#e8c27a",marte:"#d0603a",giove:"#d9a873",sole:"#ffc94a"}[x[0]]||"#ccc"),course:x[3],r:x[4],it:x[6],en:x[7],on:x[0]==="terra"||llCStarted(x[3])}));
 if(k==="laboratorium")return LLLB2.map(x=>{let c=llFindOf(k,x[0]),y={id:x[0],sym:x[1],name:x[2],cat:x[3],art:LLA2[x[4]]||"",course:x[5],it:x[6],en:x[7],on:llCStarted(x[5])};return c?llFindItem(c,y):y}).map((x,i)=>Object.assign(x,{n:i+1}));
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
function llDetail(k,x,en){if(x.find&&!(k==="cookbook"&&x.r.steps)){let s=(LLSKIN3[k]||{bestiary:["#233d2c","#e9dfbf","Il Bestiario","#f1ead4"],laboratorium:["#145847","#e6f5ee","Il laboratorio","#f3f8f5"],herbarium:["#efe9d6","#1f1a15","L'erbario","#efe9d6"],gallery:["#6e1f24","#f6e7c6","La galleria","#fbf4e6"],cookbook:["#7a2a1c","#fbe9df","Il Ricettario","#fbf4ec"]}[k]),C=et(x.course);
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
function LLockSheet({kicker,title,sub,cid,more,streak,art,onClose}){let c=LLFinds.COURSES[cid]&&et(cid),q=c&&c.question;return LLh("div",{className:"cl2-sheet-back",onClick:onClose},LLh("div",{className:"cl2-lsheet",role:"dialog","aria-label":title,onClick:x=>x.stopPropagation()},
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
 let tap=ev=>{let t=ev.target.closest("[data-a]");if(!t)return;let a=t.getAttribute("data-a");if(a==="close")item?(setItem(null),setEn(!1)):onClose();else if(a==="en")setEn(v=>!v);else if(a==="zin")setLv(v=>Math.min(2,v+1));else if(a==="zout")setLv(v=>Math.max(0,v-1));else if(/^g[vw]:/.test(a))llMark(a[1],a.slice(3)),setTk(v=>v+1);else if(a.startsWith("item:"))setItem(a.slice(5));else if(a.startsWith("lock:"))setLock(a.slice(5))};
 let lk=lock&&items.find(x=>String(x.id)===lock);
 (0,vn.useLayoutEffect)(()=>{let n=k==="timemachine"&&!it&&pg.current?pg.current.querySelector(".cl2-tm4-fox"):null;n!==slot&&setSlot(n)});
 return LLh("div",{className:"cl2-overlay cl2-"+k},
  it?LLh("div",{className:"cl2-page",onClick:tap,dangerouslySetInnerHTML:{__html:llDetail(k,it,en)}}):LLh("div",{className:"cl2-page",ref:pg,onClick:tap,dangerouslySetInnerHTML:{__html:html}}),
  slot&&!it&&(0,LI.createPortal)((0,pi.jsx)(LTmFox,{}),slot),
  lk&&(0,pi.jsx)(LLockSheet,{kicker:"LOCKED · "+((LLCOL2.concat(LLCOLIT).find(c=>c[0]===k)||[])[1]||"").toUpperCase(),title:lk.name,sub:lk.find?"Finish every lesson to open this course's chest.":llHasCourse(k,lk)?"Found somewhere in this course.":"Unlocked by:",cid:llHasCourse(k,lk)?lk.course:"",art:LLh("span",{className:"cl2-ls-seal",dangerouslySetInnerHTML:{__html:LLSEAL}}),onClose:()=>setLock(null)}))}
/* ---------- fox looks ---------- */
/* open looks first, then the looks of a set of courses (SETS in ll-finds.js), then the ones that wait for a set */
function llLookSorted(e){llStateNow=e;let open=LLLOOKS.filter(n=>llLookOpen(e,n)),lk=LLLOOKS.filter(n=>!llLookOpen(e,n));return open.concat(lk.filter(n=>LLFinds.SETS[n]),lk.filter(n=>!LLFinds.SETS[n]))}
var LLFLASK="<svg width=\"150\" height=\"150\" viewBox=\"0 0 150 150\" aria-hidden=\"true\" style=\"position: absolute; right: -6px; top: 34px\">\n    <defs><linearGradient id=\"lbL\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7cf2c8\"/><stop offset=\"1\" stop-color=\"#21b08a\"/></linearGradient></defs>\n    <path d=\"M60 22 H90 M66 22 V62 L34 118 Q28 130 42 130 H108 Q122 130 116 118 L84 62 V22\" fill=\"rgba(255,255,255,.08)\" stroke=\"#bfeedd\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <path d=\"M50 92 H100 L114 118 Q118 126 108 126 H42 Q32 126 36 118Z\" fill=\"url(#lbL)\" opacity=\".9\"/>\n    <g fill=\"#e9fff7\" opacity=\".9\"><circle cx=\"62\" cy=\"108\" r=\"4\"/><circle cx=\"80\" cy=\"100\" r=\"3\"/><circle cx=\"92\" cy=\"114\" r=\"5\"/><circle cx=\"74\" cy=\"78\" r=\"3\"/><circle cx=\"80\" cy=\"60\" r=\"2.4\"/><circle cx=\"72\" cy=\"44\" r=\"2\"/></g>\n  </svg>";
/* ===== LinguaLecta: Museum, Hall of Fame and the Italian collections (20 Dec 2026).
   Museum (was "Objects") is the first collection; Hall of Fame = busts of remarkable people.
   "Italian Collections" row replaces the Objects row. Every item belongs to a course; found = that course
   started (Ice Age items: the right lesson done). Items with no course yet say "coming soon". ===== */
var LLCOLIT=[["wonders","Wonders of Italy","Le meraviglie d'Italia","#b0452c"],["italianway","The Italian Way","All'italiana","#c27a1d"],["madeinitaly","Made in Italy","Made in Italy","#1f5f8a"],["travelguide","Travel Guide","La guida di viaggio","#2f6b3f"],["wild","Wild Italy","L'Italia selvaggia","#3f7a5a"],["pantry","Italian Pantry","La dispensa","#9a5b2a"],["calendar","Italian Calendar","Il calendario","#7a3fa0"]];
LLCOL2.unshift(["museum","Museum","Il museo","#8a5a2b"],["halloffame","Hall of Fame","I grandi","#6b5b4a"]);
var LLITMAP="<path d=\"m1291.1 366.79c-0.2-0.24-0.3-0.48-0.5-0.72 0.8-0.09 0.9 0.15 0.5 0.72\"/><path d=\"m1253.6 294.65c1-1.07 3.6-0.17 3.5-2.4 0-0.9-0.7-1.3-1.3-1.92-0.3-0.32-0.6-0.69-0.9-1.04 0.8-0.48 1.7-1.55 1.2-2.13 0.9 0.24 1.9 1.12 2.8 0.78 1.3-0.42 1.8-0.22 3-0.13 0.7 0.06 1.7-0.87 2-1.46 0.3-0.46 0.3-0.86 0-1.28 0.8-0.22 1.4-0.87 1.9-1.51 0.9 0.55 0.6 1.27 1.1 2.05 0.4 0.75 1.1 0.95 1.8 1.57 0.2 0.24 0.3 0.95 1.2 1.53 0.3 0.19 0.2-1.85 0.9-2.48 0.7-0.7 1-1.16 1.1-2.31 0.1-1.96 0.8-0.57 1.2-0.11 0.7 0.78 1 0.9 1.9 0.58 1.5-0.52 1.5 0.59 2.6 1.11 0.1-0.66 0.6-1.32-0.2-1.7-0.8-0.35 0.2-1.69 0.7-1.79 0.5-0.09 1 0.61 1.4 0.73 1 0.27 0.1-1.32 0.2-1.64 0.2-0.62 0.3-0.83 0.4-1.12 0.6 0.07 2.2 0.55 2.5 0.74 1 0.48 1.6-0.77 2.2-1.28 0.7-0.66 1.9-0.48 2.8-0.42 1.5 0.08 2.9-1.01 4.3-0.72-1.6 0.94 1.6 3.4 2.5 3.68 2.7 0.85 4.5-0.01 7.2 0.77-0.1 1-1.2 1.69-1.7 2.32 0.6 0.34 1.2 0.71 1.9 0.87-0.6 0.67-1.5 1.65-0.2 2.01-0.8 0.96 0.4 1.32 0.8 1.4 1 0.19 1.2 1.76-0.2 1.48 1-2.08-1.7-0.91-2.2-0.72-0.3-1.43-2-0.13-2.5 0.19-0.6 0.35-1.1 0.67-1.7 0.97-0.4 0.19-3.7 1.26-1.7 0.21-0.5 0.11-1.2 0.04-1.7 0.43-0.3 0.28-0.2 1.43-0.8 1.3 0 0.33 1.2 2.04 1.4 2.07 1.8 0.5 0.6 3.16-0.4 1.96-2.1 3.68 2.6 7.19 5.1 8.8 1.2 0.79 3.2 1.34 4.1 2.58 1.2 1.8 1.9 4.17 2.7 6.22 0.9 2.64 4.4 5.34 6.8 6.47 1.9 0.84 2.8 1.1 4.9 0.83 0.7-0.1 4.1-0.59 3.7 1.15-0.2 0.83-2.6 1.6-1.7 2.61 0.9 1.1 3.4 1.72 4.7 2.18 2 0.72 3.8 1.44 5.5 2.79 1.7 1.38 3.9 1.79 5.6 3.32 1.1 1.02 2.6 2.1 2.3 3.8 0 0.39-0.1 2.14-0.7 2.2-0.8 0.07-1.8-0.4-2.2-1.09-0.9-1.5-0.8-3.25-3.1-3.02-1.9 0.19-2.2-1.01-2.5-1.69-1.9 0.33-2.3 0.31-3.5 2.1-0.8 1.11-1.3 2.5-1.6 3.82-0.3 1.51 1.6 1.87 2.6 2.35 1.7 0.77 2 1.96 2.2 3.65 0.2 2.85-4.7 0.8-4.2 4.24 0.2 1.68-0.3 1.81-1.3 2.96-0.9 0.97-1.6 2.16-2.7 2.95-1 0.75-1.9 0.33-2.4-0.76-0.8-1.66 1.6-2.42 1.7-3.93 0.1-0.51-0.2-1.13 0.2-1.59 0.6-0.76 1.7-0.19 2-1.18 0.3-0.85-0.8-1.82-1-2.6-0.3-1.22-0.4-2.29-1.1-3.4-0.7-1.33-0.9-3.32-1.9-4.44-0.6-0.67-1.1-0.51-1.6-0.02-0.8 0.58-1.5-0.61-1.9-0.98-0.6-0.42-1.4-0.31-1.6-1.15-0.1-0.69 0.4-0.9 0-1.75-0.8-1.84-2.9-1.88-4.4-0.92 0.8-1.18 0.5-2.28-1.1-2.12-1.2 0.12-1.8-1.64-2.3-2.46-0.7-1.47-1.6-0.62-2.9-0.98-0.6-0.2-1.3-0.51-2-0.34-1.5 0.35-0.5 0.16-1.6-0.69-1-0.84-2.3-1.07-3.3-1.99-1.1-1.02-1.8-2.54-3-3.41-1.1-0.75-1.5-0.56-2.3-1.73-0.7-1.23-2.6-2.67-4.1-1.76 0.8-1.41-2.6-5.04-3.8-4.86 0.1-0.02-1.9-5.76-2-6.13-0.7-3.37-3-3-5.4-4.63-2.5-1.69-5.7-2.61-7.8 0.12-0.8 0.96-1.4 2.08-2.5 2.68-0.4 0.22-4 1.37-3.8 0.44 0.2-0.68 2.9-3.68-0.3-2.54-1.9 0.68-5.6-2.35-3.2-4.32 0.9-0.7 0.7-1.29-0.3-1.8-1.7-0.84-2.1-2.12-1.9-2.21\"/><path d=\"m1265.5 335.04c-0.3-0.58-0.8-0.94-1.1-1.44-0.6-0.94-0.1-1.81-0.3-2.81 1.9 2.15 4.4-0.42 5.8-1.7 0.6-0.47 1.3-1.27 2.1-0.77 0.5 0.32 0.9 1.18 1.6 0.82-0.2 0.55 0 0.9 0.6 0.93-0.2 0.2-0.5 0.39-0.7 0.58 1.5-0.06 2.1 3.36 1.8 4.39-0.3 0.89-1.6 1.37-0.8 2.42 0.8 1.04 0 3.68 0 4.93-0.1 0.94 0 2.88-0.9 3.47-0.9 0.55-2.3-0.54-3.3-0.45-0.5 0.76-0.3 2.88-1.8 2.63-1.4-0.24-1.5 0.14-2.2-1.26-0.1 0.24-0.3 0.48-0.5 0.72-0.3-0.21-0.5-0.45-0.6-0.72 1.2-0.25 0.5-1.04 0.4-2.11 0-1.32 0.1-2.63 0.2-3.94 0.3 0.19 0.5 0.38 0.8 0.57-0.1-0.45 0.1-0.93 0-1.38-0.1-0.49-0.9-0.31-1-0.9-0.1-0.52 0.6-1.22 0.6-1.83 0-0.79-0.9-1.41-0.7-2.15\"/><path d=\"m1279.7 315.46c-0.7-0.44-1.5-0.06-2.2-0.58 0.7-0.34 1.6-0.26 2.2-0.79 0.1 0.45 0.1 0.91 0 1.37\"/><path d=\"m1297.1 359.59c-0.9-0.03-2.2-0.3-2.7-1.07-1.2-1.67 1.2-2.92 1.7-3.97 1.1 1.57 1.8 0.67 3.1-0.02 1.9-1.05 3.2 1.86 5.4 1.4 1.2-0.27 2.5-0.06 3.7-0.28 1.2-0.21 2.3-1.39 3.4-1.39 1 0.01 1.2 0.75 2.2 0.08 0.6-0.44 2.3-1.22 3-0.8-0.9 1.15-1.8 2.51-2.4 3.86-0.4 0.95-1.6 2.83-1.4 3.86 0.3 0.89 1.9 2.22 1.4 3.23-0.4 0.86-1.6 1.5-1 2.59-1.1 0.27-2.5 0.15-3.6-0.19-1.6-0.48-1.5-2.32-3-2.93-1.6-0.66-3.3-0.75-4.8-1.61-1.6-0.88-3.1-2.71-5-2.76\"/>",LLITCTX="<path d=\"m1188.5 276.43c-0.3-0.34-0.6-0.63-1-0.86 0.1 0.56 0.4 0.96 1 0.86\"/><path d=\"m1194.7 279.67c-0.2-0.46-0.2-0.63-0.8-0.5 0.3 0.16 0.6 0.33 0.8 0.5\"/><path d=\"m1200.2 286.01c-0.3-0.58-1-0.45-1.5-0.36 0.5 0.01 1 0.13 1.5 0.36\"/><path d=\"m1200.5 288.96c0.5-0.71-0.1-1.91-1-1.44 0.4 0.4 0.8 0.88 1 1.44\"/><path d=\"m1178 270.09c0.8-0.42 1.9-0.68 2.9-0.5 0.4-1.51-1.7-0.47-2.1-1.51 0.9-0.31 2-0.2 3-0.15-0.8-0.13-1.8 0.14-1.3-0.79-0.5-0.03-2.5 1.08-2.7 0.11-0.4-1.33 1.7-2.13 2.6-2.32 1.3-0.25 2.5-0.36 3.8-0.32 1.9 0.05 3.1-1.75 5.1-1.5-0.2 0.66 2.3 2.99 3 2.71 0.4-0.23 0.9-0.49 1.3-0.78 0.9-0.52 0.9 0.16 1.7 0.31 0.7 0.14 1.3-0.47 1.4 0.78 0.5-0.34-0.3-0.76 0.2-1.32 0.4-0.58 0.6 0.3 1 0.39 0.9 0.24 2 0 2.9-0.15-1.9-0.55-1.2-3.22-1.1-4.6 0.1-0.68-0.9-1.36-1.3-1.83-0.6-0.81 0-2.05-0.9-2.71 0.7 0.11 1.3 0.43 1.9 0.57 0.7 0.15 1.6-0.55 2.2-0.24 1 0.49-0.2 1.96 1.2 2.73 0.3 0.22 1-0.18 1.4-0.18 1.2-0.01 2.3 0.38 3.5 0.6 1.1 0.21 2 0.18 3-0.39 0.9-0.51 2.2-0.5 3-1.07-0.7 0.25-1.8 0.38-2.4 0.02-1.3-0.73 1.7-2.53 2.1-2.75 1.6-0.69 3.3-0.61 4.9-1.24 0.9-0.36 2.2-2.45 3.3-1.87-1-0.64-0.4-5.06 0.4-5.89 0.8-0.81 5-2.29 6-1.39 0.6 0.46-0.5 2.21 1.1 2.6 1.6 0.4 1.2 0.04 2.4 0.38 1.1 0.33 0.7 1.16 1.6 1.56 1.1 0.53 2.2-0.09 2 1.59 0.7-0.42 1.8-0.32 2.5-0.09 1.3 0.45 0.7 2.04 0.5 2.97 0.8 0.14 1.8 0.41 2.7 0.07 0.8-0.34 1-1.31 1.9-1.65 0.1 0.53-0.2 2.93 0.6 2.95 1 0.04 3.2 1.46 3.5 2.48-0.1-0.29 4.1 0.38 4.3 0.4 1 0.09 1.8-0.12 2.6 0.71 0.6 0.66 1.1 1.7 2 1.95 0.2-0.1 0.4-0.24 0.5-0.44 0.3-0.32 0.5 0.11 0.8 0.15 0.2 0.07 0.2 0.2 0.2 0.38-0.1 0.39 0.8 0.18 1 0.19 1 0.09 1.6-0.54 2.5 0.18 1 0.77 3.1 0.91 4.4 1.13-1.6 1.36-3 2.86-3.5 4.89-0.2 0.98-0.8 1.89-1 2.88-0.1 0.65 0.1 0.92-0.1 1.75-0.3 1.01 0.4 1.85-0.3 2.48-0.5 0.53-1 1.03-1.8 0.96-0.7-0.07-0.8-1.13-1.7-0.65-0.6 0.35-0.7 1.46 0.4 1.3-0.8 0.82-1.5 1.8-2.4 2.52-0.5 0.35-1.1 0.73-1.6 1.12-0.4 0.39-0.4 1.16-0.8 1.61-0.6 0.78-1.8 1.14-2 2.23 0.2 0.38 0.2 0.76 0.3 1.15-0.1 0.71-0.8 0.97-1.1 1.59 1.2-0.15 1.6-0.56 2-1.69 0.3-1.12 2.3-1.03 3.2-0.8 1 0.28 0.3 1.93 1 2.73 1.3 1.39 0.5 1.91-0.6 2.86 0.6 0.85 2.8 2.44 2.2 3.7-0.4 0.84-3.6 2-3.5 2.14 0 0.99 1.9 1.84 2.6 2.41 0.9 0.82-1.3 2.28-1 3.36 0.4 1.32 2.9 2.81 4.2 2.28 1.7-0.67 1.5 0.3 0.8 1.42-1.5 2.68-4.4 4.03-7 5.78 0.2 0.25 0.3 0.49 0.5 0.72-1 0.14-1.8 0.64-2.7 0.96-1 0.34-1.6-0.2-2.5-0.13-1.4 0.11-2.3-1.05-3.9-0.9 0.6-1.73-2.2-0.4-2.3-1.41 0.2-0.31 0.5-0.39 0.9-0.25 0-0.56-0.4-0.88-0.9-0.86 0.4 0.73 0 0.84-0.6 0.87-1.1 0.06-1.2-0.01-1.5-1.3 0.4 2.58-0.3 0.93-2 0.93-0.9 0-1.7-0.61-2.7-0.65-1.1-0.06-2.4 1.25-3.4 1.72-0.8 0.36-3.6 1.41-3.5 2.5 0 0.35-0.1 0.69-0.3 0.99-0.4 0.4-0.4 0.76 0.1 1.07 0.4 1.25 0.2 1.88 0.9 3.09-0.7 0.19-1.3-0.15-2-0.11s-1 0.6-1.7 0.78c-1.5 0.41-2.4-1.16-3.9-0.1-0.1 0.07-2.1-0.88-2.3-1.04-0.6-0.42 0.7-0.37-0.2-0.98-0.5-0.35-1.5-0.5-1.9 0.08-0.2-1.29-1.7-0.75-2.4-1.36-1.1-0.85-3.3-1.39-3 0.64-1.1-0.17-2.5-0.48-3.7-0.25-0.7 0.12-1.1 0.31-1.7-0.21-1-0.91-0.9-0.54-2-0.55-1-0.01-5.9-3.26-6.5-1.94-0.9-0.39-0.2-1.07-0.2-1.72 0.1-0.78-2.2-0.43-2.6-1.02 2.8-1.06 3.1-5.02 3.6-7.6 0.2-1.01 0.4-2.61 1.2-3.33 1.2-1.05-0.4-1.2-0.5-0.01-0.2-2.44 0.3-5.42 1.4-7.64 1 0.57 2 1.25 2.4 2.38 0.1 0.5 0.2 1.01 0.3 1.51 0.2 0.64 0.9 0.73 0.9 1.51 0.2-1-0.8-1.78-0.9-2.73-0.1-1.47-0.6-2.46-1.9-3.17-0.6-0.3-1.2-0.71-1.6-1.15-0.8-0.71 1.2-0.35 1.5 0-0.9-0.44-0.9-4.29-0.4-5.04-1.2 0.83-4-0.81-4.5-1.92-0.5-0.97-1.6-1.48-1.8-2.63-0.2-1.04 1.7-2.18-0.7-2.29 0.2-0.33 0.3-0.94 0.7-1.19 0.9-0.64 1.7 0.43 2.6 0.54-1.5-1.01-2.2-0.67-3.7-0.46-0.9 0.1-2.4-1.08-0.9-1.27-0.4-0.4-0.3-0.67 0.5-0.79-1.2-0.28-2.8 0.64-3.7-0.36 0.5 0 1-0.12 1.4-0.36-0.9-0.6-2.5-0.36-2.8 0.87 0-0.8-0.9-1.55 0-2.23-0.4 0.87-2 0.81-1-0.29-2 1.73-4.6-2.21-6.7-0.07-0.8-1.12-1.5-1.81-2.8-2.1\"/><path d=\"m1267.2 318.12c0.4-0.42 0.5-1.26 1-1.54 1.1-0.55 2.4-0.69 3.4-1.38 0.9-0.62 0.3-2.37 1.5-2.27 0.2 2.2 1.2 5.36 0.7 7.49-0.5 2.24-1.6 4.39-2.6 6.48-0.4-0.59-3.9-1.88-2-2.66-0.5-0.12-1-0.32-1.5-0.58 0.5-0.31 0.9-0.83 0.8-1.44-1 0.24-1.1-0.89-0.5-1.44-0.9-0.21-1.4-1.34-0.3-1.58-0.2-0.33-0.4-0.69-0.5-1.08\"/><path d=\"m1249.5 286.15c0.3-0.44 0.5-0.86 0.8-1.27 0.3-0.65-0.2-1.17 0-1.77 0.4-0.91 1.9-1.62 2-1.91 0.2-1.17 0.8-1.91 2.4-2.85 0.9-0.51 1.5-1.58 2.4-2.42-1.7 0.19-0.7-2.34 0.6-1.14 1.5 1.29 2.1-0.83 3.5-1.02-0.7 0.84 2.9 0.19 3.6 0.23 1.3 0.06 2.3 0.11 2.6-0.72-1 0.37-1.2-0.56-0.3-0.87 0.4-0.12 0.7 0.01 1.3 0.24 0.9 0.37 2.1 0.39 2.3 0.46 1.1 0.42 2.5 0.58 3.4 1.37 1.2 1.04-0.5 2.74-0.7 3.89 2.3-0.28 2.4 1.38 4.3 1.74 0.8 0.16 1.1-1.37 2-1.12 1.1 0.29 0.2 1.45 0.1 1.99-0.1 0.41 0.8 1.7-0.1 1.73-0.7 0.02-1.2-1.18-1.8-0.62-0.2 0.2-1 1.38-0.5 1.63 1 0.44 0.4 0.77 0.3 1.71-1-0.38-1-1.39-2.2-1.15-1.1 0.23-1.3 0.47-2.2-0.43-0.1-0.09-1.1-1.85-1.3-0.41-0.1 1.31-0.1 1.63-1 2.62-1.2 1.27-0.2 4.24-2.1 1.4-0.4-0.63-0.9-0.94-1.5-1.38-0.9-0.68-0.6-1.97-1.5-2.6-0.5 0.65-1.1 1.3-1.9 1.52 0.9 1.04-1.1 2.89-2.2 2.78-2.1-0.19-3.8 1.14-5.4-0.55-0.6-0.6-1.4-1.22-1.2-2.16 0.3-1.31-0.8-1.63-1.9-1.51-1.9 0.19-1.5 2.53-3.8 2.59\"/><path d=\"m1273.8 276.57c0.7-1.23 0.5-0.88 0.2-2-0.1-0.39 5.4-0.22 4.1 2 1.6-0.04 1.6-1.51 2-2.66 0.6 0.59 2.2 0.6 3 0.52-0.7 0.35 1.2 0.95 1.5 0.87 0.4 0.23 1.2-0.44 1.9-0.67 1.3-0.82 3.6-1.42 5.1-0.92 0-0.27 0-0.55-0.1-0.81 0.8 0.1 2.1 0.74 2.8 0.38 1.6-0.76 1.4 1.02 2.4 1.39 0.8 0.3 1.2-1.65 0.5-1.75-0.9-0.12-0.4-1.15-0.5-1.61-0.1-0.62-0.7-0.8-0.9-1.36-0.7-1.42 3-1.9 3.7-2.4 0.6-0.42 0.1-2.28 1.3-1.83 1.6 0.6 0.7-1.04 1-2.48 1.2 0.3 2.5 2.1 3.8 2.27 2.3-0.59 2.5-0.03 2.7 0.05 0.1-0.7 0.4-1.38 1.1-1.6 0.9-0.29 0.8-0.92 0.9-2.07 1.5-0.13 3.3 0.56 4.7 1.02 0.4-0.25 2.7 1.54 4.4 1.13 1.3-0.31 3.9-0.45 4.1 1.12 0 0.19 0.1 0.95 0.2 1.62 0.2 0.74 0.1 1.81 0.4 2.35 0.6 0.75 1.3 0.88 1.2 1.36 0 0.47-0.9 1.29-1.2 2.22-0.7 1.76-1.5-0.48-3.2 0.18-0.7 0.29 2.6 0.97 0.7 1.97-1.6 0.78-1.2 2.84-0.7 4.02-1.1-0.24-3.9 1.42-3 2.88-1.6-0.99-2.3 0.14-3.8 0.28-1.1 0.1-1.8-0.41-2.8-0.21-0.8 0.16-2.5 1.75-3.1 2.06-1.1 0.59-4-0.75-5.1-0.91-2.9-0.42-5.5-0.07-8.5-1-0.9-0.29-4.3-2.71-2.6-3.75-1-0.21-1.8 0.51-2.7 0.65-1.4 0.19-2.6 0.01-4 0.4-0.8 0.23-1.4 1.71-2.3 1.47-0.8-0.25-1.6-0.45-2.5-0.67-0.7-0.17-0.3-1-0.8-1.08-0.5-0.09-0.9 0.44-1.2 0.84-0.6 0.75-2.4-0.31-2.9-0.83-0.5-0.56-1.3-0.65-1.6-0.65 0.3-0.66 0.2-1.26-0.2-1.79\"/><path d=\"m1301 287.58c-0.1-0.62 0.5-1.37 0.9-1.72-0.7-0.15-1.3-0.53-1.9-0.86 1.5-1.65 0.8-2.65 2.7-2.2 0.7 0.17 4.9 1.64 5.5 1.11 1.2-1.06 2.2-2.23 3.9-2.12 1 0.06 2.1 0.51 2.9-0.02 0.9-0.53 2-0.58 2.9-0.01-0.8-0.97 0.4-2.49 1.4-1.65 0.8 0.65 1.8 2.28 2.5 3.16-0.9-0.12-3.5-0.8-2.1 0.86-0.8-0.03-1.2-0.56-1.6 0.37-0.1 0.52-2.1 0.99-2.7 1.34-0.5 0.28 0.4 1.65 0.3 2.24 0 0.92-2.2 0.99-3 1.74 0.3 0.12 0.6 0.42 1 0.5-0.7 0.14-0.2 2.44-1.4 1.65-1.5-0.91-2.8-0.49-4.2-1.79-0.4 1.1-2 2.05-3.2 1.5-0.5-0.22-0.5-0.23-0.9 0.16-0.6 0.59-1.9 0.08-2.6-0.08 0.8-0.66 2.3-0.91 1.8-1.94-0.5-0.81-2.6-0.6-1.5-1.94\"/><path d=\"m1301.3 291.84c0.5 0.12 1 0.24 1.5 0.35 0.7 0.14 1.2-0.48 1.5-0.6 0.2-0.06 1.6 1.33 3.7-1.35 1.3 1.28 2.4 0.81 3.8 1.6 1.9 1.03 1-1.24 1.8-1.44-0.4-0.08-0.7-0.39-1-0.5 2.8-2.05 3.5 0.11 2.5-3.79-0.2-0.49 2.3-0.94 2.7-1.33 0.7-0.6 0-0.39 0.7-0.82 0-0.01 1 0.24 1.1 0.25-1.9-2.17 1.7-1.3 2.4-0.59 0.5 0.51 3.2 2.14 3.6 2.63 1.4 1.63 3.5 2.42 5.8 3.16 5.4 0.3 3-1.11 5.3-1.44 0-0.52 0.4 0.58 0.7 1.23 0.5 0.94 0.1 2.15 1.4 2.21-2.2 1.59 2.8 2.5 2.3 2.83l-2.3 0.55c0.8 1.19-0.2 3.15-1.7 1.98-1-1.77-0.9-0.84-1.4-1.32-1-0.34-1.8-0.54-2.8-0.29-1 0.27-0.9-0.52-1.9 0.03-0.8 0.41-1.3-0.01-2-0.18-1.7-0.04-3.2-0.58-4.8-1.04-1.1 0.11 0.5 0.6-1.3 0.11-1.4-0.36-1.5-0.02-1.9 0.8-1 1.77-1.1 0.99-2.8-0.26-2.2-1.62-1.9 1.34-1.8 2.44 0.1 0.69-0.1 0.81 0.6 1.12 0.6 0.27 1.7 0.94 2.1 1.56 1 1.29 0 3.09 2 4.25 1.9 1.11 3 2.96 4.7 4.27 1.4 1.06 2.1 2.37 3.3 3.44 1.5 1.29 0.7 2.77-0.9 0.82-1.8-2.02-6.1-4.97-8.9-3.93-0.7 0.27-1.1-0.01-1.5-0.62-0.6-0.76-0.3-0.96-1.4-1.51-1.6-0.79-3.8-2.6-4.4-4.32 1-0.18 1.9-0.03 2.9 0.14-1.3-0.95-2.9-1.66-3.8-3.06-0.8-1.17-0.3-2.66-1-3.82-0.7-1.02-2.1-1.99-3.3-2.3-0.8-0.24-1.6 2.22-1.4 2.85-0.4-0.16-0.5-0.05-0.8-0.36-0.1 0.82-0.3 1.7-1 2.3-0.5-0.39-2.1-2.44-1.3-3.1-0.9 0.21-1.4-2.28-1.6-3.02 0.2 0.02 0.4 0.05 0.6 0.07\"/><path d=\"m1306.7 295.94c-0.4-0.43-0.6-0.94-0.4-1.51 0.8 1.37 1 2.96 1.4 4.47-0.9-0.15-1.8-2.25-1-2.96\"/><path d=\"m1307.9 300.41c-0.4-0.5-0.8-0.98-1.2-1.44 0.5 0.37 0.9 0.86 1.2 1.44\"/><path d=\"m1308.5 295.94c-0.6-0.06-1.8-1.39-0.7-1.72 0.8-0.24 1.3 1.44 1.9 1.72-0.4 0.4-0.8 0.4-1.2 0\"/><path d=\"m1309 297.38c0.3 0.15 0.5 0.29 0.8 0.44-0.7 0.3-0.9 0.16-0.8-0.44\"/><path d=\"m1310.5 302.78c-0.3-0.19-0.5-0.38-0.7-0.57 0.3 0.1 0.5 0.29 0.7 0.57\"/><path d=\"m1311.2 300.7c-0.7-0.68-1.4-1.37-1.9-2.24 0.9 1.22 2.5 1.67 3.3 2.88-0.7 0.54-1.1-0.11-1.4-0.64\"/><path d=\"m1311.3 304.08c-0.3-0.22-0.5-0.43-0.7-0.65 0.9 0.07 1.1 1.17 1.8 1.59-0.5-0.12-0.9-0.43-1.1-0.94\"/><path d=\"m1312.9 304.3c-0.2-0.17-0.5-0.34-0.7-0.51 0.4 0.01 0.6 0.18 0.7 0.51\"/><path d=\"m1312.9 305.52c0.6 0.31 1.1 0.7 1.5 1.15-0.5-0.26-1.1-0.61-1.5-1.15\"/><path d=\"m1315.7 307.25c0.2 0.12 0.5 0.24 0.8 0.36-0.3-0.09-0.6-0.21-0.8-0.36\"/><path d=\"m1319.8 308.69c0.2-0.03 0.4-0.05 0.7-0.07-0.2 0.09-0.5 0.12-0.7 0.07\"/><path d=\"m1320.9 310.2c-0.2-0.12-0.5-0.24-0.7-0.36 0.3 0 0.5 0.12 0.7 0.36\"/><path d=\"m1323.1 310.78c-0.8-0.01-1.7-0.19-1.8-1.08 1-0.04 2 0.1 2.9 0.43-0.3 0.36-0.7 0.58-1.1 0.65\"/><path d=\"m1324.4 313.87c-0.4-0.11-1-0.19-1.5-0.21 0.9-0.78 2.8-0.65 3.8-0.08-0.8 0.24-1.6-0.16-2.3 0.29\"/><path d=\"m1325.7 312c-1.4 0.05-2.9-0.08-4.4-0.5 1.7-0.56 3.5 0.34 5.2 0.28-0.3 0.08-0.5 0.15-0.8 0.22\"/><path d=\"m1329.9 313.94c0.8-0.65 1.7 0.34 2.7 1.24 1.3 1.13 4.1 1.36 3.2 2.44-1.1-0.16-3.1-1.8-4-2.53-0.8-0.64-1.9-0.54-2.8-0.86-1-0.34-1.8-1.23-3-1.08 1.2-0.9 3.5 0.5 4.4 1.23-0.1-0.15-0.3-0.29-0.5-0.44\"/><path d=\"m1330.6 315.6c-0.8-0.25-1.5-0.35-2.3-0.5 0.8-0.17 1.6 0.11 2.3 0.5\"/><path d=\"m1293.2 306.46l0.5-0.69 0.7 0.54-0.6 0.59-0.6-0.44\"/><path d=\"m1294.4 311.71c7.8 0 7.8-12.03 0-12.03-7.7 0-7.7 12.03 0 12.03\"/><path d=\"m1294.5 323.71l-0.1 0.03-0.1-0.04 0.1-0.08 0.1-0.02\"/><path d=\"m1309.4 374.85c-0.8-0.08-1.6-0.82-1.2-1.65 0.6 0.34 2 0.77 1.2 1.65\"/><path d=\"m1310 381.24c7.7 0 7.7-12.02 0-12.02s-7.7 12.02 0 12.02\"/><path d=\"m1259 389.9c0.1-0.85 0.9-1.17 1.5-1.64 1-0.73 1.1-1.38 2.1-2.19 0.9-0.64 1.5-1.84 1.9-2.91 0.6-2.14 0.4-3.81 0.5-5.86 0.1-1.29-0.7-2.42-0.5-3.71 0.2-1.48 1.8-4.28-0.6-4.78 0.9-0.98 2.3-1.49 2.9-2.65 0.3-0.43 0.1-1.16 0.7-1.33 0.6-0.19 1 0 1.6-0.55 1.1-1.18 2.2-1.71 3.8-2.15 0.7-0.21 1.7-0.76 2.5-0.45 0.9 0.37 0 0.81 0.1 1.51 0.8 0 1-0.38 0.5-1.01 1.4 0.31 1.8 0.09 2.4 1.37 0.2 0.56-0.5 0.61 0.2 1.15 0.6 0.41 0.7 1.12 0.2 1.58 0-0.04 0.6 0.67 1.2 0.41 0.9-0.34 1.6-1.02 2.2-1.6 0.3-0.22 1.2-1.21 1.7-1.02 1 0.47 0.9 1.49 0.4 2.33-0.9 1.63-4 3.18-4.1 5.03 0 1.39 0.8 3.06 2 3.73 1.9 1.02 1.9 1.07 2.3 3.25 0.6 2.73-1.3 5.58-3.4 7.24-2.1 1.65-5.3 2.58-3.3 5.79 0.5 0.7 1.1 1.37 1.9 1.72 0.8 0.39 1.2-0.15 2-0.04 0.3 0.04 0.4 1.32 0.6 1.59 0.4 0.66 1.5-1.28 2.1-1.07 0.8 0.3 0.2 0.96 0.5 1.51 0.3 0.77 1.5 1.47 0.3 1.59 0.6 0.69 2-0.07 2.6 0.72 0.5 0.66-0.3 3.24-0.1 4.21 0.2 1.45 1.3 2.07-0.3 3.02-1.6 0.94-4.8 1.99-5.7 3.28-0.5 0.43-0.4 1.66-1.1 1.96-1.6 0.64-3.1 1.17-2.5 3.59 0.5 1.94 1.3 3.46 0.1 5.36-1.3 2.21-2.4 3.06-4.7 4.07-0.6-3.62-1.6-7.1-2.3-10.67-0.7-3.71-1.1-5.84-4.2-7.58-1.5-0.81-2.1-1.79-2.5-3.41-0.3-1.42-1-2.43-2.3-3.19-0.6-0.38-1.2-0.69-1.7-1.37-0.4-0.7-0.3-1.64-0.7-2.35-0.9-1.46-1.4-3.02-0.8-4.48\"/><path d=\"m1316.4 295.22c-0.1-2.34 1.9-0.68 2.8 0.06 1 0.79 1.6 0.12 2-0.89 0.4-0.96 1.9-0.31 2.6-0.18 0.1-0.94 4 0.65 4.9 0.65 0.6 0 1.8 0.63 2.3 0.28 1.1-0.81 0.8 0.16 1.9-0.06 1.2-0.28 2.3 0.03 3.5 0.5 1 0.4 0.3 1.35 1.6 1.41 0.8 0.05 1.9-0.8 2.5-0.45 1.2 0.55 0.2 2.07-0.2 2.69-1.5 2.04 0.1 2.73 1.6 3.87 2.6 1.95-0.7 0.98-1.1 1.53 0 0.07 1.8 2.33 1.8 2.89 0 0.48-3.4 1.14-4 0.95-0.2 0.91 1 1.27 0.6 2.23-0.6-1.84-3.3 0.49-2.4 2.02-2.8-0.63 0.8 3.94-1 3.91-1.1-0.02-3-1.37-3.9-2.05-0.4-0.36-0.5-0.79-1.1-0.87s-0.8 0.49-1.4-0.35c1.9-0.02-1.6-3.01-2-3.42-1.7-2.1-2.9-2.81-4.5-4.53-0.7-0.89-1.8-1.35-2.6-2.19-0.9-0.98-0.3-2.56-1.2-3.66-0.7-0.83-1.6-1.04-2.4-1.63-0.4-0.29-0.2-2.07-0.3-2.71\"/><path d=\"m1335.7 316.61c1.9-0.31-1.9-4.53 1.1-3.89-0.9-1.52 1.8-3.86 2.4-2.02 0.4-0.96-0.8-1.32-0.6-2.23 1.2 0.4 1.5 1.12 2.5 2 1.4 1.19 1.8 1.73 3.4 2.55 0.7 0.32 2.5 0.11 2.9 0.8 0.6 1.06-0.9 0.98-1.1 1.11-0.5 0.41 1.3 1.5 0.4 1.96-0.6 0.31-1.3 0.71-1.9-0.03-0.2-0.4-0.4-1.24-1.1-0.52-1.6 1.83-2.1 3.87-1.4 6.24-1.1-0.66-2.4-1.86-3.1-2.94-0.3-0.33-2.3-2.01-2.7-1.95 0.7-0.32 0.6-0.26 1.4 0.14 0-1.22-2.5 0.82-2.2-1.22\"/><path d=\"m1342.3 333.09c0.3-0.66 0.7-1.45 0.4-2.23 1.1 0.17 0.5-2.25 0.7-3.03 0.2-0.61-0.7-0.64-0.4-1.41 0.3-0.58 0.5-1.18 0.6-1.8 0.2-1.06 0-2.23-1.3-1.89-0.6-1.6-0.5-3.75 0.5-5.09 0.8-1.1 0.9-2.84 2.1-0.8 0.7 1.29 1.8-1.53 2.9 0.56 0.3 0.43 0.2 0.75 0.6 1.09 0.7 0.67 1.1-0.02 2.2 1.44 0.2 0.25 0.4 1.8 0.4 3.01-1.2 0.72 0.2 1.87-0.9 2.43 0 0.44 0.4 0.77 0.6 1.14 0 0.32 0.1 0.48-0.1 0.75-0.1 0.7 0.5 1.62 0.9 1.99 0.6 0.44 0.4 1.53 1.4 1.41s1 0.48 1.3 1.18c1.2 2.7-0.8 2.07-1.4 3.78-0.3 0.57-0.9 1.9-1.5 2.25-1.7 0.88-1.6 0.81-1 2.42-1.5-0.18 0.5 0.9-1.5 1.23-1.1 0.19-1.5-0.45-1.6-1.36-0.4-2.39-3.6-3.25-4.9-5.12 0.4 0.07 0.8 0.34 1 0.79 0.7-0.83-0.7-1.36 0-1.66-0.4-0.28-0.8-0.64-1-1.08\"/>";
var LLMESI=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
function llOn3(c){return!!c&&llCStarted(c)}
function llMarks(){try{return JSON.parse(localStorage.getItem("lingualecta:marks")||"{}")||{}}catch{return{}}}
function llMark(kind,id){let m=llMarks();m[kind]=m[kind]||{};m[kind][id]?delete m[kind][id]:(m[kind][id]=1,kind==="v"&&m.w&&delete m.w[id],kind==="w"&&m.v&&delete m.v[id]);try{localStorage.setItem("lingualecta:marks",JSON.stringify(m))}catch{}}
function llMarked(kind,id){let m=llMarks();return!!(m[kind]&&m[kind][id])}
function llColItems3(k,e){
 if(k==="museum")return LLMU3.map(x=>{let c=llFindOf(k,x[0]),y={id:x[0],name:x[1],art:LLSVG.obj[x[2]]||"",course:x[3],it:x[5],en:x[6],on:llOn3(x[3])};return c?llFindItem(c,y):y});
 if(k==="halloffame")return LLHF3.map(x=>({id:x[0],name:x[1],years:x[2],art:LLBUST[x[0]],course:x[4],it:x[5],en:x[6],on:x[0]==="jefferson"?llIceDone("bradipo"):llOn3(x[4])}));
 if(k==="wonders")return LLWO3.map(x=>({id:x[0],name:x[1],kind:x[2],mx:x[3],my:x[4],course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
 if(k==="italianway")return LLWAY3.map((x,i)=>({id:x[0],name:x[1],n:i+1,course:x[2],it:x[3],en:x[4],on:llOn3(x[2])}));
 if(k==="madeinitaly")return LLMADE3.map(x=>{let c=llFindOf(k,x[0]),y={id:x[0],name:x[1],year:x[2],col:x[3],art:LLMIART[x[0]]||"",course:x[4],it:x[5],en:x[6],on:llOn3(x[4])};return c?llFindItem(c,y):y});
 if(k==="travelguide")return LLGUIDE3.map(x=>({id:x[0],name:x[1],city:x[2],type:x[3],course:x[4],it:x[5],en:x[6],mx:x[7],my:x[8],on:llOn3(x[4])}));
 if(k==="wild")return LLWILD3.map(x=>({id:x[0],name:x[1],region:x[2],kind:x[3],art:LLSCAPE[x[0]],course:x[4],it:x[5],en:x[6],on:llOn3(x[4])}));
 if(k==="pantry")return LLPAN3.map(x=>({id:x[0],name:x[1],region:x[2],kind:x[3],col:x[4],art:LLPAART[x[0]]||"",course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
 if(k==="calendar")return LLCAL3.map(x=>({id:x[0],name:x[1],month:x[2],when:x[3],place:x[4],course:x[5],it:x[6],en:x[7],on:llOn3(x[5])}));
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
  return`<div class="cl3 cl3-ca">${ll3Head("calendar","ITALIAN CALENDAR","Il calendario",on,items.length,"Feste e tradizioni, mese per mese")}<div class="cl3-months">${LLMESI.map((m,i)=>{let ev=items.filter(x=>x.month===i+1);return`<div class="cl3-month${ev.length?"":" empty"}"><span class="cl3-mname">${m}</span><div class="cl3-evs">${ev.map(x=>x.on?`<button class="cl3-ev" data-a="item:${x.id}"><b>${llEsc(x.name)}</b><small>${llEsc(x.place)}</small></button>`:`<button class="cl3-ev locked" ${llLockTag(x)}>${LLSEAL}<b>${llEsc(x.name)}</b></button>`).join("")}</div></div>`}).join("")}</div></div>`}
};
var LLIC3={check:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',heart:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/></svg>'};
var LLSKIN3={museum:["#5a3a1f","#f6ead6","Il Museo","#fbf5ea","#8a5a2b"],halloffame:["#2f3a33","#efe9dc","I grandi","#f4f1ea","#6b5b4a"],wonders:["#7a2a1c","#fbe9df","Le meraviglie d'Italia","#fbf4ec","#b0452c"],italianway:["#7a4a10","#fbefd9","All'italiana","#fcf6ea","#c27a1d"],madeinitaly:["#123a56","#e4f0f8","Made in Italy","#f3f7fa","#1f5f8a"],travelguide:["#1f4a2b","#e6f2e8","La guida di viaggio","#f4f8f2","#2f6b3f"],wild:["#24503a","#e6f2ea","L'Italia selvaggia","#f2f7f2","#3f7a5a"],pantry:["#5e3516","#f8ead8","La dispensa","#fbf4ea","#9a5b2a"],calendar:["#4a2366","#f2e8fa","Il calendario","#f8f4fb","#7a3fa0"]};
function llDetail3(k,x,en){let s=LLSKIN3[k],T=(a,b)=>en?b:a,C=x.course&&et(x.course);
 let kick={museum:"",halloffame:x.years,wonders:x.kind,italianway:"N. "+x.n,madeinitaly:x.year,travelguide:(x.city||"")+" · "+(x.type||""),wild:x.region,pantry:(x.region||"")+" · "+(x.kind||""),calendar:(x.when||"")+" · "+(x.place||"")}[k]||"";
 let art=k==="halloffame"?`<span class="cl3-dbust">${x.art}</span>`:k==="wild"?`<span class="cl3-dscape">${x.art}</span>`:k==="museum"?`<span class="cl3-dobj">${x.art}</span>`:k==="madeinitaly"||k==="pantry"?`<span class="cl3-dart">${x.art}</span>`:`<span class="cl3-demb">${LLE3[k]}</span>`;
 let marks=k==="travelguide"||k==="wonders"?`<div class="cl3-dmarks"><button class="cl3-dm${llMarked("v",x.id)?" on":""}" data-a="gv:${x.id}">${LLIC3.check} ${en?"Visited":"Visitato"}</button><button class="cl3-dm w${llMarked("w",x.id)?" on":""}" data-a="gw:${x.id}">${LLIC3.heart} ${en?"Wishlist":"Da visitare"}</button></div>`:"";
 return`<div class="cl2-d cl3-d cl3-d-${k}" style="background:${s[3]};color:#1f1a15"><div class="cl2-d-top" style="background:${s[0]};color:${s[1]}">${llBack(s[2],1)}<button class="cl2-en${en?" on":""}" data-a="en">EN</button><div class="cl2-d-artw">${art}</div></div>
 <div class="cl2-d-body"><span class="cl2-kick" style="color:${s[4]}">${llEsc(String(kick).toUpperCase())}</span><h1>${llEsc(x.name)}</h1><p>${llEsc(T(x.it,x.en))}</p>${marks}${C?`<span class="cl2-found">Trovato in: ${llEsc(C.titleIt)}</span>`:""}</div></div>`}
function LDisc({state:e}){llStateNow=e;let[look,setLook]=(0,vn.useState)(null),[wornL,setWornL]=(0,vn.useState)(llLookWorn),[ani,setAni]=(0,vn.useState)(null),[col2,setCol2]=(0,vn.useState)(null),[aniMain,setAniMain]=(0,vn.useState)(llAniMain),[,setAniTick]=(0,vn.useState)(0);(0,vn.useEffect)(()=>{let f=x=>x.key==="Escape"&&(setLook(null),setAni(null),setCol2(null));return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[]);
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
  look&&!llLookOpen(e,look)&&(0,pi.jsx)(LLockSheet,{kicker:"MYSTERY LOOK",title:"Who could this be?",sub:look==="Centurion"?"Centurion · keep a 100-day streak to unlock it.":LLFinds.SETS[look]?look+" · finish all these courses to unlock it.":look+" · unlocked by:",streak:look==="Centurion",more:LLFinds.SETS[look]&&LLFinds.SETS[look].courses,cid:LLFinds.SETS[look]&&LLFinds.SETS[look].courses.find(id=>!LLFinds.full(id)),art:LLh("span",{className:"ds2-fox cl2-silfox"},(0,pi.jsx)(LFoxLook,{look,size:54})),onClose:()=>setLook(null)}),
  look&&llLookOpen(e,look)&&LLh("div",{className:"modal-back",onClick:()=>setLook(null)},LLh("div",{className:"card modal ds2-detail",role:"dialog","aria-label":look,onClick:x=>x.stopPropagation()},LLh("button",{className:"icon-btn sm cb-close","aria-label":"Close",onClick:()=>setLook(null)},"✕"),LLh("span",{className:"ds2-big ds2-bigfox"},(0,pi.jsx)(LFoxLook,{look,size:140})),LLh("h2",null,look),wornL===look?LLh("div",{className:"ds2-wear"},LLh("span",{className:"ds2-wearing"},"Wearing"),LLh("button",{type:"button",className:"ds2-wbtn off",onClick:()=>{llSetLook("");setWornL("")}},"Take off")):LLh("div",{className:"ds2-wear"},LLh("span",{className:"ds2-wearing",style:{visibility:"hidden"}},"Wearing"),LLh("button",{type:"button",className:"ds2-wbtn",onClick:()=>{llSetLook(look);setWornL(look)}},"Wear")))))}
/* ===== LinguaLecta: topic page (hand-written, 13 Dec 2026) ===== */
function llPct(e,c){let s=llSum(c.id);if(s)return s.p;let pl=(c.modules||[]).filter(m=>!m.comingSoon);if(!pl.length)return 0;let R=Object.keys(e.results||{}),d=pl.filter(m=>R.some(k=>k.startsWith(`${c.id}/${m.id}@`))).length;return d/pl.length}
function LTopic({params:P}){let{state:e}=oe(),a=tr(P.topicId);if(!a)return(0,pi.jsx)(Eb,{});let all=om(a.id),play=l=>!!l.externalHref,fresh=all.filter(play),soon=all.filter(l=>!play(l));
 let n=fresh.length,sub=a.title+(n?` · ${n} ${n===1?"course":"courses"}`:"");
 let big=c=>{let p=llPct(e,c),L=c.lessonCount||(c.modules||[]).length;return(0,pi.jsx)(LLink,{c,className:"tp-card",children:[(0,pi.jsx)(LCover,{c,className:"tp-card-img"},"i"),LLh("span",{key:"g",className:"tp-shade"}),L>0&&LLh("span",{key:"m",className:"tp-chip"},L," ",L===1?"lesson":"lessons"),LLh("span",{key:"t",className:"tp-text"},LLh("span",{className:"tp-title"},c.titleIt),LLh("span",{className:"tp-en"},c.title),p>0&&LLh("span",{className:"ll-bar"},LLh("i",{style:{width:`${Math.round(100*p)}%`}}))),LLh("span",{key:"p",className:"ll-play","aria-hidden":"true"},LLh("svg",{viewBox:"0 0 24 24",width:22,height:22},LLh("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})))]},c.id)};
 let small=(c,isSoon)=>{let inner=[(0,pi.jsx)(LCover,{c,small:!0,className:"tp-sm-img"},"i"),LLh("span",{key:"g",className:"tp-shade"}),isSoon&&LLh("span",{key:"s",className:"tp-chip sm"},"Soon"),LLh("span",{key:"t",className:"tp-sm-text"},LLh("b",null,c.titleIt),LLh("span",null,c.title))];return isSoon?LLh("div",{key:c.id,className:"tp-sm soon","aria-disabled":"true"},inner):(0,pi.jsx)(LLink,{c,className:"tp-sm",children:inner},c.id)};
 let soonTopic=s=>LLh("div",{key:s.title,className:"tp-sm soon","aria-disabled":"true"},LLh("span",{className:"tp-sm-img ll-drawn hue-gold"},(0,pi.jsx)(on,{name:s.motif,className:"ll-motif"})),LLh("span",{className:"tp-shade"}),LLh("span",{className:"tp-chip sm"},"Soon"),LLh("span",{className:"tp-sm-text"},LLh("b",null,s.titleIt),LLh("span",null,s.title)));
 return LLh("div",{className:"tp"},
  LLh("div",{className:"tp-hero"},a.photo?LLh("img",{src:a.photo.src,alt:"",style:{objectPosition:a.photo.position}}):LLh("span",{className:`tp-hero-drawn ll-drawn hue-${a.hue}`},(0,pi.jsx)(on,{name:a.motif,className:"ll-motif"})),LLh("span",{className:"tp-hero-fade"}),
   (0,pi.jsx)(ae,{href:"/library",className:"tp-back","aria-label":"Back to the library",children:LLh("svg",{viewBox:"0 0 24 24",width:20,height:20,"aria-hidden":"true"},LLh("path",{d:"M15 5l-7 7 7 7",fill:"none",stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",strokeLinejoin:"round"}))}),
   LLh("div",{className:"tp-head"},LLh("h1",null,a.titleIt),LLh("span",null,sub))),
  LLh("div",{className:"wrap tp-body"},
   fresh.length>0&&LLh("div",{className:"tp-list"},fresh.map(big)),
   a.classics&&(0,pi.jsx)(ClShelf,{ids:a.classics}),
   (soon.length>0||a.soon.length>0)&&LLh("section",null,LLh("h2",null,"Coming soon"),LLh("div",{className:"tp-grid"},soon.map(c=>small(c,!0)),a.soon.map(soonTopic)))))}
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
   app/practice.js: example sentences for the practice pages; app/dictionary.js: the dictionary.
   Both are fetched quietly once the first page is up. */
var LLWAITING={},LLDONE={};
function llLoad(file){return LLWAITING[file]||(LLWAITING[file]=new Promise((ok,no)=>{let s=document.createElement("script");s.src=file==="words"?"lessons/shared/ll-words.js":"app/"+file+".js";s.onload=()=>{LLDONE[file]=1;ok()};s.onerror=()=>{s.remove();delete LLWAITING[file];no()};document.head.appendChild(s)}))}
function LLWait({need,view}){let[,again]=(0,LLR.useState)(0),[bad,setBad]=(0,LLR.useState)(!1),miss=need.filter(f=>!LLAPP[f]&&!LLDONE[f]),ok=!miss.length;
(0,LLR.useEffect)(()=>{if(ok||bad)return;let on=!0;Promise.all(miss.map(llLoad)).then(()=>on&&again(n=>n+1),()=>on&&setBad(!0));return()=>{on=!1}},[miss.join(),bad]);
if(ok)return view();
return(0,pi.jsx)("div",{className:"narrow section muted",children:bad?(0,pi.jsxs)(pi.Fragment,{children:[(0,pi.jsx)("p",{children:"This page couldn't load. Check your connection and try again."}),(0,pi.jsx)("button",{className:"btn",onClick:()=>setBad(!1),children:"Try again"})]}):"Loading\u2026"})}
addEventListener("load",()=>setTimeout(()=>["dictionary","practice","words"].forEach(f=>llLoad(f).catch(()=>{})),1500));
function QM(){let e=Jc(),a=e.split("/").filter(Boolean);try{if(a.length===0)return(0,pi.jsx)(LHome,{});if(e==="/library")return(0,pi.jsx)(Xv,{});if(a[0]==="courses"&&a.length===2)return(0,pi.jsx)(sb,{params:{courseId:a[1]}},e);if(e==="/grammar")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LGrammar,{})},e);if(e==="/mywords")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LWords,{})},e);if(e==="/phrases")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LPhrases,{})},e);if(a[0]==="topics"&&a.length===2)return(0,pi.jsx)(LTopic,{params:{topicId:a[1]}},e);if(a[0]==="classics"&&a.length===2)return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(ClReader,{params:{bookId:a[1]}})},e);if(e==="/words"||e==="/review")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LItalian,{})},e);if(e==="/quiz")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(Nb,{})},e);if(e==="/notebook")return(0,pi.jsx)(LLWait,{need:["dictionary"],view:()=>(0,pi.jsx)(LItalian,{})},e);if(e==="/account")return(0,pi.jsx)(zb,{});if(e==="/atlas")return(0,pi.jsx)(Pb,{})}catch{}return(0,pi.jsx)(Eb,{})}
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
