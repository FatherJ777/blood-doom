# Blood Doom

**Classic DOOM, rewritten in the [Blood](https://blood-lang.org) programming language, polished for modern computers. It runs on Windows, Mac and Linux.** Widescreen at your monitor's full resolution and refresh rate, controller support, a weapon wheel, rewind and races against ghosts. Underneath, it aims to play just like the original.

A modern remaster built on [Boom](https://github.com/Vrtak-CZ/boom), Patrik Votocek's port of DOOM to Blood.

![A shotgun fight with an imp and a sergeant in the first episode of DOOM](docs/pictures/hero.jpg)

## Play it now

**Windows**

1. Download **blood-doom-windows.zip** from the [latest release](../../releases/latest).
2. Unzip it anywhere.
3. Double-click **Play Doom.exe**.

Windows may warn you about an unknown publisher, because the program is not signed. Choose **More info**, then **Run anyway**, or [build it yourself](#build-it-yourself).

**Mac** (macOS 15 or newer, Apple silicon or Intel)

1. Download **blood-doom-mac.zip** from the [latest release](../../releases/latest) and unzip it.
2. Move **Blood Doom** to your Applications folder and open it.
3. macOS warns you the first time, because the app is not signed with a paid Apple account. Click **Done**, then open **System Settings > Privacy & Security**, scroll down and click **Open Anyway**. You need to do this once.

**Linux** (a system from 2018 or newer)

1. Download **blood-doom-linux-x64.tar.gz** from the [latest release](../../releases/latest) and unpack it.
2. Double-click **Blood Doom.AppImage**. If nothing happens, open its properties and allow it to run as a program.

On Windows and Linux, the processor has to be an Intel or AMD one with AVX2, which most have had since about 2015.

You don't need to own DOOM. Every download comes with the original shareware episode, *Knee-Deep in the Dead*: nine levels, free since 1993. If you have the full DOOM or DOOM II from Steam or GOG on Windows, or from Steam on Linux, it finds that and starts it instead.

## Recommended: see it in 3D

The first thing to add is **Voxel Doom II** by Daniel Peterson, known as **Cheello**. It's a free mod that turns the flat monsters and items into solid 3D models.

1. Download `VoxelDoom_v2.4.pk3.zip` from [Cheello's page on ModDB](https://www.moddb.com/mods/voxel-doom-ii/addons/voxel-doom-ii-with-parallax-textures). It's about 13 MB.
2. Put it in the **mods** folder, right beside **Play Doom.exe**. You don't need to unzip it.
3. Start the game. The monsters are 3D now.

**On a Mac or Linux,** press `Esc` in the game, choose **Mods**, then **Open mods folder**, and put the file there. It doesn't matter if Safari has unpacked it.

To turn it off or on, press `Esc` and choose **Mods**.

All the voxel models are Cheello's work. The mod isn't part of this download, and without it you see the flat pictures of 1993. Please get it from their page and thank them there. [More about voxel models](docs/voxels.md)

## Use your own WAD

A WAD is the file that holds a DOOM game: its levels, art and sound. If you own DOOM on Steam or GOG, you already have some.

1. Put your `.wad` file, such as `doom2.wad`, in the **wads** folder, right beside **Play Doom.exe**.
2. Start the game, press `Esc` and choose **Change Game**.
3. Pick it. Next time it starts right away.

**On a Mac or Linux,** press `Esc` in the game, choose **Change Game**, then **Open WADs folder**, and put the file there.

Add-on levels go in the same folder, also as a `.zip`. The games you have from Steam or GOG are usually in the list already, without copying anything.

| Game | Works? |
|---|---|
| DOOM shareware, the first episode | Yes, included |
| DOOM and The Ultimate DOOM, all four episodes | Yes |
| DOOM II | Yes |
| Add-on levels made for the original DOOM or DOOM II | Yes |
| Final DOOM (TNT and Plutonia), SIGIL I and II, No Rest for the Living, Master Levels | Yes |
| Legacy of Rust | The levels run, but parts of its newest rules (ID24) are missing |
| Levels made for Boom, MBF and MBF21 | Yes, with small differences |
| Levels made for GZDoom | No |

[The full list](docs/wads.md) has the details.

The full games are not included here, and please don't ask for them.

## Mods

Put a mod in the **mods** folder, then press `Esc` and choose **Mods**. Each one has a tick to turn it on or off. You can also drag a mod onto the game window.

| Mod | Works? |
|---|---|
| Voxel models, such as Voxel Doom II | Yes |
| New looks for monsters, weapons and walls, or new sounds and music, as a `.wad` | Yes, with the full DOOM or DOOM II |
| Changed monsters, weapons, texts and rules in a DeHackEd patch (`.deh` or `.bex`) | Yes, from DOOM 1.9 to MBF21 and DSDHacked |
| Mods for GZDoom, such as Brutal Doom | No |

New levels go in the **wads** folder instead. [More about mods](docs/mods.md)

## Race a ghost

![A blue ghost runs ahead in a race in the first episode of DOOM](docs/pictures/race.jpg)

Choose **Race a Ghost** in the main menu and run a level against your own best time, or against a friend. The other run shows as a blue figure beside you, and the first at the exit wins.

- **Your best run is saved** by itself. **Export my best run** on that page gives it a name and makes one file to send to a friend.
- **To race someone else's run,** drop their `.lmp` file on the game window. It opens the right level, and the right game if you have it. Most single-player demos of DOOM 1.9 work too. Those made with newer engines don't.
- Races follow the original rules. Cheats and rewinding make a run not count.

[More about races](docs/races.md)

## Optional: horde mode

Waves of monsters, up to 5,000 at once, come at you in one big arena. It's an optional extra for Windows with a small download of its own, and it needs your own copy of DOOM II:

1. Download `blood-doom-windows-horde-mode.zip` from the [releases page](../../releases/latest) and open it.
2. Put **Play Horde Mode (needs Doom II).exe** in your **Blood Doom** folder, beside **Play Doom.exe**.
3. Put `doom2.wad` in the **wads** folder. If you have DOOM II from Steam or GOG, it looks for that by itself.
4. Double-click the new file. From then on **Horde Mode** is also in the game, under `Esc` and **Change Game**.

Pick the difficulty and the rules on its first page. Press `T` while you play to choose how the demons think: as in 1993, or all at once, so that they go around walls and come at you from every side.

**Compare thinking** on the first page shows the same wave twice, side by side: demons that think as in 1993 on the left, and all at once on the right.

Horde mode has no saves, but it keeps a replay of every run. [How it works](docs/horde.md) has the details.

## What's different from 1993

![An imp throws a fireball, in a 21:9 picture](docs/pictures/ultrawide.jpg)

- **Fills your screen.** True widescreen, including ultrawide, at any resolution, with a new picture for every refresh of your monitor.
- **Plays like a modern shooter.** WASD and mouse, always-sprint, field of view, crosshair, keys you can change, and controllers with vibration. On a PlayStation 5 controller each gun has its own trigger pull. Both can be turned off.
- **Modern lighting, if you want it.** Fireballs, gunfire, lamps and explosions light up the room and throw shadows. One button switches between classic and modern while you play. It starts on classic.
- **Weapon wheel.** Hold `Q` to slow time and pick a weapon. The mouse wheel works too.
- **Rewind.** Hold `R` to run the level backwards, up to two minutes, then let go: the game waits while you go further back, forward again with `T`, resume from there or cancel. When you die, the screen offers both: restart the level, or rewind. You can turn it off.
- **Level select.** Start any level, with its name and a map outline.
- **Better sound.** Music with real instruments, cleaner effects and up to 32 sounds at once. You can also have the 1993 sound card back.
- **Accessibility.** Help for three kinds of colour blindness, fewer flashes, and larger text and HUD.
- **Autosave**, separate saves for each game, and optional rules such as fast or respawning monsters.

What hasn't changed is the game. It still runs at 35 steps per second and follows the original's rules, quirks included, and most of the modern options can be turned off.

![The same moment with classic lighting on the left and modern lighting on the right](docs/pictures/lighting.jpg)

| | |
|---|---|
| ![The weapon wheel](docs/pictures/weapon-wheel.jpg) | ![The level select](docs/pictures/level-select.jpg) |
| ![The main menu](docs/pictures/menu.jpg) | ![The accessibility options](docs/pictures/accessibility.jpg) |

## Controls

| Action | Keyboard and mouse | Xbox | PlayStation |
|---|---|---|---|
| Move | `W` `A` `S` `D` | Left stick | Left stick |
| Look | Mouse | Right stick | Right stick |
| Fire | Left click | RT | R2 |
| Open doors, use | `Space` | A or X | Cross or Square |
| Run, or walk while always-sprint is on | Hold `Shift` | Hold LT | Hold L2 |
| Always sprint | `Caps Lock` | Press right stick | R3 |
| Weapon wheel | Hold `Q`, and the mouse points | Hold RB or Y, and the left stick points | Hold R1 or Triangle, and the left stick points |
| Next or previous weapon | Mouse wheel, or `1` to `7` | RB or LB | R1 or L1 |
| Last weapon | Tap `Q` | Tap Y | Tap Triangle |
| Rewind | Hold `R` | Hold B | Hold Circle |
| Forward again, while rewound | Hold `T` | Hold X | Hold Square |
| Classic or modern lighting | `L` | D-pad up | D-pad up |
| Map | `Tab` | View | Touchpad |
| Menu, or back one page | `Esc`, or right click to go back | Menu | Options |
| Save and load | `F2` and `F3` | In the menu | In the menu |
| Full screen or window | `Alt`+`Enter`, on a Mac `Option`+`Return` | | |

The menus work with the mouse, the keyboard or a controller. Change the keys under **Options > Controls**. [All other keys and command-line options](docs/reference.md) have their own page.

## Build it yourself

You need SDL2, Clang 16 or newer, `lld`, and [Mise](https://mise.jdx.dev), which installs the Blood compiler. On Debian or Ubuntu:

```sh
sudo apt-get install --no-install-recommends clang lld libsdl2-dev
mise trust
mise install
mise run start
```

That builds the game and starts it. Put `doom1.wad`, the free shareware game, or a WAD of your own in the folder first. For Windows, see [windows/README.md](windows/README.md). The downloads for the other systems are made as in [mac/README.md](mac/README.md) and [linux/README.md](linux/README.md).

`mise run check` runs the type checker, the linter and the tests. [docs/modern.md](docs/modern.md) explains each change and where its code is, and [docs/known-gaps.md](docs/known-gaps.md) lists where the game differs from the original.

## Credits and licences

Blood Doom is built on [Boom](https://github.com/Vrtak-CZ/boom) by **Patrik Votocek**, who rewrote DOOM in Blood. The modern features were added by [FatherJ777](https://github.com/FatherJ777) with Claude.

The code is [MIT](LICENSE) licensed. [CREDITS.md](CREDITS.md) lists every other part and its licence.

The pictures show DOOM, (c) id Software. DOOM is a trademark of id Software LLC. This is a fan project. It is not made, endorsed or supported by id Software, Bethesda or ZeniMax, and it has nothing to do with the 1997 game *Blood*.
