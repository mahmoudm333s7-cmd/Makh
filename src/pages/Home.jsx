import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowUp, Dna } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import siteData from '../data/siteData.json';
import HeroSection from '../components/HeroSection';
import FeaturedCaseStudySection from '../components/FeaturedCaseStudySection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import ToolsSection from '../components/ToolsSection';
import ProjectsSection from '../components/ProjectsSection';
import ResearchSection from '../components/ResearchSection';
import SkillsSection from '../components/SkillsSection';
import SequencePlayground from '../components/SequencePlayground';
import CertificatesSection from '../components/CertificatesSection';
import NotesSection from '../components/NotesSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import PreviewModal from '../components/PreviewModal';
import CaseStudyDrawer from '../components/CaseStudyDrawer';

const SITE_ORIGIN = String(import.meta.env.VITE_SITE_URL || 'https://mahmoud-khalafallah.vercel.app').replace(/\/+$/, '');

const Home = () => {
  const { lang } = useAppContext();
  const data = siteData[lang];
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [collapsedSections, setCollapsedSections] = useState({});
  const [previewItem, setPreviewItem] = useState(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [isSequencePlaygroundOpen, setIsSequencePlaygroundOpen] = useState(false);

  const toggleSection = (sectionId) => {
    setCollapsedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 500);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const canonicalUrl = lang === 'ar' ? `${SITE_ORIGIN}/ar/` : `${SITE_ORIGIN}/`;

  return (
    <div className="portfolio-layout flex flex-col gap-10 md:gap-16 pb-20 overflow-x-clip">
      <Helmet htmlAttributes={{ lang, dir: lang === 'ar' ? 'rtl' : 'ltr' }}>
        <title>{data.seo.title}</title>
        <meta name="description" content={data.seo.description} />
        <meta name="keywords" content={data.seo.keywords.join(', ')} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href={`${SITE_ORIGIN}/`} />
        <link rel="alternate" hrefLang="ar" href={`${SITE_ORIGIN}/ar/`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE_ORIGIN}/`} />
        <meta name="author" content="Mahmoud Mohamed KhalafAllah" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mahmoud KhalafAllah Portfolio" />
        <meta property="og:locale" content={lang === 'ar' ? 'ar_EG' : 'en_US'} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={data.seo.title} />
        <meta property="og:description" content={data.seo.description} />
        <meta property="og:image" content={`${SITE_ORIGIN}/og-hero.jpg`} />
        <meta property="og:image:alt" content={data.seo.title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.seo.title} />
        <meta name="twitter:description" content={data.seo.description} />
        <meta name="twitter:image" content={`${SITE_ORIGIN}/og-hero.jpg`} />
        <meta name="twitter:image:alt" content={data.seo.title} />
      </Helmet>

      {/* Subtle reading progress indicator */}
      <div
        className="scroll-progress-bar print-hidden"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <HeroSection data={data} lang={lang} />
      <AboutSection data={data} lang={lang} />
      <FeaturedCaseStudySection
        data={data}
        lang={lang}
        onOpenCaseStudy={setActiveCaseStudy}
        onPreview={setPreviewItem}
      />
      <ToolsSection
        data={data}
        lang={lang}
        isCollapsed={Boolean(collapsedSections.tools)}
        onToggle={() => toggleSection('tools')}
        onOpenCaseStudy={setActiveCaseStudy}
      />
      <ExperienceSection data={data} lang={lang} />
      <ProjectsSection
        data={data}
        lang={lang}
        isCollapsed={Boolean(collapsedSections.projects)}
        onToggle={() => toggleSection('projects')}
        onPreview={setPreviewItem}
      />
      <ResearchSection
        data={data}
        lang={lang}
        isCollapsed={Boolean(collapsedSections.research)}
        onToggle={() => toggleSection('research')}
        onPreview={setPreviewItem}
      />
      <SkillsSection
        data={data}
        lang={lang}
        isCollapsed={Boolean(collapsedSections.skills)}
        onToggle={() => toggleSection('skills')}
      />
      <CertificatesSection
        data={data}
        lang={lang}
        isCollapsed={Boolean(collapsedSections.certificates)}
        onToggle={() => toggleSection('certificates')}
      />
      <NotesSection lang={lang} />
      <ContactSection data={data} lang={lang} />
      <Footer data={data} lang={lang} />

      <button
        type="button"
        onClick={() => setIsSequencePlaygroundOpen(true)}
        className={`sequence-playground-trigger print-hidden ${showBackToTop ? 'visible' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={isSequencePlaygroundOpen}
        aria-label={lang === 'ar' ? 'فتح مختبر تسلسل DNA' : 'Open DNA Playground'}
        title={lang === 'ar' ? 'مختبر تسلسل DNA' : 'DNA Playground'}
      >
        <Dna size={21} aria-hidden="true" />
        <span>{lang === 'ar' ? 'مختبر DNA' : 'DNA Playground'}</span>
      </button>

      <button
        type="button"
        onClick={scrollToTop}
        className={`back-to-top print-hidden ${showBackToTop ? 'visible' : ''}`}
        aria-label={lang === 'ar' ? 'العودة إلى الأعلى' : 'Back to top'}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      <SequencePlayground
        lang={lang}
        isOpen={isSequencePlaygroundOpen}
        onClose={() => setIsSequencePlaygroundOpen(false)}
      />

      <PreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        ui={data.ui}
      />
      <CaseStudyDrawer
        tool={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        lang={lang}
        repoLabel={data.tools.repoLabel}
        demoLabel={data.tools.demoLabel}
        ui={data.ui}
      />
    </div>
  );
};

export default Home;
