// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Scandal: nine word and trivia games, with 800 puzzles on each level. No clock in any of them, and a little fact after every answer.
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
var EASIER = { easy: "Easy", medium: "Medium", hard: "Hard", challenging: "Challenging" };
var PAIRS = { easy: 6, medium: 8, hard: 10, challenging: 12 };
var GAME_LEVEL = {
  match: { easy: "Six pairs, 12 cards.", medium: "Eight pairs, 16 cards.", hard: "Ten pairs, 20 cards.", challenging: "Twelve pairs, 24 cards." },
  clique: { easy: "Three groups of three words.", medium: "Three groups of four words.", hard: "Four groups of three words.", challenging: "Four groups of four words." },
  fib: { easy: "Three facts, and a second try.", medium: "Four facts, one try.", hard: "Four facts, and a wrong pick costs a point.", challenging: "Five facts, one try." },
  clue: { easy: "Four answers to choose from.", medium: "Six answers to choose from.", hard: "Seven answers to choose from.", challenging: "Nine answers to choose from." },
  first: { easy: "Three moments, far apart.", medium: "Four moments.", hard: "Five moments.", challenging: "Six moments, close together." },
  number: { easy: "Eight guesses. Within 10 percent is fine.", medium: "Seven guesses. Within 5 percent is fine.", hard: "Six guesses. Within 2 percent is fine.", challenging: "Six guesses, and it has to be exact." },
  passport: { easy: "Three languages, and a second try.", medium: "Four languages, one try.", hard: "Five languages, one try.", challenging: "Six languages, one try." },
  saying: { easy: "Three meanings, and a second try.", medium: "Four meanings, one try.", hard: "Five meanings, one try.", challenging: "Six meanings, one try." },
  points: { easy: "Gentle questions.", medium: "Trickier questions.", hard: "Questions that make you think.", challenging: "For the know it alls." }
};
// Meanings that are too much alike to be offered together.
var ALIKE = [["once in a blue moon", "when pigs fly"], ["spill the beans", "let the cat out of the bag"], ["a piece of cake", "pass with flying colors", "a dime a dozen"], ["add fuel to the fire", "make a mountain out of a molehill"], ["under the weather", "feel like a fish out of water"], ["bite the bullet", "burn the midnight oil"], ["turn over a new leaf", "bury the hatchet"], ["barking up the wrong tree", "make a mountain out of a molehill"],
  ["back to the drawing board", "back to square one"], ["see red", "hit the ceiling", "go bananas"], ["head in the clouds", "a storm in a teacup"], ["make a mountain out of a molehill", "a storm in a teacup"], ["out of the blue", "out of left field"], ["strike while the iron is hot", "jump the gun", "at the drop of a hat"], ["up the creek without a paddle", "between a rock and a hard place", "all in the same boat"], ["have a lot on your plate", "snowed under", "too many irons in the fire"], ["by the skin of your teeth", "a close shave", "saved by the bell", "down to the wire"], ["a wild goose chase", "chasing rainbows", "a needle in a haystack"], ["all ears", "keep an eye on"], ["pull yourself up by your bootstraps", "put your nose to the grindstone", "roll up your sleeves"], ["call the shots", "wear the pants in the family"], ["smooth sailing", "a piece of cake"], ["hold your horses", "look before you leap", "haste makes waste"], ["go with the flow", "roll with the punches", "play it by ear"], ["a bad apple", "the black sheep of the family"], ["put all your eggs in one basket", "play with fire"], ["come rain or shine", "leave no stone unturned"], ["tickled pink", "on cloud nine"], ["throw a monkey wrench into the works", "rock the boat", "too many cooks spoil the broth"], ["feeling blue", "crocodile tears"], ["every cloud has a silver lining", "a blessing in disguise"], ["put your cards on the table", "honesty is the best policy", "get something off your chest"], ["on second thought", "read between the lines"], ["pay through the nose", "cost an arm and a leg"], ["all that glitters is not gold", "read between the lines"], ["bite the bullet", "take the bull by the horns", "face the music"], ["reach for the stars", "go the extra mile"], ["sell like hotcakes", "at the drop of a hat"], ["butter someone up", "twist someone's arm"], ["you reap what you sow", "face the music", "two can play at that game"], ["in a nutshell", "get down to brass tacks"], ["have an ax to grind", "have an ace up your sleeve"], ["a wolf in sheep's clothing", "show your true colors"], ["save it for a rainy day", "tighten your belt"], ["make a beeline", "hit the nail on the head"], ["practice makes perfect", "learn the ropes"]];
