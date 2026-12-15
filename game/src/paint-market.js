// paint-market.js — Level 2, "Lantern Market": a dusk street market with
// three stalls under strings of paper lanterns. The `changed` set names the
// differences to apply on the changed panel.

import {
  bandedBarrel, disc, ellipse, fillRect, glowingLantern, personSilhouette,
  polygon, seededRandom, sittingCat, skyGradient, starField, strokeLine,
  stringOfLanterns, woodenCrate,
} from "./paint-kit.js";

function paintDuskSky(ctx, changed) {
  skyGradient(ctx, [[0, "#26335e"], [0.34, "#5d4470"], [0.52, "#b4656a"], [0.66, "#e8905c"]], 300);
  starField(ctx, 733, 90, 150);
  // Crescent moon, top right.
  disc(ctx, 516, 62, 27, "#f7e7bd");
  disc(ctx, 529, 54, 23, "#2e3a66");
  if (!changed.has("moon-star")) {
    disc(ctx, 462, 48, 3.2, "#fff3c4");
    strokeLine(ctx, 450, 48, 474, 48, 2, "rgba(255,243,196,0.9)");
    strokeLine(ctx, 462, 36, 462, 60, 2, "rgba(255,243,196,0.9)");
  }
  // Chimney smoke curls.
  ctx.strokeStyle = "rgba(240,220,210,0.4)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const [x, y] of [[86, 118], [428, 104]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 12, y - 26, x + 4, y - 48);
    ctx.stroke();
  }
}

function paintRooftopsAndWindows(ctx, changed) {
  const buildings = [
    { x: 0, w: 128, top: 148, colour: "#4a4a72", roof: "#33335c" },
    { x: 122, w: 118, top: 128, colour: "#6b4a63", roof: "#4c3350" },
    { x: 236, w: 132, top: 142, colour: "#54627e", roof: "#3a4763" },
    { x: 364, w: 112, top: 122, colour: "#71506b", roof: "#503a52" },
    { x: 472, w: 128, top: 150, colour: "#46587a", roof: "#32425e" },
  ];
  for (const b of buildings) {
    fillRect(ctx, b.x, b.top, b.w, 300 - b.top, b.colour);
    polygon(ctx, [[b.x - 6, b.top + 4], [b.x + b.w / 2, b.top - 30], [b.x + b.w + 6, b.top + 4]], b.roof);
  }
  fillRect(ctx, 80, 96, 15, 34, "#33335c");
  fillRect(ctx, 420, 82, 15, 34, "#503a52");
  // Lit windows, seeded so both panels match.
  const random = seededRandom(2024);
  for (const b of buildings) {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const wx = b.x + 16 + col * (b.w - 44) / 2;
        const wy = b.top + 26 + row * 44;
        const lit = random() > 0.34;
        fillRect(ctx, wx - 2, wy - 2, 22, 30, "rgba(20,18,40,0.55)");
        fillRect(ctx, wx, wy, 18, 26, lit ? "#ffd98a" : "#2c3350");
        if (lit) fillRect(ctx, wx, wy + 12, 18, 2.4, "rgba(122,82,48,0.8)");
      }
    }
  }
  // One named window goes dark on the changed panel.
  const windowX = 64;
  const windowY = 196;
  fillRect(ctx, windowX - 2, windowY - 2, 22, 30, "rgba(20,18,40,0.55)");
  fillRect(ctx, windowX, windowY, 18, 26, changed.has("lit-window") ? "#2c3350" : "#ffd98a");
  if (!changed.has("lit-window")) fillRect(ctx, windowX, windowY + 12, 18, 2.4, "rgba(122,82,48,0.8)");
  // Clock tower face above the centre stall; its hands move.
  const clockX = 302;
  const clockY = 168;
  fillRect(ctx, clockX - 24, clockY - 34, 48, 62, "#5d4a72");
  polygon(ctx, [[clockX - 30, clockY - 32], [clockX, clockY - 62], [clockX + 30, clockY - 32]], "#3a3358");
  disc(ctx, clockX, clockY, 19, "#fdf3d8");
  ctx.beginPath();
  ctx.arc(clockX, clockY, 19, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#4c3350";
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, clockX + Math.cos(a) * 14.5, clockY + Math.sin(a) * 14.5, 1.5, "#4c3350");
  }
  const minuteAngle = changed.has("clock-hands") ? Math.PI * 0.5 : -Math.PI / 2;
  strokeLine(ctx, clockX, clockY, clockX + Math.cos(minuteAngle) * 13, clockY + Math.sin(minuteAngle) * 13, 3, "#33335c");
  strokeLine(ctx, clockX, clockY, clockX + 7, clockY + 6, 3.6, "#33335c");
  disc(ctx, clockX, clockY, 2.6, "#c7432b");
  if (!changed.has("roof-cat")) sittingCat(ctx, 176, 112, 0.95, "#232038");
}

