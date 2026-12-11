import type { Drink, Ingredient } from "../types";

export function ingredientIds(ingredient: Ingredient): string[] {
  if (ingredient.anyOf && ingredient.anyOf.length > 0) return ingredient.anyOf;
  return ingredient.id ? [ingredient.id] : [];
}

export function isAvailable(ingredient: Ingredient, owned: Set<string>): boolean {
  const ids = ingredientIds(ingredient);
  if (ids.length === 0) return true;
  return ids.some((id) => owned.has(id));
}

/** Required bottles and mixers the bar is missing. Garnishes and optional items are skipped. */
export function missingIngredients(drink: Drink, owned: Set<string>): Ingredient[] {
  return drink.ingredients.filter((ingredient) => {
    if (!ingredient.counts || ingredient.optional) return false;
    return !isAvailable(ingredient, owned);
  });
}

export type MatchKind = "ready" | "close" | "short";

export function matchKind(missingCount: number): MatchKind {
  if (missingCount === 0) return "ready";
  if (missingCount === 1) return "close";
  return "short";
}
