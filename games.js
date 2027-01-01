// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Searches: nine word and trivia games. No clock in any of them, and a little fact after every answer.
// Like the puzzles, they only give back events ({ sound, say }); both apps draw prompt, lines and buttons.
// Copyright (C) 2026 Carol and Josh (jhdrummer3).
"use strict";
var WORD_GAMES = [
  { id: "match", name: "Matching Cards", rounds: 1, about: "Flip two cards at a time and find the same word twice.",
    how: "All the cards are face down, four in a row, and every word is on two of them. Flip one card, and then another. If the words are the same, you keep the pair. If not, both turn face down again when you flip the next card, so remember where they were. Use the arrow keys to move, and Enter or Space to flip." },
  { id: "clique", name: "Break Up the Clique", rounds: 3, about: "Find the hidden groups in a pile of words.",
    how: "A pile of words, and every word belongs to a secret group. Pick the words that go together, then press Check. You may miss four times. Hint tells you the name of a group." },
  { id: "fib", name: "Spot the Fib", rounds: 8, about: "Strange but true facts, and one fib.", how: "All but one of these are true, even the strange ones. Find the fib." },
  { id: "clue", name: "Clue by Clue", rounds: 5, about: "Who, what or where am I? Fewer clues, more points.", how: "You hear one clue. Answer now for five points, or ask for another clue. Each clue, and each wrong answer, costs a point." },
  { id: "first", name: "What Came First", rounds: 5, about: "Put moments in history in order.", how: "Choose what happened first, then what came next, until all are in order. A wrong pick costs a point." },
  { id: "number", name: "Close, Honey", rounds: 5, about: "Guess the number. I say higher or lower.", how: "Type a number and press Enter. I tell you higher or lower. Coming close is good enough, and the sooner the better." },
  { id: "passport", name: "Passport Words", rounds: 8, about: "Where in the world did this word come from?", how: "English borrows words from everybody, and never gives them back. Choose the language that gave us this word." },
  { id: "saying", name: "Say What?", rounds: 8, about: "What old sayings really mean.", how: "You hear an old saying. Choose what it means." },
  { id: "points", name: "Put Your Points on It", rounds: 8, about: "Trivia. You decide how sure you are.", how: "You start with 100 points. First you hear only the theme. Decide how many points to put on it, and then answer. Right, and you win them. Wrong, and you lose them." }
];
var WORD_GAME = {}; WORD_GAMES.forEach(function (g) { WORD_GAME[g.id] = g; });
var EASIER = { easy: "Easy", medium: "Medium", challenging: "Challenging" };
var PAIRS = { easy: 6, medium: 8, challenging: 12 };
var GAME_LEVEL = {
  match: { easy: "Six pairs, 12 cards.", medium: "Eight pairs, 16 cards.", challenging: "Twelve pairs, 24 cards." },
  clique: { easy: "Three groups of three words.", medium: "Three groups of four words.", challenging: "Four groups of four words." },
  fib: { easy: "Three facts, and a second try.", medium: "Four facts, one try.", challenging: "Five facts, one try." },
  clue: { easy: "Four answers to choose from.", medium: "Six answers to choose from.", challenging: "Nine answers to choose from." },
  first: { easy: "Three moments, far apart.", medium: "Four moments.", challenging: "Six moments, close together." },
  number: { easy: "Eight guesses. Within 10 percent is fine.", medium: "Seven guesses. Within 5 percent is fine.", challenging: "Six guesses, and it has to be exact." },
  passport: { easy: "Three languages, and a second try.", medium: "Four languages, one try.", challenging: "Six languages, one try." },
  saying: { easy: "Three meanings, and a second try.", medium: "Four meanings, one try.", challenging: "Six meanings, one try." },
  points: { easy: "Gentle questions.", medium: "Trickier questions.", challenging: "For the know it alls." }
};
// Meanings that are too much alike to be offered together.
var ALIKE = [["once in a blue moon", "when pigs fly"], ["spill the beans", "let the cat out of the bag"], ["a piece of cake", "pass with flying colors", "a dime a dozen"], ["add fuel to the fire", "make a mountain out of a molehill"], ["under the weather", "feel like a fish out of water"], ["bite the bullet", "burn the midnight oil"], ["turn over a new leaf", "bury the hatchet"], ["barking up the wrong tree", "make a mountain out of a molehill"]];
var RIGHT_WORDS = ["Right!", "Yes, honey!", "That is it!", "Correct, and so stylish.", "You knew that? Of course you did.", "Right on the money."];
var WRONG_WORDS = ["Nope.", "Not that one, sugar.", "Sorry, darling.", "Good guess. Wrong, but good."];
var RIGHT_PLAIN = ["Right!"], WRONG_PLAIN = ["Not that one."];
function titleCase(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function commas(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ","); }
function capitals(s) { return s.split(" ").map(titleCase).join(" "); }

