import { Link } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { drinkThumb } from "../lib/catalog";
import { matchKind, missingIngredients } from "../lib/matching";
import type { Drink } from "../types";
import { FavoriteButton } from "./FavoriteButton";

function needsName(name: string): string {
  const short = name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  return short.charAt(0).toLowerCase() + short.slice(1);
}

export function DrinkCard({ drink }: { drink: Drink }) {
  const { favoriteSet, toggleFavorite, cabinet, cabinetSet } = useAppState();
  const missingItems = cabinet.length > 0 ? missingIngredients(drink, cabinetSet) : null;
  const missing = missingItems == null ? null : missingItems.length;
  const kind = missing == null ? null : matchKind(missing);
  const need = kind === "close" && missingItems?.[0] ? needsName(missingItems[0].name) : "";
  const label = [
    drink.name,
    drink.style,
    drink.spiritFamily,
    drink.method,
    kind === "ready" ? "Ready in your bar" : "",
    need ? `Needs ${need}` : "",
    drink.kidFriendly ? "Kid-friendly" : "",
  ]
    .filter(Boolean)
    .join(". ");

  return (
    <article className="drink-card">
      <Link to={`/drink/${drink.slug}`} className="drink-card-link" aria-label={label}>
        <img
          src={drinkThumb(drink)}
          alt=""
          width={480}
          height={480}
          loading="lazy"
          decoding="async"
        />
        <div className="drink-card-body">
          <p className="eyebrow">
            <span>{drink.style}</span>
            <span className="rank">#{drink.rank}</span>
          </p>
          <h3>{drink.name}</h3>
          <p className="card-meta">
            {drink.spiritFamily === "Mocktail" ? "Zero-proof" : drink.spiritFamily} · {drink.method}
          </p>
          {drink.kidFriendly && <p className="match-pill kid">Kid-friendly</p>}
          {kind === "ready" && <p className="match-pill good">Ready in your bar</p>}
          {kind === "close" && need && <p className="match-pill close">Needs: {need}</p>}
        </div>
      </Link>
      <FavoriteButton
        active={favoriteSet.has(drink.slug)}
        onToggle={() => toggleFavorite(drink.slug)}
        label={drink.name}
      />
    </article>
  );
}
