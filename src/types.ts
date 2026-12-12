export type UnitSystem = "oz" | "ml";

export type Method =
  | "Shaken"
  | "Stirred"
  | "Built"
  | "Muddled"
  | "Blended"
  | "Layered"
  | "Swizzled";

export type Difficulty = "Easy" | "Medium" | "Pro";

export type FilterCategory = "Cocktail" | "Highball" | "Shot" | "Mocktail";

export type CabinetGroup = "spirit" | "wine" | "liqueur" | "mixer" | "pantry";

export type TimerVerb = "shake" | "stir" | "blend" | "muddle" | "swizzle";

export interface Ingredient {
  id: string | null;
  name: string;
  oz: number | null;
  label: string | null;
  optional: boolean;
  counts: boolean;
  anyOf: string[] | null;
}

export interface TimerSpec {
  step: number;
  verb: TimerVerb;
  seconds: number;
}

export interface Drink {
  rank: number;
  name: string;
  slug: string;
  category: string;
  style: string;
  filterCategory: FilterCategory;
  baseSpirit: string;
  spiritFamily: string;
  description: string;
  glassware: string;
  garnish: string;
  appearance: string;
  method: Method;
  ice: string;
  difficulty: Difficulty;
  prepMinutes: number;
  tags: string[];
  /** True for the colorful drinks meant for kids, not every zero-proof drink. */
  kidFriendly?: boolean;
  /** 1 when the drink has only a studio photo. Missing means both shots exist. */
  photoCount?: 1 | 2;
  ingredients: Ingredient[];
  steps: string[];
  timer: TimerSpec | null;
  tip: string;
  /** Recipe-specific swaps, written for this drink. */
  substitutions?: string[];
}

export interface CabinetItem {
  id: string;
  name: string;
  group: CabinetGroup;
}

export interface Catalog {
  cabinet: CabinetItem[];
  starterBar: string[];
  drinks: Drink[];
}

export interface MadeEntry {
  count: number;
  lastMadeAt: string;
}

export type MadeLog = Record<string, MadeEntry>;

export interface ReviewState {
  lastPromptAt: number | null;
}

export interface CompletionResult {
  xpGained: number;
  totalXp: number;
  newBadgeIds: string[];
  showReview: boolean;
  timesMade: number;
}
