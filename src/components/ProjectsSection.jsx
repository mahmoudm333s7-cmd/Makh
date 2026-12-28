import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ExternalLink, Eye } from 'lucide-react';
import SectionHeader from './SectionHeader';
import HorizontalCarousel from './HorizontalCarousel';
import { sec } from '../utils/motion';

const ProjectsSection = ({ data, lang, isCollapsed, onToggle, onPreview }) => (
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

    <div className="section-content">
      <HorizontalCarousel
        items={data.projects.items}
        ariaLabel={data.projects.title}
        lang={lang}
        accent="teal"
        itemClassName="w-[88%] sm:w-[47%] lg:w-[37%] xl:w-[33%]"
        renderItem={(proj) => (
          <article className="glass-panel p-4 sm:p-5 hover:-translate-y-1 transition-all duration-300 group border-teal-theme hover:border-teal-theme-strong flex flex-col h-full">
            {proj.previewImage && (
              <button
                type="button"
                onClick={() => onPreview?.({ title: proj.title, url: proj.fileUrl, previewImage: proj.previewImage, type: 'pdf' })}
                aria-label={`${data.ui.preview}: ${proj.title}`}
                className="relative block shrink-0 w-full rounded-xl overflow-hidden surface-preview aspect-video mb-4 cursor-pointer text-start"
              >
                <img
                  src={proj.previewImage}
                  alt={`${proj.title} preview`}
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

              <h3 className="text-base font-bold mb-3 ink-primary leading-snug">{proj.title}</h3>

              <div className="flex flex-col gap-2.5 mb-4 flex-grow text-[13px] leading-relaxed">
                <div>
                  <h4 className="accent-teal font-bold text-xs mb-0.5">{lang === 'en' ? 'Problem:' : 'المشكلة:'}</h4>
                  <p className="ink-secondary">{proj.problem}</p>
                </div>
                <div>
                  <h4 className="accent-sky font-bold text-xs mb-0.5">{lang === 'en' ? 'Method:' : 'الطريقة:'}</h4>
                  <p className="ink-secondary">{proj.method}</p>
                </div>
                <div>
                  <h4 className="accent-teal-text font-bold text-xs mb-0.5">{lang === 'en' ? 'Result:' : 'النتيجة:'}</h4>
                  <p className="ink-secondary">{proj.result}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-subtle-theme mt-auto">
                <h4 className="text-[10px] ink-muted font-mono mb-2 uppercase tracking-wider">
                  {lang === 'en' ? 'Focus Areas & Methods' : 'المجالات والمنهجيات'}
                </h4>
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
        )}
      />
    </div>
  </motion.section>
);

export default ProjectsSection;
