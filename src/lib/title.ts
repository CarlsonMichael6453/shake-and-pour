import { useEffect } from "react";

const APP_NAME = "Shake & Pour";

/** Names the browser tab (and a shared link) after the page that's open. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}
