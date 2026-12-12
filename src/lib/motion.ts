// "Shake for a surprise" for real: watches the phone's motion sensor and calls
// back when the phone is given a proper shake.

import { useEffect, useRef } from "react";

/** One reading from the motion sensor, in m/s². */
export interface MotionSample {
  /** Movement with gravity already taken out, when the phone reports it. */
  linear: { x: number | null; y: number | null; z: number | null } | null;
  /** Movement including gravity, which every phone reports. */
  raw: { x: number | null; y: number | null; z: number | null } | null;
}

const JOLT = 13; // m/s² — a firm flick of the wrist; walking stays far below this
const JOLT_GAP_MS = 90; // one jolt per back-and-forth, not one per sensor reading
const WINDOW_MS = 1000; // the jolts have to come this close together
const JOLTS_NEEDED = 3;
const COOLDOWN_MS = 2000; // don't fire twice for one long shake

/**
 * Returns a function to feed motion readings into. It calls `onShake` when it
 * sees three firm jolts within a second. Kept free of browser objects so it
 * can be tested with made-up readings.
 */
export function createShakeDetector(onShake: () => void, now: () => number = Date.now) {
  let jolts: number[] = [];
  let lastJolt = -Infinity;
  let lastShake = -Infinity;
  let gravity: { x: number; y: number; z: number } | null = null;

  return (sample: MotionSample) => {
    let strength: number;
    const { linear, raw } = sample;
    if (linear && linear.x != null && linear.y != null && linear.z != null) {
      strength = Math.hypot(linear.x, linear.y, linear.z);
    } else if (raw && raw.x != null && raw.y != null && raw.z != null) {
      // No gravity-free reading: estimate gravity as the slow-moving part.
      if (!gravity) {
        gravity = { x: raw.x, y: raw.y, z: raw.z };
        return;
      }
      gravity = {
        x: gravity.x * 0.8 + raw.x * 0.2,
        y: gravity.y * 0.8 + raw.y * 0.2,
        z: gravity.z * 0.8 + raw.z * 0.2,
      };
      strength = Math.hypot(raw.x - gravity.x, raw.y - gravity.y, raw.z - gravity.z);
    } else {
      return;
    }

    const time = now();
    if (strength < JOLT || time - lastJolt < JOLT_GAP_MS) return;
    lastJolt = time;
    jolts = jolts.filter((at) => time - at < WINDOW_MS);
    jolts.push(time);
    if (jolts.length >= JOLTS_NEEDED && time - lastShake > COOLDOWN_MS) {
      lastShake = time;
      jolts = [];
      onShake();
    }
  };
}

type MotionEventClass = { requestPermission?: () => Promise<string> };

function motionEventClass(): MotionEventClass | null {
  if (typeof window === "undefined") return null;
  const found = (window as unknown as { DeviceMotionEvent?: MotionEventClass }).DeviceMotionEvent;
  return found ?? null;
}

/** True when this browser has a motion sensor to listen to. */
export function motionSupported(): boolean {
  return motionEventClass() != null;
}

/** iPhones only share motion after the person says yes to a prompt. */
export function motionNeedsPermission(): boolean {
  return typeof motionEventClass()?.requestPermission === "function";
}

/**
 * Asks for the motion sensor where the browser requires it (iPhone). Has to
 * be called from a tap. Resolves true when motion readings will arrive.
 */
export async function requestMotionAccess(): Promise<boolean> {
  const eventClass = motionEventClass();
  if (!eventClass) return false;
  if (typeof eventClass.requestPermission !== "function") return true;
  try {
    return (await eventClass.requestPermission()) === "granted";
  } catch {
    return false;
  }
}

/** Calls `onShake` when the phone is shaken, for as long as `active` is true. */
export function useShake(onShake: () => void, active = true) {
  const latest = useRef(onShake);
  latest.current = onShake;

  useEffect(() => {
    if (!active || !motionSupported()) return;
    const feed = createShakeDetector(() => latest.current());
    const onMotion = (event: DeviceMotionEvent) => {
      if (document.visibilityState === "hidden") return;
      feed({ linear: event.acceleration, raw: event.accelerationIncludingGravity });
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [active]);
}
