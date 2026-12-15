// Scene 3 — Lantern Night Market: rooftops, two lantern strings,
// food stalls, a festival drum and a kite over the street. Eleven
// differences, the sneakiest of the three scenes.

import {
  INK, circle, ellipse, roundRect, poly, line, glow, skyGradient,
  lantern, lanternString, bunting, crate, barrel, awning, cat, cloud, star, flower,
} from "./paint-kit.js";

function rooftop(ctx, x, y, w, h, wall, roof) {
  roundRect(ctx, x, y, w, h, 3, wall);
  poly(ctx, [[x - 12, y + 4], [x + w + 12, y + 4], [x + w - 16, y - 34], [x + 16, y - 34]], roof, INK);
  line(ctx, x + 8, y - 30, x + w - 8, y - 30, "rgba(255,220,170,0.5)", 4);
  for (let i = 0; i < Math.floor(w / 22); i++) {
    line(ctx, x + 6 + i * 22, y + 2, x + 14 + i * 22, y - 30, "rgba(0,0,0,0.28)", 2.4);
  }
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < Math.floor(w / 44); i++) {
      const wx = x + 14 + i * 44;
      const wy = y + 18 + r * 42;
      if (wy + 26 > y + h) continue;
      roundRect(ctx, wx, wy, 24, 28, 3, "#ffd98a", INK);
      line(ctx, wx + 12, wy, wx + 12, wy + 28, "#8a5a30", 2.4);
      line(ctx, wx, wy + 14, wx + 24, wy + 14, "#8a5a30", 2.4);
      glow(ctx, wx + 12, wy + 14, 22, "rgba(255,205,110,0.3)");
    }
  }
}

function person(ctx, x, y, s, robe, hat) {
  poly(ctx, [[x - 17 * s, y], [x + 17 * s, y], [x + 11 * s, y - 52 * s], [x - 11 * s, y - 52 * s]], robe, INK);
  line(ctx, x - 11 * s, y - 52 * s, x + 11 * s, y - 52 * s, "rgba(255,240,210,0.8)", 3 * s);
  circle(ctx, x, y - 64 * s, 12 * s, "#f2c49b", INK);
  ellipse(ctx, x, y - 74 * s, 19 * s, 6 * s, hat, 0);
  poly(ctx, [[x - 11 * s, y - 74 * s], [x + 11 * s, y - 74 * s], [x, y - 92 * s]], hat, INK);
  circle(ctx, x - 4 * s, y - 64 * s, 1.8 * s, "#3a2a4d");
  circle(ctx, x + 4 * s, y - 64 * s, 1.8 * s, "#3a2a4d");
  ctx.beginPath();
  ctx.arc(x, y - 58 * s, 5 * s, 0.3, Math.PI - 0.3);
  ctx.strokeStyle = "#8a4b3a";
  ctx.lineWidth = 2 * s;
  ctx.stroke();
  // a skewer of festival dumplings in one hand
  line(ctx, x + 16 * s, y - 34 * s, x + 26 * s, y - 58 * s, "#d9b77c", 2.6 * s);
  circle(ctx, x + 21 * s, y - 46 * s, 6 * s, "#f6ead2", INK);
  circle(ctx, x + 25 * s, y - 56 * s, 6 * s, "#ffb36b", INK);
}

