// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Scandal: the voices. Words and letters wait in one line and are played one after another.
// Letters are recordings (www/letters), so they come at once. Words are cut into short pieces here; on
// Windows and Android the app around this page makes each piece with Piper (AppNative.make). In a plain
// web browser the voice of the device says the words. The Linux app uses only pieces() and VOICES.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
var SassyVoice = (function () {
var VOICES = { kristin: "Kristin, a woman", joe: "Joe, a man" };
var NOT_AN_END = /(?:^|[\s("'])(?:Mr|Mrs|Ms|Dr|St|Rev|Col|Gen|Capt|Lieut|Lt|No|vs|[A-Z])\.$/;
// 1877 is eighteen seventy-seven. Other numbers stay as they are.
var ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TENS = ",,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety".split(",");
function two(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""); }
function year(y) { var n = parseInt(y, 10), a = Math.floor(n / 100), b = n % 100; if (n >= 2000 && n < 2010) return "two thousand" + (b ? " " + two(b) : ""); return two(a) + (b === 0 ? " hundred" : b < 10 ? " oh " + two(b) : " " + two(b)); }
// Kristin slurs "one hundred sixty-eight"; with "and" it is clear.
function number(n) { var h = n % 1000, k = Math.floor(n / 1000), o = k ? number(k) + " thousand" : ""; if (!h) return o || "zero"; if (h < 100) return o ? o + " and " + two(h) : two(h); return (o ? o + ", " : "") + two(Math.floor(h / 100)) + " hundred" + (h % 100 ? " and " + two(h % 100) : ""); }
function people(t) { return t.replace(/\b(10[1-9]\d|1[1-9]\d\d|20\d\d)(s?)\b(?! (?:is|points?)\b)/g, function (_m, y, s) { var w = year(y); return s ? (/y$/.test(w) ? w.slice(0, -1) + "ies" : w + "s") : w; }).replace(/\b2,400\b/g, "twenty-four hundred").replace(/\b3,200\b/g, "thirty-two hundred").replace(/(^|[^\d.,])(\d{1,3},\d{3}|[1-9]\d{2,3})(?![\w%]|[.,]\d)/g, function (_m, a, n) { return a + number(+n.replace(",", "")); }).replace(/--+/g, ", ").replace(/[*_]/g, ""); }
// Voices can babble when a very short piece ends with a period or with nothing. An exclamation point
// cures it, and sounds just as calm.
function tidy(t) {
  if (/[A-Za-z0-9]$/.test(t)) t += ".";
  return /[^.]\.$/.test(t) && t.split(/\s+/).length <= 3 ? t.slice(0, -1) + "!" : t;
}
// Short pieces, so that the first words come quickly.
function split(text, plain) {
  var out = [], cur = "";
  String(text).split(/\n+/).forEach(function (line) {
    var words = line.trim().split(/\s+/), s = "";
    words.forEach(function (w, i) {
      s += (s ? " " : "") + w;
      if (i === words.length - 1 || (/[.!?]["'”’)]*$/.test(w) && !NOT_AN_END.test(s))) { add(s); s = ""; }
    });
  });
  function add(s) {
    if (!/[A-Za-z0-9]/.test(s)) return;
    // A very short piece goes with the one after it: "Eagle. The eagle stands for love."
    cur = cur ? cur + " " + s : s; if (cur.length < 14) return;
    while (cur.length > 200) { var c = cur.lastIndexOf(", ", 185); if (c < 40) c = cur.lastIndexOf("; ", 185); if (c < 40) c = cur.lastIndexOf(" ", 185); if (c < 40) break; out.push(cur.slice(0, c + 1).trim()); cur = cur.slice(c + 1).trim(); }
    out.push(cur); cur = "";
  }
  if (cur) { if (out.length && out[out.length - 1].length < 120) out[out.length - 1] += " " + cur; else out.push(cur); }
  return out.map(function (s) { return plain ? s : tidy(people(s)); });
}
// What the apps say is a text, or a list of texts and letters ({ l: "CAT" }). Out comes one line of
// pieces: { text: "Row 3!" } or { letter: "c" }.
function pieces(parts, plain) {
  var out = []; (Array.isArray(parts) ? parts : [parts]).forEach(function (p) {
    if (p.l) p.l.toLowerCase().split("").forEach(function (c) { out.push({ letter: c }); });
    else split(p, plain).forEach(function (t) { out.push({ text: t }); });
  });
  return out;
}
// ---- Playing, on phones, Windows and the web. Short lines are kept, so they come at once the next time.
var id = 0, queue = [], player = null, playing = null, native = null, failed = 0, said = [], kept = {}, keptNames = [];
function setup(n) {
  native = n && n.make ? n : null;
  if (native) { if (native.onVoice) native.onVoice(function (i, wav) { got(i, wav ? URL.createObjectURL(new Blob([wav], { type: "audio/wav" })) : ""); }); else window.appVoice = got; }
  player = new Audio(); player.addEventListener("ended", done); player.addEventListener("error", function () { if (playing && !playing.speak) { failed++; done(); } });
}
function got(i, url) { var q = queue.filter(function (q) { return q.id === i; })[0]; if (!q) { free(url); return; } q.url = url; q.ready = true; if (url && q.text.length <= 60) keep(q); next(); }
function keep(q) { if (kept[q.key]) return; kept[q.key] = q.url; q.kept = true; keptNames.push(q.key); if (keptNames.length > 150) { var k = keptNames.shift(), u = kept[k]; delete kept[k]; if (!(playing && playing.url === u) && !queue.some(function (x) { return x.url === u; })) free(u); } }
function free(url) { if (!url) return; if (/^blob:/.test(url)) URL.revokeObjectURL(url); else if (native && native.free) native.free(url); }
function letGo(q) { if (!q.kept && !q.letter && !q.speak) free(q.url); }
function done() { var p = playing; playing = null; if (p) { letGo(p); said.push(p.letter || p.text); if (said.length > 200) said.shift(); } next(); }
function next() {
  if (playing || !queue.length || !queue[0].ready) return;
  var mine = playing = queue.shift();
  if (mine.speak) { var u = mine.speak; u.onend = u.onerror = function () { if (playing === mine) done(); }; speechSynthesis.speak(u); return; }
  if (!mine.url) { failed++; playing = null; next(); return; }
  player.src = mine.url; var p = player.play(); if (p && p.catch) p.catch(function () { if (playing === mine) { failed++; done(); } });
}
function stop() {
  if (native) native.drop(id);
  queue.forEach(letGo); queue = [];
  if (playing) { var p = playing; playing = null; if (p.speak) p.speak.onend = p.speak.onerror = null; else { player.pause(); letGo(p); } }
  if (!native && window.speechSynthesis) speechSynthesis.cancel();
}
function say(parts, urgent, rate, who) {
  if (urgent) stop();
  pieces(parts, !native).forEach(function (s) {
    var q = { id: ++id, text: s.text || "", letter: s.letter, key: who + "|" + rate + "|" + s.text, ready: false, url: "", kept: false }; queue.push(q);
    if (s.letter) { q.url = "letters/" + who + "/" + s.letter + ".wav"; q.ready = true; }
    else if (!native) { q.ready = true; if (window.speechSynthesis) { q.speak = new SpeechSynthesisUtterance(s.text); q.speak.rate = rate; q.speak.lang = "en-US"; } }
    else if (kept[q.key]) { q.url = kept[q.key]; q.ready = q.kept = true; } else native.make(q.id, who, rate, s.text);
  });
  next();
}
return { VOICES: VOICES, pieces: pieces, setup: setup, say: say, stop: stop, said: said, state: function () { return { waiting: queue.length, playing: !!playing, failed: failed, kept: keptNames.length }; } };
})();
