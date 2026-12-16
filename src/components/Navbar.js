import React, { useEffect, useState } from "react";
import Icon from "./Icons";
import { usePortfolio } from "../context/PortfolioContext";
import { profile } from "../data/portfolio";
import { generateCV } from "../utils/generateCV";
import "./Navbar.css";

const sections = [
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

const logoSrc = `${process.env.PUBLIC_URL}/logo.png`;

export default function Navbar() {
  const { t, lang, theme, toggleTheme, toggleLang, setPaletteOpen } =
    usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 12);
      setProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (id) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    const node = document.getElementById(id);
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div
        className="nav__progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />
      <div className="nav__inner container">
        <a
          href="#home"
          className="nav__brand"
          onClick={go("home")}
          aria-label={`${profile.name} — ${t.nav.about}`}
        >
          <img className="nav__logo" src={logoSrc} alt="" aria-hidden="true" />
          <span className="nav__brand-text">
            <strong>{profile.name}</strong>
            <small>{profile.shortRole[lang]}</small>
          </span>
        </a>

        <nav className="nav__links" aria-label={t.footer.nav}>
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={go(id)}
              className={`nav__link ${active === id ? "is-active" : ""}`}
              aria-current={active === id ? "true" : undefined}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__icon-btn nav__search"
            onClick={() => setPaletteOpen(true)}
            aria-label={t.palette.open}
            title={`${t.palette.open} (Ctrl K)`}
          >
            <Icon name="search" size={18} />
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className="nav__icon-btn"
            onClick={toggleTheme}
            aria-label={t.actions.theme}
            title={t.actions.theme}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
          <button
            type="button"
            className="nav__lang"
            onClick={toggleLang}
            aria-label={t.actions.language}
            title={t.actions.language}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm nav__cta"
            onClick={() => generateCV(lang)}
            aria-label={t.actions.cv}
            title={t.actions.cv}
          >
            <Icon name="download" size={16} />
            <span aria-hidden="true">CV</span>
          </button>
          <button
            type="button"
            className="nav__icon-btn nav__burger"
            onClick={() => setMenuOpen(true)}
            aria-label={t.actions.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div
          className="nav__mobile"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.footer.nav}
        >
          <div className="nav__mobile-head">
            <img className="nav__logo" src={logoSrc} alt="" aria-hidden="true" />
            <button
              type="button"
              className="nav__icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label={t.actions.close}
              autoFocus
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav className="nav__mobile-links" aria-label={t.footer.nav}>
            {sections.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={go(id)}
                className={active === id ? "is-active" : ""}
              >
                <span className="nav__mobile-index">0{index + 1}</span>
                {t.nav[id]}
                <Icon name="arrowUpRight" size={18} />
              </a>
            ))}
          </nav>

          <div className="nav__mobile-actions">
            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={() => {
                setMenuOpen(false);
                generateCV(lang);
              }}
            >
              <Icon name="download" size={16} /> {t.actions.cv}
            </button>
            <div className="nav__mobile-toggles">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={toggleTheme}
              >
                <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
                {t.theme[theme]}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={toggleLang}
              >
                <Icon name="globe" size={16} />
                {lang === "fr" ? "English" : "Français"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
