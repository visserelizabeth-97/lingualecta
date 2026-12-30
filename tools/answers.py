#!/usr/bin/env python3
"""Tests lessons/shared/ll-answers.js: good answers are right, typos are forgiven, another word or ending is not.   python3 tools/answers.py"""
import os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
CODE = r'''
var window=this,_s={},localStorage={getItem:k=>null,setItem:()=>{},removeItem:()=>{}};
["ll-core","ll-know"].forEach(f=>load("lessons/shared/"+f+".js")); (0,eval)(readFile("lessons/shared/ll-words.js").replace(/^(let|const) /gm,"var ")); load("lessons/shared/ll-answers.js");
var bad=0,n=0,C=LLAnswer.check; function t(given,ans,want,o){ n++; var r=C(given,ans,o), got=r.ok?(r.slip?"slip":"ok"):r.why; if(got!==want&&!(want==="right"&&r.ok)&&!(want==="wrong"&&!r.ok)){ bad++; print("ERROR «"+given+"» for «"+ans+"»: "+got+", should be "+want); } }
/* every phrase is right as it is written, without capitals, accents and full stop */
Object.values(LLCore.P).forEach(p=>{ t(p.it,p.it,"ok"); t(LLAnswer.plain(p.it),p.it,"ok"); t(p.en,p.en,"ok",{lang:"en"}); LLAnswer.of(p.it).forEach(x=>t(x,p.it,"ok")); LLAnswer.of(p.en,"en").forEach(x=>t(x,p.en,"ok",{lang:"en"})); });
LLCore.WORDS.forEach(w=>{ t(w.it,w.it,"ok"); t(w.en,w.en,"ok",{lang:"en"}); if(w.ex) t(w.ex,w.ex,"ok",{exact:1}); });
/* two phrases with another meaning are never the same answer */
var L=Object.values(LLCore.P).filter(p=>p.sit!=="day"&&p.sit!=="story"); L.forEach(a=>L.forEach(b=>{ if(a!==b&&!a.clash.includes(b.id)&&C(a.it,b.it).ok){ n++; bad++; print("ERROR «"+a.it+"» is right for «"+b.it+"»"); } }));
[["vorrei un cafe","Vorrei un caffè.","slip"],["Vorei un caffè","Vorrei un caffè.","slip"],["Io vorrei un caffè, per favore","Vorrei un caffè.","ok"],["vorrei caffè","Vorrei un caffè.","slip"],["Il conto","Il conto, per favore.","right"],["Il conto per piacere","Il conto, per favore.","ok"],["l'auto è rossa","La macchina è rossa.","ok"],["cosa significa","Che cosa significa?","ok"],
 ["borsa","borse","ending"],["la borsa è nuova","La borsa è nuovo.","ending"],["il borsa","la borsa","slip"],["borsa","la borsa","ok"],["la scarpa","la borsa","wrong"],["un tavolo per 2","Un tavolo per due, per favore.","right"],["dove è il bagno","Dov'è il bagno?","ok"],["bagno dov'è il","Dov'è il bagno?","order"],["mangio la carne","Mangia la carne.","ending"],["caro","carro","wrong"],["cane","pane","wrong"],["","Ciao!","missing"],["banana","Grazie mille!","wrong"],["Mille grazie","Grazie mille!","ok"],["qunato costa","Quanto costa?","slip"],["grazi mille","Grazie mille!","slip"]].forEach(x=>t(...x));
[["I'd like a coffee","I would like a coffee.","ok"],["i want a coffee","I'd like a coffee.","wrong"],["store","shop","ok"],["the shop","shop","ok"],["machine","car; machine","ok"],["eat","to eat","ok"],["it is my key","It's my key.","ok"],["The shop opens at nin","The shop opens at nine.","right"],["The shop closes at nine","The shop opens at nine.","wrong"],["keys","key","wrong"],["bathroom","toilet","ok"]].forEach(x=>t(...x,{lang:"en"}));
[["la borsa","La borsa","ok"],["vorrei caffè","Vorrei un caffè.","missing"],["Vorrei un cafè","Vorrei un caffè.","slip"],["mangia la carne","Mangio la carne.","ending"]].forEach(x=>t(...x,{exact:1}));
t("il",["lo"],"wrong",{strict:1}); t("grand","grande","wrong",{strict:1});
n++; if(C("Il treno parte alle otto","Il treno parte alle sette.").mask!=="Il treno parte alle _____."){ bad++; print("ERROR mask: "+C("Il treno parte alle otto","Il treno parte alle sette.").mask); }
[["un tavolo per 2 per favore",["Un tavolo per due, per favore."],1],["posso avere il conto",["Il conto, per favore."],1],["non mi piace niente",["Un caffè, grazie."],0]].forEach(x=>{ n++; if(!!LLAnswer.heard(x[0],x[1])!==!!x[2]){ bad++; print("ERROR heard "+x[0]); } });
print(n+" answers checked"); print(bad?bad+" errors":"OK");
'''
p = subprocess.run([JSC, '-e', CODE], cwd=R, capture_output=True, text=True)
print((p.stdout + p.stderr)[:6000]); sys.exit(0 if '\nOK' in p.stdout else 1)
