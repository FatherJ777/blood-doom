#!/bin/sh
# Makes a start file that opens a program in the folder "game" without a command window. Needs clang, lld and llvm-rc.
# Usage: launch.sh LIB_FOLDER PROGRAM OUT_EXE [OPTION]    such as: launch.sh /path/to/libs boom.exe "Play Doom.exe"
# OPTION is always given to the program, such as --horde.
# LIB_FOLDER has kernel32.lib and user32.lib, see README.md.
set -e
here=$(cd "$(dirname "$0")" && pwd); work=$(mktemp -d); trap 'rm -r "$work"' EXIT
rc=$(command -v llvm-rc || command -v llvm-rc-18); link=$(command -v lld-link || command -v lld-link-18)
cp "$here/icon.ico" "$work/"
cat > "$work/launch.rc" <<RC
1 ICON "icon.ico"
1 VERSIONINFO
FILEVERSION 1,0,0,0
PRODUCTVERSION 1,0,0,0
BEGIN
  BLOCK "StringFileInfo" BEGIN BLOCK "040904b0" BEGIN
    VALUE "FileDescription", "Blood Doom"
    VALUE "ProductName", "Blood Doom"
    VALUE "OriginalFilename", "$(basename "$3")"
  END END
  BLOCK "VarFileInfo" BEGIN VALUE "Translation", 0x409, 1200 END
END
RC
"$rc" /no-preprocess /fo "$work/launch.res" "$work/launch.rc"
clang --target=x86_64-pc-windows-msvc -Os -ffreestanding -fno-stack-protector -mno-stack-arg-probe -Wall -Werror -DGAME="L\"$2\"" -DOPTION="L\"$4\"" -c "$here/launch.c" -o "$work/launch.obj"
"$link" /nologo /subsystem:windows /entry:WinMainCRTStartup /nodefaultlib /Brepro "/out:$3" "$work/launch.obj" "$work/launch.res" "$1/kernel32.lib" "$1/user32.lib"
