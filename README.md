# The Cartographer's Lantern

[![LIVE](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
![Rank](https://make.fun/badge/best-maze-game-20261212-1200/cryoras/makefun-best-maze-game-window/rank.svg)
![Reward](https://make.fun/badge/best-maze-game-20261212-1200/cryoras/makefun-best-maze-game-window/reward.svg)

An original, offline ink-and-parchment maze adventure. You are a cartographer carrying the last lantern through a living atlas. Every corridor you discover becomes a permanent part of your chart.

Open **game/index.html** directly in a desktop browser. No build, server, internet, font download, or account required.

## How to play

- Walk with **WASD / arrows**. Collect every brass key, then reach the glowing **EXIT** before the page deadline. Keys set checkpoints.
- Click an explored room to walk a safe charted route. Keyboard movement cancels routing.
- Right click to toggle a chalk cross, or press **Q** to enable left-click chalk mode.
- **C** spends one of three compass pulses pointing toward the exit. **Space** dashes, with a four-second cooldown.
- Oil drains with time and entering rooms. Backtracking costs more. Oil jugs restore 36%; an empty lantern shrinks your light but does not kill you.
- Diamond seals reward detours. Oxblood ink blotches slow you. Diamond wardens patrol from chapter three: contact costs a life, 18 oil and 12 seconds, and returns you to your latest key checkpoint. Three lives per page.
- **Esc / P** pauses; **M** mutes; **F** toggles fullscreen. Change the seed and choose New atlas to replay a new layout.

## Features

Five increasingly large chapters (12×8 to 24×16), seeded Fisher–Yates generation, permanent fog chart, continuous wall collision, local best times per seed/page, three-star results, WebAudio music-like feedback, and local anime.js UI transitions. All artwork is drawn by Canvas/CSS, using no external assets. Three stars reward escape, at least three seals, and a fast run with all lives intact.

Deterministic editorial states: `?shot=cover|map|complete|late&seed=261213`. These use real pickup and completion logic; editorial frames freeze simulation until normal play is restarted. Screenshots are real browser captures in `screenshots/`.

Code is separated by responsibility under `game/src/`: generation, state, input, maze rendering, HUD, audio, chapters, screenshot presets, and bootstrap. Classic scripts deliberately support `file://` without module CORS restrictions.

Built for [make.fun](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200). SPDX-License-Identifier: MIT. Anime.js is locally vendored under its MIT license. Starter entrypoints are preserved verbatim.
