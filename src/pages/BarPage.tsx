import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DrinkCard } from "../components/DrinkCard";
import { useAppState } from "../context/AppState";
import { GROUP_LABELS, cabinet, drinks, normalizeSearch, starterBar } from "../lib/catalog";
import { ingredientIds, missingIngredients } from "../lib/matching";
import { usePageTitle } from "../lib/title";
import type { CabinetGroup } from "../types";

const GROUPS: CabinetGroup[] = ["spirit", "wine", "liqueur", "mixer", "pantry"];

export function BarPage() {
  const { cabinet: ownedIds, cabinetSet, toggleCabinet, replaceCabinet } = useAppState();
  const [query, setQuery] = useState("");
  const needle = normalizeSearch(query);
  // Phones start collapsed so the summary and the jump button stay in reach.
  const [openGroups, setOpenGroups] = useState<Partial<Record<CabinetGroup, boolean>>>(() => {
    const narrow = typeof window !== "undefined" && window.matchMedia("(max-width: 759px)").matches;
    return Object.fromEntries(GROUPS.map((group) => [group, !narrow]));
  });
  usePageTitle("My Bar");

  const grouped = useMemo(() => {
    return GROUPS.map((group) => ({
      group,
      items: cabinet.filter(
        (item) =>
          item.group === group && (needle === "" || normalizeSearch(item.name).includes(needle)),
      ),
    })).filter((section) => section.items.length > 0);
  }, [needle]);

  const ready = useMemo(
    () => drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 0),
    [cabinetSet],
  );
  // With nothing ticked, "one bottle away" would only list the one-bottle
  // shots, which reads as a mistake. Start counting once the shelf has something.
  const close = useMemo(
    () =>
      cabinetSet.size === 0
        ? []
        : drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 1),
    [cabinetSet],
  );

  // The shopping list: every bottle that single-handedly unlocks drinks,
  // biggest unlock first.
  const shopping = useMemo(() => {
    const byId = new Map<string, { id: string; name: string; drinks: string[] }>();
    for (const drink of close) {
      for (const ingredient of missingIngredients(drink, cabinetSet)) {
        const candidate = ingredientIds(ingredient).find((id) => !cabinetSet.has(id));
        if (!candidate) continue;
        const entry = byId.get(candidate) ?? {
          id: candidate,
          name: cabinet.find((item) => item.id === candidate)?.name ?? ingredient.name,
          drinks: [],
        };
        entry.drinks.push(drink.name);
        byId.set(candidate, entry);
      }
    }
    return [...byId.values()].sort(
      (a, b) => b.drinks.length - a.drinks.length || a.name.localeCompare(b.name),
    );
  }, [close, cabinetSet]);

  const selectedByGroup = useMemo(() => {
    const counts = new Map<CabinetGroup, number>();
    for (const group of GROUPS) counts.set(group, 0);
    for (const item of cabinet) {
      if (cabinetSet.has(item.id)) counts.set(item.group, (counts.get(item.group) ?? 0) + 1);
    }
    return counts;
  }, [cabinetSet]);

  return (
    <div className="page bar-page">
      <header className="page-intro">
        <p className="eyebrow">Cabinet matcher</p>
        <h1>My Bar</h1>
        <p>
          Check off what you actually have. We'll show the drinks you can pour tonight, and the
          ones that are a single bottle away.
        </p>
      </header>

      <div className="bar-sticky">
        <div className="stat-row">
          <div>
            <strong>{ready.length}</strong>
            <span>Ready now</span>
          </div>
          <div>
            <strong>{close.length}</strong>
            <span>One away</span>
          </div>
          <div>
            <strong>{ownedIds.length}</strong>
            <span>On the shelf</span>
          </div>
        </div>
        {ready.length > 0 && (
          <button
            type="button"
            className="button button-ghost"
            onClick={() => document.getElementById("ready-now")?.scrollIntoView({ behavior: "smooth" })}
          >
            Jump to Ready Now
          </button>
        )}
      </div>

      <div className="button-row">
        <button
          type="button"
          className="button"
          // Add the starter bottles to the shelf; never untick what's already there.
          onClick={() => replaceCabinet([...ownedIds, ...starterBar])}
        >
          Stock a starter bar
        </button>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => {
            if (window.confirm("Untick everything on your shelf?")) replaceCabinet([]);
          }}
          disabled={ownedIds.length === 0}
        >
          Clear the shelf
        </button>
      </div>

      <label className="search">
        <span className="sr-only">Search your bottles</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a bottle or mixer"
        />
      </label>

      {grouped.map((section) => {
        const selected = selectedByGroup.get(section.group) ?? 0;
        const expanded = needle !== "" || Boolean(openGroups[section.group]);
        return (
          <details
            key={section.group}
            className="cabinet-group"
            open={expanded}
            onToggle={(event) => {
              if (needle) return;
              const isOpen = event.currentTarget.open;
              setOpenGroups((current) => ({ ...current, [section.group]: isOpen }));
            }}
          >
            <summary>
              <h2>{GROUP_LABELS[section.group]}</h2>
              <span className="group-count">
                {selected} selected
              </span>
            </summary>
            <ul>
              {section.items.map((item) => {
                const on = cabinetSet.has(item.id);
                return (
                  <li key={item.id}>
                    <label>
                      <input type="checkbox" checked={on} onChange={() => toggleCabinet(item.id)} />
                      <span>{item.name}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}

      <section className="match-section" id="ready-now">
        <div className="section-heading">
          <h2>Ready right now</h2>
          <Link to="/">Browse all</Link>
        </div>
        {ready.length === 0 ? (
          <p className="empty-inline">Nothing is fully stocked yet. A starter bar unlocks the classics.</p>
        ) : (
          <div className="drink-grid">
            {ready.map((drink) => (
              <DrinkCard key={drink.slug} drink={drink} />
            ))}
          </div>
        )}
      </section>

      <section className="match-section">
        <h2>One ingredient away</h2>
        {close.length === 0 ? (
          <p className="empty-inline">
            {ownedIds.length === 0
              ? "Tick a few bottles and the near misses show up here."
              : "No near misses. Either you're fully stocked, or a few more bottles will open the board."}
          </p>
        ) : (
          <div className="drink-grid">
            {close.map((drink) => (
              <DrinkCard key={drink.slug} drink={drink} />
            ))}
          </div>
        )}
      </section>

      <section className="match-section">
        <h2>The shopping list</h2>
        {shopping.length === 0 ? (
          <p className="empty-inline">
            {ownedIds.length === 0
              ? "Tick what you own first. Then this lists the bottles that open the most drinks."
              : "Nothing to buy right now — no drink on the board is a single bottle away."}
          </p>
        ) : (
          <ul className="shopping-list">
            {shopping.map((entry) => (
              <li key={entry.id}>
                <div>
                  <strong>{entry.name}</strong>
                  <span>{entry.drinks.join(", ")}</span>
                </div>
                <span className="shopping-count">
                  Unlocks {entry.drinks.length} drink{entry.drinks.length === 1 ? "" : "s"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
