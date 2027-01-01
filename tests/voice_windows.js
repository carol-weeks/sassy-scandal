// SPDX-License-Identifier: AGPL-3.0-or-later
// Tests the real Windows program and its voice engine, on Linux, on a hidden display, with no sound:
//   mkdir T; cp -r windows/app/. T; cp -r www T/www; tools/get_voices.sh linux T
//   LD_LIBRARY_PATH=T/node_modules/sherpa-onnx-linux-x64 electron tests/voice_windows.js T      (WAVS=folder keeps what was said)
const { app } = require("electron"), fs = require("fs"), os = require("os"), path = require("path");
const dir = path.resolve(process.argv[process.argv.length - 1]), wavs = process.env.WAVS;
app.commandLine.appendSwitch("mute-audio");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "ssw-")));
const end = m => { console.log(m); app.exit(/^VOICE OK/.test(m) ? 0 : 1); };
setTimeout(() => end("VOICE FAIL too slow"), 50000);
app.on("browser-window-created", (_e, win) => {
  const send = win.webContents.send.bind(win.webContents); let count = 0;
  win.webContents.send = (name, id, wav, ms) => { if (name === "voice" && wav) { count++; if (wavs) fs.writeFileSync(path.join(wavs, "win" + String(id).padStart(3, "0") + ".wav"), Buffer.from(wav)); } send(name, id, wav, ms); };
  win.webContents.on("did-finish-load", async () => {
    try {
      const out = await win.webContents.executeJavaScript(`(async () => {
        const tick = ms => new Promise(r => setTimeout(r, ms)), until = async (f, m) => { for (let i = 0; i < 400; i++) { if (f()) return; await tick(50); } throw new Error(m + " " + JSON.stringify([SassyVoice.said, SassyVoice.state()])); };
        if (!PIPER) throw new Error("no Piper"); useProfile(null); await until(() => SassyVoice.said.length > 1, "the home page speaks");
        S.rate = 1.6; startGame("easy", 1); if (SassyVoice.said.length > 5) throw new Error("old words go on");
        SassyVoice.said.length = 0; await until(() => SassyVoice.said.some(t => t.includes("top left letter")), "a puzzle"); await until(() => SassyVoice.said.at(-1) === G.p.grid[0][0].toLowerCase(), "the first letter");
        settingsPage(); const v = document.getElementById("s_voice"); if (!v || v.options.length !== 2) throw new Error("no voice choice"); v.selectedIndex = 1; v.dispatchEvent(new Event("change")); if (S.voice !== "joe") throw new Error("joe not chosen");
        await until(() => SassyVoice.said.some(t => t.includes("my name is Joe")), "Joe speaks");
        SassyVoice.said.length = 0; say([{ l: "CAT" }, "Middle."], true); await until(() => SassyVoice.said.length === 4, "letters and a new word"); if (SassyVoice.said.join() !== "c,a,t,Middle!") throw new Error("order " + SassyVoice.said); say("Middle.", true); let t = performance.now(); await until(() => SassyVoice.said.length === 5, "a known word"); const again = performance.now() - t;
        key = new KeyboardEvent("keydown", { key: "F2", bubbles: true }); say("This is a long sentence that is stopped by the key F2.", true); document.dispatchEvent(key); await tick(700); const s = SassyVoice.state(); if (s.playing || s.waiting) throw new Error("F2 does not stop the voice"); if (s.failed) throw new Error(s.failed + " pieces failed");
        return "a known word was heard in full after " + Math.round(again) + " ms, " + s.kept + " short lines kept"; })()`);
      end("VOICE OK " + count + " pieces made. " + out);
    } catch (e) { end("VOICE FAIL " + e.message); }
  });
});
require(path.join(dir, "main.js"));
