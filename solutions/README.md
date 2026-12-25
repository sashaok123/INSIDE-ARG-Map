<div align="center">

# Solve the puzzles yourself

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

Players have been solving the puzzles around INSIDE since 2016. Here every solved puzzle gets a folder of its own, with everything you need to do it again: what was given at the start, the steps of the players, their files, the scripts and the right result. New folders are added one by one.

<div align="center">

[Front page](../README.md) · [Solved puzzles in short](../pages/solved-puzzles.md) · [The map with all finds](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en)

</div>

<div align="center">

## The puzzles

</div>

<!-- folders -->

<table>
<tr>
<td width="280" align="center"><a href="10-pc-acorn-41/README.md"><img src="10-pc-acorn-41/result/3_acorn.png" width="260" alt="A square of 32 by 32 cells. Light cells draw an acorn and the number 41, orange cells lie across its lower part."></a></td>
<td>

**[The acorn from the PC printer](10-pc-acorn-41/README.md)**

Put the lines of the printer in order until they draw an acorn, then lay a step of the Game of Life over it.

Solved on 10 June 2021 · Level: medium

</td>
</tr>
<tr>
<td width="280" align="center"><a href="20-the-end/README.md"><img src="20-the-end/result/4_wide.png" width="260" alt="The same strip, higher: the words the end in letters of normal width"></a></td>
<td>

**[The words "the end" on a cut sheet of frames](20-the-end/README.md)**

Join 256 pieces of noise from a cut sheet of frames into two words. You need the game.

Solved on 24 December 2026 · Level: hard

</td>
</tr>
</table>

<!-- /folders -->

Each folder gives the answer away, right from the top.

<div align="center">

## What a folder holds

</div>

- `README.md`: the steps in order, with names, days and links to the messages. Each step says how to do it by hand and with a script
- `materials`: what was given at the start, and the working files of the players
- `scripts`: one command for each step or two
- `tools`: small tools for the browser, where they help
- `result`: the pictures or texts that must come out

At the end of each README a list says where every file comes from:

- **Original:** posted by a player. Names of computers, folders and people were taken out of the files, everything else is as it was
- **Rebuilt for this map:** the player described the way but did not post a file. The script was written from the description, so it is not the player's own
- **Made for this map:** a tool, a check or a find of the map

If a player has a page, a repository or a gist of their own, the list links to it, and there is no copy here. Files of the game are not here either. Where they are needed, the script takes them from your own copy.

<a id="one-folder"></a>

<div align="center">

## Download one folder

</div>

With Git, for example for the acorn:

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/sashaok123/INSIDE-ARG-Map.git
cd INSIDE-ARG-Map
git sparse-checkout set solutions/10-pc-acorn-41
cd solutions/10-pc-acorn-41
```

Without Git, open a file here on GitHub and press the button "Download raw file". Keep the names of the folders: a script looks for `materials` and `result` next to its own folder `scripts`.

The scripts need [Python 3](https://www.python.org/downloads/). Run them from the folder of the puzzle. On macOS and Linux the command may be `python3` instead of `python`.

<div align="center">

## Something is missing or wrong?

</div>

Do you still have an old script, or do you remember how a step was done? [Please open an issue](https://github.com/sashaok123/INSIDE-ARG-Map/issues). An original is always better than a rebuilt file.
