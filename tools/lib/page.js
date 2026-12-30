/* just enough of a page to load the files of the exercises without a browser; for tools/check.py */
var document = { createElement:function(){ return {}; }, documentElement:{ classList:{ contains:function(){ return false; } } }, body:{}, head:{}, querySelector:function(){ return null; }, addEventListener:function(){} }, navigator = { userAgent:"" }, setTimeout = function(){}, addEventListener = function(){}, esc = function(t){ return t; }, FUNC = new Set();
window.SpeechRecognition = function(){};
