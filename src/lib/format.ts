import type { Ingredient, UnitSystem } from "../types";

const FRACTIONS = ["", "¼", "½", "¾"];

export function formatOunces(oz: number): string {
  const quarters = Math.round(oz * 4);
  const snapped = quarters / 4;
  if (Math.abs(snapped - oz) < 0.02) {
    const whole = Math.floor(quarters / 4);
    const fraction = FRACTIONS[((quarters % 4) + 4) % 4];
    if (whole <= 0) return fraction || "0";
    return fraction ? `${whole}${fraction}` : String(whole);
  }
  return String(Number(oz.toFixed(2)));
}

/** Bar measure: 1 oz = 30 ml. */
export function ouncesToMl(oz: number): number {
  return Math.round(oz * 30);
}

export function formatMeasure(
  oz: number | null,
  label: string | null,
  unit: UnitSystem,
): string {
  if (oz == null) return label ?? "";
  const amount = unit === "oz" ? `${formatOunces(oz)} oz` : `${ouncesToMl(oz)} ml`;
  return label ? `${amount} · ${label}` : amount;
}

/** How many drinks a recipe can be multiplied to. */
export const SERVING_CHOICES = [1, 2, 4] as const;

// Counted things that only need an "s" (or "es", "ies") when there are more.
const PLURALS: Record<string, string> = {
  dash: "dashes",
  pinch: "pinches",
  cherry: "cherries",
  lime: "limes",
  sprig: "sprigs",
  wheel: "wheels",
  wedge: "wedges",
  grind: "grinds",
  barspoon: "barspoons",
  twist: "twists",
  cube: "cubes",
  piece: "pieces",
  spiral: "spirals",
  white: "whites",
  peel: "peels",
  slice: "slices",
  bouquet: "bouquets",
  half: "halves",
  "half-moon": "half-moons",
};
// Already plural, or the same either way.
const KEEP = new Set([
  "dashes",
  "leaves",
  "drops",
  "tsp",
  "slices",
  "wedges",
  "grapes",
  "beans",
]);

/**
 * Multiplies a written amount such as "2 dashes", "1 wide peel" or "3 drops
 * on the foam" for a round of drinks. Amounts it can't safely rewrite
 * ("1 twist or 1 olive") get "×2" after them, and amounts with no number
 * ("to top") are left alone.
 */
export function scaleLabel(label: string, servings: number): string {
  if (servings <= 1) return label;
  const text = label.trim();
  if (/^\d+$/.test(text)) return String(Number(text) * servings);
  // A number, an optional describing word, the thing counted, and plain
  // words after it. "or" means a choice, which is left to the reader.
  const counted = /^(\d+) ((?:wide|thin|large|long) )?([a-z-]+)((?: [a-z]+)*)$/.exec(text);
  if (counted && !/ or( |$)/.test(counted[4])) {
    const amount = Number(counted[1]) * servings;
    const describing = counted[2] ?? "";
    const unit = counted[3];
    const rest = counted[4];
    if (KEEP.has(unit)) return `${amount} ${describing}${unit}${rest}`;
    if (PLURALS[unit]) return `${amount} ${describing}${PLURALS[unit]}${rest}`;
  }
  return /\d/.test(text) ? `${text} ×${servings}` : text;
}

export interface MeasureParts {
  /** The amount to show in the measure column, or "" when there is none. */
  measure: string;
  /** An extra word to show after the ingredient's name, such as "floated". */
  note: string;
}

/**
 * Splits an ingredient into the amount and the note shown beside its name,
 * multiplied for the number of drinks being made.
 */
export function measureParts(
  ingredient: Pick<Ingredient, "oz" | "label">,
  unit: UnitSystem,
  servings = 1,
): MeasureParts {
  const { oz, label } = ingredient;
  if (oz == null) return { measure: label ? scaleLabel(label, servings) : "", note: "" };
  // A barspoon reads better than "0.15 oz".
  if (oz < 0.25 && label && /\d/.test(label)) {
    return { measure: scaleLabel(label, servings), note: "" };
  }
  return {
    measure: formatMeasure(oz * servings, null, unit),
    note: label ? scaleLabel(label, servings) : "",
  };
}

export function formatMadeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
