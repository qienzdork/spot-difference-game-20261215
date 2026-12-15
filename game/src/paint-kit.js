// paint-kit.js — shared brushes for every scene: seeded detail, shapes,
// lanterns, crates, birds, flowers and silhouettes. Scenes are painted from
// the same seed on both panels, so seeded detail lands identically and only
// the deliberate differences change.

export const SCENE_WIDTH = 600;
export const SCENE_HEIGHT = 450;

export function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fillRect(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

export function roundedRect(ctx, x, y, w, h, radius, colour) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function disc(ctx, x, y, radius, colour) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function polygon(ctx, points, colour) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, width, colour) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function skyGradient(ctx, stops, height = SCENE_HEIGHT) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  for (const [offset, colour] of stops) gradient.addColorStop(offset, colour);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SCENE_WIDTH, height);
}

export function puffyCloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 7, 21], [-12, -11, 18], [15, -9, 16]]) {
    ctx.beginPath();
    ctx.arc(x + dx * scale, y + dy * scale, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 44 * scale, y + 2 * scale, 88 * scale, 15 * scale);
}

export function flyingBird(ctx, x, y, size, colour) {
  ctx.beginPath();
  ctx.arc(x - size * 0.55, y, size * 0.55, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + size * 0.55, y, size * 0.55, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = Math.max(2, size * 0.16);
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function glowingLantern(ctx, x, y, radius, bodyColour, glowColour) {
  const glow = ctx.createRadialGradient(x, y, 2, x, y, radius * 3.1);
  glow.addColorStop(0, glowColour);
  glow.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 3.1, 0, Math.PI * 2);
  ctx.fill();
  strokeLine(ctx, x, y - radius * 1.9, x, y - radius * 0.95, 2, "rgba(40,26,16,0.85)");
  ellipse(ctx, x, y, radius * 0.82, radius, bodyColour);
  ctx.strokeStyle = "rgba(90,45,20,0.55)";
  ctx.lineWidth = 1.4;
  for (const squash of [0.38, 0.68]) {
    ctx.beginPath();
    ctx.ellipse(x, y, radius * 0.82 * squash, radius, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRect(ctx, x - radius * 0.42, y - radius * 1.12, radius * 0.84, radius * 0.24, "#4a2c18");
  fillRect(ctx, x - radius * 0.42, y + radius * 0.9, radius * 0.84, radius * 0.24, "#4a2c18");
  disc(ctx, x, y, radius * 0.3, "rgba(255,246,200,0.95)");
}

export function stringOfLanterns(ctx, x1, y1, x2, y2, sag, count, colours, skipIndex = -1) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(35,22,14,0.8)";
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    glowingLantern(ctx, x, y + 17, 10.5, colours[i % colours.length], "rgba(255,196,96,0.34)");
  }
}

export function woodenCrate(ctx, x, y, size, fruitColour = null) {
  fillRect(ctx, x, y, size, size * 0.82, "#9a6a3c");
  ctx.strokeStyle = "#6e4a26";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 1.5, y + 1.5, size - 3, size * 0.82 - 3);
  strokeLine(ctx, x, y + size * 0.28, x + size, y + size * 0.28, 2, "#7c552e");
  strokeLine(ctx, x, y + size * 0.56, x + size, y + size * 0.56, 2, "#7c552e");
  strokeLine(ctx, x, y + size * 0.82, x + size, y, 2, "rgba(110,74,38,0.7)");
  if (fruitColour) {
    const r = size * 0.17;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const fx = x + size * (0.16 + col * 0.23) + (row ? size * 0.06 : 0);
        const fy = y - r * 0.55 - row * r * 1.25;
        disc(ctx, fx, fy, r, fruitColour);
        disc(ctx, fx - r * 0.32, fy - r * 0.34, r * 0.3, "rgba(255,255,255,0.5)");
      }
    }
  }
}

export function bandedBarrel(ctx, x, y, w, h, bodyColour = "#7c552e") {
  ctx.beginPath();
  ctx.moveTo(x + 3, y);
  ctx.quadraticCurveTo(x - w * 0.14, y + h / 2, x + 3, y + h);
  ctx.lineTo(x + w - 3, y + h);
  ctx.quadraticCurveTo(x + w * 1.14, y + h / 2, x + w - 3, y);
  ctx.closePath();
  ctx.fillStyle = bodyColour;
  ctx.fill();
  ellipse(ctx, x + w / 2, y + 2, w / 2 - 3, 5, "#a97c4f");
  for (const t of [0.24, 0.55, 0.84]) {
    strokeLine(ctx, x - 1, y + h * t, x + w + 1, y + h * t, 3.4, "#4c4f57");
  }
}

