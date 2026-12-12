/** Days a drink was finished, plus how many finishes landed in the current week. */
export interface ActivityState {
  /** Local calendar days (YYYY-MM-DD) with at least one finished drink. */
  dates: string[];
  /** ISO week key, such as 2026-W50, that weekCount belongs to. */
  week: string;
  weekCount: number;
}

export const EMPTY_ACTIVITY: ActivityState = { dates: [], week: "", weekCount: 0 };

export function localDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** ISO week of the local calendar day, so a Sunday night stays in the right week. */
export function isoWeekKey(date = new Date()): string {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function shiftDate(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

/** Consecutive days ending today, or yesterday if today has no pour yet. */
export function streakLength(dates: string[], today = localDate()): number {
  const have = new Set(dates);
  let cursor = have.has(today) ? today : shiftDate(today, -1);
  if (!have.has(cursor)) return 0;
  let count = 0;
  while (have.has(cursor)) {
    count += 1;
    cursor = shiftDate(cursor, -1);
  }
  return count;
}

export function drinksThisWeek(activity: ActivityState, now = new Date()): number {
  return activity.week === isoWeekKey(now) ? activity.weekCount : 0;
}

/** Record one finished drink. Repeats on the same day extend the week count only. */
export function recordActivity(activity: ActivityState, now = new Date()): ActivityState {
  const day = localDate(now);
  const week = isoWeekKey(now);
  const dates = activity.dates.includes(day) ? activity.dates : [...activity.dates, day];
  const recent = dates.filter((value) => value >= shiftDate(day, -60)).sort();
  return {
    dates: recent,
    week,
    weekCount: activity.week === week ? activity.weekCount + 1 : 1,
  };
}
