// Lantern Harbor — a spot-the-difference hunt across three scenes.
// This file owns the game state and flow: timer, combo scoring, hints,
// the blink-compare meter, overlays and input. Painting lives in the
// paint-*.js files, markers in markers.js, sound in audio.js.

import { SCENES } from "./scenes.js";
import {
  drawFoundRing, makeSparkles, drawSparkles, drawHintRing,
  drawWrongCross, drawCrosshair, drawBlinkVeil,
} from "./markers.js";
import {
  playFind, playWrong, playHint, playTick, playClick, playWin, playLose,
  startAmbient, toggleSound, wakeAudio, soundOn,
} from "./audio.js";

const $ = (id) => document.getElementById(id);
const leftCtx = $("canvas-left").getContext("2d");
const rightCtx = $("canvas-right").getContext("2d");
const params = new URLSearchParams(location.search);
const staged = params.has("shot");

const state = {
  mode: "menu", // menu | playing | paused | won | lost | final
  level: 0,
  found: new Map(), // diff id -> found-at timestamp
  score: 0,
  levelScoreStart: 0,
  combo: 0,
  lastFindAt: -Infinity,
  mistakes: 0,
  hintsLeft: 3,
  hintReadyAt: 0,
  hintTarget: null,
  hintStartedAt: 0,
  timeLeft: SCENES[0].seconds,
  blinkMeter: 3.5,
  blinking: false,
  sparkles: [],
  wrongMarks: [],
  cursor: { x: 300, y: 225, visible: false },
  lastTickSecond: -1,
  frozen: false,
};

const scene = () => SCENES[state.level];
const remaining = () => scene().differences.filter((d) => !state.found.has(d.id));
const comboMultiplier = () => 1 + Math.min(state.combo, 4);

function toast(text, ms = 1900) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), ms);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function updateHud() {
  const total = scene().differences.length;
  const left = total - state.found.size;
  $("scene-name").textContent = scene().subtitle;
  $("remain-count").textContent = left;
  $("remain-total").textContent = ` / ${total}`;
  $("remain-pips").innerHTML = scene().differences
    .map((d) => `<i class="${state.found.has(d.id) ? "found" : ""}"></i>`).join("");
  $("time-text").textContent = formatTime(state.timeLeft);
  const bar = $("time-bar");
  bar.style.width = `${Math.max(0, (state.timeLeft / scene().seconds) * 100)}%`;
  bar.classList.toggle("low", state.timeLeft <= 30);
  $("score-text").textContent = state.score.toLocaleString("en-US");
  $("combo-text").textContent = state.combo > 0
    ? `combo ×${comboMultiplier()} streak`
    : "combo ×1";
  $("blink-bar").style.width = `${(state.blinkMeter / 3.5) * 100}%`;
  $("blink-text").textContent = state.blinking ? "blinking!" : state.blinkMeter > 0.4 ? "hold B" : "recharging";
  $("hint-count").textContent = state.hintsLeft;
  const cooldown = Math.ceil((state.hintReadyAt - performance.now()) / 1000);
  $("hint-btn").disabled = state.mode !== "playing" || state.hintsLeft <= 0 || cooldown > 0;
  $("hint-btn").firstChild.textContent = cooldown > 0 ? `Hint ${cooldown}s ` : "Hint ";
  $("found-line").textContent =
    `Found ${state.found.size} of ${total} — ${left} still hiding`;
  $("level-line").textContent = `Scene ${state.level + 1} of ${SCENES.length}: ${scene().title}`;
  $("sound-btn").firstChild.textContent = soundOn ? "Sound on " : "Muted ";
}

