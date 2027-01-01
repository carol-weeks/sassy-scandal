# SPDX-License-Identifier: AGPL-3.0-or-later
# Sassy Searches. Copyright (C) 2026 Carol and Josh (jhdrummer3).
{ lib, stdenv, gjs, gtk3, gobject-introspection, wrapGAppsHook3, gst_all_1, at-spi2-core
, gsettings-desktop-schemas, python3, espeak-ng, procps, fetchurl, piper-tts }:

# Two Piper voices that run on this computer (rhasspy/piper-voices): Kristin (public domain) and
# Joe (CC0). Without Piper, eSpeak NG talks. See VOICES.md.
let
  voices = "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US";
  kristin = fetchurl { url = "${voices}/kristin/medium/en_US-kristin-medium.onnx"; hash = "sha256-WEmVf5Kcv3IMJY+EWGktYQP/8vDj07GcgllHS7BqGNQ="; };
  kristinConfig = fetchurl { url = "${voices}/kristin/medium/en_US-kristin-medium.onnx.json"; hash = "sha256-VoFCbUrq0iGV3nBTHu7t20ZJPPr/xXZLLqPbc0KLZRw="; };
  joe = fetchurl { url = "${voices}/joe/medium/en_US-joe-medium.onnx"; hash = "sha256-q/S5mONARcvQDq8FDeLeYg+B3tbri4WiSwIqHCs/CNI="; };
  joeConfig = fetchurl { url = "${voices}/joe/medium/en_US-joe-medium.onnx.json"; hash = "sha256-m5GmUgkP+opJ42Vpr6msyOrSs6IqlQ6ObKEZFPPoXVY="; };
in stdenv.mkDerivation {
  pname = "sassy-searches";
  version = "1.2.0";
  # The Windows and Android build folders are large and not needed here.
  src = lib.cleanSourceWith {
    src = lib.cleanSource ./.;
    filter = path: type: !(type == "directory" && (baseNameOf path == "build" || baseNameOf path == "cache"));
  };
  nativeBuildInputs = [ wrapGAppsHook3 gobject-introspection ];
  buildInputs = [ gjs gtk3 at-spi2-core gsettings-desktop-schemas gst_all_1.gstreamer gst_all_1.gst-plugins-base gst_all_1.gst-plugins-good ];
  dontBuild = true;
  installPhase = ''
    runHook preInstall
    d=$out/share/sassy-searches
    mkdir -p $d/www $d/linux $d/voices $out/bin $out/libexec
    cp www/words.js www/engine.js www/pages.js www/facts.js www/games.js www/sounds.js www/voice.js $d/www/
    cp -r www/letters $d/www/
    cp linux/main.js linux/makesounds.js linux/voice_helper.py $d/linux/
    cp LICENSE VOICES.md $d/
    cat > $out/bin/sassy-searches <<SH
    #!${stdenv.shell}
    exec ${gjs}/bin/gjs $d/linux/main.js "\$@"
    SH
    chmod +x $out/bin/sassy-searches
    install -Dm644 data/org.sona.SassySearches.desktop $out/share/applications/org.sona.SassySearches.desktop
    install -Dm644 data/org.sona.SassySearches.svg $out/share/icons/hicolor/scalable/apps/org.sona.SassySearches.svg
    # The voice helper runs with Piper's own Python and libraries
    # (the first three lines of Piper's program set them up).
    v=$out/libexec/sassy-searches-voices
    head -n 3 ${piper-tts}/bin/.piper-wrapped > $v
    grep -q site.addsitedir $v || { echo "Piper's program changed: update package.nix"; exit 1; }
    cat linux/voice_helper.py >> $v
    chmod +x $v
    ln -s ${kristin} $d/voices/kristin.onnx; ln -s ${kristinConfig} $d/voices/kristin.onnx.json
    ln -s ${joe} $d/voices/joe.onnx; ln -s ${joeConfig} $d/voices/joe.onnx.json
    printf 'helper=%s\nkristin=%s\njoe=%s\n' $v $d/voices/kristin.onnx $d/voices/joe.onnx > $d/linux/natural_voices.cfg
    runHook postInstall
  '';
  preFixup = ''
    gappsWrapperArgs+=(--prefix PATH : ${lib.makeBinPath [ python3 espeak-ng procps gjs ]})
  '';
  # Both voices really speak.
  doInstallCheck = true;
  installCheckPhase = ''
    $out/libexec/sassy-searches-voices --check $out/share/sassy-searches/voices/kristin.onnx $out/share/sassy-searches/voices/joe.onnx
  '';
  meta = {
    description = "Sassy Searches: 1,200 word searches and eight word and trivia games, for blind and sighted players";
    license = lib.licenses.agpl3Plus;
    mainProgram = "sassy-searches";
    platforms = lib.platforms.linux;
  };
}
