import { EMPTY_ACTIVITY, type ActivityState } from "./activity";
import type { MadeLog, ReviewState, UnitSystem } from "../types";

const KEYS = {
  units: "shake-pour:units",
  sound: "shake-pour:sound",
  welcome: "shake-pour:welcome",
  cabinet: "shake-pour:cabinet",
  favorites: "shake-pour:favorites",
  made: "shake-pour:made",
  review: "shake-pour:review",
  activity: "shake-pour:activity",
} as const;

function readRaw(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function writeRaw(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode and full storage should not take the app down.
  }
}

function readStringList(key: string): string[] {
  const value = readRaw(key);
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export function loadUnits(): UnitSystem {
  return readRaw(KEYS.units) === "ml" ? "ml" : "oz";
}

export function saveUnits(units: UnitSystem) {
  writeRaw(KEYS.units, units);
}

export function loadSound(): boolean {
  // Sound is on unless it was switched off.
  return readRaw(KEYS.sound) !== false;
}

export function saveSound(on: boolean) {
  writeRaw(KEYS.sound, on);
}

/** Whether the first-visit notice (legal drinking age) has been accepted. */
export function loadWelcomed(): boolean {
  return readRaw(KEYS.welcome) === true;
}

export function saveWelcomed() {
  writeRaw(KEYS.welcome, true);
}

export function loadCabinet(): string[] {
  return readStringList(KEYS.cabinet);
}

export function saveCabinet(ids: string[]) {
  writeRaw(KEYS.cabinet, ids);
}

export function loadFavorites(): string[] {
  return readStringList(KEYS.favorites);
}

export function saveFavorites(slugs: string[]) {
  writeRaw(KEYS.favorites, slugs);
}

export function loadMade(): MadeLog {
  const value = readRaw(KEYS.made);
  if (!value || typeof value !== "object") return {};
  const log: MadeLog = {};
  for (const [slug, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!entry || typeof entry !== "object") continue;
    const count = (entry as { count?: unknown }).count;
    const lastMadeAt = (entry as { lastMadeAt?: unknown }).lastMadeAt;
    if (typeof count === "number" && count > 0 && typeof lastMadeAt === "string") {
      log[slug] = { count, lastMadeAt };
    }
  }
  return log;
}

export function saveMade(log: MadeLog) {
  writeRaw(KEYS.made, log);
}

export function loadReview(): ReviewState {
  const value = readRaw(KEYS.review);
  if (!value || typeof value !== "object") return { lastPromptAt: null };
  const lastPromptAt = (value as { lastPromptAt?: unknown }).lastPromptAt;
  return { lastPromptAt: typeof lastPromptAt === "number" ? lastPromptAt : null };
}

export function saveReview(state: ReviewState) {
  writeRaw(KEYS.review, state);
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function loadActivity(): ActivityState {
  const value = readRaw(KEYS.activity);
  if (!value || typeof value !== "object") return { ...EMPTY_ACTIVITY };
  const record = value as Partial<ActivityState>;
  const dates = Array.isArray(record.dates)
    ? record.dates.filter((item): item is string => typeof item === "string" && DAY.test(item))
    : [];
  const week = typeof record.week === "string" ? record.week : "";
  const weekCount =
    typeof record.weekCount === "number" && record.weekCount > 0 ? Math.floor(record.weekCount) : 0;
  return { dates, week, weekCount };
}

export function saveActivity(state: ActivityState) {
  writeRaw(KEYS.activity, state);
}

export function clearSavedProgress() {
  // Settings (units and sound) and the first-visit notice are not progress,
  // so Reset leaves them alone.
  try {
    [KEYS.cabinet, KEYS.favorites, KEYS.made, KEYS.review, KEYS.activity].forEach((key) =>
      localStorage.removeItem(key),
    );
  } catch {
    // Ignore storage failures.
  }
}

export const REVIEW_INTERVAL_MS = 90 * 24 * 60 * 60 * 1000;
