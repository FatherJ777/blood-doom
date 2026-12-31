# Blood Doom in a browser

`web/build.sh DOOM1.WAD [LICENSES]` builds a folder of plain files, `build/web`. Any web server can serve it, also from a subfolder, and it needs no special headers. GitHub Pages is enough.

The page is a demonstration: it starts the shareware episode at once and takes no other WAD files. `DOWNLOAD=https://...` before the command puts a link to the whole game on it. The episode is `doom1.wad` version 1.9, which is not in this repository. It may be passed on unchanged and free of charge, see `LICENSE-doom-shareware`, so the page must not be sold or change it.

It needs Blood 0.0.26, clang and `wasm-ld` for wasm32, `wasm-opt` of [Binaryen](https://github.com/WebAssembly/binaryen/releases) (tried with version 132). To try it: `python3 -m http.server --directory build/web`.

## How it works

The game is the same source as on the desktop. `web/source/web.blood` is the only addition: it starts the game with files in memory. Everything that SDL does on the desktop is done by the page:

| File in `web/page` | What it does |
|---|---|
| `program.js` | Runs the WebAssembly. The game's loop never ends, so `wasm-opt --asyncify` lets it stop in `SDL_RenderPresent` and `SDL_Delay` and go on later. A new call that has to wait must be added in `web/build.sh` too |
| `screen.js` | The window and picture, with WebGL 2. On a slow computer it draws fewer pixels by itself, and more again when there is time |
| `input.js` | Keyboard, mouse, controllers and touch. Fingers act as a controller |
| `sound.js`, `speaker.js` | Plays the sound that the game queues |
| `files.js` | Keeps settings and saved games in IndexedDB. Nothing is sent anywhere |
| `main.js`, `index.html`, `page.css` | The page around the game, seen while it loads and after somebody quits |

`asyncify-ignore-indirect` in the build keeps the drawing fast. It only holds as long as the game never waits inside a closure.

## What differs from the desktop

- One processor draws, because threads in a page need headers that GitHub Pages cannot send.
- The music sounds like the original sound card, as the instruments would be 19 MB more.
- The menu has no **Change Game**.
- Browsers keep a page silent until the first click or key. That click opens the menu.
- Escape frees the mouse first, by a rule of browsers, so it opens the menu. A click takes the mouse back.
- F11 and F12 stay with the browser.
