import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

const LANG_KEY = 'mahmoudverse_lang';
const THEME_KEY = 'mahmoudverse_theme';

const getInitialLang = (fallback = 'en') => {
  if (typeof window === 'undefined') return fallback;
  try {
    const pathname = window.location.pathname || '/';
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ar' || param === 'en') return param;
    if (/^\/ar(\/|$)/i.test(pathname)) return 'ar';
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage/URL access errors in restricted contexts.
  }
  return fallback;
};

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return false;
    }
  } catch {
    // Default to dark theme if storage/media queries are unavailable.
  }
  return true;
};

export const AppProvider = ({ children, initialLang = 'en' }) => {
  // Start with SSR-matching initialLang & dark theme to prevent hydration mismatch,
  // then sync URL / localStorage / OS preference on mount.
  const [lang, setLang] = useState(initialLang);
  const [darkMode, setDarkMode] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLang(getInitialLang(initialLang));
    setDarkMode(getInitialDarkMode());
    setHydrated(true);
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (!hydrated) return;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage write errors.
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
    if (!hydrated) return;
    try {
      window.localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors.
    }
  }, [darkMode, hydrated]);

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      if (typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('lang', next);
          window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
        } catch {
          // Ignore history API errors.
        }
      }
      return next;
    });
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <AppContext.Provider value={{ lang, toggleLang, darkMode, toggleDarkMode }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
