/* Starts the main app and opens its pages, for check.py. args: saved-progress (JSON or ""), pages (JSON) */
globalThis.__store = __ARGS[0] ? JSON.parse(__ARGS[0]) : {}; location.pathname = "/"; location.search = ""; location.hash = ""; __parsePage(__read("index.html"));
var bad = [], out = {}, P = Object.getPrototypeOf(document.body); while (Object.getPrototypeOf(P) !== Object.prototype) P = Object.getPrototypeOf(P);
Object.defineProperty(P, "ownerDocument", { get() { return document; }, configurable: true }); Object.defineProperty(P, "namespaceURI", { get() { return "http://www.w3.org/1999/xhtml"; }, configurable: true });
["HTMLIFrameElement", "HTMLElement", "HTMLInputElement", "Element", "Node"].forEach(k => { if (!globalThis[k]) globalThis[k] = function () {}; }); document.defaultView = window; document.activeElement = document.body;
if (!globalThis.history || !history.pushState) globalThis.history = { state: null, pushState() {}, replaceState() {}, back() {}, scrollRestoration: "" };
if (!globalThis.matchMedia) globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
document.head.append = document.head.appendChild = s => { var u = String(s.src || "").replace(/^https?:\/\/x\//, "").replace(/\?.*$/, ""); setTimeout(() => { try { __loadString(__read(u)); s.onload && s.onload(); } catch (e) { bad.push(u + ": " + e + " line " + e.line); s.onerror && s.onerror(); } }, 5); return s; };
var run = n => { for (var i = 0; i < n; i++) { __advance(40); drainMicrotasks(); } };
document.querySelectorAll("script").forEach(s => { var u = s.getAttribute("src"), t = __read(u); if (u === "app/app.js") t = t.replace("var da=LLAPP.catalog", "window.__go=Kc;var da=LLAPP.catalog"); try { __loadString(t); } catch (e) { bad.push(u + ": " + e + " line " + e.line); } });
run(30);
var root = document.getElementById("root"), note = p => { out[p] = root.textContent.length; LOG.filter(x => /^(ERR|console)/.test(x)).forEach(x => bad.push(p + ": " + x.slice(0, 220))); LOG = []; };
note("/"); __go("/no-such-page"); run(5); var none = root.textContent; LOG = [];
JSON.parse(__ARGS[1] || "[]").forEach(p => { try { __go(p); run(20); note(p); if (root.textContent === none) bad.push(p + ": page not found"); if (root.textContent.length < 60) bad.push(p + ": stays empty"); } catch (e) { bad.push(p + ": " + e); } });
__print("JSON" + JSON.stringify({ bad: bad, out: out }));
