import raw from "../data/catalog.json";
import type { Catalog, Drink } from "../types";

export const catalog = raw as Catalog;
export const drinks: Drink[] = catalog.drinks;
export const cabinet = catalog.cabinet;
export const starterBar = catalog.starterBar;

const bySlug = new Map(drinks.map((drink) => [drink.slug, drink]));

export function getDrink(slug: string | undefined): Drink | undefined {
  if (!slug) return undefined;
  return bySlug.get(slug);
}

export function drinkImage(drink: Pick<Drink, "rank" | "slug">, shot: 1 | 2): string {
  return `${import.meta.env.BASE_URL}images/drinks/${drink.rank}-${drink.slug}-${shot}.jpg`;
}

export function drinkOfTheDay(date = new Date()): Drink {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const day = Math.floor((today - start) / 86_400_000);
  const ranked = [...drinks].sort((a, b) => a.rank - b.rank);
  return ranked[day % ranked.length];
}

const searchIndex = new Map(
  drinks.map((drink) => [
    drink.slug,
    [
      drink.name,
      drink.baseSpirit,
      drink.spiritFamily,
      drink.style,
      drink.method,
      drink.description,
      drink.glassware,
      ...drink.tags,
      ...drink.ingredients.map((item) => item.name),
    ]
      .join(" ")
      .toLowerCase(),
  ]),
);

export function matchesQuery(drink: Drink, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return searchIndex.get(drink.slug)?.includes(needle) ?? false;
}

export const SPIRIT_FILTERS = [
  "All",
  "Gin",
  "Vodka",
  "Whiskey",
  "Tequila",
  "Mezcal",
  "Agave",
  "Rum",
  "Brandy",
  "Wine & beer",
  "Liqueur & amaro",
  "Mixed",
  "Mocktail",
] as const;

export const CATEGORY_FILTERS = ["All", "Cocktail", "Highball", "Shot", "Mocktail"] as const;

export const GROUP_LABELS: Record<string, string> = {
  spirit: "Spirits",
  wine: "Wine, beer, and vermouth",
  liqueur: "Liqueurs and amari",
  mixer: "Mixers",
  pantry: "Pantry and fresh",
};
