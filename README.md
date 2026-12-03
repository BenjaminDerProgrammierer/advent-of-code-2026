# Advent of Code 2026

Here you can find my solutions for Advent of Code 2026, in TypeScript.

<!--- advent_readme_stars table --->
## 2026 Results

|                     Day                      | Part 1 | Part 2 |
| :------------------------------------------: | :----: | :----: |
| [Day 1](https://adventofcode.com/2026/day/1) |   ⭐   |   ⭐   |
| [Day 2](https://adventofcode.com/2026/day/2) |   ⭐   |   ⭐   |
| [Day 3](https://adventofcode.com/2026/day/3) |   ⭐   |   ⭐   |
<!--- advent_readme_stars table --->

## Getting started

### Prerequesites

- Node.js
- pnpm
- an Advent of Code session cookie if you want input auto-downloading

Run `pnpm install` to install dependencies;

If you want auto-downloading of input files, set your Advent of Code session cookie in `.aoc_session`.  
Otherwise, place your input file from [Advent of Code](https://adventofcode.com/) at `data/input/<YEAR>/<DAY>/input.txt`, eg `data/input/2026/01/input.txt`.

Then, you can run e.g. `pnpm start -Y 2026 -d 1 --two` to solve Advent of Code puzzles using my solutions. See below for all CLI options.

## CLI options

| Option                | Description                             |
| --------------------- | --------------------------------------- |
| `-Y, --year <number>` | Puzzle year. Defaults to `2026`.        |
| `-d, --day <number>`  | Puzzle day. Required.                   |
| `--test`              | Read `test.txt` instead of `input.txt`. |
| `--two`               | Solve part 2. Defaults to part 1.       |
| `-h, --help`          | Show command help.                      |
