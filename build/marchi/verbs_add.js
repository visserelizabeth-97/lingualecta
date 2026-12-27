/* verbs of the DNA course */
(function(){
  const pp = (p, aux) => aux==="e" ? L(`sono ${p}/a,sei ${p}/a,è ${p}/a,siamo ${p.slice(0,-1)}i/e,siete ${p.slice(0,-1)}i/e,sono ${p.slice(0,-1)}i/e`) : L(`ho ${p},hai ${p},ha ${p},abbiamo ${p},avete ${p},hanno ${p}`);
  const v = (en, pres, part, imp, aux) => ({ en, t:[L(pres), pp(part, aux), L(imp)] });
  Object.assign(VERBS, {
    portare:{ en:"to carry, to bring", t:are("port") },
    lavorare:{ en:"to work", t:are("lavor") },
    parlare:{ en:"to speak, to talk", t:are("parl") },
    fotografare:{ en:"to photograph", t:are("fotograf") },
    mostrare:{ en:"to show", t:are("mostr") },
    studiare: v("to study","studio,studi,studia,studiamo,studiate,studiano","studiato","studiavo,studiavi,studiava,studiavamo,studiavate,studiavano"),
    cambiare: v("to change","cambio,cambi,cambia,cambiamo,cambiate,cambiano","cambiato","cambiavo,cambiavi,cambiava,cambiavamo,cambiavate,cambiavano"),
    copiare: v("to copy","copio,copi,copia,copiamo,copiate,copiano","copiato","copiavo,copiavi,copiava,copiavamo,copiavate,copiavano"),
    leggere: v("to read","leggo,leggi,legge,leggiamo,leggete,leggono","letto","leggevo,leggevi,leggeva,leggevamo,leggevate,leggevano"),
    scoprire: v("to discover","scopro,scopri,scopre,scopriamo,scoprite,scoprono","scoperto","scoprivo,scoprivi,scopriva,scoprivamo,scoprivate,scoprivano"),
    correggere: v("to correct","correggo,correggi,corregge,correggiamo,correggete,correggono","corretto","correggevo,correggevi,correggeva,correggevamo,correggevate,correggevano"),
    decidere: v("to decide","decido,decidi,decide,decidiamo,decidete,decidono","deciso","decidevo,decidevi,decideva,decidevamo,decidevate,decidevano"),
    vincere: v("to win","vinco,vinci,vince,vinciamo,vincete,vincono","vinto","vincevo,vincevi,vinceva,vincevamo,vincevate,vincevano"),
    costruire: v("to build","costruisco,costruisci,costruisce,costruiamo,costruite,costruiscono","costruito","costruivo,costruivi,costruiva,costruivamo,costruivate,costruivano"),
    aprire: v("to open","apro,apri,apre,apriamo,aprite,aprono","aperto","aprivo,aprivi,apriva,aprivamo,aprivate,aprivano"),
    morire: v("to die","muoio,muori,muore,moriamo,morite,muoiono","morto","morivo,morivi,moriva,morivamo,morivate,morivano","e"),
    succedere: v("to happen","succedo,succedi,succede,succediamo,succedete,succedono","successo","succedevo,succedevi,succedeva,succedevamo,succedevate,succedevano","e"),
    difendere: v("to defend","difendo,difendi,difende,difendiamo,difendete,difendono","difeso","difendevo,difendevi,difendeva,difendevamo,difendevate,difendevano"),
    potere: v("can, to be able to","posso,puoi,può,possiamo,potete,possono","potuto","potevo,potevi,poteva,potevamo,potevate,potevano"),
    conoscere: v("to know (people, places)","conosco,conosci,conosce,conosciamo,conoscete,conoscono","conosciuto","conoscevo,conoscevi,conosceva,conoscevamo,conoscevate,conoscevano"),
    muovere: v("to move","muovo,muovi,muove,muoviamo,muovete,muovono","mosso","muovevo,muovevi,muoveva,muovevamo,muovevate,muovevano"),
    aiutare:{ en:"to help", t:are("aiut") },
    ricordare:{ en:"to remember", t:are("ricord") },
    stampare:{ en:"to print", t:are("stamp") },
    usare:{ en:"to use", t:are("us") }
  });
})();
/* verbs of the CRISPR courses */
(function(){
  const pp = p => L(`ho ${p},hai ${p},ha ${p},abbiamo ${p},avete ${p},hanno ${p}`);
  const v = (en, pres, part, imp) => ({ en, t:[L(pres), pp(part), L(imp)] });
  Object.assign(VERBS, {
    attaccare: v("to attack","attacco,attacchi,attacca,attacchiamo,attaccate,attaccano","attaccato","attaccavo,attaccavi,attaccava,attaccavamo,attaccavate,attaccavano"),
    conservare:{ en:"to keep, to store", t:are("conserv") },
    controllare:{ en:"to check", t:are("controll") },
    tagliare: v("to cut","taglio,tagli,taglia,tagliamo,tagliate,tagliano","tagliato","tagliavo,tagliavi,tagliava,tagliavamo,tagliavate,tagliavano"),
    pubblicare: v("to publish","pubblico,pubblichi,pubblica,pubblichiamo,pubblicate,pubblicano","pubblicato","pubblicavo,pubblicavi,pubblicava,pubblicavamo,pubblicavate,pubblicavano"),
    trasformare:{ en:"to transform, to turn into", t:are("trasform") },
    funzionare:{ en:"to work (machines, ideas)", t:are("funzion") },
    colorare:{ en:"to colour", t:are("color") },
    amare:{ en:"to love", t:are("am") },
    ripetere: v("to repeat","ripeto,ripeti,ripete,ripetiamo,ripetete,ripetono","ripetuto","ripetevo,ripetevi,ripeteva,ripetevamo,ripetevate,ripetevano"),
    riconoscere: v("to recognise","riconosco,riconosci,riconosce,riconosciamo,riconoscete,riconoscono","riconosciuto","riconoscevo,riconoscevi,riconosceva,riconoscevamo,riconoscevate,riconoscevano"),
    sopravvivere:{ en:"to survive", t:[L("sopravvivo,sopravvivi,sopravvive,sopravviviamo,sopravvivete,sopravvivono"), L("sono sopravvissuto/a,sei sopravvissuto/a,è sopravvissuto/a,siamo sopravvissuti/e,siete sopravvissuti/e,sono sopravvissuti/e"), L("sopravvivevo,sopravvivevi,sopravviveva,sopravvivevamo,sopravvivevate,sopravvivevano")] }
  });
  ["incontrare"].forEach(k=>{ if(!VERBS[k]) VERBS[k] = { en:"to meet", t:are("incontr") }; });
})();

