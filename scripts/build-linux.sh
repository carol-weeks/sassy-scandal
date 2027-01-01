#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Sassy Searches for Linux: build and install it for your user. No root needed.
# Copyright (C) 2026 Carol and Josh (jhdrummer3).
#
# From a copy of the source:   bash scripts/build-linux.sh
# Or download and install the newest version in one step:
#   curl -fsSL https://raw.githubusercontent.com/sona-groop/sassy-searches/main/scripts/build-linux.sh | bash
#
# With Nix (Sona, NixOS) it builds with Nix and adds it to your Nix profile.
# Elsewhere it needs GJS with GTK 3 and GStreamer, and copies the game into
# ~/.local/share/sassy-searches-program. Your saved progress is not touched.
set -euo pipefail

REPO=sona-groop/sassy-searches
APP=sassy-searches
DATA=${XDG_DATA_HOME:-$HOME/.local/share}
BIN=$HOME/.local/bin
say() { printf '%s\n' "$*"; }
die() { say "Error: $*" >&2; exit 1; }

case "$(uname -s)" in
  Linux) ;;
  *) die "this script is for Linux. Windows has SassySearches-Setup.exe on the GitHub release page, and any web browser can play https://sona-groop.github.io/sassy-searches/" ;;
esac

# Run from a copy of the source? Then build that copy; else download it.
HERE=$(dirname "${BASH_SOURCE[0]:-/nonexistent/x}")
WORK=""
if [ -f "$HERE/../www/engine.js" ]; then
  SRC=$(cd "$HERE/.." && pwd)
else
  WORK=$(mktemp -d "${TMPDIR:-/tmp}/sassy-searches-build.XXXXXX")
  trap 'rm -rf "$WORK"' EXIT
  say "Downloading Sassy Searches from GitHub (about 6 MB; the voices are 126 MB more)."
  curl -fsSL --retry 3 "https://github.com/$REPO/archive/refs/heads/main.tar.gz" | tar xz -C "$WORK"
  SRC=$(echo "$WORK"/*/); SRC=${SRC%/}
fi

if command -v nix-build >/dev/null && [ -z "${SASSY_SEARCHES_NO_NIX:-}" ]; then
  say "Nix found. Building with Nix."
  OUT=$(nix-build -Q "$SRC" --no-out-link)
  NIX="nix --extra-experimental-features nix-command"
  if [ -f "$HOME/.nix-profile/manifest.json" ] && command -v nix >/dev/null; then
    $NIX profile remove "$APP" >/dev/null 2>&1 || true
    $NIX profile add "$OUT" 2>/dev/null || $NIX profile install "$OUT"
  else
    nix-env -i "$OUT" >/dev/null
  fi
  say "Installed. Open Sassy Searches from the Games menu, or run: $APP"
  exit 0
fi

say "Checking what the game needs."
command -v gjs >/dev/null || die "GJS is missing. On Debian or Ubuntu: sudo apt install gjs. On Fedora: sudo dnf install gjs. On Arch: sudo pacman -S gjs."
missing=()
gjs -c 'imports.gi.versions.Gtk = "3.0"; imports.gi.Gtk;' 2>/dev/null || missing+=("GTK 3")
gjs -c 'imports.gi.versions.Gst = "1.0"; imports.gi.Gst;' 2>/dev/null || missing+=("GStreamer")
command -v python3 >/dev/null || missing+=("python3 (for speech)")
if [ ${#missing[@]} -gt 0 ]; then
  say "These are missing: ${missing[*]}"
  say "On Debian or Ubuntu: sudo apt install gjs gir1.2-gtk-3.0 gir1.2-gstreamer-1.0 gstreamer1.0-plugins-good python3 espeak-ng"
  say "On Fedora: sudo dnf install gjs gtk3 gstreamer1-plugins-good python3 espeak-ng"
  say "On Arch: sudo pacman -S gjs gtk3 gst-plugins-good python espeak-ng"
  die "install them, then run this script again."
fi
command -v espeak-ng >/dev/null || python3 -c "import piper" 2>/dev/null || say "Note: no speech found. Install Piper or espeak-ng to hear the app talk."

D=$DATA/sassy-searches-program
say "Installing into $D."
rm -rf "$D.new"
mkdir -p "$D.new/www" "$D.new/linux" "$BIN" "$DATA/applications" "$DATA/icons/hicolor/scalable/apps"
cp "$SRC"/www/{words,engine,pages,facts,games,sounds,voice}.js "$D.new/www/"
cp -r "$SRC"/www/letters "$D.new/www/"
cp "$SRC"/linux/main.js "$SRC"/linux/makesounds.js "$SRC"/linux/voice_helper.py "$D.new/linux/"
cp "$SRC/LICENSE" "$SRC/VOICES.md" "$D.new/"
if python3 -c 'import piper' 2>/dev/null; then
  say "Getting the two Piper voices (126 MB)."
  mkdir -p "$D.new/voices"; V=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US
  for n in kristin joe; do for e in onnx onnx.json; do curl -fsSL --retry 3 -o "$D.new/voices/$n.$e" "$V/$n/medium/en_US-$n-medium.$e"; done; done
  chmod +x "$D.new/linux/voice_helper.py"
  printf 'helper=%s\nkristin=%s\njoe=%s\n' "$D/linux/voice_helper.py" "$D/voices/kristin.onnx" "$D/voices/joe.onnx" > "$D.new/linux/natural_voices.cfg"
else
  say "Note: Piper is not installed, so eSpeak talks. For the natural voices, install Piper (pip install piper-tts) and run this script again."
fi
rm -rf "$D"; mv "$D.new" "$D"
cat > "$BIN/$APP" <<SH
#!/bin/sh
exec gjs "$D/linux/main.js" "\$@"
SH
chmod +x "$BIN/$APP"
cp "$SRC/data/org.sona.SassySearches.svg" "$DATA/icons/hicolor/scalable/apps/"
sed "s|^Exec=.*|Exec=$BIN/$APP|" "$SRC/data/org.sona.SassySearches.desktop" > "$DATA/applications/org.sona.SassySearches.desktop"
command -v update-desktop-database >/dev/null && update-desktop-database "$DATA/applications" 2>/dev/null || true
say "Installed. Open Sassy Searches from the Games menu, or run: $BIN/$APP"
case ":$PATH:" in *":$BIN:"*) ;; *) say "Note: $BIN is not on your PATH, so use the full path above or the menu." ;; esac
