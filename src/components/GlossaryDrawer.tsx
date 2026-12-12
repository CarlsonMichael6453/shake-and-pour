import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { GLOSSARY } from "../lib/glossary";

interface GlossaryValue {
  openGlossary: () => void;
}

const GlossaryContext = createContext<GlossaryValue | null>(null);

export function GlossaryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <GlossaryContext.Provider value={{ openGlossary: () => setOpen(true) }}>
      {children}
      {open && (
        <div className="welcome-backdrop glossary-backdrop" onClick={() => setOpen(false)}>
          <div
            className="glossary"
            role="dialog"
            aria-modal="true"
            aria-labelledby="glossary-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="glossary-head">
              <div>
                <p className="eyebrow">Plain English</p>
                <h2 id="glossary-title">Bartender glossary</h2>
              </div>
              <button
                ref={closeButton}
                type="button"
                className="button button-ghost"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <ul className="glossary-list">
              {GLOSSARY.map((entry) => (
                <li key={entry.term}>
                  <strong>{entry.term}</strong>
                  <p>{entry.definition}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </GlossaryContext.Provider>
  );
}

export function useGlossary(): GlossaryValue {
  const value = useContext(GlossaryContext);
  if (!value) throw new Error("useGlossary must be used within GlossaryProvider");
  return value;
}
