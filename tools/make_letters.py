#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
# Records the names of the letters A to Z with the Piper voices Kristin and Joe, as 24-bit, 48,000 Hz
# stereo WAV files, so that every letter in a puzzle is heard at once and is never mumbled.
# Run it with Piper's own Python (see tools/make_letters.sh): make_letters.py KRISTIN JOE OUTPUT_FOLDER
# Copyright (C) 2026 Carol and Josh (jhdrummer3).
import os
import sys
import wave

import numpy as np
from piper import PiperVoice, SynthesisConfig

SOUNDS = dict(a="ˈeɪ", b="bˈiː", c="sˈiː", d="dˈiː", e="ˈiː", f="ˈɛf", g="dʒˈiː", h="ˈeɪtʃ", i="ˈaɪ", j="dʒˈeɪ", k="kˈeɪ",
              l="ˈɛl", m="ˈɛm", n="ˈɛn", o="ˈoʊ", p="pˈiː", q="kjˈuː", r="ˈɑːɹ", s="ˈɛs", t="tˈiː", u="jˈuː", v="vˈiː",
              w="dˈʌbəljˌuː", x="ˈɛks", y="wˈaɪ", z="zˈiː")
RATE = 48000
# Joe is clearest when a letter comes at the end of a phrase, and the phrase is cut off again. These were
# chosen by letting speech recognition listen to every letter.
LETTER, NEXT = ("ðə lˈɛɾɚ, ", "."), ("nˈɛkst, ", "!")
PHRASE = {"joe": {c: LETTER for c in SOUNDS if c not in "ai"}, "kristin": {"d": ("nˈɛkst, ", ".")}}
PHRASE["joe"].update(f=NEXT, n=NEXT, g=NEXT, z=NEXT, y=("nˈɛkst, ", "."))


def trim(x, rate):
    """Without the quiet before and after, with soft edges."""
    n = int(rate * 0.005)
    loud = np.sqrt(np.convolve(x * x, np.ones(n) / n, "same"))
    on = np.where(loud > 0.012 * np.abs(x).max() + 0.0008)[0]
    a, b = max(0, on[0] - int(rate * 0.012)), min(len(x), on[-1] + int(rate * 0.03))
    x = x[a:b].copy()
    f = int(rate * 0.006)
    x[:f] *= np.linspace(0, 1, f)
    x[-f * 3:] *= np.linspace(1, 0, f * 3)
    return x


def last_piece(x, rate):
    """What comes after the longest pause."""
    n = int(rate * 0.01)
    k = len(x) // n
    e = np.array([np.sqrt(np.mean(x[i * n:(i + 1) * n] ** 2)) for i in range(k)])
    quiet, best, i = e < 0.02 * e.max(), (0, 0), 0
    while i < k:
        j = i
        while j < k and quiet[j]:
            j += 1
        if i > 5 and j < k - 5 and j - i > best[0]:
            best = (j - i, j)
        i = max(j, i + 1)
    return x[max(0, best[1] * n - int(rate * 0.03)):] if best[0] else None


def resample(x, rate):
    n = int(round(len(x) * RATE / rate))
    spec = np.fft.rfft(np.concatenate([x, np.zeros(len(x))]))
    out = np.zeros(n + 1, dtype=complex)
    k = min(len(spec), len(out))
    out[:k] = spec[:k]
    return np.fft.irfft(out, 2 * n)[:n] * (n / len(x))


def main():
    for who, model in (("kristin", sys.argv[1]), ("joe", sys.argv[2])):
        if len(sys.argv) > 4 and who != sys.argv[4]:
            continue
        voice = PiperVoice.load(model)
        rate = voice.config.sample_rate
        os.makedirs(os.path.join(sys.argv[3], who), exist_ok=True)
        for ch, ipa in SOUNDS.items():
            takes, tries = [], 0
            while len(takes) < 9:
                before, after = PHRASE[who].get(ch, ("", "!"))
                ids = voice.phonemes_to_ids(list(before + ipa + after))
                slow = 1.12 if who == "kristin" else 1.35 if before else 1.5
                x = np.asarray(voice.phoneme_ids_to_audio(ids, SynthesisConfig(length_scale=slow, noise_scale=0.4, noise_w_scale=0.2)), dtype=float).ravel()
                x = last_piece(x / np.abs(x).max(), rate) if before else x
                tries += 1
                if tries > 60:
                    raise SystemExit("no good take of " + ch)
                if x is None:
                    continue
                takes.append(trim(x / max(1e-6, np.abs(x).max()), rate))
                if len(takes[-1]) > rate * (1.0 if ch == "w" else 0.75):
                    takes.pop()      # it mumbled on
            takes.sort(key=len)
            x = resample(takes[len(takes) // 2], rate)      # the take of middle length: no babble, nothing cut
            x *= 0.16 / np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2))      # all equally loud
            x = np.tanh(x * 1.05) * 0.95 if np.abs(x).max() > 0.95 else x
            v = np.repeat((np.clip(x, -1, 1) * 8388607).astype("<i4"), 2)
            with wave.open(os.path.join(sys.argv[3], who, ch + ".wav"), "wb") as w:
                w.setnchannels(2); w.setsampwidth(3); w.setframerate(RATE)
                w.writeframes(v.view(np.uint8).reshape(-1, 4)[:, :3].tobytes())
            print(who, ch, "%.2f" % (len(x) / RATE), end="; ")
        print()


main()
