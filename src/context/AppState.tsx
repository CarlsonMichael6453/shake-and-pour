import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CompletionResult, MadeLog, ReviewState, UnitSystem } from "../types";
import { type ActivityState, recordActivity } from "../lib/activity";
import { earnedBadgeIds, totalXp, xpGainForNextMake } from "../lib/progress";
import { setSoundEnabled } from "../lib/sound";
import {
  REVIEW_INTERVAL_MS,
  clearSavedProgress,
  loadActivity,
  loadCabinet,
  loadFavorites,
  loadMade,
  loadReview,
  loadSound,
  loadUnits,
  loadWelcomed,
  saveActivity,
  saveCabinet,
  saveFavorites,
  saveMade,
  saveReview,
  saveSound,
  saveUnits,
  saveWelcomed,
} from "../lib/storage";

interface AppStateValue {
  units: UnitSystem;
  setUnits: (units: UnitSystem) => void;
  sound: boolean;
  setSound: (on: boolean) => void;
  /** False until the first-visit notice (legal drinking age) is accepted. */
  welcomed: boolean;
  acceptWelcome: () => void;
  /** How many drinks the open recipe is multiplied for (1 unless changed). */
  servingsFor: (slug: string) => number;
  setServings: (slug: string, count: number) => void;
  cabinet: string[];
  cabinetSet: Set<string>;
  toggleCabinet: (id: string) => void;
  replaceCabinet: (ids: string[]) => void;
  favorites: string[];
  favoriteSet: Set<string>;
  toggleFavorite: (slug: string) => void;
  made: MadeLog;
  activity: ActivityState;
  completeDrink: (slug: string) => CompletionResult;
  resetProgress: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [units, setUnitsState] = useState<UnitSystem>(loadUnits);
  const [sound, setSoundState] = useState<boolean>(loadSound);
  const [welcomed, setWelcomed] = useState<boolean>(loadWelcomed);
  // Remembered for one drink at a time and not saved: the next recipe you
  // open starts back at a single drink.
  const [servings, setServingsState] = useState<{ slug: string; count: number }>({
    slug: "",
    count: 1,
  });
  const [cabinet, setCabinet] = useState<string[]>(loadCabinet);
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [made, setMade] = useState<MadeLog>(loadMade);
  const [activity, setActivity] = useState<ActivityState>(loadActivity);
  const [review, setReview] = useState<ReviewState>(loadReview);

  const setUnits = useCallback((next: UnitSystem) => {
    setUnitsState(next);
    saveUnits(next);
  }, []);

  const setSound = useCallback((on: boolean) => {
    setSoundState(on);
    setSoundEnabled(on);
    saveSound(on);
  }, []);

  const acceptWelcome = useCallback(() => {
    setWelcomed(true);
    saveWelcomed();
  }, []);

  const servingsFor = useCallback(
    (slug: string) => (servings.slug === slug ? servings.count : 1),
    [servings],
  );

  const setServings = useCallback((slug: string, count: number) => {
    setServingsState({ slug, count });
  }, []);

  const toggleCabinet = useCallback((id: string) => {
    setCabinet((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      saveCabinet(next);
      return next;
    });
  }, []);

  const replaceCabinet = useCallback((ids: string[]) => {
    const unique = [...new Set(ids)];
    setCabinet(unique);
    saveCabinet(unique);
  }, []);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      saveFavorites(next);
      return next;
    });
  }, []);

  const completeDrink = useCallback(
    (slug: string): CompletionResult => {
      const previous = made[slug]?.count ?? 0;
      const nextLog: MadeLog = {
        ...made,
        [slug]: { count: previous + 1, lastMadeAt: new Date().toISOString() },
      };
      const before = new Set(earnedBadgeIds(made, favorites, cabinet));
      const after = earnedBadgeIds(nextLog, favorites, cabinet);
      const newBadgeIds = after.filter((id) => !before.has(id));
      const totalCompletions = Object.values(nextLog).reduce((sum, entry) => sum + entry.count, 0);
      const due =
        review.lastPromptAt == null || Date.now() - review.lastPromptAt >= REVIEW_INTERVAL_MS;
      const showReview = totalCompletions >= 2 && due;
      if (showReview) {
        const nextReview = { lastPromptAt: Date.now() };
        setReview(nextReview);
        saveReview(nextReview);
      }
      const nextActivity = recordActivity(activity);
      setMade(nextLog);
      saveMade(nextLog);
      setActivity(nextActivity);
      saveActivity(nextActivity);
      return {
        xpGained: xpGainForNextMake(previous),
        totalXp: totalXp(nextLog),
        newBadgeIds,
        showReview,
        timesMade: previous + 1,
      };
    },
    [activity, cabinet, favorites, made, review.lastPromptAt],
  );

  const resetProgress = useCallback(() => {
    clearSavedProgress();
    setCabinet([]);
    setFavorites([]);
    setMade({});
    setActivity({ dates: [], week: "", weekCount: 0 });
    setReview({ lastPromptAt: null });
  }, []);

  const value = useMemo<AppStateValue>(
    () => ({
      units,
      setUnits,
      sound,
      setSound,
      welcomed,
      acceptWelcome,
      servingsFor,
      setServings,
      cabinet,
      cabinetSet: new Set(cabinet),
      toggleCabinet,
      replaceCabinet,
      favorites,
      favoriteSet: new Set(favorites),
      toggleFavorite,
      made,
      activity,
      completeDrink,
      resetProgress,
    }),
    [
      units,
      setUnits,
      sound,
      setSound,
      welcomed,
      acceptWelcome,
      servingsFor,
      setServings,
      cabinet,
      toggleCabinet,
      replaceCabinet,
      favorites,
      toggleFavorite,
      made,
      activity,
      completeDrink,
      resetProgress,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateValue {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used within AppStateProvider");
  return value;
}
