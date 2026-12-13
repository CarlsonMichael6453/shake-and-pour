import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useNavigationType } from "react-router-dom";
import { CopyMessageButton } from "../components/CopyMessageButton";
import { DrinkCard } from "../components/DrinkCard";
import { useGlossary } from "../components/GlossaryDrawer";
import { useAppState } from "../context/AppState";
import {
  CATEGORY_FILTERS,
  SPIRIT_FILTERS,
  drinkImage,
  drinkOfTheDay,
  drinks,
  matchesQuery,
  matchesSpirit,
} from "../lib/catalog";
import { missingIngredients } from "../lib/matching";
import { suggestDrinkBody, suggestDrinkHref } from "../lib/feedback";
import { motionNeedsPermission, motionSupported, requestMotionAccess, useShake } from "../lib/motion";
import { playRattle, unlockSound } from "../lib/sound";
import { usePageTitle } from "../lib/title";

type CategoryFilter = (typeof CATEGORY_FILTERS)[number];
type FamilyFilter = (typeof SPIRIT_FILTERS)[number];

// "ready" keeps the drinks the shelf can make tonight, "favorites" the hearted ones.
const SHOW_FILTERS = ["all", "ready", "favorites"] as const;
type ShowFilter = (typeof SHOW_FILTERS)[number];

interface FinderState {
  query: string;
  category: CategoryFilter;
  family: FamilyFilter;
  show: ShowFilter;
  kidsOnly: boolean;
}

// The search and filters are remembered for this visit, so pressing Back from
// a drink returns to the same list instead of a cleared one.
const FINDER_KEY = "shake-pour:finder";
const EMPTY_FINDER: FinderState = { query: "", category: "All", family: "All", show: "all", kidsOnly: false };

function loadFinder(): FinderState {
  try {
    const raw = sessionStorage.getItem(FINDER_KEY);
    if (!raw) return EMPTY_FINDER;
    const value = JSON.parse(raw) as Partial<Record<keyof FinderState, unknown>> | null;
    if (!value || typeof value !== "object") return EMPTY_FINDER;
    return {
      query: typeof value.query === "string" ? value.query.slice(0, 80) : "",
      category: CATEGORY_FILTERS.find((item) => item === value.category) ?? "All",
      family: SPIRIT_FILTERS.find((item) => item === value.family) ?? "All",
      show: SHOW_FILTERS.find((item) => item === value.show) ?? "all",
      kidsOnly: value.kidsOnly === true,
    };
  } catch {
    return EMPTY_FINDER;
  }
}

function saveFinder(state: FinderState) {
  try {
    sessionStorage.setItem(FINDER_KEY, JSON.stringify(state));
  } catch {
    // Private mode and full storage should not take the app down.
  }
}

