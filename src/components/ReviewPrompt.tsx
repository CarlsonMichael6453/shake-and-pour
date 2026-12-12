import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { STORE_REVIEW_URL } from "../config";
import { shareApp } from "../lib/share";

/** Shown only after a completed drink, never on launch. */
export function ReviewPrompt() {
  const [choice, setChoice] = useState<"love" | "later" | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(id);
  }, [notice]);

  if (choice === "later") return null;

  function onLove() {
    setChoice("love");
    if (STORE_REVIEW_URL) {
      window.open(STORE_REVIEW_URL, "_blank", "noopener,noreferrer");
    }
  }

  async function onShare() {
    const outcome = await shareApp();
    if (outcome === "copied") setNotice("Copied");
    if (outcome === "failed") setNotice("Couldn't copy the link");
  }

  return (
    <section className="review-card" aria-label="Enjoying the app?">
      {choice === "love" ? (
        STORE_REVIEW_URL ? (
          <p>Thank you. That means a lot to the bar.</p>
        ) : (
          <>
            <p>Thanks! Share Shake &amp; Pour with a friend or add it to your home screen.</p>
            <div className="button-row">
              <button type="button" className="button" onClick={onShare}>
                Share app
              </button>
            </div>
          </>
        )
      ) : (
        <>
          <h3>Enjoying Shake & Pour?</h3>
          <p>If the drinks are landing, a kind word helps. If something's off, tell us.</p>
          <div className="button-row">
            <button type="button" className="button" onClick={onLove}>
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
      {notice && (
        <p className="toast" role="status">
          {notice}
        </p>
      )}
    </section>
  );
}
