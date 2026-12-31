import React from 'react';
import portrait from '../assets/mahmoud-portrait.webp';
import { ArrowDownRight, ArrowUpRight, Download, Mail } from 'lucide-react';

const HAS_CV = typeof __HAS_CV__ !== 'undefined' ? __HAS_CV__ : false;

function HelixIllustration() {
  const points = Array.from({ length: 101 }, (_, i) => {
    const t = i / 100;
    const x = 16 + t * 308;
    const angle = t * Math.PI * 5.4;
    const amplitude = 35 + 16 * Math.sin(t * Math.PI);
    return { x, a: 100 + amplitude * Math.sin(angle), b: 100 - amplitude * Math.sin(angle), depth: Math.cos(angle) };
  });
  const strand = (side) => points.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(2) + ',' + p[side].toFixed(2)).join(' ');
  return (
    <div className="hero-illustration" aria-hidden="true">
      <svg viewBox="0 0 340 200" className="helix-svg">
        <defs>
          <pattern id="helix-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth=".6" />
          </pattern>
          <linearGradient id="helix-ink" x1="0" x2="1">
            <stop stopColor="#58d6bd" stopOpacity=".4" />
            <stop offset=".45" stopColor="#78a9ff" />
            <stop offset="1" stopColor="#e5ac59" stopOpacity=".8" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="338" height="198" rx="15" fill="url(#helix-grid)" className="helix-grid" />
        <path d="M16 100H324" className="helix-axis" />
        {points.filter((_, i) => i % 3 === 0).map((p) => (
          <line key={p.x} x1={p.x} y1={p.a} x2={p.x} y2={p.b} stroke="#82adff" strokeWidth="1.5" opacity={0.3 + (p.depth + 1) * 0.22} />
        ))}
        <path d={strand('a')} className="helix-strand" pathLength="1" fill="none" stroke="url(#helix-ink)" strokeWidth="3" strokeLinecap="round" />
        <path d={strand('b')} className="helix-strand helix-strand-second" pathLength="1" fill="none" stroke="url(#helix-ink)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const HeroSection = ({ data, lang }) => (
  <section id="home" className="portfolio-hero scroll-mt-24 max-w-6xl mx-auto w-full px-4 sm:px-6">
    <div className="hero-inner">
      <div className="hero-copy">
        <div className="hero-portrait">
          <img src={portrait} alt={lang === 'ar' ? 'صورة محمود خلف الله' : 'Portrait of Mahmoud KhalafAllah'}
            width="640" height="760" loading="eager" decoding="async" />
        </div>
        <h1 className="hero-name">{data.hero.name}</h1>
        <p className="hero-description">{data.hero.tagline}</p>
        <div className="hero-actions">
          <a href="#featured" className="hero-primary">
            {lang === 'ar' ? 'شاهد دراسة الحالة' : 'View case study'}
            <ArrowDownRight size={17} className="rtl:-scale-x-100" aria-hidden="true" />
          </a>
          <a href="#tools" className="hero-secondary">
            {data.hero.cta1}<ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
          </a>
          {HAS_CV && data.hero.cvUrl ? (
            <a href={data.hero.cvUrl} target="_blank" rel="noopener noreferrer" className="hero-cv" aria-label={data.hero.cta2} title={data.hero.cta2}>
              <Download size={17} aria-hidden="true" />
            </a>
          ) : (
            <a href={'mailto:' + data.contact.academicEmail + '?subject=' + encodeURIComponent(lang === 'ar' ? 'طلب السيرة الذاتية' : 'CV Request')} className="hero-cv" aria-label={data.hero.cta2Missing || 'Request CV'} title={data.hero.cta2Missing || 'Request CV'}>
              <Mail size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <HelixIllustration />
    </div>
  </section>
);

export default HeroSection;
