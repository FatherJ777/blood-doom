#!/bin/bash
# Builds the program for the Mac on Linux, for Apple silicon and Intel, into one file.
# Usage: build.sh SDL2_FRAMEWORK ZIG_LIB OUT
# SDL2_FRAMEWORK is SDL2.framework from SDL's own .dmg. ZIG_LIB is the folder `lib` of Zig, which has the list of what
# the system library of the Mac offers. Needs blood, clang, ld64.lld, llvm-nm and llvm-lipo. No Xcode.
set -e
root=$(cd "$(dirname "$0")/.." && pwd); sdl=$(realpath "$1"); zig=$(realpath "$2"); out=$(realpath -m "$3")
tool() { for name in "$1" "$1"-{22,21,20,19,18,17,16}; do command -v "$name" && return; done; echo "$1 is missing" >&2; return 1; }
work=$(mktemp -d); trap 'rm -r "$work"' EXIT
sdk="$work/MacOSX.sdk"; mkdir -p "$sdk/usr/lib" "$sdk/System/Library/Frameworks" "$work/bin"
ln -s "$(tool ld64.lld)" "$work/bin/ld64.lld"
cp -r "$zig"/libc/include/any-darwin-any "$sdk/usr/include"
# Zig's list has the names of the newest system. The program is for arm64, which is the same without the "e".
python3 - "$zig/libc/darwin/libSystem.tbd" "$sdk/usr/lib/libSystem.tbd" <<'P'
import re, sys
text = open(sys.argv[1]).read()
text = re.sub(r'arm64e\.x1-[a-z]*,?\s*', '', text).replace('arm64e-', 'arm64-')
open(sys.argv[2], 'w').write(re.sub(r',\s*\]', ' ]', text))
P
{
    echo '--- !tapi-tbd'
    echo 'tbd-version: 4'
    echo 'targets: [ x86_64-macos, arm64-macos ]'
    echo "install-name: '@executable_path/../Frameworks/SDL2.framework/Versions/A/SDL2'"
    echo 'current-version: 3201.10'
    echo 'compatibility-version: 3201'
    echo 'exports:'
    echo '  - targets: [ x86_64-macos, arm64-macos ]'
    echo "    symbols: [ $("$(tool llvm-nm)" -gU --arch=arm64 "$sdl/Versions/A/SDL2" | awk '$2 == "T" { printf "%s%s", n++ ? ", " : "", $3 }') ]"
    echo '...'
} > "$sdk/usr/lib/libSDL2.tbd"
export BLOOD_MACOSX_SDK="$sdk" BLOOD_CC="$root/mac/clang" BLOOD_CACHE_DIR="${BLOOD_CACHE_DIR:-$HOME/.cache/blood-mac}" PATH="$work/bin:$PATH"
cd "$root"
# Without the signature the one for Intel counts as an error, but clang has kept it. pack.sh signs the whole app.
for arch in arm64 x64; do
    export LINKED="$work/linked-$arch"
    blood build --target macos-$arch -o "$work/boom-$arch" || [ -s "$LINKED" ]
done
"$(tool llvm-lipo)" -create "$work"/linked-* -output "$out"
