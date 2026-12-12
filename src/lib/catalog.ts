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

/** Drinks with a single studio photo have no bar-scene frame to toggle to. */
export function drinkPhotoCount(drink: Pick<Drink, "photoCount">): 1 | 2 {
  return drink.photoCount === 1 ? 1 : 2;
}

export function drinkImage(drink: Pick<Drink, "rank" | "slug" | "photoCount">, shot: 1 | 2): string {
  const frame = drinkPhotoCount(drink) === 1 ? 1 : shot;
  return `${import.meta.env.BASE_URL}images/drinks/${drink.rank}-${drink.slug}-${frame}.jpg`;
}

/** The small square photo used in drink lists (made by scripts/make_thumbs.py). */
export function drinkThumb(drink: Pick<Drink, "rank" | "slug">): string {
  return `${import.meta.env.BASE_URL}images/thumbs/${drink.rank}-${drink.slug}-1.jpg`;
}

/** True when the recipe calls for raw egg white, so the page can say so. */
export function usesRawEgg(drink: Pick<Drink, "ingredients">): boolean {
  return drink.ingredients.some((ingredient) => ingredient.id === "egg-white");
}

export function drinkOfTheDay(date = new Date()): Drink {
  const start = Date.UTC(date.getFullYear(), 0, 0);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const day = Math.floor((today - start) / 86_400_000);
  const ranked = [...drinks].sort((a, b) => a.rank - b.rank);
  return ranked[day % ranked.length];
}

/**
 * Lowercases and strips accents and punctuation so "pina colada" finds
 * "Piña Colada" and "bees knees" finds "Bee's Knees".
 */
export function normalizeSearch(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['\u2018\u2019`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const searchIndex = new Map(
  drinks.map((drink) => [
    drink.slug,
    normalizeSearch(
      [
        drink.name,
        drink.slug,
        drink.baseSpirit,
        drink.spiritFamily,
        drink.style,
        drink.method,
        drink.description,
        drink.glassware,
        ...drink.tags,
        ...(drink.kidFriendly ? ["kid friendly"] : []),
        ...(drink.substitutions ?? []),
        ...drink.ingredients.map((item) => item.name),
      ].join(" "),
    ),
  ]),
);

const nameWords = new Map(
  drinks.map((drink) => [drink.slug, normalizeSearch(drink.name).split(" ")]),
);
// Names with the spaces and punctuation squeezed out, so "b52" finds "B-52"
// and "holdup" finds "East 8 Hold-Up".
const squeezedNames = new Map(
  drinks.map((drink) => [drink.slug, normalizeSearch(drink.name).replace(/ /g, "")]),
);

export function matchesQuery(drink: Drink, query: string): boolean {
  const words = normalizeSearch(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const haystack = searchIndex.get(drink.slug);
  if (!haystack) return false;
  const inName = nameWords.get(drink.slug) ?? [];
  // Every word has to appear, in any order. A single letter is too vague to
  // look for everywhere, so it has to start a word of the name ("g&t").
  const allFound = words.every((word) =>
    word.length === 1 ? inName.some((part) => part.startsWith(word)) : haystack.includes(word),
  );
  if (allFound) return true;
  const squeezed = words.join("");
  return squeezed.length >= 3 && (squeezedNames.get(drink.slug)?.includes(squeezed) ?? false);
}

export const SPIRIT_FILTERS = [
  "All",
  "Gin",
  "Vodka",
  "Whiskey",
  "Tequila",
  "Mezcal",
  "Rum",
  "Brandy",
  "Wine & beer",
  "Liqueur & amaro",
  "Mixed",
] as const;

/**
 * Tequila and mezcal both cover drinks filed as Agave (the Oaxaca Old
 * Fashioned, and anything tagged "agave") so there is no one-drink chip.
 * Mocktails stay on the style row and the Mocktails-only toggle.
 */
export function matchesSpirit(drink: Drink, family: (typeof SPIRIT_FILTERS)[number]): boolean {
  if (family === "All") return true;
  if (drink.spiritFamily === family) return true;
  const agave =
    drink.spiritFamily === "Agave" || drink.tags.some((tag) => tag.toLowerCase() === "agave");
  return agave && (family === "Tequila" || family === "Mezcal");
}

/** The line above a drink's name. Mocktails don't repeat the word twice. */
export function drinkEyebrow(drink: Pick<Drink, "style" | "spiritFamily" | "filterCategory" | "rank">): string {
  if (drink.filterCategory === "Mocktail") {
    return `Mocktail · Zero-proof · #${drink.rank}`;
  }
  return `${drink.style} · ${drink.spiritFamily} · #${drink.rank}`;
}

export const CATEGORY_FILTERS = ["All", "Cocktail", "Highball", "Shot", "Mocktail"] as const;

export const GROUP_LABELS: Record<string, string> = {
  spirit: "Spirits",
  wine: "Wine, beer, and vermouth",
  liqueur: "Liqueurs and amari",
  mixer: "Mixers",
  pantry: "Pantry and fresh",
};
