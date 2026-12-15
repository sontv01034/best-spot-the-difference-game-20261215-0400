// Scene 2 — The Glasshouse: a sunlit greenhouse of shelves, hanging
// planters, a lily pond and a sleeping bench. Nine differences hide
// among the leaves; `changed` names the ones this panel shows.

import {
  INK, circle, ellipse, roundRect, poly, line, glow, skyGradient,
  lantern, crate, cat, flower, leafyPlant, pot, star,
} from "./paint-kit.js";

function glasshouseShell(ctx) {
  skyGradient(ctx, [[0, "#bfe8d8"], [0.45, "#e8f6d8"], [0.8, "#fdf3cf"], [1, "#f7e3ae"]]);
  // sun and rays through the glass
  glow(ctx, 502, 70, 90, "rgba(255,230,150,0.75)");
  circle(ctx, 502, 70, 30, "#ffedb0");
  ctx.fillStyle = "rgba(255,244,190,0.35)";
  poly(ctx, [[470, 40], [540, 30], [420, 450], [300, 450]], "rgba(255,244,190,0.30)");
  poly(ctx, [[540, 90], [590, 120], [560, 450], [470, 450]], "rgba(255,244,190,0.22)");
  // distant tree blobs outside the glass
  for (const [x, y, r, c] of [[60, 150, 52, "#9fd4a8"], [170, 118, 44, "#8cc79b"], [330, 140, 56, "#a8dcb0"], [470, 160, 48, "#93cda0"], [580, 130, 44, "#9fd4a8"]]) {
    circle(ctx, x, y, r, c);
    circle(ctx, x - r * 0.5, y + 14, r * 0.62, c);
    circle(ctx, x + r * 0.5, y + 12, r * 0.66, c);
  }
  // arched frame
  ctx.strokeStyle = "#3f6b57";
  ctx.lineWidth = 7;
  for (const x of [8, 118, 228, 338, 448, 592]) {
    ctx.beginPath();
    ctx.moveTo(x, 450);
    ctx.lineTo(x, 120);
    ctx.quadraticCurveTo(x, 26, 300, 14);
    ctx.stroke();
  }
  for (const y of [118, 208, 300]) line(ctx, 0, y, 600, y, "rgba(63,107,87,0.8)", 5);
  ctx.beginPath();
  ctx.moveTo(0, 118);
  ctx.quadraticCurveTo(300, -34, 600, 118);
  ctx.strokeStyle = "#3f6b57";
  ctx.lineWidth = 8;
  ctx.stroke();
  // floor tiles and central path
  ctx.fillStyle = "#d9b77c";
  ctx.fillRect(0, 368, 600, 82);
  poly(ctx, [[252, 368], [348, 368], [392, 450], [208, 450]], "#c8e0c0");
  for (let i = 0; i < 4; i++) line(ctx, 240 - i * 8, 384 + i * 18, 360 + i * 8, 384 + i * 18, "rgba(90,130,90,0.55)", 3);
  for (let i = 0; i < 8; i++) line(ctx, 20 + i * 80, 368, 6 + i * 84, 450, "rgba(140,100,50,0.4)", 2);
}

function shelfUnit(ctx, x, y, rows) {
  for (let r = 0; r < rows; r++) {
    const sy = y + r * 62;
    roundRect(ctx, x, sy + 44, 168, 9, 3, "#8a5a30", INK);
    line(ctx, x + 8, sy + 53, x + 8, sy + 66, "#6e4525", 5);
    line(ctx, x + 160, sy + 53, x + 160, sy + 66, "#6e4525", 5);
  }
}

function pottedHerb(ctx, x, y, s, flowerColor) {
  leafyPlant(ctx, x, y - 16 * s, s);
  if (flowerColor) {
    flower(ctx, x - 14 * s, y - 34 * s, 6.5 * s, flowerColor);
    flower(ctx, x + 12 * s, y - 40 * s, 5.5 * s, flowerColor);
    flower(ctx, x + 1 * s, y - 26 * s, 5 * s, flowerColor);
  }
  pot(ctx, x, y, 34 * s);
}

function cactus(ctx, x, y, s, bloom) {
  roundRect(ctx, x - 10 * s, y - 52 * s, 20 * s, 54 * s, 10 * s, "#3f9e63", INK);
  roundRect(ctx, x - 24 * s, y - 36 * s, 13 * s, 24 * s, 6 * s, "#3f9e63", INK);
  roundRect(ctx, x + 11 * s, y - 44 * s, 13 * s, 28 * s, 6 * s, "#359457", INK);
  line(ctx, x, y - 48 * s, x, y - 4 * s, "rgba(20,90,45,0.6)", 2.4);
  if (bloom) flower(ctx, x, y - 58 * s, 8 * s, "#ff9ecb");
  pot(ctx, x, y, 36 * s, "#b5512f");
}

