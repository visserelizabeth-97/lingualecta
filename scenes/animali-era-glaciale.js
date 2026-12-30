/* Italian in Action: the scenes of "Gli animali dell'era glaciale". Three miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
const { WOLF, MAMMOTH } = LLPics;

/* ---------- all good answers to the English sentences ---------- */
const SMALL = ANS("È troppo piccolo.", "(|questo |il cappello |questo cappello |no, )è (troppo|un po') piccolo", "mi (è|sta) (troppo |)piccolo", "(è|mi sta) (troppo |)stretto");
const TEETH = ANS("Ho mal di denti.", "(|anch'io |anche io |io )ho (mal|male) (di denti|di dente|ai denti|a un dente)", "(|anche a me )mi (fa male un dente|fanno male i denti)", "ho (dolore|un dolore) (ai denti|a un dente)");
const PIC = ANS("Posso fare una foto?", "(|scusi, |scusa, )(posso|possiamo|si può|si possono|è possibile) fare (una foto|delle foto|foto|una fotografia)" + PF, "(posso|possiamo) (scattare una foto|fotografarlo|fargli una foto|fotografare il bradipo|fare una foto al bradipo)");
const LAKE = ANS("È vicino al lago!", "(|sì, |sì |il cane |il suo cane |il tuo cane )(è|sta) (lì, |là, |)(vicino al|accanto al|presso il|al) lago", "(|sì, )l'ho visto (vicino al|al) lago");

/* ---------- after lesson 1: warm clothes, because the fox is cold ---------- */
SCENES["animali-glaciali/mammut"] = { at: "hatshop", kind: "shop", steps: [
  { fmt: "lista", head: "Listen. What does the fox want for the snow?", who: "volpe", line: "Che freddo! Per la neve voglio un cappello, i guanti e le scarpe. Gli occhiali li ho già!", lineEn: "It's so cold! For the snow I want a hat, gloves and shoes. I already have glasses!",
    things: [["il cappello", 1, "cappello"], ["i guanti", 1, "guanti"], ["le scarpe", 1, "scarpe"], ["gli occhiali", 0, "occhiali"], ["la borsa", 0, "borsa"], ["l'ombrello", 0, "ombrello"]], why: "She already has glasses: <i lang=\"it\">li ho già</i>.", re: ["Andiamo! Ho la neve nel pelo!", "Let's go! I have snow in my fur!"] },
  PRACTISE,
  { fmt: "rispondi", head: "Tell the shop assistant what you need.", speak: 1, who: "commessa", line: "Buongiorno! Che cosa cerchi?", lineEn: "Good morning! What are you looking for?", options: [
    { t: "Cerco un cappello caldo, per favore.", en: "I'm looking for a warm hat, please." },
    { t: "Cerco un mammut lanoso, per favore.", en: "I'm looking for a woolly mammoth, please.", re: ["Un mammut? Non c'è più da quattromila anni!", "A mammoth? They've been gone for four thousand years!"] },
    { t: "Cerco due zanne lunghe, per favore.", en: "I'm looking for two long tusks, please.", re: ["Due zanne? Qui vendo solo vestiti!", "Two tusks? I only sell clothes here!"] }],
    re: ["Prova questo! È caldo come il pelo di un mammut.", "Try this one! It's as warm as a mammoth's fur."] },
  { fmt: "suoni", pairs: [["la neve", "the snow"], ["il pelo", "the fur"], ["le zanne", "the tusks"], ["il mammut", "the mammoth"]] },
  PRACTISE,
  { fmt: "dillo", who: "commessa", line: "Allora, come va il cappello?", lineEn: "So, how does the hat fit?", ask: "It's too small.", ...SAID(SMALL), re: ["Ah, le orecchie della volpe sono grandi!", "Ah, the fox has big ears!"] }
], end: { can: "buy warm clothes", t: "My new hat is perfect. You paid, so it's perfect.", p: ["Cerco un cappello caldo, per favore."] } };

