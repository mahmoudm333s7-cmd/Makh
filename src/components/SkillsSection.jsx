import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TestTube, Database, Briefcase, Users,
  Brain, ChevronDown, Zap, Compass
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec } from '../utils/motion';

const levelPillClass = (level) => {
  if (level === 'Applied in Projects' || level === 'مُطبَّقة في مشاريع') return 'pill-teal';
  if (level === 'Practical Experience' || level === 'خبرة عملية') return 'pill-sky';
  return 'pill-neutral';
};

const getIcon = (id) => {
  switch (id) {
    case 'bioinformatics': return <BarChart3 className="w-5 h-5" aria-hidden="true" />;
    case 'wetLab': return <TestTube className="w-5 h-5" aria-hidden="true" />;
    case 'tools': return <Database className="w-5 h-5" aria-hidden="true" />;
    case 'businessCreative': return <Briefcase className="w-5 h-5" aria-hidden="true" />;
    case 'soft': return <Users className="w-5 h-5" aria-hidden="true" />;
    default: return <Brain className="w-5 h-5" aria-hidden="true" />;
  }
};

const isTealCategory = (id) => id === 'bioinformatics' || id === 'tools' || id === 'soft';

const SkillsSection = ({ data, lang, isCollapsed, onToggle }) => {
  // Open Bioinformatics by default so visitors see real skills immediately;
  // clicking another category collapses the previous one (accordion).
  const [openSkillCategories, setOpenSkillCategories] = useState({ bioinformatics: true });

  const toggleSkillCategory = (categoryId) => {
    setOpenSkillCategories((prev) => (prev[categoryId] ? {} : { [categoryId]: true }));
  };

  return (
    <motion.section
      id="skills"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className={`scroll-mt-28 max-w-6xl mx-auto px-4 w-full ${isCollapsed ? 'section-collapsed' : ''}`}
    >
      <SectionHeader
        title={data.skills.title}
        accent="teal"
        sectionId="skills"
        lang={lang}
        collapsible
        isCollapsed={isCollapsed}
        onToggle={onToggle}
      />

      <div className="section-content space-y-6">
        {/* Status Vocabulary Legend */}
        {data.skills.legend?.length > 0 && (
          <div className="grid sm:grid-cols-3 gap-3">
            {data.skills.legend.map((item) => (
              <div key={item.level} className="glass-panel p-4 border-subtle-theme flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-mono px-2.5 py-0.5 rounded ${levelPillClass(item.level)}`}>
                    {item.level}
                  </span>
                  <span className="text-xs font-mono font-bold ink-secondary tabular-nums">{item.pct}%</span>
                </div>
                <p className="text-xs ink-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 flex flex-col gap-4">
            {data.skills.categories.map((cat) => {
              const isCatOpen = Boolean(openSkillCategories[cat.id]);
              const teal = isTealCategory(cat.id);
              const surfaceBorder = teal ? 'border-teal-theme' : 'border-sky-theme';
              const headerHighlight = isCatOpen
                ? (teal ? 'bg-teal-soft' : 'bg-sky-soft')
                : 'bg-teal-soft-hover';
              const catText = teal ? 'accent-teal' : 'accent-sky';
              const barColor = teal ? 'bg-teal-400' : 'bg-sky-400';

              return (
                <div
                  key={cat.id}
                  id={`skill-category-${cat.id}`}
                  className={`glass-panel overflow-hidden border ${surfaceBorder}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSkillCategory(cat.id)}
                    aria-expanded={isCatOpen}
                    aria-controls={`skill-panel-${cat.id}`}
                    className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 transition-colors ${headerHighlight}`}
                  >
                    <div className={`flex items-center gap-3 font-bold text-base sm:text-lg text-start ${catText}`}>
                      {getIcon(cat.id)}
                      <span>{cat.title}</span>
                      <span className="text-xs font-mono pill-neutral px-2 py-0.5 rounded-full tabular-nums">
                        {cat.items.length}
                      </span>
                    </div>
                    <motion.span animate={{ rotate: isCatOpen ? 180 : 0 }} transition={{ duration: 0.22 }}>
                      <ChevronDown className="ink-muted" aria-hidden="true" />
                    </motion.span>
                  </button>

                  {/* Kept mounted in the DOM so SSG HTML preserves every skill for SEO and no-JS readers */}
                  <motion.div
                    id={`skill-panel-${cat.id}`}
                    initial={false}
                    animate={{ height: isCatOpen ? 'auto' : 0, opacity: isCatOpen ? 1 : 0 }}
                    transition={{ duration: 0.26 }}
                    aria-hidden={isCatOpen ? undefined : 'true'}
                    className="skill-cat-panel overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-6 pt-3 grid sm:grid-cols-2 gap-3.5">
                      {cat.items.map((skill, i) => (
                        <div key={i} className="flex flex-col gap-2.5 rounded-xl p-4 surface-inset">
                          <div className="flex justify-between items-start gap-2">
                            <span className="ink-primary text-sm font-semibold">{skill.name}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${levelPillClass(skill.level)}`}>
                                {skill.level}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <div className="skill-bar-track">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: isCatOpen ? `${skill.proficiency}%` : 0 }}
                                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }}
                                className={`skill-bar-fill ${barColor}`}
                                style={{ '--bar-width': `${skill.proficiency}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-mono font-semibold ink-muted tabular-nums w-8 text-end">
                              {skill.proficiency}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-panel p-6 border-teal-theme bg-teal-soft">
              <h3 className="text-lg font-bold accent-teal mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5" aria-hidden="true" /> {data.learning.title}
              </h3>
              <ul className="space-y-3">
                {data.learning.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 ink-primary text-sm">
                    <Zap className="w-4 h-4 accent-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel p-6 border-sky-theme bg-sky-soft">
              <h3 className="text-lg font-bold accent-sky mb-4 flex items-center gap-2">
                <Compass className="w-5 h-5" aria-hidden="true" /> {data.capabilities.title}
              </h3>
              <ul className="space-y-3">
                {data.capabilities.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 ink-secondary text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-2" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default SkillsSection;
