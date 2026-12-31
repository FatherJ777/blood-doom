# Voxel models

A voxel pack shows monsters, items and decorations as solid models built from small cubes, instead of the flat pictures of 1993. Blood Doom has no pack of its own. You add one, like a WAD.

## How to add one

1. Download **Voxel Doom II** by Daniel Peterson ("Cheello") from [its page on ModDB](https://www.moddb.com/mods/voxel-doom-ii/addons/voxel-doom-ii-with-parallax-textures). It is about 13 MB. The much larger file on the main page of the mod is another version with an engine of its own.
2. Put the file in the folder `mods`. A `.zip` need not be unpacked. The models show when the game starts, or once you open the page **Mods** if it runs already.

Or drop the file on the window of the running game, which keeps a copy in `mods`. The tick on the page **Mods** in the main menu turns it on and off. A folder `voxels` from an earlier version still counts.

**Options > Display > Voxel models** switches between Off, Monsters, Everything, and Not monsters. The last one keeps monsters as the flat pictures of 1993 and shows the rest as models: items, weapons on the floor, barrels, lamps, decorations, and also shots and fireballs. Dead monsters count as monsters, and so do players and the bodies of both that lie in a level from the start. Hanging victims and heads on sticks are decorations. To remove a pack, delete it from the folder `mods`.

## What to expect

- Only the look changes. Rules, demos, times and ghosts stay the same.
- It works with classic and with modern lighting, in the two largest view sizes. The smaller ones with a border show the sprites.
- Your own weapon stays a sprite.
- Only the models of a pack are used, and the angles and sizes in its `VOXELDEF`. Its scripts are for GZDoom and do not run, so items do not spin, rockets do not tilt, and there is no extra blood.
- A thing without a model stays a sprite.
- Large crowds take more time to draw. If a horde gets slow, choose **Off**.

Tried with version 2.4 as ModDB has it (`VoxelDoom_v2.4.pk3.zip`), on a demo of the shareware game.

## Which files work

`.pk3` and `.zip` files with models in the KVX format, `.wad` files that have them between `VX_START` and `VX_END`, and folders with loose `.kvx` files. Models are named after the sprite they replace, such as `TROOA.kvx`. MagicaVoxel files (`.vox`) and `.pk7` do not work.

## Credit

Voxel Doom is the work of Daniel Peterson. It does not come with Blood Doom. If you show pictures or videos with it, name "Cheello".

## In the code

- `src/zip.blood` reads ZIP files. `src/voxels.blood` finds packs, reads their rules and takes dropped ones.
- `src/draw/voxels.blood` holds the models. For each column of the screen, `cast_ray` walks through the grid of a model from front to back. The result is a strip of finished texels, which the painters of sprites paint, so walls, light and the haze of spectres work as with sprites.
- `src/draw/wide.blood` casts only for columns where nothing nearer hides the figure, and takes coarser versions of a model farther away.
- `Facing` in `src/smooth.blood` turns monsters smoothly instead of in steps of 45 degrees. It is for the picture only.