var RIGHT_WORDS = ["Right!", "Yes, honey!", "That is it!", "Correct, and so stylish.", "You knew that? Of course you did.", "Right on the money."];
var WRONG_WORDS = ["Nope.", "Not that one, sugar.", "Sorry, darling.", "Good guess. Wrong, but good."];
var RIGHT_PLAIN = ["Right!"], WRONG_PLAIN = ["Not that one."];
function titleCase(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
// ---- 800 puzzles on each level of each game. What is in a puzzle depends only on its number, so puzzle 12 is the same for
// everybody. No theme comes twice in one puzzle, no two puzzles have the same questions, and every question gets its turn.
function gameDeck(id, level) {
  if (id === "match") return [PUZZLE_THEMES[level], function (x) { return x.title; }];
  if (id === "saying") return [SAYINGS, function (x) { return SAYING_THEME[x[0]]; }];
  if (id === "points") return [TRIVIA[level], function (x) { return x.about; }];
  return [{ clique: PILES, fib: FIBS, clue: CLUES, first: TIMELINES, number: NUMBERS, passport: ORIGINS }[id], function (x) { return x.theme; }];
}
var GAME_PLANS = {};
function gamePlan(id, level) {
  var key = id + " " + level; if (GAME_PLANS[key]) return GAME_PLANS[key];
  var deck = gameDeck(id, level), list = deck[0], out = [], rng = makeRng(seedOf("game " + key)), by = {}, names = [], had = {}, i;
  if (id === "match") return GAME_PLANS[key] = list.map(function (x) { return [x]; });
  list.forEach(function (x) { var t = deck[1](x); if (!by[t]) { by[t] = { all: [], left: [], uses: 0 }; names.push(t); } by[t].all.push(x); });
  while (out.length < PER_LEVEL) {
    // Themes that had the fewest turns for their size come first, with a little luck.
    var turn = names.map(function (t) { return { t: t, at: (by[t].uses + rng() * 2) / by[t].all.length }; }).sort(function (a, b) { return a.at - b.at; }), pick;
    for (i = 0; ; i++) {
      pick = (i ? shuffled(turn, rng) : turn).slice(0, WORD_GAME[id].rounds).map(function (x) { var T = by[x.t]; if (!T.left.length) T.left = shuffled(T.all, rng); return T.left[0]; });
      var same = pick.map(function (x) { return list.indexOf(x); }).sort().join(); if (!had[same]) { had[same] = 1; break; }
    }
    pick.forEach(function (x) { var T = by[deck[1](x)]; T.left.shift(); T.uses++; }); out.push(shuffled(pick, rng));
  }
  return GAME_PLANS[key] = out;
}
// Every puzzle has a theme of its own, which no other puzzle in the same game has. Each game starts at another place in the list.
function gameTheme(id, level, n) { var at = WORD_GAMES.indexOf(WORD_GAME[id]) * 89; return PUZZLE_THEMES[level][(n - 1 + at) % PER_LEVEL]; }
function plainWords(s) { return s.toLowerCase().replace(/[^a-z ]/g, "").split(" ").filter(function (w) { return w.length > 3 && !/^(words|with|that|from|kinds|things|names)$/.test(w); }).map(function (w) { return w.replace(/s$/, ""); }); }
function trio(l) { return l[0] + ", " + l[1] + " and " + l[2]; }
function gameDone(save, id, level) { var r = (save.games[id] || {})[level]; return r && r.d || {}; }
function gameCount(save, id, level) { return Object.keys(gameDone(save, id, level)).length; }
function nextGame(save, id, level, after) { var d = gameDone(save, id, level); for (var i = 0; i < PER_LEVEL; i++) { var n = ((after || 0) + i) % PER_LEVEL + 1; if (!d[n]) return n; } return 0; }
function commas(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ","); }
function capitals(s) { return s.split(" ").map(titleCase).join(" "); }

