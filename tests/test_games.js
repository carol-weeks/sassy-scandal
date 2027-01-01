// SPDX-License-Identifier: AGPL-3.0-or-later
// Plays the nine word and trivia games many times, well and badly: node tests/test_games.js
const fs = require("fs"), path = require("path"), assert = require("assert");
(0, eval)(["words", "engine", "pages", "facts", "games"].map(f => fs.readFileSync(path.join(__dirname, "../www", f + ".js"), "utf8").replace('"use strict";', "")).join("\n"));
const nodup = (l, n) => assert.equal(new Set(l).size, l.length, "twice in " + n);
nodup(FIBS.map(f => f.fib), "fibs"); nodup(FIBS.flatMap(f => f.truths), "truths"); for (const f of FIBS) assert(f.truths.length === 4 && f.more, f.theme); nodup(ORIGINS.map(o => o.word), "origins"); nodup(SAYINGS.map(s => s[0]), "sayings"); nodup(SAYINGS.map(s => s[1]), "meanings"); nodup(CLUES.map(c => c.answer), "clues"); nodup(NUMBERS.map(n => n.q), "numbers");
for (const a of ALIKE) for (const s of a) assert(SAYINGS.some(x => x[0] === s), s);
for (const c of CLUES) { assert.equal(c.clues.length, 5, c.answer); for (const t of c.clues) for (const w of c.answer.toLowerCase().split(" ").filter(w => w.length > 3)) assert(!new RegExp("\\b" + w + "\\b").test(t.toLowerCase()), c.answer + " is given away: " + t); }
for (const k in TRIVIA) for (const t of TRIVIA[k]) { nodup([t.a, ...t.wrong], t.q); assert(t.more && t.q.endsWith("?"), t.q); assert(!t.q.toLowerCase().includes(t.a.toLowerCase().replace(/^(the|a|an) /, "")), t.q); }
// Themes: every round of a game has one, and there are enough of them.
for (const p of PILES) { assert.equal(p.groups.length, 4, p.theme); nodup(p.groups.flatMap(g => g.words.map(w => w.toLowerCase())), p.theme); for (const g of p.groups) assert.equal(g.words.length, 4, p.theme + g.topic); }
for (const t of TIMELINES) { nodup(t.events.map(e => e.year), t.theme); for (const [n, gap] of [[3, 60], [4, 20], [5, 10], [6, 4]]) { let c = 0, last = -999; for (const e of t.events) if (e.year - last >= gap) { c++; last = e.year; } assert(c >= n, t.theme + " " + gap); } }
for (const [n, l, f] of [["clique", PILES], ["fib", FIBS], ["first", TIMELINES], ["clue", CLUES], ["number", NUMBERS], ["passport", ORIGINS], ["saying", SAYINGS, s => SAYING_THEME[s[0]]], ...LEVEL_IDS.map(k => ["points", TRIVIA[k], t => t.about])]) { const t = l.map(f || (x => x.theme)); t.forEach((x, i) => assert(x, n + " has no theme: " + JSON.stringify(l[i]).slice(0, 80))); assert(new Set(t).size >= WORD_GAME[n].rounds, n + " has too few themes"); }
let games = 0; const text = new Set(), stars = {};
for (const g of WORD_GAMES) for (const l of LEVEL_IDS) for (let i = 0; i < 60; i++) {
  const save = i % 20 ? last : newSave(); var last = save; const rng = makeRng(i * 977 + games), mode = ["good", "bad", "wild"][i % 3], W = new WordGame(g.id, l, { save, sass: i % 2 === 0, rng, n: i % 3 ? 1 + Math.floor(rng() * 800) : 0 });
  const hear = ev => { for (const e of ev) if (e.say) { assert(!/undefined|NaN|null|\[object|  |misss|guesss|\.\.|\. \./.test(e.say.trim()), e.say); text.add(e.say); } }; hear(W.intro());
  for (let steps = 0; !W.over; steps++) {
    assert(steps < 8000, "never ends " + g.id); hear([{ say: W.tell() }]); nodup(W.buttons.map(b => b.label), g.id + " buttons"); assert(W.entry || W.buttons.length); assert(W.points >= 0);
    const pick = id => hear(W.press(id)), any = () => pick(W.buttons[Math.floor(rng() * W.buttons.length)].id), b = f => W.buttons.find(f);
    if (b(x => x.id === "next")) pick("next");
    else if (W.entry) { if (mode === "good") hear(W.guess(String(W.card.n))); else hear(W.guess(steps % 5 === 4 ? "honey" : String(mode === "bad" ? W.card.n * 3 + steps : Math.floor(rng() * W.card.n * 2)))); }
    else if (mode === "wild") { if (rng() < 0.2) hear(W.hint()); any(); }
    else if (g.id === "match") {
      const d = W.deck, a = d.findIndex(c => !c.done), twin = d.findIndex((c, i) => i > a && c.word === d[a].word), other = d.findIndex(c => !c.done && c.word !== d[a].word);
      assert(d.filter(c => c.up).length !== 1); assert(W.buttons.every((x, i) => d[i].up || d[i].done || (x.label === "Card " + (i + 1) && x.show === String(i + 1))), "a card shows its word face down"); const miss = mode === "bad" && W.misses < W.pairs * 3 && other >= 0;
      pick("m" + a); assert(d[a].up && d.filter(c => c.up).length === 1); pick("m" + a); assert(d[a].up); pick("m" + (miss ? other : twin)); if (!miss) assert(d[a].done && d[twin].done);
    }
    else if (g.id === "clique" && !W.warm) { const grp = W.groups.find(x => !x.done); if (mode === "good") grp.words.forEach(w => pick("w" + w)); else { W.picked.slice().forEach(w => pick("w" + w)); W.groups.filter(x => !x.done).flatMap(x => x.words.slice(0, 2)).slice(0, W.size).forEach(w => pick("w" + w)); } pick("check"); }
    else if (W.phase === "bet") pick(W.buttons[W.buttons.length - 1].id);
    else if (g.id === "first" && !W.warm) { const want = W.order[W.put.length]; if (mode === "bad" && rng() < 0.6) pick(W.buttons.find(x => x.e !== want).id); else pick(W.buttons.find(x => x.e === want).id); }
    else { const r = W.choices.indexOf(W.answer); assert(r >= 0); if (mode === "good") pick("c" + r); else pick(W.buttons.find(x => x.id[0] === "c" && x.id !== "c" + r).id); }
  }
  assert.equal(W.used.length, g.rounds); nodup(W.used, g.id + " themes in one game"); games++; const spec = gameResult(save, W, null); assert(!/undefined|NaN/.test(JSON.stringify(spec))); assert(save.games[g.id][l].plays >= 1);
  if (mode === "good") assert.equal(W.result.stars, 3, g.id); if (mode === "bad") assert(W.result.stars < 3, g.id + l); stars[W.result.stars] = (stars[W.result.stars] || 0) + 1; if (W.id !== "points") assert(W.points <= W.most, g.id + " too many points");
}
// 800 puzzles on each level of each game: all different, no theme twice in one, and every question gets a fair number of turns.
const names = new Set(); for (const g of WORD_GAMES) for (const l of LEVEL_IDS) {
  const plan = gamePlan(g.id, l), [list, theme] = gameDeck(g.id, l), uses = new Map(list.map(x => [x, 0])), sets = plan.map(p => p.map(x => list.indexOf(x)).sort().join()); assert.equal(plan.length, 800); nodup(sets, g.id + l + " puzzles");
  for (const p of plan) { assert.equal(p.length, g.rounds); nodup(p.map(theme), "themes"); p.forEach(x => uses.set(x, uses.get(x) + 1)); } const c = [...uses.values()], avg = 800 * g.rounds / list.length; assert(Math.min(...c) > avg * 0.5 && Math.max(...c) < avg * 2, g.id + l + " turns " + Math.min(...c) + " to " + Math.max(...c));
  // A theme of its own for every puzzle in a game.
  const own = plan.map((_, i) => gameTheme(g.id, l, i + 1)); nodup(own.map(t => t.topic.toLowerCase()), g.id + l + " own themes"); own.forEach(t => { const k = g.id + " " + t.topic.toLowerCase(); assert(!names.has(k), k); names.add(k); });
  if (g.id !== "match") for (let n = 1; n <= 800; n++) { const W = new WordGame(g.id, l, { save: newSave(), n, rng: makeRng(n) }); assert(W.warm && W.choices.length === { easy: 3, medium: 4, hard: 5, challenging: 5 }[l] && W.choices.includes(W.answer), g.id + l + n); for (const c of W.choices) if (c !== W.answer) assert(!W.own.words.some(w => c.toLowerCase().split(/, | and /).includes(w.toLowerCase())), "a wrong group has a word of the theme: " + c); }
  // The same number gives the same puzzle, whoever plays it.
  const a = new WordGame(g.id, l, { save: newSave(), n: 417, rng: makeRng(1) }), b = new WordGame(g.id, l, { save: newSave(), n: 417, rng: makeRng(2) }), bag = W => JSON.stringify([W.theme, W.prompt, (W.deck || []).map(x => x.word).sort(), (W.cards || []).slice().sort(), (W.choices || []).slice().sort(), (W.events || []).map(x => x.what).sort()]); assert.equal(bag(a), bag(b));
}
// Stars for each puzzle, and the stars from before 1.4 stay.
{ const s = fixSave({ games: { fib: { easy: { s: 2, best: 11, plays: 3 } } }, themes: 2 }); assert.equal(gameStars(s), 2); const W = new WordGame("fib", "easy", { save: s, rng: makeRng(3) }); assert.equal(W.n, 1); while (!W.over) W.press(W.phase === "told" ? "next" : "c" + W.choices.indexOf(W.answer)); assert.equal(gameStars(s), 5); assert.equal(gameStars(fixSave(JSON.parse(JSON.stringify(s)))), 5); assert.equal(gameCount(s, "fib", "easy"), 1); assert.equal(nextGame(s, "fib", "easy", 0), 2); assert.equal(new WordGame("fib", "easy", { save: s }).n, 2); }
console.log("GAMES OK", games, "games played, stars", JSON.stringify(stars), text.size, "different things said");
// Numbers the way the voice says them.
(0, eval)(fs.readFileSync(path.join(__dirname, "../www/voice.js"), "utf8").replace('"use strict";', "").replace("var SassyVoice", "globalThis.SassyVoice"));
for (const [a, b] of [["It is 168.", "It is one hundred and sixty-eight."], ["It is 1,440.", "It is one thousand, four hundred and forty."], ["It was made in the year 1920.", "It was made in the year nineteen twenty."], ["It is 100.", "It is one hundred."], ["It is 2,000.", "It is two thousand."], ["It is 1,005.", "It is one thousand and five."], ["the 1800s, then", "the eighteen hundreds, then"], ["250,000 and 1,000,000", "two hundred and fifty thousand and 1,000,000"], ["2,400 puzzles, 24 hours", "twenty-four hundred puzzles, 24 hours"], ["3,200 themes", "thirty-two hundred themes"]])
  assert.equal(SassyVoice.pieces([a], false).map(p => p.text).join(" ").replace(/[.!]$/, ""), b.replace(/[.!]$/, ""));
console.log("NUMBERS OK");
