// input.js — mouse and keyboard. Clicks on either panel are converted to
// scene coordinates; arrow keys steer a crosshair over the changed panel
// and Enter guesses there, for players who prefer the keyboard.

import { SCENE_HEIGHT, SCENE_WIDTH } from "./paint-kit.js";

export function scenePointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_HEIGHT,
  };
}

export function attachPanelClicks(canvases, onGuess) {
  for (const canvas of canvases) {
    canvas.addEventListener("pointerdown", (event) => {
      const point = scenePointFromEvent(canvas, event);
      onGuess(point.x, point.y);
    });
  }
}

export function attachKeyboard(state, actions) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    if (key.startsWith("arrow")) {
      event.preventDefault();
      state.crosshair.visible = true;
      if (key === "arrowleft") state.crosshair.x -= step;
      if (key === "arrowright") state.crosshair.x += step;
      if (key === "arrowup") state.crosshair.y -= step;
      if (key === "arrowdown") state.crosshair.y += step;
      state.crosshair.x = Math.max(8, Math.min(SCENE_WIDTH - 8, state.crosshair.x));
      state.crosshair.y = Math.max(8, Math.min(SCENE_HEIGHT - 8, state.crosshair.y));
    } else if (key === "enter" || key === " ") {
      if (state.status === "playing" && state.crosshair.visible) {
        event.preventDefault();
        actions.guess(state.crosshair.x, state.crosshair.y);
      }
    } else if (key === "h") actions.hint();
    else if (key === "p") actions.togglePause();
    else if (key === "r") actions.restart();
    else if (key === "m") actions.toggleSound();
    else if (key === "escape") actions.menu();
    else if (key >= "1" && key <= "3") actions.pickLevel(Number(key) - 1);
  });
}
