import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ui } from "../data/ui";

const PortfolioContext = createContext(null);
const THEME_KEY = "lh-theme";
const LANG_KEY = "lh-lang";

function readStorage(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    /* stockage indisponible : on garde l'état en mémoire */
  }
}

export function PortfolioProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage(THEME_KEY, "dark"));
  const [lang, setLang] = useState(() => readStorage(LANG_KEY, "fr"));
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    writeStorage(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    writeStorage(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    []
  );
  const toggleLang = useCallback(
    () => setLang((current) => (current === "fr" ? "en" : "fr")),
    []
  );

  const value = useMemo(
    () => ({
      theme,
      lang,
      setLang,
      toggleTheme,
      toggleLang,
      paletteOpen,
      setPaletteOpen,
      t: ui[lang],
    }),
    [theme, lang, toggleTheme, toggleLang, paletteOpen]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio doit être utilisé dans PortfolioProvider");
  }
  return context;
}
