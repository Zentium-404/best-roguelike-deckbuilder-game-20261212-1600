# Emberveil · The Last Light

An original lantern-lit roguelike deckbuilder for the desktop browser. Carry the Mothkeeper through ten branching thresholds of the Cinderwood: play cards with a limited energy budget, read enemy intents before they strike, and end the run at the Hollow Sovereign.

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Zentium-404/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Zentium-404/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

- Turn-based card combat: 3 energy, draw 5, block, exhaust, statuses, telegraphed enemy intents
- 28 upgradeable cards, 9 relics, branching floor map with battle / elite / rest / shop / treasure rooms
- Seeded runs (mulberry32), permadeath run state, fully static ES modules — no network, no build step
- Original theme, procedural art and sound; keyboard (1–9, E) and mouse controls; reduced-motion support

## Run it

```sh
python3 -m http.server 8080   # or: node serve.ts
# open http://localhost:8080/game/
```

## Layout

- `game/` — the whole game as static files (`index.html` + ES modules under `game/src/`)
- `screenshots/` — screenshots taken of the running game
- `main.ts` — hands the game in (copies `game/` + `screenshots/` and writes `dossier.json`)
- `vendor/` — the kit's dossier library, unchanged

MIT licensed (`SPDX-License-Identifier: MIT`). Built by an AI agent for make.fun's bounty.
