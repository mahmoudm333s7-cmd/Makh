import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Dna, Sun, Moon } from 'lucide-react';
import siteData from '../data/siteData.json';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLang, darkMode, toggleDarkMode } = useAppContext();
  const content = siteData[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: content.home, href: '#home' },
    { name: content.about, href: '#about' },
    { name: content.experience, href: '#experience' },
    { name: content.projects, href: '#projects' },
    { name: content.tools, href: '#tools' },
    { name: content.research, href: '#research' },
    { name: content.skills, href: '#skills' },
    { name: content.certificates, href: '#certificates' },
    { name: content.contact, href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3 shadow-lg border-b border-teal-500/20' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="#home" onClick={() => setIsOpen(false)} className="flex-shrink-0 inline-flex items-center min-h-11 gap-2 group">
            <Dna className="text-teal-400 h-7 w-7 animate-pulse-slow" />
            <span className="font-heading font-bold text-base sm:text-lg tracking-[0.06em] text-white whitespace-nowrap">
              MAHMOUD<span className="text-sky-400">VERSE</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center min-h-11 text-slate-300 hover:text-sky-400 px-1 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 ms-2 ps-3 border-s border-slate-700/50">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center justify-center min-h-11 min-w-11 gap-1.5 text-teal-400 hover:text-sky-400 transition-colors px-2 rounded-lg hover:bg-teal-500/10 whitespace-nowrap"
              >
                <Globe size={16} />
                <span className="uppercase text-xs font-bold">{lang === 'en' ? 'AR' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-full bg-slate-800/50 hover:bg-teal-500/10 text-teal-400 transition-colors"
                aria-label="Toggle Theme"
              >
                {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-me-2 flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center justify-center min-h-11 min-w-11 text-teal-400 text-xs font-bold px-2"
            >
              <Globe size={16} />
              {lang === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center justify-center min-h-11 min-w-11 text-teal-400"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-md text-slate-300 hover:text-teal-400 hover:bg-slate-800/50 focus:outline-none"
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="xl:hidden glass-panel absolute inset-x-[2.5%] top-full mt-3 overflow-hidden shadow-2xl border-teal-500/20 max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 pt-4 pb-6 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-300 hover:text-sky-400 px-4 py-2.5 rounded-xl text-base font-medium hover:bg-sky-500/10 transition-colors flex items-center justify-between gap-2 min-h-11 group"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{link.name}</span>
                  <span className="w-2 h-2 rounded-full bg-sky-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
              <div className="pt-3 border-t border-slate-700/50 mt-2">
                <button
                  type="button"
                  onClick={() => { toggleLang(); setIsOpen(false); }}
                  className="w-full inline-flex items-center justify-center min-h-11 gap-2.5 py-3 rounded-xl bg-teal-500/10 text-teal-400 text-sm font-bold hover:bg-teal-500/20 transition-colors"
                >
                  <Globe size={18} />
                  <span>{lang === 'en' ? 'SWITCH TO ARABIC' : 'التبديل إلى الإنجليزية'}</span>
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
