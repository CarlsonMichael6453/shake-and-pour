import { useEffect, useRef } from "react";
import { useAppState } from "../context/AppState";

/**
 * The first-visit notice: this is an app about alcohol, for adults. It shows
 * once, until the button is pressed, and never again on this device.
 */
export function WelcomeNotice() {
  const { welcomed, acceptWelcome } = useAppState();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!welcomed) button.current?.focus();
  }, [welcomed]);

  if (welcomed) return null;

  return (
    <div className="welcome-backdrop">
      <div className="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <p className="eyebrow">Welcome to Shake &amp; Pour</p>
        <h2 id="welcome-title">A bar book for adults</h2>
        <p>
          These recipes are made with alcohol. Shake &amp; Pour is for people of legal drinking age
          where they live.
        </p>
        <p className="fine-print">Please drink responsibly, and never drink and drive.</p>
        <button ref={button} type="button" className="button" onClick={acceptWelcome}>
          I'm of legal drinking age
        </button>
      </div>
    </div>
  );
}
