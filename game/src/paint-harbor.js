// Scene 1 — Lantern Harbor at dusk: a sunset market dock with a
// lighthouse, three boats and two stalls. `changed` holds the ids of
// the differences this panel should show (empty for the original).

import {
  INK, circle, ellipse, roundRect, poly, line, glow, skyGradient,
  lantern, lanternString, bunting, crate, barrel, awning, cat, gull, cloud, pot, flower,
} from "./paint-kit.js";

function lighthouse(ctx, stripe) {
  poly(ctx, [[462, 252], [600, 252], [600, 196], [540, 178], [492, 206]], "#4a3560");
  poly(ctx, [[492, 206], [540, 178], [566, 206], [520, 226]], "#5d4474");
  // tapered tower with three painted bands
  const bands = ["#f6ead2", stripe, "#f6ead2", stripe, "#f6ead2"];
  for (let i = 0; i < bands.length; i++) {
    const y = 196 - i * 24;
    const wTop = 30 - i * 2.2;
    const wBot = 32 - i * 2.2;
    poly(ctx, [[524 - wBot / 2, y], [524 + wBot / 2, y], [524 + wTop / 2, y - 24], [524 - wTop / 2, y - 24]], bands[i], INK);
  }
  roundRect(ctx, 506, 66, 36, 14, 3, "#3a2a4d");
  roundRect(ctx, 512, 44, 24, 24, 3, "#ffe9a8", INK);
  glow(ctx, 524, 56, 44, "rgba(255,220,140,0.55)");
  poly(ctx, [[506, 46], [542, 46], [524, 28]], "#c4453c", INK);
  circle(ctx, 524, 26, 4, "#c4453c");
  roundRect(ctx, 518, 150, 12, 18, 5, "#3a2a4d");
  // keeper's cottage
  roundRect(ctx, 556, 214, 40, 34, 3, "#f2dfc0", INK);
  poly(ctx, [[550, 216], [602, 216], [576, 196]], "#8a4b5e", INK);
  roundRect(ctx, 570, 226, 12, 14, 2, "#ffd98a", INK);
}

function boat(ctx, x, y, s, hull, sail, flag) {
  line(ctx, x, y - 86 * s, x, y, "#5d3c1c", 4 * s);
  poly(ctx, [[x + 4 * s, y - 82 * s], [x + 4 * s, y - 8 * s], [x + 46 * s, y - 10 * s]], sail, INK);
  poly(ctx, [[x - 4 * s, y - 74 * s], [x - 4 * s, y - 8 * s], [x - 34 * s, y - 10 * s]], "#fdf6e3", INK);
  poly(ctx, [[x, y - 88 * s], [x + 20 * s, y - 82 * s], [x, y - 76 * s]], flag);
  poly(ctx, [[x - 48 * s, y], [x + 52 * s, y], [x + 38 * s, y + 20 * s], [x - 34 * s, y + 20 * s]], hull, INK);
  line(ctx, x - 44 * s, y + 7 * s, x + 48 * s, y + 7 * s, "rgba(255,240,210,0.75)", 3 * s);
  circle(ctx, x - 18 * s, y + 12 * s, 4.5 * s, "#ffe9a8", INK);
  circle(ctx, x + 6 * s, y + 12 * s, 4.5 * s, "#ffe9a8", INK);
  circle(ctx, x + 28 * s, y + 12 * s, 4.5 * s, "#ffe9a8", INK);
  ellipse(ctx, x, y + 27 * s, 46 * s, 5 * s, "rgba(255,190,120,0.35)");
}

function stall(ctx, x, y, w, awnA, awnB, goods) {
  line(ctx, x + 6, y + 96, x + 6, y, "#5d3c1c", 6);
  line(ctx, x + w - 6, y + 96, x + w - 6, y, "#5d3c1c", 6);
  roundRect(ctx, x - 4, y + 58, w + 8, 44, 4, "#7c4f28", INK);
  line(ctx, x, y + 74, x + w, y + 74, "rgba(50,30,10,0.55)", 2.5);
  line(ctx, x, y + 90, x + w, y + 90, "rgba(50,30,10,0.55)", 2.5);
  roundRect(ctx, x - 8, y + 50, w + 16, 12, 4, "#96662f", INK);
  goods(ctx, x, y);
  awning(ctx, x - 12, y - 26, w + 16, 30, awnA, awnB, 7);
}

function jarsAndBread(ctx, x, y) {
  const jarCols = ["#e2574c", "#f2a541", "#57a773", "#7b6cf0", "#e2574c"];
  jarCols.forEach((c, i) => {
    roundRect(ctx, x + 12 + i * 26, y + 26, 19, 26, 6, c, INK);
    roundRect(ctx, x + 15 + i * 26, y + 20, 13, 8, 3, "#5d3c1c");
    ellipse(ctx, x + 18 + i * 26, y + 36, 3.4, 7, "rgba(255,255,255,0.4)");
  });
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, x + 24 + i * 34, y + 12, 16, 8, "#e8b06a");
    line(ctx, x + 16 + i * 34, y + 8, x + 22 + i * 34, y + 13, "#b57a35", 2);
    line(ctx, x + 26 + i * 34, y + 7, x + 32 + i * 34, y + 12, "#b57a35", 2);
  }
}

