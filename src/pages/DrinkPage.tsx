import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CopyMessageButton } from "../components/CopyMessageButton";
import { EggNote } from "../components/EggNote";
import { FavoriteButton } from "../components/FavoriteButton";
import { useGlossary } from "../components/GlossaryDrawer";
import { PhotoStage } from "../components/PhotoStage";
import { ServingsPicker } from "../components/ServingsPicker";
import { ShareButton } from "../components/ShareButton";
import { useAppState } from "../context/AppState";
import { drinkEyebrow, getDrink, usesRawEgg } from "../lib/catalog";
import { recipeErrorBody, recipeErrorHref, suggestDrinkBody, suggestDrinkHref } from "../lib/feedback";
import { measureParts } from "../lib/format";
import { isAvailable, missingIngredients } from "../lib/matching";
import { swapTips } from "../lib/substitutions";
import { usePageTitle } from "../lib/title";
import { NotFoundPage } from "./NotFoundPage";

export function DrinkPage() {
  const { slug } = useParams();
  const drink = getDrink(slug);
  const { units, favoriteSet, toggleFavorite, cabinet, cabinetSet, servingsFor } = useAppState();
  const { openGlossary } = useGlossary();
  const [shot, setShot] = useState<1 | 2>(1);
  usePageTitle(drink ? drink.name : "Not on the menu");

  if (!drink) return <NotFoundPage />;

  const swaps = swapTips(drink);

  const missing = missingIngredients(drink, cabinetSet);
  const showMatch = cabinet.length > 0;
  const servings = servingsFor(drink.slug);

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
              <p className="eyebrow">{drinkEyebrow(drink)}</p>
              <h1>{drink.name}</h1>
            </div>
            <FavoriteButton
              active={favoriteSet.has(drink.slug)}
              onToggle={() => toggleFavorite(drink.slug)}
              label={drink.name}
            />
          </div>
          <p className="lede">{drink.description}</p>
          <div className="button-row drink-top-actions">
            <Link to={`/make/${drink.slug}`} className="button">
              Make it now
            </Link>
            <ShareButton drink={drink} />
          </div>
          {drink.kidFriendly && <p className="match-pill kid">Kid-friendly</p>}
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
              <ServingsPicker slug={drink.slug} />
            </div>
            {servings > 1 && (
              <p className="fine-print servings-note">Amounts are for {servings} drinks.</p>
            )}
            <ul className="ingredient-list">
              {drink.ingredients.map((ingredient, index) => {
                const have = isAvailable(ingredient, cabinetSet);
                const needed = ingredient.counts && !ingredient.optional;
                const { measure, note } = measureParts(ingredient, units, servings);
                return (
                  <li key={`${ingredient.name}-${index}`}>
                    <span className="measure">{measure || "—"}</span>
                    <span className="ingredient-name">
                      {ingredient.name}
                      {note ? ` · ${note}` : ""}
                      {ingredient.optional && <em> optional</em>}
                      {showMatch && needed && have && <em className="have"> in your bar</em>}
                      {showMatch && needed && !have && <em className="miss"> need this</em>}
                    </span>
                  </li>
                );
              })}
            </ul>
            {usesRawEgg(drink) && <EggNote />}
            <p className="fine-print">Glass: {drink.glassware}</p>
            <p className="fine-print">Garnish: {drink.garnish}</p>
            <p className="fine-print">1 oz = 30 ml</p>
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

          {swaps.length > 0 && (
            <aside className="swaps">
              <p className="eyebrow">If you're new to this</p>
              <ul>
                {swaps.map((tip) => (
                  <li key={tip.id}>
                    <strong>{tip.title}</strong>
                    <span>{tip.body}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <p>
            <button type="button" className="text-button" onClick={openGlossary}>
              Bartender glossary
            </button>
          </p>

          <div className="drink-actions">
            <Link to={`/make/${drink.slug}`} className="button">
              Make it now
            </Link>
            <div className="mail-pair">
              <a className="button button-ghost" href={recipeErrorHref(drink.name, drink.slug)}>
                Report a recipe error
              </a>
              <CopyMessageButton text={recipeErrorBody(drink.name, drink.slug)} />
            </div>
            <div className="mail-pair">
              <a className="button button-ghost" href={suggestDrinkHref(drink.name)}>
                Suggest a drink
              </a>
              <CopyMessageButton text={suggestDrinkBody(drink.name)} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
