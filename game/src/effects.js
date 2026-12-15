// effects.js — the juice: sparkle bursts where a difference is found,
// floating score text, a red cross for a misclick and a gentle panel shake.
// Effects live in scene coordinates and are drawn over both panels.

const particles = [];
const floatingTexts = [];
let misclickMark = null;
let shakeUntil = 0;

export function burstSparkles(x, y, now) {
  const colours = ["#ffd98a", "#ff9d76", "#fff3c4", "#7fd6c2"];
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 42 + Math.random() * 96;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      bornAt: now,
      life: 620 + Math.random() * 420,
      radius: 2 + Math.random() * 3.2,
      colour: colours[i % colours.length],
    });
  }
}

export function floatScoreText(x, y, text, now, colour = "#fff3c4") {
  floatingTexts.push({ x, y, text, bornAt: now, colour });
}

export function markMisclick(x, y, now) {
  misclickMark = { x, y, bornAt: now };
  shakeUntil = now + 260;
}

export function shakeOffset(now) {
  if (now >= shakeUntil) return 0;
  const remaining = (shakeUntil - now) / 260;
  return Math.sin(now / 16) * 5 * remaining;
}

export function drawEffects(ctx, now) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    const age = now - p.bornAt;
    if (age > p.life) {
      particles.splice(i, 1);
      continue;
    }
    const t = age / 1000;
    const x = p.x + p.vx * t;
    const y = p.y + p.vy * t + 130 * t * t;
    ctx.globalAlpha = 1 - age / p.life;
    ctx.beginPath();
    ctx.arc(x, y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.colour;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const f = floatingTexts[i];
    const age = now - f.bornAt;
    if (age > 1150) {
      floatingTexts.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = 1 - age / 1150;
    ctx.font = "bold 25px Georgia, serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = "rgba(74,40,16,0.85)";
    const y = f.y - 34 - age * 0.045;
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x, y);
  }
  ctx.globalAlpha = 1;
  if (misclickMark && now - misclickMark.bornAt < 620) {
    const { x, y } = misclickMark;
    const age = now - misclickMark.bornAt;
    ctx.globalAlpha = 1 - age / 620;
    ctx.strokeStyle = "#e4572e";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    const s = 15;
    ctx.beginPath();
    ctx.moveTo(x - s, y - s);
    ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s);
    ctx.lineTo(x - s, y + s);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export function clearEffects() {
  particles.length = 0;
  floatingTexts.length = 0;
  misclickMark = null;
  shakeUntil = 0;
}
