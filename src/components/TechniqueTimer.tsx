import { useEffect, useRef, useState } from "react";
import { playTimerDone, startTechniqueLoop, stopTechniqueLoop, unlockSound } from "../lib/sound";
import type { TimerVerb } from "../types";

const VERB_LABEL: Record<TimerVerb, string> = {
  shake: "Shake",
  stir: "Stir",
  blend: "Blend",
  muddle: "Muddle",
  swizzle: "Swizzle",
};

const RUNNING_LABEL: Record<TimerVerb, string> = {
  shake: "Shaking",
  stir: "Stirring",
  blend: "Blending",
  muddle: "Muddling",
  swizzle: "Swizzling",
};

interface TechniqueTimerProps {
  verb: TimerVerb;
  seconds: number;
  onRunningChange?: (running: boolean) => void;
}

export function TechniqueTimer({ verb, seconds, onRunningChange }: TechniqueTimerProps) {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(false);
  const [armed, setArmed] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const leftRef = useRef(seconds);
  const endRef = useRef<number | null>(null);

  useEffect(() => {
    setRemaining(seconds);
    setRunning(false);
    setArmed(false);
    leftRef.current = seconds;
    endRef.current = null;
  }, [seconds, verb]);

  useEffect(() => {
    onRunningChange?.(running);
    return () => onRunningChange?.(false);
  }, [onRunningChange, running]);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + leftRef.current * 1000;
    let frame = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      leftRef.current = 0;
      setRemaining(0);
      setRunning(false);
      stopTechniqueLoop();
      playTimerDone();
      try {
        navigator.vibrate?.([120, 60, 120]);
      } catch {
        // Vibration is optional, and some browsers refuse it off a fresh tap.
      }
    };
    const tick = () => {
      const left = Math.max(0, ((endRef.current ?? Date.now()) - Date.now()) / 1000);
      leftRef.current = left;
      setRemaining(left);
      if (left <= 0) {
        finish();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    // requestAnimationFrame stops while the tab is hidden or the phone is
    // locked, so a plain timer also guards the finish (and the buzz).
    const timeout = window.setTimeout(finish, leftRef.current * 1000 + 60);
    // The sound of the tin (or the spoon) for as long as the timer runs.
    startTechniqueLoop(verb);
    // Keep the screen awake mid-shake where the browser supports it.
    let wakeLock: { release: () => void } | null = null;
    let cleanedUp = false;
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: "screen") => Promise<{ release: () => void }> };
    };
    nav.wakeLock
      ?.request("screen")
      .then((lock) => {
        // If the timer already stopped while the lock was being granted,
        // hand it straight back so the screen can sleep again.
        if (cleanedUp) lock.release();
        else wakeLock = lock;
      })
      .catch(() => {
        // Wake lock is a nicety, not a requirement.
      });
    return () => {
      cleanedUp = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      stopTechniqueLoop();
      wakeLock?.release();
    };
  }, [epoch, running, verb]);

  const done = !running && remaining <= 0.05;
  const shown = Math.max(0, Math.ceil(remaining - 0.001));
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = seconds <= 0 ? 0 : Math.min(1, remaining / seconds);
  const label = VERB_LABEL[verb];

  function start() {
    // Phones only allow sound after a tap, so wake the audio here.
    unlockSound();
    if (done) {
      leftRef.current = seconds;
      setRemaining(seconds);
    }
    setArmed(true);
    setRunning(true);
  }

  function reset() {
    leftRef.current = seconds;
    endRef.current = null;
    setRemaining(seconds);
    // A pause returns to the full, unstarted countdown. A running timer
    // restarts from the full time without waiting it out.
    if (!running) setArmed(false);
    setEpoch((value) => value + 1);
  }

  const paused = !running && !done && armed;

  return (
    <div className={`timer${done ? " is-done" : ""}`} aria-live="polite">
      <div className="timer-dial" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} className="timer-track" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="timer-value"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>
        <strong>{done ? "0" : shown}</strong>
      </div>
      <div className="timer-copy">
        <p>{done ? `${label} done` : `${label} for ${seconds}s`}</p>
        <p className="timer-note">
          {done ? "That was a proper one. Carry on when you're ready."
            : running ? RUNNING_LABEL[verb]
            : paused ? "Paused"
            : "Start when the tin or glass is ready."}
        </p>
        <div className="timer-actions">
          {running ? (
            <button
              type="button"
              className="button"
              onClick={() => {
                setRunning(false);
              }}
            >
              Pause
            </button>
          ) : (
            <button type="button" className="button" onClick={start}>
              {done ? "Go again" : paused ? "Resume" : `Start ${seconds}s ${verb}`}
            </button>
          )}
          {(running || paused) && (
            <button type="button" className="button button-ghost" onClick={reset} aria-label="Reset timer">
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
