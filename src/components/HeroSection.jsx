import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, Sparkles, ArrowUpRight, ArrowDown } from 'lucide-react';
import { sec, child } from '../utils/motion';

const HAS_CV = typeof __HAS_CV__ !== 'undefined' ? __HAS_CV__ : false;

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
      </motion.div>
    </section>
  );
};

export default HeroSection;
