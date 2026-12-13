import { useEffect, useState, type FormEvent } from "react";
import { APP_NAME, APP_VERSION } from "../config";
import { copyText, feedbackBody, mailtoLink } from "../lib/feedback";

export function FeedbackForm() {
  const [sentiment, setSentiment] = useState<"up" | "down" | null>(null);
  const [stars, setStars] = useState(0);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(id);
  }, [notice]);

  function compose() {
    if (!sentiment) return null;
    return feedbackBody({ sentiment, stars, message, email });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const body = compose();
    if (!body) {
      setNotice("Choose a thumb so we know the tone.");
      return;
    }
    setNotice("");
    window.location.href = mailtoLink(`${APP_NAME} feedback`, body);
  }

  async function onCopy() {
    const body = compose();
    if (!body) {
      setNotice("Choose a thumb so we know the tone.");
      return;
    }
    const ok = await copyText(body);
    setNotice(ok ? "Copied" : "Couldn't copy. You can select the note and copy it yourself.");
  }

  return (
    <form className="feedback-form" onSubmit={onSubmit}>
      <fieldset>
        <legend>How does {APP_NAME} feel?</legend>
        <div className="thumb-row">
          <button
            type="button"
            className={sentiment === "up" ? "is-on" : ""}
            aria-pressed={sentiment === "up"}
            onClick={() => setSentiment("up")}
          >
            <span aria-hidden="true">👍</span> Love it
          </button>
          <button
            type="button"
            className={sentiment === "down" ? "is-on" : ""}
            aria-pressed={sentiment === "down"}
            onClick={() => setSentiment("down")}
          >
            <span aria-hidden="true">👎</span> Needs work
          </button>
        </div>
      </fieldset>

      <fieldset>
        <legend>Star rating, if you want to be more specific</legend>
        <div className="star-row" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={stars === value}
              className={value <= stars ? "is-on" : ""}
              onClick={() => setStars(stars === value ? 0 : value)}
            >
              <span aria-hidden="true">★</span>
              <span className="sr-only">{value} star{value === 1 ? "" : "s"}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <label>
        What should we know?
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          maxLength={2000}
          placeholder="A drink, a bug, or a wish."
        />
      </label>

      <label>
        Email, if you want a reply
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          placeholder="optional"
        />
      </label>

      <p className="fine-print">
        Version {APP_VERSION} and this device's browser details are added automatically. Sending
        opens your email app.
      </p>

      {notice && (
        <p className="toast" role="status">
          {notice}
        </p>
      )}
      <div className="button-row">
        <button type="submit" className="button">
          Send feedback
        </button>
        <button type="button" className="button button-ghost" onClick={onCopy}>
          Copy feedback text
        </button>
      </div>
    </form>
  );
}
