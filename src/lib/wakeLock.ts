import { useEffect } from "react";

type ScreenLock = { release: () => Promise<void> };

type WakeNavigator = Navigator & {
  wakeLock?: { request: (type: "screen") => Promise<ScreenLock> };
};

/**
 * Keeps the screen awake while Make It Now is open. The browser drops the
 * lock when the tab hides, so it is asked for again when the page returns.
 */
export function useScreenWakeLock(enabled: boolean) {
  useEffect(() => {
    if (!enabled || typeof navigator === "undefined") return;
    const nav = navigator as WakeNavigator;
    if (!nav.wakeLock?.request) return;

    let lock: ScreenLock | null = null;
    let cancelled = false;

    async function acquire() {
      if (cancelled || document.visibilityState !== "visible") return;
      try {
        const next = await nav.wakeLock?.request("screen");
        if (!next) return;
        if (cancelled || document.visibilityState !== "visible") {
          await next.release().catch(() => {});
          return;
        }
        lock = next;
      } catch {
        // Wake lock is a nicety. Older browsers and some desktops refuse it.
      }
    }

    function release() {
      const current = lock;
      lock = null;
      if (current) void current.release().catch(() => {});
    }

    function onVisibility() {
      if (document.visibilityState === "visible") void acquire();
      else release();
    }

    void acquire();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      release();
    };
  }, [enabled]);
}
