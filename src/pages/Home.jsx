import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from '../assets/profile.jpg';
import { useAppContext } from '../context/AppContext';
import siteData from '../data/siteData.json';
import {
  Download, ExternalLink, TestTube, Microscope,
  Database, Send, FileText, ChevronDown, BookOpen,
  Users, Award, GraduationCap, Target,
  Linkedin, Github, Globe, Mail, BookMarked,
  Brain, Briefcase, BarChart3,
  Compass, Zap, ClipboardList, ArrowUp, FolderOpen
} from 'lucide-react';

const FlagIcon = ({ code }) => {
  if (code === 'EG') {
    return (
      <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-slate-700/40" aria-hidden="true">
        <rect width="24" height="5.33" y="0" fill="#ce1126" />
        <rect width="24" height="5.34" y="5.33" fill="#ffffff" />
        <rect width="24" height="5.33" y="10.67" fill="#000000" />
        <circle cx="12" cy="8" r="1.4" fill="#c09300" />
      </svg>
    );
  }
  if (code === 'GB') {
    return (
      <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-slate-700/40" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-slate-700/40" aria-hidden="true">
      <rect width="24" height="5.33" y="0" fill="#000000" />
      <rect width="24" height="5.34" y="5.33" fill="#dd0000" />
      <rect width="24" height="5.33" y="10.67" fill="#ffce00" />
    </svg>
  );
};

const sec = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 },
  },
};

const child = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const levelColor = (level) => {
  const map = {
    'Applied in Projects': 'text-teal-300 bg-teal-500/10 border-teal-400/30',
    'مُطبَّقة في مشاريع': 'text-teal-300 bg-teal-500/10 border-teal-400/30',
    'Practical Experience': 'text-sky-300 bg-sky-500/10 border-sky-400/30',
    'خبرة عملية': 'text-sky-300 bg-sky-500/10 border-sky-400/30',
    'Learning': 'text-slate-300 bg-slate-800/50 border-slate-600/40',
    'طور التعلم': 'text-slate-300 bg-slate-800/50 border-slate-600/40',
  };
  return map[level] || 'text-slate-300 bg-slate-800/50 border-slate-600/40';
};

const getIcon = (id) => {
  switch (id) {
    case 'bioinformatics': return <BarChart3 className="w-5 h-5" />;
    case 'wetLab': return <TestTube className="w-5 h-5" />;
    case 'tools': return <Database className="w-5 h-5" />;
    case 'businessCreative': return <Briefcase className="w-5 h-5" />;
    case 'soft': return <Users className="w-5 h-5" />;
    default: return <Brain className="w-5 h-5" />;
  }
};

const isTealCategory = (id) => id === 'bioinformatics' || id === 'tools' || id === 'soft';

const getCatColor = (id) => (isTealCategory(id) ? 'text-teal-400' : 'text-sky-400');

const getCatBarColor = (id) => (isTealCategory(id) ? 'bg-teal-400' : 'bg-sky-400');

const getCatSurface = (id) => (
  isTealCategory(id)
    ? 'border-teal-500/20 bg-slate-900/60'
    : 'border-sky-500/20 bg-slate-900/60'
);

const getCatHighlight = (id) => (isTealCategory(id) ? 'bg-teal-500/10' : 'bg-sky-500/10');

const MONTH_NAMES = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};

const BUILD_DATE = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : '';

const formatBuildDate = (iso, lang) => {
  const [year, month, day] = String(iso).split('-');
  const monthName = MONTH_NAMES[lang]?.[Number(month) - 1];
  if (!year || !monthName || !day) return '';
  return `${Number(day)} ${monthName} ${year}`;
};

const footerIcons = {
  LinkedIn: <Linkedin size={16} />,
  Repositories: <FolderOpen size={16} />,
  GitHub: <Github size={16} />,
  ResearchGate: <Globe size={16} />,
};

const sectionToggleStyles = {
  about: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  experience: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  projects: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  research: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  skills: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  goals: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
  certificates: 'border-teal-400/35 bg-teal-500/10 text-teal-400 hover:bg-teal-500/20',
  contact: 'border-sky-400/35 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20',
};