function showOverlay({ kicker, title, body, cards = false, actions = [] }) {
  $("overlay-kicker").textContent = kicker;
  $("overlay-title").textContent = title;
  $("overlay-body").innerHTML = body;
  const cardBox = $("scene-cards");
  cardBox.innerHTML = "";
  if (cards) {
    SCENES.forEach((s, i) => {
      const card = document.createElement("button");
      card.className = "scene-card";
      card.innerHTML = `<h3>${i + 1}. ${s.title}</h3><p>${s.blurb}</p>` +
        `<p class="card-meta">${s.differences.length} differences · ${formatTime(s.seconds)}</p>`;
      card.addEventListener("click", () => { wakeAudio(); playClick(); startLevel(i, true); });
      cardBox.appendChild(card);
    });
  }
  const actionBox = $("overlay-actions");
  actionBox.innerHTML = "";
  for (const action of actions) {
    const btn = document.createElement("button");
    btn.textContent = action.label;
    if (action.primary) btn.className = "primary";
    btn.addEventListener("click", () => { wakeAudio(); playClick(); action.run(); });
    actionBox.appendChild(btn);
  }
  $("overlay").hidden = false;
}

function hideOverlay() {
  $("overlay").hidden = true;
}

function showMenu() {
  state.mode = "menu";
  showOverlay({
    kicker: "A spot-the-difference hunt",
    title: "Lantern Harbor",
    body: "Two pictures, a handful of quiet changes. Click a difference in <b>either</b> picture " +
      "before the lanterns burn down. Fast finds build your combo, wrong clicks cost 5 seconds, " +
      "and holding <b>B</b> blink-compares the pair while your meter lasts.",
    cards: true,
    actions: [{ label: "Start scene 1", primary: true, run: () => startLevel(0, true) }],
  });
  updateHud();
}

function startLevel(level, resetScore) {
  state.level = level;
  if (resetScore) state.score = 0;
  state.levelScoreStart = state.score;
  state.found = new Map();
  state.combo = 0;
  state.lastFindAt = -Infinity;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintReadyAt = 0;
  state.hintTarget = null;
  state.timeLeft = scene().seconds;
  state.blinkMeter = 3.5;
  state.blinking = false;
  state.sparkles = [];
  state.wrongMarks = [];
  state.lastTickSecond = -1;
  state.mode = "playing";
  hideOverlay();
  toast(`${scene().title} — find ${scene().differences.length} differences!`, 2200);
  updateHud();
}

function finishLevel(won) {
  const total = scene().differences.length;
  if (won) {
    const timeBonus = Math.round(state.timeLeft) * 10;
    const hintBonus = state.hintsLeft * 150;
    state.score += timeBonus + hintBonus;
    const stars = state.mistakes === 0 && state.hintsLeft === 3 ? "★★★"
      : state.mistakes <= 3 ? "★★☆" : "★☆☆";
    playWin();
    const isLast = state.level === SCENES.length - 1;
    state.mode = isLast ? "final" : "won";
    showOverlay({
      kicker: isLast ? "Every lantern found" : "Scene complete",
      title: isLast ? `You cleared the festival! ${stars}` : `${scene().title} cleared! ${stars}`,
      body: `All ${total} differences found with ${formatTime(state.timeLeft)} to spare.<br>` +
        `Time bonus <b>+${timeBonus}</b> · unused hints <b>+${hintBonus}</b> · ` +
        `mistakes <b>${state.mistakes}</b><br>Score so far: <b>${state.score.toLocaleString("en-US")}</b>`,
      actions: isLast
        ? [{ label: "Play again from scene 1", primary: true, run: () => startLevel(0, true) },
           { label: "Choose a scene", run: showMenu }]
        : [{ label: `Next: ${SCENES[state.level + 1].title}`, primary: true, run: () => startLevel(state.level + 1, false) },
           { label: "Replay this scene", run: () => { state.score = state.levelScoreStart; startLevel(state.level, false); } }],
    });
  } else {
    state.mode = "lost";
    playLose();
    const left = remaining();
    showOverlay({
      kicker: "The lanterns burned down",
      title: "Out of time",
      body: `You found ${state.found.size} of ${total}. Still hiding: ` +
        left.map((d) => d.label.toLowerCase()).join("; ") + ".",
      actions: [
        { label: "Try this scene again", primary: true, run: () => { state.score = state.levelScoreStart; startLevel(state.level, false); } },
        { label: "Choose a scene", run: showMenu },
      ],
    });
  }
  updateHud();
}