export function HomePage() {
  usePageTitle();
  const featured = useMemo(() => drinkOfTheDay(), []);
  const { openGlossary } = useGlossary();
  const { cabinet, cabinetSet, favoriteSet } = useAppState();
  const navigate = useNavigate();
  // Restore the last search only when arriving with Back (or a reload).
  // Opening Discover from a link or tab starts with the full list.
  const cameBack = useNavigationType() === "POP";
  const [initial] = useState<FinderState>(() => (cameBack ? loadFinder() : EMPTY_FINDER));
  const [shaking, setShaking] = useState(false);
  const [query, setQuery] = useState(initial.query);
  const [category, setCategory] = useState<CategoryFilter>(initial.category);
  const [family, setFamily] = useState<FamilyFilter>(initial.family);
  const [show, setShow] = useState<ShowFilter>(initial.show);
  const [kidsOnly, setKidsOnly] = useState(initial.kidsOnly);
  // Phones that hand over motion without asking (Android) are ready at once.
  // iPhones ask first, and only after a tap.
  const [motionReady, setMotionReady] = useState(
    () => motionSupported() && !motionNeedsPermission(),
  );
  const leaving = useRef<number | null>(null);

  useEffect(() => {
    saveFinder({ query, category, family, show, kidsOnly });
  }, [query, category, family, show, kidsOnly]);

  useEffect(() => {
    return () => {
      if (leaving.current != null) window.clearTimeout(leaving.current);
    };
  }, []);

  const mocktailsOnly = category === "Mocktail";

  const results = useMemo(() => {
    return drinks
      .filter((drink) => (category === "All" ? true : drink.filterCategory === category))
      .filter((drink) => matchesSpirit(drink, family))
      .filter((drink) => {
        if (show === "ready") return missingIngredients(drink, cabinetSet).length === 0;
        if (show === "favorites") return favoriteSet.has(drink.slug);
        return true;
      })
      .filter((drink) => (kidsOnly ? drink.kidFriendly === true : true))
      .filter((drink) => matchesQuery(drink, query))
      .sort((a, b) => a.rank - b.rank);
  }, [category, family, kidsOnly, query, show, cabinetSet, favoriteSet]);

  const filtering =
    query.trim().length > 0 || category !== "All" || family !== "All" || show !== "all" || kidsOnly;

  function chooseCategory(next: CategoryFilter) {
    setCategory(next);
  }

  const surprise = useCallback(() => {
    if (shaking) return;
    setShaking(true);
    playRattle(550);
    // Prefer a drink they can pour tonight, then one that's a bottle away,
    // then anything on the board.
    const readyPool = drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 0);
    const closePool = drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 1);
    const pool =
      cabinetSet.size > 0 && readyPool.length > 0
        ? readyPool
        : cabinetSet.size > 0 && closePool.length > 0
          ? closePool
          : drinks;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    leaving.current = window.setTimeout(() => navigate(`/drink/${pick.slug}`), 550);
  }, [cabinetSet, navigate, shaking]);

  // Shaking the phone does the same as the button.
  useShake(surprise, motionReady);

  function onSurpriseTap() {
    unlockSound();
    if (!motionReady && motionSupported()) {
      // The tap is the moment an iPhone lets us ask for the motion sensor.
      void requestMotionAccess().then((granted) => {
        if (granted) setMotionReady(true);
      });
    }
    surprise();
  }

  let emptyTitle = "Nothing on the back bar matches.";
  let emptyText = "Try another spirit, or tell us the drink you wish were here.";
  if (show === "ready" && cabinet.length === 0) {
    emptyTitle = "Your shelf is empty.";
    emptyText = "Tick the bottles you own in My Bar and the drinks you can pour tonight show up here.";
  } else if (show === "ready") {
    emptyTitle = "Nothing here is fully stocked yet.";
    emptyText = "My Bar shows which single bottle would open the most drinks.";
  } else if (show === "favorites" && favoriteSet.size === 0) {
    emptyTitle = "No favorites yet.";
    emptyText = "Tap the heart on any drink to keep it here.";
  }

  return (
    <div className="page discover-page">
      {!filtering && (
        <section className="feature">
          <img src={drinkImage(featured, 2)} alt="" width={1024} height={1024} />
          <div className="feature-copy">
            <p className="eyebrow">Drink of the day</p>
            <h1>{featured.name}</h1>
            <p>{featured.description}</p>
            <div className="button-row">
              <Link to={`/drink/${featured.slug}`} className="button">
                Open the recipe
              </Link>
              <Link to={`/make/${featured.slug}`} className="button button-ghost">
                Make it now
              </Link>
              <button
                type="button"
                className={`button button-ghost${shaking ? " is-shaking" : ""}`}
                onClick={onSurpriseTap}
              >
                Shake for a surprise
              </button>
            </div>
            {motionSupported() && (
              <p className="fine-print motion-hint">
                {motionReady
                  ? "Or give your phone a shake."
                  : "Tap it once, and after that a shake of your phone works too."}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="finder">
        <label className="search">
          <span className="sr-only">Search drinks</span>
          <input
            id="drink-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a drink, spirit, or ingredient"
            autoComplete="off"
          />
        </label>
        <div className="quick-row" role="toolbar" aria-label="Quick filters">
          <button
            type="button"
            className={`quick-toggle${show === "ready" ? " is-on" : ""}`}
            aria-pressed={show === "ready"}
            onClick={() => setShow(show === "ready" ? "all" : "ready")}
          >
            Ready in my bar
          </button>
          <button
            type="button"
            className={`quick-toggle${show === "favorites" ? " is-on" : ""}`}
            aria-pressed={show === "favorites"}
            onClick={() => setShow(show === "favorites" ? "all" : "favorites")}
          >
            Favorites
          </button>
          <button
            type="button"
            className={`quick-toggle mocktail-toggle${mocktailsOnly ? " is-on" : ""}`}
            aria-pressed={mocktailsOnly}
            onClick={() => chooseCategory(mocktailsOnly ? "All" : "Mocktail")}
          >
            Mocktails only
          </button>
          <button
            type="button"
            className={`quick-toggle kid-toggle${kidsOnly ? " is-on" : ""}`}
            aria-pressed={kidsOnly}
            onClick={() => setKidsOnly((on) => !on)}
          >
            Kid-friendly
          </button>
        </div>
      </div>

      <div className="chip-row" role="toolbar" aria-label="Drink style">
        {CATEGORY_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "is-on" : ""}
            aria-pressed={category === item}
            onClick={() => chooseCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="chip-row" role="toolbar" aria-label="Base spirit">
        {SPIRIT_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={family === item ? "is-on" : ""}
            aria-pressed={family === item}
            onClick={() => setFamily(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="result-line">
        <p>
          {results.length} drink{results.length === 1 ? "" : "s"}
        </p>
        <div className="result-links">
          <button type="button" className="text-button" onClick={openGlossary}>
            Bartender glossary
          </button>
          <a href={suggestDrinkHref()}>Suggest a drink</a>
          <CopyMessageButton text={suggestDrinkBody()} compact />
        </div>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>{emptyTitle}</h2>
          <p>{emptyText}</p>
          {show === "ready" ? (
            <Link className="button" to="/bar">
              Open My Bar
            </Link>
          ) : show === "favorites" && favoriteSet.size === 0 ? (
            <button type="button" className="button" onClick={() => setShow("all")}>
              Show every drink
            </button>
          ) : (
            <div className="button-row">
              <a className="button" href={suggestDrinkHref()}>
                Suggest a drink
              </a>
              <CopyMessageButton text={suggestDrinkBody()} />
            </div>
          )}
        </div>
      ) : (
        <div className="drink-grid">
          {results.map((drink) => (
            <DrinkCard key={drink.slug} drink={drink} />
          ))}
        </div>
      )}
    </div>
  );
}
