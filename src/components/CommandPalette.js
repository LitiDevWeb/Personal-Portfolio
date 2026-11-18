import React, { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icons";
import { usePortfolio } from "../context/PortfolioContext";
import { profile } from "../data/portfolio";
import { copyText } from "../utils/helpers";
import { generateCV } from "../utils/generateCV";
import "./CommandPalette.css";

const sectionIds = [
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

export default function CommandPalette() {
  const {
    paletteOpen,
    setPaletteOpen,
    t,
    lang,
    theme,
    toggleTheme,
    toggleLang,
  } = usePortfolio();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const close = () => setPaletteOpen(false);

  const scrollTo = (id) => {
    close();
    window.setTimeout(() => {
      const node = document.getElementById(id);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const items = useMemo(() => {
    const navigation = sectionIds.map((id) => ({
      id: `nav-${id}`,
      group: t.palette.navigation,
      label: t.nav[id],
      hint: `#${id}`,
      icon: "arrowRight",
      keywords: id,
      run: () => scrollTo(id),
    }));

    const actions = [
      {
        id: "action-theme",
        group: t.palette.actions,
        label: `${t.actions.theme} — ${t.theme[theme]}`,
        hint: theme === "dark" ? "light" : "dark",
        icon: theme === "dark" ? "sun" : "moon",
        keywords: "theme dark light sombre clair",
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "action-lang",
        group: t.palette.actions,
        label: t.actions.language,
        hint: lang === "fr" ? "EN" : "FR",
        icon: "globe",
        keywords: "langue language english francais",
        run: () => {
          toggleLang();
          close();
        },
      },
      {
        id: "action-cv",
        group: t.palette.actions,
        label: t.actions.cv,
        hint: "PDF",
        icon: "download",
        keywords: "cv resume pdf telecharger download",
        run: () => {
          close();
          generateCV(lang);
        },
      },
      {
        id: "action-copy",
        group: t.palette.actions,
        label: t.actions.copyEmail,
        hint: profile.email,
        icon: "copy",
        keywords: "email mail copier copy",
        run: () => {
          copyText(profile.email);
          close();
        },
      },
    ];

    const links = [
      {
        id: "link-github",
        group: t.palette.links,
        label: "GitHub",
        hint: "LitiDevWeb",
        icon: "github",
        keywords: "github code source",
        run: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "link-linkedin",
        group: t.palette.links,
        label: "LinkedIn",
        hint: "litissia-hadjout",
        icon: "linkedin",
        keywords: "linkedin reseau network",
        run: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "link-mail",
        group: t.palette.links,
        label: t.actions.email,
        hint: profile.email,
        icon: "mail",
        keywords: "email mail contact",
        run: () => {
          window.location.href = `mailto:${profile.email}`;
          close();
        },
      },
    ];

    return [...navigation, ...actions, ...links];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, lang, theme, toggleTheme, toggleLang]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.keywords}`
        .toLowerCase()
        .includes(needle)
    );
  }, [items, query]);

  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      setIndex(0);
    }
  }, [paletteOpen]);

  useEffect(() => {
    setIndex(0);
  }, [query]);

  useEffect(() => {
    if (!paletteOpen) return undefined;
    const timer = window.setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 40);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [paletteOpen]);

  useEffect(() => {
    if (!paletteOpen) return;
    const node = document.getElementById(`palette-item-${index}`);
    if (node) node.scrollIntoView({ block: "nearest" });
  }, [index, paletteOpen]);

  if (!paletteOpen) return null;

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((current) => (current + 1) % Math.max(results.length, 1));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex(
        (current) =>
          (current - 1 + Math.max(results.length, 1)) %
          Math.max(results.length, 1)
      );
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const item = results[index];
      if (item) item.run();
    }
  };

  let lastGroup = "";

  return (
    <div className="palette" role="presentation" onMouseDown={close}>
      <div
        className="palette__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t.palette.open}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="palette__search">
          <Icon name="search" size={18} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.palette.placeholder}
            aria-label={t.palette.placeholder}
            aria-controls="palette-results"
            aria-activedescendant={
              results[index] ? `palette-item-${index}` : undefined
            }
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            className="palette__esc"
            onClick={close}
            aria-label={t.actions.close}
          >
            esc
          </button>
        </div>

        <div className="palette__results" id="palette-results" role="listbox">
          {results.length === 0 ? (
            <p className="palette__empty">
              {t.palette.noResults} « {query} »
            </p>
          ) : (
            results.map((item, position) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <React.Fragment key={item.id}>
                  {showGroup ? (
                    <p className="palette__group">{item.group}</p>
                  ) : null}
                  <button
                    type="button"
                    id={`palette-item-${position}`}
                    role="option"
                    aria-selected={position === index}
                    className={`palette__item ${
                      position === index ? "is-active" : ""
                    }`}
                    onMouseEnter={() => setIndex(position)}
                    onClick={item.run}
                  >
                    <span className="palette__icon">
                      <Icon name={item.icon} size={16} />
                    </span>
                    <span className="palette__label">{item.label}</span>
                    <span className="palette__hint">{item.hint}</span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        <div className="palette__footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t.palette.hintNavigate}
          </span>
          <span>
            <kbd>↵</kbd> {t.palette.hintOpen}
          </span>
          <span>
            <kbd>esc</kbd> {t.palette.hintClose}
          </span>
        </div>
      </div>
    </div>
  );
}

