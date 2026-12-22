# G1356: Geode Spectroscope

A browser-native 2D Canvas adventure about dispersing light through quartz facets and matching elemental absorption lines.

## Run
No build step or dependencies. Start a local static server with `python3 -m http.server 8000`, then open http://localhost:8000.

## Controls
- Click a facet to select it; drag vertically near it to tune.
- Arrow Left/Right or A/D adjusts the selected facet.
- Arrow Up/Down selects facet one or two.
- Space fires a light pulse. R instantly restarts the current level.

## Levels
**01 — First Refraction:** two locks, two optical nodes, no moving shards.
**02 — Resonance Run:** three locks, cycling red/amber/cyan phases, three moving resonant shards, and three stability charges.

A successful lock needs the correct wavelength, combined facet deviation, and active barrier phase. Shard contact drains stability. Complete every lock before the timer expires.

## Technology
HTML5 Canvas, vanilla JavaScript ES modules, responsive CSS, synthesized optional Web Audio, and local best-score persistence. Original SVG interface artwork. No framework or runtime dependency.
