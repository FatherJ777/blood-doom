// The page around the game. It starts the game by itself, and is only seen while that loads and after somebody quits.

import { Program, load } from "./program.js";
import { Screen } from "./screen.js";
import { Input, Touch } from "./input.js";
import { Sound } from "./sound.js";
import { Files } from "./files.js";

const $ = (id) => document.getElementById(id);
const canvas = $("game"), start = $("start"), play = $("play"), status = $("status"), hint = $("hint");
const WAD = "doom1.wad";

let failure = "", running = false, screen, module, wad;
const files = new Files((text) => { failure = text; });
const sound = new Sound();
const input = new Input(canvas);
const touch = new Touch(input, $("touch"));

async function run() {
    if (running) return;
    running = true;
    failure = "";
    await sound.prepare();
    files.waiting = [];
    files.give(WAD, wad);
    // What the game has written here before.
    for (const name of await files.names()) if (name === "default.cfg" || name.startsWith("saves/")) files.give(name, await files.read(name));
    start.hidden = true;
    canvas.focus();
    screen.full = false;
    input.start();
    const program = new Program(module, [screen, input, sound, files]);
    window.game = { module, program, screen, input, sound, files };
    try {
        await program.play([WAD, "-window"]);
    } catch (e) {
        console.error(e);
        failure ||= "The game has stopped because of a mistake in it. Your saved games are still there.";
    }
    await files.written;
    input.stop();
    sound.SDL_OpenAudioDevice();
    screen.words.clear();
    running = false;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    status.textContent = failure;
    hint.hidden = true;
    start.hidden = play.hidden = false;
    play.focus();
}

document.addEventListener("fullscreenchange", () => {
    if (!running || !!document.fullscreenElement === screen.full) return;
    // Alt and Enter are the game's own keys for this, so that its menu shows how it is.
    for (const [kind, code] of [[0x300, 226], [0x300, 40], [0x301, 40], [0x301, 226]]) input.push(kind, [[16, code]], kind === 0x300 ? 1 : 0);
});

// The first click or key brings the sound, so nobody needs to be told any more. A phone gets the whole screen too.
const begun = (e) => {
    if (!running || hint.contains(e.target)) return;
    hint.hidden = true;
    if (e.pointerType !== "touch" || e.type !== "pointerup" || touch.wide) return;
    touch.wide = true;
    document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).then(() => window.screen.orientation?.lock?.("landscape")).catch(() => {});
};
for (const name of ["pointerdown", "pointerup", "keydown"]) addEventListener(name, begun, true);

// Not every browser counts a controller as somebody who wants sound. Then the hint stays.
input.onPad = () => sound.wake().then(() => { hint.hidden = true; }, () => {});

if (matchMedia("(pointer: coarse)").matches) hint.firstElementChild.textContent = "Tap to play with sound";
play.onclick = run;

try {
    screen = new Screen(canvas, (text) => { failure = text; });
    const sizes = await (await fetch("sizes.json")).json();
    const all = Object.values(sizes).reduce((a, b) => a + b, 0), got = {};
    const part = (name) => load(name, (size) => {
        got[name] = size;
        status.textContent = `Loading ${Math.min(Math.floor(Object.values(got).reduce((a, b) => a + b, 0) / all * 100), 99)}%`;
    });
    [module, wad] = await Promise.all([part("game.bin").then((code) => WebAssembly.compile(code)), part("doom1.bin"), files.open()]);
    run();
} catch (e) {
    console.error(e);
    status.textContent = `The game can't start here. ${e.message}`;
}
