import { useRef, useState, type TouchEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { EggNote } from "../components/EggNote";
import { PhotoStage } from "../components/PhotoStage";
import { ReviewPrompt } from "../components/ReviewPrompt";
import { ServingsPicker } from "../components/ServingsPicker";
import { TechniqueTimer } from "../components/TechniqueTimer";
import { useAppState } from "../context/AppState";
import { getDrink, usesRawEgg } from "../lib/catalog";
import { measureParts } from "../lib/format";
import { BADGES, levelFor } from "../lib/progress";
import { playCheers, playTap } from "../lib/sound";
import { usePageTitle } from "../lib/title";
import { useScreenWakeLock } from "../lib/wakeLock";
import type { CompletionResult } from "../types";
import { NotFoundPage } from "./NotFoundPage";

export function MakePage() {
  const { slug } = useParams();
  const drink = getDrink(slug);
  const { units, completeDrink, servingsFor } = useAppState();
  const [shot, setShot] = useState<1 | 2>(1);
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  // The checklist starts open and then stays the way you leave it, instead
  // of snapping shut on every new step.
  const [listOpen, setListOpen] = useState(true);
  const [shaking, setShaking] = useState(false);
  const [result, setResult] = useState<CompletionResult | null>(null);
  const finishing = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  usePageTitle(drink ? `Making ${drink.name}` : "Not on the menu");
  useScreenWakeLock(Boolean(drink) && result == null);

  if (!drink) return <NotFoundPage />;

  if (result) {
    const badges = BADGES.filter((badge) => result.newBadgeIds.includes(badge.id));
    const level = levelFor(result.totalXp);
    const leveledUp = levelFor(result.totalXp - result.xpGained).current.name !== level.current.name;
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
        {leveledUp && (
          <p className="level-up">
            New level: <strong>{level.current.name}</strong>
          </p>
        )}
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
  const servings = servingsFor(drink.slug);

  function onTouchStart(event: TouchEvent) {
    const target = event.target;
    if (target instanceof Element && target.closest("button, a, input, textarea, summary, label")) {
      swipe.current = null;
      return;
    }
    const touch = event.changedTouches[0];
    swipe.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(event: TouchEvent) {
    if (!swipe.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - swipe.current.x;
    const dy = touch.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0 && step < last) {
      playTap();
      setStep((current) => current + 1);
    } else if (dx > 0 && step > 0) {
      playTap();
      setStep((current) => current - 1);
    }
  }

  return (
    <div className="page make-page" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="make-top">
        <Link to={`/drink/${drink.slug}`}>Close</Link>
        <span>
          Step {step + 1} of {drink.steps.length}
        </span>
      </header>
      <PhotoStage
        drink={drink}
        shot={shot}
        shaking={shaking && drink.timer?.verb === "shake"}
        onToggle={() => setShot((current) => (current === 1 ? 2 : 1))}
      />
      <div className="step-card">
        <p className="eyebrow">
          {drink.method} · {drink.glassware}
        </p>
        <h1 className="step-text" key={step}>
          {drink.steps[step]}
        </h1>
        <p className="fine-print swipe-hint">Swipe left or right to change steps.</p>
        {showTimer && drink.timer && (
          <TechniqueTimer
            verb={drink.timer.verb}
            seconds={drink.timer.seconds}
            onRunningChange={setShaking}
          />
        )}
        <details
          className="mise"
          open={listOpen}
          onToggle={(event) => setListOpen(event.currentTarget.open)}
        >
          <summary>
            Ingredients {readyCount}/{drink.ingredients.length}
            {servings > 1 ? ` · for ${servings} drinks` : ""}
          </summary>
          <ServingsPicker slug={drink.slug} />
          <ul>
            {drink.ingredients.map((ingredient, index) => {
              const { measure, note } = measureParts(ingredient, units, servings);
              // Poured amounts lead in bold; counted or loose ones ("2 dashes",
              // "to top") follow the name.
              const poured = ingredient.oz != null;
              const after = poured ? note : measure;
              return (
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
                      {poured && measure && <strong>{measure} </strong>}
                      {ingredient.name}
                      {after ? ` · ${after}` : ""}
                      {ingredient.optional ? " (optional)" : ""}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          {usesRawEgg(drink) && <EggNote />}
        </details>
      </div>
      <footer className="make-nav">
        <button
          type="button"
          className="button button-ghost"
          disabled={step === 0}
          onClick={() => {
            playTap();
            setStep((current) => current - 1);
          }}
        >
          Back
        </button>
        {step < last ? (
          <button
            type="button"
            className="button"
            onClick={() => {
              playTap();
              setStep((current) => current + 1);
            }}
          >
            Next step
          </button>
        ) : (
          <button
            type="button"
            className="button"
            onClick={() => {
              if (finishing.current) return;
              finishing.current = true;
              playCheers();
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
