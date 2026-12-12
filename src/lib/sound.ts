// Shake & Pour sounds.
// Every sound is synthesized with the Web Audio API, so there are no audio
// files to download and everything keeps working offline. Phones only allow
// sound after a tap, so call unlockSound() from a click handler before the
// first sound that plays on its own (the timer's finish chime, for example).

import type { TimerVerb } from "../types";
import { loadSound } from "./storage";

let enabled = loadSound();
let context: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let stopCurrentLoop: (() => void) | null = null;

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (!on) stopTechniqueLoop();
}

function audio(): AudioContext | null {
  if (!enabled || typeof window === "undefined") return null;
  try {
    if (!context) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    }
    if (context.state === "suspended") {
      context.resume().catch(() => {
        // Sound is a nicety. If the browser refuses, stay silent.
      });
    }
    return context;
  } catch {
    return null;
  }
}

/** Call from a tap or click so later sounds are allowed to play. */
export function unlockSound() {
  audio();
}

function noiseBuffer(ac: AudioContext): AudioBuffer {
  if (!noise || noise.sampleRate !== ac.sampleRate) {
    const length = Math.floor(ac.sampleRate * 1.5);
    const buffer = ac.createBuffer(1, length, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < length; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }
    noise = buffer;
  }
  return noise;
}

interface ToneOptions {
  freq: number;
  at?: number;
  duration: number;
  gain: number;
  type?: OscillatorType;
  endFreq?: number;
}

function tone(ac: AudioContext, { freq, at = 0, duration, gain, type = "sine", endFreq }: ToneOptions) {
  const start = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

interface BurstOptions {
  at?: number;
  duration: number;
  gain: number;
  freq: number;
  q?: number;
}

/** A short burst of filtered noise: ice in a tin, or a muddler landing. */
function burst(ac: AudioContext, { at = 0, duration, gain, freq, q = 1.4 }: BurstOptions) {
  const start = ac.currentTime + at;
  const source = ac.createBufferSource();
  source.buffer = noiseBuffer(ac);
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, start);
  filter.Q.setValueAtTime(q, start);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter);
  filter.connect(amp);
  amp.connect(ac.destination);
  // Start at a random spot so no two bursts sound identical.
  source.start(start, Math.random(), duration + 0.05);
}

/** Glass against glass: a few high partials with a quick decay. */
function clink(ac: AudioContext, at = 0, gain = 0.12, base = 2093) {
  tone(ac, { freq: base, at, duration: 0.55, gain });
  tone(ac, { freq: base * 1.5, at, duration: 0.4, gain: gain * 0.6 });
  tone(ac, { freq: base * 2.01, at, duration: 0.28, gain: gain * 0.35 });
}

/** A tiny tick for moving between steps. */
export function playTap() {
  const ac = audio();
  if (!ac) return;
  tone(ac, { freq: 880, duration: 0.07, gain: 0.06, type: "triangle", endFreq: 660 });
}

/** A soft pop for saving a favorite. */
export function playPop() {
  const ac = audio();
  if (!ac) return;
  tone(ac, { freq: 420, duration: 0.12, gain: 0.1, endFreq: 840 });
}

/** A quick rattle of ice in a shaker, used by "Shake for a surprise". */
export function playRattle(milliseconds = 500) {
  const ac = audio();
  if (!ac) return;
  const count = Math.max(2, Math.round(milliseconds / 85));
  for (let index = 0; index < count; index += 1) {
    burst(ac, {
      at: index * 0.085,
      duration: 0.07,
      gain: index % 2 === 0 ? 0.16 : 0.1,
      freq: 3800 + Math.random() * 1800,
    });
  }
}

function playTechniqueBeat(ac: AudioContext, verb: TimerVerb, beat: number) {
  if (verb === "shake") {
    burst(ac, {
      duration: 0.07,
      gain: beat % 2 === 0 ? 0.16 : 0.1,
      freq: 3800 + Math.random() * 1800,
    });
  } else if (verb === "blend") {
    burst(ac, { duration: 0.2, gain: 0.08, freq: 700 + Math.random() * 200, q: 0.8 });
  } else if (verb === "muddle") {
    tone(ac, { freq: 150, duration: 0.14, gain: 0.16, endFreq: 70 });
    burst(ac, { duration: 0.05, gain: 0.05, freq: 1800 });
  } else {
    // Stir and swizzle: ice ticking against the glass.
    tone(ac, { freq: 2500 + Math.random() * 700, duration: 0.12, gain: 0.05 });
  }
}

const BEAT_MS: Record<TimerVerb, number> = {
  shake: 135,
  blend: 180,
  muddle: 640,
  stir: 520,
  swizzle: 300,
};

/** Loops a matching sound while a technique timer runs. */
export function startTechniqueLoop(verb: TimerVerb) {
  stopTechniqueLoop();
  const ac = audio();
  if (!ac) return;
  let beat = 0;
  playTechniqueBeat(ac, verb, beat);
  const id = window.setInterval(() => {
    beat += 1;
    // Stay quiet while the tab is hidden or the phone is locked.
    if (document.visibilityState === "hidden" || ac.state !== "running") return;
    playTechniqueBeat(ac, verb, beat);
  }, BEAT_MS[verb]);
  stopCurrentLoop = () => window.clearInterval(id);
}

export function stopTechniqueLoop() {
  stopCurrentLoop?.();
  stopCurrentLoop = null;
}

/** Two bright notes when a timer finishes. */
export function playTimerDone() {
  const ac = audio();
  if (!ac) return;
  clink(ac, 0, 0.14, 1568);
  clink(ac, 0.18, 0.16, 2093);
}

/** Glasses meet, then a short rising flourish. */
export function playCheers() {
  const ac = audio();
  if (!ac) return;
  clink(ac, 0, 0.16, 2093);
  clink(ac, 0.07, 0.12, 2637);
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, index) => {
    tone(ac, { freq, at: 0.3 + index * 0.11, duration: 0.42, gain: 0.09, type: "triangle" });
  });
}
