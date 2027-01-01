import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Sun, Moon, Printer } from 'lucide-react';
import siteData from '../data/siteData.json';
import brandMark from '../assets/mkh-sequence.svg';
import { hasAnyNotes } from '../utils/notesLoader';

const SECTION_IDS = ['featured', 'tools', 'about', 'experience', 'projects', 'research', 'skills', 'certificates', 'notes', 'contact'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const { lang, toggleLang, darkMode, toggleDarkMode } = useAppContext();
  const { pathname } = useLocation();
  const isHomeRoute = pathname === '/' || pathname === '/ar' || pathname === '/ar/';
  const homeBase = lang === 'ar' ? '/ar/' : '/';
  const content = siteData[lang].nav;
  const ui = siteData[lang].ui;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const visibleMap = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestId = '';
        let bestRatio = 0;
        SECTION_IDS.forEach((id) => {
          const ratio = visibleMap.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveId(bestId);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showNotesLink = hasAnyNotes(lang);
  const navLinks = [
    { id: 'featured', name: content.featured || (lang === 'ar' ? 'أبرز عمل' : 'Featured'), href: isHomeRoute ? '#featured' : `${homeBase}#featured` },
    { id: 'tools', name: content.tools, href: isHomeRoute ? '#tools' : `${homeBase}#tools` },
    { id: 'about', name: content.about, href: isHomeRoute ? '#about' : `${homeBase}#about` },
    { id: 'experience', name: content.experience, href: isHomeRoute ? '#experience' : `${homeBase}#experience` },
    { id: 'projects', name: content.projects, href: isHomeRoute ? '#projects' : `${homeBase}#projects` },
    { id: 'research', name: content.research, href: isHomeRoute ? '#research' : `${homeBase}#research` },
    { id: 'skills', name: content.skills, href: isHomeRoute ? '#skills' : `${homeBase}#skills` },
    { id: 'certificates', name: content.certificates, href: isHomeRoute ? '#certificates' : `${homeBase}#certificates` },
    ...(showNotesLink
      ? [{ id: 'notes', name: content.notes || (lang === 'ar' ? 'ملاحظات' : 'Notes'), href: lang === 'ar' ? '/ar/notes/' : '/notes/' }]
      : []),
    { id: 'contact', name: content.contact, href: isHomeRoute ? '#contact' : `${homeBase}#contact` },
  ];

  const themeLabel = darkMode
    ? (lang === 'ar' ? 'التبديل إلى الوضع الفاتح' : 'Switch to light mode')
    : (lang === 'ar' ? 'التبديل إلى الوضع الداكن' : 'Switch to dark mode');

  const langLabel = lang === 'en' ? 'Switch language to Arabic' : 'التبديل إلى الإنجليزية';
  const printLabel = ui?.printCv || (lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF');

  return (
    <nav
      dir="ltr"
      aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
      className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 print-hidden ${scrolled ? 'nav-glass py-2.5' : 'bg-transparent py-4'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href={isHomeRoute ? '#home' : homeBase}
            onClick={() => setIsOpen(false)}
            className="flex-shrink-0 inline-flex items-center min-h-11 gap-2 group"
          >
            <img src={brandMark} alt="" aria-hidden="true" width="46" height="27" className="brand-mark" />
            <span className="font-heading font-bold text-base sm:text-lg tracking-[0.06em] ink-primary whitespace-nowrap">
              MAHMOUD<span className="accent-sky">VERSE</span>
            </span>
          </a>

          {/* Desktop Menu — keep all navigation links visible from laptop widths */}
          <div className="hidden lg:flex items-center gap-1">
            <div className="flex items-center gap-0.5 xl:gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-flex items-center min-h-11 px-1.5 xl:px-2 rounded-lg text-[11px] xl:text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'accent-teal-text bg-teal-soft'
                        : 'ink-secondary hover:accent-sky-text'
                    }`}
                  >
                    <span dir="auto">{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute bottom-1.5 inset-x-2 h-0.5 rounded-full bg-blue-400"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 ms-1 ps-2.5 border-s border-subtle-theme">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={langLabel}
                title={langLabel}
                className="inline-flex items-center justify-center min-h-10 min-w-10 gap-1 accent-teal hover:accent-sky transition-colors px-2 rounded-lg bg-teal-soft-hover whitespace-nowrap"
              >
                <Globe size={15} />
                <span className="uppercase text-xs font-bold">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={themeLabel}
                aria-pressed={darkMode}
                title={themeLabel}
                className="inline-flex items-center justify-center min-h-10 min-w-10 rounded-full surface-subtle accent-teal bg-teal-soft-hover transition-colors"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                aria-label={printLabel}
                title={printLabel}
                className="inline-flex items-center justify-center min-h-10 min-w-10 rounded-full surface-subtle accent-sky bg-sky-soft-hover transition-colors"
              >
                <Printer size={16} />
              </button>
            </div>
          </div>

          {/* Mobile / Tablet controls */}
          <div className="-me-1 flex lg:hidden items-center gap-1">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={langLabel}
              className="inline-flex items-center justify-center min-h-11 min-w-11 gap-1 accent-teal text-xs font-bold px-2 rounded-lg"
            >
              <Globe size={16} />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={themeLabel}
              aria-pressed={darkMode}
              className="inline-flex items-center justify-center min-h-11 min-w-11 accent-teal rounded-lg"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isOpen ? (lang === 'ar' ? 'إغلاق القائمة' : 'Close navigation menu') : (lang === 'ar' ? 'فتح القائمة' : 'Open navigation menu')}
              className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg ink-secondary hover:accent-teal bg-teal-soft-hover"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden nav-glass mx-3 mt-2 rounded-2xl border border-teal-theme overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 pt-3 pb-5 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between gap-2 min-h-11 ${
                      isActive
                        ? 'pill-teal'
                        : 'ink-secondary hover:accent-sky-text bg-sky-soft-hover'
                    }`}
                  >
                    <span dir="auto">{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-blue-400" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-3 border-t border-subtle-theme mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { toggleLang(); setIsOpen(false); }}
                  className="inline-flex items-center justify-center min-h-11 gap-2 py-2.5 rounded-xl pill-teal pill-teal-interactive text-xs sm:text-sm font-bold transition-colors"
                >
                  <Globe size={16} />
                  <span>{lang === 'en' ? 'العربية' : 'English'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setIsOpen(false); window.setTimeout(() => window.print(), 150); }}
                  className="inline-flex items-center justify-center min-h-11 gap-2 py-2.5 rounded-xl pill-sky pill-sky-interactive text-xs sm:text-sm font-bold transition-colors"
                >
                  <Printer size={16} />
                  <span>{printLabel}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
