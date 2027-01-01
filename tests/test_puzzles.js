// SPDX-License-Identifier: AGPL-3.0-or-later
// Builds and plays every one of the 3,200 puzzles: node tests/test_puzzles.js
const fs = require("fs"), path = require("path"), assert = require("assert"), crypto = require("crypto");
const src = ["words.js", "engine.js", "pages.js", "facts.js", "games.js"].filter(f => fs.existsSync(path.join(__dirname, "../www", f))).map(f => fs.readFileSync(path.join(__dirname, "../www", f), "utf8").replace('"use strict";', "")).join("\n");
(0, eval)(src);
{ // 3,200 puzzles, 3,200 themes, and no two word lists that are nearly the same on one level.
  const all = LEVEL_IDS.flatMap(l => PUZZLE_THEMES[l].map(t => ({ l, t }))), names = new Set(all.map(x => x.t.topic.toLowerCase())); assert.equal(all.length, 3200); assert.equal(names.size, 3200, "a theme comes twice"); assert.equal(new Set(all.map(x => x.t.title.toLowerCase())).size, 3200);
  for (const l of LEVEL_IDS) { assert.equal(PUZZLE_THEMES[l].length, 800); const w = PUZZLE_THEMES[l].map((_, i) => new Set(pickWords(l, i + 1))); w.forEach((a, i) => { for (let j = 0; j < i; j++) { let same = 0; for (const x of a) if (w[j].has(x)) same++; assert(same < a.size * 0.8, "too alike: " + themeOf(l, i + 1).title + " and " + themeOf(l, j + 1).title); } }); }
  const old = fixSave({ done: { easy: { 1: { s: 3, t: 9 } } }, now: { "easy 2": { found: ["CAT"] } }, seen: { fib: [1] } }); assert(old.done.easy[1].s === 3 && !old.now["easy 2"] && !old.seen.fib && old.themes === 2);
}
const hash = crypto.createHash("sha256"), grids = new Set(), lists = new Set(); let slow = 0;
for (const lev of LEVEL_IDS) {
  const L = LEVELS[lev], dirs = {}; let count = 0;
  for (let n = 1; n <= PER_LEVEL; n++) {
    const t0 = Date.now(), p = makePuzzle(lev, n); slow = Math.max(slow, Date.now() - t0); count++;
    assert.equal(p.words.length, L.count, lev + n); assert.equal(p.grid.length, L.size);
    for (const r of p.grid) assert(/^[A-Z]+$/.test(r) && r.length === L.size);
    for (const w of p.words) {
      const at = findAll(p.grid, w.w); assert.equal(at.length, 1, lev + n + " " + w.w + " is there " + at.length + " times");
      assert(L.dirs.some(d => d[0] === w.dr && d[1] === w.dc)); dirs[w.dr + "," + w.dc] = (dirs[w.dr + "," + w.dc] || 0) + 1;
      assert(w.w.length >= L.min && w.w.length <= L.max);
      for (let i = 0; i < w.w.length; i++) assert.equal(p.grid[w.r + w.dr * i][w.c + w.dc * i], w.w[i]);
    }
    for (const bad of RUDE) for (const f of findAll(p.grid, bad)) { const cells = [...bad].map((_, i) => (f.r + f.dr * i) + "," + (f.c + f.dc * i)); const own = new Set(p.words.flatMap(w => [...w.w].map((_, i) => (w.r + w.dr * i) + "," + (w.c + w.dc * i)))); assert(cells.every(c => own.has(c)), lev + n + " rude"); if (!p.words.some(w => { const s = new Set([...w.w].map((_, i) => (w.r + w.dr * i) + "," + (w.c + w.dc * i))); return cells.every(c => s.has(c)); })) assert.fail("crossing words are rude: " + lev + n); }
    const g = p.grid.join(""); assert(!grids.has(g)); grids.add(g); const l = p.words.map(w => w.w).join(); assert(!lists.has(l), "same words twice: " + l); lists.add(l); hash.update(g);
    // Play it: half forwards, half from the last letter, one wrong try, one hint on every third puzzle.
    const save = newSave(), G = new Game(lev, n, { save, sass: n % 2 === 0, rng: makeRng(n), now: () => G0 }); var G0 = 1000;
    const said = ev => ev.filter(e => e.say).map(e => { const t = sayText(e.say); assert(!/undefined|NaN|null|  /.test(t.trim()), t); return t; }).join(" ");
    said(G.intro()); said(G.around()); said(G.where()); for (const k of ["row", "row", "column", "down", "up"]) said(G.line(k));
    for (const w of p.words) assert(w.w.includes(G.p.grid[w.r][w.c]));
    if (n % 3 === 0) { said(G.hint()); said(G.hint()); said(G.hint()); assert.equal(G.left().length, L.count - 1); }
    G.left().forEach((w, i) => { const er = w.r + w.dr * (w.w.length - 1), ec = w.c + w.dc * (w.w.length - 1), [a, b, c, d] = i % 2 ? [w.r, w.c, er, ec] : [er, ec, w.r, w.c]; G.r = a; G.c = b; said(G.mark()); G.r = c; G.c = d; G0 += 1000; const t = said(G.mark()); assert(t.includes("Found " + w.show), t); });
    assert(G.over); assert.equal(save.done[lev][n].s, n % 3 ? 3 : 2); assert(!save.now[lev + " " + n]);
  }
  assert.equal(count, 800); console.log(L.name, count, "puzzles, directions", JSON.stringify(dirs));
}
// The puzzle of the day is always easy, and not the same one every day.
{ const all = new Set(); for (let d = 0; d < 366; d++) { const [l, n] = puzzleOfTheDay(new Date(2027, 0, 1 + d, 12)); assert.equal(l, "easy"); assert(n >= 1 && n <= 800); all.add(n); } assert(all.size > 250, "days " + all.size); }
// Coming back to a started puzzle, jumping, edges, sloppy fingers.
{ const s = newSave(), G = new Game("easy", 1, { save: s, sass: true }), w = G.p.words[0]; G.choose(w.r, w.c, w.r + w.dr * (w.w.length - 1), w.c + w.dc * (w.w.length - 1)); G.pause();
  const H = new Game("easy", 1, { save: fixSave(JSON.parse(JSON.stringify(s))), sass: true }); assert(H.again && H.found[w.w] && H.left().length === 5); assert(sayText(H.intro()[0].say).includes("Welcome back"));
  assert.equal(H.move(-1, 0)[0].sound, "bump"); const ch = H.p.grid[4][4]; H.jump(ch); assert.equal(H.letter(), ch); H.jump(ch, true);
  H.r = 0; H.c = 0; H.mark(); H.r = 1; H.c = 2; assert(sayText(H.mark()[1].say).includes("straight")); assert(H.start); H.cancel(); assert(!H.start);
  const v = H.left()[0], e = v.w.length - 1, off = v.dr ? [0, v.c < 7 ? 1 : -1] : [v.r < 7 ? 1 : -1, 0]; if (e >= 3) assert(H.choose(v.r, v.c, v.r + v.dr * e + off[0], v.c + v.dc * e + off[1], true)[0].sound === "right"); }
