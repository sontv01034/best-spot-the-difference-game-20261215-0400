// All sound is synthesized with WebAudio — no audio files. A soft
// pentatonic pluck loop plays under the hunt; finds chime higher as
// the combo climbs.

let ctx = null;
let master = null;
let ambientTimer = null;
let step = 0;

export let soundOn = true;

function ensureContext() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, at, dur, type = "sine", vol = 0.2, slideTo = null) {
  if (!soundOn || !ensureContext()) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

export function playFind(combo) {
  const base = PENTA[Math.min(combo, PENTA.length - 1)];
  tone(base, 0, 0.34, "sine", 0.26);
  tone(base * 1.5, 0.07, 0.4, "sine", 0.2);
  tone(base * 2, 0.14, 0.5, "triangle", 0.16);
}

export function playWrong() {
  tone(196, 0, 0.22, "sawtooth", 0.1, 130);
  tone(147, 0.05, 0.26, "square", 0.05, 98);
}

export function playHint() {
  tone(1318.5, 0, 0.3, "sine", 0.14);
  tone(1760, 0.1, 0.42, "sine", 0.12);
  tone(2349.3, 0.2, 0.5, "sine", 0.08);
}

export function playTick() {
  tone(1568, 0, 0.07, "square", 0.05);
}

export function playClick() {
  tone(784, 0, 0.09, "triangle", 0.12);
}

export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) =>
    tone(f, i * 0.13, 0.55, "triangle", 0.2));
}

export function playLose() {
  [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.6, "sine", 0.18));
}

export function startAmbient() {
  if (ambientTimer || !ensureContext()) return;
  const pluck = () => {
    if (soundOn) {
      const notes = [261.63, 329.63, 392, 440, 523.25, 392, 329.63, 293.66];
      tone(notes[step % notes.length], 0, 1.6, "triangle", 0.045);
      if (step % 4 === 0) tone(130.81, 0, 2.4, "sine", 0.05);
      step++;
    }
    ambientTimer = setTimeout(pluck, 1450);
  };
  pluck();
}

export function toggleSound() {
  soundOn = !soundOn;
  if (soundOn) ensureContext();
  return soundOn;
}

export function wakeAudio() {
  ensureContext();
}
