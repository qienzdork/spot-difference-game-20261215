// render-panels.js — draws the two pictures. Each scene is painted once
// into an off-screen canvas per panel (original and changed); every frame
// then stamps the found markers, the hint pulse, the reveal rings after a
// loss, the keyboard crosshair and the effects over them.

import { SCENE_HEIGHT, SCENE_WIDTH } from "./paint-kit.js";
import { allDifferenceIds } from "./scenes.js";
import { drawEffects, shakeOffset } from "./effects.js";

let paintedLevelId = null;
let originalCanvas = null;
let changedCanvas = null;

function paintOffscreen(level, changedIds) {
  const canvas = document.createElement("canvas");
  canvas.width = SCENE_WIDTH;
  canvas.height = SCENE_HEIGHT;
  level.paintScene(canvas.getContext("2d"), changedIds);
  return canvas;
}

export function ensureScenePainted(state) {
  if (paintedLevelId === state.level.id) return;
  originalCanvas = paintOffscreen(state.level, new Set());
  changedCanvas = paintOffscreen(state.level, allDifferenceIds(state.level));
  paintedLevelId = state.level.id;
}

function drawFoundMarker(ctx, difference, foundAt, now) {
  const age = Math.max(0, now - (foundAt || 0));
  const pop = age < 340 ? 1 + 0.55 * (1 - age / 340) : 1;
  const radius = Math.max(21, difference.radius * 0.78) * pop;
  ctx.beginPath();
  ctx.arc(difference.x, difference.y, radius + 3.4, 0, Math.PI * 2);
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = "rgba(255,248,230,0.95)";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(difference.x, difference.y, radius, 0, Math.PI * 2);
  ctx.lineWidth = 4.6;
  ctx.strokeStyle = "#e4572e";
  ctx.stroke();
  // Little tick badge at the top of the ring.
  const badgeX = difference.x + radius * 0.72;
  const badgeY = difference.y - radius * 0.72;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 10.5, 0, Math.PI * 2);
  ctx.fillStyle = "#2e8b74";
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = "#fff8e6";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(badgeX - 4.6, badgeY + 0.4);
  ctx.lineTo(badgeX - 1.2, badgeY + 4);
  ctx.lineTo(badgeX + 5, badgeY - 4.2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fff8e6";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

function drawHintPulse(ctx, difference, now) {
  const phase = (now % 900) / 900;
  for (const [scale, alpha] of [[1, 0.95], [1 + phase * 0.85, 0.75 * (1 - phase)]]) {
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, Math.max(26, difference.radius) * scale, 0, Math.PI * 2);
    ctx.lineWidth = 4.4;
    ctx.setLineDash([11, 8]);
    ctx.lineDashOffset = -now / 42;
    ctx.strokeStyle = "rgba(255,217,138," + alpha + ")";
    ctx.stroke();
  }
  ctx.setLineDash([]);
}

function drawRevealRing(ctx, difference) {
  ctx.beginPath();
  ctx.arc(difference.x, difference.y, Math.max(23, difference.radius * 0.8), 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 7]);
  ctx.strokeStyle = "rgba(127,214,194,0.95)";
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCrosshair(ctx, crosshair) {
  const { x, y } = crosshair;
  ctx.strokeStyle = "rgba(255,248,230,0.95)";
  ctx.lineWidth = 5.4;
  ctx.beginPath();
  ctx.arc(x, y, 19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#c7432b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 19, 0, Math.PI * 2);
  ctx.stroke();
  for (const [dx, dy] of [[0, -28], [0, 28], [-28, 0], [28, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.62, y + dy * 0.62);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
}

function drawOnePanel(ctx, sceneCanvas, state, now, isChangedPanel) {
  ctx.save();
  ctx.translate(shakeOffset(now), 0);
  ctx.drawImage(sceneCanvas, 0, 0);
  for (const difference of state.level.differences) {
    if (state.foundIds.has(difference.id)) {
      drawFoundMarker(ctx, difference, state.foundAt.get(difference.id), now);
    } else if (state.status === "lost") {
      drawRevealRing(ctx, difference);
    }
  }
  if (isChangedPanel && state.hintDifferenceId && now < state.hintUntil) {
    const hinted = state.level.differences.find((d) => d.id === state.hintDifferenceId);
    if (hinted && !state.foundIds.has(hinted.id)) drawHintPulse(ctx, hinted, now);
  }
  if (isChangedPanel && state.crosshair.visible && state.status === "playing") {
    drawCrosshair(ctx, state.crosshair);
  }
  drawEffects(ctx, now);
  ctx.restore();
}

export function drawBothPanels(leftCtx, rightCtx, state, now) {
  ensureScenePainted(state);
  drawOnePanel(leftCtx, originalCanvas, state, now, false);
  drawOnePanel(rightCtx, changedCanvas, state, now, true);
}
