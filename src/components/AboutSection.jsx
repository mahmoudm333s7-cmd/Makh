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

          <p className="ink-secondary text-base">{data.about.differentiation}</p>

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

        <motion.div variants={child} className="relative isolate group flex justify-center items-center w-full min-h-[340px] sm:min-h-[390px]">
          <div className="absolute w-64 h-64 md:w-[320px] md:h-[320px] rounded-full bg-blue-500/15 blur-[72px] transition-opacity duration-700 group-hover:opacity-90 opacity-70 pointer-events-none" />

          {/* Soft orbital artwork around the original circular portrait */}
          <svg viewBox="0 0 420 420" className="absolute w-[min(100%,420px)] aspect-square overflow-visible pointer-events-none" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="aboutOrbitGradient" x1="55" y1="65" x2="365" y2="350" gradientUnits="userSpaceOnUse">
                <stop stopColor="#527BFF" stopOpacity=".82" />
                <stop offset="1" stopColor="#FF5964" stopOpacity=".72" />
              </linearGradient>
              <radialGradient id="aboutHaloGradient">
                <stop stopColor="#527BFF" stopOpacity=".16" />
                <stop offset="1" stopColor="#527BFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="210" cy="210" r="184" fill="url(#aboutHaloGradient)" />
            <ellipse cx="210" cy="210" rx="178" ry="128" stroke="url(#aboutOrbitGradient)" strokeOpacity=".52" strokeWidth="1.2" transform="rotate(-28 210 210)" />
            <ellipse cx="210" cy="210" rx="160" ry="145" stroke="#8BA8FF" strokeOpacity=".22" strokeWidth="1" transform="rotate(34 210 210)" />
            <path d="M72 278C122 326 286 344 348 235" stroke="url(#aboutOrbitGradient)" strokeOpacity=".46" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="65" cy="173" r="4.5" fill="#8BA8FF" />
            <circle cx="345" cy="132" r="5" fill="#FF5964" />
            <circle cx="315" cy="337" r="3.5" fill="#527BFF" />
            <circle cx="111" cy="70" r="3" fill="#8BA8FF" />
          </svg>

          <div className="absolute top-[13%] start-[8%] sm:start-[12%] rounded-full border border-blue-300/20 bg-slate-950/65 px-3 py-2 backdrop-blur-xl shadow-lg shadow-blue-950/20">
            <span className="font-mono text-[9px] tracking-[.18em] text-blue-200/90">BIO / DATA</span>
          </div>
          <div className="absolute bottom-[12%] end-[5%] sm:end-[10%] rounded-full border border-rose-300/20 bg-slate-950/65 px-3 py-2 backdrop-blur-xl shadow-lg shadow-rose-950/20">
            <span className="font-mono text-[9px] tracking-[.16em] text-rose-200/90">GENOMICS</span>
          </div>

          <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 md:w-[288px] md:h-[288px] rounded-full p-[5px] bg-gradient-to-br from-blue-400/80 via-blue-300/20 to-rose-400/75 shadow-[0_0_55px_rgba(82,123,255,0.18)]">
            <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-slate-950/80">
              {!imgFailed ? (
                <img
                  src={profileImg}
                  alt={data.hero.name}
                  loading="lazy"
                  decoding="async"
                  width="320"
                  height="320"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-rose-500/15 font-heading font-extrabold text-5xl tracking-[.12em] text-blue-100">
                  MKH
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
