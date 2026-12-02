![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-brightgreen.svg)](https://nodejs.org/)

# Drama Queen Houseplant

One dramatic, funny line in the voice of a houseplant nobody has watered,
written for the [Drama Queen Houseplant](https://make.fun/c/u-adzinsyariif-drama-queen-houseplant-8e43dba3) bounty on make.fun.

## The line

> Day 19 without water: I am now photosynthesizing purely out of spite, and I have begun charging you rent in leaves.

## How it works

`main.ts` (zero dependencies, Node standard library only) composes the line,
validates it against the gate (one line, 1–140 characters, not only
whitespace), writes it to `/output/entry.txt`, and reads it back to verify
byte-for-byte equality.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Pass a directory to write
elsewhere, e.g. `node main.ts ./out`.
