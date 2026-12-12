import type { Drink } from "../types";

export interface SwapTip {
  id: string;
  title: string;
  body: string;
}

function ingredientIds(drink: Drink): Set<string> {
  const ids = new Set<string>();
  for (const ingredient of drink.ingredients) {
    if (ingredient.id) ids.add(ingredient.id);
    for (const id of ingredient.anyOf ?? []) ids.add(id);
  }
  return ids;
}

interface Rule {
  id: string;
  title: string;
  body: string;
  when: (ids: Set<string>, drink: Drink) => boolean;
}

const RULES: Rule[] = [
  {
    id: "campari-aperol",
    title: "Campari → Aperol",
    body: "If Campari tastes too bitter, use the same amount of Aperol. It is milder and sweeter, and it still tastes of orange.",
    when: (ids) => ids.has("campari"),
  },
  {
    id: "simple-syrup",
    title: "Simple syrup is 1:1",
    body: "Simple syrup is equal parts sugar and water. Stir sugar into the same amount of hot water until it dissolves, then let it cool. It keeps in the fridge.",
    when: (ids) => ids.has("simple"),
  },
  {
    id: "fresh-citrus",
    title: "Fresh lemon and lime",
    body: "Juice the citrus when you make the drink. Roll the fruit on the counter first and it gives more juice. Bottled juice tastes flatter.",
    when: (ids) => ids.has("lemon") || ids.has("lime"),
  },
  {
    id: "bourbon-rye",
    title: "Bourbon ↔ rye",
    body: "Bourbon and rye can stand in for each other at the same amount. Rye is drier and spicier. Bourbon is a little rounder and sweeter.",
    when: (ids, drink) => {
      const spirit = drink.baseSpirit.toLowerCase();
      return ids.has("bourbon") || ids.has("rye") || spirit.includes("bourbon") || spirit.includes("rye");
    },
  },
  {
    id: "cointreau-triple",
    title: "Cointreau ↔ triple sec",
    body: "Cointreau and triple sec are both orange liqueurs and swap at the same measure. Cointreau is drier and a bit stronger. A basic triple sec is sweeter.",
    when: (ids) => ids.has("orange-liqueur"),
  },
  {
    id: "agave-syrup",
    title: "Agave syrup",
    body: "Agave syrup keeps a tequila or mezcal drink tasting like agave. In a pinch, simple syrup works at the same amount, with less of that cooked-agave flavor.",
    when: (ids) => ids.has("agave"),
  },
  {
    id: "egg-white",
    title: "No raw egg?",
    body: "Egg white is there for the foam. Aquafaba, the liquid from a can of chickpeas, stands in at about the same amount. Shake it without ice first, then shake again with ice.",
    when: (ids) => ids.has("egg-white"),
  },
];

/** Beginner swaps that actually apply to this recipe, most useful first. */
export function swapTips(drink: Drink): SwapTip[] {
  const written = (drink.substitutions ?? []).map((body, index) => ({
    id: `written-${index}`,
    title: "Another way",
    body,
  }));
  const ids = ingredientIds(drink);
  const generic = RULES.filter((rule) => rule.when(ids, drink)).map(({ id, title, body }) => ({
    id,
    title,
    body,
  }));
  return [...written, ...generic].slice(0, 4);
}
