import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Sparkles, ArrowUpRight, ArrowDown } from 'lucide-react';
import { sec, child } from '../utils/motion';

const HAS_CV = typeof __HAS_CV__ !== 'undefined' ? __HAS_CV__ : false;

const FrontierVisual = () => (
  <div className="relative hidden lg:flex w-full max-w-[440px] aspect-square items-center justify-center" aria-hidden="true">
    <div className="absolute inset-8 rounded-full border border-blue-400/15" />
    <div className="absolute inset-16 rounded-full border border-rose-400/15 border-dashed frontier-orbit" />
    <div className="absolute inset-[5.5rem] rounded-full border border-blue-300/10 frontier-orbit-reverse" />
    <div className="absolute inset-20 rounded-full bg-blue-500/10 blur-3xl" />

    <svg viewBox="0 0 420 420" className="relative z-10 w-full h-full overflow-visible">
      <defs>
        <linearGradient id="frontierCore" x1="90" y1="80" x2="330" y2="340" gradientUnits="userSpaceOnUse">
          <stop stopColor="#527BFF" stopOpacity=".24" />
          <stop offset="1" stopColor="#FF5964" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="frontierPath" x1="80" y1="110" x2="350" y2="310" gradientUnits="userSpaceOnUse">
          <stop stopColor="#527BFF" />
          <stop offset="1" stopColor="#FF5964" />
        </linearGradient>
      </defs>

      <g opacity=".48" stroke="#527BFF" strokeWidth="1">
        <path d="M210 54V112M210 308V366M54 210H112M308 210H366" />
        <path d="m100 100 44 44m132 132 44 44M320 100l-44 44m-132 132-44 44" strokeDasharray="3 7" />
      </g>

      <g fill="none" stroke="url(#frontierPath)" strokeWidth="1.5" opacity=".8">
        <path d="M92 214 145 145 210 120 278 151 328 211 278 279 210 302 143 276 92 214Z" />
        <path d="M145 145 143 276M278 151 278 279M92 214 328 211M145 145 278 279M278 151 143 276" opacity=".42" />
      </g>

      <g fill="#090D18" strokeWidth="2">
        <circle cx="92" cy="214" r="7" stroke="#527BFF" />
        <circle cx="145" cy="145" r="5.5" stroke="#8BA8FF" />
        <circle cx="210" cy="120" r="8" stroke="#527BFF" />
        <circle cx="278" cy="151" r="6" stroke="#FF5964" />
        <circle cx="328" cy="211" r="7" stroke="#FF5964" />
        <circle cx="278" cy="279" r="5.5" stroke="#527BFF" />
        <circle cx="210" cy="302" r="8" stroke="#FF5964" />
        <circle cx="143" cy="276" r="6" stroke="#8BA8FF" />
      </g>

      <circle cx="210" cy="210" r="68" fill="url(#frontierCore)" stroke="#8BA8FF" strokeOpacity=".55" />
      <circle cx="210" cy="210" r="50" fill="#0D172B" stroke="#527BFF" strokeOpacity=".6" />
      <circle cx="210" cy="210" r="34" fill="#527BFF" fillOpacity=".09" stroke="#527BFF" strokeOpacity=".34" />
      <g className="frontier-node-pulse">
        <circle cx="210" cy="210" r="17" fill="#527BFF" fillOpacity=".18" />
        <circle cx="210" cy="210" r="6" fill="#B8C9FF" />
      </g>
      <path d="M190 210h40M210 190v40" stroke="#8BA8FF" strokeOpacity=".46" strokeWidth="1" />
    </svg>

    <div className="absolute top-[13%] left-0 rounded-xl border border-blue-300/20 bg-slate-950/80 px-3 py-2 shadow-lg shadow-blue-950/30 backdrop-blur-md">
      <span className="block text-[9px] font-mono uppercase tracking-[.2em] text-blue-200/80">BIO / DATA</span>
      <span className="mt-1 block h-1 w-14 rounded-full bg-blue-400/70" />
    </div>
    <div className="absolute bottom-[13%] right-0 rounded-xl border border-rose-300/20 bg-slate-950/80 px-3 py-2 shadow-lg shadow-rose-950/30 backdrop-blur-md">
      <span className="block text-[9px] font-mono uppercase tracking-[.2em] text-rose-200/80">SIGNAL / SYSTEMS</span>
      <span className="mt-1 block h-1 w-10 rounded-full bg-rose-400/70" />
    </div>
  </div>
);

