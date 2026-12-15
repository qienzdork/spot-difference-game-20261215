[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qienzdork/spot-difference-game-20261215/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qienzdork/spot-difference-game-20261215/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

# Lantern Harbour — Spot the Difference

Three hand-painted scenes, each shown twice: an original and a copy with a
handful of quiet changes. Find every difference before the lanterns burn
down.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). It plays fully offline — no network requests, no build step.

- **Click either picture** where the two differ. A find rings the spot on
  both panels with a sparkle burst and a rising chime; streaks earn bonus
  points.
- **Wrong clicks cost 5 seconds** and 40 points, so look before you tap.
- **Hint (H)** rings one hiding place for a few seconds, at a small score
  cost. Hints are limited per scene.
- **Keyboard:** arrow keys steer a crosshair over the changed picture,
  Enter guesses, `P` pauses, `R` restarts, `M` toggles sound, `1`–`3`
  pick a scene, `Esc` opens the scene menu.

## The scenes

1. **Dawn Harbour** — a sunrise fishing harbour; 5 differences, 2:00.
2. **Lantern Market** — dusk stalls under paper lanterns; 10 differences, 3:00.
3. **Moonlit Garden** — a night garden with a pond and fireflies;
   12 differences, 4:00.

Differences are missing or added objects, colour changes, a moved clock
hand, a swapped hat — fair, but hidden by the detail of each scene. Finish
a scene for a time bonus and up to three stars; run out of time and the
hidden differences are revealed in teal rings.

## Structure

Every scene is painted procedurally on canvas from one definition, so the
two panels match exactly except for the deliberate changes. The source is
split by job under `game/src/`:

- `scenes.js` — scene list, time limits, every difference and where it sits
- `paint-kit.js` — shared brushes: seeded detail, lanterns, crates, birds
- `paint-harbour.js`, `paint-market.js`, `paint-garden.js` — one painter per scene
- `game-state.js` — the rules: guessing, hints, clock, stars
- `render-panels.js` — both pictures, found markers, hint pulse, crosshair
- `hud.js` — counter, pips, timer bar, menu/win/lose cards
- `input.js` — mouse clicks and keyboard crosshair
- `audio.js` — WebAudio oscillator sounds, no audio files
- `effects.js` — sparkles, floating score text, misclick cross, shake
- `main.js` — boot and frame loop

`main.ts` at the repository root hands the game in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
kit's `buildDossier`.

## License

MIT — see `LICENSE`.
