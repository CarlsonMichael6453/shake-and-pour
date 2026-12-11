import { APP_VERSION } from "../config";
import { FeedbackForm } from "../components/FeedbackForm";
import { useAppState } from "../context/AppState";
import { suggestDrinkHref } from "../lib/feedback";

export function AboutPage() {
  const { units, setUnits, resetProgress } = useAppState();

  return (
    <div className="page about-page">
      <header className="page-intro">
        <p className="eyebrow">About</p>
        <h1>Shake & Pour</h1>
        <p>
          A pocket bar book for 150 drinks people actually order. Measured recipes, a cabinet
          matcher, and a make-it-now walkthrough for when the glass is already in your hand.
        </p>
      </header>

      <section className="prose">
        <h2>Credit</h2>
        <p>
          Shake & Pour is made by <strong>KoiFlame Studios LLC</strong>.
        </p>
        <p className="fine-print">Version {APP_VERSION}</p>
      </section>

      <section className="settings">
        <h2>Settings</h2>
        <div className="setting-row">
          <div>
            <h3>Measurements</h3>
            <p>Ounces or milliliters. One ounce is treated as 30 ml, the working bar measure.</p>
          </div>
          <button
            type="button"
            className="unit-toggle"
            onClick={() => setUnits(units === "oz" ? "ml" : "oz")}
            aria-label={`Measurements in ${units}. Switch units.`}
          >
            <span className={units === "oz" ? "is-on" : ""}>oz</span>
            <span className={units === "ml" ? "is-on" : ""}>ml</span>
          </button>
        </div>
        <p>
          Favorites, drinks you've made, badges, and your bar stay on this device. Nothing is sent
          to a server.
        </p>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => {
            if (window.confirm("Clear favorites, made drinks, badges, and your bar on this device?")) {
              resetProgress();
            }
          }}
        >
          Reset saved progress
        </button>
      </section>

      <section>
        <h2>Add it to your home screen</h2>
        <p>
          On iPhone, open Share and choose Add to Home Screen. On Android, use the browser menu and
          choose Install app or Add to Home screen.
        </p>
      </section>

      <section>
        <h2>Suggest a drink</h2>
        <p>Missing a pour you love? Send the name and we'll know where it came from.</p>
        <a className="button" href={suggestDrinkHref()}>
          Suggest a drink
        </a>
      </section>

      <section>
        <h2>Send feedback</h2>
        <FeedbackForm />
      </section>
    </div>
  );
}
