// paint-harbour.js — Level 1, "Dawn Harbour": a sunrise fishing harbour.
// The `changed` set names the differences to apply; the original panel is
// painted with an empty set, the changed panel with every difference id.

import {
  bandedBarrel, disc, ellipse, fillRect, flyingBird, glowingLantern, polygon,
  puffyCloud, seededRandom, sittingCat, skyGradient, strokeLine,
  stringOfLanterns, waterSparkles, woodenCrate,
} from "./paint-kit.js";

function paintSunriseSky(ctx, changed) {
  skyGradient(ctx, [[0, "#6fa8bf"], [0.42, "#b8d3c8"], [0.62, "#f7d9a0"], [0.78, "#ffb37a"]], 262);
  const sunX = 468;
  const sunY = 118;
  const halo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 130);
  halo.addColorStop(0, "rgba(255,214,140,0.85)");
  halo.addColorStop(1, "rgba(255,180,110,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 140, sunY - 140, 280, 280);
  if (!changed.has("sun-rays")) {
    ctx.strokeStyle = "rgba(255,196,96,0.75)";
    ctx.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + 0.26;
      const inner = 46;
      const outer = i % 2 ? 66 : 80;
      strokeLine(ctx,
        sunX + Math.cos(angle) * inner, sunY + Math.sin(angle) * inner,
        sunX + Math.cos(angle) * outer, sunY + Math.sin(angle) * outer,
        5, "rgba(255,196,96,0.75)");
    }
  }
  disc(ctx, sunX, sunY, 36, "#ffd98a");
  disc(ctx, sunX, sunY, 29, "#ffe9b0");
  puffyCloud(ctx, 108, 62, 1.05, "rgba(255,240,220,0.92)");
  puffyCloud(ctx, 292, 42, 0.72, "rgba(255,246,230,0.88)");
  puffyCloud(ctx, 392, 88, 0.55, "rgba(255,238,214,0.8)");
  puffyCloud(ctx, 556, 40, 0.62, "rgba(255,246,230,0.85)");
  flyingBird(ctx, 148, 104, 17, "#33565e");
  if (!changed.has("harbour-bird")) flyingBird(ctx, 198, 80, 14, "#33565e");
  flyingBird(ctx, 244, 112, 12, "#41666e");
  flyingBird(ctx, 86, 132, 11, "#41666e");
}

function paintHeadlandsAndLighthouse(ctx) {
  polygon(ctx, [[0, 262], [0, 226], [70, 206], [150, 224], [215, 248], [250, 262]], "#4a7a72");
  polygon(ctx, [[600, 262], [600, 232], [545, 216], [492, 236], [452, 262]], "#55847a");
  const random = seededRandom(41);
  for (let i = 0; i < 46; i++) {
    const x = random() * 235;
    const y = 214 + random() * 40;
    disc(ctx, x, y, 4 + random() * 6, i % 3 ? "#3c6a60" : "#5d9182");
  }
  // Striped lighthouse on the left point.
  const lx = 58;
  polygon(ctx, [[lx - 17, 252], [lx - 11, 158], [lx + 11, 158], [lx + 17, 252]], "#f4ead2");
  for (const [y, h] of [[176, 17], [208, 19], [238, 14]]) {
    const spread = 12 + (y - 158) * 0.07;
    polygon(ctx, [[lx - spread, y + h], [lx - spread + 1, y], [lx + spread - 1, y], [lx + spread, y + h]], "#c7432b");
  }
  fillRect(ctx, lx - 4, 196, 8, 11, "#33565e");
  fillRect(ctx, lx - 14, 148, 28, 11, "#33565e");
  fillRect(ctx, lx - 9, 132, 18, 17, "#ffd98a");
  disc(ctx, lx, 140, 5, "#fff3c4");
  polygon(ctx, [[lx - 14, 132], [lx, 116], [lx + 14, 132]], "#8c3a28");
  ellipse(ctx, lx, 256, 34, 9, "#5d6a66");
  ellipse(ctx, lx - 26, 260, 20, 7, "#6e7d78");
}

function paintHarbourWater(ctx) {
  const water = ctx.createLinearGradient(0, 258, 0, 450);
  water.addColorStop(0, "#e8a878");
  water.addColorStop(0.14, "#7fb0ac");
  water.addColorStop(0.5, "#3f7f8c");
  water.addColorStop(1, "#26586b");
  ctx.fillStyle = water;
  ctx.fillRect(0, 258, 600, 192);
  // Sun glitter path under the sun.
  const random = seededRandom(97);
  for (let i = 0; i < 60; i++) {
    const y = 264 + random() * 150;
    const spread = 16 + (y - 264) * 0.42;
    const x = 468 + (random() - 0.5) * 2 * spread;
    strokeLine(ctx, x, y, x + 8 + random() * 20, y, 2.4, "rgba(255,214,140,0.65)");
  }
  waterSparkles(ctx, 123, 268, 428, 90, "rgba(220,244,238,0.4)");
  // Distant sail silhouettes.
  for (const [x, y, s] of [[322, 252, 0.5], [556, 246, 0.42]]) {
    polygon(ctx, [[x, y], [x, y - 34 * s * 2], [x + 20 * s * 2, y]], "rgba(51,86,94,0.75)");
    polygon(ctx, [[x - 16 * s * 2, y + 3], [x + 24 * s * 2, y + 3], [x + 16 * s * 2, y + 9], [x - 8 * s * 2, y + 9]], "rgba(51,86,94,0.85)");
  }
}

