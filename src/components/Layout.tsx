import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAppState } from "../context/AppState";
import { suggestDrinkBody, suggestDrinkHref } from "../lib/feedback";
import { CopyMessageButton } from "./CopyMessageButton";
import { GlossaryProvider } from "./GlossaryDrawer";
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
  const making = useLocation().pathname.startsWith("/make");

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
          <Mark />
          <span>
            Shake <em>&</em> Pour
          </span>
        </NavLink>
        <div className="top-actions">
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
          </nav>
        </aside>
        <main id="main">
          <Outlet />
          {!making && (
            <p className="site-note">
              Please drink responsibly. Shake &amp; Pour is for adults of legal drinking age.
            </p>
          )}
        </main>
      </div>
      <WelcomeNotice />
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

function Mark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#2a1b12" stroke="#e6b05c" />
      <path d="M8 14h16l-5 6h-6z" fill="#e08a2e" />
      <path d="M8 14h16" stroke="#f4e8d6" strokeWidth="1.4" />
      <path d="M16 20v5" stroke="#f4e8d6" strokeWidth="1.6" />
      <path d="M12 25.5h8" stroke="#f4e8d6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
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
