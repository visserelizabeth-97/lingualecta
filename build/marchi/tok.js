const fs=require('fs');
global.window={}; global.document={querySelectorAll:()=>[]};
const src=fs.readFileSync('content.js','utf8')+"\n;module.exports={COURSE,STEPS,WARM,MORE,DISCOVERY,LESSON,PG};";
const m={exports:{}}; new Function('module','window','document',src)(m,{}, {querySelectorAll:()=>[]});
const D=m.exports;
const figs=fs.readFileSync('figs.js','utf8');
const strs=[];
const skipKeys=new Set(['en','askEn','factEn','titleEn','cluesEn','solvedEn','sayEn','goodEn','labelEn','qEn','exEn','m','alt','credit','url','img','pos','key','id','type','q','cta','k','f','hero','found','kind','loot','nextId','unit','legend','aria','pre','c','w','hl','hlw','head','src','cap','license','side','min','tag','sym','t']);
function walk(o,k){ if(typeof o==='string'){ if(!skipKeys.has(k)) strs.push(o); return;} if(Array.isArray(o)){ o.forEach(x=>walk(x,k)); return;} if(o&&typeof o==='object'){ for(const kk in o){ if(kk==='en'&&typeof o[kk]==='string') continue; walk(o[kk],kk);} } }
walk(D,'');
// zoom texts
for(const mm of figs.matchAll(/it:"([^"]+)"/g)) strs.push(mm[1]);
for(const mm of figs.matchAll(/label:"([^"]+)"/g)) strs.push(mm[1]);

const PH=["made in italy","formula 1","vacanze romane","macchina per scrivere","macchine per scrivere","da sole","lago d'orta","prima guerra mondiale","in tutto il mondo","stretti stretti","più o meno","fast food","in mezzo","in fondo","dopo cristo","avanti cristo","plinio il giovane","plinio il vecchio","prima del","a carbone","al massimo","al giorno","ti aspetta","d'accordo","gene drive","lupo grigio","lupo rosso","più di","in meno","per sempre","fa paura","fare male","da solo","tocca a te","alla prossima","che cosa","per esempio","su misura","ago e filo","in fretta","d'accordo","andiamo piano","buon appetito","ecco a lei","tocca ai","foto segnaletica","fabbriche di yogurt","premio nobel","entra pure","me ne vado","per colpa dei","è il contrario","più o meno","c'è","a volte","che cosa","vuol dire","per fortuna","non smette","alla fine","c'è","c'era","che cosa","a volte","a occhio nudo","di solito","per esempio","alla volta","più o meno","un po'","in fila","premio nobel","raggi x","doppia elica","scala a chiocciola","globuli rossi","globuli bianchi","globulo rosso","anemia falciforme","vasi del sangue","esseri umani","essere vivente","sala di controllo","gomitolo di lana","che schifo","lo sa","non lo sa","torni indietro"];
const toks=new Set();
for(const t of strs){ const lower=t.toLowerCase(); const re=/[A-Za-zÀ-ÿ]+'|[A-Za-zÀ-ÿ]+/g; let mm; while((mm=re.exec(t))){ let start=mm.index, token=mm[0], end=re.lastIndex; for(const ph of PH){ if(lower.startsWith(ph,start) && !/[A-Za-zÀ-ÿ]/.test(lower[start+ph.length]||"")){ token=t.substr(start,ph.length); re.lastIndex=start+ph.length; break; } } toks.add(token.toLowerCase()); } }
const pz=fs.readFileSync('/home/claude/linguaviva/lessons/pizza/index.html','utf8');
const G=JSON.parse(pz.match(/const GLOSS = (\{.*?\});\n/)[1]);
let add={}; try{ add=JSON.parse(fs.readFileSync('gloss_add.json','utf8')); }catch(e){}
const miss=[...toks].filter(t=>!(t in G)&&!(t in add)).sort();
console.log(miss.length); console.log(miss.join(' | '));
