// audio.js — every sound is a WebAudio oscillator: a rising chime for a
// find, a low thud for a misclick, a soft shimmer for a hint, ticking under
// time pressure and a little harbour-bell fanfare for a win. No audio files.

let audioContext = null;
let soundEnabled = true;

function ensureContext() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, type, volume) {
  if (!soundEnabled) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFindChime(streak) {
  const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
  playTone(base, 0, 0.34, "sine", 0.22);
  playTone(base * 1.5, 0.07, 0.4, "sine", 0.18);
  playTone(base * 2, 0.14, 0.46, "triangle", 0.12);
}

export function playMisclickThud() {
  playTone(130, 0, 0.22, "triangle", 0.26);
  playTone(87, 0.02, 0.28, "sine", 0.24);
}

export function playHintShimmer() {
  playTone(880, 0, 0.5, "sine", 0.1);
  playTone(1174.66, 0.12, 0.55, "sine", 0.09);
  playTone(1567.98, 0.24, 0.6, "sine", 0.07);
}

export function playClockTick() {
  playTone(1046.5, 0, 0.07, "square", 0.045);
}

export function playWinFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((note, i) => playTone(note, i * 0.14, 0.55, "triangle", 0.2));
  playTone(261.63, 0, 1.1, "sine", 0.14);
}

export function playLoseTone() {
  playTone(392, 0, 0.5, "triangle", 0.16);
  playTone(311.13, 0.22, 0.6, "triangle", 0.16);
  playTone(261.63, 0.46, 0.9, "triangle", 0.16);
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) playHintShimmer();
  return soundEnabled;
}

export function isSoundEnabled() {
  return soundEnabled;
}
