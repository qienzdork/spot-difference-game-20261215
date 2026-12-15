// paint-garden.js — Level 3, "Moonlit Garden": a night garden with a pond,
// a little bridge and fireflies. The `changed` set names the differences to
// apply on the changed panel; twelve of them, the hardest hunt.

import {
  disc, ellipse, fillRect, flowerPatch, glowingLantern, leafyTree, polygon,
  seededRandom, skyGradient, starField, strokeLine,
} from "./paint-kit.js";

function paintNightSky(ctx, changed) {
  skyGradient(ctx, [[0, "#141c3d"], [0.45, "#24365e"], [0.72, "#2e5a63"]], 320);
  starField(ctx, 909, 150, 230);
  const halo = ctx.createRadialGradient(88, 76, 10, 88, 76, 120);
  halo.addColorStop(0, "rgba(247,231,189,0.5)");
  halo.addColorStop(1, "rgba(247,231,189,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(-40, -50, 260, 260);
  disc(ctx, 88, 76, 35, "#f7e7bd");
  disc(ctx, 76, 64, 7, "#e3d0a2");
  disc(ctx, 100, 88, 5.4, "#e3d0a2");
  disc(ctx, 92, 58, 4, "#e9d8ae");
  if (!changed.has("garden-star")) {
    disc(ctx, 172, 50, 3.4, "#fff3c4");
    strokeLine(ctx, 158, 50, 186, 50, 2.2, "rgba(255,243,196,0.95)");
    strokeLine(ctx, 172, 36, 172, 64, 2.2, "rgba(255,243,196,0.95)");
  }
  const random = seededRandom(31);
  for (let x = -10; x < 610; x += 26) {
    const h = 34 + random() * 40;
    disc(ctx, x + random() * 10, 262 - h / 2, h * 0.62, "#1d3a3a");
  }
  fillRect(ctx, 0, 252, 600, 40, "#1d3a3a");
}

function paintGardenTrees(ctx, changed) {
  leafyTree(ctx, 74, 332, 226, "#2f6b4a", "#1f4a34");
  leafyTree(ctx, 536, 336, 218, "#2a6244", "#1c4430");
  const apples = [
    [44, 138], [78, 118], [106, 146], [58, 172], [92, 182], [34, 196], [118, 196], [72, 150],
  ];
  apples.forEach(([x, y], i) => {
    if (changed.has("tree-apples") && i % 3 === 0) return;
    disc(ctx, x, y, 5.4, "#d94f3d");
    disc(ctx, x - 1.8, y - 1.8, 1.8, "rgba(255,255,255,0.55)");
  });
  strokeLine(ctx, 536, 196, 470, 172, 7, "#3a2a1c");
  if (!changed.has("owl")) {
    ellipse(ctx, 492, 148, 15, 19, "#8a6a4a");
    ellipse(ctx, 492, 156, 10, 13, "#c9ab7c");
    disc(ctx, 486, 140, 6.4, "#f7e7bd");
    disc(ctx, 498, 140, 6.4, "#f7e7bd");
    disc(ctx, 486, 140, 3, "#26343a");
    disc(ctx, 498, 140, 3, "#26343a");
    polygon(ctx, [[489, 147], [495, 147], [492, 152]], "#e8a33d");
    polygon(ctx, [[479, 132], [483, 120], [488, 131]], "#8a6a4a");
    polygon(ctx, [[496, 131], [501, 120], [505, 132]], "#8a6a4a");
  }
  fillRect(ctx, 563, 262, 6, 84, "#4c3421");
  fillRect(ctx, 548, 226, 36, 38, "#a85a3c");
  polygon(ctx, [[544, 228], [566, 206], [588, 228]], "#6e3a28");
  disc(ctx, 566, 242, 7.4, "#33241a");
  strokeLine(ctx, 558, 256, 574, 256, 3.4, "#6e4a26");
}

function paintLawnAndFence(ctx, changed) {
  const lawn = ctx.createLinearGradient(0, 286, 0, 450);
  lawn.addColorStop(0, "#2e6b4a");
  lawn.addColorStop(1, "#1c4430");
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 286, 600, 164);
  const random = seededRandom(64);
  for (let i = 0; i < 130; i++) {
    const x = random() * 600;
    const y = 296 + random() * 148;
    strokeLine(ctx, x, y, x + (random() - 0.5) * 5, y - 6 - random() * 6, 1.6,
      i % 3 ? "rgba(120,200,140,0.35)" : "rgba(20,50,34,0.5)");
  }
  // Picket fence; the picket at x=96 is missing on the changed panel.
  fillRect(ctx, 0, 296, 600, 5, "#8a7a5c");
  fillRect(ctx, 0, 316, 600, 5, "#8a7a5c");
  for (let x = 8; x < 600; x += 24) {
    if (changed.has("fence-picket") && x === 104) continue;
    polygon(ctx, [[x, 330], [x, 288], [x + 6, 280], [x + 12, 288], [x + 12, 330]], "#d8c9a3");
  }
}

