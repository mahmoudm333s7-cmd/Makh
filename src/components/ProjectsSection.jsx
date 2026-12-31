import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ExternalLink, Eye, ChevronDown, FolderOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec } from '../utils/motion';

const INITIAL_VISIBLE = 3;

const CourseworkCard = ({ proj, data, onPreview }) => (
  <article className="glass-panel p-4 sm:p-5 hover:-translate-y-1 transition-all duration-300 group border-teal-theme hover:border-teal-theme-strong flex flex-col h-full">
    {proj.previewImage && (
      <button
        type="button"
        onClick={() => onPreview?.({
          title: proj.title,
          url: proj.fileUrl,
          previewImage: proj.previewImage,
          previewWidth: 1200,
          previewHeight: 675,
          type: 'pdf',
        })}
        aria-label={`${data.ui.preview}: ${proj.title}`}
        className="relative block shrink-0 w-full rounded-xl overflow-hidden surface-preview aspect-video mb-4 cursor-pointer text-start"
      >
        <img
          src={proj.previewImage}
          alt={`${proj.title} preview`}
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2 end-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full nav-glass text-[11px] font-bold ink-primary opacity-0 group-hover:opacity-100 transition-opacity print-hidden">
          <Eye size={12} aria-hidden="true" />
          <span>{data.ui.preview}</span>
        </span>
      </button>
    )}

    <div className="flex flex-col flex-grow">
      <div className="flex justify-between items-center gap-2 mb-3 print-hidden">
        <FileText className="w-5 h-5 accent-teal group-hover:accent-sky transition-colors shrink-0" aria-hidden="true" />
        {proj.fileUrl && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPreview?.({ title: proj.title, url: proj.fileUrl, previewImage: proj.previewImage, type: 'pdf' })}
              className="inline-flex items-center justify-center gap-1 min-h-9 px-3 rounded-full surface-subtle ink-primary hover:border-teal-theme-strong hover:accent-teal-text text-xs font-bold transition-colors"
            >
              <Eye size={13} aria-hidden="true" /> {data.ui.preview}
            </button>
            <a
              href={proj.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 min-h-9 px-3 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
            >
              <ExternalLink size={13} aria-hidden="true" /> PDF
            </a>
          </div>
        )}
      </div>

      <h3 className="text-base font-bold mb-2 ink-primary leading-snug">{proj.title}</h3>

      {proj.summary && (
        <p className="ink-secondary text-sm leading-relaxed mb-4 flex-grow">{proj.summary}</p>
      )}

      <div className="pt-3 border-t border-subtle-theme mt-auto">
        <div className="flex flex-wrap gap-1.5">
          {proj.tools.map((tag, j) => (
            <span key={j} className="text-[11px] font-mono pill-neutral px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </article>
);

const ProjectsSection = ({ data, lang, isCollapsed, onToggle, onPreview }) => {
  const [showAll, setShowAll] = useState(false);
  const items = data.projects?.items || [];
  const primaryItems = items.slice(0, INITIAL_VISIBLE);
  const extraItems = items.slice(INITIAL_VISIBLE);

  return (
    <motion.section
      id="projects"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className={`scroll-mt-28 max-w-6xl mx-auto px-4 w-full ${isCollapsed ? 'section-collapsed' : ''}`}
    >
      <SectionHeader
        title={data.projects.title}
        subtitle={data.projects.subtitle}
        accent="teal"
        sectionId="projects"
        lang={lang}
        collapsible
        isCollapsed={isCollapsed}
        onToggle={onToggle}
      />

      <div className="section-content space-y-6">
        {/* First row visible by default */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {primaryItems.map((proj) => (
            <CourseworkCard key={proj.title} proj={proj} data={data} onPreview={onPreview} />
          ))}
        </div>

        {/* Remaining coursework kept mounted in DOM for SEO & no-JS */}
        {extraItems.length > 0 && (
          <div>
            <div
              id="more-coursework-panel"
              data-collapsed={showAll ? 'false' : 'true'}
              className="expandable-grid-panel grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {extraItems.map((proj) => (
                <CourseworkCard key={proj.title} proj={proj} data={data} onPreview={onPreview} />
              ))}
            </div>

            <div className="flex justify-center mt-7 print-hidden">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                aria-controls="more-coursework-panel"
                className="expandable-grid-toggle inline-flex items-center justify-center min-h-11 gap-2.5 px-6 py-3 glass-panel border-teal-theme hover:border-teal-theme-strong accent-teal-text font-bold text-sm transition-all"
              >
                <FolderOpen size={17} aria-hidden="true" />
                <span>
                  {showAll
                    ? (data.projects.showLessLabel || (lang === 'ar' ? 'عرض أقل' : 'Show less'))
                    : `${data.projects.showAllLabel || (lang === 'ar' ? 'عرض جميع المقررات' : 'Show all coursework')} (${items.length})`}
                </span>
                <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.2 }}>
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

export default ProjectsSection;
