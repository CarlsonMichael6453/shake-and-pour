import { useState } from "react";
import { Link } from "react-router-dom";

/** Shown only after a completed drink, never on launch. */
export function ReviewPrompt() {
  const [choice, setChoice] = useState<"love" | "later" | null>(null);
  if (choice === "later") return null;

  return (
    <section className="review-card" aria-label="Enjoying the app?">
      {choice === "love" ? (
        <p>Thank you. That means a lot to the bar.</p>
      ) : (
        <>
          <h3>Enjoying Shake & Pour?</h3>
          <p>If the drinks are landing, a kind word helps. If something's off, tell us.</p>
          <div className="button-row">
            <button type="button" className="button" onClick={() => setChoice("love")}>
              Love it!
            </button>
            <Link to="/feedback" className="button button-ghost">
              Send feedback
            </Link>
            <button type="button" className="button button-ghost" onClick={() => setChoice("later")}>
              Not now
            </button>
          </div>
        </>
      )}
    </section>
  );
}
