#!/bin/bash
# Makes the Linux download, an AppImage in a .tar.gz, which keeps it executable.
# Usage: pack.sh PROGRAM SDL2_SO INSTRUMENTS_SF2 DOOM1_WAD LICENSES RUNTIME OUT_TAR_GZ
# DOOM1_WAD and LICENSES are the same as for windows/pack.sh. RUNTIME is the one for the processor of the program, from
# https://github.com/AppImage/type2-runtime. Needs patchelf and mksquashfs.
set -e
root=$(cd "$(dirname "$0")/.." && pwd); out=$(realpath -m "$7"); work=$(mktemp -d); trap 'rm -r "$work"' EXIT
d="$work/app"; own="$d/usr/lib/blood-doom"; mkdir -p "$own/licenses"
cp "$1" "$own/blood-doom"; cp "$2" "$own/libSDL2-2.0.so.0"; cp "$3" "$own/instruments.sf2"
chmod 755 "$own/blood-doom" "$own/libSDL2-2.0.so.0"
patchelf --set-rpath '$ORIGIN' "$own/blood-doom"
cp "$root/CREDITS.md" "$own/"
cp "$5"/* "$root/LICENSE" "$root/LICENSE-doom3do" "$root/LICENSE-ymfm" "$own/licenses/"
# id Software lets everybody pass the shareware on, but only unchanged. No other game may slip in.
echo "5b2e249b9c5133ec987b3ea77596381dc0d6bc1d  $4" | sha1sum -c -
[ -f "$5/DOOM-shareware.txt" ]; cp "$4" "$own/doom1.wad"
[ "$(find "$d" -iname '*.wad' | wc -l)" = 1 ]
ln -s usr/lib/blood-doom/blood-doom "$d/AppRun"
cp "$root/linux/blood-doom.desktop" "$d/"; cp "$root/assets/icon.png" "$d/blood-doom.png"; ln -s blood-doom.png "$d/.DirIcon"
mksquashfs "$d" "$work/image" -root-owned -noappend -quiet -no-progress -comp zstd -Xcompression-level 19 -b 256K
p="$work/Blood Doom"; mkdir "$p"
cat "$6" "$work/image" > "$p/Blood Doom.AppImage"; chmod 755 "$p/Blood Doom.AppImage"
cp "$root/linux/READ-ME.txt" "$p/"
tar -C "$work" --owner=0 --group=0 -czf "$out" "Blood Doom"
sha256sum "$out"
