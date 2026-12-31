# Options and original controls

Everything here also works in the Windows download. The [README](../README.md) has the short version.

## Playing other WADs

Pass `-iwad` to play DOOM or DOOM II. `doom1.wad` is the shareware game, the free first episode of DOOM.

```sh
build/boom -iwad doom1.wad
```

Without `-iwad`, a window starts the game you chose last on the **Change Game** page, or else the best one it finds; the shareware game comes after DOOM, DOOM II and Final DOOM. A WAD without an option before it, as in `boom scythe.wad`, plays with the game it was made for. It looks in the current directory, in `wads` there, beside the last game, in the paths of `DOOMWADDIR` and `DOOMWADPATH`, in the folders of Steam and GOG, and in `/usr/share/games/doom`. [wads.md](wads.md) lists what works.

Runs for tests, such as `--trace`, take the first of `doom1.wad`, `doom2.wad` and `doom.wad` in `DOOMWADDIR`, the current directory or `/usr/share/games/doom`.

## Controls

| Key | Action |
|---|---|
| Arrow keys | Walk and turn |
| `Shift` | Run |
| `Alt` with Left or Right, `,`, `.` | Strafe |
| `Ctrl` | Shoot |
| `Space` | Open doors and press switches |
| `1` to `7` | Switch weapon |
| `Tab` | Toggle the automap |
| `-`, `=` | Shrink or enlarge the view |
| `Pause` | Pause |
| `Esc` | Menu |
| `F1`, `F4` | Help, volume |
| `F2`, `F3` | Save, load |
| `F6`, `F9` | Quick save and quick load in the slot chosen on the first `F6` |
| `F5`, `F8`, `F11` | Detail, messages, brightness |
| `F7`, `F10` | End game, quit |

On the automap, `-` and `=` zoom, `0` fits the whole map, `f` toggles follow mode, `g` draws a grid, `m` places a mark, and `c` clears all marks.

The mouse turns and moves forward or back. The left button shoots, the right button strafes, and the middle button walks. You can change the arrow keys, `Shift`, `Alt`, `,`, `.`, `Ctrl`, `Space`, and the mouse buttons in `default.cfg`, which uses the original settings format.

## Command-line options

Run `build/boom -help` for the full list, or expand the table below.

<details>
<summary>All command-line options</summary>

| Option | Description |
|---|---|
| `-iwad FILE` | Load a specific game WAD file. |
| `-file FILE...` | Load extra WAD files whose data overrides the game. The shareware game rejects them. |
| `-warp E M` | Start on map M of episode E. For DOOM II, pass only the map number: `-warp M`. |
| `-episode N` | Start on the first map of episode N. |
| `-skill N` | Difficulty from 1, the easiest, to 5. Defaults to 3. At 0, levels are empty. |
| `-loadgame N` | Load save slot N, from 0 to 5. Boom stores saves as `boomsav0.dsg` to `boomsav5.dsg` in the current directory. |
| `-nomonsters`, `-fast`, `-respawn` | Remove monsters, make them faster, or respawn dead ones. |
| `-deathmatch`, `-altdeath` | Play under deathmatch rules, even solo. With `-altdeath`, items respawn. |
| `-timer N`, `-avg` | End each deathmatch level after N minutes, or after 20 with `-avg`. |
| `-turbo N` | Scale movement key speed in percent, from 10 to 400. |
| `-playdemo NAME` | Play `NAME.lmp` or the built-in demo `NAME`, then exit. |
| `-record NAME` | Record gameplay to `NAME.lmp` until you press `q`. |
| `-maxdemo N` | Stop recording after N KiB at most. Defaults to 128. |
| `-config FILE` | Store settings in `FILE` instead of `default.cfg` in the current directory. |
| `-soundfont FILE` | Play the music with the instruments of a SoundFont 2 file. |
| `-nosound`, `-nowipe` | Disable audio, or skip screen melt transitions. |
| `@FILE` | Read options from a file. |
| `-help` | Print all options. |

</details>

