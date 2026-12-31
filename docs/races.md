# Races

**Race a Ghost** in the main menu starts one level with a pistol, by the plain rules, while the player of another run shows as a blue figure. The ghost can be your best run or a file from a friend. First at the exit wins.

- `src/races.blood` has the race: which ghost, what is recorded, the results and the files.
- `src/runs.blood` plays a run without a picture. That proves its time, and tells where the player was in each tic. `Leg` is one level of it.
- `src/ui/race.blood` is the page of the menu.
- `Phantom` in `src/draw/wide.blood` draws a figure that is not in the game. Another mode can use it, and `Leg`, for ghosts of its own.

The ghost never touches the game or its random numbers. It is only looked up by `Level.time` when a picture is drawn, so a race plays back exactly without it.

## Files

**Export my best run** on the page for races asks for a name and makes one file, `races/exported/NAME.lmp`, from the best run of that level and difficulty. That is what you send to a friend. The folder opens by itself, unless you play with a controller, which can also pick the letters of the name: up and down change the last one, right adds one, left takes it away. Without a name the file is called after its level and time.

Whoever gets a run drops it on the game, or on the program. It is played once, copied to the ghosts of its level, and the page for races opens there with the run chosen.

Each game or add-on has a folder of its own, such as `races/doom2/` or `races/doom2+sigil/`:

- `my-runs/` gets a file whenever you beat your best time, such as `E1M1-UV-0m23s14.lmp`. No older file is changed or deleted. The best run is the one with the shortest time in its name.
- `ghosts/` is for the runs of others, called `E1M4-UV-0m16s91 NAME.lmp`, so that they are in order. The page **Ghosts** lists only those for the level that is chosen, the fastest first. A demo that you put there by hand shows too.

All of them are demos of version 1.9 of DOOM (109), which `-playdemo` and other programs play too. Times count from the first tic to the exit, to the tic. A longer demo races with its first level only. Demos of Boom, MBF and later programs do not work, and neither do those with several players.

Behind the end marker a run has the names of the WAD files that it needs, without their folders, in the way of PrBoom+ and DSDA-Doom (`src/run_files.blood`). If a dropped run does not reach the exit in the game that runs, that tells which one it is for. The program changes to that game if it finds it, and otherwise says which file is missing. A run without these names, such as an old demo, cannot tell, and the message says that.

A run is played once more before its file is written, and only kept if it reaches the exit in the same tic.

## What counts

- The menu, the pause key and the weapon wheel are allowed. The wheel is not in slow motion in a race. Tics that stand still are not in the file.
- The format has only 256 directions to turn by. What is left of a mouse movement counts for the next tic, and the picture shows it at once.
- Saves are off. A cheat, a rewind or `-turbo` makes the run not count, and the results say so.
- **Leave Race** is the first entry of the menu during a race, and leads to the title. New Game, Level Select, Load Game and Change Game end a race too.
- The use key after a death starts the race again. So does the end of the results. A better best run is the next ghost if you race your own.

## Limits

- A size of the view with a border (`-` pressed several times) does not show the ghost, and the automap does not either.
- 704 of the 748 demos of episode 1 in the collection of statcheck end like in the original program, in levels, order, whole seconds, kills, items and secrets. The other 44 all start in E1M1 and go wrong there. Those are with the shareware game, and why is not known. Such a run is refused, because it does not reach the exit. [known-gaps.md](known-gaps.md#never-compared-with-the-original-program) has the numbers for the full games.

`--check-runs LIST` plays the demos of a list of files, one path in each line, and writes what each did in every level.
