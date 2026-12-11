import { drinks } from "./catalog";
import type { Drink, MadeLog } from "../types";

export interface Level {
  name: string;
  min: number;
}

export const LEVELS: Level[] = [
  { name: "Guest", min: 0 },
  { name: "Barback", min: 40 },
  { name: "Shaker", min: 120 },
  { name: "Bartender", min: 280 },
  { name: "Head Bartender", min: 400 },
  { name: "Master of the Bar", min: 800 },
];

export interface Badge {
  id: string;
  name: string;
  description: string;
}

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
  { id: "stocked", name: "Stocked Bar", description: "Check off 12 bottles and mixers." },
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

export function earnedBadgeIds(log: MadeLog, favorites: string[], cabinetIds: string[]): string[] {
  const made = madeDrinks(log);
  const ids: string[] = [];
  if (made.length >= 1) ids.push("first-pour");
  if (made.filter((drink) => AGAVE.has(drink.spiritFamily)).length >= 3) ids.push("agave-fan");
  if (made.filter((drink) => drink.method === "Stirred").length >= 5) ids.push("stirred");
  if (made.length >= 10) ids.push("classics");
  if (made.filter((drink) => drink.filterCategory === "Mocktail").length >= 5) {
    ids.push("mocktail-pro");
  }
  if (made.filter((drink) => drink.filterCategory === "Highball").length >= 3) {
    ids.push("highball-regular");
  }
  if (made.filter((drink) => drink.category === "tiki").length >= 3) ids.push("tiki-night");
  if (made.filter((drink) => drink.category === "sour").length >= 3) ids.push("sour-season");
  if (favorites.length >= 5) ids.push("regulars");
  if (cabinetIds.length >= 12) ids.push("stocked");
  return ids;
}
