import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PhotoStage } from "../components/PhotoStage";
import { ReviewPrompt } from "../components/ReviewPrompt";
import { TechniqueTimer } from "../components/TechniqueTimer";
import { useAppState } from "../context/AppState";
import { getDrink } from "../lib/catalog";
import { formatMeasure } from "../lib/format";
import { BADGES } from "../lib/progress";
import type { CompletionResult } from "../types";
import { NotFoundPage } from "./NotFoundPage";

export function MakePage() {
  const { slug } = useParams();
  const drink = getDrink(slug);
  const { units, completeDrink } = useAppState();
  const [shot, setShot] = useState<1 | 2>(1);
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [shaking, setShaking] = useState(false);
  const [result, setResult] = useState<CompletionResult | null>(null);
  const finishing = useRef(false);

  if (!drink) return <NotFoundPage />;

  if (result) {
    const badges = BADGES.filter((badge) => result.newBadgeIds.includes(badge.id));
    return (
      <div className="page cheers-page">
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <p className="eyebrow">Cheers!</p>
        <h1>Drink mastered!</h1>
        <p className="lede">
          {drink.name}
          {result.timesMade > 1 ? ` — pour number ${result.timesMade}.` : " is yours."}
        </p>
        <p className="xp-gain">+{result.xpGained} XP</p>
        {badges.length > 0 && (
          <ul className="new-badges">
            {badges.map((badge) => (
              <li key={badge.id}>
                <strong>{badge.name}</strong>
                <span>{badge.description}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="button-row">
          <Link to={`/drink/${drink.slug}`} className="button">
            Back to the recipe
          </Link>
          <Link to="/" className="button button-ghost">
            Find another
          </Link>
        </div>
        {result.showReview && <ReviewPrompt />}
      </div>
    );
  }

  const last = drink.steps.length - 1;
  const readyCount = drink.ingredients.filter((_, index) => checked[index]).length;
  const showTimer = drink.timer?.step === step;

  return (
    <div className="page make-page">
      <header className="make-top">
        <Link to={`/drink/${drink.slug}`}>Close</Link>
        <span>
          Step {step + 1} of {drink.steps.length}
        </span>
        <button type="button" onClick={() => setShot((current) => (current === 1 ? 2 : 1))}>
          {shot === 1 ? "Bar scene" : "Studio"}
        </button>
      </header>
      <PhotoStage
        drink={drink}
        shot={shot}
        shaking={shaking && drink.timer?.verb === "shake"}
        onToggle={() => setShot((current) => (current === 1 ? 2 : 1))}
      />
      <div className="step-card" key={step}>
        <p className="eyebrow">
          {drink.method} · {drink.glassware}
        </p>
        <h1>{drink.steps[step]}</h1>
        {showTimer && drink.timer && (
          <TechniqueTimer
            verb={drink.timer.verb}
            seconds={drink.timer.seconds}
            onRunningChange={setShaking}
          />
        )}
        <details className="mise" open={step === 0}>
          <summary>
            Ingredients {readyCount}/{drink.ingredients.length}
          </summary>
          <ul>
            {drink.ingredients.map((ingredient, index) => (
              <li key={`${ingredient.name}-${index}`}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[index])}
                    onChange={() =>
                      setChecked((current) => ({ ...current, [index]: !current[index] }))
                    }
                  />
                  <span>
                    {ingredient.oz != null && (
                      <strong>{formatMeasure(ingredient.oz, null, units)} </strong>
                    )}
                    {ingredient.name}
                    {ingredient.label ? ` · ${ingredient.label}` : ""}
                    {ingredient.optional ? " (optional)" : ""}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <footer className="make-nav">
        <button type="button" className="button button-ghost" disabled={step === 0} onClick={() => setStep((current) => current - 1)}>
          Back
        </button>
        {step < last ? (
          <button type="button" className="button" onClick={() => setStep((current) => current + 1)}>
            Next step
          </button>
        ) : (
          <button
            type="button"
            className="button"
            onClick={() => {
              if (finishing.current) return;
              finishing.current = true;
              setResult(completeDrink(drink.slug));
            }}
          >
            I made this
          </button>
        )}
      </footer>
    </div>
  );
}
