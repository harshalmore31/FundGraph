import { useEffect, useRef, useState } from "react";
import { Hero } from "./hero";
import { AppShowcase, NavigatorSection } from "./mocks";
import { FooterBar, FooterNav, Pillars } from "./sections";
import { initHomeMotion } from "./motion";

type Theme = "dark" | "light";

const THEME_KEY = "fg-theme";

function readTheme(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") return t;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

function SiteHeader({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#">
        <span className="brand-mark" />
        <span className="brand-name">FUNDGRAPH</span>
      </a>
      <nav className="site-nav">
        <a className="active" href="#">Product</a>
        <a href="#">Solutions</a>
        <a href="#">Research</a>
        <a href="#">Methodology</a>
        <a href="#">Pricing</a>
      </nav>
      <div className="header-actions">
        <a className="header-link" href="#">Book a pilot</a>
        <span className="header-divider" />
        <a className="btn btn-sm btn-ghost" href="#">Log in</a>
        <a className="btn btn-sm btn-solid" href="#">Sign up</a>
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <MoonIcon /> : <SunIcon />}
        </button>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <MenuIcon open={menuOpen} />
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          <a className="active" href="#">Product</a>
          <a href="#">Solutions</a>
          <a href="#">Research</a>
          <a href="#">Methodology</a>
          <a href="#">Pricing</a>
          <a href="#">Book a pilot</a>
          <a className="menu-login" href="#">Log in</a>
        </div>
      )}
    </header>
  );
}

export function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(readTheme());
    return initHomeMotion(pageRef.current!);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    setTheme(next);
  };

  return (
    <div className="page" ref={pageRef}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <AppShowcase />
      <Pillars />
      <NavigatorSection />
      <FooterNav />
      <FooterBar />
    </div>
  );
}
