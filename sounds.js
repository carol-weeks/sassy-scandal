// SPDX-License-Identifier: AGPL-3.0-or-later
// Sassy Searches: every sound effect and tune is made here, by a small
// synthesizer, at 48,000 samples a second in stereo. The Linux app saves them
// as 24-bit WAV files; the phone and Windows app plays them with Web Audio.
// Copyright (C) 2026 Carol and Josh (jhdrummer3). All tunes are original.
"use strict";
// The whole kit is one function, so the apps can also run it in the background
// (a Web Worker on phones and Windows, a helper process on Linux).
function SonaSoundKit() {
var SOUND_RATE = 48000;

function sbuf(sec) { const n = Math.max(1, Math.ceil(sec * SOUND_RATE)); return { l: new Float32Array(n), r: new Float32Array(n) }; }
function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
var WAVES = {
  square: x => x < 0.5 ? 0.55 : -0.55,
  pulse: x => x < 0.25 ? 0.55 : -0.55,
  tri: x => 4 * Math.abs(x - 0.5) - 1,
  saw: x => 2 * x - 1,
  organ: x => 0.6 * Math.sin(6.2832 * x) + 0.3 * Math.sin(12.566 * x) + 0.15 * Math.sin(25.13 * x),
  sine: x => Math.sin(6.2832 * x)
};
// One note. env: "pluck" fades away, "pad" swells, else short attack and release.
function tone(b, t0, dur, f0, f1, kind, vol, pan, env, vib) {
  const R = SOUND_RATE, s0 = Math.floor(t0 * R), n = Math.min(Math.floor(dur * R), b.l.length - s0);
  if (n <= 0) return;
  const w = WAVES[kind] || WAVES.sine, L = b.l, Rr = b.r;
  const gl = vol * Math.min(1, 1 - (pan || 0)), gr = vol * Math.min(1, 1 + (pan || 0));
  const full = Math.floor(dur * R);
  const att = env === "pad" ? Math.min(0.25, dur / 3) * R : 0.004 * R, rel = Math.min(0.06, dur / 4) * R;
  const decay = env === "pluck" ? Math.exp(-5 / full) : 1, df = (f1 - f0) / full / R;
  let ph = 0, e2 = 1, f = f0 / R, vm = 1;
  for (let i = 0; i < n; i++) {
    if (vib && (i & 31) === 0) vm = 1 + vib * Math.sin(2 * Math.PI * 5.5 * i / R);
    ph += f * vm; if (ph >= 1) ph -= 1;
    f += df;
    let e = e2; e2 *= decay;
    if (i < att) e *= i / att;
    if (i > full - rel) e *= (full - i) / rel;
    const v = w(ph) * e, k = s0 + i;
    L[k] += v * gl; Rr[k] += v * gr;
  }
}
function noise(b, t0, dur, vol, pan, bright, decay) {
  const R = SOUND_RATE, s0 = Math.floor(t0 * R), n = Math.floor(dur * R);
  let last = 0, seed = 12345 + s0;
  const gl = vol * Math.min(1, 1 - (pan || 0)), gr = vol * Math.min(1, 1 + (pan || 0));
  for (let i = 0; i < n; i++) {
    const k = s0 + i; if (k >= b.l.length) break;
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const w = seed / 0x3fffffff - 1;
    const v = bright ? w - last * 0.9 : last * 0.9 + w * 0.1 * 3;
    last = w;
    const e = Math.exp(-(decay || 8) * i / R) * (i < 48 ? i / 48 : 1) * (i > n - 200 ? (n - i) / 200 : 1);
    b.l[k] += v * e * gl; b.r[k] += v * e * gr;
  }
}
function kick(b, t, v) { tone(b, t, 0.18, 120, 40, "sine", v || 0.7, 0, "pluck"); }
function snare(b, t, v, p) { noise(b, t, 0.14, v || 0.25, p || 0, true, 22); tone(b, t, 0.08, 220, 180, "tri", (v || 0.25) * 0.6, 0, "pluck"); }
function hat(b, t, v, p) { noise(b, t, 0.04, v || 0.12, p === undefined ? 0.3 : p, true, 80); }
function arp(b, t0, notes, step, kind, vol, pan, len) { notes.forEach((m, i) => tone(b, t0 + i * step, len || step * 1.6, mtof(m), mtof(m), kind, vol, pan, "pluck")); }

// ---- Sound effects ---------------------------------------------------------------
var SOUNDS = {
  click: b => tone(b, 0, 0.04, 1400, 1200, "sine", 0.25, 0, "pluck"),
  bump: b => tone(b, 0, 0.12, 160, 110, "square", 0.25, 0, "pluck"),
  // A soft tick on a letter that is part of a word you already found.
  found: b => tone(b, 0, 0.07, mtof(96), mtof(96), "sine", 0.14, 0, "pluck"),
  mark: b => { tone(b, 0, 0.09, 500, 950, "sine", 0.35, 0, "pluck"); tone(b, 0.07, 0.15, mtof(84), mtof(84), "tri", 0.18, 0, "pluck"); },
  right: b => { arp(b, 0, [72, 76, 79, 84], 0.07, "tri", 0.35, 0.2); tone(b, 0.28, 0.35, mtof(88), mtof(88), "sine", 0.18, -0.2, "pluck"); },
  // Two sliding notes: nuh uh.
  wrong: b => { tone(b, 0, 0.16, 300, 250, "tri", 0.35, 0, "", 0.02); tone(b, 0.2, 0.26, 240, 180, "tri", 0.35, 0, "pluck", 0.02); },
  hint: b => { for (let i = 0; i < 8; i++) tone(b, i * 0.05, 0.35, mtof(84 + (i * 7) % 15), mtof(86 + (i * 7) % 15), "sine", 0.13, -0.7 + i * 0.2, "pluck"); },
  up: b => tone(b, 0, 0.25, 350, 800, "sine", 0.35, 0, ""),
  down: b => tone(b, 0, 0.25, 800, 350, "sine", 0.35, 0, ""),
  saved: b => { for (let i = 0; i < 4; i++) tone(b, i * 0.07, 0.5, mtof(91 + i * 4), mtof(91 + i * 4), "sine", 0.2, i % 2 ? 0.4 : -0.4, "pluck"); },
  hello: b => { arp(b, 0, [67, 71, 74, 79], 0.1, "tri", 0.3, -0.2); for (let i = 0; i < 2; i++) { noise(b, 0.55 + i * 0.16, 0.05, 0.28, i ? 0.4 : -0.4, true, 55); } tone(b, 0.87, 0.35, mtof(83), mtof(83), "sine", 0.22, 0, "pluck"); },
  fanfare: b => { const m = [[67, 0, 0.15], [67, 0.15, 0.1], [72, 0.25, 0.25], [76, 0.5, 0.2], [79, 0.7, 0.5], [76, 1.2, 0.15], [79, 1.35, 0.7]];
    for (const x of m) { tone(b, x[1], x[2], mtof(x[0]), mtof(x[0]), "saw", 0.16, -0.3, "", 0.006); tone(b, x[1], x[2], mtof(x[0] - 12), mtof(x[0] - 12), "square", 0.1, 0.3); }
    kick(b, 0); kick(b, 0.5); snare(b, 0.7); kick(b, 1.35); noise(b, 1.35, 0.9, 0.12, 0, true, 3); }
};
var SOUND_LEN = { found: 0.15, click: 0.1, bump: 0.2, hint: 0.8, saved: 0.8, fanfare: 2.3, hello: 1.3, right: 0.7 };
var SOUND_NAMES = Object.keys(SOUNDS);
function finish(b) { for (const ch of [b.l, b.r]) for (let i = 0; i < ch.length; i++) ch[i] = Math.tanh(ch[i] * 1.1) * 0.92; return b; }
function makeSound(name) { const b = sbuf(SOUND_LEN[name] || 0.6); if (SOUNDS[name]) SOUNDS[name](b); return finish(b); }

// ---- The tune: "Strut", a small walking bass with finger snaps. It plays on the menus, never in a puzzle.
var MUSIC_NAMES = ["strut"];
function makeMusic() {
  const beat = 0.5, sw = 0.33, b = sbuf(16 * 4 * beat);
  const bass = [[45, 48, 52, 55], [50, 53, 57, 54], [45, 52, 48, 47], [52, 50, 47, 44]], chords = [[60, 64, 67], [60, 65, 69], [60, 64, 67], [59, 62, 68]];
  const tunes = [[[76, 0, 0.8], [74, 1, 0.3], [72, 1 + sw * 2, 0.6], [69, 2.66, 1]], [[74, 0.66, 0.4], [77, 1, 0.8], [76, 2, 0.3], [74, 2.66, 1]], [[72, 0, 0.3], [72, 0.66, 0.3], [75, 1, 0.3], [76, 1.66, 1.2]], [[74, 0, 0.5], [71, 1, 0.5], [68, 2, 1.4]]];
  for (let k = 0; k < 16; k++) {
    const t = k * 4 * beat, c = k % 4;
    for (let i = 0; i < 4; i++) { const m = bass[c][i] - 12; tone(b, t + i * beat, beat * 0.9, mtof(m), mtof(m), "tri", 0.3, -0.1, "pluck"); }
    for (const i of [1, 3]) { noise(b, t + i * beat, 0.05, 0.14, 0.4, true, 60); tone(b, t + i * beat, 0.03, 1900, 1500, "sine", 0.05, 0.4, "pluck"); }
    for (const at of [0.66, 2.66]) for (const m of chords[c]) tone(b, t + at * beat, 0.22, mtof(m), mtof(m), "organ", 0.045, 0.3, "pluck");
    if (k % 8 >= 4) for (const [m, at, d] of tunes[c]) tone(b, t + at * beat, d * beat, mtof(m + (k >= 12 && c === 1 ? 2 : 0)), mtof(m + (k >= 12 && c === 1 ? 2 : 0)), "sine", 0.17, -0.25, "pluck", 0.004);
  }
  return finish(b);
}

// 24-bit PCM WAV, 48,000 Hz, two channels.
function wavBytes(b) {
  const n = b.l.length, data = n * 6, out = new Uint8Array(44 + data), v = new DataView(out.buffer);
  const str = (o, s) => { for (let i = 0; i < s.length; i++) out[o + i] = s.charCodeAt(i); };
  str(0, "RIFF"); v.setUint32(4, 36 + data, true); str(8, "WAVE"); str(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, SOUND_RATE, true); v.setUint32(28, SOUND_RATE * 6, true); v.setUint16(32, 6, true); v.setUint16(34, 24, true);
  str(36, "data"); v.setUint32(40, data, true);
  let o = 44;
  for (let i = 0; i < n; i++) for (const ch of [b.l, b.r]) {
    let s = Math.round(Math.max(-1, Math.min(1, ch[i])) * 8388607); if (s < 0) s += 16777216;
    out[o++] = s & 255; out[o++] = (s >> 8) & 255; out[o++] = (s >> 16) & 255;
  }
  return out;
}

return { SOUND_RATE: SOUND_RATE, SOUND_LEN: SOUND_LEN, SOUND_NAMES: SOUND_NAMES, MUSIC_NAMES: MUSIC_NAMES, makeSound: makeSound, makeMusic: makeMusic, wavBytes: wavBytes };
}
var SK = SonaSoundKit();