function paintMarketGround(ctx) {
  const ground = ctx.createLinearGradient(0, 330, 0, 450);
  ground.addColorStop(0, "#8a5f4a");
  ground.addColorStop(1, "#5d3d33");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, 600, 120);
  const random = seededRandom(555);
  for (let row = 0; row < 5; row++) {
    const y = 342 + row * 24;
    for (let i = 0; i < 13; i++) {
      const x = (i + (row % 2) * 0.5) * 48 + random() * 8;
      ellipse(ctx, x, y + random() * 6, 21, 7.5, row % 2 ? "rgba(255,205,160,0.14)" : "rgba(40,22,18,0.16)");
    }
  }
  for (const x of [105, 302, 498]) {
    const pool = ctx.createRadialGradient(x, 396, 8, x, 396, 130);
    pool.addColorStop(0, "rgba(255,196,110,0.34)");
    pool.addColorStop(1, "rgba(255,196,110,0)");
    ctx.fillStyle = pool;
    ctx.fillRect(x - 140, 320, 280, 130);
  }
}

function stripedAwning(ctx, x, y, w, stripeColour) {
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    polygon(ctx, [
      [sx, y + 26], [sx + 9, y], [sx + w / stripes + 9, y], [sx + w / stripes, y + 26],
    ], i % 2 ? "#fdf3d8" : stripeColour);
  }
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * (i + 0.5);
    ctx.beginPath();
    ctx.arc(sx, y + 26, w / stripes / 2, 0, Math.PI);
    ctx.fillStyle = i % 2 ? "#fdf3d8" : stripeColour;
    ctx.fill();
  }
}

function marketStall(ctx, x, awningColour, goods) {
  const counterY = 336;
  // Warm lamplit interior behind the goods.
  const interior = ctx.createLinearGradient(0, 254, 0, counterY);
  interior.addColorStop(0, "#7a4a3c");
  interior.addColorStop(1, "#a86a42");
  ctx.fillStyle = interior;
  ctx.fillRect(x + 10, 254, 150, counterY - 254);
  const lampGlow = ctx.createRadialGradient(x + 85, 292, 6, x + 85, 292, 92);
  lampGlow.addColorStop(0, "rgba(255,214,150,0.5)");
  lampGlow.addColorStop(1, "rgba(255,214,150,0)");
  ctx.fillStyle = lampGlow;
  ctx.fillRect(x + 10, 254, 150, counterY - 254);
  fillRect(ctx, x + 6, 252, 7, 150, "#4c3421");
  fillRect(ctx, x + 157, 252, 7, 150, "#4c3421");
  // Counter with panelled front and a row of bunting flags.
  fillRect(ctx, x, counterY, 170, 66, "#7c552e");
  fillRect(ctx, x - 4, counterY - 8, 178, 12, "#9a6a3c");
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "rgba(76,52,33,0.8)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 10 + i * 41, counterY + 18, 34, 38);
  }
  const flagColours = ["#e4572e", "#ffd98a", "#3fa7a0", "#e88bb0"];
  for (let i = 0; i < 8; i++) {
    const fx = x + 8 + i * 20;
    polygon(ctx, [[fx, counterY + 5], [fx + 15, counterY + 5], [fx + 7.5, counterY + 19]],
      flagColours[i % flagColours.length]);
  }
  goods(ctx, x, counterY);
  stripedAwning(ctx, x - 8, 224, 186, awningColour);
}

