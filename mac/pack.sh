#!/bin/bash
# Makes the Mac download from the program that build.sh built.
# Usage: pack.sh PROGRAM SDL2_FRAMEWORK INSTRUMENTS_SF2 DOOM1_WAD LICENSES OUT_ZIP
# DOOM1_WAD and LICENSES are the same as for windows/pack.sh. Needs rcodesign: https://github.com/indygreg/apple-platform-rs
# The signature is one without a name, which Apple silicon needs to run anything. It does not stop the warning about an
# unknown developer. For that the app would need a paid account with Apple.
set -e
root=$(cd "$(dirname "$0")/.." && pwd); out=$(realpath -m "$6"); work=$(mktemp -d); trap 'rm -r "$work"' EXIT
app="$work/Blood Doom.app"; c="$app/Contents"
mkdir -p "$c/MacOS" "$c/Frameworks" "$c/Resources/licenses"
cp "$1" "$c/MacOS/blood-doom"; chmod 755 "$c/MacOS/blood-doom"
cp -R "$2" "$c/Frameworks/"; rm -rf "$c/Frameworks/SDL2.framework/Headers" "$c/Frameworks/SDL2.framework/Versions/A/Headers"
cp "$root/mac/Info.plist" "$c/"; cp "$root/mac/icon.icns" "$root/CREDITS.md" "$c/Resources/"
cp "$3" "$c/Resources/instruments.sf2"
cp "$5"/* "$root/LICENSE" "$root/LICENSE-doom3do" "$root/LICENSE-ymfm" "$c/Resources/licenses/"
# id Software lets everybody pass the shareware on, but only unchanged. No other game may slip in.
echo "5b2e249b9c5133ec987b3ea77596381dc0d6bc1d  $4" | sha1sum -c -
[ -f "$5/DOOM-shareware.txt" ]; cp "$4" "$c/Resources/doom1.wad"
[ "$(find "$app" -iname '*.wad' | wc -l)" = 1 ]
rcodesign sign "$app"
cp "$root/mac/READ-ME.txt" "$work/"
rm -f "$out"; (cd "$work" && zip -qry9X "$out" "Blood Doom.app" READ-ME.txt)
sha256sum "$out"