function fishAndShells(ctx, x, y) {
  for (let i = 0; i < 3; i++) {
    const fx = x + 26 + i * 40;
    ellipse(ctx, fx, y + 34, 19, 9, i % 2 ? "#8fc7d9" : "#c9d6df");
    poly(ctx, [[fx + 16, y + 34], [fx + 28, y + 25], [fx + 28, y + 43]], i % 2 ? "#6fa8bd" : "#a9bfcc");
    circle(ctx, fx - 11, y + 31, 2.6, "#22304a");
    ctx.beginPath();
    ctx.arc(fx - 2, y + 34, 8, -1.1, 1.1);
    ctx.strokeStyle = "rgba(40,70,90,0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const sx = x + 18 + i * 30;
    ctx.beginPath();
    ctx.arc(sx, y + 14, 10, Math.PI, 0);
    ctx.fillStyle = ["#f4c6c6", "#f9e2ae", "#d9c7f0", "#f4c6c6"][i];
    ctx.fill();
    line(ctx, sx, y + 14, sx - 7, y + 6, "rgba(150,90,90,0.6)", 1.8);
    line(ctx, sx, y + 14, sx + 7, y + 6, "rgba(150,90,90,0.6)", 1.8);
  }
}

export function drawHarbor(ctx, changed) {
  skyGradient(ctx, [[0, "#3b2a6e"], [0.34, "#8a4b7d"], [0.58, "#e96a5e"], [0.78, "#ffb36b"], [1, "#ffd98a"]], 262);
  // low sun with a halo, left of the lighthouse
  glow(ctx, 118, 196, 96, "rgba(255,190,100,0.6)");
  circle(ctx, 118, 196, 40, "#ffe3a1");
  circle(ctx, 118, 196, 40, null, "rgba(255,160,90,0.6)");
  cloud(ctx, 92, 62, 1, "rgba(255,205,190,0.85)");
  cloud(ctx, 300, 44, 0.8, "rgba(255,190,200,0.7)");
  cloud(ctx, 428, 84, 0.66, "rgba(255,205,190,0.65)");
  cloud(ctx, 196, 118, 0.55, "rgba(255,180,170,0.55)");
  gull(ctx, 238, 96, 1);
  gull(ctx, 276, 74, 0.8);
  gull(ctx, 392, 128, 0.9);
  if (!changed.has("harbor-gull")) gull(ctx, 132, 122, 1.05);
  // far headland
  poly(ctx, [[0, 252], [0, 214], [90, 196], [190, 220], [300, 238], [420, 252]], "#5d4474");
  poly(ctx, [[0, 252], [0, 232], [120, 220], [260, 240], [380, 252]], "#4a3560");
  // tiny lit cottages along the far headland
  for (const [hx, hy] of [[36, 222], [78, 214], [150, 222], [228, 232], [306, 240]]) {
    roundRect(ctx, hx, hy, 20, 14, 2, "#3a2a52");
    poly(ctx, [[hx - 3, hy + 1], [hx + 23, hy + 1], [hx + 10, hy - 9]], "#2c1f42");
    roundRect(ctx, hx + 4, hy + 4, 5, 6, 1, "#ffd98a");
    roundRect(ctx, hx + 12, hy + 4, 5, 6, 1, "#ffbe78");
  }
  lighthouse(ctx, changed.has("harbor-lighthouse") ? "#2a9d8f" : "#d94f3d");

  // sea
  const sea = ctx.createLinearGradient(0, 250, 0, 352);
  sea.addColorStop(0, "#e98a6b");
  sea.addColorStop(0.25, "#7a6aa8");
  sea.addColorStop(1, "#2e5f7a");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 250, 600, 104);
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 9; i++) {
      const wx = 26 + i * 66 + (row % 2) * 30;
      const wy = 264 + row * 18;
      ctx.beginPath();
      ctx.arc(wx, wy, 13, Math.PI * 1.12, Math.PI * 1.88);
      ctx.strokeStyle = row < 2 ? "rgba(255,214,160,0.75)" : "rgba(190,230,240,0.55)";
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  }
  // sun glitter path
  for (let i = 0; i < 14; i++) {
    const gy = 256 + i * 7;
    const gw = 16 + (i % 4) * 9;
    roundRect(ctx, 118 - gw / 2 + ((i * 37) % 23) - 11, gy, gw, 3.4, 2, "rgba(255,220,150,0.8)");
  }

  boat(ctx, 168, 292, 0.62, "#7c4f9e", "#fdf6e3", "#2ec4b6");
  boat(ctx, 316, 300, 0.92, "#b5462f", changed.has("harbor-sail") ? "#ff8c69" : "#fdf3d8", "#ffd23f");
  boat(ctx, 438, 318, 0.55, "#2a7d8f", "#fdf6e3", "#ff6b5e");

  // dock
  const dock = ctx.createLinearGradient(0, 348, 0, 450);
  dock.addColorStop(0, "#9a6a3e");
  dock.addColorStop(1, "#6e4525");
  ctx.fillStyle = dock;
  ctx.fillRect(0, 348, 600, 102);
  for (let i = 0; i < 7; i++) line(ctx, 0, 362 + i * 14, 600, 362 + i * 14, "rgba(60,35,12,0.5)", 2);
  for (let i = 0; i < 10; i++) line(ctx, 34 + i * 62, 348, 14 + i * 66, 450, "rgba(60,35,12,0.4)", 2);
  roundRect(ctx, 0, 344, 600, 9, 2, "#7c5228");
  for (const px of [46, 206, 386, 556]) {
    roundRect(ctx, px, 330, 13, 44, 4, "#5d3c1c", INK);
    ellipse(ctx, px + 6.5, 331, 7, 3.4, "#8a5f33");
  }
  // rope swags between posts
  for (const [rx1, rx2] of [[52, 212], [212, 392], [392, 562]]) {
    ctx.beginPath();
    ctx.moveTo(rx1, 340);
    ctx.quadraticCurveTo((rx1 + rx2) / 2, 366, rx2, 340);
    ctx.strokeStyle = "#d9b77c";
    ctx.lineWidth = 3.4;
    ctx.stroke();
  }

  stall(ctx, 22, 258, 150, "#d94f3d", "#fdf3d8", jarsAndBread);
  stall(ctx, 436, 272, 142, "#2a9d8f", "#fdf3d8", fishAndShells);
  lantern(ctx, 40, 316, 12, "#ffb347");
  lantern(ctx, 556, 330, 12, "#ff8c69");

  lanternString(ctx, 14, 54, 356, 40, 17,
    ["#ff8c69", "#ffd23f", "#2ec4b6", changed.has("harbor-lantern") ? "#7b6cf0" : "#ff6b5e", "#ffb347", "#57c785"], 13);
  bunting(ctx, 372, 34, 592, 58, 14, ["#ff6b5e", "#ffd23f", "#2ec4b6", "#ff9ecb"]);

  // foreground clutter: crates, barrels, anchor, rope coil, flower pots
  crate(ctx, 214, 398, 62, changed.has("harbor-fruit") ? "#f28c28" : "#d94f3d",
    changed.has("harbor-fruit") ? "#e07b1f" : "#b83a30");
  crate(ctx, 282, 410, 52, "#8bc34a", "#6da544");
  barrel(ctx, 352, 384, 36, 50);
  barrel(ctx, 390, 396, 32, 42);
  barrel(ctx, 66, 392, 40, 50);
  if (!changed.has("harbor-cat")) cat(ctx, 88, 384, 1.05);
  // anchor leaning on the crates
  ctx.strokeStyle = "#3c4658";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(330, 372); ctx.lineTo(330, 424); ctx.stroke();
  ctx.beginPath(); ctx.arc(330, 366, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(330, 404, 24, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  line(ctx, 312, 384, 348, 384, "#3c4658", 6);
  // rope coil
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(472, 430 - i * 5, 26 - i * 5, 8 - i, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#d9b77c";
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  pot(ctx, 196, 428, 30);
  flower(ctx, 188, 408, 8, "#ff9ecb");
  flower(ctx, 204, 402, 7, "#ffd23f");
  leafyPlantSmall(ctx, 196, 420);
  // signpost with a fish board — the arrow flips in the changed panel
  line(ctx, 528, 356, 528, 438, "#5d3c1c", 7);
  const flip = changed.has("harbor-sign") ? -1 : 1;
  ctx.save();
  ctx.translate(528, 368);
  ctx.scale(flip, 1);
  roundRect(ctx, -8, -13, 58, 26, 6, "#2a7d8f", INK);
  poly(ctx, [[50, -13], [66, 0], [50, 13]], "#2a7d8f", INK);
  ellipse(ctx, 16, 0, 15, 7.5, "#fdf3d8");
  poly(ctx, [[29, 0], [40, -7], [40, 7]], "#fdf3d8");
  circle(ctx, 8, -2, 2.4, "#22304a");
  ctx.restore();
  roundRect(ctx, 500, 388, 56, 20, 5, "#8a5a30", INK);
  ctx.fillStyle = "#fdf3d8";
  ctx.font = "bold 12px Trebuchet MS, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PIER 3", 528, 402);
}

function leafyPlantSmall(ctx, x, y) {
  for (const [dx, dy, r] of [[-12, -6, -0.7], [0, -12, 0], [12, -6, 0.7]]) {
    ellipse(ctx, x + dx, y + dy, 11, 4.6, "#3fae6a", r);
  }
}