function paintStallsAndShoppers(ctx, changed) {
  // Left stall: preserves and jars.
  marketStall(ctx, 22, "#2e8b74", (c, x, counterY) => {
    const jarColours = ["#c7432b", "#e8a33d", "#7a4a8c", "#2e8b74", "#e4572e", "#b4656a"];
    jarColours.forEach((colour, i) => {
      const jx = x + 18 + i * 25;
      roundedJar(c, jx, counterY - 38, colour);
    });
    fillRect(c, x + 10, counterY - 46, 150, 6, "#6e4a26");
  });
  // Hanging sign on the left stall: round, or diamond on the changed panel.
  strokeLine(ctx, 107, 252, 107, 272, 2.4, "#3a2a1a");
  if (changed.has("stall-sign")) {
    polygon(ctx, [[107, 270], [128, 292], [107, 314], [86, 292]], "#2e6b6b");
    disc(ctx, 107, 292, 7, "#ffd98a");
  } else {
    disc(ctx, 107, 292, 21, "#2e6b6b");
    ctx.beginPath();
    ctx.arc(107, 292, 21, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffd98a";
    ctx.stroke();
    disc(ctx, 107, 292, 7, "#ffd98a");
  }
  // Centre stall: bread and fabric; its awning changes colour.
  const centreAwning = changed.has("awning-stripes") ? "#7a4a8c" : "#c7432b";
  marketStall(ctx, 218, centreAwning, (c, x, counterY) => {
    for (let i = 0; i < 4; i++) {
      ellipse(c, x + 30 + i * 34, counterY - 20, 16, 10, "#e0aa63");
      strokeLine(c, x + 20 + i * 34, counterY - 26, x + 40 + i * 34, counterY - 14, 2.4, "#b97f42");
    }
    const rollColours = ["#3fa7a0", "#e4572e", "#e8a33d"];
    rollColours.forEach((colour, i) => {
      fillRect(c, x + 118 + i * 15, counterY - 58, 11, 50, colour);
      ellipse(c, x + 123.5 + i * 15, counterY - 58, 5.5, 3.4, "#fdf3d8");
    });
  });
  // Vendor behind the centre counter.
  disc(ctx, 268, 300, 13, "#8a5a3c");
  polygon(ctx, [[248, 338], [254, 312], [282, 312], [288, 338]], "#2e6b6b");
  ellipse(ctx, 268, 290, 17, 6, "#e8a33d");
  // Right stall: fruit and flowers.
  marketStall(ctx, 414, "#e8a33d", (c, x, counterY) => {
    woodenCrate(c, x + 12, counterY - 34, 44, "#c7432b");
    woodenCrate(c, x + 64, counterY - 34, 44, "#8cbf4d");
    for (let i = 0; i < 3; i++) {
      const px = x + 128 + i * 16;
      polygon(c, [[px - 7, counterY - 8], [px + 7, counterY - 8], [px + 4, counterY - 26], [px - 4, counterY - 26]], "#a85a3c");
      disc(c, px, counterY - 34, 8, ["#e4572e", "#e88bb0", "#ffd98a"][i]);
      disc(c, px - 6, counterY - 28, 5.4, "#2f6b3a");
      disc(c, px + 6, counterY - 28, 5.4, "#2f6b3a");
    }
  });
  // Foreground crates; one crate's fruit changes colour.
  woodenCrate(ctx, 36, 404, 46, "#e8a33d");
  woodenCrate(ctx, 232, 408, 42, "#c7432b");
  const frontFruit = changed.has("fruit-crate") ? "#8cbf4d" : "#e8873d";
  woodenCrate(ctx, 438, 404, 48, frontFruit);
  if (changed.has("extra-barrel")) bandedBarrel(ctx, 540, 392, 36, 52);
  else bandedBarrel(ctx, 144, 412, 28, 38, "#8a5f36");
  // Shoppers in the lane.
  personSilhouette(ctx, 196, 440, 96, "#33335c", "#e8a33d");
  polygon(ctx, [[172, 402], [196, 402], [190, 424], [178, 424]], "#9a6a3c");
  const hatColour = changed.has("shopper-hat") ? "#2e8b74" : "#c7432b";
  personSilhouette(ctx, 352, 444, 104, "#4c3350", hatColour);
  personSilhouette(ctx, 404, 436, 82, "#2c4a5e", null);
}

function roundedJar(ctx, x, y, colour) {
  ctx.beginPath();
  ctx.roundRect(x - 9, y, 18, 30, 6);
  ctx.fillStyle = colour;
  ctx.fill();
  fillRect(ctx, x - 7, y - 6, 14, 7, "#6e4a26");
  fillRect(ctx, x - 5, y + 5, 4.4, 18, "rgba(255,255,255,0.4)");
}

export function paintMarketScene(ctx, changed) {
  paintDuskSky(ctx, changed);
  paintRooftopsAndWindows(ctx, changed);
  paintMarketGround(ctx);
  const skipLantern = changed.has("string-lantern") ? 2 : -1;
  stringOfLanterns(ctx, 16, 196, 300, 182, 42, 6,
    ["#e4572e", "#ffb35c", "#e88bb0", "#3fa7a0"], skipLantern);
  stringOfLanterns(ctx, 300, 182, 588, 198, 42, 6,
    ["#3fa7a0", "#e8a33d", "#e4572e", "#ffb35c"]);
  paintStallsAndShoppers(ctx, changed);
  glowingLantern(ctx, 196, 318, 11, "#ffb35c", "rgba(255,196,96,0.4)");
  glowingLantern(ctx, 404, 322, 11, "#e88bb0", "rgba(255,170,200,0.36)");
}
