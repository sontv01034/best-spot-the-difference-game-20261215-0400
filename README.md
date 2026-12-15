# Lantern Harbor — Spot the Differences

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sontv01034/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sontv01034/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two near-identical pictures sit side by side; a handful of details have
quietly changed, and the counter at the top always says how many are
still hiding.

## The three scenes

1. **Lantern Harbor** — a sunset market dock with a lighthouse, three
   boats and one very smug cat. 7 differences, 2:30 on the clock.
2. **The Glasshouse** — shelves of herbs, a lily pond, a frog and a
   clock that lies. 9 differences, 2:25.
3. **Lantern Night Market** — rooftops, festival drums, masks and a
   steaming noodle cart. 11 differences, 2:20.

Every scene is painted in code on canvas — no image assets — so the
changed picture is the same drawing with a few details altered:
colours swapped, objects missing or extra, a sign flipped, a clock
telling a different time.

## How it plays

- Click a difference in **either** picture; a gold ring with a check
  marks it on both, with a sparkle burst and a chime that climbs
  with your combo.
- Fast consecutive finds build a combo multiplier (up to ×5).
- Wrong clicks cost 5 seconds and 50 points and shake the frame.
- **Hint (H)** — a red ring shrinks onto one remaining difference.
  Three per scene, 100 points each, 15-second cooldown.
- **Blink compare (hold B)** — the changed picture flickers back to
  the original so changes jump out, while a meter lasts. Finds
  refill the meter.
- Keyboard: arrow keys move a dashed ring, Enter guesses, P pauses,
  M mutes.
- Clearing a scene banks a time bonus and 150 points per unused
  hint, with a star rating for a clean hunt.

All sound is synthesized with WebAudio — find chimes, a soft
pentatonic pluck loop, low-time ticks — and the game runs fully
offline from static files.

## Run it

```sh
node serve.ts          # http://localhost:8080
```

Hand-in (copies `game/` and `screenshots/` to the output directory
and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page and HUD
- `game/src/main.js` — game state, timer, combo, hints, blink meter, input
- `game/src/scenes.js` — scene list and every difference's hiding place
- `game/src/paint-kit.js` — shared drawing tools and props
- `game/src/paint-harbor.js`, `paint-greenhouse.js`, `paint-nightmarket.js` — the three scene painters
- `game/src/markers.js` — found rings, sparkles, hint ring, crosshair
- `game/src/audio.js` — synthesized sound, no audio files
- `main.ts` + `vendor/makefun-game.ts` — the make.fun hand-in

MIT licensed; see `LICENSE`.
