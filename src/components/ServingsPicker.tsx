import { useAppState } from "../context/AppState";
import { SERVING_CHOICES } from "../lib/format";

/** A small 1 / 2 / 4 switch for making a round instead of a single drink. */
export function ServingsPicker({ slug }: { slug: string }) {
  const { servingsFor, setServings } = useAppState();
  const current = servingsFor(slug);

  return (
    <div className="servings" role="group" aria-label="How many drinks to make">
      <span className="servings-label">Makes</span>
      {SERVING_CHOICES.map((count) => (
        <button
          key={count}
          type="button"
          className={current === count ? "is-on" : ""}
          aria-pressed={current === count}
          aria-label={`${count} drink${count === 1 ? "" : "s"}`}
          onClick={() => setServings(slug, count)}
        >
          {count}
        </button>
      ))}
    </div>
  );
}
