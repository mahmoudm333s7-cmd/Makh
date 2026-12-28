import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { sectionToggleStyles } from '../utils/motion';

const SectionHeader = ({
  title,
  subtitle,
  accent = 'teal',
  sectionId,
  lang = 'en',
  collapsible = false,
  isCollapsed = false,
  onToggle,
  icon = null,
}) => {
  const ruleClass = accent === 'sky' ? 'rule-sky' : 'rule-teal';
  const toggleAction = isCollapsed
    ? (lang === 'en' ? 'Expand' : 'إظهار')
    : (lang === 'en' ? 'Collapse' : 'إخفاء');

  return (
    <div className="section-title-row flex flex-col items-start text-start gap-2.5 mb-8">
      <div className="w-full flex items-center gap-3.5 sm:gap-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold ink-primary flex items-center gap-2.5 shrink-0">
          {icon}
          <span>{title}</span>
        </h2>
        {collapsible && sectionId && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!isCollapsed}
            aria-label={`${toggleAction} ${title}`}
            title={`${toggleAction} ${title}`}
            className={`section-collapse-control ${sectionToggleStyles[sectionId] || sectionToggleStyles.projects} shrink-0`}
          >
            <motion.span animate={{ rotate: isCollapsed ? 0 : 180 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={17} strokeWidth={2.3} />
            </motion.span>
          </button>
        )}
        <div className={`h-px ${ruleClass} flex-grow`} />
      </div>
      {subtitle && (
        <p className="ink-muted text-sm md:text-base max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeader;
