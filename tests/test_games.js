// SPDX-License-Identifier: AGPL-3.0-or-later
// Plays the eight word and trivia games many times, well and badly: node tests/test_games.js
const fs = require("fs"), path = require("path"), assert = require("assert");
(0, eval)(["words", "engine", "pages", "facts", "games"].map(f => fs.readFileSync(path.join(__dirname, "../www", f + ".js"), "utf8").replace('"use strict";', "")).join("\n"));
const nodup = (l, n) => assert.equal(new Set(l).size, l.length, "twice in " + n);
nodup(TRUTHS, "truths"); nodup(FIBS.map(f => f[0]), "fibs"); nodup(ORIGINS.map(o => o.word), "origins"); nodup(SAYINGS.map(s => s[0]), "sayings"); nodup(SAYINGS.map(s => s[1]), "meanings"); nodup(CLUES.map(c => c.answer), "clues"); nodup(EVENTS.map(e => e.year), "events"); nodup(NUMBERS.map(n => n.q), "numbers");
for (const a of ALIKE) for (const s of a) assert(SAYINGS.some(x => x[0] === s), s);
for (const c of CLUES) { assert.equal(c.clues.length, 5, c.answer); for (const t of c.clues) for (const w of c.answer.toLowerCase().split(" ").filter(w => w.length > 3)) assert(!new RegExp("\\b" + w + "\\b").test(t.toLowerCase()), c.answer + " is given away: " + t); }
for (const k in TRIVIA) for (const t of TRIVIA[k]) { nodup([t.a, ...t.wrong], t.q); assert(t.more && t.q.endsWith("?"), t.q); assert(!t.q.toLowerCase().includes(t.a.toLowerCase().replace(/^(the|a|an) /, "")), t.q); }
for (const f of FAMILIES) for (const t of f) assert(ONLY_HERE[t].filter(w => lettersOf(w).length <= 11).length >= 4, THEMES[t].topic);
let games = 0; const text = new Set(), stars = {};
for (const g of WORD_GAMES) for (const l of LEVEL_IDS) for (let i = 0; i < 60; i++) {
  const save = i % 20 ? last : newSave(); var last = save; const rng = makeRng(i * 977 + games), mode = ["good", "bad", "wild"][i % 3], W = new WordGame(g.id, l, { save, sass: i % 2 === 0, rng });
  const hear = ev => { for (const e of ev) if (e.say) { assert(!/undefined|NaN|null|\[object|  |misss|guesss|\.\.|\. \./.test(e.say.trim()), e.say); text.add(e.say); } }; hear(W.intro());
  for (let steps = 0; !W.over; steps++) {
    assert(steps < 8000, "never ends " + g.id); hear([{ say: W.tell() }]); nodup(W.buttons.map(b => b.label), g.id + " buttons"); assert(W.entry || W.buttons.length); assert(W.points >= 0);
    const pick = id => hear(W.press(id)), any = () => pick(W.buttons[Math.floor(rng() * W.buttons.length)].id), b = f => W.buttons.find(f);
    if (b(x => x.id === "next")) pick("next");
    else if (W.entry) { if (mode === "good") hear(W.guess(String(W.card.n))); else hear(W.guess(steps % 5 === 4 ? "honey" : String(Math.floor(rng() * W.card.n * 2)))); }
    else if (mode === "wild") { if (rng() < 0.2) hear(W.hint()); any(); }
    else if (g.id === "clique") { const grp = W.groups.find(x => !x.done); if (mode === "good") grp.words.forEach(w => pick("w" + w)); else { W.picked.slice().forEach(w => pick("w" + w)); W.groups.filter(x => !x.done).flatMap(x => x.words.slice(0, 2)).slice(0, W.size).forEach(w => pick("w" + w)); } pick("check"); }
    else if (W.phase === "bet") pick(W.buttons[W.buttons.length - 1].id);
    else if (g.id === "first") { const want = W.order[W.put.length]; if (mode === "bad" && rng() < 0.6) pick(W.buttons.find(x => x.e !== want).id); else pick(W.buttons.find(x => x.e === want).id); }
    else { const r = W.choices.indexOf(W.answer); assert(r >= 0); if (mode === "good") pick("c" + r); else pick(W.buttons.find(x => x.id[0] === "c" && x.id !== "c" + r).id); }
  }
  games++; const spec = gameResult(save, W, null); assert(!/undefined|NaN/.test(JSON.stringify(spec))); assert(save.games[g.id][l].plays >= 1);
  if (mode === "good") assert.equal(W.result.stars, 3, g.id); if (mode === "bad") assert(W.result.stars < 3, g.id + l); stars[W.result.stars] = (stars[W.result.stars] || 0) + 1; if (W.id !== "points") assert(W.points <= W.most, g.id + " too many points");
}
// Nothing comes twice until everything has been used.
{ const s = newSave(), W = { save: s, rng: makeRng(5), fresh: WordGame.prototype.fresh }, got = []; for (let i = 0; i < 36; i++) got.push(...W.fresh("x", 36, 1)); nodup(got, "fresh"); assert.equal(W.fresh("x", 36, 3).length, 3); }
console.log("GAMES OK", games, "games played, stars", JSON.stringify(stars), text.size, "different things said");