function hangingPlanter(ctx, x, y, flowerColor) {
  line(ctx, x, 26, x - 26, y, "rgba(70,50,30,0.8)", 2.2);
  line(ctx, x, 26, x + 26, y, "rgba(70,50,30,0.8)", 2.2);
  line(ctx, x, 26, x, y - 4, "rgba(70,50,30,0.8)", 2.2);
  // trailing vines
  for (const dx of [-30, -14, 16, 30]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.6, y + 8);
    ctx.quadraticCurveTo(x + dx, y + 34, x + dx * 0.8, y + 52);
    ctx.strokeStyle = "#3fae6a";
    ctx.lineWidth = 3;
    ctx.stroke();
    ellipse(ctx, x + dx, y + 30, 8, 4.4, "#57c785", dx > 0 ? 0.6 : -0.6);
    ellipse(ctx, x + dx * 0.82, y + 48, 7, 4, "#2e8b57", dx > 0 ? -0.5 : 0.5);
  }
  leafyPlant(ctx, x, y - 6, 0.95);
  flower(ctx, x - 16, y - 26, 8, flowerColor);
  flower(ctx, x + 15, y - 30, 7.4, flowerColor);
  flower(ctx, x + 1, y - 16, 6.4, flowerColor);
  poly(ctx, [[x - 32, y], [x + 32, y], [x + 22, y + 24], [x - 22, y + 24]], "#c45a3c", INK);
  roundRect(ctx, x - 35, y - 7, 70, 11, 4, "#a8482e", INK);
}

function butterfly(ctx, x, y, wing) {
  ellipse(ctx, x - 11, y - 7, 12, 8, wing, -0.6);
  ellipse(ctx, x + 11, y - 7, 12, 8, wing, 0.6);
  ellipse(ctx, x - 9, y + 7, 9, 6.4, wing, 0.5);
  ellipse(ctx, x + 9, y + 7, 9, 6.4, wing, -0.5);
  circle(ctx, x - 12, y - 8, 3, "#fff3c4");
  circle(ctx, x + 12, y - 8, 3, "#fff3c4");
  ellipse(ctx, x, y, 3.6, 11, "#3a2a4d");
  line(ctx, x, y - 10, x - 8, y - 20, "#3a2a4d", 1.8);
  line(ctx, x, y - 10, x + 8, y - 20, "#3a2a4d", 1.8);
  circle(ctx, x - 9, y - 21, 2.4, "#3a2a4d");
  circle(ctx, x + 9, y - 21, 2.4, "#3a2a4d");
}

function frog(ctx, x, y) {
  ellipse(ctx, x, y, 17, 12, "#57b84f", 0);
  circle(ctx, x - 9, y - 11, 6.4, "#57b84f");
  circle(ctx, x + 9, y - 11, 6.4, "#57b84f");
  circle(ctx, x - 9, y - 12, 3.6, "#ffffff");
  circle(ctx, x + 9, y - 12, 3.6, "#ffffff");
  circle(ctx, x - 9, y - 12, 1.9, "#22304a");
  circle(ctx, x + 9, y - 12, 1.9, "#22304a");
  ctx.beginPath();
  ctx.arc(x, y + 1, 9, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = "#2e6b2a";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ellipse(ctx, x, y + 6, 9, 5.4, "#d8f0b8");
  circle(ctx, x - 14, y - 2, 3.4, "rgba(255,150,150,0.75)");
  circle(ctx, x + 14, y - 2, 3.4, "rgba(255,150,150,0.75)");
}

function wateringCan(ctx, x, y, color) {
  roundRect(ctx, x - 26, y - 34, 52, 38, 9, color, INK);
  poly(ctx, [[x - 24, y - 26], [x - 56, y - 48], [x - 48, y - 56], [x - 16, y - 36]], color, INK);
  ellipse(ctx, x - 52, y - 52, 9, 6, color, -0.7);
  ctx.beginPath();
  ctx.arc(x + 30, y - 16, 17, -1.2, 1.2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y - 36, 17, Math.PI, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  flower(ctx, x, y - 15, 8, "#fdf3d8", "#ffd23f");
  for (const [dx, dy] of [[-62, -38], [-56, -28], [-66, -24]]) {
    ellipse(ctx, x + dx, y + dy, 2.6, 4.6, "#7fc7e8");
  }
}

function wallClock(ctx, x, y, hourAngle, minuteAngle) {
  circle(ctx, x, y, 27, "#fdf6e3", "#5d3c1c");
  circle(ctx, x, y, 27, null, INK);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, x + Math.cos(a) * 21, y + Math.sin(a) * 21, x + Math.cos(a) * 24.5, y + Math.sin(a) * 24.5, "#5d3c1c", 2.2);
  }
  line(ctx, x, y, x + Math.cos(hourAngle) * 13, y + Math.sin(hourAngle) * 13, "#3a2a4d", 4);
  line(ctx, x, y, x + Math.cos(minuteAngle) * 19, y + Math.sin(minuteAngle) * 19, "#c4453c", 3);
  circle(ctx, x, y, 3.6, "#c4453c");
}

