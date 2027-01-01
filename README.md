# Sassy Scandal

Word searches with attitude, for blind and sighted players.

- **3,200 word searches**: 800 easy, 800 medium, 800 hard and 800 challenging, each with a theme of its own. No theme comes twice. All of them are open from the start.
- **Easy**: 6 words in 8 rows and 8 columns. Words go across and down.
- **Medium**: 9 words in 11 rows and 11 columns. Words also go on a slant.
- **Hard**: 11 words in 12 rows and 12 columns. Words also go backwards and straight up.
- **Challenging**: 13 words in 14 rows and 14 columns. Words go in all eight directions, backwards too.
- **With your ears**: every letter is spoken as you move. Type a letter to jump to it. Press W for the list of words to look for. Hear a whole row, column or slanting line, forwards or backwards, or all the letters around you.
- **With your eyes**: drag across a word, or click its first and last letter. Found words get a color and are crossed out. High contrast and large text are in Settings.
- **With a screen reader or braille**: choose My screen reader in Settings, or press F2, and every letter and message goes to your screen reader.
- **Nine word and trivia games**, each with 800 numbered puzzles on each of four levels (easy, medium, hard and challenging), and every puzzle has its own theme, with no clock: Matching Cards (flip two cards to find the same word twice), and eight with a fact after every answer: Break Up the Clique (find the hidden groups), Spot the Fib, Clue by Clue, What Came First (history in order), Close, Honey (guess the number), Passport Words (where words come from), Say What? (old sayings) and Put Your Points on It (trivia). All questions were written for this app. The same question can come back in another puzzle, in different company.
- **Three hints for each word**: where it starts, which way it goes, and the word itself.
- **Sassy comments** when you find a word, miss one or finish. You can turn them off.
- **Puzzle of the day**, always an easy one, stars, best times, and puzzles that wait for you where you stopped.
- **Natural voices**: two Piper voices, Kristin and Joe, on Linux, Windows and Android, without the internet. The web page uses recorded letters and the voice of the device.
- **Sign in and save progress**, on the first page or from Settings, with several players and optional passwords. Everything stays on your own device.

## Install

Downloads are on the releases page.

- **Windows:** SassyScandal-Setup.exe
- **Android:** SassyScandal.apk
- **Linux and Sona:** download SassyScandal-Linux-Installer.sh, then run `bash SassyScandal-Linux-Installer.sh`
- **Any web browser, iPhone too:** https://sona-groop.github.io/sassy-scandal/

## Keys in a puzzle

- Arrow keys: move one letter.
- Space or Enter: pick the first letter of a word, then the last one. Either end can be first.
- W: the list of words to look for. Arrow keys go from word to word, Enter gives a hint, W or Escape goes back to the letters.
- The other letters: jump to the next one of that letter. With Shift, the one before. Shift and W jumps to a W.
- 1 row, 2 column, 3 slanting down, 4 slanting up. The same number again reads it backwards.
- 5 letters around you, 6 where am I, 7 words left, 8 hint, 9 help for the keys, 0 spell a word.
- Home, End, Page Up, Page Down: the ends of the row and the column.
- Backspace: let go of the first letter. Escape: leave, and keep what you found.
- F1 help, F2 the app's voice or your screen reader, F3 sounds, F4 music.

## Build it yourself

- **Linux and Sona:** `bash scripts/build-linux.sh`, or `nix-build`
- **Windows:** `nix-shell -p curl unzip zip nsis librsvg imagemagick python3 gnutar bzip2 --run windows/build.sh`
- **Android:** `cd mobile/android && nix-shell sdk.nix --run ./build.sh`

## Tests

`node tests/test_puzzles.js` builds and plays all 3,200 puzzles and opens every page. `node tests/test_games.js` plays the word and trivia games. `electron tests/web_smoke.js` checks the web app.

In the games: 1 to 9 choose an answer, R repeats, N goes on, C checks a group, H hints. `www/facts.js` holds the questions. `www/words.js` holds the themes, and `www/engine.js` makes the puzzles from them, always the same way on every device. Sounds are 24-bit, 48,000 Hz stereo, made by `www/sounds.js`. `VOICES.md` lists the voices and the other free parts.

## License

Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU Affero General Public License, version 3 or later. See `LICENSE`.
