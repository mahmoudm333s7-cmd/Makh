import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Download, BookMarked, ExternalLink, BookOpen, Eye } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec, child } from '../utils/motion';

const isLinkedInProfileUrl = (url = '') => /linkedin\.com\/in\//i.test(url) && !/\/posts\/|\/feed\/update\//i.test(url);

const ResearchSection = ({ data, lang, isCollapsed, onToggle, onPreview }) => (
  <motion.section
    id="research"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
    variants={sec}
    className={`scroll-mt-28 max-w-6xl mx-auto px-4 w-full ${isCollapsed ? 'section-collapsed' : ''}`}
  >
    <SectionHeader
      title={data.researchOutputs.title}
      accent="sky"
      sectionId="research"
      lang={lang}
      collapsible
      isCollapsed={isCollapsed}
      onToggle={onToggle}
    />

    <div className="section-content space-y-10">
      {/* Academic Reports */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold accent-sky mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5" aria-hidden="true" /> {data.reports.title}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {data.reports.items.map((report, i) => (
            <motion.div
              key={i}
              variants={child}
              className="glass-panel p-6 border-sky-theme hover:border-sky-theme-strong transition-all duration-300 group flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-soft flex items-center justify-center shrink-0">
                <ClipboardList className="w-6 h-6 accent-sky" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-bold ink-primary mb-2">{report.title}</h4>
                <p className="ink-muted text-sm mb-3 leading-relaxed">{report.desc}</p>
                <div className="flex flex-wrap items-center gap-3 print-hidden">
                  <button
                    type="button"
                    onClick={() => onPreview?.({ title: report.title, url: report.fileUrl, type: 'pdf' })}
                    className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full surface-subtle ink-primary hover:border-sky-theme-strong hover:accent-sky-text text-xs font-bold transition-colors"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>{data.ui.preview}</span>
                  </button>
                  <a
                    href={report.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-9 accent-sky hover:accent-teal-text transition-colors text-xs sm:text-sm font-bold"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{lang === 'en' ? 'Download Report' : 'تحميل التقرير'}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Posters & Science Communication side by side on desktop */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Publications & Posters */}
        <div className="flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold accent-teal mb-4 flex items-center gap-2">
            <BookMarked className="w-5 h-5" aria-hidden="true" /> {data.publications.title}
          </h3>
          <div className="flex flex-col gap-6 flex-grow">
            {data.publications.items.map((pub, i) => (
              <motion.div
                key={`pub-${i}`}
                variants={child}
                className="glass-panel p-6 border-teal-theme hover:border-teal-theme-strong transition-all duration-300 group flex flex-col justify-between h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-soft flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <BookMarked className="w-6 h-6 accent-teal" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold ink-primary mb-3">{pub.title}</h4>
                    <div className="flex flex-wrap gap-2.5 items-center">
                      <span className="text-xs font-mono pill-teal px-3 py-1 rounded-full">{pub.type}</span>
                      <span className="text-xs ink-muted font-mono">{pub.date}</span>
                    </div>
                  </div>
                </div>
                {pub.link && (
                  <div className="mt-5 pt-3 border-t border-subtle-theme flex flex-wrap items-center gap-3 print-hidden">
                    <button
                      type="button"
                      onClick={() => onPreview?.({
                        title: pub.title,
                        url: pub.link,
                        type: 'image',
                        width: 1587,
                        height: 2245,
                      })}
                      className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>{data.ui.preview}</span>
                    </button>
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-9 text-xs sm:text-sm font-bold accent-sky hover:accent-teal-text transition-colors"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>{lang === 'en' ? 'Open full poster' : 'فتح الملصق الكامل'}</span>
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Science Communication */}
        <div className="flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold accent-sky mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" aria-hidden="true" /> {data.articles.title}
          </h3>
          <div className="flex flex-col gap-6 flex-grow">
            {data.articles.items.map((article, i) => {
              const isProfile = isLinkedInProfileUrl(article.url);
              const linkLabel = isProfile
                ? (lang === 'en' ? 'View Profile on LinkedIn' : 'عرض الحساب على لينكدإن')
                : (lang === 'en' ? 'Read Post on LinkedIn' : 'اقرأ المنشور على لينكدإن');

              return (
                <motion.div
                  key={`art-${i}`}
                  variants={child}
                  className="glass-panel p-6 border-sky-theme hover:border-sky-theme-strong transition-all duration-300 group flex flex-col justify-between h-full"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-soft flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6 accent-sky" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                        <span className="text-xs font-mono ink-muted">{lang === 'en' ? 'Article' : 'مقال'}</span>
                        <span className="text-xs font-mono pill-teal px-2.5 py-0.5 rounded">{article.date}</span>
                      </div>
                      <h4 className="text-lg font-bold ink-primary group-hover:accent-sky transition-colors mb-2">
                        {article.title}
                      </h4>
                      <p className="ink-muted text-sm leading-relaxed">{article.summary}</p>
                    </div>
                  </div>
                  <div className="mt-5 pt-3 border-t border-subtle-theme flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono ink-muted">
                      {lang === 'en' ? `Platform: ${article.platform}` : `المنصة: ${article.platform}`}
                    </span>
                    {article.url && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-10 text-sm font-bold accent-sky hover:accent-teal-text transition-colors print-hidden"
                      >
                        <span>{linkLabel}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </motion.section>
);

export default ResearchSection;
