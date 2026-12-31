# Building for Windows

`package.blood` expects `SDL2.lib` in `.deps/sdl2`, from SDL's development package for Visual C++. Put `SDL2.dll` beside the program.

With Microsoft's build tools, `blood build -o boom.exe` should do; this has not been tried.

The released program was cross-compiled on Linux without them: `LIB` points to a folder with the import libraries of mingw-w64 renamed from `lib*.a` to `*.lib`, and with `crt.c` compiled to stand in for `msvcrt.lib`. Then:

```sh
LIB=/path/to/that/folder blood build --target x86_64-pc-windows-msvc -o boom.exe
```

`crt.c` has to come from the same version of this source: the program is one with windows (`/SUBSYSTEM:WINDOWS` in `package.blood`), so its start is `WinMainCRTStartup`.

## No command window

Neither the game nor its start files open a command window. A message about why the game cannot start is in a box.

- `launch.sh` makes the start files, such as `Play Doom.exe`, from `launch.c`. They only start the program in the folder `game`, and hand on what is dropped on them.
- A copy of `Play Doom.exe` with another name can start another game. For `Play Doom II.exe`, write the options in `game\start\Play Doom II.txt`, on one line: `-iwad "{wads}\doom2.wad"`. `{wads}` is the folder `wads`.
- `launch.sh` takes an option for the program as its last word. `Play Horde Mode (needs Doom II).exe` is made with `--horde`, so there is only one program in `game`. `pack.sh` puts it in a second zip with the read-me in `horde-mode`, as an optional download. The game shows horde mode under **Change Game** while a file whose name starts with `Play Horde Mode` lies beside the folder `game`.
- What the program prints still goes where a script sends it, but a terminal does not show it or wait for the program. In PowerShell, use `Start-Process -Wait -RedirectStandardError log.txt`. In a `.bat` file, use `start "" /wait boom.exe ... 2>log.txt`.