function paintSailboat(ctx, changed) {
  const mastX = 218;
  ellipse(ctx, mastX + 6, 352, 86, 11, "rgba(20,50,60,0.35)");
  // Sails behind the mast.
  polygon(ctx, [[mastX + 4, 196], [mastX + 4, 318], [mastX + 76, 318]], "#fdf3d8");
  polygon(ctx, [[mastX - 4, 206], [mastX - 4, 318], [mastX - 62, 318]], "#f7e3b8");
  polygon(ctx, [[mastX + 4, 238], [mastX + 4, 268], [mastX + 44, 268]], "#e4572e");
  strokeLine(ctx, mastX + 4, 196, mastX + 76, 318, 2, "rgba(122,82,48,0.6)");
  strokeLine(ctx, mastX - 4, 206, mastX - 62, 318, 2, "rgba(122,82,48,0.6)");
  strokeLine(ctx, mastX, 186, mastX, 330, 5, "#6e4a26");
  if (!changed.has("sail-flag")) {
    polygon(ctx, [[mastX, 186], [mastX + 34, 193], [mastX, 202]], "#c7432b");
    disc(ctx, mastX + 11, 193.5, 3.4, "#ffd98a");
  }
  // Hull with painted stripe and portholes.
  polygon(ctx, [[mastX - 84, 322], [mastX + 88, 322], [mastX + 62, 350], [mastX - 56, 350]], "#8c3a28");
  polygon(ctx, [[mastX - 84, 322], [mastX + 88, 322], [mastX + 82, 332], [mastX - 77, 332]], "#fdf3d8");
  for (let i = 0; i < 5; i++) disc(ctx, mastX - 48 + i * 25, 341, 4.6, "#ffd98a");
  fillRect(ctx, mastX - 26, 306, 52, 17, "#a97c4f");
  fillRect(ctx, mastX - 26, 306, 52, 5, "#7c552e");
}

function paintFishingBoat(ctx) {
  const bx = 396;
  const by = 330;
  ellipse(ctx, bx, by + 30, 62, 8, "rgba(20,50,60,0.32)");
  polygon(ctx, [[bx - 58, by], [bx + 60, by], [bx + 42, by + 26], [bx - 40, by + 26]], "#2e6b6b");
  polygon(ctx, [[bx - 58, by], [bx + 60, by], [bx + 55, by + 8], [bx - 52, by + 8]], "#ffd98a");
  strokeLine(ctx, bx - 8, by, bx - 8, by - 52, 4, "#6e4a26");
  glowingLantern(ctx, bx - 8, by - 60, 9, "#ffb35c", "rgba(255,196,96,0.4)");
  woodenCrate(ctx, bx + 12, by - 20, 30, "#e4572e");
  bandedBarrel(ctx, bx - 46, by - 24, 24, 26, "#7c552e");
  // Coiled rope and a buoy.
  ctx.beginPath();
  ctx.arc(bx + 48, by - 4, 9, 0, Math.PI * 2);
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = "#c9a86a";
  ctx.stroke();
  disc(ctx, 330, 372, 10, "#c7432b");
  fillRect(ctx, 320, 368, 20, 7, "#fdf3d8");
  ellipse(ctx, 330, 386, 15, 4, "rgba(20,50,60,0.3)");
}

function paintDockForeground(ctx, changed) {
  // Pier deck across the bottom.
  fillRect(ctx, 0, 404, 600, 46, "#7c552e");
  for (let x = 0; x < 600; x += 46) {
    fillRect(ctx, x, 404, 3, 46, "#5d3d22");
    disc(ctx, x + 12, 412, 2, "#4c3421");
    disc(ctx, x + 34, 440, 2, "#4c3421");
  }
  fillRect(ctx, 0, 404, 600, 7, "#9a6a3c");
  for (const x of [70, 240, 410, 552]) fillRect(ctx, x, 386, 13, 26, "#5d3d22");
  // Crates, barrels and the harbour cat on the left.
  woodenCrate(ctx, 28, 360, 52, "#e8a33d");
  woodenCrate(ctx, 84, 372, 40, null);
  if (!changed.has("dock-cat")) sittingCat(ctx, 104, 362, 1.05, "#33565e");
  bandedBarrel(ctx, 532, 356, 34, 50);
  bandedBarrel(ctx, 492, 368, 28, 38, "#8a5f36");
  // Lantern posts joined by a string of paper lanterns.
  for (const x of [150, 512]) {
    fillRect(ctx, x - 4, 330, 8, 78, "#4c3421");
    fillRect(ctx, x - 11, 402, 22, 7, "#4c3421");
  }
  glowingLantern(ctx, 150, 316, 13, "#ffb35c", "rgba(255,196,96,0.42)");
  const rightLanternColour = changed.has("dock-lantern") ? "#3fa7a0" : "#ffb35c";
  glowingLantern(ctx, 512, 316, 13, rightLanternColour, "rgba(255,196,96,0.42)");
  stringOfLanterns(ctx, 150, 332, 512, 332, 34, 7,
    ["#e4572e", "#ffb35c", "#3fa7a0", "#e8a33d"]);
  // Gulls resting on the pier.
  for (const [x, y] of [[262, 398], [300, 402]]) {
    ellipse(ctx, x, y, 13, 8, "#f4f6f2");
    disc(ctx, x + 11, y - 8, 6, "#f4f6f2");
    polygon(ctx, [[x + 16, y - 8], [x + 25, y - 6], [x + 16, y - 4]], "#e8a33d");
    disc(ctx, x + 12.5, y - 9.5, 1.4, "#26343a");
  }
}

export function paintHarbourScene(ctx, changed) {
  paintSunriseSky(ctx, changed);
  paintHeadlandsAndLighthouse(ctx);
  paintHarbourWater(ctx);
  paintSailboat(ctx, changed);
  paintFishingBoat(ctx);
  paintDockForeground(ctx, changed);
}
