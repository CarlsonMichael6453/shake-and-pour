import { useEffect, useState } from "react";
import { copyText } from "../lib/feedback";

/** Copies a prefilled note when there is no mail app to open. */
export function CopyMessageButton({
  text,
  label = "Copy message",
  compact = false,
}: {
  text: string;
  label?: string;
  compact?: boolean;
}) {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(id);
  }, [notice]);

  async function onCopy() {
    const ok = await copyText(text);
    setNotice(ok ? "Copied" : "Couldn't copy. Select the note and copy it yourself.");
  }

  return (
    <>
      <button type="button" className={compact ? "text-button" : "button button-ghost"} onClick={onCopy}>
        {label}
      </button>
      {notice && (
        <p className="toast" role="status">
          {notice}
        </p>
      )}
    </>
  );
}
