import { drinks } from "./catalog";
import type { Drink, MadeLog } from "../types";

export interface Level {
  name: string;
  min: number;
}

// A first pour of a drink is worth 40 XP and every repeat 10, so the whole
// book of 180 drinks comes to 7,200 XP. The ladder runs all the way there.
export const LEVELS: Level[] = [
  { name: "Guest", min: 0 },
  { name: "Barback", min: 40 },
  { name: "Shaker", min: 120 },
  { name: "Bartender", min: 280 },
  { name: "Head Bartender", min: 400 },
  { name: "Mixologist", min: 800 },
  { name: "Bar Manager", min: 1400 },
  { name: "Master of the Bar", min: 2400 },
  { name: "Cocktail Legend", min: 4000 },
  { name: "Keeper of the Whole Book", min: 7200 },
];

export interface Badge {
  id: string;
  name: string;
  description: string;
}

/** How many bottles the Stocked Bar badge asks for: the starter bar and then some. */
export const STOCKED_BAR_COUNT = 25;

export const BADGES: Badge[] = [
  { id: "first-pour", name: "First Pour", description: "Make your first drink." },
  { id: "agave-fan", name: "Agave Fan", description: "Make 3 different tequila or mezcal drinks." },
  {
    id: "stirred",
    name: "Stirred Not Shaken",
    description: "Make 5 different stirred drinks.",
  },
  {
    id: "classics",
    name: "10 Classics Mastered",
    description: "Make 10 different drinks.",
  },
  { id: "mocktail-pro", name: "Mocktail Pro", description: "Make 5 different mocktails." },
  { id: "highball-regular", name: "Highball Regular", description: "Make 3 different highballs." },
  { id: "tiki-night", name: "Tiki Night", description: "Make 3 different tiki drinks." },
  { id: "sour-season", name: "Sour Season", description: "Make 3 different sours." },
  { id: "regulars", name: "Regulars List", description: "Save 5 favorites." },
  {
    id: "stocked",
    name: "Stocked Bar",
    description: `Check off ${STOCKED_BAR_COUNT} bottles and mixers.`,
  },
  { id: "gin-joint", name: "Gin Joint", description: "Make 5 different gin drinks." },
  { id: "whiskey-row", name: "Whiskey Row", description: "Make 5 different whiskey drinks." },
  { id: "shot-caller", name: "Shot Caller", description: "Make 5 different shots." },
  { id: "tin-hands", name: "Tin Hands", description: "Make 10 different shaken drinks." },
  { id: "house-special", name: "House Special", description: "Make the same drink 5 times." },
  { id: "twenty-five", name: "25 and Counting", description: "Make 25 different drinks." },
  { id: "fifty", name: "Fifty Pours", description: "Make 50 different drinks." },
  { id: "century", name: "Century Club", description: "Make 100 different drinks." },
  {
    id: "whole-book",
    name: "The Whole Book",
    description: `Make all ${drinks.length} drinks.`,
  },
];

const drinkBySlug = new Map(drinks.map((drink) => [drink.slug, drink]));

export function madeDrinks(log: MadeLog): Drink[] {
  return Object.entries(log)
    .filter(([, entry]) => entry.count > 0)
    .map(([slug]) => drinkBySlug.get(slug))
    .filter((drink): drink is Drink => Boolean(drink));
}

export function totalXp(log: MadeLog): number {
  return Object.values(log).reduce((sum, entry) => {
    if (entry.count <= 0) return sum;
    return sum + 40 + (entry.count - 1) * 10;
  }, 0);
}

export function xpGainForNextMake(previousCount: number): number {
  return previousCount <= 0 ? 40 : 10;
}

export function levelFor(xp: number): { current: Level; next: Level | null; progress: number } {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.min) current = level;
  }
  const index = LEVELS.findIndex((level) => level.name === current.name);
  const next = LEVELS[index + 1] ?? null;
  if (!next) return { current, next: null, progress: 1 };
  const span = next.min - current.min;
  const progress = span <= 0 ? 1 : Math.min(1, (xp - current.min) / span);
  return { current, next, progress };
}

const AGAVE = new Set(["Tequila", "Mezcal", "Agave"]);

export interface BadgeProgress {
  current: number;
  target: number;
}

/** How close each badge is. Locked badges show current/target from this. */
export function badgeProgress(log: MadeLog, favorites: string[], cabinetIds: string[]): Record<string, BadgeProgress> {
  const made = madeDrinks(log);
  const repeat = Object.values(log).reduce((max, entry) => Math.max(max, entry.count), 0);
  const count = (pick: (drink: Drink) => boolean) => made.filter(pick).length;
  return {
    "first-pour": { current: Math.min(made.length, 1), target: 1 },
    "agave-fan": { current: count((drink) => AGAVE.has(drink.spiritFamily)), target: 3 },
    stirred: { current: count((drink) => drink.method === "Stirred"), target: 5 },
    classics: { current: made.length, target: 10 },
    "mocktail-pro": { current: count((drink) => drink.filterCategory === "Mocktail"), target: 5 },
    "highball-regular": { current: count((drink) => drink.filterCategory === "Highball"), target: 3 },
    "tiki-night": { current: count((drink) => drink.category === "tiki"), target: 3 },
    "sour-season": { current: count((drink) => drink.category === "sour"), target: 3 },
    regulars: { current: favorites.length, target: 5 },
    stocked: { current: cabinetIds.length, target: STOCKED_BAR_COUNT },
    "gin-joint": { current: count((drink) => drink.spiritFamily === "Gin"), target: 5 },
    "whiskey-row": { current: count((drink) => drink.spiritFamily === "Whiskey"), target: 5 },
    "shot-caller": { current: count((drink) => drink.filterCategory === "Shot"), target: 5 },
    "tin-hands": { current: count((drink) => drink.method === "Shaken"), target: 10 },
    "house-special": { current: repeat, target: 5 },
    "twenty-five": { current: made.length, target: 25 },
    fifty: { current: made.length, target: 50 },
    century: { current: made.length, target: 100 },
    "whole-book": { current: made.length, target: drinks.length },
  };
}

export function earnedBadgeIds(log: MadeLog, favorites: string[], cabinetIds: string[]): string[] {
  const progress = badgeProgress(log, favorites, cabinetIds);
  return BADGES.map((badge) => badge.id).filter((id) => {
    const item = progress[id];
    return item != null && item.current >= item.target && item.target > 0;
  });
}