// opts: save, sass, rng, and n for the number of the puzzle. Without n it is the next one that is not done.
function WordGame(id, level, opts) {
  this.id = id; this.level = level; this.o = opts; this.save = opts.save; this.rng = opts.rng || Math.random; this.info = WORD_GAME[id]; this.n = opts.n || nextGame(this.save, id, level, 0) || 1; this.plan = gamePlan(id, level)[this.n - 1]; this.title = this.info.name + ", " + LEVELS[level].name + " " + this.n + ": " + gameTheme(id, level, this.n).title; this.used = []; this.own = gameTheme(id, level, this.n); this.rounds = this.info.rounds + (id === "match" ? 0 : 1); this.warm = false;
  this.round = 0; this.points = id === "points" ? 100 : 0; this.most = 0; this.over = false; this.entry = false; this.lines = []; this.buttons = []; this.prompt = ""; this.hintable = id === "clique"; this.learned = [];
  this.deal();
}
WordGame.prototype = {
  any: function (l) { return l[Math.floor(this.rng() * l.length)]; },
  yes: function () { return this.any(this.o.sass ? RIGHT_WORDS : RIGHT_PLAIN); },
  no: function () { return this.any(this.o.sass ? WRONG_WORDS : WRONG_PLAIN); },
  // What this round is about. Everything in it is chosen with this.fix, which is the same each time; only the order is left to luck.
  card_: function () {
    this.fix = makeRng(seedOf("round " + [this.id, this.level, this.n, this.round].join(" "))); var x = this.plan[this.round - (this.id === "match" ? 0 : 1)]; this.theme = gameDeck(this.id, this.level)[1](x); this.used.push(this.theme); return x;
  },
  status: function () { return (this.rounds > 1 ? "Round " + (this.round + 1) + " of " + this.rounds + ". " : "") + "Theme: " + this.theme + ". " + plural(this.points, "point") + "."; },
  // The first round is about the theme of the puzzle: which three words belong to it?
  warmUp: function () {
    var T = this.own, near = plainWords(T.topic + " " + T.title), fix = makeRng(seedOf("theme " + [this.id, this.level, this.n].join(" "))), want = { easy: 2, medium: 3, hard: 4, challenging: 4 }[this.level], had = T.words.slice(), others = [];
    shuffled(PUZZLE_THEMES[this.level], fix).forEach(function (o) {
      if (others.length >= want || o === T || o.words.some(function (w) { return had.indexOf(w) >= 0; }) || plainWords(o.topic + " " + o.title).some(function (w) { return near.indexOf(w) >= 0; })) return;
      others.push(trio(shuffled(o.words, fix).map(capitals))); had = had.concat(o.words);
    });
    this.warm = true; this.theme = T.topic.charAt(0).toUpperCase() + T.topic.slice(1); this.answer = trio(shuffled(T.words, fix).map(capitals)); this.more = this.answer + " belong to the theme, " + this.theme + "."; this.most += 2;
    this.ask("Which three words belong to this theme?", [this.answer].concat(others));
  },
  deal: function () {
    var me = this, l = this.level, k = LEVEL_IDS.indexOf(l), i, n; this.lines = []; this.entry = false; this.tried = {}; this.miss = 0; this.phase = "ask"; this.warm = false; if (!this.round && this.id !== "match") return this.warmUp();
    if (this.id === "match") {
      // The words come from the theme of the word search with the same number. The cards lie in a new order each time.
      n = PAIRS[l]; var T = this.card_(), two = shuffled(T.words, this.fix).slice(0, n).map(capitals);
      this.deck = shuffled(two.concat(two), this.rng).map(function (w) { return { word: w, up: false, done: false }; }); this.pairs = n; this.got = 0; this.misses = 0; this.most = n * 3;
      this.prompt = n + " pairs are hiding in " + n * 2 + " cards."; this.layCards();
    } else if (this.id === "clique") {
      var size = [3, 4, 3, 4][k], groups = [3, 3, 4, 4][k], pile = this.card_();
      var picks = shuffled(pile.groups, this.fix).slice(0, groups).map(function (g) { return { topic: g.topic, words: shuffled(g.words, me.fix).slice(0, size).map(capitals), done: false }; });
      this.groups = picks; this.size = size; this.picked = []; this.named = []; this.chances = 4; this.most += groups * 2; this.cards = shuffled([].concat.apply([], picks.map(function (g) { return g.words; })), this.rng);
      this.prompt = groups + " groups of " + size + " words are hiding here."; this.lay();
    } else if (this.id === "fib") {
      n = [3, 4, 4, 5][k]; var f = this.card_(); this.answer = f.fib; this.more = "The truth: " + f.more; this.most += 2;
      this.ask("Which one is the fib?", [f.fib].concat(shuffled(f.truths, this.fix).slice(0, n - 1)));
    } else if (this.id === "passport") {
      var w = this.card_(), langs = []; ORIGINS.forEach(function (o) { if (langs.indexOf(o.from) < 0 && o.from !== w.from && w.not.indexOf(o.from) < 0) langs.push(o.from); });
      this.answer = w.from; this.more = titleCase(w.word) + " comes from " + w.from + ". " + w.story; this.most += 2; this.ask("Which language gave us the word " + w.word + "?", [w.from].concat(shuffled(langs, this.fix).slice(0, [2, 3, 4, 5][k])));
    } else if (this.id === "saying") {
      var s = this.card_(), near = [s[0]]; ALIKE.forEach(function (a) { if (a.indexOf(s[0]) >= 0) near = near.concat(a); });
      this.answer = titleCase(s[1]); this.more = titleCase(s[0]) + " means " + s[1] + ". " + s[2]; this.most += 2;
      var others = []; shuffled(SAYINGS, this.fix).forEach(function (x) { if (near.indexOf(x[0]) >= 0 || ALIKE.some(function (a) { return a.indexOf(x[0]) >= 0 && others.some(function (o) { return a.indexOf(o[0]) >= 0; }); })) return; others.push(x); });
      this.ask(titleCase(s[0]) + ". What does that mean?", [this.answer].concat(others.slice(0, [2, 3, 4, 5][k]).map(function (x) { return titleCase(x[1]); })));
    } else if (this.id === "clue") {
      var c = this.card_(); this.card = c; this.shown = 1; this.worth = 5; this.most += 5; this.answer = c.answer;
      this.choices = shuffled([c.answer].concat(shuffled(CLUES.filter(function (x) { return x.kind === c.kind && x !== c; }), this.fix).slice(0, [3, 5, 6, 8][k]).map(function (x) { return x.answer; })), this.rng);
      this.prompt = { person: "Who am I?", place: "Where am I?", animal: "What animal am I?", thing: "What am I?" }[c.kind]; this.clueButtons();
    } else if (this.id === "first") {
      n = [3, 4, 5, 6][k]; var gap = [60, 20, 10, 4][k], line = this.card_().events, list = [];
      while (list.length < n) { list = []; shuffled(line, this.fix).forEach(function (e) { if (list.length < n && list.every(function (x) { return Math.abs(x.year - e.year) >= gap; })) list.push(e); }); }
      this.events = shuffled(list, this.rng); this.order = list.slice().sort(function (x, y) { return x.year - y.year; }); this.put = []; this.most += n; this.worth = n; this.prompt = "What came first?"; this.eventButtons();
    } else if (this.id === "number") {
      this.card = this.card_(); this.tries = [8, 7, 6, 6][k]; this.most += 5; this.entry = true; this.prompt = this.card.q; this.buttons = []; this.guesses = 0;
    } else {
      this.card = this.card_(); this.phase = "bet"; this.prompt = "How many points do you put on it?";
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
    if (this.id === "clique" && !this.warm) return t + "The words are: " + this.buttons.filter(function (b) { return b.toggle; }).map(function (b) { return b.label; }).join(", ") + "." + (this.picked.length ? " You picked " + this.picked.join(", ") + "." : "") + " " + plural(this.chances, "miss").replace("misss", "misses") + " left.";
    if (this.entry) return t + "Type a number. " + plural(this.tries - this.guesses, "guess").replace("guesss", "guesses") + " left.";
    return t + this.buttons.map(function (b, i) { return (i + 1) + ": " + b.label + (/[.!?]$/.test(b.label) ? "" : "."); }).join(" ") + (this.id === "points" && this.phase === "bet" ? " You have " + plural(me.points, "point") + "." : "");
  },
  intro: function () { return [{ say: this.title + ". " + this.info.how + " Theme: " + this.theme + ". " + this.tell() }]; },
  // The round is over. The fact is read, and then it waits: nobody is rushed.
  told: function (sound, words, fact) {
    this.phase = "told"; this.entry = false; this.lines = [words, fact].filter(Boolean); if (fact) this.learned.push(this.recap(fact));
    this.buttons = [{ id: "next", label: this.round + 1 < this.rounds ? "Next" : "See how you did" }];
    return [{ sound: sound }, { say: words + " " + (fact || "") }];
  },
  // The same fact for the last page, where the question is no longer on the screen.
  recap: function (fact) {
    var c = this.card;
    if (this.warm) return fact;
    if (this.id === "fib") return "The fib: " + this.answer + " " + fact;
    if (this.id === "points") return c.q + " " + c.a + ". " + c.more;
    if (this.id === "number") return c.q + " " + commas(c.n) + ". " + c.more;
    if (this.id === "clue") return this.answer + ". " + fact;
    return fact;
  },
  press: function (id) {
    if (this.over || !this.buttons.some(function (b) { return b.id === id; })) return [];
    var me = this;
    if (id === "next") { if (++this.round >= this.rounds) return this.finish(); this.deal(); return [{ sound: "click" }, { say: this.status() + " " + this.tell() }]; }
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
    if (this.warm && this.id === "points") { if (right) this.points += 10; return this.told(right ? "right" : "wrong", right ? this.yes() + " You win 10. Now you have " + plural(this.points, "point") + "." : this.no(), this.more); }
    if (this.id === "points") { this.points = Math.max(0, this.points + (right ? this.bet : -this.bet)); var end = (right ? this.yes() + " You win " : this.no() + " You lose ") + this.bet + ". Now you have " + plural(this.points, "point") + "."; if (!this.points) { this.points = 10; end += " I will lend you 10. I am a softie."; } return this.told(right ? "right" : "wrong", end, this.more); }
    if (this.id === "clue" && !this.warm) {
      var story = "I am " + (this.card.kind === "animal" ? (/^[AEIOU]/.test(this.answer) ? "an " : "a ") + this.answer : this.answer.replace(/^(The|An?) /, function (x) { return x.toLowerCase(); })) + ".";
      if (right) { this.points += this.worth; return this.told("right", this.yes() + " " + story + " " + plural(this.worth, "point") + ".", this.card.clues[4]); }
      this.tried[c] = true; this.worth = Math.max(0, this.worth - 1); if (this.shown >= 5) return this.told("wrong", this.no() + " " + story, this.card.clues.slice(0, 1).join(" "));
      this.shown++; this.clueButtons(); return [{ sound: "wrong" }, { say: this.no() + " It is not " + c + ". Here is another clue. " + this.lines[this.shown - 1] }];
    }
    if (right) { var p = this.miss ? 1 : 2; this.points += p; return this.told("right", this.yes() + " " + plural(p, "point") + ".", this.more); }
    if (this.level === "easy" && !this.miss) { this.miss = 1; this.tried[c] = true; this.choiceButtons(); return [{ sound: "wrong" }, { say: this.no() + (this.id === "fib" && !this.warm ? " That one is true!" : "") + " Try once more, for one point. " + this.buttons.map(function (b, i) { return (i + 1) + ": " + b.label + (/[.!?]$/.test(b.label) ? "" : "."); }).join(" ") }]; }
    var cost = this.id === "fib" && this.level === "hard" && !this.warm && this.points > 0; if (cost) this.points--;
    return this.told("wrong", this.no() + (this.id === "fib" && !this.warm ? " That one is true! The fib was: " + this.answer : "") + (cost ? " You lose a point." : ""), this.more);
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
    if (this.id !== "clique" || this.warm || this.phase === "told" || this.over) return [{ say: "There are no hints here." }];
    var me = this, g = this.groups.filter(function (x) { return !x.done && me.named.indexOf(x.topic) < 0; })[0]; if (!g) return [{ say: "You know all the groups. The rest is up to you." }];
    this.named.push(g.topic); this.lay(); return [{ sound: "hint" }, { say: "One group is " + g.topic + "." }];
  },
  guess: function (text) {
    if (!this.entry) return []; var n = parseInt(String(text).replace(/[,\s]/g, ""), 10), c = this.card; if (!(n >= 0) || n > 1e9) return [{ sound: "bump" }, { say: "Please type a number." }];
    this.guesses++; var off = Math.abs(n - c.n), room = Math.floor(c.n * { easy: 0.1, medium: 0.05, hard: 0.02, challenging: 0 }[this.level]), truth = "The number is " + commas(c.n) + ". " + c.more, left = this.tries - this.guesses;
    if (off <= room) { var p = Math.max(1, 6 - this.guesses); this.points += p; return this.told("right", (off ? "Close enough, honey!" : "Exactly right!") + " " + plural(p, "point") + ".", truth); }
    if (!left) return this.told("wrong", "That was the last guess.", truth);
    this.lines.push(commas(n) + " is too " + (n < c.n ? "low" : "high") + "."); return [{ sound: n < c.n ? "up" : "down" }, { say: commas(n) + ". " + (n < c.n ? "Higher." : "Lower.") + (off <= Math.max(1, c.n * 0.15) ? " You are close." : "") + " " + plural(left, "guess").replace("guesss", "guesses") + " left." }];
  },
  finish: function () {
    this.over = true; var all = this.save.games[this.id] || (this.save.games[this.id] = {}), old = all[this.level], part = this.id === "points" ? (this.points >= 250 ? 1 : this.points >= 130 ? 0.6 : 0) : this.points / this.most, stars = part >= 0.8 ? 3 : part >= 0.5 ? 2 : 1;
    this.result = { stars: stars, best: !!old && this.points > old.best, first: !old }; var d = old && old.d || {}; d[this.n] = Math.max(stars, d[this.n] || 0); all[this.level] = { s: Math.max(stars, old ? old.s : 0), best: Math.max(this.points, old ? old.best : 0), plays: (old ? old.plays : 0) + 1, o: old ? old.o || 0 : 0, d: d }; this.save.lastGame = [this.id, this.level];
    return [{ sound: "fanfare" }];
  }
};
// ---- Pages
PAGES.games = function (save) {
  return { title: "Word and trivia games", lines: ["Nine games, with 800 puzzles on each level of every game. Every puzzle has its own theme, and the first round is about it. There is no clock, and most of them teach you something after every answer."], buttons: WORD_GAMES.map(function (g) { var n = 0; LEVEL_IDS.forEach(function (l) { n += gameCount(save, g.id, l); }); return { label: g.name, desc: g.about + (n ? " " + plural(n, "puzzle") + " done." : ""), go: ["game", g.id] }; }).concat([{ label: "Back", go: ["home"] }]), say: "Word and trivia games. Nine games, and no clock. Pick one.", back: ["home"], music: "strut" };
};
PAGES.game = function (save, id) {
  var g = WORD_GAME[id], s = save.games[id] || {};
  return { title: g.name, lines: [g.how], buttons: LEVEL_IDS.map(function (l) { return { label: LEVELS[l].name, desc: GAME_LEVEL[id][l] + " " + gameCount(save, id, l) + " of " + PER_LEVEL + " puzzles done." + (s[l] ? " Your best: " + plural(s[l].best, "point") + "." : ""), go: ["gamelevel", id, l] }; }).concat([{ label: "Back", go: ["games"] }]), say: g.name + ". " + g.how + " Choose Easy, Medium or Challenging.", back: ["games"], music: "strut" };
};
PAGES.gamelevel = function (save, id, l) {
  var g = WORD_GAME[id], name = g.name + ", " + LEVELS[l].name, n = nextGame(save, id, l, 0), d = gameDone(save, id, l), b = [], left = [], i, t = GAME_LEVEL[id][l] + " You have done " + gameCount(save, id, l) + " of " + PER_LEVEL + " puzzles.";
  if (n) b.push({ label: "Play the next one: " + n + ", " + themeText(gameTheme(id, l, n)), game: [id, l, n] });
  for (i = 1; i <= PER_LEVEL; i++) if (!d[i] && i !== n) left.push(i);
  if (left.length) b.push({ label: "Surprise me", desc: "A puzzle you have not done", game: [id, l, left[Math.floor(Math.random() * left.length)]] });
  pageButtons(b, function (x) { return d[x]; }, ["gamelist", id, l]);
  b.push({ label: "Back", go: ["game", id] });
  return { title: name, lines: [t, "All puzzles are open. Play them in any order."], buttons: b, say: name + ". " + t, back: ["game", id], music: "strut" };
};
PAGES.gamelist = function (save, id, l, a) {
  var d = gameDone(save, id, l), b = [], name = WORD_GAME[id].name + ", " + LEVELS[l].name, end = a + PER_PAGE - 1;
  for (var n = a; n <= end; n++) b.push({ label: n + ". " + themeText(gameTheme(id, l, n)) + (d[n] ? ". Done, " + plural(d[n], "star") : ""), game: [id, l, n] });
  moreButtons(b, a, ["gamelist", id, l]); b.push({ label: "Back", go: ["gamelevel", id, l] });
  return { title: name + ", puzzles " + a + " to " + end, lines: [], buttons: b, say: name + ", puzzles " + a + " to " + end + ". Pick one.", back: ["gamelevel", id, l], music: "strut" };
};
function gameResult(save, W, user) {
  var R = W.result, comment = W.o.sass ? { 3: "Look at that brain go. Somebody call the newspaper.", 2: "Not bad at all. I am almost impressed.", 1: "You played, you learned, you still look fabulous." }[R.stars] + " " : "";
  var lines = [comment + "You have " + plural(W.points, "point") + (W.id === "points" ? "" : " of " + W.most) + ". " + plural(R.stars, "star") + "!" + (R.best ? " That is your best score so far." : ""), "You have done " + gameCount(save, W.id, W.level) + " of " + PER_LEVEL + " " + LEVELS[W.level].name.toLowerCase() + " puzzles in this game."]; if (!user) lines.push("You are a guest, so this is not saved. Choose Sign in and save progress to keep it.");
  var said = lines.join(" "), up = LEVEL_IDS[LEVEL_IDS.indexOf(W.level) + 1], n = nextGame(save, W.id, W.level, W.n), b = []; if (n) b.push({ label: "Next puzzle: " + n + ", " + themeText(gameTheme(W.id, W.level, n)), game: [W.id, W.level, n] });
  b.push({ label: "Play this one again", game: [W.id, W.level, W.n] }, { label: "More " + LEVELS[W.level].name.toLowerCase() + " puzzles", go: ["gamelevel", W.id, W.level] });
  if (up) b.push({ label: "Try " + LEVELS[up].name, desc: GAME_LEVEL[W.id][up], go: ["gamelevel", W.id, up] }); b.push({ label: "Other games", go: ["games"] }); if (!user) b.push({ label: "Sign in and save progress", act: "account" }); b.push({ label: "Home", go: ["home"] });
  if (W.learned.length && W.id !== "clique") lines.push({ head: "What came up" }); lines = lines.concat(W.id === "clique" ? [] : W.learned);
  return { id: "result", title: "Done: " + W.title, lines: lines, buttons: b, say: said, back: ["gamelevel", W.id, W.level] };
}