if (typeof PAGES !== "undefined") {
  const s = newSave(); s.done.easy[1] = { s: 3, t: 61 }; s.now["medium 3"] = { found: ["X"], hints: 0, secs: 4 }; s.last = ["medium", 3];
  const seen = new Set(), todo = [["home"], ["help"]];
  while (todo.length) { const g = todo.pop(), k = JSON.stringify(g); if (seen.has(k)) continue; seen.add(k); const p = PAGES[g[0]](s, ...g.slice(1)); assert(p.title && p.say && p.buttons.length, k); assert(!/undefined|NaN|\[object/.test(JSON.stringify(p)), k); for (const b of p.buttons) { assert(b.label); if (b.go) todo.push(b.go); if (b.game) assert(WORD_GAME[b.game[0]] && LEVELS[b.game[1]] && b.game[2] >= 1 && b.game[2] <= 800); if (b.play) assert(LEVELS[b.play[0]] && b.play[1] >= 1 && b.play[1] <= 800, k); } if (p.back) todo.push(p.back); }
  console.log(seen.size, "pages open");
}
const h = hash.digest("hex").slice(0, 16), file = path.join(__dirname, "puzzles.hash");
if (process.argv[2] === "--new" || !fs.existsSync(file)) fs.writeFileSync(file, h + "\n");
assert.equal(fs.readFileSync(file, "utf8").trim(), h, "The puzzles changed. Saved games would no longer fit. If that is meant, run with --new");
console.log("PUZZLES OK, all different, slowest", slow, "ms,", h);