const HeroSection = ({ data, lang }) => {
  const featuredTool = data.tools?.items?.find((t) => Boolean(t.demoUrl));

  return (
    <section
      id="home"
      className="scroll-mt-28 min-h-[70vh] pt-10 pb-8 sm:pt-14 sm:pb-10 md:pt-16 md:pb-12 flex flex-col justify-center px-4 sm:px-6 relative overflow-hidden text-center lg:text-start"
    >
      <div className="absolute top-1/4 start-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 end-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <motion.div initial="hidden" animate="visible" variants={sec} className="max-w-6xl w-full mx-auto z-10 grid lg:grid-cols-[minmax(0,1.08fr)_minmax(300px,.92fr)] items-center gap-10 lg:gap-14">
        <div className="min-w-0">
          {featuredTool && (
            <motion.div variants={child} className="mb-6 flex justify-center lg:justify-start">
              <a
                href={featuredTool.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full pill-sky pill-sky-interactive text-xs sm:text-sm font-mono transition-all group"
              >
                <Sparkles size={14} className="accent-teal shrink-0" aria-hidden="true" />
                <span>{data.hero.featuredPrompt}:</span>
                <span className="font-bold ink-primary">{featuredTool.title}</span>
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </a>
            </motion.div>
          )}

          <motion.p variants={child} className="accent-teal font-mono mb-3 text-base sm:text-lg tracking-wide">
            {data.hero.greeting}
          </motion.p>

          <motion.h1
            variants={child}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold mb-6 hero-title-gradient leading-tight"
          >
            {data.hero.name}
          </motion.h1>

          <motion.div variants={child} className="flex flex-wrap justify-center lg:justify-start gap-2.5 sm:gap-3.5 mb-5">
            {data.hero.roles.map((role, i) => (
              <span key={i} className="px-4 py-2 glass-panel text-sm md:text-base border-teal-theme ink-secondary">
                {role}
              </span>
            ))}
          </motion.div>

          {data.hero.tagline && (
            <motion.p
              variants={child}
              className="max-w-2xl mx-auto lg:mx-0 ink-secondary text-sm sm:text-base md:text-lg leading-relaxed mb-9"
            >
              {data.hero.tagline}
            </motion.p>
          )}

          <motion.div variants={child} className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 sm:gap-5">
            <a
              href="#tools"
              className="inline-flex items-center justify-center min-h-12 px-8 py-3.5 btn-primary-teal font-bold rounded-full transition-all gap-2"
            >
              <span>{data.hero.cta1}</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>

            {HAS_CV && data.hero.cvUrl ? (
              <a
                href={data.hero.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-12 px-8 py-3.5 btn-secondary-sky font-bold rounded-full transition-all gap-2"
              >
                <Download size={18} aria-hidden="true" />
                <span>{data.hero.cta2}</span>
              </a>
            ) : (
              <a
                href={`mailto:${data.contact.academicEmail}?subject=${encodeURIComponent(lang === 'ar' ? 'طلب السيرة الذاتية' : 'CV Request')}`}
                className="inline-flex items-center justify-center min-h-12 px-8 py-3.5 btn-secondary-sky font-bold rounded-full transition-all gap-2"
              >
                <Mail size={18} aria-hidden="true" />
                <span>{data.hero.cta2Missing || (lang === 'ar' ? 'اطلب السيرة الذاتية' : 'Request CV')}</span>
              </a>
            )}
          </motion.div>
        </div>

        <FrontierVisual />
      </motion.div>
    </section>
  );
};

export default HeroSection;
