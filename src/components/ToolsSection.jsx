import ScientificText from './ScientificText';
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github, ExternalLink, Sparkles, Terminal,
  BookOpen, Star, Clock, ShieldCheck, ChevronDown, FolderOpen, Dna
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { sec } from '../utils/motion';

const INITIAL_VISIBLE = 3;

const formatBadge = (tool, data, lang) => {
  const count = tool.tests || tool.checks;
  if (lang === 'ar') return `${count} ${tool.checks ? 'فحصًا' : 'اختبارًا'}${tool.skipped ? ` · ${tool.skipped} تخطٍّ` : ''}`;
  return `${count} ${tool.checks ? data.ui.checksBadge : data.ui.testsBadge}${tool.skipped ? ` · ${tool.skipped} skipped` : ''}`;
};

const formatShortDate = (iso, lang) => {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return String(iso).slice(0, 7);
  }
};

const ToolCard = ({ tool, data, lang, liveMeta, onOpenCaseStudy }) => {
  const isFeatured = Boolean(tool.demoUrl);
  const updatedLabel = liveMeta?.pushedAt ? formatShortDate(liveMeta.pushedAt, lang) : '';

  return (
    <article
      className={`glass-panel p-5 sm:p-6 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full ${
        isFeatured
          ? 'border-teal-theme shadow-teal-glow hover:border-teal-theme-strong'
          : 'border-sky-theme hover:border-sky-theme-strong'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <h3 className="text-base font-bold ink-primary font-mono leading-snug break-words min-w-0">
          {tool.title}
        </h3>
        {isFeatured && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full pill-teal text-[11px] font-bold shrink-0">
            <Sparkles size={11} aria-hidden="true" />
            {data.tools.featuredLabel}
          </span>
        )}
      </div>

      {/* Live status row (GitHub metadata + unit test badge) */}
      {((tool.tests > 0 || tool.checks > 0) || updatedLabel || (liveMeta && liveMeta.stars > 0)) && (
        <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px] font-mono ink-muted">
          {(tool.tests > 0 || tool.checks > 0) && (
            <span className="inline-flex items-center gap-1 accent-teal-text">
              <ShieldCheck size={12} aria-hidden="true" />
              <span>{formatBadge(tool, data, lang)}</span>
            </span>
          )}
          {updatedLabel && (
            <span className="inline-flex items-center gap-1">
              <Clock size={11} aria-hidden="true" />
              <span>{updatedLabel}</span>
            </span>
          )}
          {liveMeta && liveMeta.stars > 0 && (
            <span className="inline-flex items-center gap-1 accent-sky-text">
              <Star size={11} aria-hidden="true" />
              <span>{liveMeta.stars}</span>
            </span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-3.5 print-hidden">
        {tool.repoUrl && (
          <a
            href={tool.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 rounded-full pill-sky pill-sky-interactive text-xs font-bold transition-colors"
          >
            <Github size={13} aria-hidden="true" /> {data.tools.repoLabel}
          </a>
        )}
        {tool.demoUrl && (
          <a
            href={tool.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
          >
            <ExternalLink size={13} aria-hidden="true" /> {data.tools.demoLabel}
          </a>
        )}
        {tool.caseStudy && onOpenCaseStudy && (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(tool)}
            className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 rounded-full surface-subtle ink-primary hover:border-teal-theme-strong hover:accent-teal-text text-xs font-bold transition-colors"
          >
            <BookOpen size={13} aria-hidden="true" /> {data.tools.caseStudyLabel}
          </button>
        )}
      </div>

      <p className="ink-secondary text-sm leading-relaxed mb-5 flex-grow">
        <ScientificText>{tool.summary}</ScientificText>
      </p>

      <div className="pt-3.5 border-t border-subtle-theme mt-auto">
        <div className="flex flex-wrap gap-1.5">
          {tool.tags.map((tag, j) => (
            <span key={j} className="text-[11px] font-mono pill-neutral px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const ToolsSection = ({ data, lang, isCollapsed, onToggle, onOpenCaseStudy, onOpenPlayground }) => {
  const items = useMemo(() => {
    const priority = ['variant-annotator', 'rnaseq-differential-expression', 'pathway-enrichment-studio'];
    const rank = (title) => {
      const index = priority.indexOf(title);
      return index === -1 ? priority.length : index;
    };
    return [...(data.tools?.items || [])].sort((a, b) => rank(a.title) - rank(b.title));
  }, [data.tools?.items]);
  const filters = useMemo(() => data.tools?.filters || [], [data.tools?.filters]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAllTools, setShowAllTools] = useState(false);
  const reposByName = useGitHubRepos('mahmoudm333s7-cmd');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((tool) => (tool.categories || []).includes(activeFilter));
  }, [items, activeFilter]);

  const stats = useMemo(() => {
    let totalChecks = 0;
    let demoCount = 0;
    items.forEach((tool) => {
      if (tool.demoUrl) demoCount += 1;
      if (Number.isFinite(tool.tests)) totalChecks += tool.tests;
      if (Number.isFinite(tool.checks)) totalChecks += tool.checks;
    });
    return { count: items.length, totalChecks, demoCount };
  }, [items]);

  if (items.length === 0) return null;

  const isFiltered = activeFilter !== 'all';
  const primaryItems = isFiltered ? filteredItems : filteredItems.slice(0, INITIAL_VISIBLE);
  const extraItems = isFiltered ? [] : filteredItems.slice(INITIAL_VISIBLE);

  const demoLabel = lang === 'ar'
    ? (stats.demoCount === 1 ? 'تطبيق ويب حي' : 'تطبيقات ويب حية')
    : (stats.demoCount === 1 ? 'Live Web App' : 'Live Web Apps');

  const statItems = lang === 'ar'
    ? [
        { value: stats.count, label: 'أدوات مفتوحة المصدر' },
        { value: stats.totalChecks, label: 'اختبار وفحص ناجح في CI' },
        { value: stats.demoCount, label: demoLabel },
        { value: 'Python & R', label: 'التقنيات الأساسية' },
      ]
    : [
        { value: stats.count, label: 'Open-Source Repos' },
        { value: stats.totalChecks, label: 'Passing CI tests & checks' },
        { value: stats.demoCount, label: demoLabel },
        { value: 'Python & R', label: 'Core Stack' },
      ];

  return (
    <motion.section
      id="tools"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className={`scroll-mt-28 max-w-6xl mx-auto px-4 w-full ${isCollapsed ? 'section-collapsed' : ''}`}
    >
      <SectionHeader
        title={data.tools.title}
        subtitle={data.tools.subtitle}
        accent="sky"
        sectionId="tools"
        lang={lang}
        collapsible
        isCollapsed={isCollapsed}
        onToggle={onToggle}
        icon={<Terminal className="w-6 h-6 sm:w-7 sm:h-7 accent-sky shrink-0" aria-hidden="true" />}
      />

      <div className="section-content space-y-6">
        <button type="button" className="playground-link" onClick={onOpenPlayground} aria-haspopup="dialog">
          <Dna size={20} aria-hidden="true" />{lang === 'ar' ? 'مختبر تسلسل DNA' : 'DNA Playground'}
        </button>
        {/* Compact proof-of-work summary strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statItems.map((s) => (
            <div key={s.label} className="glass-panel px-4 py-3 border-subtle-theme flex flex-col gap-0.5">
              <span className="font-mono font-bold text-lg sm:text-xl accent-teal-text tabular-nums">{s.value}</span>
              <span className="text-xs ink-muted">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Quick domain filter chips */}
        {filters.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-2 print-hidden"
            role="group"
            aria-label={lang === 'ar' ? 'تصفية الأدوات' : 'Filter tools'}
          >
            {filters.map((f) => {
              const isSelected = activeFilter === f.id;
              const count = f.id === 'all'
                ? items.length
                : items.filter((t) => (t.categories || []).includes(f.id)).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 min-h-9 px-3.5 rounded-full text-xs font-bold transition-all ${
                    isSelected
                      ? 'btn-primary-teal'
                      : 'surface-subtle ink-secondary hover:accent-teal-text hover:border-teal-theme-strong'
                  }`}
                >
                  <span>{f.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${isSelected ? 'opacity-90' : 'ink-muted'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* First row always visible */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {primaryItems.map((tool) => (
            <ToolCard
              key={tool.title}
              tool={tool}
              data={data}
              lang={lang}
              liveMeta={reposByName[tool.title.toLowerCase()]}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>

        {/* Remaining rows kept mounted in DOM for SEO/no-JS, toggled like Certificates */}
        {extraItems.length > 0 && (
          <div>
            <div
              id="more-tools-panel"
              data-collapsed={showAllTools ? 'false' : 'true'}
              className="expandable-grid-panel grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {extraItems.map((tool) => (
                <ToolCard
                  key={tool.title}
                  tool={tool}
                  data={data}
                  lang={lang}
                  liveMeta={reposByName[tool.title.toLowerCase()]}
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              ))}
            </div>

            <div className="flex justify-center mt-7 print-hidden">
              <button
                type="button"
                onClick={() => setShowAllTools((prev) => !prev)}
                aria-expanded={showAllTools}
                aria-controls="more-tools-panel"
                className="expandable-grid-toggle inline-flex items-center justify-center min-h-11 gap-2.5 px-6 py-3 glass-panel border-sky-theme hover:border-sky-theme-strong accent-sky-text font-bold text-sm transition-all"
              >
                <FolderOpen size={17} aria-hidden="true" />
                <span>
                  {showAllTools
                    ? (data.tools.showLessLabel || (lang === 'ar' ? 'عرض أقل' : 'Show less'))
                    : `${data.tools.showAllLabel || (lang === 'ar' ? 'عرض جميع الأدوات' : 'Show all tools')} (${filteredItems.length})`}
                </span>
                <motion.span animate={{ rotate: showAllTools ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={17} aria-hidden="true" />
                </motion.span>
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default ToolsSection;
