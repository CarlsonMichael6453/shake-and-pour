import { useEffect, useState } from "react";
import { shareDrink } from "../lib/share";
import type { Drink } from "../types";

/** Shares a drink's link with the phone's share sheet, or copies it. */
export function ShareButton({ drink }: { drink: Drink }) {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(id);
  }, [notice]);

  async function onShare() {
    const outcome = await shareDrink(drink);
    if (outcome === "copied") setNotice("Link copied");
    if (outcome === "failed") setNotice("Couldn't copy the link");
  }

  return (
    <button type="button" className="button button-ghost share-button" onClick={onShare}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 15V4m0 0L8 8m4-4 4 4M6 12v6a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 18v-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span role="status">{notice || "Share"}</span>
    </button>
  );
}