function guessAt(x, y, frameEl) {
  if (state.mode !== "playing") return;
  wakeAudio();
  startAmbient();
  const now = performance.now();
  const hit = remaining().find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.combo = now - state.lastFindAt < 12000 ? state.combo + 1 : 0;
    state.lastFindAt = now;
    const gained = 100 * comboMultiplier();
    state.score += gained;
    state.found.set(hit.id, now);
    state.sparkles.push(...makeSparkles(hit.x, hit.y));
    state.blinkMeter = Math.min(3.5, state.blinkMeter + 0.8);
    if (state.hintTarget && state.hintTarget.id === hit.id) state.hintTarget = null;
    playFind(state.combo);
    const left = remaining().length;
    toast(left > 0
      ? `Found! +${gained} — ${hit.label}. ${left} still hiding.`
      : `Found! +${gained} — ${hit.label}.`, 2100);
    if (left === 0) finishLevel(true);
  } else {
    const already = scene().differences.some(
      (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) {
      toast("Already found that one — keep hunting!", 1300);
      return;
    }
    state.mistakes++;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 50);
    state.wrongMarks.push({ x, y, born: now });
    playWrong();
    toast("Not a difference — minus 5 seconds!", 1400);
    if (frameEl) {
      frameEl.classList.remove("shake");
      void frameEl.offsetWidth;
      frameEl.classList.add("shake");
    }
    if (state.timeLeft <= 0) finishLevel(false);
  }
  updateHud();
}

function useHint() {
  const now = performance.now();
  if (state.mode !== "playing" || state.hintsLeft <= 0 || now < state.hintReadyAt) return;
  const left = remaining();
  if (!left.length) return;
  wakeAudio();
  state.hintsLeft--;
  state.hintReadyAt = now + 15000;
  state.score = Math.max(0, state.score - 100);
  state.hintTarget = left[Math.floor(Math.random() * left.length)];
  state.hintStartedAt = now;
  playHint();
  toast("The red ring is closing on one of them… (−100)", 1800);
  updateHud();
}

function togglePause() {
  if (state.mode === "playing") {
    state.mode = "paused";
    showOverlay({
      kicker: "Paused",
      title: "Lanterns held",
      body: `${scene().title}: ${remaining().length} differences still hiding, ` +
        `${formatTime(state.timeLeft)} on the clock.`,
      actions: [
        { label: "Keep hunting", primary: true, run: () => { state.mode = "playing"; hideOverlay(); } },
        { label: "Restart scene", run: () => { state.score = state.levelScoreStart; startLevel(state.level, false); } },
        { label: "Choose a scene", run: showMenu },
      ],
    });
  } else if (state.mode === "paused") {
    state.mode = "playing";
    hideOverlay();
  }
  updateHud();
}

// ---------- rendering ----------
function drawPanel(ctx, changedIds, now) {
  scene().paint(ctx, changedIds);
  for (const diff of scene().differences) {
    if (state.found.has(diff.id)) {
      drawFoundRing(ctx, diff, now - state.found.get(diff.id), now);
    }
  }
  if (state.hintTarget && now - state.hintStartedAt < 2100) {
    drawHintRing(ctx, state.hintTarget, state.hintStartedAt, now);
  }
  for (const mark of state.wrongMarks) drawWrongCross(ctx, mark, now);
  drawSparkles(ctx, state.sparkles, now);
  if (state.cursor.visible && state.mode === "playing") drawCrosshair(ctx, state.cursor, now);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.mode === "playing" && !state.frozen) {
    state.timeLeft -= dt;
    if (state.blinking && state.blinkMeter > 0) {
      state.blinkMeter = Math.max(0, state.blinkMeter - dt);
      if (state.blinkMeter === 0) toast("Blink meter empty — finds refill it!", 1300);
    } else {
      state.blinkMeter = Math.min(3.5, state.blinkMeter + dt * 0.12);
    }
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    }
    updateHud();
  }
  state.sparkles = state.sparkles.filter((p) => now - p.born < p.life);
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.born < 800);

  const allIds = new Set(scene().differences.map((d) => d.id));
  drawPanel(leftCtx, new Set(), now);
  const blinkShowsOriginal =
    state.blinking && state.blinkMeter > 0 && Math.floor(now / 450) % 2 === 0;
  drawPanel(rightCtx, blinkShowsOriginal ? new Set() : allIds, now);
  if (state.blinking && state.blinkMeter > 0) drawBlinkVeil(rightCtx);
  requestAnimationFrame(frame);
}

