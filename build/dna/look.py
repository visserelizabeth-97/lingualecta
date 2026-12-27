import json
d = ('<linearGradient id="slC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e9ec"/></linearGradient>'
     '<linearGradient id="slL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f7fb" stop-opacity=".85"/><stop offset="1" stop-color="#9fd6e6" stop-opacity=".55"/></linearGradient>')
c = ('<path d="M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z" fill="url(#slC)"/>'
     '<path d="M6 112 C6 88 26 76 50 76 C74 76 94 88 94 112Z" fill="none" stroke="#c9d2d8" stroke-width=".8"/>'
     '<path d="M40 77 L50 96 L60 77 Q55 76 50 76 Q45 76 40 77Z" fill="#5f8fc7"/>'
     '<path d="M44 78 L50 86 L56 78" fill="none" stroke="#ffffff" stroke-width="1.6"/>'
     '<path d="M50 96 V112" stroke="#c9d2d8" stroke-width="1"/>'
     '<path d="M36 78 L50 104 M64 78 L50 104" fill="none" stroke="#cdd6dc" stroke-width="1.4"/>'
     '<path d="M36 78 L44 92 L40 96 L30 84Z M64 78 L56 92 L60 96 L70 84Z" fill="#f4f7f8" stroke="#cdd6dc" stroke-width=".8"/>'
     '<g fill="#9aa8b2"><circle cx="53.5" cy="101" r="1.2"/><circle cx="53.5" cy="108" r="1.2"/></g>'
     '<rect x="64" y="96" width="14" height="11" rx="2" fill="#f1f4f6" stroke="#cdd6dc" stroke-width=".8"/>'
     '<path d="M67 97 V90" stroke="#2f6fb8" stroke-width="2" stroke-linecap="round"/><path d="M71 97 V89" stroke="#d9534f" stroke-width="2" stroke-linecap="round"/><path d="M75 97 V91" stroke="#2f8f6a" stroke-width="2" stroke-linecap="round"/>'
     '<rect x="24" y="98" width="13" height="9" rx="1.5" fill="#2f8f6a"/><path d="M26 101 h9 M26 104 h6" stroke="#fff" stroke-width="1"/>'
     '<g fill="none" stroke="#000" stroke-opacity=".07" stroke-width="1.6" stroke-linecap="round"><path d="M14 96 Q18 104 17 112"/><path d="M86 96 Q82 104 83 112"/></g>')
h = ('<path d="M18 27 Q50 19 82 27 L82 31.5 Q50 23.5 18 31.5Z" fill="#2f8f6a"/>'
     '<path d="M27 22 Q38 18 49 22 Q50 30 45 33 Q38 35 31 33 Q26 30 27 22Z" fill="url(#slL)" stroke="#1f6a4e" stroke-width="2"/>'
     '<path d="M51 22 Q62 18 73 22 Q74 30 69 33 Q62 35 55 33 Q50 30 51 22Z" fill="url(#slL)" stroke="#1f6a4e" stroke-width="2"/>'
     '<path d="M48.5 24 Q50 23 51.5 24" stroke="#1f6a4e" stroke-width="2" fill="none"/>'
     '<path d="M31 23.5 q3 -2 6 -1.5 M55 23.5 q3 -2 6 -1.5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>')
json.dump({"d":d,"b":"","c":c,"h":h}, open('/home/claude/build/dna/look.json','w'))
print('ok')
