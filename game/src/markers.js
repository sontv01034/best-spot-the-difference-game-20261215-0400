// Everything drawn over the pictures: found rings with a check,
// sparkle bursts, the shrinking hint ring, wrong-click crosses and
// the keyboard crosshair. All of it is drawn identically on both
// panels so a find is marked wherever the player spotted it.

export function drawFoundRing(ctx, diff, ageMs, nowMs) {
  const pop = ageMs < 320 ? 1 + 0.55 * (1 - ageMs / 320) : 1;
  const pulse = 1 + 0.045 * Math.sin(nowMs / 340 + diff.x);
  const r = Math.max(24, diff.r * 0.78) * pop * pulse;
  ctx.save();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r + 5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(20,12,44,0.28)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd23f";
  ctx.lineWidth = 5;
  ctx.shadowColor = "rgba(255,190,60,0.95)";
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r - 5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.92)";
  ctx.lineWidth = 2;
  ctx.stroke();
  // check badge at the ring's shoulder
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 12, 0, Math.PI * 2);
  ctx.fillStyle = "#2ec4b6";
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5.5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 6, by - 4.5);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
}

export function makeSparkles(x, y) {
  const parts = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 0.05 + Math.random() * 0.11;
    parts.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 0.03,
      born: performance.now(),
      life: 620 + Math.random() * 420,
      size: 2.4 + Math.random() * 3.6,
      color: ["#ffd23f", "#fff3c4", "#2ec4b6", "#ff9ecb"][i % 4],
    });
  }
  return parts;
}

export function drawSparkles(ctx, parts, nowMs) {
  for (const p of parts) {
    const age = nowMs - p.born;
    if (age > p.life) continue;
    const t = age / p.life;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 0.00012 * age * age;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.translate(x, y);
    ctx.rotate(age / 160);
    ctx.fillStyle = p.color;
    const s = p.size * (1 - t * 0.5);
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.7);
    ctx.lineTo(s * 0.45, -s * 0.45);
    ctx.lineTo(s * 1.7, 0);
    ctx.lineTo(s * 0.45, s * 0.45);
    ctx.lineTo(0, s * 1.7);
    ctx.lineTo(-s * 0.45, s * 0.45);
    ctx.lineTo(-s * 1.7, 0);
    ctx.lineTo(-s * 0.45, -s * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function drawHintRing(ctx, diff, startedMs, nowMs) {
  const t = Math.min(1, (nowMs - startedMs) / 2100);
  const r = 78 - 36 * t;
  ctx.save();
  ctx.globalAlpha = t > 0.82 ? (1 - t) / 0.18 : 1;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#ff6b5e";
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 11]);
  ctx.lineDashOffset = -nowMs / 28;
  ctx.shadowColor = "rgba(255,107,94,0.9)";
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 7 + 3 * Math.sin(nowMs / 130), 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,107,94,0.9)";
  ctx.fill();
  ctx.restore();
}

export function drawWrongCross(ctx, mark, nowMs) {
  const age = nowMs - mark.born;
  if (age > 750) return;
  const t = age / 750;
  const s = 17 * (age < 140 ? 0.6 + age / 350 : 1);
  ctx.save();
  ctx.globalAlpha = 1 - t * t;
  ctx.translate(mark.x, mark.y);
  ctx.rotate(0.12 * Math.sin(age / 60));
  ctx.strokeStyle = "#ff4757";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255,60,80,0.8)";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(-s, -s);
  ctx.lineTo(s, s);
  ctx.moveTo(s, -s);
  ctx.lineTo(-s, s);
  ctx.stroke();
  ctx.restore();
}

export function drawCrosshair(ctx, cursor, nowMs) {
  const r = 26 + 2.4 * Math.sin(nowMs / 220);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cursor.x, cursor.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 7]);
  ctx.lineDashOffset = -nowMs / 40;
  ctx.shadowColor = "rgba(20,12,44,0.9)";
  ctx.shadowBlur = 6;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(cursor.x, cursor.y, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd23f";
  ctx.fill();
  ctx.restore();
}

export function drawBlinkVeil(ctx) {
  ctx.save();
  ctx.strokeStyle = "rgba(195,155,255,0.95)";
  ctx.lineWidth = 7;
  ctx.strokeRect(4, 4, 592, 442);
  ctx.fillStyle = "rgba(32,22,76,0.88)";
  ctx.beginPath();
  ctx.roundRect(228, 12, 144, 30, 15);
  ctx.fill();
  ctx.fillStyle = "#e6dcff";
  ctx.font = "bold 15px Trebuchet MS, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("BLINK COMPARE", 300, 32);
  ctx.restore();
}
