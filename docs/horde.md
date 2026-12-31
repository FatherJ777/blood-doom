# Horde mode

An optional extra, which plays with the DOOM II of the player. The program always has it, but the page **Change Game** shows it only while its start file for Windows lies beside **Play Doom.exe**, or a file `horde-mode.txt` in the folder `game`. That file is the whole extra download. It passes `--horde`, which starts horde mode at once on every system. It has everything that the game has, and one arena in which ever larger waves come, up to 5,000 monsters at once.

- `Options.horde` says that it plays, and in the menus `Menu.horde`. While that is false nothing of `src/horde` runs. `src/horde/main.blood` prepares the game data for it, `act` in `src/horde/waves.blood` runs before each tic, and `Run` in `src/mode.blood` is what it keeps and shows.
- `src/games.blood` lists it as a game without a file if `has_horde` finds the start file, and starts it like any other. `last-game.txt` has one line more for it, so it comes back at the next start if it was played last.
- `src/horde/arena.blood` makes the lumps of the map when a game is loaded, with its nodes, and puts them in place of `MAP01`. The monsters, weapons and sounds are those of DOOM II, which the player has to have; without it a message says so. It leaves the shareware game out also because id Software asked for no new levels for that.
- `src/horde/waves.blood` has the waves, the supplies and the points.
- `src/play/crowd.blood` has what the rules need for thousands of objects. While `Game.crowd.on` is false none of it runs, and demos play as before.

## Differences from the rules of v1.9

- Monsters do an eighth of the damage to each other, or a large wave would end itself.
- From wave 6, 11 and 16 on the player does 2, 3 and 4 times the damage.
- A monster that has lost its target goes after the player again.
- A wave is over when a twentieth of it is left, which fights on in the next one, as the screen says. If the dead come back, by the rule or on Nightmare, it is also over after as many deaths as it had monsters, and otherwise after twice as many, because arch-viles raise the dead too.
- Wave 21 and later (`src/horde/endless.blood`) have a budget that grows by 15 percent each time and is spent on one theme, from wave 26 on on two, which the seed picks: arch-viles with others to raise, cyberdemons, masterminds, and six more. When 5,000 monsters are not enough to spend it, cyberdemons take the place of the others, until all are. That is so from wave 49 on. The player gets one more times the damage every five waves, ammunition three times as often, and a soul sphere before each. After four minutes the next wave comes in any case.
- From wave 49 on the arena can hold no stronger wave. There the player's damage stays at ten times, and the 15 percent go into what the monsters can take: about 4.6 times as much in wave 59 and 18 times in wave 69, without an end until nothing can be killed any more. Each wave they also walk and attack 4 percent of the usual speed faster, up to twice as fast from wave 73 on. Those that are left from the wave before change with the new ones. `harden_crowd` in `src/play/crowd.blood` does it.
- All monsters can climb the platform. In v1.9 a monster does not go where a part of it hangs over more than 24 units, which would keep out all that are wider than two steps, so horde mode leaves that rule out.
- The use key ends the wait before a wave.
- A run can start at a later wave, and Horde Settings can jump to another one in the middle of a run. Both bring the weapons, ammunition and armor for it.
- No more than 1,200 corpses stay, and 150 dropped things. Slots of objects that are gone are used again once nothing points at them.
- There are no saves and no other levels, and the menu does not offer them.

Its settings are those of the game in `default.cfg`: keys, sound, picture and all else that means the same in both. What only it has, the way demons think, the counter and the first wave, is in `horde.cfg` (`HORDE_SETTINGS` in `src/settings.blood`). Earlier versions were a program of their own with all settings in that file. The rest of an old one stays in it unread, but counts if there is no `default.cfg` yet.

Each fifth wave up to the twentieth has giants. In between come waves of only demons, only soldiers, or a quarter as many of the heavy monsters.

## All think at once

"Shared thinking" is on at the start, and T switches it at any time. Off is the way of v1.9: one after the other, straight at the player, and past an obstacle by chance. On is `src/play/thinking.blood`. The rule of the same name in the game itself is another one, made for any map, see "Shared thinking" in [modern.md](modern.md). In each tic, all monsters that are about to take a step weigh up their eight ways at the same time, on all processors. They look at the same frozen moment and change nothing, so the result is the same on any number of processors. Then they move in the usual order.

They go around the blocks and up the steps, keep out of each other's way, come from all sides and leave the line of fire. Those that shoot look for a place with a clear view. When and how well they shoot is as in v1.9.

The counter shows how long that and the rest of the rules took in a tic, which has 28.6 ms.

## The comparison

"Compare thinking" on the first page shows both ways beside each other: 1993 on the left, all at once on the right. `src/horde/compare.blood` has its rules and `src/compare.blood` its picture.

- A whole wave is laid out in one go, the chosen one but at least wave 10. Then the program copies the game. Until there both are the same, and from there on only the way of thinking differs.
- The player stands on the same spot of the floor in both, beside the platform. They can turn, shoot and change weapons, and both games get the same commands. They cannot walk, be pushed, die or run out of ammunition, as otherwise the same keys would soon mean another fight. The fist is left out because it turns the player towards what it hits.
- The key for the map shows both arenas from above. Zombies are pale, imps brown, pinkies pink, larger ones red and the giants yellow.
- "Damage taken" is what the player would have lost without armor. It counts on after the first 100.
- Only the right half is heard. Nobody comes nearer through a teleporter, no replay is recorded, and there is no rewind.
- Each comparison has another wave. Kills and damage change with it, so one run alone does not tell which way is stronger.

`--compare` starts with it, with `--wave N` for the wave. With `--frames` it prints the numbers of both at the end.

## Menus

It starts with a page of its own: start, difficulty, how the demons think and the rules for monsters. New Game opens it too. Horde Settings and Replays are in the main menu, which is also the one that Escape opens in a game. All that only horde mode has is there and nowhere else.

## Replays

`src/replays.blood` records each run in `replays/run-0001.horde` and so on, after each wave, at the death and at the end. No file is ever deleted. It has the start of the run and what the player did in each tic, with typed codes, chosen weapons, jumps to other waves and changes of how the demons think, about 12 KB for a minute at most. The same rules then play it again. For that nothing of a run may depend on the one before, so each starts as a new game.

Every five seconds and at the end the file has a sum of the state of the level. If a replay strays from it, the picture says so. After a change of the rules, change `REPLAY_MARK`, and old replays are listed as too old.

`--replay FILE` plays one alone and tells whether it has ended as the run did.

A run can be rewound, see "Rewind" in [modern.md](modern.md). A cancelled rewind changes nothing. After a rewind its replay has only what counted in the end, and the first line and the menu say how often it was rewound. Such a run is never the best one. If somebody rewinds after the end of a clean run, that one keeps its file and the rest gets a new one. Horde Settings turns rewind off.

## Drawing crowds

`src/draw/wide.blood` finds what stands in 64 columns at a time, on all processors, leaves out what others cover, and sorts the rest by the 48 rows that are painted together. The pictures are the same as before. The game itself uses this too.

`--wave N` starts at a wave, for tests. That, `--compare` and `--replay` mean `--horde` too.
