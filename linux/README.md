# Building for Linux

For your own computer, build it as in the [README](../README.md).

The released AppImage also has to run on older systems, so Zig links it against the C library of 2018:

```sh
linux/build.sh x64 sdl path/to/zig blood-doom          # or arm64
linux/pack.sh blood-doom libSDL2.so instruments.sf2 doom1.wad licenses runtime-x86_64 blood-doom-linux-x64.tar.gz
```

The comments at the top of both scripts tell where these files come from. The SDL2 of the release is the one in the Python package `pysdl2-dll` 2.32.10, which runs on many systems.

An AppImage, like a program under `/usr` or `/opt`, keeps settings, saves and WADs in `~/.local/share/blood-doom`, or `blood-doom` in `XDG_DATA_HOME`. Any other build keeps them in the current folder or beside itself.
