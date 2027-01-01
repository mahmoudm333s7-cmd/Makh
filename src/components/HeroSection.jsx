import React from 'react';
import portrait from '../assets/mahmoud-portrait.webp';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';

const HAS_CV = typeof __HAS_CV__ !== 'undefined' ? __HAS_CV__ : false;

const HeroSection = ({ data, lang }) => {
  const nameParts = data.hero.name.trim().split(/\s+/);
  const givenNames = nameParts.slice(0, 2).join(' ');
  const familyName = nameParts.slice(2).join(' ');

  return (
    <section id="home" className="portfolio-hero scroll-mt-24 max-w-6xl mx-auto w-full px-4 sm:px-6">
      <div className="hero-inner">
        <div className="hero-portrait">
          <img src={portrait} alt={lang === 'ar' ? 'صورة محمود خلف الله' : 'Portrait of Mahmoud KhalafAllah'}
            width="640" height="760" loading="eager" decoding="async" />
        </div>
        <h1 className="hero-name">
          <span>{givenNames}</span>{' '}
          {familyName && <span>{familyName}</span>}
        </h1>
        <ul className="hero-roles">
          {data.hero.roles.map((role) => <li key={role}>{role}</li>)}
        </ul>
        <p className="hero-description">{data.hero.tagline}</p>
        <div className="hero-actions">
          <a href="#featured" className="hero-primary">
            {lang === 'ar' ? 'شاهد دراسة الحالة' : 'View case study'}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a href="#tools" className="hero-secondary">
            {data.hero.cta1}<ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
          </a>
          {HAS_CV && data.hero.cvUrl ? (
            <a href={data.hero.cvUrl} target="_blank" rel="noopener noreferrer" className="hero-cv" aria-label={data.hero.cta2} title={data.hero.cta2}>
              <Download size={17} aria-hidden="true" />
              <span>{data.hero.cta2}</span>
            </a>
          ) : (
            <a href={'mailto:' + data.contact.academicEmail + '?subject=' + encodeURIComponent(lang === 'ar' ? 'طلب السيرة الذاتية' : 'CV Request')}
              className="hero-cv" aria-label={data.hero.cta2Missing || 'Request CV'} title={data.hero.cta2Missing || 'Request CV'}>
              <Mail size={17} aria-hidden="true" />
              <span>{data.hero.cta2Missing || (lang === 'ar' ? 'اطلب السيرة الذاتية' : 'Request CV')}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