export function sittingCat(ctx, x, y, scale, colour) {
  ellipse(ctx, x, y, 15 * scale, 11 * scale, colour);
  disc(ctx, x + 11 * scale, y - 13 * scale, 9.5 * scale, colour);
  polygon(ctx, [
    [x + 4 * scale, y - 19 * scale], [x + 6 * scale, y - 29 * scale], [x + 11 * scale, y - 21 * scale],
  ], colour);
  polygon(ctx, [
    [x + 13 * scale, y - 21 * scale], [x + 18 * scale, y - 29 * scale], [x + 19 * scale, y - 18 * scale],
  ], colour);
  ctx.beginPath();
  ctx.arc(x - 14 * scale, y - 4 * scale, 11 * scale, Math.PI * 0.4, Math.PI * 1.45);
  ctx.lineWidth = 4.6 * scale;
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  ctx.stroke();
  disc(ctx, x + 14.5 * scale, y - 14 * scale, 1.5 * scale, "#ffe9a8");
}

export function personSilhouette(ctx, x, groundY, height, colour, hatColour = null) {
  const headR = height * 0.11;
  disc(ctx, x, groundY - height + headR, headR, colour);
  if (hatColour) {
    ellipse(ctx, x, groundY - height + headR * 0.55, headR * 1.85, headR * 0.42, hatColour);
    ctx.beginPath();
    ctx.arc(x, groundY - height + headR * 0.55, headR * 1.02, Math.PI, 0);
    ctx.fillStyle = hatColour;
    ctx.fill();
  }
  polygon(ctx, [
    [x - height * 0.13, groundY], [x - height * 0.085, groundY - height * 0.74],
    [x + height * 0.085, groundY - height * 0.74], [x + height * 0.13, groundY],
  ], colour);
  strokeLine(ctx, x - height * 0.07, groundY - height * 0.66, x - height * 0.2, groundY - height * 0.36, height * 0.055, colour);
  strokeLine(ctx, x + height * 0.07, groundY - height * 0.66, x + height * 0.19, groundY - height * 0.4, height * 0.055, colour);
}

export function flowerPatch(ctx, seed, x, y, w, h, count, colours) {
  const random = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const fx = x + random() * w;
    const fy = y + random() * h;
    const colour = colours[Math.floor(random() * colours.length)];
    strokeLine(ctx, fx, fy + 7, fx, fy, 1.6, "#2f6b3a");
    for (let petal = 0; petal < 5; petal++) {
      const angle = (petal / 5) * Math.PI * 2;
      disc(ctx, fx + Math.cos(angle) * 3.4, fy + Math.sin(angle) * 3.4, 3.1, colour);
    }
    disc(ctx, fx, fy, 2.2, "#ffe9a8");
  }
}

export function leafyTree(ctx, x, groundY, height, leafColour, darkColour) {
  polygon(ctx, [
    [x - height * 0.045, groundY], [x - height * 0.02, groundY - height * 0.52],
    [x + height * 0.02, groundY - height * 0.52], [x + height * 0.05, groundY],
  ], "#4c3421");
  strokeLine(ctx, x, groundY - height * 0.45, x - height * 0.2, groundY - height * 0.66, height * 0.035, "#4c3421");
  strokeLine(ctx, x, groundY - height * 0.5, x + height * 0.19, groundY - height * 0.7, height * 0.035, "#4c3421");
  const blobs = [[0, -0.78, 0.3], [-0.24, -0.66, 0.22], [0.24, -0.68, 0.23], [-0.1, -0.9, 0.21], [0.13, -0.92, 0.2]];
  for (const [dx, dy, r] of blobs) {
    disc(ctx, x + dx * height, groundY + dy * height, r * height, darkColour);
  }
  for (const [dx, dy, r] of blobs) {
    disc(ctx, x + dx * height - r * height * 0.22, groundY + dy * height - r * height * 0.24, r * height * 0.78, leafColour);
  }
}

export function starField(ctx, seed, count, maxY, colour = "rgba(255,246,214,0.9)") {
  const random = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = random() * SCENE_WIDTH;
    const y = random() * maxY;
    const r = 0.8 + random() * 1.7;
    disc(ctx, x, y, r, colour);
    if (r > 2.1) {
      strokeLine(ctx, x - 5, y, x + 5, y, 1, colour);
      strokeLine(ctx, x, y - 5, x, y + 5, 1, colour);
    }
  }
}

export function waterSparkles(ctx, seed, yTop, yBottom, count, colour) {
  const random = seededRandom(seed);
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const x = random() * SCENE_WIDTH;
    const y = yTop + random() * (yBottom - yTop);
    const len = 6 + random() * 22 * ((y - yTop) / (yBottom - yTop) + 0.3);
    strokeLine(ctx, x, y, x + len, y, 1.8, colour);
  }
}
