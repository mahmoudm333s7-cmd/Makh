import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ExternalLink, Github, BookOpen, FlaskConical, ZoomIn } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ScientificText from './ScientificText';
import { sec, child } from '../utils/motion';

const FeaturedCaseStudySection = ({ data, lang, onOpenCaseStudy, onPreview }) => {
  const featured = data.featuredCaseStudy;
  const tool = data.tools?.items?.find((item) => item.title === featured?.toolTitle);

  if (!featured || !tool) return null;

  return (
    <motion.section
      id="featured"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full"
    >
      <p className="section-kicker">{featured.title}</p>
      <SectionHeader
        title={featured.displayTitle}
        subtitle={featured.subtitle}
        accent="sky"
        lang={lang}
      />

      <motion.article
        variants={child}
        className="glass-panel border-sky-theme hover:border-sky-theme-strong transition-colors overflow-hidden p-5 sm:p-7 md:p-8"
      >
        <div className="grid lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Left: Real volcano plot from donor-adjusted GSE52778 analysis */}
          <figure className="lg:col-span-7 flex flex-col gap-3">
            <div className="plot-toolbar">
              <span>{lang === 'ar' ? 'Volcano plot' : 'Volcano plot'}</span>
              <button type="button" className="plot-open-button print-hidden" onClick={() => onPreview?.({
                title: featured.plotTitle, url: featured.plotImage, type: 'image',
                width: featured.plotWidth, height: featured.plotHeight, zoomablePlot: true,
              })}>
                <ZoomIn size={15} aria-hidden="true" />
                {lang === 'ar' ? 'تكبير المخطط' : 'Enlarge plot'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => onPreview?.({
                title: featured.plotTitle, url: featured.plotImage, type: 'image',
                width: featured.plotWidth, height: featured.plotHeight, zoomablePlot: true,
              })}
              aria-label={`${data.ui.preview}: ${featured.plotTitle}`}
              className="volcano-image-button block w-full rounded-xl overflow-hidden border border-subtle-theme bg-white cursor-pointer text-start"
            >
              <img
                src="/research/airway-volcano-plot.webp"
                alt={featured.plotAlt}
                width={1800}
                height={935}
                decoding="async"
                className="w-full h-auto block"
              />
            </button>
            <div className="plot-legend">
              <span><i className="plot-dot plot-up" />{lang === 'ar' ? 'أعلى بعد المعالجة' : 'Higher in treated'}</span>
              <span><i className="plot-dot plot-down" />{lang === 'ar' ? 'أقل بعد المعالجة' : 'Lower in treated'}</span>
              <span><i className="plot-dot plot-neutral" />{lang === 'ar' ? 'غير دال' : 'Not significant'}</span>
            </div>
            <figcaption className="text-xs sm:text-[13px] ink-muted leading-relaxed">
              <ScientificText>{featured.plotCaption}</ScientificText>
              <details className="plot-details">
                <summary>{lang === 'ar' ? 'تفاصيل التحليل' : 'Analysis details'}</summary>
                <p><ScientificText>{featured.plotDetails}</ScientificText></p>
              </details>
            </figcaption>
          </figure>

          {/* Right: Structured summary + verified metrics + actions */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono pill-sky px-3 py-1 rounded-full">
                <Activity size={13} aria-hidden="true" />
                <span>{featured.badge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono pill-teal px-3 py-1 rounded-full">
                <FlaskConical size={13} aria-hidden="true" />
                <span><ScientificText>{featured.datasetBadge}</ScientificText></span>
              </span>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold ink-primary mb-2.5">
                {lang === 'ar' ? 'عن التحليل' : 'About the analysis'}
              </h3>
              <p className="ink-secondary text-sm sm:text-base leading-relaxed">
                <ScientificText>{featured.summary}</ScientificText>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {featured.metrics.map((metric, i) => (
                <div key={i} className="rounded-xl p-3.5 surface-inset border border-subtle-theme">
                  <div className={`text-lg sm:text-xl font-heading font-bold tabular-nums ${metric.accent === 'sky' ? 'accent-sky-text' : 'accent-teal-text'}`}>
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-xs ink-muted leading-snug mt-0.5">
                    <ScientificText>{metric.label}</ScientificText>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 print-hidden">
              {tool.demoUrl && (
                <a
                  href={tool.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-10 gap-1.5 px-4 py-2 rounded-full btn-primary-teal text-xs sm:text-sm font-bold transition-all"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>{data.tools.demoLabel}</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => onOpenCaseStudy?.(tool)}
                className="inline-flex items-center justify-center min-h-10 gap-1.5 px-4 py-2 rounded-full pill-sky pill-sky-interactive text-xs sm:text-sm font-bold transition-colors"
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>{data.tools.caseStudyLabel}</span>
              </button>
              <a
                href={tool.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-10 gap-1.5 px-4 py-2 rounded-full surface-subtle ink-primary hover:border-teal-theme-strong text-xs sm:text-sm font-bold transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                <span>{data.tools.repoLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.section>
  );
};

export default FeaturedCaseStudySection;
