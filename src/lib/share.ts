import { APP_NAME } from "../config";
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
/** Shares the app itself. Computers without a share sheet get the link copied. */
export async function shareApp(): Promise<ShareOutcome> {
  const url = `${window.location.origin}${import.meta.env.BASE_URL}`;
  const payload = {
    title: APP_NAME,
    text: `${APP_NAME} — measured recipes for 180 bar drinks.`,
    url,
  };
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share(payload);
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  return (await copyText(url)) ? "copied" : "failed";
}

export async function shareDrink(drink: Pick<Drink, "name" | "slug" | "description">): Promise<ShareOutcome> {
  const url = drinkUrl(drink);
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `${drink.name} · ${APP_NAME}`,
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
