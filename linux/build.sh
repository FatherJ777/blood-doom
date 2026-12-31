#!/bin/bash
# Builds the program for Linux so that it runs on systems from 2018 on (glibc 2.28).
# Usage: build.sh x64|arm64 SDL_DIR ZIG OUT
# SDL_DIR has SDL's library as x86_64/libSDL2.so and aarch64/libSDL2.so. ZIG is the program zig.
set -e
root=$(cd "$(dirname "$0")/.." && pwd); out=$(realpath -m "$4")
export SDL_DIR=$(realpath "$2") ZIG=$(realpath "$3") BLOOD_CC="$root/linux/clang" BLOOD_DIRECT_LD=0 BLOOD_CACHE_DIR="${BLOOD_CACHE_DIR:-$HOME/.cache/blood-linux-$1}"
cd "$root"; blood build --target "linux-$1" -o "$out"
