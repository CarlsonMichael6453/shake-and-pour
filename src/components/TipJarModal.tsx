import { useEffect, useId, useRef, useState } from "react";
import { TIP_JAR_URL } from "../config";
import { shareApp } from "../lib/share";

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/** A quiet tip jar. It never opens by itself. */
export function TipJarModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const copyId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const [notice, setNotice] = useState("");
  const tipUrl = TIP_JAR_URL.trim();
  onCloseRef.current = onClose;

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(id);
  }, [notice]);

  async function onShare() {
    const outcome = await shareApp();
    if (outcome === "copied") setNotice("Link copied");
    if (outcome === "shared") setNotice("Thanks for sharing");
    if (outcome === "failed") setNotice("Couldn't copy the link");
  }

  return (
    <div className="welcome-backdrop tip-jar-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="tip-jar"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={copyId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="tip-jar-close"
          onClick={onClose}
          aria-label="Close tip jar"
        >
          Close
        </button>
        <div className="tip-jar-frame">
          <img
            className="tip-jar-art"
            src={`${import.meta.env.BASE_URL}images/tip-jar.png`}
            alt="An open jar of gold and silver coins"
            width={512}
            height={512}
          />
        </div>
        <h2 id={titleId}>Buy the bartender a round</h2>
        <p id={copyId}>
          Shaker Tap is 100% free — no ads, no paywalls. If it helped you mix something great, you
          can drop a tip in the jar to support development.
        </p>
        {tipUrl ? (
          <a className="button" href={tipUrl} target="_blank" rel="noopener noreferrer">
            Leave a tip
          </a>
        ) : (
          <div className="tip-jar-actions">
            <p className="tip-soon">Tip jar link coming soon</p>
            <button type="button" className="button" onClick={onShare}>
              Share Shaker Tap
            </button>
          </div>
        )}
        {notice && (
          <p className="toast" role="status">
            {notice}
          </p>
        )}
      </div>
    </div>
  );
}
