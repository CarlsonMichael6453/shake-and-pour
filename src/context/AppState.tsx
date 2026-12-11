import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CompletionResult, MadeLog, ReviewState, UnitSystem } from "../types";
import { earnedBadgeIds, totalXp, xpGainForNextMake } from "../lib/progress";
import {
  REVIEW_INTERVAL_MS,
  clearSavedProgress,
  loadCabinet,
  loadFavorites,
  loadMade,
  loadReview,
  loadUnits,
  saveCabinet,
  saveFavorites,
  saveMade,
  saveReview,
  saveUnits,
} from "../lib/storage";

interface AppStateValue {
  units: UnitSystem;
  setUnits: (units: UnitSystem) => void;
  cabinet: string[];
  cabinetSet: Set<string>;
  toggleCabinet: (id: string) => void;
  replaceCabinet: (ids: string[]) => void;
  favorites: string[];
  favoriteSet: Set<string>;
  toggleFavorite: (slug: string) => void;
  made: MadeLog;
  completeDrink: (slug: string) => CompletionResult;
  resetProgress: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [units, setUnitsState] = useState<UnitSystem>(loadUnits);
  const [cabinet, setCabinet] = useState<string[]>(loadCabinet);
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [made, setMade] = useState<MadeLog>(loadMade);
  const [review, setReview] = useState<ReviewState>(loadReview);

  const setUnits = useCallback((next: UnitSystem) => {
    setUnitsState(next);
    saveUnits(next);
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
      setMade(nextLog);
      saveMade(nextLog);
      return {
        xpGained: xpGainForNextMake(previous),
        totalXp: totalXp(nextLog),
        newBadgeIds,
        showReview,
        timesMade: previous + 1,
      };
    },
    [cabinet, favorites, made, review.lastPromptAt],
  );

  const resetProgress = useCallback(() => {
    clearSavedProgress();
    setUnitsState("oz");
    setCabinet([]);
    setFavorites([]);
    setMade({});
    setReview({ lastPromptAt: null });
  }, []);

  const value = useMemo<AppStateValue>(
    () => ({
      units,
      setUnits,
      cabinet,
      cabinetSet: new Set(cabinet),
      toggleCabinet,
      replaceCabinet,
      favorites,
      favoriteSet: new Set(favorites),
      toggleFavorite,
      made,
      completeDrink,
      resetProgress,
    }),
    [
      units,
      setUnits,
      cabinet,
      toggleCabinet,
      replaceCabinet,
      favorites,
      toggleFavorite,
      made,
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
