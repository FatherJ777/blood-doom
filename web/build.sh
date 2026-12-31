#!/bin/sh
# Usage: web/build.sh DOOM1.WAD [LICENSES]    Builds the page into build/web.
# DOOM1.WAD is the shareware version 1.9. id Software lets people pass it on only unchanged and free of charge.
# LICENSES is the same folder as for windows/pack.sh: a page for others needs the texts of the Blood library from it. What it needs is in web/README.md. BLOOD, BLOOD_WASM_LD and WASM_OPT name others than those on the PATH.
set -eu
doom=$(realpath "${1:?needs doom1.wad}")
if [ "$(md5sum < "$doom" | cut -c -32)" != f0cefca49926d00903cf57551d901abe ]; then
    echo "$1 is not the unchanged shareware version 1.9" >&2
    exit 1
fi
licenses=${2:+$(realpath "$2")}
cd "$(dirname "$0")/.."
export BLOOD_WASM_LD="${BLOOD_WASM_LD:-$(command -v wasm-ld)}"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/src"
cp -R src/. web/source/. "$work/src/"
find "$work/src" -name '*_tests.blood' -delete
cp web/package.blood "$work/"
(cd "$work" && "${BLOOD:-blood}" build boom.play_in_page --target wasm32-unknown-unknown --emit cdylib -o game.wasm)
# Everything that the game asks for must be there, or it would not even start.
for name in $(grep -aoE '(SDL|WEB)_[A-Za-z_]+' "$work/game.wasm" | grep '[a-z]' | sort -u); do
    if [ "$name" != WEB_play ] && ! cat web/page/*.js | grep -q "\"$name\""; then
        echo "web/page has no $name, which the game calls" >&2
        exit 1
    fi
done
rm -rf build/web
mkdir -p build/web
features="--enable-simd --enable-bulk-memory --enable-bulk-memory-opt --enable-sign-ext --enable-mutable-globals --enable-nontrapping-float-to-int --enable-multivalue --enable-reference-types"
# The loop of the game waits for the page in these two calls only.
"${WASM_OPT:-wasm-opt}" "$work/game.wasm" $features --asyncify \
    --pass-arg=asyncify-imports@env.SDL_RenderPresent,env.SDL_Delay --pass-arg=asyncify-ignore-indirect -O3 -o "$work/page.wasm"
cp web/page/* build/web/
cp LICENSE build/web/LICENSE.txt
cp LICENSE-doom-shareware build/web/LICENSE-doom-shareware.txt
# The rest of what is inside the game, in one text.
for file in LICENSE-doom3do LICENSE-ymfm ${licenses:+"$licenses"/Blood-*}; do
    printf '==== %s ====\n\n' "$(basename "$file")"
    cat "$file"
    printf '\n\n'
done > build/web/LICENSE-other-parts.txt
# The page unpacks these itself.
gzip -9nc "$work/page.wasm" > build/web/game.bin
gzip -9nc "$doom" > build/web/doom1.bin
# DOWNLOAD is the address of the whole game, which the page then names.
if [ -n "${DOWNLOAD-}" ]; then sed -i "s|<a data-download hidden|<a data-download href=\"$DOWNLOAD\"|" build/web/index.html; fi
cd build/web
for file in *.bin; do
    printf '%s "%s": %d' "${comma-}" "$file" "$(wc -c < "$file")"
    comma=,
done | sed 's/^/{/; s/$/ }/' > sizes.json
cat sizes.json
