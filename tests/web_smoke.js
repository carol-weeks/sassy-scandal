// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests the phone, Windows and web app on a hidden display: electron tests/web_smoke.js
// Speech is a list; sound is muted. SHOTS=folder saves pictures of a few pages.
const { app, BrowserWindow } = require("electron");
const fs = require("fs"), os = require("os"), path = require("path");
app.commandLine.appendSwitch("mute-audio");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "ss-")));
app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 460, height: 860, show: false }), errors = []; let out;
  win.webContents.on("console-message", (e, level, message) => { const m = e.message || message, l = e.level !== undefined ? e.level : level; if (l === "error" || l === 3 || l === "warning" || l === 2) errors.push(m); });
  const js = code => win.webContents.executeJavaScript("(async () => {" + code + "})()");
  const shot = async name => { if (process.env.SHOTS) { await new Promise(r => setTimeout(r, 250)); fs.writeFileSync(path.join(process.env.SHOTS, name + ".png"), (await win.webContents.capturePage()).toPNG()); } };
  try {
    await win.loadFile(path.join(__dirname, "..", "www", "index.html"));
    await js(`window.tick = ms => new Promise(r => setTimeout(r, ms));
      window.said = []; speechSynthesis.speak = u => said.push(u.text); speechSynthesis.cancel = () => {};
      window.ok = (c, m) => { if (!c) throw new Error(m + " (on " + document.title + ")"); };
      window.go = t => { const l = [...document.querySelectorAll("#main button")], b = l.find(b => b.textContent === t) || l.find(b => b.textContent.startsWith(t)); ok(b, "no button " + t); b.click(); };
      window.key = k => document.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));
      window.inp = () => [...document.querySelectorAll("#main input")];
      window.saved = () => JSON.parse(localStorage.getItem("sassyscandal")).users;`);
    out = await js(`
      window.heard = []; const realSay = SassyVoice.say; SassyVoice.say = (t, u, r, w) => { heard.push(typeof t === "string" ? t : sayText(t)); realSay(t, u, r, w); };
      go("Sign up"); go("Make my player"); ok(heard.at(-1).includes("type a name"), "empty name refused");
      inp()[0].value = " Rose  Lee "; inp()[1].value = inp()[2].value = "pw1"; go("Make my player"); await tick(250); ok(saved()["Rose Lee"], "player saved"); ok(document.title.startsWith("Sassy Scandal: Rose Lee"), "home");
      go("Sign out"); go("Sign in as Rose Lee"); inp()[0].value = "no"; go("Sign in"); await tick(150); ok(document.title.startsWith("Password"), "wrong password refused"); inp()[0].value = "pw1"; go("Sign in"); await tick(150); ok(document.title.startsWith("Sassy Scandal: Rose"), "signed in");
      const save1 = () => saved()["Rose Lee"].save, endOf = w => [w.r + w.dr * (w.w.length - 1), w.c + w.dc * (w.w.length - 1)], cell = (r, c) => cells[r * G.p.size + c];
      const walk = (r, c) => { while (G.r !== r) key(G.r < r ? "ArrowDown" : "ArrowUp"); while (G.c !== c) key(G.c < c ? "ArrowRight" : "ArrowLeft"); };
      // With the keyboard, every level.
      for (const l of ["Easy", "Medium", "Hard", "Challenging"]) {
        go(l); go("Play the next one"); ok(document.activeElement === gridEl, "focus on the letters"); ok(heard.at(-1).includes("Find these"), "intro");
        key("ArrowRight"); ok(heard.at(-1).trim() === G.p.grid[0][1], "a letter is said"); key("1"); ok(heard.at(-1).startsWith("Row 1."), "row"); key("1"); ok(heard.at(-1).includes("backwards"), "row backwards"); key("6"); ok(heard.at(-1).includes("as in"), "where");
        const g = G; while (!g.over) { const w = g.left()[0], e = endOf(w); walk(w.r, w.c); key(" "); walk(...e); key(" "); ok(g.found[w.w], "found " + w.show); if (g.left().length === 3 && l === "Medium") { key("Escape"); ok(save1().now["medium 1"].found.length === 6, "kept"); key("Escape"); go("Keep going"); ok(G.again && G.left().length === 3, "goes on"); break; } }
        while (!G.over) { const w = G.left()[0]; run(G.choose(w.r, w.c, ...endOf(w))); }
        await tick(2400); ok(document.title.startsWith("Puzzle done"), "result"); ok(save1().done[l.toLowerCase()][1].s === 3, "stars saved"); key("Escape");
      }
      // The word list: W, the arrows, and back with W or Escape. Found words are left out.
      for (const v of [true, false]) { if (S.speech !== v) key("F2"); startGame("easy", v ? 11 : 12); { const w = G.left()[0]; run(G.choose(w.r, w.c, ...endOf(w))); } const on = () => document.activeElement._w, st = () => document.getElementById("status").textContent.trim(), l = G.left(), back = () => gridEl.contains(document.activeElement);
        key("w"); ok(on() === l[0] && st().startsWith("Words to look for, 5 left: " + l[0].show), "W opens the list"); if (v) ok(heard.at(-1).includes(l[4].show), "the list is read"); key("ArrowDown"); ok(on() === l[1], "next word"); if (v) ok(heard.at(-1) === l[1].show + ", 2 of 5.", "word is read"); key("End"); key("ArrowDown"); ok(on() === l[4] && st() === "Last word.", "last word"); key("Home"); key("ArrowUp"); ok(on() === l[0] && st() === "First word.", "first word");
        key("w"); ok(back(), "W goes back"); key("w"); key("Escape"); ok(back() && G, "Escape goes back to the letters"); document.dispatchEvent(new KeyboardEvent("keydown", { key: "W", shiftKey: true, bubbles: true })); ok(back() && (G.letter() === "W" || !G.p.grid.some(r => [...r].includes("W"))), "Shift and W jumps"); key("W"); ok(on() === l[0], "W with Caps Lock"); document.activeElement.click(); ok(G.r === l[0].r && G.c === l[0].c, "hint from the list"); key("w"); ok(back() && G.r === l[0].r, "back at the hint"); key("Escape"); ok(!G, "Escape leaves"); }
      key("F2"); ok(S.speech, "voice on again");
      // With a mouse or finger: drag, then two clicks, then hints.
      startGame("medium", 5); { const w = G.left()[0], e = endOf(w), at = (r, c) => { const b = cell(r, c).getBoundingClientRect(); return { clientX: b.x + b.width / 2, clientY: b.y + b.height / 2, bubbles: true }; };
        window.scrollTo(0, 0); cell(w.r, w.c).dispatchEvent(new PointerEvent("pointerdown", at(w.r, w.c))); cell(...e).dispatchEvent(new PointerEvent("pointermove", at(...e))); ok(linesEl.querySelector(".pick"), "band while dragging"); cell(...e).dispatchEvent(new PointerEvent("pointerup", at(...e))); ok(G.found[w.w], "dragged " + w.show); await tick(450);
        const v = G.left()[0]; cell(...endOf(v)).click(); cell(v.r, v.c).click(); ok(G.found[v.w], "two clicks"); ok(linesEl.querySelectorAll(".found").length === 2, "two bands"); ok(wordEls.filter(b => b.classList.contains("done")).length === 2, "two words crossed out");
        const h = G.left()[0]; wordEls.find(b => b._w === h).click(); ok(heard.at(-1).includes("starts at") && G.r === h.r, "hint"); wordEls.find(b => b._w === h).click(); ok(heard.at(-1).includes("goes"), "hint 2"); ok(cells[0].getBoundingClientRect().width > 24, "letters are big enough to touch"); }
      // With the voice off: each letter takes the focus, messages go to the live line.
      key("F2"); ok(!S.speech && document.getElementById("status").getAttribute("aria-live") === "assertive", "voice off"); { const n = heard.length; walk(4, 4); ok(document.activeElement === cell(4, 4) && cell(4, 4).getAttribute("aria-label")[0] === G.p.grid[4][4], "focus on the letter"); key("2"); ok(document.getElementById("status").textContent.startsWith("Column 5."), "column in the live line"); ok(heard.length === n, "the app is quiet"); } key("F2"); ok(S.speech && document.activeElement === gridEl, "voice on"); key("Escape"); key("Escape");
      go("Choose by theme"); go("Z"); go("Zoo animals"); ok(G.p.about === "zoo animals", "theme"); key("Escape"); key("Escape"); go("My scores"); key("Escape"); go("How to play"); key("Escape");
      go("Settings"); { const r = document.getElementById("s_reader"), pick = v => { r.value = v; r.dispatchEvent(new Event("change")); }; ok(document.activeElement === r && r.value === "0", "who reads comes first"); pick("1"); ok(!S.speech && P.reader && !saved()["Rose Lee"].settings.speech, "screen reader chosen"); ok(document.getElementById("status").getAttribute("aria-live") === "assertive" && document.getElementById("status").textContent.includes("screen reader reads"), "live line"); key("F2"); ok(S.speech && r.value === "0" && !P.reader, "F2 goes back to the voice"); pick("1"); const keep = user; signInPage(); ok(!S.speech, "sign in page is quiet"); useProfile(null); ok(!S.speech, "guest is quiet"); setReader(false); useProfile(keep); setReader(false); go("Settings"); } document.getElementById("s_contrast").click(); ok(document.body.classList.contains("contrast"), "contrast"); document.getElementById("s_contrast").click(); document.getElementById("s_sass").click(); ok(!saved()["Rose Lee"].settings.sass, "sass off"); key("Escape");
      // Every word and trivia game, on every level.
      go("Word and trivia games"); go("Spot the Fib"); go("Easy"); go("Puzzles 41 to 80"); go("42."); ok(W.n === 42, "puzzle 42"); key("Escape"); go("Play the next one"); ok(W.n === 1, "puzzle 1"); ok(document.activeElement === wb[0], "focus on the first answer"); key("ArrowDown"); ok(document.activeElement === wb[1], "arrows move"); key("r"); ok(heard.at(-1).includes("Which three words belong"), "repeat the theme round"); while (W.phase !== "told") key("1"); key("n"); key("r"); ok(heard.at(-1).includes("Which one is the fib"), "repeat"); key("Escape"); ok(document.title.startsWith("Spot the Fib"), "back to the game");
      for (const g of WORD_GAMES) for (const l of LEVEL_IDS) { startWords(g.id, l); const w = W; for (let i = 0; !w.over; i++) { ok(i < 300, "never ends"); ok(wb.length === w.buttons.length, "buttons");
        if (w.entry) { ok(document.activeElement === wp.input, "number field"); wp.input.value = i % 2 ? w.card.n : 1; go("Guess"); } else if (g.id === "clique" && !w.warm && w.phase !== "told") { const q = w.groups.find(x => !x.done); for (const c of q.words) { const b = wb.find(x => x._b.id === "w" + c); b.focus(); b.click(); ok(wb.find(x => x._b.id === "w" + c).getAttribute("aria-pressed") === "true" && document.activeElement._b.id === "w" + c, "picked"); } key("c"); }
        else if (g.id === "match" && w.phase !== "told") { const d = w.deck, a = d.findIndex(x => !x.done), b = d.findIndex((x, j) => j > a && (i ? x.word === d[a].word : x.word !== d[a].word)); wb[a].focus(); wb[a].click(); ok(document.activeElement === wb[a] && wb[a].textContent === d[a].word && wb[a].getAttribute("aria-label").includes(d[a].word), "card flipped in place");
          if (!i) { wb[0].focus(); key("ArrowDown"); ok(document.activeElement === wb[4], "down a row"); key("ArrowRight"); ok(document.activeElement === wb[5], "right"); key("ArrowUp"); key("ArrowUp"); ok(document.activeElement === wb[1] && heard.at(-1).includes("Top row"), "top"); } wb[b].focus(); wb[b].click(); }
        else if (w.phase === "told") { ok(document.activeElement === wb[0], "focus on Next"); key("n"); } else if (g.id === "first" && !w.warm) key(String(w.buttons.findIndex(b => b.e === w.order[w.put.length]) + 1)); else key("1"); }
        ok(document.title.startsWith("Done: "), "result " + g.id); }
      ok(Object.keys(saved()["Rose Lee"].save.games).length === 9, "games saved"); go("Home"); go("My scores"); key("Escape");
      // The recorded letters really load and play.
      SassyVoice.said.length = 0; say([{ l: "QZ" }, "Done now."], true); for (let i = 0; i < 80 && SassyVoice.said.length < 2; i++) await tick(50); ok(SassyVoice.said[0] === "q" && SassyVoice.said[1] === "z" && !SassyVoice.state().failed, "letters play " + JSON.stringify([SassyVoice.said, SassyVoice.state()]));
      ok(heard.every(t => !/undefined|NaN|object/.test(t)), "spoken words"); return heard.length + " things spoken";`);
    for (const [n, code] of [["home", "homePage()"], ["topics", "open('topics')"], ["gamelevel", "open('gamelevel','fib','easy')"], ["gamelist", "open('gamelist','passport','medium',41)"], ["easy", "startGame('easy',3);const w=G.left();run(G.choose(w[0].r,w[0].c,w[0].r+w[0].dr*(w[0].w.length-1),w[0].c+w[0].dc*(w[0].w.length-1)));G.mark();G.r=5;refresh()"], ["challenging", "startGame('challenging',3);for(const w of G.left().slice(0,7))G.choose(w.r,w.c,w.r+w.dr*(w.w.length-1),w.c+w.dc*(w.w.length-1));refresh()"], ["contrast", "S.contrast=true;applyLooks();refresh()"]]) { await js(code); await shot(n); }
    await js("S.contrast=false;applyLooks();startWords('clique','medium')"); await shot("theme"); await js("while(W.phase!=='told')key('1');key('n');for(const c of W.groups[0].words.slice(0,3))runWords(W.press('w'+c))"); await shot("clique"); await js("startWords('match','challenging');{const d=W.deck;for(let i=0;i<5;i++){const a=d.findIndex(x=>!x.done);runWords(W.press('m'+a));runWords(W.press('m'+d.findIndex((x,j)=>j>a&&x.word===d[a].word)))}runWords(W.press('m'+d.findIndex(x=>!x.done)))}"); await shot("match"); await js("startWords('passport','medium');key('1')"); await shot("passport");
    if (process.env.SHOTS) { win.setSize(1000, 780); await js("S.contrast=false;applyLooks()"); await shot("wide"); }
  } catch (e) { errors.push(String(e && e.message || e)); }
  console.log(errors.length ? "WEB FAIL " + errors.join("\n") : "WEB OK " + out); app.exit(errors.length ? 1 : 0);
});
