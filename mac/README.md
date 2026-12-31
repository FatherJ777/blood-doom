# Building for the Mac

On a Mac with Apple silicon, `brew install sdl2`, then `blood build -o build/boom` as in the [README](../README.md). This has not been tried with this version.

The released app is made on Linux, without a Mac or Xcode, for Apple silicon and Intel in one file:

```sh
mac/build.sh SDL2.framework path/to/zig/lib blood-doom
mac/pack.sh blood-doom SDL2.framework instruments.sf2 doom1.wad licenses blood-doom-mac.zip
```

The comments at the top of both scripts tell where these files come from.

The app keeps settings, saves and WADs in `~/Library/Application Support/Blood Doom`, because nobody can write inside of an app.

It has a signature without a name ("ad hoc"). Without a paid Apple developer account macOS warns about it once, see `READ-ME.txt`.
