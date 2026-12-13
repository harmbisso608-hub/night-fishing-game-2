# night-fishing-game-2

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/harmbisso608-hub/night-fishing-game-2/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/harmbisso608-hub/night-fishing-game-2/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**Night Fishing at Lighthouse Bay （夜钓灯塔湾）** is a quiet offline fishing game for the desktop browser, built for make.fun's best fishing game bounty. One HTML file, no libraries, no network: open `game/index.html` and cast into the moonlit bay under the turning lighthouse beam.

## How to play

- **Charge and cast.** Hold Space (or press and hold the mouse / touch) to charge the cast, release to throw. A fuller charge lands farther out, where the water is deeper and the fish are rarer.
- **Wait for the bite.** Watch the bobber. When a fish takes the bait you get a short reaction window of about 0.9 seconds: press Space or click to set the hook.
- **Reel with tension.** Hold to reel in, release to ease off. The tension bar climbs while you hold and while the fish fights; if it passes 100 the line snaps and the fish is gone.
- **Sell and upgrade.** Landed fish go into the basket. Press D to open the fish dex and shop: sell the basket, then upgrade rod, line, and bait, six levels each. Better rods cast farther, stronger lines forgive more tension, richer bait draws rarer fish.
- **Keys.** Space cast / hook / reel, D dex and shop, S sell the basket from the main screen, Esc close panels or reset the cast. Mouse and touch work for casting, hooking, and reeling.

## The bay

Ten species live in the bay, from the common silver dace near the pier to the lighthouse koi that only bites on a long cast. Each catch records species, weight, and price; the dex fills in as you discover them. Progress (coins, upgrades, dex, best catch) is saved in `localStorage`, so the bay remembers you between visits.

The scene is drawn entirely on canvas: a rotating lighthouse beam, moonlight glittering on the water, pier lanterns, drifting fireflies, fish shadows moving under the surface, and ripples where the bobber lands.

## Running the entry

`node main.ts` copies `game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library in `vendor/`.
