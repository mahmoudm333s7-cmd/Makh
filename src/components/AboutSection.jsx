import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Microscope } from 'lucide-react';
import SectionHeader from './SectionHeader';
import profileImg from '../assets/profile.jpg';
import { sec } from '../utils/motion';

const FlagIcon = ({ code }) => {
  if (code === 'EG') {
    return (
      <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-subtle-theme" aria-hidden="true">
        <rect width="24" height="5.33" y="0" fill="#ce1126" />
        <rect width="24" height="5.34" y="5.33" fill="#ffffff" />
        <rect width="24" height="5.33" y="10.67" fill="#000000" />
        <circle cx="12" cy="8" r="1.4" fill="#c09300" />
      </svg>
    );
  }
  if (code === 'GB') {
    return (
      <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-subtle-theme" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3" />
        <path d="M0 0 L24 16 M24 0 L0 16" stroke="#c8102e" strokeWidth="1.4" />
        <path d="M12 0 V16 M0 8 H24" stroke="#ffffff" strokeWidth="5" />
        <path d="M12 0 V16 M0 8 H24" stroke="#c8102e" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="w-7 h-5 rounded-sm shrink-0 border border-subtle-theme" aria-hidden="true">
      <rect width="24" height="5.33" y="0" fill="#000000" />
      <rect width="24" height="5.34" y="5.33" fill="#dd0000" />
      <rect width="24" height="5.33" y="10.67" fill="#ffce00" />
    </svg>
  );
};

const AboutSection = ({ data, lang }) => (
  <motion.section id="about" initial="hidden" whileInView="visible"
    viewport={{ once: true, amount: 0.08 }} variants={sec}
    className="about-section scroll-mt-28 max-w-6xl mx-auto px-4 w-full">
    <SectionHeader title={data.about.title} accent="teal" lang={lang} />
    <div className="about-content">
      <div className="about-copy">
      <p className="ink-primary about-intro">{data.about.content}</p>
      <div className="about-details">
        <div className="about-interest-box">
          <h3 className="accent-sky font-bold flex items-center gap-2"><Microscope size={18} aria-hidden="true" />{data.interests.title}</h3>
          <div className="about-interests">
            {data.interests.items.map(item => <span key={item} className="about-interest">{item}</span>)}
          </div>
        </div>
        <div>
          <h3 className="accent-sky font-bold flex items-center gap-2"><Globe size={18} aria-hidden="true" />{data.languages.title}</h3>
          <div className="about-languages">
            {data.languages.items.map(item => <div key={item.code}><FlagIcon code={item.code} /><span className="about-language-text"><strong>{item.name}</strong><span>{item.level}</span></span></div>)}
          </div>
        </div>
      </div>
      </div>
      <figure className="about-portrait">
        <img src={profileImg} alt={lang === 'ar' ? 'صورة محمود خلف الله' : 'Portrait of Mahmoud KhalafAllah'} width="280" height="340" loading="lazy" />
      </figure>
    </div>
  </motion.section>
);

export default AboutSection;
