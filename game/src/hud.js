// hud.js — everything around the pictures: the remaining counter and its
// pips, score, the draining timer bar, and the overlay cards for the scene
// menu, pause, win (with stars) and time-up reveal.

import { LEVELS } from "./scenes.js";
import { formatClock, remainingCount, starsForWin, unfoundDifferences } from "./game-state.js";

const el = (id) => document.getElementById(id);

export function updateHud(state) {
  el("level-number").textContent = "Level " + (state.levelIndex + 1) + " of " + LEVELS.length;
  el("level-name").textContent = state.level.name;
  el("hud-score").textContent = state.score.toLocaleString("en-GB");
  const remaining = remainingCount(state);
  el("hud-remaining").textContent = remaining;
  el("hud-remaining-label").textContent =
    remaining === 1 ? "difference to find" : "differences to find";
  const pips = el("hud-pips");
  if (pips.childElementCount !== state.level.differences.length) {
    pips.replaceChildren(...state.level.differences.map(() => {
      const pip = document.createElement("span");
      pip.className = "pip";
      return pip;
    }));
  }
  [...pips.children].forEach((pip, i) => {
    pip.classList.toggle("pip-found", i < state.foundIds.size);
  });
  el("hud-clock").textContent = formatClock(state.secondsLeft);
  const bar = el("hud-timer-bar");
  const share = Math.max(0, Math.min(1, state.secondsLeft / state.level.seconds));
  bar.style.width = (share * 100).toFixed(1) + "%";
  bar.classList.toggle("timer-low", state.secondsLeft <= 20 && state.status === "playing");
  el("hud-streak").textContent = state.streak >= 2
    ? "Streak x" + state.streak + " — bonus points!"
    : state.misclicks > 0
      ? state.misclicks + (state.misclicks === 1 ? " wrong click" : " wrong clicks")
      : "";
  el("hint-count").textContent = "(" + state.hintsLeft + ")";
  el("btn-hint").disabled = state.status !== "playing" || state.hintsLeft <= 0;
  el("btn-pause").firstChild.textContent = state.status === "paused" ? "Resume " : "Pause ";
}

function overlayButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  if (className) button.className = className;
  button.addEventListener("click", onClick);
  return button;
}

function showOverlay(title, stars, text) {
  el("overlay-title").textContent = title;
  el("overlay-stars").textContent = stars;
  el("overlay-text").textContent = text;
  el("overlay-levels").replaceChildren();
  el("overlay-actions").replaceChildren();
  el("overlay").hidden = false;
}

export function hideOverlay() {
  el("overlay").hidden = true;
}

export function showMenuOverlay(state, onPickLevel) {
  showOverlay("Lantern Harbour", "",
    "Two pictures, a handful of quiet changes. Click either picture where " +
    "they differ — find them all before the lanterns burn down. " +
    "A wrong click costs 5 seconds; a hint rings one hiding place.");
  const cards = LEVELS.map((level, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "level-card";
    const stars = state.bestStars[index]
      ? "★★★".slice(0, state.bestStars[index]) + "☆☆☆".slice(0, 3 - state.bestStars[index])
      : "☆☆☆";
    card.innerHTML = "";
    const name = document.createElement("strong");
    name.textContent = level.name;
    const detail = document.createElement("span");
    detail.textContent = level.differences.length + " differences · " + formatClock(level.seconds);
    const starLine = document.createElement("span");
    starLine.className = "level-stars";
    starLine.textContent = stars;
    card.append(name, detail, starLine);
    card.addEventListener("click", () => onPickLevel(index));
    return card;
  });
  el("overlay-levels").append(...cards);
}

export function showPauseOverlay(onResume, onRestart, onMenu) {
  showOverlay("Paused", "", "The harbour holds its breath. The clock is stopped.");
  el("overlay-actions").append(
    overlayButton("Keep looking", "overlay-primary", onResume),
    overlayButton("Restart scene", "", onRestart),
    overlayButton("Scenes", "", onMenu),
  );
}

export function showWinOverlay(state, onNext, onReplay, onMenu) {
  const stars = starsForWin(state);
  const starText = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  const isLast = state.levelIndex >= LEVELS.length - 1;
  showOverlay("Every difference found!", starText,
    state.level.name + " solved with " + formatClock(state.secondsLeft) +
    " to spare. Score " + state.score.toLocaleString("en-GB") +
    (state.misclicks
      ? ", " + state.misclicks + (state.misclicks === 1 ? " wrong click." : " wrong clicks.")
      : ", not one wrong click!"));
  el("overlay-actions").append(
    isLast
      ? overlayButton("Back to scenes", "overlay-primary", onMenu)
      : overlayButton("Next scene", "overlay-primary", onNext),
    overlayButton("Play again", "", onReplay),
    overlayButton("Scenes", "", onMenu),
  );
}

export function showLostOverlay(state, onRetry, onMenu) {
  const missed = unfoundDifferences(state);
  showOverlay("The lanterns burned down", "",
    "Time is up — " + missed.length + (missed.length === 1 ? " difference" : " differences") +
    " stayed hidden, ringed in teal: " + missed.map((d) => d.label.toLowerCase()).join("; ") + ".");
  el("overlay-actions").append(
    overlayButton("Try again", "overlay-primary", onRetry),
    overlayButton("Scenes", "", onMenu),
  );
}
