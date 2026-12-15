// game-state.js — the rules of Lantern Harbour: starting a scene, judging a
// click, spending a hint, running the clock down and awarding stars. It
// knows nothing about canvases or buttons; main.js wires it to the page.

import { LEVELS, levelByIndex } from "./scenes.js";

export const POINTS_PER_FIND = 150;
export const STREAK_BONUS = 25;
export const MISCLICK_SECONDS = 5;
export const MISCLICK_POINTS = 40;
export const HINT_POINTS = 75;

export function createGameState() {
  return {
    status: "menu", // menu | playing | paused | won | lost
    levelIndex: 1,
    level: LEVELS[1],
    foundIds: new Set(),
    foundAt: new Map(),
    score: 0,
    streak: 0,
    misclicks: 0,
    hintsLeft: 0,
    hintsUsed: 0,
    secondsLeft: 0,
    hintDifferenceId: null,
    hintUntil: 0,
    crosshair: { x: 300, y: 225, visible: false },
    bestStars: [0, 0, 0],
    frozenForScreenshot: false,
  };
}

export function startLevel(state, levelIndex, now) {
  state.levelIndex = levelIndex;
  state.level = levelByIndex(levelIndex);
  state.status = "playing";
  state.foundIds = new Set();
  state.foundAt = new Map();
  state.score = 0;
  state.streak = 0;
  state.misclicks = 0;
  state.hintsLeft = state.level.hints;
  state.hintsUsed = 0;
  state.secondsLeft = state.level.seconds;
  state.hintDifferenceId = null;
  state.hintUntil = 0;
  state.crosshair.visible = false;
  return state;
}

export function remainingCount(state) {
  return state.level.differences.length - state.foundIds.size;
}

export function unfoundDifferences(state) {
  return state.level.differences.filter((d) => !state.foundIds.has(d.id));
}

// Judges one click in scene coordinates. Returns what happened so main.js
// can play the right sound and burst the right sparkles.
export function guessAt(state, x, y, now) {
  if (state.status !== "playing") return { kind: "ignored" };
  let nearest = null;
  let nearestDistance = Infinity;
  for (const difference of unfoundDifferences(state)) {
    const distance = Math.hypot(x - difference.x, y - difference.y);
    if (distance <= difference.radius && distance < nearestDistance) {
      nearest = difference;
      nearestDistance = distance;
    }
  }
  if (nearest) {
    state.foundIds.add(nearest.id);
    state.foundAt.set(nearest.id, now);
    state.streak += 1;
    const points = POINTS_PER_FIND + (state.streak - 1) * STREAK_BONUS;
    state.score += points;
    if (state.hintDifferenceId === nearest.id) state.hintDifferenceId = null;
    const won = remainingCount(state) === 0;
    if (won) {
      const timeBonus = Math.round(state.secondsLeft) * 5;
      state.score += timeBonus;
      state.status = "won";
      state.bestStars[state.levelIndex] = Math.max(
        state.bestStars[state.levelIndex], starsForWin(state));
      return { kind: "won", difference: nearest, points, timeBonus };
    }
    return { kind: "found", difference: nearest, points };
  }
  state.streak = 0;
  state.misclicks += 1;
  state.score = Math.max(0, state.score - MISCLICK_POINTS);
  state.secondsLeft = Math.max(0, state.secondsLeft - MISCLICK_SECONDS);
  if (state.secondsLeft <= 0) state.status = "lost";
  return { kind: "misclick" };
}

export function spendHint(state, now) {
  if (state.status !== "playing" || state.hintsLeft <= 0) return null;
  const candidates = unfoundDifferences(state);
  if (!candidates.length) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_POINTS);
  state.hintDifferenceId = pick.id;
  state.hintUntil = now + 2600;
  return pick;
}

// Advances the clock; returns true on the frame time runs out.
export function tickClock(state, deltaSeconds) {
  if (state.status !== "playing" || state.frozenForScreenshot) return false;
  state.secondsLeft -= deltaSeconds;
  if (state.secondsLeft <= 0) {
    state.secondsLeft = 0;
    state.status = "lost";
    return true;
  }
  return false;
}

export function starsForWin(state) {
  const timeShare = state.secondsLeft / state.level.seconds;
  if (timeShare > 0.34 && state.misclicks <= 2) return 3;
  if (timeShare > 0.14 && state.misclicks <= 6) return 2;
  return 1;
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return minutes + ":" + String(rest).padStart(2, "0");
}
