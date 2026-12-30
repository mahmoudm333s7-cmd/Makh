import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Microscope, Globe } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import SectionHeader from './SectionHeader';
import { sec, child } from '../utils/motion';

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

const AboutSection = ({ data, lang }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full"
    >
      <SectionHeader title={data.about.title} accent="teal" lang={lang} />

      <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <motion.div variants={child} className="ink-secondary leading-relaxed text-base md:text-lg flex flex-col gap-5">
          <p className="ink-primary font-medium">{data.about.content}</p>

          <blockquote className="glass-panel p-5 border-s-4 border-s-blue-400 bg-teal-soft italic ink-primary text-base">
            “{data.about.researchGoal}”
          </blockquote>

          {data.about.differentiation && (
            <p className="ink-secondary text-base">{data.about.differentiation}</p>
          )}

          <div className="mt-1">
            <h3 className="accent-sky font-bold text-base mb-3">{data.interests.title}:</h3>
            <div className="flex flex-wrap gap-2.5">
              {data.interests.items.map((it, i) => (
                <span key={i} className="inline-flex items-center gap-2 pill-teal text-sm font-mono px-3 py-1.5 rounded-lg">
                  <Microscope size={15} aria-hidden="true" /> {it}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2">
            <h3 className="accent-sky font-bold text-base mb-3 flex items-center gap-2">
              <Globe size={18} aria-hidden="true" /> {data.languages.title}:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {data.languages.items.map((l, i) => (
                <div
                  key={i}
                  className="glass-panel px-4 py-3 border-subtle-theme hover:border-teal-theme-strong flex items-center gap-3 transition-colors text-start"
                >
                  <FlagIcon code={l.code} />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold ink-primary leading-snug">{l.name}</span>
                    <span className="text-xs accent-teal font-medium leading-snug">{l.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={child} className="relative group flex justify-center">
          <div className="absolute inset-0 bg-blue-400 rounded-full blur-2xl opacity-15 group-hover:opacity-25 transition-opacity duration-500 w-64 h-64 md:w-[320px] md:h-[320px] mx-auto pointer-events-none" />
          <div className="glass-panel w-64 h-64 md:w-[320px] md:h-[320px] rounded-full flex items-center justify-center relative overflow-hidden border-2 border-teal-theme shadow-teal-glow">
            {!imgFailed ? (
              <img
                src={profileImg}
                alt={data.hero.name}
                loading="lazy"
                decoding="async"
                width="320"
                height="320"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-teal-soft font-heading font-extrabold text-5xl accent-teal-text">
                MK
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
