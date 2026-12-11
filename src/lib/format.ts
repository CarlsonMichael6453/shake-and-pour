import type { UnitSystem } from "../types";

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

export function formatMadeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