// opts: save, sass, rng
function WordGame(id, level, opts) {
  this.id = id; this.level = level; this.o = opts; this.save = opts.save; this.rng = opts.rng || Math.random; this.info = WORD_GAME[id]; this.title = this.info.name + ", " + LEVELS[level].name;
  this.round = 0; this.points = id === "points" ? 100 : 0; this.most = 0; this.over = false; this.entry = false; this.lines = []; this.buttons = []; this.prompt = ""; this.hintable = id === "clique"; this.learned = [];
  this.deal();
}
WordGame.prototype = {
  any: function (l) { return l[Math.floor(this.rng() * l.length)]; },
  yes: function () { return this.any(this.o.sass ? RIGHT_WORDS : RIGHT_PLAIN); },
  no: function () { return this.any(this.o.sass ? WRONG_WORDS : WRONG_PLAIN); },
  // Things you have not had yet come first. What was used is remembered for each player.
  fresh: function (key, count, n, ok) {
    var seen = this.save.seen[key] || (this.save.seen[key] = []), all = [], me = this; for (var i = 0; i < count; i++) if (!ok || ok(i)) all.push(i);
    var left = all.filter(function (i) { return seen.indexOf(i) < 0; });
    if (left.length < n) { this.save.seen[key] = seen = seen.filter(function (i) { return all.indexOf(i) < 0; }); var add = shuffled(all.filter(function (i) { return left.indexOf(i) < 0; }), me.rng).slice(0, n - left.length); left = shuffled(left, me.rng).concat(add); }
    else left = shuffled(left, this.rng);
    left = left.slice(0, n); left.forEach(function (i) { if (seen.indexOf(i) < 0) seen.push(i); }); return left;
  },
  // The next card, always from a theme that this game has not had. Cards nobody has seen come first.
  themed: function (key, list, themeOfCard) {
    var used = this.used || (this.used = []), t = themeOfCard || function (x) { return x.theme; }, seen = this.save.seen[key] || [], open = function (i) { return used.indexOf(t(list[i])) < 0; };
    var all = list.map(function (_x, i) { return i; }).filter(open), unseen = all.filter(function (i) { return seen.indexOf(i) < 0; });
    var at; if (unseen.length) at = this.fresh(key, list.length, 1, open)[0]; else { at = this.any(all); this.save.seen[key] = seen.filter(function (i) { return !open(i) || i === at; }); }
    this.theme = t(list[at]); used.push(this.theme); return list[at];
  },
  status: function () { return (this.info.rounds > 1 ? "Round " + (this.round + 1) + " of " + this.info.rounds + ". " : "") + "Theme: " + this.theme + ". " + plural(this.points, "point") + "."; },
  deal: function () {
    var me = this, l = this.level, k = { easy: 0, medium: 1, challenging: 2 }[l], i, n; this.lines = []; this.entry = false; this.tried = {}; this.miss = 0; this.phase = "ask";
    if (this.id === "match") {
      // The words come from the theme of a word search, another one each time.
      n = PAIRS[l]; var T = this.themed("match " + l, MORE_THEMES[l], function (x) { return x.title; }), two = shuffled(T.words, this.rng).slice(0, n).map(capitals);
      this.deck = shuffled(two.concat(two), this.rng).map(function (w) { return { word: w, up: false, done: false }; }); this.pairs = n; this.got = 0; this.misses = 0; this.most = n * 3;
      this.prompt = n + " pairs are hiding in " + n * 2 + " cards."; this.layCards();
    } else if (this.id === "clique") {
      var size = k ? 4 : 3, groups = k === 2 ? 4 : 3, pile = this.themed("pile", PILES);
      var picks = shuffled(pile.groups, this.rng).slice(0, groups).map(function (g) { return { topic: g.topic, words: shuffled(g.words, me.rng).slice(0, size).map(capitals), done: false }; });
      this.groups = picks; this.size = size; this.picked = []; this.named = []; this.chances = 4; this.most += groups * 2; this.cards = shuffled([].concat.apply([], picks.map(function (g) { return g.words; })), this.rng);
      this.prompt = groups + " groups of " + size + " words are hiding here."; this.lay();
    } else if (this.id === "fib") {
      n = 3 + k; var f = this.themed("fibs", FIBS); this.answer = f.fib; this.more = "The truth: " + f.more; this.most += 2;
      this.ask("Which one is the fib?", [f.fib].concat(shuffled(f.truths, this.rng).slice(0, n - 1)));
    } else if (this.id === "passport") {
      var w = this.themed("passport", ORIGINS), langs = []; ORIGINS.forEach(function (o) { if (langs.indexOf(o.from) < 0 && o.from !== w.from && w.not.indexOf(o.from) < 0) langs.push(o.from); });
      this.answer = w.from; this.more = titleCase(w.word) + " comes from " + w.from + ". " + w.story; this.most += 2; this.ask("Which language gave us the word " + w.word + "?", [w.from].concat(shuffled(langs, this.rng).slice(0, [2, 3, 5][k])));
    } else if (this.id === "saying") {
      var s = this.themed("saying", SAYINGS, function (x) { return SAYING_THEME[x[0]]; }), near = [s[0]]; ALIKE.forEach(function (a) { if (a.indexOf(s[0]) >= 0) near = near.concat(a); });
      this.answer = titleCase(s[1]); this.more = titleCase(s[0]) + " means " + s[1] + ". " + s[2]; this.most += 2;
      var others = []; shuffled(SAYINGS, this.rng).forEach(function (x) { if (near.indexOf(x[0]) >= 0 || ALIKE.some(function (a) { return a.indexOf(x[0]) >= 0 && others.some(function (o) { return a.indexOf(o[0]) >= 0; }); })) return; others.push(x); });
      this.ask(titleCase(s[0]) + ". What does that mean?", [this.answer].concat(others.slice(0, [2, 3, 5][k]).map(function (x) { return titleCase(x[1]); })));
    } else if (this.id === "clue") {
      var c = this.themed("clue", CLUES); this.card = c; this.shown = 1; this.worth = 5; this.most += 5; this.answer = c.answer;
      this.choices = shuffled([c.answer].concat(shuffled(CLUES.filter(function (x) { return x.kind === c.kind && x !== c; }), this.rng).slice(0, [3, 5, 8][k]).map(function (x) { return x.answer; })), this.rng);
      this.prompt = { person: "Who am I?", place: "Where am I?", animal: "What animal am I?", thing: "What am I?" }[c.kind]; this.clueButtons();
    } else if (this.id === "first") {
      n = [3, 4, 6][k]; var gap = [60, 20, 4][k], line = this.themed("timeline", TIMELINES).events, list = [];
      while (list.length < n) { list = []; shuffled(line, this.rng).forEach(function (e) { if (list.length < n && list.every(function (x) { return Math.abs(x.year - e.year) >= gap; })) list.push(e); }); }
      this.events = list; this.order = list.slice().sort(function (x, y) { return x.year - y.year; }); this.put = []; this.most += n; this.worth = n; this.prompt = "What came first?"; this.eventButtons();
    } else if (this.id === "number") {
      this.card = this.themed("number", NUMBERS); this.tries = [8, 7, 6][k]; this.most += 5; this.entry = true; this.prompt = this.card.q; this.buttons = []; this.guesses = 0;
    } else {
      this.card = this.themed("trivia " + l, TRIVIA[l], function (x) { return x.about; }); this.phase = "bet"; this.prompt = "How many points do you put on it?";
      this.buttons = [10, 25, 50].filter(function (x) { return x <= me.points || x === 10; }).concat(this.points > 50 ? [this.points] : []).map(function (x) { return { id: "bet" + x, label: x === me.points && x > 50 ? "All " + x + " of them" : x + " points" }; });
    }
  },
  ask: function (prompt, choices) { this.prompt = prompt; this.choices = shuffled(choices, this.rng); this.choiceButtons(); },
  choiceButtons: function () { var me = this; this.buttons = this.choices.map(function (c, i) { return { id: "c" + i, label: c, off: !!me.tried[c] }; }).filter(function (b) { return !b.off; }); },
  clueButtons: function () { this.lines = this.card.clues.slice(0, this.shown).map(function (c, i) { return "Clue " + (i + 1) + ": " + c; }); this.choiceButtons(); if (this.shown < 5) this.buttons.unshift({ id: "clue", label: "Give me another clue" }); },
  eventButtons: function () { var me = this; this.lines = this.put.map(function (e) { return e.year + ": " + e.what + "."; }); this.buttons = this.events.map(function (e, i) { return { id: "e" + i, label: e.what, e: e }; }).filter(function (b) { return me.put.indexOf(b.e) < 0; }); },
  lay: function () {
    var me = this, left = this.cards.filter(function (w) { return !me.groupOf(w).done; });
    this.lines = this.groups.filter(function (g) { return g.done; }).map(function (g) { return titleCase(g.topic) + ": " + g.words.join(", ") + "."; }).concat(this.named.length ? ["Hint: one group is " + this.named.join(", and one is ") + "."] : []);
    this.buttons = left.map(function (w) { var on = me.picked.indexOf(w) >= 0; return { id: "w" + w, label: w, on: on, toggle: true }; }); this.buttons.push({ id: "check", label: "Check my group" });
  },
  // ---- Matching Cards. A card keeps its place and its number all the time.
  layCards: function () {
    var left = this.pairs - this.got; this.lines = [plural(left, "pair") + " left. " + plural(this.got + this.misses, "turn") + " so far."];
    this.buttons = this.deck.map(function (c, i) { var w = c.up || c.done; return { id: "m" + i, card: true, cols: 4, up: c.up, done: c.done, label: "Card " + (i + 1) + (w ? ": " + c.word : "") + (c.done ? ", matched" : ""), show: w ? c.word + (c.done ? ", matched" : "") : String(i + 1) }; });
  },
  flip: function (i) {
    var c = this.deck[i], up = this.deck.filter(function (x) { return x.up; }), name = "Card " + (i + 1) + ", " + c.word + ".";
    if (c.done) return [{ sound: "bump" }, { say: name + " You already matched that one." }];
    if (up.length === 1 && c.up) return [{ sound: "bump" }, { say: name + " It is face up already. Flip another one." }];
    if (up.length !== 1) { up.forEach(function (x) { x.up = false; }); c.up = true; this.layCards(); return [{ sound: "mark" }, { say: name }]; }
    var o = up[0], at = this.deck.indexOf(o) + 1;
    if (o.word !== c.word) { c.up = true; this.misses++; this.score(); this.layCards(); return [{ sound: "wrong" }, { say: name + " No match. Card " + at + " is " + o.word + "." }]; }
    o.up = false; o.done = c.done = true; this.got++; this.score(); var left = this.pairs - this.got;
    if (!left) return this.told("right", name + " " + this.yes() + " That is every pair, in " + plural(this.got + this.misses, "turn") + ".", "");
    this.layCards(); return [{ sound: "right" }, { say: name + " " + this.yes() + " It matches card " + at + ". " + plural(left, "pair") + " left." }];
  },
  // Three points for a pair. As many misses as there are pairs are free, and after that each one costs a point.
  score: function () { this.points = Math.max(this.got, this.got * 3 - Math.max(0, this.misses - this.pairs)); },
  groupOf: function (w) { return this.groups.filter(function (g) { return g.words.indexOf(w) >= 0; })[0]; },
  // What is said when a round begins, or again with R.
  tell: function () {
    var t = this.prompt + " " + (this.lines.length ? this.lines.join(" ") + " " : ""), me = this;
    if (this.phase === "told") return t + "Press Next.";
    if (this.id === "match") { var open = this.buttons.filter(function (b) { return b.up; }); return t + "The cards are in rows of four." + (open.length ? " Face up: " + open.map(function (b) { return b.label; }).join(", and ") + "." : ""); }
    if (this.id === "clique") return t + "The words are: " + this.buttons.filter(function (b) { return b.toggle; }).map(function (b) { return b.label; }).join(", ") + "." + (this.picked.length ? " You picked " + this.picked.join(", ") + "." : "") + " " + plural(this.chances, "miss").replace("misss", "misses") + " left.";
    if (this.entry) return t + "Type a number. " + plural(this.tries - this.guesses, "guess").replace("guesss", "guesses") + " left.";
    return t + this.buttons.map(function (b, i) { return (i + 1) + ": " + b.label + (/[.!?]$/.test(b.label) ? "" : "."); }).join(" ") + (this.id === "points" && this.phase === "bet" ? " You have " + plural(me.points, "point") + "." : "");
  },
  intro: function () { return [{ say: this.title + ". " + this.info.how + " Theme: " + this.theme + ". " + this.tell() }]; },
  // The round is over. The fact is read, and then it waits: nobody is rushed.
  told: function (sound, words, fact) {
    this.phase = "told"; this.entry = false; this.lines = [words, fact].filter(Boolean); if (fact) this.learned.push(this.recap(fact));
    this.buttons = [{ id: "next", label: this.round + 1 < this.info.rounds ? "Next" : "See how you did" }];
    return [{ sound: sound }, { say: words + " " + (fact || "") }];
  },
  // The same fact for the last page, where the question is no longer on the screen.
  recap: function (fact) {
    var c = this.card;
    if (this.id === "fib") return "The fib: " + this.answer + " " + fact;
    if (this.id === "points") return c.q + " " + c.a + ". " + c.more;
    if (this.id === "number") return c.q + " " + commas(c.n) + ". " + c.more;
    if (this.id === "clue") return this.answer + ". " + fact;
    return fact;
  },
  press: function (id) {
    if (this.over || !this.buttons.some(function (b) { return b.id === id; })) return [];
    var me = this;
    if (id === "next") { if (++this.round >= this.info.rounds) return this.finish(); this.deal(); return [{ sound: "click" }, { say: this.status() + " " + this.tell() }]; }
    if (this.id === "match") return this.flip(+id.slice(1));
    if (id === "check") return this.check();
    if (id === "clue") { this.shown++; this.worth--; this.clueButtons(); return [{ sound: "hint" }, { say: this.lines[this.shown - 1] + " Now it is worth " + plural(this.worth, "point") + "." }]; }
    if (id[0] === "w") {
      var w = id.slice(1), at = this.picked.indexOf(w); if (at >= 0) this.picked.splice(at, 1); else if (this.picked.length >= this.size) return [{ sound: "bump" }, { say: "You already have " + this.size + ": " + this.picked.join(", ") + ". Press Check, or let one go." }]; else this.picked.push(w);
      this.lay(); return [{ sound: at >= 0 ? "click" : "mark" }, { say: w + (at >= 0 ? ", let go. " : ", picked. ") + this.picked.length + " of " + this.size + "." + (this.picked.length === this.size ? " Press Check, or the letter C." : "") }];
    }
    if (id[0] === "e") {
      var e = this.events[+id.slice(1)], want = this.order[this.put.length];
      if (e !== want) { this.worth = Math.max(0, this.worth - 1); return [{ sound: "wrong" }, { say: this.no() + " Something came before that." }]; }
      this.put.push(e); this.prompt = "What came next?"; this.eventButtons();
      if (this.buttons.length > 1) return [{ sound: "right" }, { say: this.yes() + " " + e.year + ". What came next?" }];
      this.points += this.worth; return this.told("right", "All in order! " + plural(this.worth, "point") + ".", this.order.map(function (x) { return x.year + ": " + x.what + "."; }).join(" "));
    }
    if (id.slice(0, 3) === "bet") {
      this.bet = +id.slice(3); this.phase = "ask"; this.answer = this.card.a; this.more = "The answer is " + this.card.a + ". " + this.card.more; this.ask(this.card.q, [this.card.a].concat(this.card.wrong)); return [{ sound: "mark" }, { say: this.bet + " points. " + this.tell() }];
    }
    return this.choose(this.choices[+id.slice(1)]);
  },
  choose: function (c) {
    var right = c === this.answer;
    if (this.id === "points") { this.points = Math.max(0, this.points + (right ? this.bet : -this.bet)); var end = (right ? this.yes() + " You win " : this.no() + " You lose ") + this.bet + ". Now you have " + plural(this.points, "point") + "."; if (!this.points) { this.points = 10; end += " I will lend you 10. I am a softie."; } return this.told(right ? "right" : "wrong", end, this.more); }
    if (this.id === "clue") {
      var story = "I am " + this.answer.replace(/^The /, "the ").replace(/^An? /, function (x) { return x.toLowerCase(); }).replace(/^(Octopus|Elephant|Owl)$/, "an $1").replace(/^(Giraffe|Penguin|Bat|Dolphin|Honeybee|Camel|Beaver|Cat|Kangaroo)$/, "a $1") + ".";
      if (right) { this.points += this.worth; return this.told("right", this.yes() + " " + story + " " + plural(this.worth, "point") + ".", this.card.clues[4]); }
      this.tried[c] = true; this.worth = Math.max(0, this.worth - 1); if (this.shown >= 5) return this.told("wrong", this.no() + " " + story, this.card.clues.slice(0, 1).join(" "));
      this.shown++; this.clueButtons(); return [{ sound: "wrong" }, { say: this.no() + " It is not " + c + ". Here is another clue. " + this.lines[this.shown - 1] }];
    }
    if (right) { var p = this.miss ? 1 : 2; this.points += p; return this.told("right", this.yes() + " " + plural(p, "point") + ".", this.more); }
    if (this.level === "easy" && !this.miss) { this.miss = 1; this.tried[c] = true; this.choiceButtons(); return [{ sound: "wrong" }, { say: this.no() + (this.id === "fib" ? " That one is true!" : "") + " Try once more, for one point. " + this.buttons.map(function (b, i) { return (i + 1) + ": " + b.label + (/[.!?]$/.test(b.label) ? "" : "."); }).join(" ") }]; }
    return this.told("wrong", this.no() + (this.id === "fib" ? " That one is true! The fib was: " + this.answer : ""), this.more);
  },
  check: function () {
    var me = this; if (this.picked.length < this.size) return [{ sound: "bump" }, { say: "Pick " + this.size + " words first. You have " + this.picked.length + "." }];
    var counts = this.groups.map(function (g) { return me.picked.filter(function (w) { return g.words.indexOf(w) >= 0; }).length; }), best = Math.max.apply(null, counts), g = this.groups[counts.indexOf(best)];
    if (best === this.size) {
      g.done = true; this.picked = []; this.points += this.named.indexOf(g.topic) >= 0 ? 1 : 2; this.named = this.named.filter(function (t) { return t !== g.topic; }); var left = this.groups.filter(function (x) { return !x.done; });
      if (left.length === 1) { this.points += this.named.length ? 1 : 2; left[0].done = true; return this.told("right", this.yes() + " That group is " + g.topic + ".", "The last group was " + left[0].topic + ": " + left[0].words.join(", ") + "."); }
      this.lay(); return [{ sound: "right" }, { say: this.yes() + " That group is " + g.topic + ". " + plural(left.length, "group") + " to go." }];
    }
    this.chances--; if (!this.chances) return this.told("wrong", "That was the last chance.", "The groups were: " + this.groups.filter(function (x) { return !x.done; }).map(function (x) { return x.topic + ", with " + x.words.join(", "); }).join("; ") + ".");
    return [{ sound: "wrong" }, { say: (best === this.size - 1 ? "So close! Just one word does not belong." : this.no()) + " " + plural(this.chances, "miss").replace("misss", "misses") + " left." }];
  },
  hint: function () {
    if (this.id !== "clique" || this.phase === "told" || this.over) return [{ say: "There are no hints in this game." }];
    var me = this, g = this.groups.filter(function (x) { return !x.done && me.named.indexOf(x.topic) < 0; })[0]; if (!g) return [{ say: "You know all the groups. The rest is up to you." }];
    this.named.push(g.topic); this.lay(); return [{ sound: "hint" }, { say: "One group is " + g.topic + "." }];
  },
  guess: function (text) {
    if (!this.entry) return []; var n = parseInt(String(text).replace(/[,\s]/g, ""), 10), c = this.card; if (!(n >= 0) || n > 1e9) return [{ sound: "bump" }, { say: "Please type a number." }];
    this.guesses++; var off = Math.abs(n - c.n), room = Math.floor(c.n * { easy: 0.1, medium: 0.05, challenging: 0 }[this.level]), truth = "The number is " + commas(c.n) + ". " + c.more, left = this.tries - this.guesses;
    if (off <= room) { var p = Math.max(1, 6 - this.guesses); this.points += p; return this.told("right", (off ? "Close enough, honey!" : "Exactly right!") + " " + plural(p, "point") + ".", truth); }
    if (!left) return this.told("wrong", "That was the last guess.", truth);
    this.lines.push(commas(n) + " is too " + (n < c.n ? "low" : "high") + "."); return [{ sound: n < c.n ? "up" : "down" }, { say: commas(n) + ". " + (n < c.n ? "Higher." : "Lower.") + (off <= Math.max(1, c.n * 0.15) ? " You are close." : "") + " " + plural(left, "guess").replace("guesss", "guesses") + " left." }];
  },
  finish: function () {
    this.over = true; var all = this.save.games[this.id] || (this.save.games[this.id] = {}), old = all[this.level], part = this.id === "points" ? (this.points >= 250 ? 1 : this.points >= 130 ? 0.6 : 0) : this.points / this.most, stars = part >= 0.8 ? 3 : part >= 0.5 ? 2 : 1;
    this.result = { stars: stars, best: !!old && this.points > old.best, first: !old }; all[this.level] = { s: Math.max(stars, old ? old.s : 0), best: Math.max(this.points, old ? old.best : 0), plays: (old ? old.plays : 0) + 1 }; this.save.lastGame = [this.id, this.level];
    return [{ sound: "fanfare" }];
  }
};
// ---- Pages
PAGES.games = function (save) {
  return { title: "Word and trivia games", lines: ["Nine games, three levels each. Every round has its own theme. There is no clock, and most of them teach you something after every answer."], buttons: WORD_GAMES.map(function (g) { var s = save.games[g.id], n = 0; for (var k in s || {}) n += s[k].s; return { label: g.name, desc: g.about + (n ? " " + plural(n, "star") + " of 9." : ""), go: ["game", g.id] }; }).concat([{ label: "Back", go: ["home"] }]), say: "Word and trivia games. Nine games, and no clock. Pick one.", back: ["home"], music: "strut" };
};
PAGES.game = function (save, id) {
  var g = WORD_GAME[id], s = save.games[id] || {};
  return { title: g.name, lines: [g.how], buttons: LEVEL_IDS.map(function (l) { return { label: LEVELS[l].name, desc: GAME_LEVEL[id][l] + (s[l] ? " Your best: " + plural(s[l].s, "star") + ", " + plural(s[l].best, "point") + "." : ""), game: [id, l] }; }).concat([{ label: "Back", go: ["games"] }]), say: g.name + ". " + g.how + " Choose Easy, Medium or Challenging.", back: ["games"], music: "strut" };
};
function gameResult(save, W, user) {
  var R = W.result, comment = W.o.sass ? { 3: "Look at that brain go. Somebody call the newspaper.", 2: "Not bad at all. I am almost impressed.", 1: "You played, you learned, you still look fabulous." }[R.stars] + " " : "";
  var lines = [comment + "You have " + plural(W.points, "point") + (W.id === "points" ? "" : " of " + W.most) + ". " + plural(R.stars, "star") + "!" + (R.best ? " That is your best score so far." : "")]; if (!user) lines.push("You are a guest, so this is not saved. Choose Sign in and save progress to keep it.");
  var said = lines.join(" "), up = LEVEL_IDS[LEVEL_IDS.indexOf(W.level) + 1], b = [{ label: "Play again", game: [W.id, W.level] }];
  if (up) b.push({ label: "Try " + LEVELS[up].name, desc: GAME_LEVEL[W.id][up], game: [W.id, up] }); b.push({ label: "Other games", go: ["games"] }); if (!user) b.push({ label: "Sign in and save progress", act: "account" }); b.push({ label: "Home", go: ["home"] });
  if (W.learned.length && W.id !== "clique") lines.push({ head: "What came up" }); lines = lines.concat(W.id === "clique" ? [] : W.learned);
  return { id: "result", title: "Done: " + W.info.name, lines: lines, buttons: b, say: said, back: ["games"] };
}
