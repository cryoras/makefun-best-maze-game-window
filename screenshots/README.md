# Capture pending: restricted Chromium sandbox

No fabricated images are included. The worker attempted real Playwright Chromium; launch failed at `sandbox_host_linux.cc:41` with `shutdown: Operation not permitted`.

From the parent workspace run `node playtest.cjs` outside the restricted sandbox. It checks offline `file://` play, then captures these real 1280×720 JPEGs at quality 86 and asserts each is at most 256 KiB:

1. `1-cover.jpg`: third chapter mid-run, two keys, lantern glow, 94+ steps, timer, chart and amber EXIT.
2. `2-map-and-tools.jpg`: same chart with chalk and active compass bearing.
3. `3-level-complete.jpg`: second chapter, real finish at the exit, statistics and stars over maze.
4. `4-late-level.jpg`: 24×16 final chapter, explored patrols, two of three keys, locked amber gate.

Inspect every image visually and commit actual JPGs before submission. This folder does not yet satisfy the screenshot delivery requirement.
