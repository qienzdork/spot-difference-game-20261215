// scenes.js — the three scenes of Lantern Harbour: names, time limits, hint
// allowances, the painter for each scene, and every difference a player can
// find (where it sits, how generous its click target is, and what to call it
// when the game reveals it). Difficulty rises: 5, then 10, then 12 finds.

import { paintHarbourScene } from "./paint-harbour.js";
import { paintMarketScene } from "./paint-market.js";
import { paintGardenScene } from "./paint-garden.js";

export const LEVELS = [
  {
    id: "dawn-harbour",
    name: "Dawn Harbour",
    tagline: "A quiet sunrise, five things astray",
    seconds: 120,
    hints: 3,
    paintScene: paintHarbourScene,
    differences: [
      { id: "sun-rays", x: 468, y: 118, radius: 46, label: "The sun lost its rays" },
      { id: "harbour-bird", x: 198, y: 80, radius: 28, label: "A bird flew off" },
      { id: "sail-flag", x: 232, y: 194, radius: 30, label: "The sailboat flag is gone" },
      { id: "dock-cat", x: 104, y: 356, radius: 32, label: "The harbour cat wandered away" },
      { id: "dock-lantern", x: 512, y: 316, radius: 32, label: "A dock lantern turned teal" },
    ],
  },
  {
    id: "lantern-market",
    name: "Lantern Market",
    tagline: "Dusk stalls and ten quiet changes",
    seconds: 180,
    hints: 3,
    paintScene: paintMarketScene,
    differences: [
      { id: "moon-star", x: 462, y: 48, radius: 28, label: "The bright star beside the moon went out" },
      { id: "roof-cat", x: 176, y: 106, radius: 30, label: "The rooftop cat slipped away" },
      { id: "lit-window", x: 73, y: 209, radius: 26, label: "One window went dark" },
      { id: "clock-hands", x: 302, y: 168, radius: 28, label: "The tower clock tells a new time" },
      { id: "string-lantern", x: 137, y: 225, radius: 29, label: "A lantern is missing from the string" },
      { id: "stall-sign", x: 107, y: 292, radius: 30, label: "The round sign became a diamond" },
      { id: "awning-stripes", x: 303, y: 242, radius: 42, label: "The centre awning turned purple" },
      { id: "shopper-hat", x: 352, y: 346, radius: 28, label: "A shopper swapped her hat" },
      { id: "fruit-crate", x: 462, y: 398, radius: 34, label: "Oranges became green apples" },
      { id: "extra-barrel", x: 558, y: 416, radius: 34, label: "An extra barrel appeared" },
    ],
  },
  {
    id: "moonlit-garden",
    name: "Moonlit Garden",
    tagline: "Twelve changes hiding in the dark",
    seconds: 240,
    hints: 2,
    paintScene: paintGardenScene,
    differences: [
      { id: "garden-star", x: 172, y: 50, radius: 28, label: "A bright star went out" },
      { id: "tree-apples", x: 74, y: 156, radius: 44, label: "Three apples were picked" },
      { id: "owl", x: 492, y: 146, radius: 32, label: "The owl flew off its branch" },
      { id: "fence-picket", x: 110, y: 305, radius: 26, label: "A fence picket is missing" },
      { id: "butterfly", x: 302, y: 258, radius: 28, label: "A butterfly arrived" },
      { id: "fireflies", x: 516, y: 282, radius: 40, label: "A drift of fireflies moved on" },
      { id: "bridge-lantern", x: 424, y: 322, radius: 29, label: "A bridge lantern went out" },
      { id: "pond-frog", x: 168, y: 354, radius: 26, label: "The frog hopped away" },
      { id: "bench-cushion", x: 494, y: 349, radius: 32, label: "The bench cushion changed colour" },
      { id: "watering-can", x: 146, y: 410, radius: 30, label: "The watering can is gone" },
      { id: "extra-mushroom", x: 104, y: 428, radius: 26, label: "A new mushroom sprouted" },
      { id: "flower-patch", x: 518, y: 422, radius: 38, label: "The flower bed turned white" },
    ],
  },
];

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function allDifferenceIds(level) {
  return new Set(level.differences.map((difference) => difference.id));
}
