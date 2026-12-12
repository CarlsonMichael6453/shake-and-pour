import type { Drink } from "../types";
import { copyText } from "./feedback";

/** The public address of a drink's page. */
export function drinkUrl(drink: Pick<Drink, "slug">): string {
  return `${window.location.origin}${import.meta.env.BASE_URL}drink/${drink.slug}/`;
}

export type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

/**
 * Opens the phone's share sheet for a drink. Where there is no share sheet
 * (most computers), the link is copied instead.
 */
export async function shareDrink(drink: Pick<Drink, "name" | "slug" | "description">): Promise<ShareOutcome> {
  const url = drinkUrl(drink);
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `${drink.name} · Shake & Pour`,
        text: `${drink.name}: ${drink.description}`,
        url,
      });
      return "shared";
    } catch (error) {
      // Closing the share sheet is not an error worth a message.
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  return (await copyText(url)) ? "copied" : "failed";
}
