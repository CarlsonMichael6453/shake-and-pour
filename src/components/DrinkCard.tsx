import { Link } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { drinkImage } from "../lib/catalog";
import { matchKind, missingIngredients } from "../lib/matching";
import type { Drink } from "../types";
import { FavoriteButton } from "./FavoriteButton";

export function DrinkCard({ drink }: { drink: Drink }) {
  const { favoriteSet, toggleFavorite, cabinet, cabinetSet } = useAppState();
  const missing = cabinet.length > 0 ? missingIngredients(drink, cabinetSet).length : null;
  const kind = missing == null ? null : matchKind(missing);

  return (
    <article className="drink-card">
      <Link to={`/drink/${drink.slug}`} className="drink-card-link">
        <img
          src={drinkImage(drink, 1)}
          alt=""
          width={1024}
          height={1024}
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
            {drink.spiritFamily} · {drink.method}
          </p>
          {kind === "ready" && <p className="match-pill good">Ready in your bar</p>}
          {kind === "close" && <p className="match-pill close">One ingredient away</p>}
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