function paintPondAndBridge(ctx, changed) {
  // Moonlit pond with lily pads and a frog.
  ellipse(ctx, 208, 376, 138, 46, "#173f52");
  ellipse(ctx, 208, 372, 130, 41, "#1f5873");
  const random = seededRandom(17);
  for (let i = 0; i < 34; i++) {
    const x = 100 + random() * 220;
    const y = 344 + random() * 58;
    strokeLine(ctx, x, y, x + 7 + random() * 16, y, 1.8, "rgba(190,230,240,0.4)");
  }
  ellipse(ctx, 150, 352, 26, 8, "rgba(247,231,189,0.35)");
  for (const [x, y, r] of [[132, 386, 17], [196, 398, 20], [262, 384, 15], [168, 362, 19], [238, 352, 13]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.42, 0, 0.35, Math.PI * 2 - 0.35);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = "#2f7a4a";
    ctx.fill();
  }
  disc(ctx, 196, 392, 6, "#e88bb0");
  disc(ctx, 196, 392, 2.6, "#ffd98a");
  if (!changed.has("pond-frog")) {
    ellipse(ctx, 168, 356, 11, 8, "#57b368");
    disc(ctx, 162, 349, 4.2, "#57b368");
    disc(ctx, 174, 349, 4.2, "#57b368");
    disc(ctx, 162, 348, 2, "#1c2a1e");
    disc(ctx, 174, 348, 2, "#1c2a1e");
    ctx.beginPath();
    ctx.arc(168, 356, 5.4, 0.25, Math.PI - 0.25);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "#1c4430";
    ctx.stroke();
  }
  // Arched bridge over the pond's right end, lanterns at both ends.
  ctx.beginPath();
  ctx.arc(356, 402, 78, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = 15;
  ctx.strokeStyle = "#8a5f36";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(356, 402, 78, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#5d3d22";
  ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.12 + i * 0.127);
    const x = 356 + Math.cos(a) * 78;
    const y = 402 + Math.sin(a) * 78;
    strokeLine(ctx, x, y - 4, x, y - 30, 4.4, "#6e4a26");
  }
  ctx.beginPath();
  ctx.arc(356, 372, 78, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#7c552e";
  ctx.stroke();
  fillRect(ctx, 286, 336, 8, 44, "#5d3d22");
  fillRect(ctx, 420, 336, 8, 44, "#5d3d22");
  glowingLantern(ctx, 290, 322, 11, "#ffb35c", "rgba(255,196,96,0.42)");
  if (!changed.has("bridge-lantern")) {
    glowingLantern(ctx, 424, 322, 11, "#ffb35c", "rgba(255,196,96,0.42)");
  }
  // Stepping stones from the bridge to the bottom edge.
  for (const [x, y, rx] of [[356, 420, 30], [338, 438, 36], [372, 446, 30]]) {
    ellipse(ctx, x, y, rx, 10, "#9aa39b");
    ellipse(ctx, x - 4, y - 2.4, rx * 0.72, 6.4, "#b6beb2");
  }
}

function paintBenchFlowersAndProps(ctx, changed) {
  // Bench with a cushion whose colour changes.
  fillRect(ctx, 452, 338, 84, 9, "#6e4a26");
  fillRect(ctx, 452, 356, 84, 9, "#7c552e");
  fillRect(ctx, 456, 365, 8, 26, "#4c3421");
  fillRect(ctx, 524, 365, 8, 26, "#4c3421");
  for (let i = 0; i < 4; i++) fillRect(ctx, 458 + i * 21, 318, 7, 26, "#7c552e");
  fillRect(ctx, 452, 312, 84, 8, "#8a5f36");
  const cushion = changed.has("bench-cushion") ? "#e4572e" : "#2e8b74";
  ctx.beginPath();
  ctx.roundRect(466, 342, 56, 15, 7);
  ctx.fillStyle = cushion;
  ctx.fill();
  // Flower beds: left always pink and gold, right changes colour.
  flowerPatch(ctx, 71, 14, 382, 104, 46, 26, ["#e88bb0", "#ffd98a", "#e4572e"]);
  const rightColours = changed.has("flower-patch")
    ? ["#f4f6f2", "#c9d6e8", "#f4f6f2"]
    : ["#e88bb0", "#b465c8", "#e4572e"];
  flowerPatch(ctx, 72, 452, 404, 132, 38, 30, rightColours);
  flowerPatch(ctx, 73, 120, 424, 90, 20, 14, ["#ffd98a", "#e88bb0"]);
  // Mushrooms bottom-left; an extra one appears when changed.
  const mushroom = (x, y, s) => {
    fillRect(ctx, x - 3.4 * s, y - 9 * s, 6.8 * s, 10 * s, "#f0e2c4");
    ctx.beginPath();
    ctx.arc(x, y - 8 * s, 11 * s, Math.PI, 0);
    ctx.fillStyle = "#c7432b";
    ctx.fill();
    disc(ctx, x - 4 * s, y - 13 * s, 2 * s, "#fdf3d8");
    disc(ctx, x + 4.4 * s, y - 11 * s, 1.6 * s, "#fdf3d8");
  };
  mushroom(52, 434, 1.15);
  mushroom(76, 440, 0.85);
  if (changed.has("extra-mushroom")) mushroom(104, 438, 1);
  // Watering can beside the left bed.
  if (!changed.has("watering-can")) {
    ctx.beginPath();
    ctx.roundRect(138, 404, 30, 24, 5);
    ctx.fillStyle = "#3fa7a0";
    ctx.fill();
    polygon(ctx, [[138, 412], [118, 398], [124, 392], [140, 404]], "#2e8b84");
    disc(ctx, 120, 394, 6, "#57b3a2");
    ctx.beginPath();
    ctx.arc(168, 410, 10, -Math.PI / 2, Math.PI / 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#2e8b84";
    ctx.stroke();
  }
  // Stone lantern by the pond.
  fillRect(ctx, 252, 404, 9, 30, "#8a948c");
  fillRect(ctx, 242, 396, 29, 8, "#9aa39b");
  fillRect(ctx, 247, 378, 19, 19, "#ffd98a");
  polygon(ctx, [[240, 380], [256, 364], [273, 380]], "#6e7d78");
  const glow = ctx.createRadialGradient(256, 387, 3, 256, 387, 44);
  glow.addColorStop(0, "rgba(255,214,140,0.5)");
  glow.addColorStop(1, "rgba(255,214,140,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(256, 387, 44, 0, Math.PI * 2);
  ctx.fill();
}

function paintFirefliesAndButterfly(ctx, changed) {
  const fireflyGroup = (seed, cx, cy, count) => {
    const random = seededRandom(seed);
    for (let i = 0; i < count; i++) {
      const x = cx + (random() - 0.5) * 110;
      const y = cy + (random() - 0.5) * 64;
      const glow = ctx.createRadialGradient(x, y, 0.5, x, y, 9);
      glow.addColorStop(0, "rgba(255,240,160,0.95)");
      glow.addColorStop(1, "rgba(255,240,160,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      disc(ctx, x, y, 1.9, "#fff3c4");
    }
  };
  fireflyGroup(401, 150, 286, 9);
  if (!changed.has("fireflies")) fireflyGroup(402, 516, 282, 9);
  if (changed.has("butterfly")) {
    const bx = 302;
    const by = 258;
    ellipse(ctx, bx - 11, by - 6, 12, 7.4, "#b465c8");
    ellipse(ctx, bx + 11, by - 6, 12, 7.4, "#b465c8");
    ellipse(ctx, bx - 9, by + 6, 9, 6, "#8c4aa8");
    ellipse(ctx, bx + 9, by + 6, 9, 6, "#8c4aa8");
    disc(ctx, bx - 11, by - 6, 3, "#ffd98a");
    disc(ctx, bx + 11, by - 6, 3, "#ffd98a");
    ellipse(ctx, bx, by, 3.2, 11, "#33241a");
    strokeLine(ctx, bx, by - 10, bx - 8, by - 19, 1.8, "#33241a");
    strokeLine(ctx, bx, by - 10, bx + 8, by - 19, 1.8, "#33241a");
  }
}

export function paintGardenScene(ctx, changed) {
  paintNightSky(ctx, changed);
  paintGardenTrees(ctx, changed);
  paintLawnAndFence(ctx, changed);
  paintPondAndBridge(ctx, changed);
  paintBenchFlowersAndProps(ctx, changed);
  paintFirefliesAndButterfly(ctx, changed);
}
