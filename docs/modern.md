# Modern display and controls

This version plays by the same rules as upstream Boom: still 35 tics per second, and the same demo traces. What differs is what a window shows and how it is controlled.

| Change | Where |
|---|---|
| The 3D view fills a monitor of any shape at any resolution, painted by all processors | `src/draw/wide.blood` |
| A picture for every refresh of the monitor, with movement smoothed between tics and mouse turns shown at once | `src/smooth.blood` |
| Ultrawide monitors of 21:9 and 32:9, and three monitors of 16:9 beside each other, are filled to the edges. **Options > Display > HUD > HUD position** brings the corners closer on them | `PAGE_WIDTH` and `reach` in `src/draw/wide.blood` |
| **Options > Display > Screen setup > Frame rate**: that of the monitor, whatever it is, or a limit from 60 to 500, or none. **Show frame rate** counts the pictures | `Window.follow` in `src/sdl.blood`, `src/overlay.blood` |
| The screen melt moves with every refresh too, in the original's columns and time | `src/ui/wipe.blood`, `src/live.blood` |
| An open menu stays in front of the screen melt, on its page and row, and takes keys, mouse and controller while the title sequence changes behind it | `Melt` in `src/draw/wide.blood`, `src/live.blood` |
| **Level Select** in the main menu starts any map of the game, with its name and an outline. Left and right change the episode, or go on by ten maps in DOOM II | `src/ui/levels.blood` |
| **Options > Display > Screen setup** has the window mode (see [Window modes](#window-modes)), the shape of the picture (full, 4:3, 16:10, 16:9, 21:9 and 32:9) and its resolution: **Native** is that of the screen, and the default. 4K, 5K and 8K are there on smaller screens too: the picture is drawn that large and averaged down, which smooths edges and far walls but takes as many times the work as it has pixels. `F5` steps from Native down through the smaller ones | `src/smooth.blood`, `src/shrink.blood`, `src/ui/menu.blood` |
| The largest view, one `=` past the one with the status bar, shows health, armour and the keys beside each other in the lower left corner, and the ammo of the current weapon in the right one | `src/ui/hud.blood` |
| **Options > Display > Screen setup > Drawn by**: the processor, or the graphics card, which is faster. See [Drawing on the graphics card](#drawing-on-the-graphics-card) | `src/draw/card.blood`, `src/draw/shaders.blood`, `src/gl.blood` |
| Full screen without a border at the start. `Alt` and `Enter` change to a window and back, the page Screen setup has an exclusive full screen too, and the next start remembers it | `src/live.blood`, `src/sdl.blood` |
| `Caps Lock` switches always-sprint on and off. While it is on, `Shift` walks | `src/controls.blood` |
| **New Game** shows the rules after the skill: fast monsters, monsters that respawn, no monsters. The pointer is on **Start game**, so one more key goes past them. They count for every new game until the program ends, start as the options `-fast`, `-respawn` and `-nomonsters` say, and stay with a save | `src/ui/rules.blood`, `src/rules.blood` |
| **Options** is a list of pages: Display, Sound, Controls, Gameplay and Accessibility. Display is about the picture, with a page of its own for the screen and one for what lies over the picture: the HUD, crosshair, level stats and messages. The size of the HUD is under Accessibility too. The game is darker behind every menu. Values are grey, the row of the pointer is gold, and a line below tells what it does | `src/ui/pages.blood`, `src/ui/menu_picture.blood` |
| The mouse works in every menu: it points, the left button chooses, a bar follows it while it is held, and the right button goes back. The pointer of the system is free while a menu is open | `src/ui/menu_mouse.blood`, `src/live.blood` |
| In the menus a controller changes a value only with a clear push to the side: a push up or down never does on its way back, and names change once for each push. On long bars, such as the wave to start at, a held direction gets faster after a second, with the arrow keys too. The pointer of the system hides while the controller is in use, until the mouse really moves | `src/gamepad.blood`, `src/pointer.blood` |
| `Escape` goes back one page, and closes the menu on its first page. Answering no returns to the menu | `src/ui/menu.blood` |
| Without a `default.cfg` a window starts with `W`, `A`, `S` and `D`, the arrows turn, and the mouse only turns. A `default.cfg` that exists keeps its keys | `src/settings.blood`, `src/main.blood` |
| Questions in a window use plain words, and `Enter` answers yes too. **Read This!** is left out of the main menu, as it tells the keys of 1993; `F1` still opens it | `src/ui/prompts.blood`, `src/ui/menu.blood` |
| Words without a picture in the WAD, such as **Level Select**, are put together from the letters of the other menu pictures. With other pictures than those of id they are in the letters of the messages | `src/ui/lettering.blood` |
| Episode 4 of The Ultimate DOOM, with its story and secret level | `src/app.blood`, `src/ui/stories.blood` |
| **Options > Display**: brightness and field of view, and under **HUD** a crosshair, with a sample of it beside the option, and level stats. **Options > Gameplay**: autosave, rewind and the slow weapon wheel | `src/ui/pages.blood`, `src/overlay.blood` |
| **Options > Controls** changes the keys, lists the fixed ones under **More keys**, and sets the mouse and the controller | `src/bindings.blood` |
| Controllers, with vibration for every shot, blow, wound and close blast, each with its own strength, for PlayStation 4 and 5 controllers also over Bluetooth. Holding the left trigger sprints, or walks while always-sprint is on, and pressing the right stick switches always-sprint, like `Caps Lock`. **Options > Controls > Controller buttons** lists them all | `src/gamepad.blood`, `src/ui/pad.blood` |
| Adaptive triggers of the PlayStation 5 controller: the right one has another pull for each weapon and is loose without ammunition, the left one has a slight bump at its start and is loose after it. **Options > Controls** turns them and the vibration off, each by itself | `src/feel.blood`, with all strengths in one place, and `Pad.set_triggers` in `src/sdl.blood` |
| On Windows a controller keeps working when another program opens a window by itself, and the game comes back to the front without a click. Whoever uses the keyboard or the mouse goes to the other window as ever | `src/attention.blood` |
| Texts that name a button show its picture: those of a PlayStation with a controller from Sony, and those of an Xbox with any other. Questions, rewind, races and horde mode name keys again once somebody uses the keyboard or the mouse. The pictures are drawn for this version, in metal like the status bar | `src/ui/buttons.blood` |
| The weapon wheel: holding `Q`, or the right shoulder button or `Y` (triangle) on a controller, slows the game to a fifth, with all sounds and the music as much longer and lower, and the mouse or the left stick points at a weapon. The right stick still looks around. Letting go or a click takes it, and `Escape` does not. A short press goes back to the last weapon, or on to the next one with the shoulder button | `src/selector.blood`, `src/drag.blood`, `src/flow.blood`, `src/draw/selector.blood` |
| Modern lighting, which starts off: shots, fire, lamps and explosions light up what is around them in their own colour, walls and monsters throw shadows, corners and the ground under things are darker, slime and ceiling lamps shine, and light fades without steps. **Options > Display > Lighting**, `L` or up on the cross of a controller switch it, also during play. Classic lighting is painted by the same code as before | `src/draw/lighting.blood` |
| Voxel models in place of sprites, from a pack that the player adds: **Options > Display > Voxel models**, and a tick on the page **Mods**. Without a pack nothing changes. See [voxels.md](voxels.md) | `src/voxels.blood`, `src/draw/voxels.blood` |
| A page **Mods** with a tick for each mod in the folder `mods`: voxel packs and WAD files with pictures, sounds or music. See [mods.md](mods.md) | `src/mods.blood`, `src/ui/mods.blood` |
| **Race a Ghost** in the main menu: a level against your own best run, or against any demo of version 1.9, also one from a friend. See [races.md](races.md) | `src/races.blood`, `src/runs.blood`, `src/ui/race.blood` |
| Rewind: holding `R`, or `B` (circle) on a controller, runs the level backwards. Letting go stands still there: `E` or `A` (cross) goes on from that moment, `Escape` or `Y` (triangle) runs forward to where it began, and holding again goes further back. There, holding `T`, or `X` (square), goes forward again, up to where it began. After a death two lines offer the choice: use starts the level again, and holding rewinds. With rewind off only the first shows. It is silent until the game goes on. **Options > Gameplay > Rewind** turns it off | `src/rewind.blood`, `src/play/moments.blood` |
| The mouse wheel and the shoulder buttons go through the weapons that can fire, and show them in a row. The icons are the pictures of the player's own WAD files | the same, `src/play/choice.blood` |
| Each game has its own saves, in `saves/` and the name of its WAD files. Saves that earlier versions left beside the program are copied there | `src/saves.blood` |
| An autosave at the start of each level, last in the menu for loading | `src/saves.blood` |
| Pictures wider than 320 pixels, as newer releases have | `src/draw/picture.blood` |
| The mouse turns and does not walk, unless **Options > Controls > Mouse walks** is on. `-novert` turns that off | `src/live.blood` |
| **Options > Accessibility**: colours for three kinds of colour blindness, and fewer flashes: weaker or no tints of the screen, and no blinking lights or glare of shots | `src/calm.blood` |
| Larger messages, menus and lines about rewinding, as far as a page fits, and a larger or smaller status bar or full-screen HUD, on the same page | `src/large.blood`, `Layer` in `src/draw/wide.blood` |
| **Options > Sound**: music with sampled instruments, cleaner effects, up to 32 sounds at once, a room echo, headphones and varied pitch. Every one can be set back to the original | `src/sound/synth.blood`, `src/sound/scene.blood`, `src/hearing.blood` |
| Small, smooth corrections when the sound card and the game drift apart, instead of lost or doubled samples | `src/sdl.blood` |
| A version for browsers, with keyboard, mouse, controller or touch | `web`, see `web/README.md` |
| Windows on x86-64 | `package.blood`, `windows` |
| An app for the Mac and an AppImage for Linux. Both keep settings, saves and WADs in a folder of the person, and find what comes with them inside | `home_folder` and `shipped_folder` in `src/games.blood`, `mac`, `linux` |
| A WAD dropped on the window plays at once, on every system | `drop_on` in `src/games.blood`, `Dropped` in `src/sdl.blood` |
| All pixels of a display that the Mac or Wayland enlarges | `REAL_PIXELS` and `Window.pixel` in `src/sdl.blood` |

`default.cfg` has more settings: `resolution` (rows, or 0 for those of the screen; 2160, 2880 and 4320 also work on a smaller one), `screen_shape` (0 to 5, in the order above), `always_sprint`, `field_of_view` (70 to 120, for a 4:3 picture), `crosshair` (0 to 2), `level_stats`, `autosave`, `stick_speed` (1 to 10), `vibration_level` (0 off, 1 light, 2 normal, 3 strong), `trigger_feel` (0 off, 1 light, 2 full), `key_weapon_wheel`, `key_lighting`, `key_rewind`, `rewind` (0 off, 1 on), `modern_lighting` (0 classic, 1 modern), `shared_thinking` (0 off, 1 on), `voxel_models` (0 off, 1 monsters, 2 everything, 3 everything but monsters), `wheel_slow_motion`, `mouse_walks`, `windowed` (0 borderless, 1 window, 2 exclusive), `hud_place` (0 edges, 1 near the middle), `frame_rate` (0 monitor, 1 to 9 for 60, 90, 120, 144, 165, 180, 240, 360 and 500, 10 no limit) and `show_frame_rate`.

The options for accessibility are `colour_help` (0 to 3: off, weak red, green or blue), `screen_flashes` (0 full, 1 less, 2 off), `text_size` and `hud_size` (0 normal, 1 large, 2 small, at two thirds). In a picture of 4:3 the status bar already has the full width and stays as it is when large. The map keeps the usual bar when small.

Traces and scripts use the original 320 by 200 renderer, so tests against the reference engine work as before.

## Sound

The sampled music needs a SoundFont 2 file, `instruments.sf2`, in the folder where the game starts, or any other one with `-soundfont FILE`. It is not part of the source. Releases use [GeneralUser GS](https://www.schristiancollins.com/generaluser) by S. Christian Collins, whose license lets software include it. Without a bank the music sounds like the original sound card, and the menu has no **Music style**.

`default.cfg` has `music_style` (0 sound card, 1 instruments), `effects_style` (0 original, 1 clean), `room_echo` (0 off, 1 light, 3 heavy; 2 was a strong one of an earlier version and counts as 1), `headphones`, `varied_pitch` and `sounds_at_once` (0 to 3, for 3, 8, 16 and 32). In a window the last one counts instead of `snd_channels`.

`--music D_E1M1 --samples out.raw` writes a track as signed 16-bit pairs at 44,100 per second, with `-soundfont FILE` for sampled instruments. Without that option, traces and scripts keep the original sound.

## Testing without a window

In levels with thousands of monsters, such as NUTS, all processors look for what is in view (`wide_crowd`, `seen_lamps`), and the picture is painted in thinner bands of rows. Modern lighting leaves out what lies behind something nearer, see `src/draw/covered.blood`. The pictures stay the same, but for the shimmer of spectres at the edges of bands, and for monsters that are equally far away, of which another one can be in front.

The largest maps, such as Okuplok, have tens of thousands of objects that only wait. `waits_on` in `src/play/mobj.blood` counts their time down without looking at anything else, and the rewind keeps only that of them, so it reaches further back. Searches for a sector start from squares of the map, see `src/play/places.blood`. All of it leaves the rules as they are: demos end the same.

With `SDL_VIDEODRIVER=dummy`, `--size 2560x1440 --frames 600 --picture last.ppm` plays 600 pictures for a monitor of that size, tells how long each took, and writes the last one. `--hidden` does the same on a real graphics card, with a window that never shows. `--input FILE` plays keys and the mouse from a script, such as `5 down escape`, `7 up escape`, `60 end`. In scripted runs `--ultimate` turns the fourth episode on.

## Shared thinking

**Shared thinking**, under Game Rules and under **Options > Gameplay**, is off at the start and can change in the middle of a game. `src/play/sharing.blood` has it. Before each tic all monsters that are about to act look at the same frozen moment, on all processors: whether they see their target, whether the step they want is free, and where things that fly or slide will be. They change nothing, so the result is the same on any number of processors. Then all act in the usual order. If something has moved into a place since, the monster waits for its next thought. Steps that touch special lines or moving floors, and everything the rule does not know, go through the rules of v1.9.

A monster that hunts the player also knows the way on foot, up to 48 squares of 64 units: around walls, over steps, and through doors that monsters can open. Farther away, or where that way ends, it goes straight for the player as in v1.9. When and how well monsters shoot does not change.

With the rule on a game is no longer that of v1.9, so races, ghosts, demos and recordings never use it. Saves do not depend on it: a loaded game goes on with what the option says. Horde mode has its own way of thinking under the same name, see [horde.md](horde.md).

## Modern lighting

`src/draw/wide.blood` finds what is in view as ever, and with modern lighting on it says for every strip on which surface it lies. `find_lamps` picks up to 48 lamps by the bright pictures of `play.STATES` (`LAMP_KINDS` has their reach and strength), and takes each colour from the picture itself, so other WADs get lamps that match. `lamp_stops` finds for 512 directions around a lamp what stops its light. The light and the haze of a lamp, candle or torch come from its bulb or flame (`bulb`, a part of the height of its first picture, or of its voxel model). The slime in a barrel has a faint green haze and tints what stands beside it, but not the floor or the barrel's own sides; at most 16 barrels do that, and only in places that no lamp needs. Lamps that are close to each other share their light (`thin_out`), so that many shots do not hide the monsters. Slime, lava and other shining floors light the rooms around them: `find_spill` works that out once, when a level starts, in squares of 16 units. `paint_lit` works the light out every 16 pixels or fewer and lets it change evenly in between. `prepare_light` finds once for each picture what all processors need: which lamps reach a strip of wall, and the floors in their full colours. The pixels are painted plain first and lit eight at a time after that.

It is for the large view only (the two largest sizes), not for the smaller ones with a border. Night goggles and invulnerability show the classic view. With fewer flashes, shots and explosions light up less or not at all, and lamps do not flicker. Nothing of it gets back into the game, so demos and saves stay the same.

## Drawing on the graphics card

`Wide.look` finds what is in view on the processor, as before. Then either `Wide.paint` fills in the pixels, or `src/draw/card.blood` sends the same strips, rows and posts to the graphics card, which needs OpenGL 3.3. SDL2 finds its functions, so the game has no new files. If the card cannot do it, the processor goes on and a message says so. The option can change while you play.

- The menus, the status bar and the automap are painted by the processor either way, and laid over the picture. In split screen the processor paints both halves.
- In classic lighting the pictures are the same, pixel for pixel, but for the pinky that is hard to see: the processor paints in strips of 48 rows, and its shadows do not look over their edges. In modern lighting some pixels are a little lighter or darker, as the card works out the light of each pixel by itself and the processor that of a few and what lies between.
- The formulas of the light are in `src/draw/lighting.blood` and `src/draw/shaders.blood`. Whoever changes one changes both.
- A shadow shows the pixels above and below it, so they must be there. `Rounds` paints as much as it can at once, copies that part of the picture and goes on with the shadows over it.
- To compare them, run the same thing twice with `graphics_card` 0 and 1 in the settings, `--size`, `--frames` and `--picture`. Without a screen the second needs `xvfb-run`.

## Other programs

A picture is ready when the last processor has done its part. On Windows a busy program could take one of them away for 40 milliseconds, so `sdl.come_first` gives the threads that draw a higher priority at the start. They sleep between two pictures.

## Rewind

While somebody plays, `play.Moments` keeps the state of the level every four tics: a copy of `Game` without its long lists, and of those only what differs from the next moment. A new field of `Game`, `Level` or `Run` is kept by itself, unless it is a list that `swap_lists` takes out. Going back restores the state exactly, so the same input leads to the same result as before.

It reaches two minutes back, or as far as 256 MB last (64 in a browser), which is just under a minute with 5,000 monsters fighting. It ends at the start of the level or a loaded save.

The moments that somebody goes back over stay in `Moments.ahead` until they choose, so they can go forward again as well, up to the exact state where it began. Going on from there drops them (`settle`), and only that makes the run a rewound one. A cancel, a menu or the end of the program returns through them to the exact state where it began, and the run stays clean.

A run that was rewound does not pass as a clean one. `is_clean_level` and `is_clean_game` in `src/rewind.blood` tell, and whatever compares times or results has to ask them. The level stats and the page after a level say it too, and a save keeps it. There is no rewind in demos and replays, or while `-record` or `--record-script` runs.

## Window modes

- **Borderless** is a window over the whole screen. The desktop stays as it is, so changing to another program is quick.
- **Exclusive** takes the screen for itself, at the resolution and refresh rate of the desktop. When somebody changes to another program it is minimized. With the graphics card painting, the driver decides how much this differs from borderless.
- **Window** is a normal window.

On Windows both full screens stay above all other windows while the game has the focus, so a program that opens a window by itself opens it behind the picture. It can still take the focus: then the controller goes on and the game takes the focus back (`src/attention.blood`). With `Alt`, a Windows key or a click somebody goes to another program as usual, and the game goes below it.

The time of the last input that Windows keeps is no use to tell whether somebody wanted the other window: a mouse that trembles by one pixel, and on some computers the controller, move it on. The game goes by what it has seen itself.

## Known limits

- A demo that is recorded can only say the number of a weapon, so there the wheel cannot tell the two shotguns, or the fist and the chainsaw, apart. `--record-script` leaves out what the wheel and the mouse wheel do.
- The automap, the finale and other pictures without wide versions stay 4:3.

## Levels and mods for Boom and later engines

[dehacked.md](dehacked.md#newer-mods) says what works and where it is in the code. A sector of such a level can move its floor and its ceiling at the same time, and the overflow of v1.9 with more than 8 special lines in one place is off.

## Other WADs

[wads.md](wads.md) is the list for players. In the code:

- `src/games.blood` finds games and add-ons, knows them by their lumps, and starts one after the other. `src/ui/games.blood` is the **Change Game** page. The window, the controller and the sound stay open from one game to the next, and the last picture stays until the next game shows its first (`src/stage.blood`).
- A window sets `wad.Wad.relaxed`. Then the limits of v1.9 do not count, and what it would stop at is mended or left out: missing pictures and sounds, textures of any height, unknown things, empty block maps, extended nodes (`src/play/long_maps.blood`). Scripted and traced runs leave it off, so they stay as strict as before.
- `Wad.merge` puts the sprites and floors of all files between one pair of markers.
- `last-game.txt` beside `default.cfg` has the last choice.
- On Windows the window opens before the first game loads (`open_early` in `src/stage.blood`), black and in front of the others. For five seconds after that it comes back if another one covers it by itself (`arrive` in `src/attention.blood`).
- `last-focus.txt` there names the programs that took the focus while a controller was in use, when, and what the game made of it (`src/attention.blood`). It keeps the last 20, only on Windows, and nothing leaves the computer.
- `last-freeze.txt` there tells what the game waited for when the picture stood still for half a second or more (`src/stalls.blood`). It keeps the last 20 times.
