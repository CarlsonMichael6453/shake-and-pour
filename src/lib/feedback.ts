import { APP_NAME, APP_VERSION, FEEDBACK_EMAIL } from "../config";

export function deviceDetails(): string {
  const nav = typeof navigator === "undefined" ? null : navigator;
  const screenInfo = typeof screen === "undefined" ? "" : `${screen.width}x${screen.height}`;
  const viewport =
    typeof window === "undefined" ? "" : `${window.innerWidth}x${window.innerHeight}`;
  return [
    `App version: ${APP_VERSION}`,
    `User agent: ${nav?.userAgent ?? "unknown"}`,
    `Platform: ${nav?.platform ?? "unknown"}`,
    `Language: ${nav?.language ?? "unknown"}`,
    `Screen: ${screenInfo || "unknown"}`,
    `Viewport: ${viewport || "unknown"}`,
  ].join("\n");
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function feedbackBody(input: {
  sentiment: "up" | "down";
  stars: number;
  message: string;
  email: string;
}): string {
  return [
    `${APP_NAME} feedback`,
    `Sentiment: ${input.sentiment === "up" ? "thumbs up" : "thumbs down"}`,
    `Rating: ${input.stars > 0 ? `${input.stars}/5` : "not set"}`,
    "",
    input.message.trim() || "(no written note)",
    "",
    input.email.trim() ? `Reply email: ${input.email.trim()}` : "Reply email: not provided",
    "",
    deviceDetails(),
  ].join("\n");
}

export function recipeErrorBody(drinkName: string, slug: string): string {
  return [
    "I'd like to report a recipe error.",
    "",
    `Drink: ${drinkName} (${slug})`,
    "",
    "What looks wrong:",
    "",
    deviceDetails(),
  ].join("\n");
}

export function recipeErrorHref(drinkName: string, slug: string): string {
  return mailtoLink(`Recipe error: ${drinkName}`, recipeErrorBody(drinkName, slug));
}

export function suggestDrinkBody(drinkName?: string): string {
  const lines = ["I'd like to suggest a drink.", ""];
  if (drinkName) {
    lines.push(`I was looking at: ${drinkName}`, "");
  }
  lines.push("Drink idea:", "", deviceDetails());
  return lines.join("\n");
}

export function suggestDrinkHref(drinkName?: string): string {
  return mailtoLink(`Suggest a drink — ${APP_NAME}`, suggestDrinkBody(drinkName));
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}
