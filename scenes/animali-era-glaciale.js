/* Italian in Action: the scenes of "Gli animali dell'era glaciale". Three miniscenes and the big scene.
   What an exercise looks like: lessons/shared/ll-ex.js. The open steps: play.js. The rules: skills/new-scene/. */
{
const { MAMMOTH } = LLPics;

/* ---------- all good answers to the English sentences ---------- */
const SMALL = ANS("È troppo piccolo.", "(|questo |il cappello |questo cappello |no, )è (troppo|un po') piccolo", "mi (è|sta) (troppo |)piccolo", "(è|mi sta) (troppo |)stretto");
const TEETH = ANS("Ho mal di denti.", "(|anch'io |anche io |io )ho (mal|male) (di denti|di dente|ai denti|a un dente)", "(|anche a me )mi (fa male un dente|fanno male i denti)", "ho (dolore|un dolore) (ai denti|a un dente)");
const PIC = ANS("Posso fare una foto?", "(|scusi, |scusa, )(posso|possiamo|si può|si possono|è possibile) fare (una foto|delle foto|foto|una fotografia)" + PF, "(posso|possiamo) (scattare una foto|fotografarlo|fargli una foto|fotografare il bradipo|fare una foto al bradipo)");
const PACK = ANS("Perché vivono in branco!", "(|perché )(|loro |i lupi )(vivono|stanno|sono) (|sempre )(in|in un|nel|con il) branco", "(|perché )(vivono|stanno) (|sempre )insieme");
const WOLVES = ANS("È vicino ai lupi!", "(|sì, |sì |Leo |suo figlio |tuo figlio |il bambino )(è|sta) (lì, |là, |)(vicino ai|accanto ai|davanti ai|dai|con i) lupi", "(|sì, )l'ho visto (vicino ai|davanti ai|dai) lupi");

/* ---------- after lesson 1: warm clothes, because the fox is cold ---------- */
SCENES["animali-glaciali/mammut"] = { at: "hatshop", kind: "shop", steps: [
  { fmt: "lista", head: "Listen. What does the fox want for the snow?", who: "volpe", line: "Che freddo! Per la neve voglio un cappello, i guanti e le scarpe. Gli occhiali li ho già!", lineEn: "It's so cold! For the snow I want a hat, gloves and shoes. I already have glasses!",
    things: [["il cappello", 1, "cappello"], ["i guanti", 1, "guanti"], ["le scarpe", 1, "scarpe"], ["gli occhiali", 0, "occhiali"], ["la borsa", 0, "borsa"], ["l'ombrello", 0, "ombrello"]], why: "She already has glasses: <i lang=\"it\">li ho già</i>.", re: ["Andiamo! Ho la neve nel pelo!", "Let's go! I have snow in my fur!"] },
  { fmt: "suoni", pairs: [["la neve", "the snow"], ["il pelo", "the fur"], ["le zanne", "the tusks"], ["il mammut", "the mammoth"]] },
  PRACTISE,
  { fmt: "rispondi", head: "Tell the shop assistant what you need.", speak: 1, who: "commessa", line: "Buongiorno! Che cosa cerchi?", lineEn: "Good morning! What are you looking for?", options: [
    { t: "Cerco un cappello caldo, per favore.", en: "I'm looking for a warm hat, please." },
    { t: "Cerco un mammut lanoso, per favore.", en: "I'm looking for a woolly mammoth, please.", re: ["Un mammut? Non c'è più da quattromila anni!", "A mammoth? They've been gone for four thousand years!"] },
    { t: "Cerco due zanne lunghe, per favore.", en: "I'm looking for two long tusks, please.", re: ["Due zanne? Qui vendo solo vestiti!", "Two tusks? I only sell clothes here!"] }],
    re: ["Prova questo! È caldo come il pelo di un mammut.", "Try this one! It's as warm as a mammoth's fur."] },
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
  PRACTISE,
  { fmt: "ordina", head: "Tell the fox. Put the words in order.", ask: "Open your mouth, please!", target: "Apri la bocca, per favore!", extra: ["il", "apro"], re: ["Aaaah! Che denti belli, vero?", "Aaaah! What beautiful teeth, right?", "volpe"] },
  { fmt: "dillo", who: "dottoressa", line: "Fatto! E tu? Perché hai la mano sulla bocca?", lineEn: "Done! And you? Why is your hand on your mouth?", ask: "I have toothache.", ...SAID(TEETH), re: ["Anche tu? Allora, apri la bocca!", "You too? Then open your mouth!"] }
], end: { can: "talk to a dentist", t: "My teeth are fine. Not eighteen centimetres, but fine.", p: ["Ho mal di denti."] } };

/* ---------- after lesson 3: to the park, to see a very slow animal ---------- */
SCENES["animali-glaciali/bradipo"] = { at: "zoo", kind: "street", steps: [
  { fmt: "rispondi", head: "You’re at the zoo. Tell the guide what you want.", speak: 1, who: "guida", line: "Il bradipo mangia tra poco. Che cosa vuoi fare?", lineEn: "The sloth is eating soon. What do you want to do?", options: [
    { t: "Voglio vedere il bradipo!", en: "I want to see the sloth!" },
    { t: "Voglio mangiare il bradipo!", en: "I want to eat the sloth!", re: ["Mangiare il bradipo? Ma no, poverino!", "Eat the sloth? No, poor thing!"] },
    { t: "Voglio essere il bradipo!", en: "I want to be the sloth!", re: ["Anch'io! Dorme tutto il giorno.", "Me too! He sleeps all day."] }],
    re: ["Vieni! È su quell'albero.", "Come with me! He's in that tree."] },
  PRACTISE,
  { fmt: "abbina", pairs: [["il bradipo", "the sloth"], ["l'albero", "the tree"], ["le foglie", "the leaves"], ["gli artigli", "the claws"]] },
  { fmt: "detta", line: "Il bradipo scende dall'albero.", en: "The sloth is coming down from the tree." },
  PRACTISE,
  { fmt: "dillo", who: "guida", line: "Guarda gli artigli! Sono lunghi, vero?", lineEn: "Look at the claws! They're long, aren't they?", ask: "Can I take a photo?", ...SAID(PIC), re: ["Certo! Lui non si muove. Mai!", "Of course! He doesn't move. Ever!"] }
], end: { can: "ask to take a photo", t: "He's my hero. He sleeps more than me.", p: ["Posso fare una foto?"] } };

/* ---------- after the last lesson: the natural history museum. You ask the way to the Ice Age room and go there. Just you, without the fox. Four chapters, 11 exercises.
   What comes back: the mammoth with its tusks and fur (4), teeth and mouth (5), the wolves (4, 6), skulls and pack (6, 9), leaves and trees (8).
   The surprise: Leo, who draws the mammoth (4), is gone, and his mother asks you (6). Whoever listened to him knows where he is. Playful: the drawing (4) and your favourite animal (10) ---------- */
SCENES["animali-glaciali/big"] = { at: "naturalhistory", kind: "museum", cover: { ph: ["../images/ig-megalonyx-skeleton.avif", "A museum hall with the tall skeleton of a giant ground sloth", ["Daderot, CC0", "https://commons.wikimedia.org/wiki/File:Megalonyx_jeffersonii_-_Natural_History_Museum_of_Utah_-_DSC07263.JPG"], "50% 20%"], line: "You're visiting a natural history museum." }, story: {
  0: { title: "L'ingresso", it: "Entri nel museo di storia naturale. È molto grande!", en: "You go into the natural history museum. It's very big!" },
  3: { title: "Le sale", it: "Cammini per il museo. Un signore che lavora lì ti spiega la strada.", en: "You walk through the museum. A man who works there explains the way." },
  4: { title: "L'era glaciale", ph: ["../images/ig-mammut-909a3b.avif", "A life-size model of a woolly mammoth with long fur and curved tusks", ["Thomas Quine, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Woolly_mammoth_model_Royal_BC_Museum_in_Victoria.jpg"]], it: "Eccola! Nella sala c'è un mammut enorme. Un bambino, Leo, fa un disegno.", en: "Here it is! There's an enormous mammoth in the room. A boy, Leo, is making a drawing." },
  5: { label: "Il grande gatto", ph: ["../images/ig-smilo-model-nhm.avif", "A model of a sabre-toothed cat with its mouth open and long teeth", ["John Cummings, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Saber-toothed_cat_model_(Smilodon_fatalis),_Natural_History_Museum,_London.jpg"]], it: "Vicino al mammut c'è lo smilodonte. La guida racconta una cosa.", en: "Near the mammoth is the sabre-toothed cat. The guide tells you something.", fact: ["I suoi due denti erano lunghi circa diciotto centimetri!", "Its two teeth were about eighteen centimetres long!"] },
  6: { title: "I lupi", ph: ["../images/ig-direwolf-wall.avif", "A bright yellow wall with many skulls of dire wolves", ["Maarten Heerlien, CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Wall_of_Dire_Wolf_Skulls_(7434590662).jpg"]], it: "Guardi un muro con tanti crani. Sono metalupi: vivevano in branco. Poi arriva una signora.", en: "You look at a wall with lots of skulls. They're dire wolves: they lived in a pack. Then a lady comes up to you." },
  8: { label: "L'ultimo gigante", ph: ["../images/ig-megatherium-model.avif", "A model of a giant ground sloth standing on its back legs, with long claws", ["Hunsvotti, CC0", "https://commons.wikimedia.org/wiki/File:Megatherium_model_at_Heureka_(front).jpg"], "50% 8%"], it: "In fondo alla sala c'è il bradipo gigante. Sta in piedi e ha gli artigli lunghi.", en: "At the end of the room is the giant sloth. It's standing up and has long claws." }
}, steps: [
  { fmt: "rispondi", head: "You're alone. Answer the woman at the desk.", who: "cassiera", line: "Buongiorno! Quanti biglietti?", lineEn: "Good morning! How many tickets?", options: [
    { t: "Un biglietto, per favore.", en: "One ticket, please." },
    { t: "Un mammut, per favore.", en: "One mammoth, please.", re: ["I mammut restano qui! Vuoi un biglietto?", "The mammoths stay here! Do you want a ticket?"] },
    { t: "Due biglietti, per favore.", en: "Two tickets, please.", re: ["Due? Ma io vedo solo una persona!", "Two? But I only see one person!"] }],
    re: ["Ecco il biglietto! Buona visita!", "Here's your ticket! Enjoy your visit!"] },
  { fmt: "quale", head: "Listen to the message in the hall. Which one do you hear?", line: "Il museo chiude alle sei.", en: "The museum closes at six.", options: ["Il museo chiude alle sei.", "Il museo chiude alle sette.", "Il museo chiude alle tre."], why: "<i lang=\"it\">Sei</i> is six, <i lang=\"it\">sette</i> is seven and <i lang=\"it\">tre</i> is three." },
  { fmt: "ordina", head: "You came for the Ice Age. Ask her the way.", ask: "Excuse me, where is the Ice Age room?", target: "Scusi, dov'è la sala dell'era glaciale?", extra: ["il", "chi"], re: ["Sempre dritto, poi chiedi al mio collega.", "Straight on, then ask my colleague.", "cassiera"] },
  { fmt: "storia", head: "Listen. What do you pass on the way? Put it in order.", parts: [["Prima c'è l'orso.", { pics: ["orso"] }], ["Poi vedi un grande pesce.", { pics: ["pesce"] }], ["Dopo i cavalli c'è la sala.", { pics: ["cavallo"] }]], en: "First there's the bear. Then you see a big fish. After the horses is the room." },
  { fmt: "lista", head: "Listen. What does Leo draw?", kind: "crea", who: "leo", line: "Il mio mammut ha la testa grande, due zanne lunghe e tanto pelo. Non ha gli artigli!", lineEn: "My mammoth has a big head, two long tusks and lots of fur. It doesn't have claws!",
    things: [["la testa grande", 1], ["due zanne lunghe", 1], ["tanto pelo", 1], ["gli artigli", 0], ["la bocca enorme", 0], ["due foglie", 0]], made: APPEAR(MAMMOTH("#8a5a3c", 0)), re: ["Finito! Ora vado a vedere i lupi!", "Finished! Now I'm going to see the wolves!"] },
  { fmt: "senti", line: "Apre la bocca molto più di un leone!", options: ["It opens its mouth much wider than a lion!", "It opens its mouth a little wider than a lion!", "It closes its mouth much faster than a lion!"] },
  { fmt: "dillo", who: "signora", line: "Aiuto, non trovo mio figlio Leo! Dov'è?", lineEn: "Help, I can't find my son Leo! Where is he?", ask: "He's near the wolves!", ...SAID(WOLVES), re: ["Ah, eccolo! Grazie mille!", "Ah, there he is! Thanks a lot!"] },
  GRAMMAR("g05.1"),
  { fmt: "completa", who: "guida", line: "Il bradipo gigante era grande come un elefante.", lineEn: "The giant sloth was as big as an elephant.", before: "E mangiava le", options: ["foglie", "pietre", "ossa"], after: "degli alberi!", en: "And it ate the leaves of the trees!", word: ["le foglie", "the leaves"] },
  { fmt: "traduci", who: "leo", line: "Perché i lupi non hanno paura?", lineEn: "Why aren't wolves afraid?", ask: "Because they live in a pack!", ...SAID(PACK), word: ["il branco", "the pack"], re: ["Come me e i miei amici!", "Like me and my friends!"] },
  PHRASE("end", { fmt: "libero", star: 2, speak: 1, head: "Say what’s true for you.", who: "guida", line: "Allora, qual è il tuo animale preferito?", lineEn: "So, what's your favourite animal?",
    example: "Il mio animale preferito è il mammut.", good: ["mammut", "bradipo", "smilodonte", "metalupo", "lupo", "gatto", "cane", "tigre", "leone", "orso", "volpe", "cavallo", "elefante", "gigante", "mucca", "maiale", "uccello", "pesce", "giraffa", "coniglio", "scimmia", "delfino", "balena", "tartaruga", "pinguino"], also: ["Mi piace il mammut", "Preferisco il mammut"], re: f => f.includes("mammut") ? "Anche il mio! Che zanne!" : f.includes("bradipo") ? "Ti capisco. Dorme tanto!" : "Bella scelta!" })
], last: () => `${LAST("you look back at a big museum with columns and banners. A bronze mammoth stands next to it.", `${SKY("#7fb6dc", "#e8f1ec", 52, 46)}${CLOUD(150, 34, .8)}${CLOUD(330, 48, 1)}<path d="M0 172q70-26 150-10t250-14v122H0z" fill="#a9c394"/><path d="M0 184h400v86H0z" fill="#8fb27c"/>${CYPRESS(34, 196, .95)}${CYPRESS(62, 190, .75)}${TREE(372, 188, .9)}
  <path d="M84 84h232v98H84z" fill="#eadcc0"/><path d="M266 84h50v98h-50z" fill="#d3c19c"/><path d="M84 92h232v12H84z" fill="#b8a47c" opacity=".55"/><path d="M66 82L200 22l134 60z" fill="#cbb78e"/><path d="M200 22l134 60h-52z" fill="#b39d72"/><path d="M96 76L200 32l104 44z" fill="#f3e8d0"/><circle cx="200" cy="60" r="10" fill="#cbb78e"/><path d="M191 62q4-8 9-3 5-5 9 3-4 4-9 2-5 2-9-2z" fill="#8f7a52"/><path d="M62 80h276v8H62z" fill="#e2d2ae"/><path d="M62 86h276v3H62z" fill="#a8936a"/>
  ${[98, 134, 242, 278].map(x => `<path d="M${x} 94h22v82h-22z" fill="#fffaf0"/><path d="M${x + 14} 94h8v82h-8z" fill="#d6c7a8"/><path d="M${x + 5} 96v78M${x + 10} 96v78" stroke="#e0d3b8" stroke-width="1.500"/><path d="M${x - 3} 90h28v6h-28zM${x - 3} 174h28v7h-28z" fill="#e2d2ae"/>`).join("")}
  <path d="M123 104h9v44l-4.500-5-4.500 5zM267 104h9v44l-4.500-5-4.500 5z" fill="#b5402a"/><path d="M172 182v-58q28-28 56 0v58z" fill="#5a3420"/><path d="M176 182v-56q24-23 48 0v56z" fill="#e9b45c"/><path d="M176 126q24-23 48 0v8h-48z" fill="#8fc0dc"/><path d="M200 114v68M176 134h48" stroke="#5a3420" stroke-width="3"/>
  <path d="M70 180h260v7H70zM60 187h280v7H60zM50 194h300v7H50z" fill="#e2d2ae"/><path d="M70 185h260v2H70zM60 192h280v2H60zM50 199h300v2H50z" fill="#a8936a"/><path d="M158 201h84l66 69H92z" fill="#eadcc0"/><path d="M242 201l66 69h-40l-44-69z" fill="#cdbb94"/><g stroke="#c4b18a" stroke-width="1.300"><path d="M146 213h108M130 230h140M110 250h180"/></g>
  ${SHADOW(334, 218, 42)}<path d="M300 206h68v12h-68z" fill="#a89a80"/><path d="M300 206h68v4h-68z" fill="#cbbfa6"/><g transform="translate(290 146)">${MAMMOTH("#8a5a3c", 0).replace("<svg ", '<svg width="88" height="66" ')}</g>${GRASS([[24, 226], [58, 250], [92, 220], [330, 250], [372, 234], [350, 264]])}${WALKER(200, 258, 1)}`)}${PARA("Esci dal museo. Ciao, giganti!", "You leave the museum. Bye, giants!")}`,
  end: { can: "find your way in a museum", p: ["Scusi, dov'è la sala dell'era glaciale?", "È vicino ai lupi!"] } };
}
