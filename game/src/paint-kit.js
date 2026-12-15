// Shared drawing tools for every scene painter: shapes, glows and the
// little props (lanterns, crates, cats, plants) that fill the pictures
// so the differences have somewhere fair to hide.

export const INK = "rgba(43,26,54,0.85)";

export function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

export function poly(ctx, points, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function skyGradient(ctx, stops, height = 450) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 600, height);
}

// A paper lantern with ribs, cap and tassel — the game's signature prop.
export function lantern(ctx, x, y, r, color, rib = "rgba(120,40,20,0.35)") {
  glow(ctx, x, y, r * 2.6, "rgba(255,196,96,0.34)");
  ellipse(ctx, x, y, r, r * 0.86, color);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.6;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) + 2), r * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.34, y - r * 0.98, r * 0.68, 6, 2, "#7a3b1e");
  roundRect(ctx, x - r * 0.34, y + r * 0.86 - 3, r * 0.68, 6, 2, "#7a3b1e");
  line(ctx, x, y + r * 0.92, x, y + r * 1.34, "#d94f3d", 2.4);
  circle(ctx, x, y + r * 1.42, 3.4, "#d94f3d");
}

// A sagging string of lanterns between two points.
export function lanternString(ctx, x1, y1, x2, y2, sag, colors, r = 13) {
  const n = colors.length;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = "rgba(30,18,40,0.75)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    line(ctx, x, y, x, y + 7, "rgba(30,18,40,0.8)", 2);
    lantern(ctx, x, y + 7 + r * 0.9, r, colors[i]);
  }
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = "rgba(30,18,40,0.7)";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    poly(ctx, [[x - 9, y], [x + 9, y], [x, y + 20]], colors[i % colors.length]);
  }
}

export function crate(ctx, x, y, w, fruit, fruitDark) {
  roundRect(ctx, x, y, w, w * 0.62, 3, "#a06a38", INK);
  line(ctx, x + 3, y + w * 0.22, x + w - 3, y + w * 0.22, "rgba(70,40,15,0.6)", 2);
  line(ctx, x + 3, y + w * 0.42, x + w - 3, y + w * 0.42, "rgba(70,40,15,0.6)", 2);
  const r = w * 0.13;
  for (let i = 0; i < 4; i++) {
    const fx = x + w * (0.16 + i * 0.23);
    circle(ctx, fx, y - r * 0.35, r, i % 2 ? fruit : fruitDark, "rgba(70,30,10,0.4)");
    ellipse(ctx, fx + 3, y - r * 1.25, 5, 2.6, "#3f9e4d", -0.6);
  }
}

export function barrel(ctx, x, y, w = 34, h = 46) {
  roundRect(ctx, x, y, w, h, 9, "#8a5a30", INK);
  ellipse(ctx, x + w / 2, y + 3, w / 2 - 2, 6, "#b07c44");
  line(ctx, x + 1, y + h * 0.3, x + w - 1, y + h * 0.3, "#5d3c1c", 4);
  line(ctx, x + 1, y + h * 0.72, x + w - 1, y + h * 0.72, "#5d3c1c", 4);
  line(ctx, x + w * 0.3, y + 5, x + w * 0.3, y + h - 4, "rgba(70,40,15,0.5)", 2);
  line(ctx, x + w * 0.68, y + 5, x + w * 0.68, y + h - 4, "rgba(70,40,15,0.5)", 2);
}

export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? colorB : colorA;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + h);
    ctx.lineTo(x + i * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y);
    ctx.lineTo(x + (i + 1) * sw, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  line(ctx, x + 4, y + 2, x + w + 10, y + 2, INK, 2.5);
}

// A sitting cat silhouette with a curled tail and ear tufts.
export function cat(ctx, x, y, s, color = "#2b2140") {
  ellipse(ctx, x, y, 15 * s, 11 * s, color);
  circle(ctx, x - 11 * s, y - 12 * s, 9.5 * s, color);
  poly(ctx, [[x - 19 * s, y - 17 * s], [x - 16 * s, y - 27 * s], [x - 10 * s, y - 19 * s]], color);
  poly(ctx, [[x - 8 * s, y - 20 * s], [x - 3 * s, y - 28 * s], [x - 1 * s, y - 17 * s]], color);
  ctx.beginPath();
  ctx.arc(x + 17 * s, y - 4 * s, 10 * s, -0.4, 2.4);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x - 14 * s, y - 13 * s, 1.7 * s, "#ffd98a");
  circle(ctx, x - 7 * s, y - 13 * s, 1.7 * s, "#ffd98a");
}

export function gull(ctx, x, y, s, color = "#ffffff") {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  ellipse(ctx, x, y + 2 * s, 6 * s, 3.4 * s, color);
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}

export function star(ctx, x, y, r, color = "#ffeec2") {
  poly(ctx, [
    [x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28],
  ], color);
}

export function flower(ctx, x, y, r, petal, center = "#ffd23f") {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, r * 0.62, r * 0.42, petal, a);
  }
  circle(ctx, x, y, r * 0.45, center);
}

export function leafyPlant(ctx, x, y, s, greens = ["#2e8b57", "#3fae6a", "#57c785"]) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    const lx = x + Math.cos(a) * 26 * s;
    const ly = y + Math.sin(a) * 26 * s;
    ellipse(ctx, lx, ly, 15 * s, 6.5 * s, greens[i % greens.length], a);
    line(ctx, x, y, lx, ly, "rgba(20,80,40,0.55)", 2);
  }
}

export function pot(ctx, x, y, w, color = "#c45a3c") {
  poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w * 0.36, y + w * 0.72], [x - w * 0.36, y + w * 0.72]], color, INK);
  roundRect(ctx, x - w / 2 - 3, y - 8, w + 6, 11, 3, color, INK);
}

export function windowPane(ctx, x, y, w, h, lit, frame = "#5d3c1c") {
  roundRect(ctx, x, y, w, h, 3, frame);
  roundRect(ctx, x + 3, y + 3, w - 6, h - 6, 2, lit ? "#ffd98a" : "#3a4a6b");
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 0.9, "rgba(255,205,110,0.35)");
  line(ctx, x + w / 2, y + 3, x + w / 2, y + h - 3, frame, 2.4);
  line(ctx, x + 3, y + h / 2, x + w - 3, y + h / 2, frame, 2.4);
}