const Home = () => {
  const { lang } = useAppContext();
  const data = siteData[lang];
  const [openSkillCategories, setOpenSkillCategories] = useState({ bioinformatics: true, wetLab: true, tools: true });
  const [formStatus, setFormStatus] = useState('idle');
  const [nextSubmissionAt, setNextSubmissionAt] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showOtherCerts, setShowOtherCerts] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState({});

  const buildYear = BUILD_DATE ? BUILD_DATE.slice(0, 4) : new Date().getFullYear();
  const formattedBuildDate = formatBuildDate(BUILD_DATE, lang);
  const buildDateLabel = formattedBuildDate
    ? (lang === 'ar' ? `آخر تحديث: ${formattedBuildDate}` : `Last updated: ${formattedBuildDate}`)
    : '';

  const toggleSection = (sectionId) => {
    setCollapsedSections((sections) => ({ ...sections, [sectionId]: !sections[sectionId] }));
  };

  const toggleSkillCategory = (categoryId) => {
    setOpenSkillCategories((prev) => ({ ...prev, [categoryId]: !prev[categoryId] }));
  };

  const sectionToggle = (sectionId, label) => (
    <button
      type="button"
      onClick={() => toggleSection(sectionId)}
      aria-expanded={!collapsedSections[sectionId]}
      aria-label={`${collapsedSections[sectionId] ? (lang === 'en' ? 'Expand' : 'إظهار') : (lang === 'en' ? 'Collapse' : 'إخفاء')} ${label}`}
      title={`${collapsedSections[sectionId] ? (lang === 'en' ? 'Expand' : 'إظهار') : (lang === 'en' ? 'Collapse' : 'إخفاء')} ${label}`}
      className={`section-collapse-control ${sectionToggleStyles[sectionId]} shrink-0`}
    >
      <motion.span animate={{ rotate: collapsedSections[sectionId] ? 0 : 180 }} transition={{ duration: 0.2 }}>
        <ChevronDown size={17} strokeWidth={2.3} />
      </motion.span>
    </button>
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Date.now() < nextSubmissionAt) {
      setFormStatus('cooldown');
      return;
    }

    setFormStatus('submitting');
    const formData = new FormData(e.target);

    if (formData.get('_gotcha')) {
      setFormStatus('success');
      e.target.reset();
      return;
    }

    try {
      const response = await fetch('https://formspree.io/f/xojyrkvd', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormStatus('success');
        setNextSubmissionAt(Date.now() + 60_000);
        e.target.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-28 overflow-x-hidden">
      <Helmet htmlAttributes={{ lang, dir: lang === 'ar' ? 'rtl' : 'ltr' }}>
        <title>{data.seo.title}</title>
        <meta name="description" content={data.seo.description} />
        <meta name="keywords" content={data.seo.keywords.join(', ')} />
      </Helmet>

      {/* ── 1. Hero ── */}
      <section id="home" className="pt-8 pb-6 sm:pt-12 sm:pb-10 md:pt-16 md:pb-12 flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        <div className="absolute top-1/4 start-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 end-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] -z-10" />
        <motion.div initial="hidden" animate="visible" variants={sec} className="max-w-4xl z-10">
          <motion.p variants={child} className="text-teal-400 font-mono mb-4 text-base sm:text-lg tracking-wide">
            {data.hero.greeting}
          </motion.p>
          <motion.h1 variants={child} className="text-3xl sm:text-5xl md:text-7xl font-heading font-extrabold mb-6 hero-title-gradient leading-tight">
            {data.hero.name}
          </motion.h1>
          <motion.div variants={child} className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-5">
            {data.hero.roles.map((role, i) => (
              <span key={i} className="px-4 py-2 glass-panel text-sm md:text-base border-teal-500/20 text-slate-300">
                {role}
              </span>
            ))}
          </motion.div>
          {data.hero.tagline && (
            <motion.p variants={child} className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-9">
              {data.hero.tagline}
            </motion.p>
          )}
          <motion.div variants={child} className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <a href="#research" className="inline-flex items-center justify-center min-h-12 px-8 py-3.5 btn-primary-teal font-bold rounded-full transition-all">
              {data.hero.cta1}
            </a>
            <a href={data.hero.cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-12 px-8 py-3.5 btn-secondary-sky font-bold rounded-full transition-all gap-2">
              <Download size={18} /> {data.hero.cta2}
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ── 2. About, Interests & Languages ── */}
      <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.about ? 'section-collapsed' : ''}`}>
        <div className="section-title-row flex items-center gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.about.title}</h2>
          {sectionToggle('about', data.about.title)}
          <div className="h-px bg-teal-500/40 flex-grow" />
        </div>
        <div className="section-content grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div variants={child} className="text-slate-300 leading-relaxed text-base md:text-lg flex flex-col gap-5">
            <p className="text-white">{data.about.content}</p>
            <div className="glass-panel p-5 border-s-4 border-s-teal-400 bg-teal-500/10 italic text-slate-200 text-base">
              "{data.about.researchGoal}"
            </div>
            <p className="text-slate-300 text-base">{data.about.differentiation}</p>

            <div className="mt-2">
              <h3 className="text-sky-400 font-bold text-base mb-3">{data.interests.title}:</h3>
              <div className="flex flex-wrap gap-2.5">
                {data.interests.items.map((it, i) => (
                  <span key={i} className="flex items-center gap-2 text-teal-300 text-sm font-mono border border-teal-400/30 px-3 py-1.5 rounded-lg bg-teal-500/10">
                    <Microscope size={15} /> {it}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-sky-400 font-bold text-base mb-3 flex items-center gap-2">
                <Globe size={18} /> {data.languages.title}:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {data.languages.items.map((l, i) => (
                  <div key={i} className="glass-panel px-4 py-3 border-slate-700/50 flex items-center gap-3 hover:border-teal-400/40 transition-colors text-start">
                    <FlagIcon code={l.code} />
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-bold text-white leading-snug">{l.name}</span>
                      <span className="text-xs text-teal-400 font-medium leading-snug">{l.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={child} className="relative group flex justify-center">
            <div className="absolute inset-0 bg-teal-400 rounded-full blur-2xl opacity-15 group-hover:opacity-30 transition-opacity duration-500 w-64 h-64 md:w-[320px] md:h-[320px] mx-auto" />
            <div className="glass-panel w-64 h-64 md:w-[320px] md:h-[320px] rounded-full flex items-center justify-center relative overflow-hidden border-2 border-teal-400/40 shadow-teal-glow">
              <img
                src={profileImg}
                alt={data.hero.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/320x320/0b1120/14b8a6?text=M.K'; }}
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ── 3. Education & Experience ── */}
      <motion.section id="experience" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.experience ? 'section-collapsed' : ''}`}>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Education */}
          <div>
            <div className="section-title-row flex items-center gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.education.title}</h2>
              {sectionToggle('experience', data.education.title)}
              <div className="h-px bg-teal-500/40 flex-grow" />
            </div>
            <div className="section-content flex flex-col gap-6">
              {data.education.items.map((ed, i) => (
                <div key={i} className="glass-panel p-6 border-teal-500/20 hover:border-teal-400/50 transition-all duration-300">
                  <GraduationCap className="w-8 h-8 text-teal-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-1">{ed.degree}</h3>
                  <p className="text-teal-400 font-medium mb-2">{ed.institution}</p>
                  <p className="text-slate-400 text-sm mb-4">{ed.location}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono text-sky-300 bg-sky-500/10 border border-sky-400/25 px-2.5 py-1 rounded">{ed.date}</span>
                    <span className="text-xs font-mono text-teal-300 bg-teal-500/10 border border-teal-400/25 px-2.5 py-1 rounded">{ed.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.experience.title}</h2>
              <div className="h-px bg-sky-500/40 flex-grow" />
            </div>
            <div className="section-content flex flex-col gap-6">
              {data.experience.items.map((ex, i) => (
                <div key={i} className="glass-panel p-6 border-sky-500/20 hover:border-sky-400/50 transition-all duration-300">
                  <TestTube className="w-8 h-8 text-sky-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-1">{ex.title}</h3>
                  <p className="text-sky-400 font-medium mb-2">{ex.location}</p>
                  <p className="text-slate-400 text-sm mb-4">{ex.date}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{ex.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── 4. Academic Projects ── */}
      <motion.section id="projects" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.projects ? 'section-collapsed' : ''}`}>
        <div className="section-title-row flex items-center gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.projects.title}</h2>
          {sectionToggle('projects', data.projects.title)}
          <div className="h-px bg-teal-500/40 flex-grow" />
        </div>
        <div className="section-content grid md:grid-cols-2 gap-7">
          {data.projects.items.map((proj, i) => {
            const isOrphanLast = data.projects.items.length % 2 === 1 && i === data.projects.items.length - 1;
            return (
              <motion.div
                key={i}
                variants={child}
                className={`glass-panel p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300 group border-teal-500/20 hover:border-teal-400/50 flex flex-col h-full ${isOrphanLast ? 'md:col-span-2 md:grid md:grid-cols-2 md:gap-8 md:items-center' : ''}`}
              >
                {proj.previewImage && (
                  <a
                    href={proj.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block shrink-0 rounded-xl overflow-hidden border border-slate-700/50 aspect-video bg-slate-950/60 ${isOrphanLast ? 'mb-5 md:mb-0' : 'mb-5'}`}
                  >
                    <img
                      src={proj.previewImage}
                      alt={`${proj.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                )}
                <div className="flex flex-col flex-grow h-full">
                  <div className="flex justify-between items-start mb-4">
                    <FileText className="w-7 h-7 text-teal-400 group-hover:text-sky-400 transition-colors" />
                    {proj.fileUrl && (
                      <a href={proj.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-full bg-teal-500/10 text-teal-300 text-xs font-bold border border-teal-400/30 hover:bg-teal-500/20 transition-colors">
                        <ExternalLink size={14} /> {lang === 'en' ? 'View PDF' : 'عرض PDF'}
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{proj.title}</h3>

                  <div className="flex flex-col gap-3.5 mb-6 flex-grow text-sm">
                    <div>
                      <h4 className="text-teal-400 font-bold mb-1">{lang === 'en' ? 'Problem:' : 'المشكلة:'}</h4>
                      <p className="text-slate-300 leading-relaxed">{proj.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sky-400 font-bold mb-1">{lang === 'en' ? 'Method:' : 'الطريقة:'}</h4>
                      <p className="text-slate-300 leading-relaxed">{proj.method}</p>
                    </div>
                    <div>
                      <h4 className="text-teal-300 font-bold mb-1">{lang === 'en' ? 'Result:' : 'النتيجة:'}</h4>
                      <p className="text-slate-300 leading-relaxed">{proj.result}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-700/50 mt-auto">
                    <h4 className="text-xs text-slate-400 font-mono mb-2.5 uppercase tracking-wider">{lang === 'en' ? 'Focus Areas & Methods' : 'المجالات والمنهجيات'}</h4>
                    <div className="flex flex-wrap gap-2">
                      {proj.tools.map((tag, j) => (
                        <span key={j} className="text-xs font-mono text-slate-300 bg-slate-800/50 border border-slate-700/50 px-2.5 py-1 rounded">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Open-source tools: GitHub repositories, not slides */}
        {data.tools?.items?.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-sky-400 flex items-center gap-2.5">
                <Github className="w-5 h-5" /> {data.tools.title}
              </h3>
              <div className="h-px bg-sky-500/40 flex-grow" />
            </div>
            <div className="grid md:grid-cols-2 gap-7">
              {data.tools.items.map((tool, i) => {
                const isWide = data.tools.items.length % 2 === 1 && i === data.tools.items.length - 1;
                return (
                  <motion.div
                    key={i}
                    variants={child}
                    className={`glass-panel p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300 group border-sky-500/20 hover:border-sky-400/50 flex flex-col h-full ${isWide ? 'md:col-span-2 md:grid md:grid-cols-2 md:gap-8 md:items-center' : ''}`}
                  >
                    <a
                      href={tool.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block shrink-0 rounded-xl overflow-hidden border border-slate-700/50 aspect-video bg-slate-950/60 ${isWide ? 'mb-5 md:mb-0' : 'mb-5'}`}
                    >
                      <img
                        src={tool.image}
                        alt={`${tool.title} terminal output`}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                    <div className="flex flex-col flex-grow h-full">
                      <div className="flex justify-between items-start gap-3 mb-3">
                        <h4 className="text-lg font-bold text-white font-mono break-all">{tool.title}</h4>
                        <a
                          href={tool.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 shrink-0 rounded-full bg-sky-500/10 text-sky-300 text-xs font-bold border border-sky-400/30 hover:bg-sky-500/20 transition-colors"
                        >
                          <Github size={14} /> {data.tools.repoLabel}
                        </a>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-6">{tool.summary}</p>
                      <div className="pt-4 border-t border-slate-700/50 mt-auto">
                        <div className="flex flex-wrap gap-2">
                          {tool.tags.map((tag, j) => (
                            <span key={j} className="text-xs font-mono text-slate-300 bg-slate-800/50 border border-slate-700/50 px-2.5 py-1 rounded">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </motion.section>

      {/* ── 5. Research & Outputs (Merged Reports, Posters & Science Communication) ── */}
      <motion.section id="research" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.research ? 'section-collapsed' : ''}`}>
        <div className="section-title-row flex items-center gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.researchOutputs.title}</h2>
          {sectionToggle('research', data.researchOutputs.title)}
          <div className="h-px bg-sky-500/40 flex-grow" />
        </div>

        <div className="section-content space-y-10">
          {/* Academic Reports */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2">
              <ClipboardList className="w-5 h-5" /> {data.reports.title}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {data.reports.items.map((report, i) => (
                <motion.div key={i} variants={child} className="glass-panel p-6 border-sky-500/20 hover:border-sky-400/50 transition-all duration-300 group flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center shrink-0">
                    <ClipboardList className="w-6 h-6 text-sky-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-2">{report.title}</h4>
                    <p className="text-slate-400 text-sm mb-3 leading-relaxed">{report.desc}</p>
                    <a href={report.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 text-sky-400 hover:text-teal-300 transition-colors text-sm font-bold">
                      <Download size={15} /> {lang === 'en' ? 'Download Report' : 'تحميل التقرير'}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Publications & Posters */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-teal-400 mb-4 flex items-center gap-2">
              <BookMarked className="w-5 h-5" /> {data.publications.title}
            </h3>
            <div className="grid gap-6">
              {data.publications.items.map((pub, i) => (
                <motion.div key={`pub-${i}`} variants={child} className="glass-panel p-6 border-teal-500/20 hover:border-teal-400/50 transition-all duration-300 group flex flex-col justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <BookMarked className="w-6 h-6 text-teal-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-white mb-3">{pub.title}</h4>
                      <div className="flex flex-wrap gap-2.5 items-center">
                        <span className="text-xs font-mono text-teal-300 bg-teal-500/10 border border-teal-400/30 px-3 py-1 rounded-full">{pub.type}</span>
                        <span className="text-xs text-slate-400 font-mono">{pub.date}</span>
                      </div>
                    </div>
                  </div>
                  {pub.link && (
                    <div className="mt-4 pt-3 border-t border-slate-700/50 flex justify-start">
                      <a href={pub.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-sky-400 hover:text-teal-300 transition-colors">
                        <ExternalLink size={14} /> {lang === 'en' ? 'View Poster' : 'عرض الملصق'}
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Science Communication */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-sky-400 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> {data.articles.title}
            </h3>
            <div className="grid gap-6">
              {data.articles.items.map((article, i) => (
                <motion.div key={`art-${i}`} variants={child} className="glass-panel p-6 border-sky-500/20 hover:border-sky-400/50 transition-all duration-300 group flex flex-col justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-sky-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                        <span className="text-xs font-mono text-slate-400">{lang === 'en' ? 'Article' : 'مقال'}</span>
                        <span className="text-xs font-mono text-teal-300 bg-teal-500/10 px-2.5 py-0.5 rounded border border-teal-400/30">{article.date}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors mb-2">{article.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{article.summary}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-700/50 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-slate-400">{lang === 'en' ? `Platform: ${article.platform}` : `المنصة: ${article.platform}`}</span>
                    {article.url && (
                      <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-sky-400 hover:text-teal-300 transition-colors">
                        {lang === 'en' ? 'View on LinkedIn' : 'عرض على لينكدإن'} <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </motion.section>

      {/* ── 8. Skills, Learning & Capabilities ── */}
      <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.skills ? 'section-collapsed' : ''}`}>
        <div className="section-title-row flex items-center gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.skills.title}</h2>
          {sectionToggle('skills', data.skills.title)}
          <div className="h-px bg-teal-500/40 flex-grow" />
        </div>

        <div className="section-content space-y-6">
          {/* Status Vocabulary Note */}
          {data.skills.legend?.length > 0 && (
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              <span className="text-slate-300 font-bold">{lang === 'en' ? 'Status key: ' : 'دليل الحالة: '}</span>
              {data.skills.legend.map((item) => `${item.level}: ${item.desc}`).join(' · ')}
            </p>
          )}

          <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 flex flex-col gap-4">
            {data.skills.categories.map((cat) => {
              const isCatOpen = Boolean(openSkillCategories[cat.id]);
              return (
              <div key={cat.id} id={`skill-category-${cat.id}`} className={`glass-panel overflow-hidden border ${getCatSurface(cat.id)}`}>
                <button
                  type="button"
                  onClick={() => toggleSkillCategory(cat.id)}
                  aria-expanded={isCatOpen}
                  aria-controls={`skill-category-${cat.id}`}
                  className={`w-full px-6 py-4 flex items-center justify-between transition-colors ${isCatOpen ? getCatHighlight(cat.id) : 'hover:bg-teal-500/5'}`}
                >
                  <div className={`flex items-center gap-3.5 font-bold text-base sm:text-lg text-start ${getCatColor(cat.id)}`}>
                    {getIcon(cat.id)}
                    <span>{cat.title}</span>
                  </div>
                  <motion.div animate={{ rotate: isCatOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown className="text-slate-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {isCatOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="px-6 pb-6 pt-3 grid sm:grid-cols-2 gap-3.5">
                        {cat.items.map((skill, i) => (
                          <div key={i} className="flex flex-col gap-2.5 glass-panel p-4 border-slate-700/50 bg-slate-950/50">
                            <div className="flex justify-between items-center gap-2">
                              <span className="text-white text-sm font-semibold">{skill.name}</span>
                              <span className={`text-xs font-mono px-2 py-0.5 rounded border shrink-0 ${levelColor(skill.level)}`}>
                                {skill.level}
                              </span>
                            </div>
                            <div className="skill-bar-track">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.proficiency}%` }}
                                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                                className={`skill-bar-fill ${getCatBarColor(cat.id)}`}
                                style={{ '--bar-width': `${skill.proficiency}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-panel p-6 border-teal-500/20 bg-teal-500/10">
              <h3 className="text-lg font-bold text-teal-400 mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5" /> {data.learning.title}
              </h3>
              <ul className="space-y-3">
                {data.learning.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-200 text-sm">
                    <Zap className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-6 border-sky-500/20 bg-sky-500/10">
              <h3 className="text-lg font-bold text-sky-400 mb-4 flex items-center gap-2">
                <Compass className="w-5 h-5" /> {data.capabilities.title}
              </h3>
              <ul className="space-y-3">
                {data.capabilities.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-2" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </div>
      </motion.section>

      {/* ── 9. Strategic Goals ── */}
      <motion.section id="goals" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.goals ? 'section-collapsed' : ''}`}>
        <motion.div variants={child} className="glass-panel p-7 md:p-9 border-sky-500/25 relative overflow-hidden flex flex-col md:flex-row gap-7 items-center">
          <div className="section-content absolute -top-16 -end-16 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="section-content w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center shrink-0 border border-sky-400/30">
            <Target className="w-8 h-8 text-sky-400" />
          </div>
          <div className="w-full">
            <h2 className="section-title-row text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-4 flex items-center gap-3">
              {data.goals.title}
              {sectionToggle('goals', data.goals.title)}
            </h2>
            <ul className="section-content space-y-3">
              {data.goals.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base">
                  <div className="w-6 h-6 rounded-full bg-teal-500/15 text-teal-300 flex items-center justify-center shrink-0 text-xs font-bold border border-teal-400/30 mt-0.5">
                    {i + 1}
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.section>

      {/* ── 10. Certificates & Credentials ── */}
      <motion.section id="certificates" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.certificates ? 'section-collapsed' : ''}`}>
        <div className="section-title-row flex flex-col items-start text-start gap-3 mb-10">
          <div className="w-full flex items-center gap-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.certificates.title}</h2>
            {sectionToggle('certificates', data.certificates.title)}
            <div className="h-px bg-teal-500/40 flex-grow" />
          </div>
          {data.certificates.subtitle && (
            <p className="text-slate-400 text-sm md:text-base max-w-2xl">{data.certificates.subtitle}</p>
          )}
        </div>

        <div className="section-content">
          {/* Core Credentials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.certificates.items.map((cert, i) => (
              <motion.div key={i} variants={child} className="glass-panel p-6 border-teal-500/20 hover:border-teal-400/50 transition-all duration-300 group flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform border border-teal-400/25">
                  <Award className="w-7 h-7 text-teal-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1.5">{cert.title}</h3>
                <p className="text-sky-400 text-sm font-medium mb-1">{cert.issuer}</p>
                {cert.date && (
                  <p className="text-slate-400 font-mono text-xs mb-3">{cert.date}</p>
                )}
                {cert.summary && (
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">{cert.summary}</p>
                )}

                {cert.status === 'in_progress' ? (
                  <span className="mt-auto px-5 py-2 border border-sky-400/35 bg-sky-500/10 text-sky-300 rounded-full text-xs font-bold">
                    {lang === 'en' ? 'In Progress' : 'قيد الدراسة'}
                  </span>
                ) : cert.fileUrl ? (
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-1.5 min-h-11 px-5 border border-teal-400/35 text-teal-300 rounded-full text-xs font-bold hover:bg-teal-500/15 transition-colors"
                  >
                    <ExternalLink size={13} />
                    {cert.fileUrl.startsWith('http')
                      ? (lang === 'en' ? 'Verify Credential' : 'التحقق من الشهادة')
                      : (lang === 'en' ? 'View Certificate' : 'عرض الشهادة')}
                  </a>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Secondary Section: Other Certificates */}
          {data.certificates.otherItems?.length > 0 && (
            <div className="mt-12">
              <div className="flex flex-col items-center text-center gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setShowOtherCerts((prev) => !prev)}
                  aria-expanded={showOtherCerts}
                  aria-controls="other-certificates-panel"
                  className="other-certs-toggle inline-flex items-center justify-center min-h-11 gap-3 px-6 py-3 glass-panel border-teal-400/35 hover:border-teal-400/60 text-teal-300 font-bold text-sm transition-all"
                >
                  <FolderOpen size={17} />
                  <span>{data.certificates.otherTitle} ({data.certificates.otherItems.length})</span>
                  <motion.span animate={{ rotate: showOtherCerts ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={17} />
                  </motion.span>
                </button>
                {data.certificates.otherSubtitle && (
                  <p className="text-slate-400 text-xs max-w-xl">{data.certificates.otherSubtitle}</p>
                )}
              </div>

              {/* Items stay in the DOM at all times so the panel can never be empty
                  and the prerendered HTML keeps them for crawlers and no-JS readers. */}
              <div
                id="other-certificates-panel"
                data-collapsed={showOtherCerts ? 'false' : 'true'}
                className="other-certs-panel grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
              >
                {data.certificates.otherItems.map((cert, i) => (
                  <div key={i} className="glass-panel p-5 border-slate-700/50 hover:border-sky-400/40 transition-colors flex flex-col items-center text-center">
                    <h4 className="text-base font-bold text-white mb-1">{cert.title}</h4>
                    <p className="text-slate-400 text-xs mb-1">{cert.issuer}</p>
                    {cert.date && <p className="text-slate-500 font-mono text-xs mb-3">{cert.date}</p>}
                    {cert.fileUrl && (
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-1.5 min-h-11 px-4 border border-teal-400/35 text-teal-300 rounded-full text-xs font-semibold hover:bg-teal-500/15 transition-colors"
                      >
                        <ExternalLink size={12} /> {lang === 'en' ? 'View Certificate' : 'عرض الشهادة'}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.section>

      {/* ── 11. Contact ── */}
      <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={sec} className={`max-w-6xl mx-auto px-4 w-full ${collapsedSections.contact ? 'section-collapsed' : ''}`}>
        <div className="glass-panel p-7 md:p-11 border-teal-500/25 relative overflow-hidden">
          <div className="absolute -top-24 -end-24 w-48 h-48 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="section-title-row flex items-center gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white">{data.contact.title}</h2>
            {sectionToggle('contact', data.contact.title)}
            <div className="h-px bg-teal-500/40 flex-grow" />
          </div>

          <div className="section-content">
            <div className="flex justify-start mb-5">
              <a href={`mailto:${data.contact.academicEmail}`} className="inline-flex items-center gap-2 min-h-11 text-sky-400 hover:text-sky-300 transition-colors font-mono text-xs sm:text-sm break-all">
                <Mail size={16} className="text-sky-400 shrink-0" /> {data.contact.academicEmail}
              </a>
            </div>

            <div className="flex justify-start flex-wrap gap-3 mb-8 relative z-10">
              {data.contact.social.map((s, i) => {
                const icons = { LinkedIn: <Linkedin size={17} />, Repositories: <FolderOpen size={17} />, GitHub: <Github size={17} />, ResearchGate: <Globe size={17} /> };
                return (
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-11 text-sky-300 hover:text-sky-400 border border-sky-400/25 hover:border-sky-400/50 px-4 rounded-full text-sm transition-all bg-slate-900/60">
                    {icons[s.platform]} {s.platform}
                  </a>
                );
              })}
            </div>

            <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
              {formStatus === 'success' && (
                <div className="bg-teal-500/15 border border-teal-400/50 text-teal-300 px-4 py-3 rounded-lg text-center text-sm font-bold">
                  {data.contact.form.successMsg}
                </div>
              )}
              {formStatus === 'error' && (
                <div className="bg-rose-500/15 border border-rose-400/50 text-rose-300 px-4 py-3 rounded-lg text-center text-sm font-bold">
                  {data.contact.form.errorMsg}
                </div>
              )}
              {formStatus === 'cooldown' && (
                <div className="bg-sky-500/15 border border-sky-400/50 text-sky-300 px-4 py-3 rounded-lg text-center text-sm font-bold">
                  {lang === 'ar' ? 'يرجى الانتظار دقيقة قبل إرسال رسالة أخرى.' : 'Please wait one minute before sending another message.'}
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{data.contact.form.nameLabel}</label>
                  <input type="text" name="name" required maxLength="100" autoComplete="name" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">{data.contact.form.emailLabel}</label>
                  <input type="email" name="email" required maxLength="254" autoComplete="email" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{data.contact.form.msgLabel}</label>
                <textarea name="message" required rows="4" maxLength="4000" className="w-full bg-slate-950/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors" />
              </div>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-honeypot" />
              <button disabled={formStatus === 'submitting'} className="w-auto px-8 py-3.5 btn-primary-teal font-bold rounded-full transition-all inline-flex items-center justify-center gap-2 group disabled:opacity-50">
                <Send className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                {formStatus === 'submitting' ? '...' : data.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </motion.section>

      {/* ── Footer ── */}
      <footer className="px-4">
        <div className="max-w-6xl mx-auto border-t border-slate-700/50 pt-8 flex flex-col items-center gap-4 text-center">
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-1">
            <a href={`mailto:${data.contact.academicEmail}`} className="inline-flex items-center gap-2 min-h-11 text-slate-300 hover:text-teal-300 font-mono text-xs sm:text-sm break-all transition-colors">
              <Mail size={16} className="text-teal-400 shrink-0" /> {data.contact.academicEmail}
            </a>
            {data.contact.social.map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-11 text-slate-300 hover:text-sky-400 text-xs sm:text-sm transition-colors">
                {footerIcons[s.platform]} {s.platform}
              </a>
            ))}
          </div>
          <div className="text-slate-500 font-mono text-xs flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <p>© {buildYear} {data.hero.name}. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
            {buildDateLabel && (
              <>
                <span className="hidden sm:inline text-slate-600" aria-hidden="true">|</span>
                <p>{buildDateLabel}</p>
              </>
            )}
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={scrollToTop}
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        aria-label="Back to top"
      >
        <ArrowUp size={22} />
      </button>

    </div>
  );
};

export default Home;
