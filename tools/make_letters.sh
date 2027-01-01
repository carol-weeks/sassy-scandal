#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Makes www/letters again. Needs Nix: tools/make_letters.sh KRISTIN.onnx JOE.onnx
set -euo pipefail
cd "$(dirname "$0")/.."
P=$(nix-build '<nixpkgs>' -A piper-tts --no-out-link); T=$(mktemp); trap 'rm -f "$T"' EXIT
head -n 3 "$P/bin/.piper-wrapped" > "$T"; grep -q site.addsitedir "$T"; cat tools/make_letters.py >> "$T"; chmod +x "$T"
"$T" "$1" "$2" www/letters kristin & "$T" "$1" "$2" www/letters joe; wait $!
