#!/bin/sh
# Makes the Windows download from a built boom.exe, and beside it the add-on with horde mode, OUT_ZIP with -horde-mode in its name.
# Usage: pack.sh BOOM_EXE SDL2_DLL INSTRUMENTS_SF2 DOOM1_WAD LICENSES OUT_ZIP LIB_FOLDER
# DOOM1_WAD is the shareware 1.9, such as the one in Debian's package doom-wad-shareware.
# LICENSES is a folder with the texts for what is not in this repository: SDL2, GeneralUser GS, DOOM shareware and the
# Blood library. LIB_FOLDER is for the start files, see launch.sh.
set -e
root=$(cd "$(dirname "$0")/.." && pwd)
out=$(realpath -m "$6"); work=$(mktemp -d); top="$work/Blood Doom"; d="$top/game"
mkdir -p "$d/licenses"
cp "$1" "$d/boom.exe"; cp "$2" "$d/SDL2.dll"; cp "$3" "$d/instruments.sf2"
# id Software lets everybody pass the shareware on, but only unchanged.
echo "5b2e249b9c5133ec987b3ea77596381dc0d6bc1d  $4" | sha1sum -c -
[ -f "$5/DOOM-shareware.txt" ]
cp "$4" "$d/doom1.wad"
# A player sees the launcher, the read-me and the folder for WAD files. The rest is in "game".
cp "$root/CREDITS.md" "$d/"
cp -r "$root"/windows/package/* "$top/"
sh "$root/windows/launch.sh" "$7" boom.exe "$top/Play Doom.exe"
cp "$5"/* "$root/LICENSE" "$root/LICENSE-doom3do" "$root/LICENSE-ymfm" "$d/licenses/"
# No other game may slip in.
[ "$(find "$top" -iname '*.wad' | wc -l)" = 1 ]
rm -f "$out"; (cd "$work" && zip -qr9X "$out" "Blood Doom")
# The add-on is only a start file. The program shows horde mode while that is there, see docs/horde.md.
more="${out%.zip}-horde-mode.zip"; h="$work/Horde Mode"; mkdir "$h"
sh "$root/windows/launch.sh" "$7" boom.exe "$h/Play Horde Mode (needs Doom II).exe" --horde
cp "$root/windows/horde-mode/"* "$h/"
rm -f "$more"; (cd "$h" && zip -qr9X "$more" .); rm -r "$work"
sha256sum "$out" "$more"
