/* LinguaLecta: all small drawings, for lessons, scenes and Practise (lessons/shared/ll-pics.js). Nothing here knows about exercises.
   LLPics.ING.latte      a drawing of 80 x 60. New one: one line in ING. A function (CAT, WOLF, SPECS, FACE, GIRL, CLOCK) gives the same thing in another colour or shape
   LLPics.PEOPLE.nonna   the people of the scenes · av("nonna") = the head in a circle · PERSON({ hair, long, specs, hat, beard }) = a person made of parts
   LLPics.WORDS["il latte"]   which drawing belongs to which word: this is what the picture exercises choose from · near("il latte") = the others, the same kind first
   LLPics.card({ who:"nonna", pics:["tazza", "libro"] })   a small picture of a situation, for "Which picture fits?" and "Put the pictures in order"
   Draw what you mean and nothing else: two drawings that look alike make an exercise unfair. */
(function(){
"use strict";
const FOX = (document.currentScript && document.currentScript.src || "").replace(/lessons\/shared\/.*$/, "") + "images/48a74b311806.svg";
const ING={"farina": "<svg viewBox=\"0 0 80 60\"><path d=\"M24 14 Q40 8 56 14 L60 52 Q40 58 20 52Z\" fill=\"#efe6d2\" stroke=\"#c9b892\" stroke-width=\"1.4\"/><path d=\"M24 14 Q32 20 40 14 Q48 20 56 14\" fill=\"none\" stroke=\"#c9b892\" stroke-width=\"1.4\"/><path d=\"M30 30 h20 M30 36 h20\" stroke=\"#b8a37a\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M14 54 Q20 46 28 54Z\" fill=\"#fff\" stroke=\"#e0d6c2\"/></svg>", "acqua": "<svg viewBox=\"0 0 80 60\"><path d=\"M26 10 H54 L50 54 H30Z\" fill=\"#dcefff\" stroke=\"#9ec3e0\" stroke-width=\"1.4\"/><path d=\"M28 26 H52 L50 52 H30Z\" fill=\"#8cc4ec\" opacity=\".8\"/><path d=\"M33 30 v16\" stroke=\"#fff\" stroke-width=\"2.4\" opacity=\".7\" stroke-linecap=\"round\"/></svg>", "sale": "<svg viewBox=\"0 0 80 60\"><path d=\"M30 16 Q40 8 50 16 V20 H30Z\" fill=\"#b9c2c9\"/><rect x=\"28\" y=\"20\" width=\"24\" height=\"34\" rx=\"6\" fill=\"#f6f8fa\" stroke=\"#c9d3dc\" stroke-width=\"1.4\"/><g fill=\"#9aa6b0\"><circle cx=\"36\" cy=\"14\" r=\"1.1\"/><circle cx=\"40\" cy=\"12.6\" r=\"1.1\"/><circle cx=\"44\" cy=\"14\" r=\"1.1\"/></g><path d=\"M33 26 v20\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><g fill=\"#fff\" stroke=\"#d6dde3\" stroke-width=\".8\"><rect x=\"58\" y=\"44\" width=\"4\" height=\"4\"/><rect x=\"63\" y=\"48\" width=\"3.4\" height=\"3.4\"/><rect x=\"56\" y=\"50\" width=\"3\" height=\"3\"/></g></svg>", "lievito": "<svg viewBox=\"0 0 80 60\"><path d=\"M22 26 L46 18 L62 26 L38 34Z\" fill=\"#f3e2b8\"/><path d=\"M22 26 L38 34 V50 L22 42Z\" fill=\"#d9bf86\"/><path d=\"M38 34 L62 26 V42 L38 50Z\" fill=\"#e8d29e\"/><g fill=\"#c9ab6c\" opacity=\".7\"><circle cx=\"30\" cy=\"38\" r=\"1.3\"/><circle cx=\"48\" cy=\"40\" r=\"1.2\"/><circle cx=\"54\" cy=\"34\" r=\"1.1\"/><circle cx=\"42\" cy=\"26\" r=\"1.2\"/></g></svg>", "uova": "<svg viewBox=\"0 0 80 60\"><ellipse cx=\"30\" cy=\"34\" rx=\"14\" ry=\"18\" fill=\"#f6ead8\" stroke=\"#d6c3a6\" stroke-width=\"1.4\"/><ellipse cx=\"52\" cy=\"36\" rx=\"13\" ry=\"16\" fill=\"#efdcc0\" stroke=\"#d1b58f\" stroke-width=\"1.4\"/><path d=\"M24 24 Q27 20 31 20\" stroke=\"#fff\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "burro": "<svg viewBox=\"0 0 80 60\"><path d=\"M14 34 L44 24 L68 32 L38 42Z\" fill=\"#fff1a8\"/><path d=\"M14 34 L38 42 V52 L14 44Z\" fill=\"#f1d36a\"/><path d=\"M38 42 L68 32 V42 L38 52Z\" fill=\"#f7e28a\"/><path d=\"M8 48 H72\" stroke=\"#c9d3dc\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "latte": "<svg viewBox=\"0 0 80 60\"><path d=\"M32 6 H48 V14 L54 22 V54 H26 V22 L32 14Z\" fill=\"#fff\" stroke=\"#c9d3dc\" stroke-width=\"1.4\"/><rect x=\"31\" y=\"4\" width=\"18\" height=\"5\" rx=\"1.5\" fill=\"#3f7fa3\"/><rect x=\"26\" y=\"30\" width=\"28\" height=\"12\" fill=\"#cfe4f3\"/><path d=\"M30 26 v24\" stroke=\"#eef3f7\" stroke-width=\"2.4\"/></svg>", "zucchero": "<svg viewBox=\"0 0 80 60\"><g stroke=\"#d6dde3\" stroke-width=\"1.2\"><path d=\"M16 34 L30 28 L42 34 L28 40Z\" fill=\"#fff\"/><path d=\"M16 34 L28 40 V52 L16 46Z\" fill=\"#eef2f5\"/><path d=\"M28 40 L42 34 V46 L28 52Z\" fill=\"#f7f9fb\"/><path d=\"M38 22 L52 16 L64 22 L50 28Z\" fill=\"#fff\"/><path d=\"M38 22 L50 28 V40 L38 34Z\" fill=\"#eef2f5\"/><path d=\"M50 28 L64 22 V34 L50 40Z\" fill=\"#f7f9fb\"/></g></svg>"};;
const svg = d => `<svg viewBox="0 0 80 60">${d}</svg>`;
/* animals */
const CAT = (c, long, bow) => svg(`${long ? `<path d="M55 47q17 2 14-14-1-8 4-11" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` : `<path d="M54 47q7 0 8-6" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`}<path d="M25 53q-3-24 15-26 18 2 17 26z" fill="${c}"/><path d="M24 10l7 5h14l7-5v16q-2 11-14 11T24 26z" fill="${c}"/><path d="M33 53v-9M46 53v-9" stroke="#00000033" stroke-width="2"/><circle cx="32" cy="22" r="2.300" fill="#f4e27a"/><circle cx="44" cy="22" r="2.300" fill="#f4e27a"/><circle cx="32" cy="22" r="1.100" fill="#1d1612"/><circle cx="44" cy="22" r="1.100" fill="#1d1612"/><path d="M36.500 26h3l-1.500 2z" fill="#d98a86"/><path d="M22 27l8 .5M54 27l-8 .5" stroke="#00000055" stroke-width=".8"/>${bow ? `<path d="M27 35q11 5 22 0v4q-11 5-22 0z" fill="${bow}"/><circle cx="38" cy="40" r="2.600" fill="${bow}"/>` : ""}`);
const WOLF = (c, long, big = 1) => svg(`<g transform="translate(${40 - 40 * big} ${54 - 54 * big}) scale(${big})">${long ? `<path d="M18 30Q4 32 5 48q8-1 15-10z" fill="${c}"/>` : `<path d="M19 28q-8 0-9 6 6 2 11-1z" fill="${c}"/>`}<path d="M17 27q14-6 32-3l8 4-3 12-34 1q-5-6-3-14z" fill="${c}"/><path d="M20 36l-2 18h5l4-15zM27 38l1 16h5l1-16zM43 37l-1 17h5l3-16zM49 34l3 20h5l-1-22z" fill="${c}"/><path d="M46 27L49 8l5 6 4-6 3 9 13 6-2 6-12 3-7 8z" fill="${c}"/><path d="M66 20l8 3-2 6-9 1z" fill="#fff" opacity=".45"/><circle cx="62" cy="18" r="1.500" fill="#2a1c14"/><circle cx="73.500" cy="23" r="1.900" fill="#2a1c14"/></g>`);
const MAMMOTH = (c, hat, big = 1) => svg(`<g transform="translate(${40 - 40 * big} ${55 - 55 * big}) scale(${big})"><path d="M10 34q0-16 20-18 6-9 17-6 15 3 15 19-1 10-7 12l1 14H46v-9H27v9H16l-1-10q-5-4-5-11z" fill="${c}"/><path d="M58 27q9 4 7 17-1 6 5 6" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M53 36q3 12 13 10 5-2 5-8" fill="none" stroke="#f5ecd8" stroke-width="3.500" stroke-linecap="round"/><circle cx="54" cy="24" r="1.800" fill="#1d1612"/><path d="M42 21q-7 4-3 14 7 0 8-8z" fill="#00000026"/><path d="M14 40l3 5 3-5 3 5 3-5 3 5 3-5 3 5 3-5" fill="none" stroke="#00000026" stroke-width="2"/>${hat ? `<path d="M41 13q6-14 16-3l1 5q-9 4-17 1z" fill="${hat}"/><circle cx="50" cy="4" r="3" fill="#fff"/><path d="M39 14q10 5 20 2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` : ""}</g>`);
const SPECS = (c, round) => svg(`${round ? '<circle cx="24" cy="32" r="13"/><circle cx="56" cy="32" r="13"/>' : '<rect x="10" y="21" width="27" height="21" rx="3"/><rect x="43" y="21" width="27" height="21" rx="3"/>'}<path d="M37 30q3-4 6 0M11 28L4 22M69 28l7-6"/>`).replace("<svg ", `<svg fill="#dcebf2" stroke="${c}" stroke-width="4.500" stroke-linecap="round" `);
/* a face: hair colour, long hair, clothes, glasses */
const FACE = (h, long, c, specs) => svg(`${long ? `<path d="M22 50q-4-42 18-42t18 42z" fill="${h}"/>` : ""}<path d="M16 60q1-16 24-16t24 16z" fill="${c}"/><path d="M35 36h10v9q-5 4-10 0z" fill="#d79f77"/><ellipse cx="40" cy="27" rx="12.500" ry="14" fill="#e6b48c"/><path d="M27 26q-1-17 13-17t13 17q-3-8-9-9.500-9 2-17 9.500z" fill="${h}"/><circle cx="35" cy="28" r="1.500" fill="#2a1c14"/><circle cx="45" cy="28" r="1.500" fill="#2a1c14"/><path d="M36 34q4 3 8 0" fill="none" stroke="#8c4a35" stroke-width="1.600" stroke-linecap="round"/>${specs ? '<g fill="none" stroke="#2b2622" stroke-width="1.700"><circle cx="35" cy="28" r="4.500"/><circle cx="45" cy="28" r="4.500"/></g>' : ""}`);
/* a girl: hat, dress, with a ball */
const GIRL = (hat, c, ball) => svg(`<path d="M33 40l-1 15h5l1-15zM43 40l1 15h-5l-1-15z" fill="#d79f77"/><path d="M31 27h18l5 18H26z" fill="${c}"/><path d="M32 29l-8 9M48 29l8 9" stroke="#e6b48c" stroke-width="4" stroke-linecap="round"/><path d="M30 22q-2-16 10-16t10 16z" fill="#6a4325"/><circle cx="40" cy="17" r="8.500" fill="#e6b48c"/><path d="M29 13q11-7 22 0-1-10-11-10T29 13z" fill="${hat}"/><path d="M27 13.500q13-6 26 0" stroke="${hat}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="37" cy="18" r="1.200" fill="#2a1c14"/><circle cx="43" cy="18" r="1.200" fill="#2a1c14"/><path d="M37.500 21.500q2.500 2 5 0" stroke="#8c4a35" stroke-width="1.300" fill="none"/>${ball ? '<circle cx="62" cy="47" r="8" fill="#d9442b"/><path d="M55 44q7 4 14 0" stroke="#fff" stroke-width="2" fill="none"/>' : ""}`);
Object.assign(ING, {
  maiale: svg('<path d="M12 33q0-15 24-15 18 0 22 9l8 1v9l-7 2q-3 6-8 7v9h-7v-7H28v7h-7v-8q-9-4-9-14z" fill="#efa7a5"/><path d="M50 20l7-6 2 9z" fill="#dd8a89"/><rect x="62" y="28" width="6" height="9" rx="3" fill="#dd8a89"/><circle cx="56" cy="27" r="1.600" fill="#2a1c14"/><path d="M12 30q-7-1-6-6 4-1 4 3" fill="none" stroke="#dd8a89" stroke-width="2.500" stroke-linecap="round"/>'),
  galline: svg('<g id=""><path d="M8 36q-3-13 4-16 4 9 12 8 3-13 10-12 5 1 5 6-1 21-15 23-13 1-16-9z" fill="#fff" stroke="#d8cbb5" stroke-width="1.300"/><path d="M30 16q1-6 4-3 3-3 4 2l-2 3z" fill="#d9442b"/><path d="M39 21l5 2-5 2z" fill="#f2b33d"/><circle cx="35" cy="21" r="1.300" fill="#2a1c14"/><path d="M20 45v8M26 45v8" stroke="#f2b33d" stroke-width="2.200"/></g><g transform="translate(35 4)"><path d="M8 36q-3-13 4-16 4 9 12 8 3-13 10-12 5 1 5 6-1 21-15 23-13 1-16-9z" fill="#c98f55"/><path d="M30 16q1-6 4-3 3-3 4 2l-2 3z" fill="#d9442b"/><path d="M39 21l5 2-5 2z" fill="#f2b33d"/><circle cx="35" cy="21" r="1.300" fill="#2a1c14"/><path d="M20 45v7M26 45v7" stroke="#f2b33d" stroke-width="2.200"/></g>'.replace(' id=""', "")),
  cane: svg('<path d="M15 27q-7-3-8-12" fill="none" stroke="#a56a3a" stroke-width="5" stroke-linecap="round"/><path d="M14 26h32l6 4-2 11H17q-4-7-3-15z" fill="#b87a45"/><path d="M17 38v16h6V40zM42 38v16h6V38z" fill="#a56a3a"/><path d="M44 12q12-5 17 3l11 5q1 7-6 8H52l-4 6-6-6z" fill="#b87a45"/><path d="M45 12q-7 2-5 15 7 1 8-10z" fill="#7d4c26"/><circle cx="58" cy="17" r="1.700" fill="#2a1c14"/><circle cx="71.500" cy="20.500" r="2.300" fill="#2a1c14"/><path d="M45 30l8 2" stroke="#d9442b" stroke-width="3.500" stroke-linecap="round"/>'),
  mucca: svg('<path d="M10 22h40l6 5-3 14H13q-5-9-3-19z" fill="#fff" stroke="#cfc4b2" stroke-width="1.300"/><path d="M18 23q10-2 11 5t-9 6-2-11zM38 28q9-2 9 5t-9 5 0-10z" fill="#3a302a"/><path d="M14 40v14h6V41zM43 40v14h6V40z" fill="#fff" stroke="#cfc4b2" stroke-width="1.300"/><path d="M29 41h9v4q-4 3-9 0z" fill="#efa7a5"/><path d="M50 14h15l3 13q-3 7-9 7-7 0-9-9z" fill="#3a302a"/><path d="M55 24h12l1 5q-3 5-8 5-5-1-5-6z" fill="#efb9b0"/><path d="M50 14q-4-1-4-6M64 14q4-1 4-6" fill="none" stroke="#e6d9ba" stroke-width="3" stroke-linecap="round"/><circle cx="56" cy="20" r="1.500" fill="#fff"/><circle cx="63" cy="20" r="1.500" fill="#fff"/>'),
  cavallo: svg('<path d="M12 27Q4 32 7 46" fill="none" stroke="#4a2c1d" stroke-width="5" stroke-linecap="round"/><path d="M12 25q16-3 32 0L53 8q10 0 12 6l8 9-4 5-10-2-4 14-9 3H16q-6-9-4-18z" fill="#8a5530"/><path d="M15 40v15h5V41zM24 41v14h5V41zM42 41v14h5V41zM49 40v15h5V37z" fill="#7a4827"/><path d="M42 26Q46 9 55 6l3 3q-8 5-11 18z" fill="#4a2c1d"/><path d="M57 9l2-6 4 6z" fill="#8a5530"/><circle cx="62" cy="15" r="1.600" fill="#1d1612"/>'),
  gatto: CAT("#8d8a86", 1, ""),
  /* food */
  pepe: svg('<path d="M31 24h18l5 30H26z" fill="#8a5530"/><path d="M33 17h14l3 9H30z" fill="#6b4327"/><circle cx="40" cy="12" r="5" fill="#6b4327"/><path d="M29 42h22" stroke="#6b4327" stroke-width="2.500"/><g fill="#2b2622"><circle cx="64" cy="51" r="2.200"/><circle cx="70" cy="46" r="1.800"/><circle cx="71" cy="54" r="1.800"/></g>'),
  farfalle: svg('<g fill="#edc873" stroke="#c99a3e" stroke-width="1.300"><path d="M6 14l15 7 15-7v20l-15-7-15 7z"/><path d="M42 26l16 7 16-7v21l-16-8-16 8z"/></g><path d="M18 19v10M24 19v10M55 31v11M61 31v11" stroke="#c99a3e" stroke-width="1.500"/>'),
  penne: svg('<g fill="#edc873" stroke="#c99a3e" stroke-width="1.300"><path d="M8 17l37-8 4 9-39 9z"/><path d="M28 34l38-9 5 9-39 10z"/><path d="M8 47l33-6 4 7-36 7z"/></g><path d="M14 19l31-7M34 36l33-8M14 50l28-5" stroke="#c99a3e" stroke-width="1.200"/>'),
  spaghetti: svg('<g stroke="#e3b85c" stroke-width="2.200" stroke-linecap="round"><path d="M18 8l8 45M23 7l6 46M28 6l4 48M33 6l2 48M38 6v48M43 6l-1 48M48 6l-4 48M53 7l-6 46M58 8l-8 45"/></g><path d="M23 28q16 6 31 0v7q-15 6-31 0z" fill="#c4412f"/>'),
  stelline: svg('<g fill="#edc873" stroke="#c99a3e" stroke-width="1.200">' + [[16, 16], [40, 13], [63, 18], [27, 33], [52, 35], [15, 47], [40, 49], [66, 46]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0-8l2.200 5.200 5.600.500-4.300 3.700 1.400 5.600L0 4l-4.900 3 1.400-5.600-4.300-3.700 5.600-.500z"/>`).join("") + "</g>"),
  orecchiette: svg('<g fill="#edc873" stroke="#c99a3e" stroke-width="1.300">' + [[20, 18], [45, 15], [64, 28], [30, 38], [54, 45], [12, 42]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9"/><path d="M${x - 6} ${y - 1}q6-7 12 0-6 7-12 0z" fill="#d9ab4f"/>`).join("") + "</g>"),
  conchiglie: svg('<g fill="#edc873" stroke="#c99a3e" stroke-width="1.300">' + [[21, 20], [54, 17], [36, 42], [64, 43]].map(([x, y]) => `<path d="M${x - 14} ${y}q14-18 28 0-14 16-28 0z"/><path d="M${x - 10} ${y}q10 5 20 0M${x - 5} ${y - 7}v5M${x} ${y - 9}v7M${x + 5} ${y - 7}v5" fill="none"/>`).join("") + "</g>"),
  formaggio: svg('<path d="M8 38L52 14q18 5 20 20v14H8z" fill="#f2c14e"/><path d="M8 38h64v12H8z" fill="#e0a932"/><g fill="#c98d1e"><circle cx="30" cy="44" r="3.500"/><circle cx="52" cy="45" r="2.500"/><circle cx="50" cy="27" r="3.500"/><circle cx="37" cy="32" r="2.500"/></g>'),
  pecorino: svg('<path d="M10 26q30-13 60 0v20q-30 13-60 0z" fill="#3a302a"/><ellipse cx="40" cy="26" rx="30" ry="9" fill="#f6edd2"/><path d="M40 26L62 20q8 3 8 6v20l-14 5z" fill="#f6edd2"/><path d="M40 26l16 7v18" fill="none" stroke="#d8c9a0" stroke-width="1.500"/>'),
  guanciale: svg('<path d="M10 40Q12 14 38 13q28 0 32 18-2 18-30 18-28 2-30-9z" fill="#c9604f"/><path d="M14 38q4-18 25-19 22 0 26 12-6 12-26 12-22 2-25-5z" fill="#f7e3d6"/><path d="M22 36q8-10 19-10 13 0 17 6-6 6-18 6-14 1-18-2z" fill="#d98274"/><g fill="#3a302a"><circle cx="16" cy="30" r="1"/><circle cx="30" cy="17" r="1"/><circle cx="50" cy="16" r="1"/><circle cx="66" cy="34" r="1"/><circle cx="24" cy="45" r="1"/></g>'),
  panna: svg('<path d="M27 16h26v37H27z" fill="#fff" stroke="#cdbfa8" stroke-width="1.400"/><path d="M27 16l6-10h14l6 10z" fill="#5b8fb8"/><rect x="27" y="27" width="26" height="15" fill="#5b8fb8"/><path d="M33 37q0-6 7-7 7 1 7 7z" fill="#fff"/>'),
  yogurt: svg('<path d="M24 20h32l-4 34H28z" fill="#fff" stroke="#cdbfa8" stroke-width="1.400"/><path d="M26 30h28l-2 14H28z" fill="#8fc3dd"/><ellipse cx="40" cy="20" rx="17" ry="4.500" fill="#f4efe4" stroke="#cdbfa8" stroke-width="1.400"/><circle cx="40" cy="37" r="4" fill="#4a5fa5"/><circle cx="46" cy="39" r="3" fill="#4a5fa5"/><path d="M44 19L62 5" stroke="#a9a298" stroke-width="3" stroke-linecap="round"/>'),
  portafoglio: svg('<path d="M20 13l34-5q4-.500 4.500 3l1 8H20z" fill="#a9c79a" stroke="#7fa370" stroke-width="1.300"/><rect x="10" y="17" width="60" height="37" rx="6" fill="#8a4f2b"/><rect x="10" y="17" width="60" height="9" rx="4.500" fill="#a2623a"/><path d="M15 49h46" stroke="#c08a5c" stroke-width="1.500" stroke-dasharray="3 3"/><path d="M52 29h20v14H52q-7 0-7-7t7-7z" fill="#6f3d20"/><circle cx="54" cy="36" r="2.800" fill="#e8c25a"/>'),
  caffe: svg('<path d="M25 14h30v38H25z" fill="#6b3f22"/><path d="M25 14l3-7h24l3 7z" fill="#8a5530"/><rect x="29" y="24" width="22" height="17" rx="2" fill="#f3e6d0"/><path d="M36 37q-4-8 5-9 8 1 4 8-4 5-9 1zM36 37q3-6 9-7" fill="#6b3f22" stroke="#f3e6d0" stroke-width="1"/>'),
  moka: svg('<path d="M28 34h24l5 19H23z" fill="#9aa0a6"/><path d="M30 12h20l3 20H27z" fill="#b7bcc1"/><path d="M27 32h26v4H27z" fill="#7b8086"/><path d="M30 13l-7-3 4 9z" fill="#9aa0a6"/><path d="M52 14l12 2-3 15" fill="none" stroke="#2b2622" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 12q9-7 18 0z" fill="#9aa0a6"/><circle cx="40" cy="7" r="2.500" fill="#2b2622"/>'),
  tazza: svg('<ellipse cx="38" cy="51" rx="26" ry="5" fill="#e9dfcd"/><path d="M19 22h38q0 26-19 27-19-1-19-27z" fill="#fff" stroke="#cdbfa8" stroke-width="1.400"/><path d="M56 26q12-1 9 9-3 6-11 5" fill="none" stroke="#cdbfa8" stroke-width="4"/><ellipse cx="38" cy="23" rx="17" ry="4" fill="#5a3420"/>'),
  zuppa: svg('<path d="M12 28h56q-2 25-28 25T12 28z" fill="#b5663f"/><ellipse cx="40" cy="28" rx="28" ry="7" fill="#d9944f"/><g fill="#8a5a2c"><circle cx="30" cy="28" r="2"/><circle cx="40" cy="30" r="2"/><circle cx="49" cy="27" r="2"/><circle cx="37" cy="25" r="2"/></g><path d="M32 17q-4-5 0-9M46 17q-4-5 0-9" fill="none" stroke="#c9bfae" stroke-width="2.500" stroke-linecap="round"/>'),
  pane: svg('<ellipse cx="40" cy="36" rx="30" ry="18" fill="#a8672e"/><ellipse cx="40" cy="32" rx="29" ry="16" fill="#d39a54"/><path d="M40 16v32M12 32h56M20 21l40 22M60 21L20 43" stroke="#a8672e" stroke-width="2.200"/>'),
  vino: svg('<path d="M27 8h26q3 24-13 25T27 8z" fill="#f4efe8" stroke="#cdbfa8" stroke-width="1.300"/><path d="M27.500 17h25q0 15-12.500 16-12.500-1-12.500-16z" fill="#8c2335"/><path d="M40 33v17M29 52h22" stroke="#cdbfa8" stroke-width="3" stroke-linecap="round"/>'),
  pizza: svg('<ellipse cx="40" cy="33" rx="31" ry="20" fill="#dc9f55"/><ellipse cx="40" cy="32" rx="25" ry="15" fill="#d9442b"/><g fill="#fff6e4"><ellipse cx="30" cy="28" rx="5" ry="3.500"/><ellipse cx="49" cy="27" rx="5" ry="3.500"/><ellipse cx="42" cy="38" rx="5" ry="3.500"/></g><path d="M36 30q4-6 8 0-4 5-8 0z" fill="#3c8a45"/>'),
  gelato: svg('<path d="M28 28h24L40 57z" fill="#d9a35c"/><path d="M32 33l12 12M48 33L36 45" stroke="#b77f3c" stroke-width="1.500"/><circle cx="33" cy="23" r="9" fill="#f4b6c0"/><circle cx="47" cy="23" r="9" fill="#f6ecd4"/><circle cx="40" cy="13" r="9" fill="#8a5530"/>'),
  panino: svg('<path d="M10 28q2-16 30-16t30 16z" fill="#d39a54"/><path d="M9 31q8 6 15 0 8 6 16 0 8 6 16 0 8 6 15 0v5H9z" fill="#5ea24d"/><path d="M10 35h60v5H10z" fill="#d9442b"/><path d="M10 40h60q0 11-9 11H19q-9 0-9-11z" fill="#c48743"/>'),
  /* things */
  cappello: svg('<ellipse cx="40" cy="42" rx="32" ry="8" fill="#d8b160"/><path d="M22 41q-1-25 18-25t18 25q-18 6-36 0z" fill="#e6c67d"/><path d="M22 36q18 6 36 0v5q-18 6-36 0z" fill="#b5532e"/>'),
  guanti: svg('<path d="M12 50V30q0-3 3-3V16q0-4 3.500-4t3.500 4v-3q0-4 3.500-4t3.500 4v3q0-3 3-3t3 3v17l4-5q3-2 5 1l-8 15v6z" fill="#b8453a"/><path d="M12 46h22v7H12z" fill="#8f3229"/><path d="M46 53V37l-4-8q1-4 5-1l3 4V20q0-3 3-3t3 3v-2q0-4 3-4t3 4v2q0-3 3-3t3 3v33z" fill="#c95a4e"/><path d="M46 48h22v6H46z" fill="#8f3229"/>'),
  ombrello: svg('<path d="M8 32Q12 8 40 7q28 1 32 25-8-6-16 0-8-6-16 0-8-6-16 0-8-6-16 0z" fill="#3a6ea8"/><path d="M40 7q-13 8-16 25M40 7q13 8 16 25" stroke="#2c5788" stroke-width="1.500" fill="none"/><path d="M40 5v44q0 6 6 5 3-1 3-4" fill="none" stroke="#5a3b26" stroke-width="3" stroke-linecap="round"/>'),
  libro: svg('<path d="M40 16Q26 8 9 13v36q17-5 31 3z" fill="#fffaf0" stroke="#c9b892" stroke-width="1.300"/><path d="M40 16q14-8 31-3v36q-17-5-31 3z" fill="#fffaf0" stroke="#c9b892" stroke-width="1.300"/><path d="M15 21q10-2 19 2M15 28q10-2 19 2M15 35q10-2 19 2M65 21q-10-2-19 2M65 28q-10-2-19 2M65 35q-10-2-19 2" stroke="#b9ab90" stroke-width="1.700" fill="none"/>'),
  valigia: svg('<path d="M31 17V9h18v8" fill="none" stroke="#5a3b26" stroke-width="4"/><rect x="12" y="17" width="56" height="35" rx="5" fill="#b5664a"/><path d="M24 17v35M56 17v35" stroke="#8a4833" stroke-width="4"/><rect x="36" y="30" width="8" height="7" rx="1.500" fill="#f2c14e"/>'),
  casco: svg('<path d="M12 40Q10 11 40 10q29 1 29 26l-1 6H35l-4 9H18q-6-3-6-11z" fill="#c8332b"/><path d="M36 26h33v11H40q-5-3-4-11z" fill="#2b3a45"/><path d="M41 29h20" stroke="#8fb3c7" stroke-width="2.500" stroke-linecap="round"/><path d="M16 30q3-13 17-15" stroke="#ef8a80" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  mappa: svg('<path d="M8 14l21-6 22 6 21-6v38l-21 6-22-6-21 6z" fill="#efe6cf" stroke="#c9b892" stroke-width="1.300"/><path d="M29 8v38M51 14v38" stroke="#c9b892" stroke-width="1.300"/><path d="M14 40q10-14 21-8t14-6 16-8" fill="none" stroke="#d9442b" stroke-width="2.500" stroke-dasharray="5 4"/><path d="M8 24l21-4v9L8 34zM51 34l21-6v10l-21 6z" fill="#a9cbd8"/><circle cx="65" cy="18" r="4" fill="#d9442b"/>'),
  chiavi: svg('<circle cx="24" cy="21" r="11" fill="none" stroke="#c99a3e" stroke-width="6"/><path d="M32 28l28 22M52 43l5-6M45 38l5-6" stroke="#c99a3e" stroke-width="6" stroke-linecap="round"/><path d="M27 31l6 23M32 48l7-2" stroke="#a9a298" stroke-width="5" stroke-linecap="round"/>'),
  scarpe: svg('<path d="M8 22h15q3 9 14 11 8 2 7 11H8z" fill="#7a4827"/><path d="M8 42h36v6H8z" fill="#f3ead8"/><path d="M36 30h15q3 8 14 10 8 2 7 11H36z" fill="#8f5a35"/><path d="M36 50h36v6H36z" fill="#f3ead8"/><path d="M52 34l5-3M56 38l5-3M24 26l5-3" stroke="#f3ead8" stroke-width="2"/>'),
  sandali: svg('<path d="M10 40q14-12 34-3 6 4 1 8-18 6-33 1-4-2-2-6z" fill="#b98048"/><path d="M20 39q6-16 14-3M13 37q3-9 8-9" fill="none" stroke="#7a4827" stroke-width="3.500"/><path d="M35 50q14-12 34-3 6 4 1 8-18 5-33 0-4-1-2-5z" fill="#a8703b"/><path d="M45 48q6-15 14-3M38 47q3-9 8-9" fill="none" stroke="#7a4827" stroke-width="3.500"/>'),
  forbici: svg('<path d="M30 34L62 8M30 26l32 26" stroke="#a9a298" stroke-width="5.500" stroke-linecap="round"/><circle cx="20" cy="42" r="8.500" fill="none" stroke="#c8442f" stroke-width="5"/><circle cx="20" cy="18" r="8.500" fill="none" stroke="#c8442f" stroke-width="5"/><circle cx="37" cy="30" r="2.500" fill="#5b5550"/>'),
  vestito: svg('<path d="M28 8l8 4h8l8-4 12 11-7 8-6-4v29H29V23l-6 4-7-8z" fill="#8fc3dd"/><path d="M36 12q4 5 8 0" fill="none" stroke="#5b8fb8" stroke-width="2"/><circle cx="40" cy="25" r="1.600" fill="#fff"/><circle cx="40" cy="33" r="1.600" fill="#fff"/><circle cx="40" cy="41" r="1.600" fill="#fff"/>'),
  palla: svg('<circle cx="40" cy="31" r="22" fill="#d9442b"/><path d="M20 23q20 12 40 0M20 41q20-9 40 0" stroke="#fff" stroke-width="4" fill="none"/>'),
  /* the body */
  testa: FACE("#6a4325", 0, "#8fb3c7", 0),
  gola: svg('<path d="M27 8q13 12 26 0v18q3 10 15 13v15H12V39q12-3 15-13z" fill="#e6b48c"/><path d="M27 8q13 14 26 0v7q-13 12-26 0z" fill="#d79f77"/><circle cx="40" cy="31" r="9" fill="#d9442b" opacity=".35"/><circle cx="40" cy="31" r="5" fill="#d9442b" opacity=".6"/>'),
  mano: svg('<path d="M27 54V40l-9-13q-1-5 4-4l7 8V13q0-4 3.500-4t3.500 4v-4q0-4 3.500-4t3.500 4v4q0-4 3.500-4t3.500 4v7q0-3 3-3t3 3v18q0 7-4 12v4z" fill="#e6b48c"/><path d="M36 13v15M43 13v15M50 16v13" stroke="#c98f66" stroke-width="1.500"/>'),
  piede: svg('<path d="M20 6h18v24q12 4 24 8 9 4 6 12H22q-7-6-2-18z" fill="#e6b48c"/><path d="M52 41v5M58 43v4M63 45v3" stroke="#c98f66" stroke-width="1.700"/>'),
  dente: svg('<path d="M22 14q9-8 18-1 9-7 18 1 6 9-1 20l-4 19q-5 3-6-4l-3-11q-4-4-7 0l-3 11q-2 7-7 4l-4-19q-8-11-1-20z" fill="#fffdf6" stroke="#cdbfa8" stroke-width="1.600"/>'),
  orecchio: svg('<path d="M28 34Q20 8 42 8q20 2 15 22-2 7-8 11-1 12-10 12-8-1-7-8z" fill="#e6b48c"/><path d="M35 28q-1-13 8-12 9 2 5 13-3 4-7 6-2 8-5 9" fill="none" stroke="#c98f66" stroke-width="2.600" stroke-linecap="round"/>')
});

/* ---------- people (drawn, flat) ---------- */
const PEOPLE = {
  cameriere: { n: "Il cameriere", to: "the waiter", s: "#e8b88f", h: "#2c211b", c: "#fff", x: '<path d="M33 63l7 4 7-4v9l-7-4-7 4z" fill="#2c211b"/><path d="M33.500 46q6.500-4 13 0-3 3-6.500 1.400-3.500 1.600-6.500-1.400z" fill="#2c211b"/>', v: [.82, .96] },
  venditore: { n: "Il venditore", to: "the seller", s: "#dca578", h: "#3b2a20", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#f1ebe0"/><path d="M29 60q11 9 22 0l-3 8q-8 4-16 0z" fill="#c4412f"/>', v: [.72, 1.02] },
  nonna: { n: "La nonna", to: "your grandmother", sub: "she", s: "#efc7a6", h: "#d6d2cd", c: "#a3477a", x: '<circle cx="40" cy="14" r="8" fill="#c9c4be"/><g fill="none" stroke="#6b4a2a" stroke-width="1.700"><circle cx="33.500" cy="39" r="5.400"/><circle cx="46.500" cy="39" r="5.400"/><path d="M38.900 39h2.200"/></g>', v: [1.18, .84] },
  giulia: { n: "Giulia", sub: "she", s: "#e9b994", h: "#5a3220", c: "#2f8060", long: 1, v: [1.2, .98] },
  anna: { n: "Anna", sub: "she", s: "#c98f66", h: "#241a17", c: "#d98a2b", long: 1, v: [1.28, .98] },
  luca: { n: "Luca", s: "#e3ae83", h: "#6a4325", c: "#3a6ea8", v: [.86, 1] },
  signora: { n: "Una signora", to: "the lady", sub: "she", s: "#efc7a6", h: "#8b8178", c: "#3f6b8f", long: 1, v: [1.05, .95] },
  nonno: { n: "Il nonno", to: "your grandfather", s: "#ecc3a0", h: "#d6d2cd", c: "#7a5a3a", x: '<path d="M33.500 46q6.500-4 13 0-3 3.500-6.500 1.800-3.500 1.700-6.500-1.800z" fill="#e2deda"/>', v: [.7, .86] },
  leo: { n: "Leo", s: "#e9b994", h: "#c98a3a", c: "#3f8a6a", x: '<g fill="#d08f66"><circle cx="30.500" cy="43" r=".9"/><circle cx="33" cy="44.500" r=".9"/><circle cx="47" cy="44.500" r=".9"/><circle cx="49.500" cy="43" r=".9"/></g>', v: [1.55, 1] },
  guida: { n: "La guida", to: "the guide", sub: "she", s: "#d9a27a", h: "#33241c", c: "#4f7a5a", long: 1, x: '<path d="M22 27q18-16 36 0l3 2H19z" fill="#d8b160"/><path d="M27 25q0-13 13-13t13 13z" fill="#e6c67d"/>', v: [1.12, .97] },
  commessa: { n: "La commessa", to: "the shop assistant", sub: "she", s: "#eabf9b", h: "#7a3f22", c: "#2f6a8f", long: 1, x: '<rect x="46" y="67" width="14" height="6" rx="1.500" fill="#fff"/>', v: [1.22, 1] },
  cassiera: { n: "La cassiera", to: "the woman at the desk", sub: "she", s: "#e3b48d", h: "#2c211b", c: "#7a4a6b", x: '<g fill="none" stroke="#2b2622" stroke-width="1.700"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [1.1, .98] },
  dottoressa: { n: "La dottoressa", to: "the doctor", sub: "she", s: "#c98f66", h: "#241a17", c: "#fff", long: 1, x: '<path d="M31 61q0 13 9 13t9-13" fill="none" stroke="#3a6ea8" stroke-width="2.500"/><circle cx="40" cy="75" r="3" fill="#8a9299"/>', v: [1.06, .94] },
  infermiere: { n: "L'infermiere", to: "the nurse", s: "#e3ae83", h: "#4a2c1d", c: "#7fb3c4", x: '<path d="M52 66v8M48 70h8" stroke="#fff" stroke-width="2.600"/>', v: [.92, 1] },
  farmacista: { n: "Il farmacista", to: "the pharmacist", s: "#efc7a6", h: "#8b8178", c: "#fff", x: '<path d="M52 65v9M47.500 69.500h9" stroke="#2f8060" stroke-width="3"/><g fill="none" stroke="#6b4a2a" stroke-width="1.500"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [.8, .94] },
  bibliotecaria: { n: "La bibliotecaria", to: "the librarian", sub: "she", s: "#e9b994", h: "#a5522d", c: "#6b7a4a", long: 1, x: '<g fill="none" stroke="#5a2f1e" stroke-width="1.700"><circle cx="33.500" cy="39" r="5"/><circle cx="46.500" cy="39" r="5"/><path d="M38.500 39h3"/></g>', v: [1.14, .9] },
  poliziotto: { n: "Il poliziotto", to: "the policeman", s: "#dca578", h: "#2c211b", c: "#2c4468", x: '<path d="M23 25q1-12 17-12t17 12z" fill="#2c4468"/><path d="M22 26q18-6 36 0l-2 4q-16-5-32 0z" fill="#1b2c46"/><circle cx="40" cy="19" r="2.600" fill="#f2c14e"/>', v: [.76, .98] },
  sarto: { n: "Il sarto", to: "the tailor", s: "#ecc3a0", h: "#8b8178", c: "#4a3a30", x: '<path d="M30 61q-3 9 0 18M50 61q3 9 0 18" fill="none" stroke="#f2c14e" stroke-width="3"/>', v: [.84, .92] },
  portiere: { n: "Il portiere", to: "the night porter", s: "#c98f66", h: "#1d1612", c: "#7a2433", x: '<path d="M33 63l7 4 7-4v8l-7-4-7 4z" fill="#f2c14e"/>', v: [.74, .92] },
  giornalista: { n: "La giornalista", to: "the journalist", sub: "she", s: "#e9b994", h: "#1f1a18", c: "#c4562a", long: 1, x: '<path d="M58 80V64" stroke="#3a3a3a" stroke-width="4"/><rect x="53.500" y="52" width="9" height="13" rx="4.500" fill="#3a3a3a"/>', v: [1.18, 1.03] },
  meccanico: { n: "Il meccanico", to: "the mechanic", s: "#dca578", h: "#3b2a20", c: "#3a5a7a", x: '<path d="M24 26q1-12 16-12t16 12z" fill="#c8332b"/><path d="M38 26h23q-1-5-9-5z" fill="#a3261f"/><path d="M29 41q3 12 11 12t11-12q-2 6-11 6t-11-6z" fill="#3b2a20" opacity=".35"/>', v: [.7, 1.02] },
  fornaio: { n: "Il fornaio", to: "the baker", s: "#efc7a6", h: "#6a4325", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#f1ebe0"/><path d="M34 47q6-3 12 0-3 3-6 1.500-3 1.500-6-1.500z" fill="#6a4325"/>', v: [.78, .97] },
  pizzaiolo: { n: "Il pizzaiolo", to: "the pizza maker", s: "#dca578", h: "#1f1a18", c: "#fff", x: '<path d="M24 27q-3-14 16-14t16 14z" fill="#fff" stroke="#ddd4c6"/><rect x="24" y="25" width="32" height="5" rx="2" fill="#c4412f"/><path d="M32.500 47q7.500-5 15 0-3 3.500-7.500 1.500-4.500 2-7.500-1.500z" fill="#1f1a18"/>', v: [.74, 1.02] },
  signore: { n: "Un signore", to: "the man", s: "#ecc3a0", h: "#8b8178", c: "#4b6b4a", x: '<path d="M33 63l7 4 7-4v8l-7-4-7 4z" fill="#8a2f2a"/><path d="M33.500 46q6.500-4 13 0-3 3-6.500 1.400-3.500 1.600-6.500-1.400z" fill="#8b8178"/>', v: [.72, .92] },
  volpe: { n: "La volpe", to: "the fox", fox: 1, v: [1.5, 1.04] },
  tu: { v: [1, .94] }
};
const av = k => { const p = PEOPLE[k];
  if (p.fox) return `<span class="av" style="background:#fff3df"><img src="${FOX}" alt="" style="padding:3px"></span>`;
  return `<span class="av"><svg viewBox="0 0 80 80" aria-hidden="true">${p.long ? `<path d="M22 66q-4-46 18-46t18 46z" fill="${p.h}"/>` : ""}<path d="M10 82q1-23 30-23t30 23z" fill="${p.c}"/><path d="M34 50h12v11q-6 5-12 0z" fill="${p.s}"/><ellipse cx="40" cy="38" rx="15" ry="17" fill="${p.s}"/><path d="M24.500 36q-1-18 15.500-18t15.500 18q-4-9-11-10.500-12 1-20 10.500z" fill="${p.h}"/><circle cx="33.500" cy="39" r="1.900" fill="#2a1c14"/><circle cx="46.500" cy="39" r="1.900" fill="#2a1c14"/><path d="M35 ${k === "cameriere" ? 50 : 47.5}q5 4 10 0" fill="none" stroke="#8c4a35" stroke-width="1.900" stroke-linecap="round"/>${p.x || ""}</svg></span>`; };


/* ---------- more things of every day (all in the 300 common words) ---------- */
const w2 = 'stroke-linecap="round" stroke-linejoin="round"';
Object.assign(ING, {
  letto: svg('<path d="M8 12v40M72 30v22" stroke="#7a4827" stroke-width="5" stroke-linecap="round"/><path d="M8 34h64v11H8z" fill="#a56a3a"/><path d="M10 26h60v11H10z" fill="#fffdf6" stroke="#d8cbb5"/><path d="M28 24h40q4 0 4 5v8H28z" fill="#5b8fb8"/><rect x="11" y="19" width="16" height="10" rx="4" fill="#fff" stroke="#cdbfa8"/>'),
  sedia: svg(`<path d="M27 6v48M51 34v20M27 34h24" fill="none" stroke="#a56a3a" stroke-width="5" ${w2}/><path d="M27 10h15v18H27z" fill="#c98f55"/><path d="M25 31h29v7H25z" fill="#c98f55"/>`),
  tavolo: svg('<path d="M16 24v30M64 24v30" stroke="#7a4827" stroke-width="6" stroke-linecap="round"/><path d="M6 18h68v9H6z" fill="#b87a45"/><path d="M6 18h68v3H6z" fill="#d39a54"/>'),
  porta: svg('<path d="M24 4h32v52H24z" fill="#8a5530"/><path d="M28 8h24v48H28z" fill="#b87a45"/><path d="M32 13h16v15H32zM32 33h16v17H32z" fill="#a56a3a"/><circle cx="48" cy="31" r="2.400" fill="#f2c14e"/>'),
  finestra: svg('<rect x="17" y="6" width="46" height="46" fill="#fffdf6" stroke="#b9a98f" stroke-width="2"/><path d="M21 10h17v17H21zM42 10h17v17H42zM21 31h17v17H21zM42 31h17v17H42z" fill="#a9d3ea"/><path d="M13 52h54v5H13z" fill="#d8cbb5"/><circle cx="52" cy="17" r="4" fill="#f2c14e"/>'),
  macchina: svg('<path d="M6 40q0-10 12-11l9-13q2-3 6-3h16q4 0 7 4l9 12q9 1 9 10v5H6z" fill="#d9442b"/><path d="M27 28l7-10h7v10zM45 18h5l8 10H45z" fill="#cfe6f2"/><circle cx="22" cy="44" r="8" fill="#2b2622"/><circle cx="58" cy="44" r="8" fill="#2b2622"/><circle cx="22" cy="44" r="3.500" fill="#cfc4b2"/><circle cx="58" cy="44" r="3.500" fill="#cfc4b2"/>'),
  treno: svg('<path d="M12 42V18q0-10 14-10h30q14 0 16 24v10z" fill="#2f8060"/><path d="M18 16h14v12H18zM36 16h12v12H36zM52 16h8q5 4 6 12H52z" fill="#dcebf2"/><path d="M12 33h60v4H12z" fill="#fff"/><circle cx="24" cy="46" r="5" fill="#2b2622"/><circle cx="42" cy="46" r="5" fill="#2b2622"/><circle cx="60" cy="46" r="5" fill="#2b2622"/><path d="M4 54h72" stroke="#8a8178" stroke-width="3"/>'),
  autobus: svg('<rect x="6" y="10" width="68" height="36" rx="6" fill="#e07a2f"/><path d="M12 16h12v12H12zM28 16h12v12H28zM44 16h12v12H44zM60 16h10v24H60z" fill="#dcebf2"/><path d="M6 33h54v3H6z" fill="#fff"/><circle cx="21" cy="47" r="7" fill="#2b2622"/><circle cx="56" cy="47" r="7" fill="#2b2622"/><circle cx="21" cy="47" r="3" fill="#cfc4b2"/><circle cx="56" cy="47" r="3" fill="#cfc4b2"/>'),
  aereo: svg('<path d="M6 34q-1-4 5-4h40q18 0 23 7-6 5-20 5H20Q9 42 6 34z" fill="#fff" stroke="#b9b0a4" stroke-width="1.400"/><path d="M9 31L4 14h7l13 16zM34 31L26 8h7l19 23zM34 39L24 56h7l20-17z" fill="#5b8fb8"/><path d="M30 35h26" stroke="#5b8fb8" stroke-width="2.500" stroke-dasharray="3 4"/><path d="M62 33l7 2.500-8 .5z" fill="#2b3a45"/>'),
  bicicletta: svg(`<g fill="none" ${w2}><circle cx="20" cy="42" r="13" stroke="#2b2622" stroke-width="3"/><circle cx="60" cy="42" r="13" stroke="#2b2622" stroke-width="3"/><path d="M20 42l11-20h22l-14 20zM39 42L30 18M60 42L51 14" stroke="#2f8060" stroke-width="3.500"/><path d="M25 17h10M45 13h8" stroke="#5a3b26" stroke-width="4"/></g>`),
  telefono: svg('<rect x="25" y="4" width="30" height="52" rx="6" fill="#2b2622"/><rect x="28" y="10" width="24" height="38" rx="1.500" fill="#a9d3ea"/><circle cx="40" cy="52" r="1.900" fill="#8a8178"/><path d="M33 17h14M33 23h9" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'),
  borsa: svg('<path d="M27 24q0-17 13-17t13 17" fill="none" stroke="#7a2433" stroke-width="4"/><path d="M16 23h48l5 27q0 5-6 5H17q-6 0-6-5z" fill="#a3344a"/><path d="M14 32h52" stroke="#7a2433" stroke-width="2"/><rect x="35" y="28" width="10" height="8" rx="2" fill="#f2c14e"/>'),
  bicchiere: svg('<path d="M25 7h30l-4 47H29z" fill="#eef6fb" stroke="#9ec3e0" stroke-width="2"/><path d="M29 14l3 33" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
  birra: svg('<path d="M20 17h32v36H20z" fill="#e8a92f"/><path d="M52 24h7q6 0 6 7v6q0 7-6 7h-7" fill="none" stroke="#cdbfa8" stroke-width="4"/><path d="M28 24v22M36 24v22M44 24v22" stroke="#fff" stroke-width="2.500" opacity=".5"/><path d="M17 18q-3-8 6-9 4-7 12-4 7-4 11 3 10 0 9 9-3 4-8 2-4 4-9 1-5 4-9 0-7 3-12-2z" fill="#fffdf6" stroke="#ddd0b8"/>'),
  lettera: svg('<rect x="9" y="13" width="62" height="38" rx="3" fill="#fffdf6" stroke="#b9a98f" stroke-width="2"/><path d="M10 15l30 22 30-22M10 50l21-19M70 50L49 31" fill="none" stroke="#b9a98f" stroke-width="2"/><circle cx="40" cy="36" r="5" fill="#d9442b"/>'),
  regalo: svg('<rect x="14" y="25" width="52" height="29" rx="2" fill="#7a5cae"/><path d="M10 17h60v10H10z" fill="#8f73c0"/><path d="M36 17h8v37h-8z" fill="#f2c14e"/><path d="M40 17Q22 16 24 7q8-6 16 10 8-16 16-10 2 9-16 10z" fill="none" stroke="#f2c14e" stroke-width="4"/>'),
  occhio: svg('<path d="M6 31Q22 11 40 11t34 20Q58 51 40 51T6 31z" fill="#fff" stroke="#8a6a52" stroke-width="2.500"/><circle cx="40" cy="31" r="14" fill="#5b8f5a"/><circle cx="40" cy="31" r="7" fill="#1d1612"/><circle cx="45" cy="26" r="3" fill="#fff"/>'),
  naso: svg('<path d="M36 6q-2 18-11 31-6 10 4 13 4 5 11 5t11-5q10-3 4-13Q46 24 44 6z" fill="#e6b48c"/><path d="M29 47q3-5 7-1M51 47q-3-5-7-1" fill="none" stroke="#a56a3a" stroke-width="3" stroke-linecap="round"/><path d="M42 12q0 14 5 24" stroke="#d79f77" stroke-width="2" fill="none"/>'),
  pesce: svg('<path d="M10 31q14-20 34-18 12 2 17 13l13-11v32L61 36q-6 12-18 13-19 1-33-18z" fill="#6ea3c4"/><path d="M36 14q7-10 14-6l-3 9z" fill="#4f86a8"/><circle cx="22" cy="27" r="2.600" fill="#1d1612"/><path d="M32 20q6 10 0 23" stroke="#4f86a8" stroke-width="2.500" fill="none"/><path d="M42 26q4 5 0 10M50 26q4 5 0 10" stroke="#4f86a8" stroke-width="2" fill="none"/>'),
  casa: svg('<path d="M14 28h52v28H14z" fill="#f6ead2" stroke="#d8cbb5"/><path d="M6 30L40 5l34 25-3 4L40 12 9 34z" fill="#b5532e"/><path d="M34 37h13v19H34z" fill="#7a4827"/><path d="M19 35h10v10H19zM52 35h10v10H52z" fill="#a9d3ea" stroke="#b9a98f"/>'),
  chiesa: svg('<path d="M16 30h32v26H16z" fill="#efe2c8"/><path d="M12 31l20-14 20 14z" fill="#b5532e"/><path d="M50 18h16v38H50z" fill="#e2d2b2"/><path d="M48 19l10-12 10 12z" fill="#b5532e"/><path d="M58 0v8M55 3h6" stroke="#5a3b26" stroke-width="2"/><path d="M27 56V44q0-6 5-6t5 6v12z" fill="#7a4827"/><path d="M55 31v-4q0-3 3-3t3 3v4z" fill="#7a4827"/>'),
  ponte: svg('<path d="M0 46h80v14H0z" fill="#8cc4ec"/><path d="M0 24q40-12 80 0v28H66q0-14-12-14T42 52h-4q0-14-12-14T14 52H0z" fill="#b9a98f"/><path d="M0 24q40-12 80 0v5Q40 17 0 29z" fill="#9c8b70"/>'),
  montagna: svg('<path d="M2 56L30 10l14 22 8-11 26 35z" fill="#7f8f86"/><path d="M30 10l9 14-6-2-4 5-5-3-3 1zM52 21l7 10-6-2-5 2-2-2z" fill="#fff"/>'),
  mare: svg('<path d="M0 6h80v54H0z" fill="#d9eef8"/><circle cx="60" cy="17" r="7" fill="#f2c14e"/><path d="M0 28q10-6 20 0t20 0 20 0 20 0v32H0z" fill="#5fa3cd"/><path d="M4 41q8-5 16 0t16 0M40 51q8-5 16 0t16 0" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>'),
  pianta: svg('<path d="M27 38h26l-4 19H31z" fill="#b5532e"/><path d="M40 38V20" stroke="#3f7a35" stroke-width="3"/><path d="M40 28Q20 30 17 10q21 0 23 18zM40 26Q58 26 63 7 44 6 40 26z" fill="#4b9a48"/>'),
  foglia: svg('<path d="M14 48Q8 14 64 8q2 46-36 44-8 0-14-4z" fill="#4b9a48"/><path d="M8 56q20-26 44-38M24 40l-2-14M34 31l1-13M31 42l15 2M42 27l14 1" stroke="#a5d39c" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  orso: svg('<circle cx="22" cy="15" r="8" fill="#6b4327"/><circle cx="58" cy="15" r="8" fill="#6b4327"/><circle cx="40" cy="32" r="24" fill="#7d5030"/><ellipse cx="40" cy="41" rx="12" ry="9" fill="#d9b48a"/><ellipse cx="40" cy="36" rx="4.500" ry="3.200" fill="#1d1612"/><path d="M40 39v4q-3 4-6 2M40 43q3 4 6 2" stroke="#1d1612" stroke-width="1.700" fill="none"/><circle cx="31" cy="27" r="2.300" fill="#1d1612"/><circle cx="49" cy="27" r="2.300" fill="#1d1612"/>'),
  biglietto: svg('<path d="M8 17h64v9q-6 4 0 9v9H8v-9q6-5 0-9z" fill="#f2c14e" stroke="#c99a3e" stroke-width="1.500"/><path d="M55 18v25" stroke="#c99a3e" stroke-width="2" stroke-dasharray="3 3"/><path d="M17 26h28M17 34h20" stroke="#8a5a2c" stroke-width="3" stroke-linecap="round"/>'),
  pomodori: svg('<g><circle cx="28" cy="35" r="18" fill="#d9442b"/><path d="M28 19l-8-3 5 7-3 6 6-4 6 4-3-6 5-7z" fill="#3f8a3c"/></g><g><circle cx="56" cy="40" r="15" fill="#c8332b"/><path d="M56 26l-7-3 5 7-3 5 5-3 5 3-3-5 5-7z" fill="#3f8a3c"/></g>'),
  limone: svg('<path d="M10 32q5-20 28-21 20 0 26 13l8 5-7 6q-8 16-27 16-22 0-28-19z" fill="#f4d43f"/><path d="M24 22q8-6 18-5" stroke="#fff6b8" stroke-width="3" stroke-linecap="round" fill="none"/>'),
  mela: svg('<path d="M40 19q-8-8-17-4-10 5-8 20 3 18 15 20 5 0 10-2 5 2 10 2 12-2 15-20 2-15-8-20-9-4-17 4z" fill="#c8332b"/><path d="M40 19q0-8 5-13" stroke="#5a3b26" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 12q7-9 15-4-6 9-15 4z" fill="#4b9a48"/>'),
  torta: svg('<path d="M10 34l44-18q14 4 16 16v20H10z" fill="#f6ead2"/><path d="M10 34l44-18q14 4 16 16z" fill="#8a5530"/><path d="M10 41h60v5H10z" fill="#d9442b"/><circle cx="52" cy="17" r="5" fill="#d9442b"/>'),
  sole: svg('<circle cx="40" cy="30" r="13" fill="#f2b33d"/><path d="M40 4v8M40 48v8M14 30h8M58 30h8M22 12l5 5M53 43l5 5M58 12l-5 5M27 43l-5 5" stroke="#f2b33d" stroke-width="4" stroke-linecap="round"/>'),
  pioggia: svg('<path d="M18 34q-10 0-10-9t11-10q4-11 17-10 11 1 14 10 14-1 14 10 0 9-11 9z" fill="#a9b6c0"/><path d="M22 41l-4 11M36 41l-4 11M50 41l-4 11" stroke="#4f8fd0" stroke-width="4" stroke-linecap="round"/>'),
  neve: svg('<path d="M18 30q-10 0-10-8t11-9q4-10 17-9 11 1 14 9 14-1 14 9 0 8-11 8z" fill="#c4ced6"/><g stroke="#5fa3cd" stroke-width="2.200" stroke-linecap="round"><path d="M22 38v12M17 41l10 6M27 41l-10 6M42 42v12M37 45l10 6M47 45l-10 6M60 37v12M55 40l10 6M65 40l-10 6"/></g>'),
  luna: svg('<rect width="80" height="60" rx="8" fill="#2c3a5c"/><path d="M48 10q-20 2-20 20t20 21q-29 6-33-18Q15 9 48 10z" fill="#f4e27a"/><g fill="#fff"><circle cx="58" cy="18" r="1.700"/><circle cx="66" cy="35" r="1.500"/><circle cx="54" cy="44" r="1.300"/></g>'),
  gattonero: CAT("#2b2622", 1, ""), gattobianco: CAT("#efe8dc", 1, ""), lupo: WOLF("#7c8288", 1),
  orologio: svg('<circle cx="40" cy="30" r="24" fill="#fffdf6" stroke="#5a3b26" stroke-width="4"/><path d="M40 14v16l11 7" fill="none" stroke="#2b2622" stroke-width="3.500" stroke-linecap="round"/><g fill="#5a3b26"><circle cx="40" cy="11" r="1.500"/><circle cx="59" cy="30" r="1.500"/><circle cx="40" cy="49" r="1.500"/><circle cx="21" cy="30" r="1.500"/></g>'),
  occhiali: SPECS("#2b2622", 1)
});
/* the hands of a clock: CLOCK(7, 30) */
const CLOCK = (h, m) => { const p = (a, r) => { const x = (a - 90) * Math.PI / 180; return `${(40 + r * Math.cos(x)).toFixed(1)} ${(30 + r * Math.sin(x)).toFixed(1)}`; };
  return svg(`<circle cx="40" cy="30" r="27" fill="#fffdf6" stroke="#5a3b26" stroke-width="3"/>${[...Array(12)].map((_, i) => `<circle cx="${p(i * 30, 22).split(" ")[0]}" cy="${p(i * 30, 22).split(" ")[1]}" r="${i % 3 ? 1 : 1.900}" fill="#5a3b26"/>`).join("")}<path d="M40 30L${p(h % 12 * 30 + m / 2, 12)}" stroke="#2b2622" stroke-width="4" stroke-linecap="round"/><path d="M40 30L${p(m * 6, 18)}" stroke="#2f6aa8" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="30" r="2.300" fill="#2b2622"/>`); };

/* ---------- a person made of parts: "Listen. Make this person." and "Who is it?" ----------
   o = { hair:"neri" | "grigi" | "biondi" | "rossi" | "castani", long, hat, specs, beard, c: colour of the clothes, skin } */
const HAIR = { neri:"#2c211b", grigi:"#b9b4ad", biondi:"#e0b65a", rossi:"#b5532e", castani:"#6a4325" };
const PERSON = o => { const h = HAIR[o.hair || "castani"], s = o.skin || "#e6b48c";
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${o.long ? `<path d="M22 66q-4-46 18-46t18 46z" fill="${h}"/>` : ""}<path d="M10 82q1-23 30-23t30 23z" fill="${o.c || "#3a6ea8"}"/><path d="M34 50h12v11q-6 5-12 0z" fill="${s}"/><ellipse cx="40" cy="38" rx="15" ry="17" fill="${s}"/><path d="M24.500 36q-1-18 15.500-18t15.500 18q-4-9-11-10.500-12 1-20 10.500z" fill="${h}"/><circle cx="33.500" cy="39" r="1.900" fill="#2a1c14"/><circle cx="46.500" cy="39" r="1.900" fill="#2a1c14"/>${o.beard ? `<path d="M26 41q1 17 14 17t14-17q-3 6-8 6-6-3-12 0-5 0-8-6z" fill="${h}"/><path d="M36 50q4 3 8 0" fill="none" stroke="#8c4a35" stroke-width="1.900" stroke-linecap="round"/>` : '<path d="M35 47.500q5 4 10 0" fill="none" stroke="#8c4a35" stroke-width="1.900" stroke-linecap="round"/>'}${o.specs ? '<g fill="none" stroke="#2b2622" stroke-width="1.800"><circle cx="33.500" cy="39" r="5.400"/><circle cx="46.500" cy="39" r="5.400"/><path d="M38.900 39h2.200"/></g>' : ""}${o.hat ? '<path d="M20 27q20-9 40 0l3 3H17z" fill="#b5532e"/><path d="M26 25q0-14 14-14t14 14q-14-5-28 0z" fill="#c8603a"/>' : ""}</svg>`; };

/* ---------- which drawing belongs to which word ----------
   key = the word as somebody says it, with its article: [drawing, English, id of the word in the 300 ("" = not one of them)] */
const WORDS = {}; `
l'acqua|acqua|water|acqua
il sale|sale|salt|sale
il latte|latte|milk|latte
lo zucchero|zucchero|sugar|zucchero
le uova|uova|eggs|uovo
il burro|burro|butter|
il formaggio|formaggio|cheese|formaggio
il pane|pane|bread|pane
il vino|vino|wine|vino
la birra|birra|beer|birra
il caffè|tazza|coffee|caffè
il pesce|pesce|fish|pesce
la pizza|pizza|pizza|
il gelato|gelato|ice cream|
il panino|panino|sandwich|
i pomodori|pomodori|tomatoes|
il limone|limone|lemon|
la mela|mela|apple|
la torta|torta|cake|
il libro|libro|book|libro
le chiavi|chiavi|keys|chiave
le scarpe|scarpe|shoes|scarpa
il vestito|vestito|dress|vestito
la borsa|borsa|bag|borsa
il cappello|cappello|hat|
l'ombrello|ombrello|umbrella|
la valigia|valigia|suitcase|
gli occhiali|occhiali|glasses|
l'orologio|orologio|clock; watch|
il telefono|telefono|phone|telefono
il biglietto|biglietto|ticket|biglietto
la lettera|lettera|letter|lettera
il regalo|regalo|present|regalo
il bicchiere|bicchiere|glass|bicchiere
il letto|letto|bed|letto
la sedia|sedia|chair|sedia
il tavolo|tavolo|table|tavolo
la porta|porta|door|porta
la finestra|finestra|window|finestra
la casa|casa|house|casa
la chiesa|chiesa|church|chiesa
il ponte|ponte|bridge|ponte
la montagna|montagna|mountain|montagna
il mare|mare|sea|mare
la macchina|macchina|car|macchina
il treno|treno|train|treno
l'autobus|autobus|bus|autobus
l'aereo|aereo|plane|aereo
la bicicletta|bicicletta|bicycle|bicicletta
la mano|mano|hand|mano
il piede|piede|foot|piede
il dente|dente|tooth|dente
l'orecchio|orecchio|ear|orecchio
l'occhio|occhio|eye|occhio
il naso|naso|nose|naso
la pianta|pianta|plant|pianta
la foglia|foglia|leaf|foglia
il lupo|lupo|wolf|lupo
l'orso|orso|bear|orso
il cane|cane|dog|
il gatto|gatto|cat|
il cavallo|cavallo|horse|
la mucca|mucca|cow|`.trim().split("\n").forEach(l => { const [it, pic, en, id] = l.split("|"); WORDS[it] = { it, pic, en, id: id ? "w:" + id : "" }; });
/* the kinds, so that the other pictures are close: food next to food */
const KINDS = [["l'acqua", "il sale", "il latte", "lo zucchero", "le uova", "il burro", "il formaggio", "il pane", "il vino", "la birra", "il caffè", "il pesce", "la pizza", "il gelato", "il panino", "i pomodori", "il limone", "la mela", "la torta"], ["il libro", "le chiavi", "le scarpe", "il vestito", "la borsa", "il cappello", "l'ombrello", "la valigia", "gli occhiali", "l'orologio", "il telefono", "il biglietto", "la lettera", "il regalo", "il bicchiere"], ["il letto", "la sedia", "il tavolo", "la porta", "la finestra"], ["la casa", "la chiesa", "il ponte", "la montagna", "il mare"], ["la macchina", "il treno", "l'autobus", "l'aereo", "la bicicletta"], ["la mano", "il piede", "il dente", "l'orecchio", "l'occhio", "il naso"], ["la pianta", "la foglia"], ["il lupo", "l'orso", "il cane", "il gatto", "il cavallo", "la mucca"]];
/* others of the same kind first */
const near = it => { const K = KINDS.find(k => k.includes(it)) || [], mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]); return [...mix(K), ...mix(Object.keys(WORDS))].filter((x, i, a) => x !== it && a.indexOf(x) === i).map(x => WORDS[x]); };
const ofWord = id => Object.values(WORDS).find(x => x.id === id);

/* ---------- a small picture of a situation: somebody (a name of PEOPLE, or parts for PERSON) and one or two things ---------- */
const pic = k => typeof k === "string" ? ING[k] || k : k;
const card = o => `<span class="sit-o">${o.who ? `<span class="sit-p">${typeof o.who === "string" ? av(o.who) : PERSON(o.who)}</span>` : ""}${(o.pics || []).map(k => `<span class="sit-t">${pic(k)}</span>`).join("")}</span>`;

window.LLPics = { ING, PEOPLE, av, CAT, WOLF, MAMMOTH, SPECS, FACE, GIRL, CLOCK, PERSON, HAIR, WORDS, KINDS, near, ofWord, card, pic };
})();
