# Known gaps

Where Boom is not DOOM v1.9, or where nobody knows whether it is. `build/tools scenarios` compares what is not listed here.

## Left out on purpose

- **Network play**, and with it the chat line. The rules for up to four players are there, because demos need them.
- **The joystick.** Its settings are kept, but do nothing. A window has [controllers](modern.md) of its own.
- **Screenshots**, and the original's start options for tests.
- **Gravis cards, the PC speaker and external MIDI devices.** Music sounds like an OPL chip, or in a window like the sampled instruments that [modern.md](modern.md#sound) describes.
- **Other games and versions:** demos that are not of version 1.9, and [some details](dehacked.md#what-differs) of mods for Boom and later engines.
- **The original's words.** Messages, questions, stories and the names of the cast are Boom's own. The stories take as long as the original's.
- **Saves of the original.** Boom has its own files.
- **`-loadgame` together with `-record`.** Boom refuses it.
- **The picture of a disk** while the game loads.

## Different, and you may notice

- **Loading out of a demo of the title sequence:** with the rules of `-altdeath` the original brings back items that the save does not have, and it can go on showing a player who is not there.
- **After a slow moment** or the melting of a screen, the original catches up. Boom goes on from where it was.
- **Sounds without a place,** such as your own shots, came slightly from the left or right in the original. In Boom they come from the middle. How the original mixed its sounds is not known.
- **Tracks whose head names fewer channels than they use:** the original leaves out the others, Boom plays them.
- **Walls seen almost from their edge:** 20 of those that were measured follow no rule that we found. The original fills the column for 8 of them and draws one row for 12. Boom draws one row.

## Memory outside

The original sometimes reads or writes memory that is not meant for it. What happens then depends on what lies there.

- **In pictures** Boom has 0 there: single pixels, in 12 tics of the three shareware demos.
- **Lines that lack their second side** give other heights in the original. Boom takes the reference's, or stops and names the line.
- **Lists that are too full** do what they do in the original up to a point. Beyond it Boom stops and names the limit.
- **Objects that are gone:** Boom never uses their place again in a level. In the original a new object can lie there, and whatever still points to the old one then means the new one. One case is known: a cube in the air while a save is loaded.
- **More than 32 spots for the cubes of the last boss:** Boom uses them all. What the original does is not known.
- **Settings files with a text without quotation marks, or a number with them:** Boom reads what is written.

## Never compared with the original program

The reference behaves like the original wherever both ran. These parts ran only in the reference:

- Sound effects: which one plays, how loud and from where.
- The music of the title, the intermission and the end.
- The registered DOOM and DOOM II, tic by tic. The scenarios use Freedoom in their place.

Recorded runs show more. 6,140 single-player runs of the full games from the collection of statcheck were played with the WAD files of the 2024 re-release. 5,871 of them end as in the original: 2,180 of 2,260 for DOOM, 2,376 of 2,381 for DOOM II, 765 of 885 for TNT and 550 of 614 for Plutonia. Most of the others were recorded with another version of the program, or on a map that the re-release changed. About 20 are not explained.

## Compared by nobody

No script reaches these, so Boom only follows the notes:

- Which sound plays when you leave through the menu.
- The map during a demo that you start with `-playdemo`, with the arrows of several players.
- The arrows of the others in a deathmatch, which do not show after a load out of a demo.

## Notes that are not here

Many comments in the sources name files such as `docs/behaviour/weapons.md` or `docs/trace.md`. Those are the notes that upstream Boom was written from. Upstream did not publish them, so they are not here either. `build/tools scenarios` also needs a program that is not in this repository: a reference engine made from Chocolate Doom, whose path goes in `REFERENCE`. The unit tests and `build/tools check` need neither.
