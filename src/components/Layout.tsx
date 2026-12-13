import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { suggestDrinkBody, suggestDrinkHref } from "../lib/feedback";
import { CopyMessageButton } from "./CopyMessageButton";
import { GlossaryProvider } from "./GlossaryDrawer";
import { TipJarModal } from "./TipJarModal";
import { WelcomeNotice } from "./WelcomeNotice";

const LINKS = [
  { to: "/", label: "Discover", end: true, icon: "compass" },
  { to: "/bar", label: "My Bar", end: false, icon: "bottle" },
  { to: "/progress", label: "Progress", end: false, icon: "medal" },
  { to: "/about", label: "About", end: false, icon: "mark" },
] as const;

export function Layout() {
  const { units, setUnits } = useAppState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const tipReturn = useRef<HTMLElement | null>(null);
  const { pathname } = useLocation();
  const making = pathname.startsWith("/make");

  function focusSearch() {
    const input = document.getElementById("drink-search");
    input?.focus({ preventScroll: true });
    input?.scrollIntoView({ block: "start" });
  }

  function openTipJar(event: MouseEvent<HTMLButtonElement>) {
    tipReturn.current = event.currentTarget;
    setMenuOpen(false);
    setTipOpen(true);
  }

  function closeTipJar() {
    setTipOpen(false);
    const back = tipReturn.current;
    window.setTimeout(() => {
      if (back && document.contains(back)) {
        back.focus();
        return;
      }
      document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
    }, 0);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <GlossaryProvider>
    <div className={`app-shell${making ? " is-making" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <NavLink to="/" className="brand" end>
          <img
            className="brand-mark"
            src={`${import.meta.env.BASE_URL}icons/icon-192.png`}
            alt=""
            width={36}
            height={36}
          />
          <span>Shaker Tap</span>
        </NavLink>
        <div className="top-actions">
          {pathname === "/" && (
            <button type="button" className="search-shortcut" onClick={focusSearch} aria-label="Search drinks">
              <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" strokeLinecap="round" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className="unit-toggle"
            onClick={() => setUnits(units === "oz" ? "ml" : "oz")}
            aria-label={`Measurements in ${units === "oz" ? "ounces" : "milliliters"}. Switch units.`}
          >
            <span className={units === "oz" ? "is-on" : ""}>oz</span>
            <span className={units === "ml" ? "is-on" : ""}>ml</span>
          </button>
          <NavLink to="/feedback" className="text-link">
            Feedback
          </NavLink>
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="app-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menu
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="sheet-backdrop" onClick={() => setMenuOpen(false)}>
          <div
            id="app-menu"
            className="sheet"
            role="dialog"
            aria-label="Menu"
            onClick={(event) => event.stopPropagation()}
          >
            <NavLink to="/feedback" onClick={() => setMenuOpen(false)}>
              Send feedback
            </NavLink>
            <a href={suggestDrinkHref()} onClick={() => setMenuOpen(false)}>
              Suggest a drink
            </a>
            <CopyMessageButton text={suggestDrinkBody()} />
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
            <button type="button" onClick={openTipJar}>
              Buy the bartender a round
            </button>
            <button type="button" onClick={() => setMenuOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
      <div className="shell">
        <aside className="sidebar">
          <p className="sidebar-kicker">The bar book</p>
          <nav aria-label="Primary">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/feedback">Send feedback</NavLink>
            <a href={suggestDrinkHref()}>Suggest a drink</a>
            <CopyMessageButton text={suggestDrinkBody()} compact />
            <button type="button" className="text-button" onClick={openTipJar}>
              Buy the bartender a round
            </button>
          </nav>
        </aside>
        <main id="main">
          <Outlet />
          {!making && (
            <footer className="site-footer">
              <button type="button" className="tip-jar-button" onClick={openTipJar}>
                Buy the bartender a round
              </button>
              <p className="site-note">
                Please drink responsibly. Shaker Tap is for adults of legal drinking age.
              </p>
            </footer>
          )}
        </main>
      </div>
      <WelcomeNotice />
      {tipOpen && <TipJarModal onClose={closeTipJar} />}
      <nav className="tabbar" aria-label="Primary">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end}>
            <Icon name={link.icon} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
    </GlossaryProvider>
  );
}

function Icon({ name }: { name: (typeof LINKS)[number]["icon"] }) {
  if (name === "compass") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14.8 9.2l-1.2 4.4-4.4 1.2 1.2-4.4z" fill="currentColor" />
      </svg>
    );
  }
  if (name === "bottle") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M10 3h4v2l1.5 2.2V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V7.2L10 5V3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M9.5 12h5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (name === "medal") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="14" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 4l3 6 3-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 11v5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="8.2" r="0.8" fill="currentColor" />
    </svg>
  );
}
