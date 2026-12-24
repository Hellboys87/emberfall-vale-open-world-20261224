# Emberfall Vale — Open World

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Hellboys87/emberfall-vale-open-world-20261224/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Hellboys87/emberfall-vale-open-world-20261224/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

The three beacons of Emberfall Vale have gone dark and the dawn is late.
You are Wren: cross a hand-painted open world — pine forest, Mirror Lake,
amber dunes, frostpeak snow, a market village, a windmill, a lighthouse,
Veil Falls, a reedwater bridge, a ruined crown temple and the Dawn Shrine —
on foot, on Cinder the horse, or by rowboat. Talk to the vale's folk,
gather the five ember shards, relight the three beacons, and bring back
the morning.

## What's in the vale

- A 3200×2400 scrolling world with six biomes, roads joining every
  landmark, a live minimap (plus a full map on **M**) with your position,
  quest marker and a dashed route line to the objective.
- A quest chain with tracker HUD: speak to Elder Mara → gather 5 ember
  shards → light 3 beacons → return home, ending on a dawn-restored screen.
- Vehicles: ride Cinder the horse (gallop with Shift) and row the Minnow
  across Mirror Lake to the shard isle.
- Six named NPCs with dialogue, apples that heal, coins along the roads,
  prickly cacti, a fountain that mends you, sprint stamina, collision,
  a full day cycle with sunset and fireflies, drifting cloud shadows,
  birds, particles, and little WebAudio chimes (silent until first input).
- Ambient wildlife — deer grazing the meadows and rabbits that startle
  and hop away as you pass — plus a compass strip under the place name
  (gold diamond = quest bearing, blue tick = your waypoint), and seven
  golden apples hidden off the roads for explorers (✦ counter in the HUD;
  each one mends a little health too).
- Title, pause, help, map and win screens; click-to-walk, minimap
  waypoints, and mouse-wheel zoom.

## Controls

| Input | Action |
| --- | --- |
| WASD / arrow keys | Move |
| Shift | Sprint / gallop |
| E | Talk, gather, eat, light beacons, ride, board the boat |
| M | Full map |
| H | Help |
| P / Esc | Pause |
| V | Toggle sound |
| Mouse click | Walk there (click the minimap to set a waypoint) |
| Mouse wheel | Zoom |

## Run it

The game is one static file with no network requests, libraries or fonts:

```sh
# any static server works, e.g.
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Opening `game/index.html` directly in desktop Chrome also works.
Screenshot poses live at `?shot=1` … `?shot=4` (see `shots.json`).

To reproduce the make.fun hand-in (copies `game/` and `screenshots/` and
writes `dossier.json` via the vendored library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's "Make the best open world game"
bounty. Original code, art and names; MIT licensed.