export function drawGreenhouse(ctx, changed) {
  glasshouseShell(ctx);

  // string lights under the arch — one bulb changes colour
  ctx.beginPath();
  ctx.moveTo(30, 66);
  ctx.quadraticCurveTo(300, 116, 570, 66);
  ctx.strokeStyle = "rgba(70,50,30,0.75)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  const bulbCols = ["#ffd23f", "#ff9ecb", "#2ec4b6", "#ffb347", "#57c785", "#ffd23f", "#ff9ecb", "#2ec4b6", "#ffb347"];
  bulbCols.forEach((c, i) => {
    const t = (i + 0.5) / bulbCols.length;
    const x = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 300 + t * t * 570;
    const y = (1 - t) * (1 - t) * 66 + 2 * (1 - t) * t * 116 + t * t * 66;
    const col = i === 6 && changed.has("glass-bulb") ? "#e23b3b" : c;
    line(ctx, x, y, x, y + 8, "rgba(70,50,30,0.8)", 2);
    glow(ctx, x, y + 15, 17, "rgba(255,220,140,0.4)");
    circle(ctx, x, y + 15, 7, col, "rgba(90,60,20,0.5)");
  });

  hangingPlanter(ctx, 112, 128, changed.has("glass-planter") ? "#9b6cf0" : "#ff7fab");
  hangingPlanter(ctx, 486, 128, "#ffb347");
  wallClock(ctx, 300, 96,
    changed.has("glass-clock") ? -0.5 : -2.2,
    changed.has("glass-clock") ? 2.6 : -1.57);

  // left shelves of herbs and cacti
  shelfUnit(ctx, 18, 196, 3);
  pottedHerb(ctx, 52, 240, 0.9, "#ff7fab");
  cactus(ctx, 104, 240, 0.82, true);
  pottedHerb(ctx, 152, 240, 0.85, null);
  pottedHerb(ctx, 48, 302, 0.95, "#ffd23f");
  pottedHerb(ctx, 102, 302, 0.8, "#c39bff");
  cactus(ctx, 152, 302, 0.72, false);
  crate(ctx, 30, 352, 56, "#e2574c", "#c4453c");
  pottedHerb(ctx, 128, 364, 1.0, "#ff9ecb");
  if (!changed.has("glass-snail")) {
    // snail on the crate rim
    ellipse(ctx, 96, 344, 13, 6, "#b8d97a");
    circle(ctx, 88, 336, 10, "#e8a13c", INK);
    ctx.beginPath();
    ctx.arc(88, 336, 5.6, 0, Math.PI * 2);
    ctx.strokeStyle = "#a86a1e";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    line(ctx, 106, 340, 112, 330, "#8fbf5a", 2.4);
    circle(ctx, 113, 329, 2.6, "#8fbf5a");
  }

  // right shelves
  shelfUnit(ctx, 414, 196, 3);
  pottedHerb(ctx, 448, 240, 0.9, "#ff9ecb");
  pottedHerb(ctx, 502, 240, 0.85, null);
  cactus(ctx, 552, 240, 0.8, true);
  cactus(ctx, 448, 302, 0.74, false);
  pottedHerb(ctx, 500, 302, 0.95, "#ffb347");
  pottedHerb(ctx, 552, 302, 0.82, "#7fc7e8");

  // giant monstera centre-left, sunflower centre-right
  for (const [x, y, r, rot] of [[228, 262, 30, -0.6], [258, 232, 34, -0.15], [292, 258, 30, 0.45], [246, 300, 26, -0.9], [284, 302, 26, 0.8]]) {
    ellipse(ctx, x, y, r, r * 0.62, "#2e8b57", rot);
    line(ctx, x - Math.cos(rot) * r * 0.8, y - Math.sin(rot) * r * 0.8, x + Math.cos(rot) * r * 0.8, y + Math.sin(rot) * r * 0.8, "rgba(190,240,200,0.7)", 2.4);
  }
  pot(ctx, 262, 336, 58, "#8a5a30");
  line(ctx, 356, 344, 356, 238, "#3f9e4d", 6);
  ellipse(ctx, 336, 300, 20, 8, "#57c785", -0.55);
  ellipse(ctx, 378, 276, 20, 8, "#3fae6a", 0.55);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, 356 + Math.cos(a) * 30, 214 + Math.sin(a) * 30, 15, 7, "#ffc93f", a);
  }
  circle(ctx, 356, 214, 23, "#8a5a24", INK);
  for (let i = 0; i < 9; i++) circle(ctx, 344 + (i % 3) * 12, 202 + Math.floor(i / 3) * 12, 2.6, "#5d3c14");
  pot(ctx, 356, 344, 46, "#c45a3c");

  // bench with a sleeping cat and a book
  roundRect(ctx, 404, 352, 150, 13, 5, "#8a5a30", INK);
  roundRect(ctx, 404, 322, 150, 11, 5, "#96662f", INK);
  line(ctx, 416, 365, 416, 398, "#6e4525", 7);
  line(ctx, 542, 365, 542, 398, "#6e4525", 7);
  line(ctx, 416, 333, 416, 352, "#6e4525", 6);
  line(ctx, 542, 333, 542, 352, "#6e4525", 6);
  cat(ctx, 452, 342, 1.15, "#e8a13c");
  roundRect(ctx, 502, 336, 34, 13, 3, "#7b6cf0", INK);
  roundRect(ctx, 506, 339, 26, 7, 2, "#fdf6e3");

  // lily pond, bottom left
  ellipse(ctx, 108, 416, 96, 30, "#5fb8c9");
  ellipse(ctx, 108, 412, 88, 25, "#7fcfe0");
  for (const [x, y, r] of [[52, 408, 17], [150, 424, 20], [96, 430, 14], [172, 404, 12]]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0.5, Math.PI * 2 - 0.5);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = "#3fae6a";
    ctx.fill();
  }
  flower(ctx, 150, 418, 9, "#ff9ecb", "#ffd23f");
  flower(ctx, 58, 402, 7, "#fdf3d8", "#ffd23f");
  if (!changed.has("glass-frog")) frog(ctx, 96, 406);

  // mushrooms by the path — a third cap appears in the changed panel
  const shroom = (x, y, s) => {
    roundRect(ctx, x - 5 * s, y - 14 * s, 10 * s, 15 * s, 4 * s, "#fdf3d8", INK);
    ctx.beginPath();
    ctx.arc(x, y - 13 * s, 15 * s, Math.PI, 0);
    ctx.fillStyle = "#e2574c";
    ctx.fill();
    circle(ctx, x - 6 * s, y - 19 * s, 2.8 * s, "#fdf3d8");
    circle(ctx, x + 5 * s, y - 23 * s, 2.4 * s, "#fdf3d8");
  };
  shroom(214, 438, 1);
  shroom(240, 444, 0.72);
  if (changed.has("glass-mushroom")) shroom(196, 446, 0.85);

  // front tulip bed — one tulip swaps colour
  ctx.fillStyle = "#4a7a3f";
  ctx.fillRect(288, 424, 312, 26);
  const tulipCols = ["#e2574c", "#ffd23f", "#ff7fab", "#e2574c", "#c39bff", "#ffd23f", "#ff7fab", "#e2574c"];
  tulipCols.forEach((c, i) => {
    const x = 312 + i * 38;
    const col = i === 3 && changed.has("glass-tulip") ? "#ffd23f" : c;
    line(ctx, x, 446, x, 424, "#3f9e4d", 3.4);
    ellipse(ctx, x - 8, 438, 9, 4, "#57c785", -0.6);
    poly(ctx, [[x - 8, 410], [x - 8, 424], [x, 430], [x + 8, 424], [x + 8, 410], [x + 3, 416], [x, 410], [x - 3, 416]], col, INK);
  });

  wateringCan(ctx, 492, 434, changed.has("glass-can") ? "#ff6b5e" : "#2a9d8f");

  butterfly(ctx, 206, 168, "#7b6cf0");
  if (!changed.has("glass-butterfly")) butterfly(ctx, 404, 158, "#ff9e5e");
  // bees
  for (const [x, y] of [[320, 150], [150, 210]]) {
    ellipse(ctx, x, y, 8, 6, "#ffd23f");
    line(ctx, x - 2, y - 5, x - 2, y + 5, "#3a2a4d", 3);
    line(ctx, x + 3, y - 5, x + 3, y + 5, "#3a2a4d", 3);
    ellipse(ctx, x - 1, y - 9, 7, 3.6, "rgba(255,255,255,0.8)", -0.4);
  }
  lantern(ctx, 36, 96, 11, "#ffb347");
  star(ctx, 556, 350, 7, "#ffd23f");
}
