// main.js — boots Lantern Harbour, runs the frame loop, and wires the
// rules (game-state.js) to the pictures (render-panels.js), the HUD
// (hud.js), input (input.js), sounds (audio.js) and effects (effects.js).

import {
  createGameState, guessAt, spendHint, startLevel, tickClock,
} from "./game-state.js";
import { drawBothPanels } from "./render-panels.js";
import {
  hideOverlay, showLostOverlay, showMenuOverlay, showPauseOverlay,
  showWinOverlay, updateHud,
} from "./hud.js";
import { attachKeyboard, attachPanelClicks } from "./input.js";
import {
  isSoundEnabled, playClockTick, playFindChime, playHintShimmer,
  playLoseTone, playMisclickThud, playWinFanfare, toggleSound,
} from "./audio.js";
import { burstSparkles, clearEffects, floatScoreText, markMisclick } from "./effects.js";

const state = createGameState();
const leftCtx = document.getElementById("panel-left").getContext("2d");
const rightCtx = document.getElementById("panel-right").getContext("2d");
let lastTickSecond = Infinity;

function beginLevel(levelIndex) {
  clearEffects();
  startLevel(state, levelIndex, performance.now());
  hideOverlay();
  updateHud(state);
}

function goToMenu() {
  state.status = "menu";
  showMenuOverlay(state, beginLevel);
  updateHud(state);
}

function handleGuess(x, y) {
  const now = performance.now();
  const result = guessAt(state, x, y, now);
  if (result.kind === "found" || result.kind === "won") {
    playFindChime(state.streak);
    burstSparkles(result.difference.x, result.difference.y, now);
    floatScoreText(result.difference.x, result.difference.y, "+" + result.points, now);
    if (result.kind === "won") {
      playWinFanfare();
      floatScoreText(300, 210, "Time bonus +" + result.timeBonus, now, "#7fd6c2");
      setTimeout(() => {
        if (state.status === "won") {
          showWinOverlay(state,
            () => beginLevel(state.levelIndex + 1),
            () => beginLevel(state.levelIndex),
            goToMenu);
        }
      }, 950);
    }
  } else if (result.kind === "misclick") {
    playMisclickThud();
    markMisclick(x, y, now);
    floatScoreText(x, y, "-5s", now, "#ff9d76");
    if (state.status === "lost") finishLoss();
  }
  updateHud(state);
}

function finishLoss() {
  playLoseTone();
  showLostOverlay(state, () => beginLevel(state.levelIndex), goToMenu);
  updateHud(state);
}

function handleHint() {
  const hinted = spendHint(state, performance.now());
  if (hinted) playHintShimmer();
  updateHud(state);
}

function togglePause() {
  if (state.status === "playing") {
    state.status = "paused";
    showPauseOverlay(togglePause, () => beginLevel(state.levelIndex), goToMenu);
  } else if (state.status === "paused") {
    state.status = "playing";
    hideOverlay();
  }
  updateHud(state);
}

function handleToggleSound() {
  const enabled = toggleSound();
  document.getElementById("btn-sound").firstChild.textContent =
    enabled ? "Sound on " : "Sound off ";
}

const actions = {
  guess: handleGuess,
  hint: handleHint,
  togglePause,
  restart: () => { if (state.status !== "menu") beginLevel(state.levelIndex); },
  toggleSound: handleToggleSound,
  menu: goToMenu,
  pickLevel: (index) => beginLevel(index),
};

attachPanelClicks(
  [document.getElementById("panel-left"), document.getElementById("panel-right")],
  handleGuess,
);
attachKeyboard(state, actions);
document.getElementById("btn-hint").addEventListener("click", handleHint);
document.getElementById("btn-pause").addEventListener("click", togglePause);
document.getElementById("btn-restart").addEventListener("click", actions.restart);
document.getElementById("btn-sound").addEventListener("click", handleToggleSound);
document.getElementById("btn-menu").addEventListener("click", goToMenu);
if (!isSoundEnabled()) handleToggleSound();

// Screenshot states: #shot=cover | harbour | garden | win puts the game in a
// real mid-game position with the clock held, so the entry screenshots are
// honest renders of play. Ordinary play never uses them.
function applyScreenshotState(name) {
  const now = performance.now();
  const setups = {
    cover: { level: 1, found: ["string-lantern", "awning-stripes", "roof-cat", "fruit-crate"],
      score: 750, streak: 4, secondsLeft: 96, hintsLeft: 3 },
    harbour: { level: 0, found: ["sun-rays", "dock-cat"],
      score: 325, streak: 2, secondsLeft: 84, hintsLeft: 3 },
    garden: { level: 2, found: ["garden-star", "owl", "pond-frog", "bench-cushion", "extra-mushroom"],
      score: 950, streak: 3, secondsLeft: 151, hintsLeft: 1, hintId: "fireflies" },
    win: { level: 1, found: "all", score: 2875, streak: 10, secondsLeft: 74,
      hintsLeft: 2, misclicks: 1, won: true },
  };
  const setup = setups[name];
  if (!setup) return false;
  startLevel(state, setup.level, now);
  const foundIds = setup.found === "all"
    ? state.level.differences.map((d) => d.id)
    : setup.found;
  for (const id of foundIds) {
    state.foundIds.add(id);
    state.foundAt.set(id, now - 4000);
  }
  state.score = setup.score;
  state.streak = setup.streak;
  state.secondsLeft = setup.secondsLeft;
  state.hintsLeft = setup.hintsLeft;
  state.misclicks = setup.misclicks || 0;
  state.frozenForScreenshot = true;
  if (setup.hintId) {
    state.hintDifferenceId = setup.hintId;
    state.hintUntil = now + 600000;
  }
  if (setup.won) {
    state.status = "won";
    showWinOverlay(state, () => {}, () => {}, () => {});
  } else {
    hideOverlay();
  }
  updateHud(state);
  return true;
}

const shotName = new URLSearchParams(location.hash.slice(1)).get("shot");
if (!shotName || !applyScreenshotState(shotName)) {
  startLevel(state, 1, performance.now());
  goToMenu();
}

let previousFrameAt = performance.now();
function frame(now) {
  const deltaSeconds = Math.min(0.1, (now - previousFrameAt) / 1000);
  previousFrameAt = now;
  if (tickClock(state, deltaSeconds)) finishLoss();
  if (state.status === "playing" && state.secondsLeft <= 10.5) {
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== lastTickSecond) {
      lastTickSecond = whole;
      playClockTick();
    }
  }
  drawBothPanels(leftCtx, rightCtx, state, now);
  updateHud(state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