/* ---------- after lesson 2: the fox has toothache ---------- */
SCENES["animali-glaciali/smilodonte"] = { at: "dentist", kind: "doctor", steps: [
  { fmt: "senti", line: "La volpe ha mal di denti, non di testa.", options: ["The fox has toothache, not a headache.", "The fox has a headache, not toothache.", "The fox has toothache and a headache."] },
  PRACTISE,
  { fmt: "rispondi", head: "Tell the dentist what the problem is.", speak: 1, who: "dottoressa", line: "Avanti! C'è un problema con la bocca?", lineEn: "Come in! Is there a problem with the mouth?", options: [
    { t: "Sì, alla volpe fa male un dente.", en: "Yes, one of the fox's teeth hurts." },
    { t: "Sì, alla volpe fa male un gatto.", en: "Yes, one of the fox's cats hurts.", re: ["Un gatto? In bocca?", "A cat? In her mouth?"] },
    { t: "Sì, alla volpe fa male un lago.", en: "Yes, one of the fox's lakes hurts.", re: ["Un lago? Io curo solo i denti!", "A lake? I only treat teeth!"] }],
    re: ["Va bene, guardiamo in bocca.", "All right, let's look in her mouth."] },
  { fmt: "ordina", head: "Tell the fox. Put the words in order.", ask: "Open your mouth, please!", target: "Apri la bocca, per favore!", extra: ["il", "apro"], re: ["Aaaah! Che denti belli, vero?", "Aaaah! What beautiful teeth, right?", "volpe"] },
  PRACTISE,
  { fmt: "dillo", who: "dottoressa", line: "Fatto! E tu? Perché hai la mano sulla bocca?", lineEn: "Done! And you? Why is your hand on your mouth?", ask: "I have toothache.", ...SAID(TEETH), re: ["Anche tu? Allora, apri la bocca!", "You too? Then open your mouth!"] }
], end: { can: "talk to a dentist", t: "My teeth are fine. Not eighteen centimetres, but fine.", p: ["Ho mal di denti."] } };

/* ---------- after lesson 3: to the park, to see a very slow animal ---------- */
SCENES["animali-glaciali/bradipo"] = { at: "zoo", kind: "street", steps: [
  { fmt: "menu", head: "You want to see the sloth eat. Tap the right line.", who: "volpe", line: "Io arrivo alle undici. Prima dormo!", lineEn: "I'll be there at eleven. First I'm going to sleep!", title: "Oggi al parco", ok: 1,
    lines: [["Il bradipo mangia le foglie", "10:00"], ["Il bradipo mangia la frutta", "12:00"], ["Il bradipo dorme sull'albero", "14:00"], ["Il lupo mangia la carne", "16:00"]], why: "At ten the sloth eats too, but the fox is still asleep." },
  PRACTISE,
  { fmt: "abbina", pairs: [["il bradipo", "the sloth"], ["l'albero", "the tree"], ["le foglie", "the leaves"], ["gli artigli", "the claws"]] },
  { fmt: "detta", line: "Il bradipo scende dall'albero.", en: "The sloth is coming down from the tree." },
  PRACTISE,
  { fmt: "dillo", who: "guida", line: "Guarda gli artigli! Sono lunghi, vero?", lineEn: "Look at the claws! They're long, aren't they?", ask: "Can I take a photo?", ...SAID(PIC), re: ["Certo! Lui non si muove. Mai!", "Of course! He doesn't move. Ever!"] }
], end: { can: "ask to take a photo", t: "He's my hero. He sleeps more than me.", p: ["Posso fare una foto?"] } };

/* ---------- after the last lesson: an open-air museum in the snow. Just you, without the fox. Four chapters, 10 exercises.
   What comes back: the lake (1, 5), the tusks and the fur (2), teeth and mouth (3), the wolf and the pack (4, 5, 8), leaves and trees (7).
   The surprise: the wolf in the snow (4) is somebody's dog (5). Playful: the snow mammoth (2) and your favourite animal (9) ---------- */
