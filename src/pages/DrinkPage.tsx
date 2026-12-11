import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FavoriteButton } from "../components/FavoriteButton";
import { PhotoStage } from "../components/PhotoStage";
import { useAppState } from "../context/AppState";
import { getDrink } from "../lib/catalog";
import { recipeErrorHref, suggestDrinkHref } from "../lib/feedback";
import { formatMeasure } from "../lib/format";
import { isAvailable, missingIngredients } from "../lib/matching";
import { NotFoundPage } from "./NotFoundPage";

export function DrinkPage() {
  const { slug } = useParams();
  const drink = getDrink(slug);
  const { units, favoriteSet, toggleFavorite, cabinet, cabinetSet } = useAppState();
  const [shot, setShot] = useState<1 | 2>(1);

  if (!drink) return <NotFoundPage />;

  const missing = missingIngredients(drink, cabinetSet);
  const showMatch = cabinet.length > 0;

  return (
    <article className="page drink-page">
      <p className="back-line">
        <Link to="/">All drinks</Link>
      </p>
      <div className="drink-layout">
        <PhotoStage
          drink={drink}
          shot={shot}
          priority
          onToggle={() => setShot((current) => (current === 1 ? 2 : 1))}
        />
        <div className="drink-copy">
          <div className="title-row">
            <div>
              <p className="eyebrow">
                {drink.style} · {drink.spiritFamily} · #{drink.rank}
              </p>
              <h1>{drink.name}</h1>
            </div>
            <FavoriteButton
              active={favoriteSet.has(drink.slug)}
              onToggle={() => toggleFavorite(drink.slug)}
              label={drink.name}
            />
          </div>
          <p className="lede">{drink.description}</p>
          <ul className="meta-row">
            <li>{drink.method}</li>
            <li>{drink.difficulty}</li>
            <li>{drink.prepMinutes} min</li>
            <li>{drink.ice}</li>
          </ul>
          <ul className="tag-row">
            {drink.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {showMatch && missing.length === 0 && (
            <p className="match-banner good">You can make this with what's in your bar.</p>
          )}
          {showMatch && missing.length === 1 && (
            <p className="match-banner close">One ingredient away: {missing[0].name}.</p>
          )}
          {showMatch && missing.length > 1 && (
            <p className="match-banner">Missing {missing.length} ingredients from your bar.</p>
          )}
          {!showMatch && (
            <p className="match-banner">
              <Link to="/bar">Stock My Bar</Link> to see if you can make this tonight.
            </p>
          )}

          <section>
            <div className="section-heading">
              <h2>Ingredients</h2>
              <p className="fine-print">1 oz = 30 ml</p>
            </div>
            <ul className="ingredient-list">
              {drink.ingredients.map((ingredient, index) => {
                const have = isAvailable(ingredient, cabinetSet);
                const needed = ingredient.counts && !ingredient.optional;
                return (
                  <li key={`${ingredient.name}-${index}`}>
                    <span className="measure">
                      {ingredient.oz != null
                        ? formatMeasure(ingredient.oz, null, units)
                        : ingredient.label || "—"}
                    </span>
                    <span className="ingredient-name">
                      {ingredient.name}
                      {ingredient.oz != null && ingredient.label ? ` · ${ingredient.label}` : ""}
                      {ingredient.optional && <em> optional</em>}
                      {showMatch && needed && have && <em className="have"> in your bar</em>}
                      {showMatch && needed && !have && <em className="miss"> need this</em>}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="fine-print">Glass: {drink.glassware}</p>
            <p className="fine-print">Garnish: {drink.garnish}</p>
          </section>

          <section>
            <h2>Method</h2>
            <ol className="step-list">
              {drink.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>

          <aside className="tip">
            <p className="eyebrow">Bartender tip</p>
            <p>{drink.tip}</p>
          </aside>

          <div className="button-row drink-actions">
            <Link to={`/make/${drink.slug}`} className="button">
              Make it now
            </Link>
            <a className="button button-ghost" href={recipeErrorHref(drink.name, drink.slug)}>
              Report a recipe error
            </a>
            <a className="button button-ghost" href={suggestDrinkHref(drink.name)}>
              Suggest a drink
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