function maskOnPole(ctx, x, y, color) {
  line(ctx, x, y + 66, x, y - 8, "#5d3c1c", 5);
  ellipse(ctx, x, y, 24, 30, color, 0);
  ellipse(ctx, x, y, 24, 30, "rgba(0,0,0,0)", 0);
  ctx.beginPath();
  ctx.ellipse(x, y, 24, 30, 0, 0, Math.PI * 2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // horns and brow swirls
  poly(ctx, [[x - 18, y - 22], [x - 30, y - 42], [x - 6, y - 30]], "#ffd23f", INK);
  poly(ctx, [[x + 18, y - 22], [x + 30, y - 42], [x + 6, y - 30]], "#ffd23f", INK);
  ellipse(ctx, x - 10, y - 6, 6.4, 4.4, "#ffffff");
  ellipse(ctx, x + 10, y - 6, 6.4, 4.4, "#ffffff");
  circle(ctx, x - 10, y - 6, 2.6, "#22304a");
  circle(ctx, x + 10, y - 6, 2.6, "#22304a");
  ctx.beginPath();
  ctx.arc(x - 11, y - 16, 7, Math.PI * 1.05, Math.PI * 1.95);
  ctx.arc(x + 11, y - 16, 7, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = "#fdf3d8";
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ellipse(ctx, x, y + 6, 5, 7, "#fdf3d8");
  ctx.beginPath();
  ctx.arc(x, y + 14, 11, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = "#fdf3d8";
  ctx.lineWidth = 3.4;
  ctx.stroke();
  for (const dx of [-7, 0, 7]) poly(ctx, [[x + dx - 3, y + 20], [x + dx + 3, y + 20], [x + dx, y + 27]], "#ffffff");
}

function festivalDrum(ctx, x, y, symbol) {
  // stand
  line(ctx, x - 34, y + 52, x - 14, y + 8, "#5d3c1c", 7);
  line(ctx, x + 34, y + 52, x + 14, y + 8, "#5d3c1c", 7);
  line(ctx, x - 26, y + 34, x + 26, y + 34, "#5d3c1c", 5);
  ellipse(ctx, x, y, 46, 46, "#c4453c", 0);
  ctx.beginPath();
  ctx.arc(x, y, 46, 0, Math.PI * 2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, x, y, 37, "#fdf3d8", "#8a5a30");
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 41.5, y + Math.sin(a) * 41.5, 3.2, "#ffd23f", INK);
  }
  if (symbol === "star") star(ctx, x, y, 19, "#c4453c");
  else {
    circle(ctx, x, y, 15, "#c4453c");
    circle(ctx, x, y, 7, "#fdf3d8");
  }
  // drumsticks resting on top
  line(ctx, x - 30, y - 40, x - 6, y - 56, "#d9b77c", 5);
  circle(ctx, x - 4, y - 57, 6, "#e2574c", INK);
  line(ctx, x + 32, y - 38, x + 12, y - 56, "#d9b77c", 5);
  circle(ctx, x + 10, y - 57, 6, "#e2574c", INK);
}

function foodCart(ctx, changed) {
  const x = 408;
  const y = 300;
  roundRect(ctx, x, y + 40, 168, 62, 8, "#7c4f9e", INK);
  roundRect(ctx, x, y + 40, 168, 16, 8, "#9668c4");
  circle(ctx, x + 34, y + 112, 17, "#3a2a4d", INK);
  circle(ctx, x + 34, y + 112, 7, "#d9b77c");
  circle(ctx, x + 134, y + 112, 17, "#3a2a4d", INK);
  circle(ctx, x + 134, y + 112, 7, "#d9b77c");
  line(ctx, x + 10, y + 40, x + 10, y - 26, "#5d3c1c", 6);
  line(ctx, x + 158, y + 40, x + 158, y - 26, "#5d3c1c", 6);
  awning(ctx, x - 8, y - 54, 176, 32, "#ff6b5e", "#fdf3d8", 8);
  // big steaming pot
  ellipse(ctx, x + 52, y + 38, 40, 12, "#4a4a5e");
  roundRect(ctx, x + 14, y + 6, 76, 34, 10, "#6b6b82", INK);
  ellipse(ctx, x + 52, y + 8, 38, 11, "#f7d9a0");
  ellipse(ctx, x + 40, y + 6, 12, 5, "#f2b879");
  ellipse(ctx, x + 64, y + 10, 11, 4.6, "#e8a13c");
  for (const dx of [-18, 2, 20]) {
    ctx.beginPath();
    ctx.moveTo(x + 52 + dx, y - 6);
    ctx.bezierCurveTo(x + 44 + dx, y - 20, x + 62 + dx, y - 28, x + 52 + dx, y - 44);
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 4.4;
    ctx.lineCap = "round";
    ctx.stroke();
  }
  // noodle bowl with (or without) its egg
  ctx.beginPath();
  ctx.arc(x + 126, y + 22, 30, 0.15, Math.PI - 0.15);
  ctx.closePath();
  ctx.fillStyle = "#2a7d8f";
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ellipse(ctx, x + 126, y + 22, 30, 8, "#f7d9a0");
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 112 + i * 13, y + 21, 6, Math.PI, 0);
    ctx.strokeStyle = "#e8b06a";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  if (!changed.has("market-egg")) {
    ellipse(ctx, x + 140, y + 18, 9, 6.4, "#ffffff", -0.3);
    circle(ctx, x + 140, y + 18, 3.8, "#ffb347");
  }
  flower(ctx, x + 108, y + 20, 5.4, "#57c785", "#2e8b57");
  line(ctx, x + 132, y + 12, x + 156, y - 16, "#8a5a30", 3.4);
  line(ctx, x + 140, y + 14, x + 166, y - 10, "#8a5a30", 3.4);
  lantern(ctx, x + 16, y - 2, 11, "#ffd23f");
  lantern(ctx, x + 156, y - 2, 11, "#ff8c69");
}