SCENES["animali-glaciali/big"] = { at: "giants", kind: "museum", cover: { ph: ["../images/ig-mammut-909a3b.avif", "A life-size model of a woolly mammoth with long fur and curved tusks", ["Thomas Quine, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg"]], line: "It's winter. You're visiting a museum full of giants." }, story: {
  0: { title: "L'arrivo", ph: ["../images/ig-wrangel-fea809.avif", "A cold plain with low hills and a river", ["Grichanov I.Ya. & Khruleva O.A., CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Landscape_of_Wrangel_Island_Nature_Reserve_(Chukotka,_Russia)_1.png"]], it: "Arrivi in un grande museo all'aperto. Fa freddo e non c'è nessuno.", en: "You arrive at a big open-air museum. It's cold and there's nobody there." },
  2: { title: "La neve", it: "Vicino al lago due bambini fanno un mammut di neve. «Vuoi aiutare?»", en: "Near the lake two children are making a snow mammoth. “Do you want to help?”" },
  3: { label: "Il grande gatto", ph: ["../images/ig-smilo-model-nhm.avif", "A model of a sabre-toothed cat with its mouth open and long teeth", ["John Cummings, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Saber-toothed_cat_model_(Smilodon_fatalis),_Natural_History_Museum,_London.jpg"]], it: "Dietro un albero c'è lo smilodonte. La guida ti racconta una cosa.", en: "Behind a tree is the sabre-toothed cat. The guide tells you something.", fact: ["I suoi due denti erano lunghi circa diciotto centimetri!", "Its two teeth were about eighteen centimetres long!"] },
  4: { title: "Il lupo", ph: ["../images/ig-direwolf-wall.avif", "An orange wall with many skulls of dire wolves", ["Maarten Heerlien, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg"]], it: "Su un muro ci sono quattrocento crani di metalupo. I metalupi vivevano in branco. Poi, fuori, qualcosa si muove nella neve…", en: "On a wall there are four hundred dire wolf skulls. Dire wolves lived in a pack. Then, outside, something moves in the snow…" },
  7: { title: "Il gigante", ph: ["../images/ig-megatherium-model.avif", "A model of a giant ground sloth standing on its back legs, with long claws", ["Hunsvotti, CC0", "https://commons.wikimedia.org/wiki/File:Megatherium_model_at_Heureka_(front).jpg"]], it: "L'ultimo gigante sta in piedi vicino a un albero. Ha gli artigli lunghi, ma non è cattivo.", en: "The last giant is standing near a tree. It has long claws, but it isn't mean." },
  9: { label: "L'uscita", it: "È tardi e nevica ancora. Torni all'ingresso.", en: "It's late and it's still snowing. You go back to the entrance." }
}, steps: [
  { fmt: "rispondi", head: "You're alone. Answer the woman at the desk.", who: "cassiera", line: "Buongiorno! Quanti biglietti?", lineEn: "Good morning! How many tickets?", options: [
    { t: "Un biglietto, per favore.", en: "One ticket, please." },
    { t: "Un mammut, per favore.", en: "One mammoth, please.", re: ["I mammut restano qui! Vuoi un biglietto?", "The mammoths stay here! Do you want a ticket?"] },
    { t: "Due biglietti, per favore.", en: "Two tickets, please.", re: ["Due? Ma io vedo solo una persona!", "Two? But I only see one person!"] }],
    re: ["Ecco! Prima vai al lago o alla casa dei lupi?", "Here you are! Are you going to the lake first, or to the wolf house?"], flow: 1 },
  { fmt: "ordina", head: "Tell her. Put the words in order.", ask: "First I'm going to the lake.", target: "Prima vado al lago.", extra: ["vai", "alla"], re: ["Buona idea! Ma attenzione alla neve.", "Good idea! But be careful of the snow.", "cassiera"] },
  { fmt: "lista", head: "Listen. What does the snow mammoth need?", kind: "crea", who: "leo", line: "Il mammut ha la testa grande, due zanne lunghe e tanto pelo. Non ha gli artigli!", lineEn: "The mammoth has a big head, two long tusks and lots of fur. It doesn't have claws!",
    things: [["la testa grande", 1], ["due zanne lunghe", 1], ["tanto pelo", 1], ["gli artigli", 0], ["la bocca enorme", 0], ["due foglie", 0]], made: APPEAR(MAMMOTH("#dfe9f1", 1)), re: ["Che bello! Ha anche il cappello!", "How lovely! It even has a hat!"] },
  { fmt: "senti", line: "Apre la bocca due volte più di un leone!", options: ["It opens its mouth twice as wide as a lion!", "It opens its mouth three times as wide as a lion!", "It closes its mouth twice as fast as a lion!"] },
  { fmt: "situa", line: "È grigio, è grande e ha la coda lunga!", en: "It's grey, it's big and it has a long tail!", cards: [{ pics: [WOLF("#7c8288", 1)] }, { pics: [WOLF("#7c8288", 0)] }, { pics: [WOLF("#e9e2d4", 1)] }, { pics: [WOLF("#7c8288", 1, .55)] }] },
  { fmt: "dillo", who: "signore", line: "Scusa! Hai visto il mio cane? Tutti pensano che è un lupo!", lineEn: "Excuse me! Have you seen my dog? Everyone thinks he's a wolf!", ask: "He's near the lake!", ...SAID(LAKE), re: ["Grazie! Ha paura della neve, poverino!", "Thank you! He's scared of the snow, poor thing!"] },
  GRAMMAR("g05.1"),
  { fmt: "completa", who: "guida", line: "Il bradipo gigante era grande come un elefante.", lineEn: "The giant sloth was as big as an elephant.", before: "E mangiava le", options: ["foglie", "pietre", "case"], after: "degli alberi!", en: "And it ate the leaves of the trees!", word: ["le foglie", "the leaves"] },
  { fmt: "scrivi", who: "leo", line: "Perché i lupi non hanno paura?", lineEn: "Why aren't wolves afraid?", before: "Perché vivono in", answer: "branco", after: ".", cue: "pack", en: "Because they live in a pack.", word: ["il branco", "the pack"], re: ["Come me e i miei amici!", "Like me and my friends!"] },
  PHRASE("end", { fmt: "libero", star: 2, speak: 1, head: "Say what’s true for you.", who: "guida", line: "Allora, qual è il tuo animale preferito?", lineEn: "So, what's your favourite animal?",
    example: "Il mio animale preferito è il mammut.", good: ["mammut", "bradipo", "smilodonte", "metalupo", "lupo", "gatto", "cane", "tigre", "leone", "orso", "volpe", "cavallo", "elefante", "gigante", "mucca", "maiale", "uccello", "pesce", "giraffa", "coniglio", "scimmia", "delfino", "balena", "tartaruga", "pinguino"], also: ["Mi piace il mammut", "Preferisco il mammut"], re: f => f.includes("mammut") ? "Anche il mio! Che zanne!" : f.includes("bradipo") ? "Ti capisco. Dorme tanto!" : "Bella scelta!" })
], last: () => `${LAST("you walk home through the snow. A snow mammoth looks at you.", `<rect width="400" height="270" fill="#33476b"/><circle cx="318" cy="48" r="20" fill="#f4e9b0"/><path d="M0 170L86 78l58 74 46-52 92 86 60-54 58 50v88H0z" fill="#5f7698"/><path d="M86 78l27 35-15-5-11 10-13-10-11 4zM190 100l22 21-13-2-9 8-10-9-9 2z" fill="#fff"/><path d="M0 188q110-26 210-6t190-8v96H0z" fill="#eef4f8"/><g transform="translate(34 128) scale(1.35)">${MAMMOTH("#cddbe6", 1).replace("<svg ", '<svg width="80" height="60" ')}</g>${WALKER(262, 246, 1)}<g fill="#fff"><circle cx="40" cy="30" r="3"/><circle cx="120" cy="52" r="2.500"/><circle cx="180" cy="26" r="3"/><circle cx="246" cy="70" r="2.500"/><circle cx="366" cy="96" r="3"/><circle cx="288" cy="112" r="2.500"/><circle cx="20" cy="110" r="2.500"/><circle cx="222" cy="148" r="3"/><circle cx="350" cy="150" r="2.500"/></g>`)}${PARA("Torni a casa nella neve. Il mammut resta lì.", "You go home through the snow. The mammoth stays there.")}`,
  end: { can: "visit a museum in the snow", p: ["Prima vado al lago.", "È vicino al lago!"] } };
}
