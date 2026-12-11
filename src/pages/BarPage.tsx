import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DrinkCard } from "../components/DrinkCard";
import { useAppState } from "../context/AppState";
import { GROUP_LABELS, cabinet, drinks, starterBar } from "../lib/catalog";
import { missingIngredients } from "../lib/matching";
import type { CabinetGroup } from "../types";

const GROUPS: CabinetGroup[] = ["spirit", "wine", "liqueur", "mixer", "pantry"];

export function BarPage() {
  const { cabinet: ownedIds, cabinetSet, toggleCabinet, replaceCabinet } = useAppState();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const grouped = useMemo(() => {
    return GROUPS.map((group) => ({
      group,
      items: cabinet.filter(
        (item) => item.group === group && (needle === "" || item.name.toLowerCase().includes(needle)),
      ),
    })).filter((section) => section.items.length > 0);
  }, [needle]);

  const ready = useMemo(
    () => drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 0),
    [cabinetSet],
  );
  const close = useMemo(
    () => drinks.filter((drink) => missingIngredients(drink, cabinetSet).length === 1),
    [cabinetSet],
  );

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

      <div className="button-row">
        <button type="button" className="button" onClick={() => replaceCabinet(starterBar)}>
          Stock a starter bar
        </button>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => replaceCabinet([])}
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

      {grouped.map((section) => (
        <section key={section.group} className="cabinet-group">
          <h2>{GROUP_LABELS[section.group]}</h2>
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
        </section>
      ))}

      <section className="match-section">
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
          <p className="empty-inline">No near misses. Either you're fully stocked, or a few more bottles will open the board.</p>
        ) : (
          <div className="drink-grid">
            {close.map((drink) => (
              <DrinkCard key={drink.slug} drink={drink} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
