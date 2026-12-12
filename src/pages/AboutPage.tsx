import { APP_VERSION } from "../config";
import { CopyMessageButton } from "../components/CopyMessageButton";
import { FeedbackForm } from "../components/FeedbackForm";
import { useGlossary } from "../components/GlossaryDrawer";
import { useAppState } from "../context/AppState";
import { suggestDrinkBody, suggestDrinkHref } from "../lib/feedback";
import { playTimerDone } from "../lib/sound";
import { usePageTitle } from "../lib/title";

export function AboutPage() {
  const { units, setUnits, sound, setSound, resetProgress } = useAppState();
  const { openGlossary } = useGlossary();
  usePageTitle("About");

  return (
    <div className="page about-page">
      <header className="page-intro">
        <p className="eyebrow">About</p>
        <h1>Shake & Pour</h1>
        <p>
          A pocket bar book for 180 drinks people actually order. Measured recipes, a cabinet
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
        <div className="setting-row">
          <div>
            <h3>Sound</h3>
            <p>A shaker rattle while you shake, a chime when a timer ends, and a clink when you finish a drink.</p>
          </div>
          <button
            type="button"
            className="unit-toggle"
            role="switch"
            aria-checked={sound}
            aria-label="Sound effects"
            onClick={() => {
              const next = !sound;
              setSound(next);
              // Play the chime so they hear what "on" sounds like.
              if (next) playTimerDone();
            }}
          >
            <span className={sound ? "is-on" : ""}>on</span>
            <span className={sound ? "" : "is-on"}>off</span>
          </button>
        </div>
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

      <section className="prose">
        <h2>Drink responsibly</h2>
        <p>
          Shake & Pour is for adults of legal drinking age where they live. Know your limit, never
          drink and drive, and skip alcohol if you're pregnant or it doesn't mix with your
          medication.
        </p>
        <p>
          Not drinking tonight? Tap <strong>Mocktails only</strong> on Discover for the alcohol-free
          list. Making something for kids? <strong>Kid-friendly</strong> is the colorful short list.
        </p>
      </section>

      <section className="prose">
        <h2>Privacy</h2>
        <p>
          No account, no ads, and no tracking. Your favorites, the drinks you've made, your badges,
          and your bar are saved on this device only, and nothing about you is sent to a server.
        </p>
        <p>
          The only time anything leaves your device is when you choose to send feedback, which
          opens a message in your own email app for you to send.
        </p>
      </section>

      <section>
        <h2>Add it to your home screen</h2>
        <p>
          On iPhone, open Share and choose Add to Home Screen. On Android, use the browser menu and
          choose Install app or Add to Home screen.
        </p>
      </section>

      <section>
        <h2>Bartender glossary</h2>
        <p>Dry shake, express a peel, muddle, float — the words recipes use, in plain English.</p>
        <button type="button" className="button" onClick={openGlossary}>
          Open the glossary
        </button>
      </section>

      <section>
        <h2>Suggest a drink</h2>
        <p>Missing a pour you love? Send the name and we'll know where it came from.</p>
        <div className="button-row">
          <a className="button" href={suggestDrinkHref()}>
            Suggest a drink
          </a>
          <CopyMessageButton text={suggestDrinkBody()} />
        </div>
      </section>

      <section>
        <h2>Send feedback</h2>
        <FeedbackForm />
      </section>
    </div>
  );
}