// ---------- input ----------
function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 600,
    y: ((event.clientY - rect.top) / rect.height) * 450,
  };
}
for (const [canvasId, frameId] of [["canvas-left", "frame-left"], ["canvas-right", "frame-right"]]) {
  $(canvasId).addEventListener("pointerdown", (event) => {
    const p = canvasPoint(event, $(canvasId));
    state.cursor = { ...p, visible: state.cursor.visible };
    guessAt(p.x, p.y, $(frameId));
  });
}
$("hint-btn").addEventListener("click", useHint);
$("pause-btn").addEventListener("click", () => { wakeAudio(); playClick(); togglePause(); });
$("sound-btn").addEventListener("click", () => { toggleSound(); updateHud(); });
$("menu-btn").addEventListener("click", () => { wakeAudio(); playClick(); showMenu(); });

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (key === "b" && !event.repeat) { state.blinking = true; wakeAudio(); return; }
  if (key === "h") return useHint();
  if (key === "p" || key === "escape") return togglePause();
  if (key === "m") { toggleSound(); updateHud(); return; }
  const step = event.shiftKey ? 46 : 18;
  if (key.startsWith("arrow")) {
    state.cursor.visible = true;
    if (key === "arrowleft") state.cursor.x = Math.max(14, state.cursor.x - step);
    if (key === "arrowright") state.cursor.x = Math.min(586, state.cursor.x + step);
    if (key === "arrowup") state.cursor.y = Math.max(14, state.cursor.y - step);
    if (key === "arrowdown") state.cursor.y = Math.min(436, state.cursor.y + step);
  }
  if ((key === "enter" || key === " ") && state.mode === "playing") {
    state.cursor.visible = true;
    guessAt(state.cursor.x, state.cursor.y, null);
  }
});
window.addEventListener("keyup", (event) => {
  if (event.key.toLowerCase() === "b") state.blinking = false;
});
window.addEventListener("pointerdown", () => { wakeAudio(); startAmbient(); }, { once: true });

// ---------- screenshot staging (?shot=…) and test hooks ----------
// Staging only arranges real game state (found markers, hint ring,
// score, clock) and freezes the timer; the pictures themselves are
// the game's own render, exactly as a player would see them.
function stageShot(name) {
  const plans = {
    cover: { level: 0, found: 3, time: 107, score: 1250, combo: 2, hint: true },
    greenhouse: { level: 1, found: 4, time: 88, score: 2900, combo: 3, hint: false },
    market: { level: 2, found: 5, time: 64, score: 4750, combo: 4, hint: true },
    complete: { level: 0, found: 7, time: 73, score: 2600, combo: 4, hint: false },
  };
  const plan = plans[name] || plans.cover;
  startLevel(plan.level, true);
  const now = performance.now();
  scene().differences.slice(0, plan.found).forEach((d, i) => {
    state.found.set(d.id, now - 900 - i * 140);
  });
  state.score = plan.score;
  state.combo = plan.combo;
  state.timeLeft = plan.time;
  state.frozen = true;
  if (plan.hint && remaining().length) {
    state.hintTarget = remaining()[0];
    state.hintStartedAt = now - 1050;
    state.hintsLeft = 2;
    // keep the ring mid-shrink for as long as the shot needs
    setInterval(() => { state.hintStartedAt = performance.now() - 1050; }, 400);
  }
  if (name === "complete") {
    state.frozen = false;
    finishLevel(true);
    state.frozen = true;
  } else {
    toast(`Found! +${100 * comboMultiplier()} — ${remaining().length} still hiding.`, 60000);
  }
  updateHud();
}

if (staged) stageShot(params.get("shot"));
else showMenu();
updateHud();
requestAnimationFrame(frame);

window.__lanternHarbor = { state, startLevel, guessAt, useHint, remaining, SCENES };