export function drawNightMarket(ctx, changed) {
  skyGradient(ctx, [[0, "#141038"], [0.4, "#2a1e5e"], [0.72, "#4a2a6e"], [1, "#6e3560"]], 300);
  const starPts = [[40, 40], [96, 78], [170, 30], [238, 62], [310, 26], [372, 74], [430, 34], [566, 120], [52, 128], [206, 104], [452, 104], [340, 118]];
  starPts.forEach(([x, y], i) => star(ctx, x, y, i % 3 === 0 ? 6 : 4, i % 2 ? "#ffeec2" : "#c9d6ff"));
  // moon: crescent in the original, full in the changed panel
  glow(ctx, 522, 62, 58, "rgba(255,240,190,0.5)");
  circle(ctx, 522, 62, 27, "#fdf3cf");
  if (!changed.has("market-moon")) circle(ctx, 510, 54, 23, "#241a52");
  else {
    circle(ctx, 514, 54, 5, "rgba(210,190,150,0.8)");
    circle(ctx, 532, 72, 4, "rgba(210,190,150,0.8)");
    circle(ctx, 524, 62, 3, "rgba(210,190,150,0.8)");
  }
  cloud(ctx, 120, 150, 0.8, "rgba(70,52,120,0.85)");
  cloud(ctx, 420, 140, 0.66, "rgba(70,52,120,0.8)");

  // kite with a ribbon tail
  if (!changed.has("market-kite")) {
    poly(ctx, [[140, 58], [168, 92], [140, 132], [112, 92]], "#ff6b5e", INK);
    poly(ctx, [[140, 58], [168, 92], [140, 92]], "#ffb347");
    poly(ctx, [[140, 92], [140, 132], [112, 92]], "#2ec4b6");
    circle(ctx, 140, 92, 5, "#fdf3d8", INK);
    ctx.beginPath();
    ctx.moveTo(140, 132);
    ctx.bezierCurveTo(120, 158, 162, 176, 138, 204);
    ctx.strokeStyle = "rgba(255,240,210,0.85)";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    for (const [x, y, c] of [[132, 152, "#ffd23f"], [146, 176, "#ff9ecb"], [138, 198, "#2ec4b6"]]) {
      poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 11]], c);
    }
  }

  rooftop(ctx, -16, 196, 190, 150, "#4a3560", "#7c3f58");
  rooftop(ctx, 196, 216, 200, 130, "#3d2c56", "#6e3560");
  rooftop(ctx, 420, 190, 196, 156, "#4a3560", "#7c3f58");
  if (!changed.has("market-cat")) cat(ctx, 478, 158, 1.05, "#1d1436");

  // goldfish windsock on a pole
  line(ctx, 252, 238, 252, 150, "#5d3c1c", 5);
  const fishCol = changed.has("market-fish") ? "#2ec4b6" : "#ff8c42";
  ellipse(ctx, 282, 142, 30, 17, fishCol, 0.12);
  poly(ctx, [[308, 142], [338, 122], [334, 142], [338, 164]], fishCol, INK);
  circle(ctx, 262, 136, 5.4, "#ffffff");
  circle(ctx, 262, 136, 2.8, "#22304a");
  ctx.beginPath();
  ctx.arc(282, 142, 13, -1.1, 1.1);
  ctx.strokeStyle = "rgba(120,50,10,0.6)";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ellipse(ctx, 288, 126, 12, 6, fishCol, -0.5);

  lanternString(ctx, 6, 96, 594, 84, 26,
    ["#ff6b5e", "#ffd23f", "#2ec4b6", "#ff9ecb", changed.has("market-lantern") ? "#57c785" : "#ffb347", "#ff8c69", "#c39bff", "#ffd23f"], 14);
  lanternString(ctx, 30, 196, 330, 182, 20,
    ["#ffd23f", "#ff8c69", "#2ec4b6", "#ff6b5e", "#ffb347"], 12);
  bunting(ctx, 356, 206, 592, 196, 16, ["#ff6b5e", "#ffd23f", "#2ec4b6", "#ff9ecb"]);

  // street
  const street = ctx.createLinearGradient(0, 340, 0, 450);
  street.addColorStop(0, "#5e4470");
  street.addColorStop(1, "#3d2c56");
  ctx.fillStyle = street;
  ctx.fillRect(0, 340, 600, 110);
  for (let i = 0; i < 6; i++) {
    ellipse(ctx, 70 + i * 94, 392 + (i % 2) * 26, 38, 9, "rgba(255,220,170,0.13)");
  }
  for (let i = 0; i < 9; i++) line(ctx, 16 + i * 72, 340, -8 + i * 78, 450, "rgba(20,12,44,0.45)", 2.4);
  line(ctx, 0, 372, 600, 372, "rgba(20,12,44,0.4)", 2.4);
  line(ctx, 0, 412, 600, 412, "rgba(20,12,44,0.4)", 2.4);

  // left stall: masks, fans and paper umbrellas
  line(ctx, 30, 392, 30, 292, "#5d3c1c", 6);
  line(ctx, 176, 392, 176, 292, "#5d3c1c", 6);
  roundRect(ctx, 20, 356, 166, 42, 5, "#6e4525", INK);
  roundRect(ctx, 14, 348, 178, 12, 4, "#96662f", INK);
  awning(ctx, 12, 262, 182, 32, "#7b6cf0", "#fdf3d8", 8);
  maskOnPole(ctx, 66, 322, changed.has("market-mask") ? "#2a9d8f" : "#d94f3d");
  maskOnPole(ctx, 122, 330, "#f2a541");
  // paper fans on the counter
  for (const [x, c] of [[150, "#ff9ecb"], [168, "#2ec4b6"]]) {
    ctx.beginPath();
    ctx.arc(x, 348, 17, Math.PI * 1.08, Math.PI * 1.92);
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 4; i++) line(ctx, x, 348, x - 13 + i * 9, 334, "rgba(60,30,60,0.55)", 1.8);
  }
  lantern(ctx, 34, 306, 11, "#ff9ecb");

  foodCart(ctx, changed);

  // vertical banner by the cart — its gold dots change count
  line(ctx, 566, 226, 566, 356, "#5d3c1c", 6);
  roundRect(ctx, 546, 232, 40, 104, 6, "#c4453c", INK);
  roundRect(ctx, 546, 232, 40, 12, 6, "#ffd23f");
  const dots = changed.has("market-banner") ? 2 : 3;
  for (let i = 0; i < dots; i++) {
    circle(ctx, 566, 268 + i * 30, 9, "#fdf3d8");
    star(ctx, 566, 268 + i * 30, 5.4, "#c4453c");
  }

  festivalDrum(ctx, 238, 386, changed.has("market-drum") ? "star" : "rings");

  // stack of bowls beside the drum — one more bowl in the changed panel
  const bowls = changed.has("market-bowls") ? 4 : 3;
  for (let i = 0; i < bowls; i++) {
    const by = 434 - i * 13;
    ctx.beginPath();
    ctx.arc(330, by, 24, 0.12, Math.PI - 0.12);
    ctx.closePath();
    ctx.fillStyle = ["#2a7d8f", "#e2574c", "#f2a541", "#57a773"][i];
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ellipse(ctx, 330, by, 24, 5.4, "#fdf3d8");
  }

  // firefly jar on a crate
  crate(ctx, 84, 414, 54, "#f2a541", "#e08a2e");
  roundRect(ctx, 98, 366, 30, 40, 9, "rgba(210,240,255,0.35)", "rgba(240,250,255,0.9)");
  roundRect(ctx, 102, 358, 22, 10, 4, "#8a5a30", INK);
  if (!changed.has("market-fireflies")) {
    for (const [x, y] of [[106, 380], [118, 392], [110, 398], [120, 376]]) {
      glow(ctx, x, y, 10, "rgba(255,240,150,0.65)");
      circle(ctx, x, y, 2.8, "#fff3a1");
    }
  }

  person(ctx, 372, 446, 0.95, "#2a7d8f", "#f2d492");
  person(ctx, 306, 452, 0.8, "#c45a7d", "#fdf3d8");
  barrel(ctx, 196, 404, 32, 42);
  lantern(ctx, 586, 404, 13, "#ffd23f");
  line(ctx, 586, 356, 586, 388, "#5d3c1c", 5);
}
