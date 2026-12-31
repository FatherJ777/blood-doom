# Playing other WADs

## How to add one

- **You have DOOM on Steam or GOG:** start Blood Doom, press `Esc` and choose **Change Game**. The game looks for the WADs of both shops by itself. (Their usual folders were looked up, not tried on a real installation. If yours is missing, copy the WAD as below.)
- **You have a `.wad` file:** choose **Open WADs folder** on the same page and put the file there. It shows up in the list, also in folders inside that one. A `.zip` works too.
- **Or drag it:** drop a WAD on `Play Doom.exe` or `boom.exe`. Drop an add-on, and the right game starts with it. Drop several, and they play together. The window of the running game takes a WAD too, or a folder with one. The app for the Mac copies it to its own WADs folder.

The game you chose last starts next time. Each game and each add-on has its own saves.

**Horde Mode** is on the same page, after the games, if you have added its download. It needs DOOM II, and the page says so if there is none. See [horde.md](horde.md).

New pictures, sounds and voxel models are mods, with a page and a folder of their own: see [mods.md](mods.md).

## What works

"Tried" means that every level named started and ran for a moment in this version. Nobody has played them all to the end.

| WAD | Works? |
|---|---|
| DOOM (Shareware) | Yes, but it takes no add-ons. Tried, all 9 levels |
| DOOM, The Ultimate DOOM | Yes. Tried with the version of 2024, 2 to 6 levels |
| DOOM II | Yes. Tried with the version of 2024, 2 to 6 levels |
| Add-on levels for DOOM or DOOM II made for the original game, also called "vanilla" or "limit removing" | Yes. Tried with test files made for it: a map of 36,000 lines, new monster pictures, walls and floors, and a fifth and sixth episode |
| Final DOOM (TNT and Plutonia) | Yes. Tried, 2 to 6 levels of each |
| SIGIL, SIGIL II, No Rest for the Living, Master Levels | Yes. Tried with the versions of 2024, 2 to 6 levels of each |
| DOOM II of the BFG Edition | Should work, not tried |

## What works in part

| WAD | What to expect |
|---|---|
| Made for Boom, MBF, MBF21 or DSDHacked | Yes: their lifts, stairs, locked doors, elevators, conveyors, wind, silent teleports, deep water, coloured fog, see-through walls and skies, and what a `UMAPINFO` says. Tried with test files made for it and with Eviternity (all 32 levels started), and two levels each of Ancient Aliens, Scythe 2 and STRAIN. A few details differ, see [dehacked.md](dehacked.md#newer-mods) |
| With a DeHackEd patch, such as HACX and REKKR | Yes, see [dehacked.md](dehacked.md) |
| Legacy of Rust (`id1.wad`) and its deathmatch levels (`iddm1.wad`) | 7 of its levels started, and its own texts and items that come back work. It asks for ID24, the newest rules, and not all of those are there, so expect parts to be missing |
| Chex Quest | It starts as DOOM with other pictures, without its own rules. Not tried |

## What does not work

- Mods for GZDoom, ZDoom, Zandronum or Eternity: `.pk3` files, and levels in the UDMF or Hexen format. This includes Brutal Doom. Voxel packs are the exception: see [voxels.md](voxels.md).
- Music as OGG, MP3 or a tracker module. The level is silent then.
- Heretic, Hexen and Strife.

The **Change Game** page says so beside a file that cannot play. If an add-on stops with an error, the game goes back to the one before and tells why.

No commercial WAD comes with this program.
