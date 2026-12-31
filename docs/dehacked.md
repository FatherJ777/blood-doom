# DeHackEd patches

DeHackEd was a program of 1994 that changed `doom.exe` itself: monsters, weapons, texts and rules. Its patches are text files, `.deh`. Boom later added names in place of numbers, `.bex`. The game reads both.

## How to use one

Drop the file on the window, or put it in the folder `mods` and tick it on the page **Mods**, see [mods.md](mods.md). A patch inside a WAD file, a lump `DEHACKED`, works by itself with that file. From the command line it is `-deh FILE...`.

Several patches work together. They come in this order, and the last one wins: lumps in WAD files, ticked files by name, then `-deh`.

## What works

| Part of a patch | Works? |
|---|---|
| `Thing`, `Frame`, `Pointer`, `Ammo`, `Weapon`, `Misc`, `Cheat` | Yes, all fields |
| `Text`: names of sprites, sounds, music and floors | Yes. A new sound or track has to be in one of the files |
| `Text` and `[STRINGS]`: pickups, locked doors, level names on the map, stories, the cast, cheats | Yes |
| The same: menus, questions, the texts before the start | No, these are worded another way here |
| `[CODEPTR]`, `[PARS]`, `[SPRITES]`, `[SOUNDS]`, `[MUSIC]` | Yes |
| `Sound` and `Sprite` by number, `[HELPER]`, `INCLUDE` | No |
| Actions, flags and fields of MBF and MBF21, and the new things, frames, sprites and sounds of DSDHacked | Yes, see [Newer mods](#newer-mods) |
| Files from before DeHackEd 2.3, which are not text | No |

What does not work is left out, and the rest still counts. The game says so once, and `mod-notes.txt` beside the settings lists it. Numbers that make no sense are left out or cut to what the game can calculate with. A patch whose frames go round in a circle without taking any time would hang the original. Here the game says that it stopped, and goes on with the mods off.

## Newer mods

Levels and patches for Boom, MBF, MBF21 and DSDHacked play by the rules of MBF21. Nothing has to be turned on: a level counts as one of Boom if it has a line, a flag or a sector that only Boom and later engines know, if its boss rules need one, or if a lump `COMPLVL` says so (all but `vanilla`). All other levels keep the rules of 1993.

- **Monsters and weapons:** every action of MBF and MBF21 with its arguments, homing and bouncing shots, friendly monsters, infighting and splash groups, ammo per shot, and as many new things, frames, sprites and sounds as a patch names.
- **Lines and sectors of Boom:** the general floors, ceilings, doors, locked doors, lifts, stairs and crushers, elevators, silent teleports, scrolling and carrying floors and walls, wind, currents, friction, general sectors, and light from other sectors.
- **Pictures:** deep water and false ceilings (242) with coloured fog, see-through walls (260) and things, skies from a line (271 and 272), floors that move, and the lists `ANIMATED` and `SWITCHES`.
- **`UMAPINFO`:** names, authors, pictures, skies, music, the next levels, texts, endings, par times, episodes and boss rules.
- **Maps** with nodes of ZDBSP (`XNOD`, `ZNOD`) or DeepBSP.

### What differs

- Monsters of MBF think a little differently there: they roll other dice for friends, for backing away and for ledges. Here only friends have rules of their own, and those are simpler.
- Bodies do not tip over ledges (MBF calls it torque).
- A shot of a player that finds no enemy does not look a second time for a friend.
- `FindTracer` takes the nearest enemy, not the first in the order of blocks.
- With modern lighting a coloured fog has the same strength near and far. Classic lighting shows it as it was made.
- The smaller views with a border and the 320x200 picture show none of these pictures. Swirling floors stand still.
- A boss rule knows monsters by the names of the format up to `BossBrain`, and all others as `Deh_Actor_` and the number.
- Of ID24, the format of Legacy of Rust, only the texts of pickups and the time and luck of respawning monsters are known. Its other fields, lines and lumps are left out.
- `OPTIONS`, `MAPINFO` and music that is not MUS or MIDI are left out.

## Which rules were on

A patch that changes play gives the rules a number. It is in saves, best runs, exported runs and replays of horde mode, so that none of them goes on with other rules, not even if somebody has edited the patch under its old name. A demo of another program tells no rules, so it races if it reaches the exit.

Without a patch all of this is off: demos, saves and pictures are as before.

## In the code

- `src/patch/read.blood` reads patches and `src/patch/names.blood` has their names. The original texts are not in the source, only a hash of each.
- `play.Tables` (`src/play/tables.blood`) is what the game asks about monsters, weapons, items and amounts. It is empty without a patch, and then the constant tables count.
- `src/play/numbers.blood` has the original numbers of things, frames, sounds and sprites.
- `src/patches.blood` finds the patches and tells the notes.
- `src/play/newer.blood` has what newer engines know beside each state, thing and weapon, and `src/play/newer_actions.blood` their actions. The lists are empty without such a mod.
- `src/play/boom_lines.blood`, `boom_movers.blood` and `boom_fields.blood` are the lines, floors and forces of Boom, and `src/draw/looks.blood` its pictures. `Level.boom` turns them on, for a relaxed WAD only, so a demo or a strict run never gets there.
- `src/patch/levels.blood` reads `UMAPINFO` into `play.LevelInfo`, and `src/way_on.blood` follows it from level to level.

It was compared with Chocolate Doom, which follows the original program closely: position, health and state of every object after 700 to 2,000 tics of the three shareware demos. Of 130 random patches 124 were the same, and the original crashed or hung in the other six. 79 patches from the net were tried in two demos each. None stops the game, and whatever the original could run was the same but for one patch for a later engine, whose flag names the original does not know.

The newer rules were compared with dsda-doom in the same way, on made-up maps and patches: 127 of 130 maps full of Boom's lines were the same in every tic for 400 tics. In the others something was thrown out of the map, or the view bobbed on a carrying floor. All 42 patches of a test set gave the same lists. Attacks were the same but for the dice named above. The pictures were compared by eye.
