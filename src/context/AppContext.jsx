import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const AppContext = createContext();

const THEME_KEY = 'mahmoudverse_theme';

const getLangFromPath = (pathname = '/', fallback = 'en') => {
  if (/^\/ar(\/|$)/i.test(pathname)) return 'ar';
  if (pathname === '/' || pathname === '') return 'en';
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
  const location = useLocation();
  const navigate = useNavigate();

  // URL is the single source of truth for language (/ vs /ar/).
  const lang = getLangFromPath(location.pathname, initialLang);
  const [darkMode, setDarkMode] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setDarkMode(getInitialDarkMode());
    setHydrated(true);
  }, []);

  // Redirect legacy ?lang=ar / ?lang=en links to clean canonical routes while keeping hash.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const paramLang = params.get('lang');
    if (paramLang !== 'ar' && paramLang !== 'en') return;

    params.delete('lang');
    const cleanSearch = params.toString() ? `?${params.toString()}` : '';
    const targetPath = paramLang === 'ar' ? '/ar/' : '/';
    navigate({ pathname: targetPath, search: cleanSearch, hash: location.hash }, { replace: true });
  }, [location.search, location.hash, navigate]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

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

  const toggleLang = useCallback(() => {
    const nextPath = lang === 'en' ? '/ar/' : '/';
    const params = new URLSearchParams(location.search);
    params.delete('lang');
    const cleanSearch = params.toString() ? `?${params.toString()}` : '';
    navigate({ pathname: nextPath, search: cleanSearch, hash: location.hash });
  }, [lang, location.search, location.hash, navigate]);

  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);

  return (
    <AppContext.Provider value={{ lang, toggleLang, darkMode, toggleDarkMode }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