/* verbs of the DNA course */
(function(){
  const pp = (p, aux) => aux==="e" ? L(`sono ${p}/a,sei ${p}/a,è ${p}/a,siamo ${p.slice(0,-1)}i/e,siete ${p.slice(0,-1)}i/e,sono ${p.slice(0,-1)}i/e`) : L(`ho ${p},hai ${p},ha ${p},abbiamo ${p},avete ${p},hanno ${p}`);
  const v = (en, pres, part, imp, aux) => ({ en, t:[L(pres), pp(part, aux), L(imp)] });
  Object.assign(VERBS, {
    portare:{ en:"to carry, to bring", t:are("port") },
    lavorare:{ en:"to work", t:are("lavor") },
    parlare:{ en:"to speak, to talk", t:are("parl") },
    fotografare:{ en:"to photograph", t:are("fotograf") },
    mostrare:{ en:"to show", t:are("mostr") },
    studiare: v("to study","studio,studi,studia,studiamo,studiate,studiano","studiato","studiavo,studiavi,studiava,studiavamo,studiavate,studiavano"),
    cambiare: v("to change","cambio,cambi,cambia,cambiamo,cambiate,cambiano","cambiato","cambiavo,cambiavi,cambiava,cambiavamo,cambiavate,cambiavano"),
    copiare: v("to copy","copio,copi,copia,copiamo,copiate,copiano","copiato","copiavo,copiavi,copiava,copiavamo,copiavate,copiavano"),
    leggere: v("to read","leggo,leggi,legge,leggiamo,leggete,leggono","letto","leggevo,leggevi,leggeva,leggevamo,leggevate,leggevano"),
    scoprire: v("to discover","scopro,scopri,scopre,scopriamo,scoprite,scoprono","scoperto","scoprivo,scoprivi,scopriva,scoprivamo,scoprivate,scoprivano"),
    correggere: v("to correct","correggo,correggi,corregge,correggiamo,correggete,correggono","corretto","correggevo,correggevi,correggeva,correggevamo,correggevate,correggevano"),
    decidere: v("to decide","decido,decidi,decide,decidiamo,decidete,decidono","deciso","decidevo,decidevi,decideva,decidevamo,decidevate,decidevano"),
    vincere: v("to win","vinco,vinci,vince,vinciamo,vincete,vincono","vinto","vincevo,vincevi,vinceva,vincevamo,vincevate,vincevano"),
    costruire: v("to build","costruisco,costruisci,costruisce,costruiamo,costruite,costruiscono","costruito","costruivo,costruivi,costruiva,costruivamo,costruivate,costruivano"),
    aprire: v("to open","apro,apri,apre,apriamo,aprite,aprono","aperto","aprivo,aprivi,apriva,aprivamo,aprivate,aprivano"),
    morire: v("to die","muoio,muori,muore,moriamo,morite,muoiono","morto","morivo,morivi,moriva,morivamo,morivate,morivano","e"),
    succedere: v("to happen","succedo,succedi,succede,succediamo,succedete,succedono","successo","succedevo,succedevi,succedeva,succedevamo,succedevate,succedevano","e"),
    difendere: v("to defend","difendo,difendi,difende,difendiamo,difendete,difendono","difeso","difendevo,difendevi,difendeva,difendevamo,difendevate,difendevano"),
    potere: v("can, to be able to","posso,puoi,può,possiamo,potete,possono","potuto","potevo,potevi,poteva,potevamo,potevate,potevano"),
    conoscere: v("to know (people, places)","conosco,conosci,conosce,conosciamo,conoscete,conoscono","conosciuto","conoscevo,conoscevi,conosceva,conoscevamo,conoscevate,conoscevano"),
    muovere: v("to move","muovo,muovi,muove,muoviamo,muovete,muovono","mosso","muovevo,muovevi,muoveva,muovevamo,muovevate,muovevano"),
    aiutare:{ en:"to help", t:are("aiut") },
    ricordare:{ en:"to remember", t:are("ricord") },
    stampare:{ en:"to print", t:are("stamp") },
    usare:{ en:"to use", t:are("us") }
  });
})();
/* verbs of the CRISPR courses */
(function(){
  const pp = p => L(`ho ${p},hai ${p},ha ${p},abbiamo ${p},avete ${p},hanno ${p}`);
  const v = (en, pres, part, imp) => ({ en, t:[L(pres), pp(part), L(imp)] });
  Object.assign(VERBS, {
    attaccare: v("to attack","attacco,attacchi,attacca,attacchiamo,attaccate,attaccano","attaccato","attaccavo,attaccavi,attaccava,attaccavamo,attaccavate,attaccavano"),
    conservare:{ en:"to keep, to store", t:are("conserv") },
    controllare:{ en:"to check", t:are("controll") },
    tagliare: v("to cut","taglio,tagli,taglia,tagliamo,tagliate,tagliano","tagliato","tagliavo,tagliavi,tagliava,tagliavamo,tagliavate,tagliavano"),
    pubblicare: v("to publish","pubblico,pubblichi,pubblica,pubblichiamo,pubblicate,pubblicano","pubblicato","pubblicavo,pubblicavi,pubblicava,pubblicavamo,pubblicavate,pubblicavano"),
    trasformare:{ en:"to transform, to turn into", t:are("trasform") },
    funzionare:{ en:"to work (machines, ideas)", t:are("funzion") },
    colorare:{ en:"to colour", t:are("color") },
    amare:{ en:"to love", t:are("am") },
    ripetere: v("to repeat","ripeto,ripeti,ripete,ripetiamo,ripetete,ripetono","ripetuto","ripetevo,ripetevi,ripeteva,ripetevamo,ripetevate,ripetevano"),
    riconoscere: v("to recognise","riconosco,riconosci,riconosce,riconosciamo,riconoscete,riconoscono","riconosciuto","riconoscevo,riconoscevi,riconosceva,riconoscevamo,riconoscevate,riconoscevano"),
    sopravvivere:{ en:"to survive", t:[L("sopravvivo,sopravvivi,sopravvive,sopravviviamo,sopravvivete,sopravvivono"), L("sono sopravvissuto/a,sei sopravvissuto/a,è sopravvissuto/a,siamo sopravvissuti/e,siete sopravvissuti/e,sono sopravvissuti/e"), L("sopravvivevo,sopravvivevi,sopravviveva,sopravvivevamo,sopravvivevate,sopravvivevano")] }
  });
  ["incontrare"].forEach(k=>{ if(!VERBS[k]) VERBS[k] = { en:"to meet", t:are("incontr") }; });
})();
/* verbs of CRISPR part 2 */
(function(){
  const pp = (p, e) => e ? L(`sono ${p}/a,sei ${p}/a,è ${p}/a,siamo ${p.slice(0,-1)}i/e,siete ${p.slice(0,-1)}i/e,sono ${p.slice(0,-1)}i/e`) : L(`ho ${p},hai ${p},ha ${p},abbiamo ${p},avete ${p},hanno ${p}`);
  const v = (en, pres, part, imp, e) => ({ en, t:[L(pres), pp(part, e), L(imp)] });
  const add = (k, o) => { if(!VERBS[k]) VERBS[k] = o; };
  add("riparare", { en:"to repair", t:are("ripar") });
  add("approvare", { en:"to approve", t:are("approv") });
  add("inventare", { en:"to invent", t:are("invent") });
  add("preparare", { en:"to prepare", t:are("prepar") });
  add("sperare", { en:"to hope", t:are("sper") });
  add("tornare", v("to go back, to come back","torno,torni,torna,torniamo,tornate,tornano","tornato","tornavo,tornavi,tornava,tornavamo,tornavate,tornavano","e"));
  add("viaggiare", v("to travel","viaggio,viaggi,viaggia,viaggiamo,viaggiate,viaggiano","viaggiato","viaggiavo,viaggiavi,viaggiava,viaggiavamo,viaggiavate,viaggiavano"));
  add("comprare", { en:"to buy", t:are("compr") });
  add("perdere", v("to lose","perdo,perdi,perde,perdiamo,perdete,perdono","perso","perdevo,perdevi,perdeva,perdevamo,perdevate,perdevano"));
  add("ricevere", v("to receive","ricevo,ricevi,riceve,riceviamo,ricevete,ricevono","ricevuto","ricevevo,ricevevi,riceveva,ricevevamo,ricevevate,ricevevano"));
  add("spegnere", v("to switch off","spengo,spegni,spegne,spegniamo,spegnete,spengono","spento","spegnevo,spegnevi,spegneva,spegnevamo,spegnevate,spegnevano"));
  add("guarire", v("to get better, to heal","guarisco,guarisci,guarisce,guariamo,guarite,guariscono","guarito","guarivo,guarivi,guariva,guarivamo,guarivate,guarivano","e"));
  add("pulire", v("to clean","pulisco,pulisci,pulisce,puliamo,pulite,puliscono","pulito","pulivo,pulivi,puliva,pulivamo,pulivate,pulivano"));
  add("giocare", v("to play","gioco,giochi,gioca,giochiamo,giocate,giocano","giocato","giocavo,giocavi,giocava,giocavamo,giocavate,giocavano"));
  add("nascere", v("to be born","nasco,nasci,nasce,nasciamo,nascete,nascono","nato","nascevo,nascevi,nasceva,nascevamo,nascevate,nascevano","e"));
})();
