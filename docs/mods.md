# Mods

A mod changes how the game looks, sounds or plays, with whatever game or levels you choose. New levels are not mods here: they go in the folder `wads` and start from **Change Game**, see [wads.md](wads.md).

## How to add one

Put the file in the folder `mods`. A `.zip` need not be unpacked, and a folder that was unpacked works too when you drop it on the window. **Mods** in the main menu lists what is there, with a tick for each, and has a row that opens the folder.

Or drop it on the window of the running game. It is copied to the folder, ticked and used.

Changes count once you leave the page. Voxel packs change at once. Other mods need a new start, so in the middle of a game you are asked first.

## Which ones work

| Mod | Works? |
|---|---|
| Voxel packs, such as Voxel Doom | Yes, see [voxels.md](voxels.md) |
| `.wad` files with other sprites, weapons to look at, walls, floors, sounds, music or menu pictures | Yes, with the full DOOM or DOOM II. Tried with test files made for it |
| DeHackEd patches, `.deh` and `.bex`: other monsters, weapons, texts and rules | Yes, for DOOM 1.9, Boom, MBF, MBF21 and DSDHacked, also with the shareware game. See [dehacked.md](dehacked.md) |
| Mods for GZDoom and other engines, such as Brutal Doom | No |

- The shareware game takes no `.wad` mods, as in 1993. Voxel packs work with it.
- A mod in the folder `mods` starts with a tick, unless it can change how a level plays. A file without levels in the folder `wads` is listed too, without a tick.
- Of several `.wad` files in one `.zip` the largest is used.
- Horde mode uses the same folder and keeps its own ticks.
- If the game stops with an error, it goes on with all these mods off and says so. The reason is in `last-error.txt`.

## Saves, races and demos

Mods that only change pictures or sounds share the saves and races of the game. One that can change how a level plays, such as a DeHackEd patch or a file with a list of wall textures, has its own: `saves/doom2+name` and `races/doom2+name`. So a ghost never runs against somebody with other rules. Demos that you play or record from the command line leave out all mods but voxels.

## In the code

- `src/mods.blood` finds the mods, tells their kinds by what is in them, and keeps the ticks in `mods.txt`, or `mods-horde.txt`.
- `use_mods` in `src/games.blood` gives the ticked ones to a game that starts: `Options.mods` are WAD files, which load after the game and before levels, `Options.patches` DeHackEd patches, and `Options.packs` voxel packs. `Options.ruling` are those that keep saves apart.
- `src/ui/mods.blood` is the page. A change waits there until `left_mods`.
