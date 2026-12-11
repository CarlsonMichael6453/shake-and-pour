import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DrinkCard } from "../components/DrinkCard";
import { useAppState } from "../context/AppState";
import {
  CATEGORY_FILTERS,
  SPIRIT_FILTERS,
  drinkImage,
  drinkOfTheDay,
  drinks,
  matchesQuery,
} from "../lib/catalog";
import { missingIngredients } from "../lib/matching";
import { suggestDrinkHref } from "../lib/feedback";

export function HomePage() {
  const featured = useMemo(() => drinkOfTheDay(), []);
  const { cabinetSet } = useAppState();
  const navigate = useNavigate();
  const [shaking, setShaking] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORY_FILTERS)[number]>("All");
  const [family, setFamily] = useState<(typeof SPIRIT_FILTERS)[number]>("All");
  const mocktailsOnly = category === "Mocktail";

  const results = useMemo(() => {
    return drinks
      .filter((drink) => (category === "All" ? true : drink.filterCategory === category))
      .filter((drink) => (family === "All" ? true : drink.spiritFamily === family))
      .filter((drink) => matchesQuery(drink, query))
      .sort((a, b) => a.rank - b.rank);
  }, [category, family, query]);

  const filtering = query.trim().length > 0 || category !== "All" || family !== "All";

  function chooseCategory(next: (typeof CATEGORY_FILTERS)[number]) {
    setCategory(next);
  }

  function surprise() {
    if (shaking) return;
    setShaking(true);
    // Prefer a drink he can pour tonight, then one that's a bottle away,
    // then anything on the board.
    const readyPool = drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 0);
    const closePool = drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 1);
    const pool = readyPool.length > 0 ? readyPool : closePool.length > 0 ? closePool : drinks;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    window.setTimeout(() => navigate(`/drink/${pick.slug}`), 550);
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
                onClick={surprise}
              >
                Shake for a surprise
              </button>
            </div>
          </div>
        </section>
      )}

      <div className="finder">
        <label className="search">
          <span className="sr-only">Search drinks</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a drink, spirit, or ingredient"
            autoComplete="off"
          />
        </label>
        <button
          type="button"
          className={`mocktail-toggle${mocktailsOnly ? " is-on" : ""}`}
          aria-pressed={mocktailsOnly}
          onClick={() => chooseCategory(mocktailsOnly ? "All" : "Mocktail")}
        >
          Mocktails only
        </button>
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
        <a href={suggestDrinkHref()}>Suggest a drink</a>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>Nothing on the back bar matches.</h2>
          <p>Try another spirit, or tell us the drink you wish were here.</p>
          <a className="button" href={suggestDrinkHref()}>
            Suggest a drink
          </a>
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
