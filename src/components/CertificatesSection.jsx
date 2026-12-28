import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FolderOpen, ChevronDown } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { sec, child } from '../utils/motion';

const CertificatesSection = ({ data, lang, isCollapsed, onToggle }) => {
  const [showOtherCerts, setShowOtherCerts] = useState(false);

  return (
    <motion.section
      id="certificates"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={sec}
      className={`scroll-mt-28 max-w-6xl mx-auto px-4 w-full ${isCollapsed ? 'section-collapsed' : ''}`}
    >
      <SectionHeader
        title={data.certificates.title}
        subtitle={data.certificates.subtitle}
        accent="teal"
        sectionId="certificates"
        lang={lang}
        collapsible
        isCollapsed={isCollapsed}
        onToggle={onToggle}
      />

      <div className="section-content">
        {/* Core Credentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.certificates.items.map((cert, i) => (
            <motion.div
              key={i}
              variants={child}
              className="glass-panel p-6 border-teal-theme hover:border-teal-theme-strong transition-all duration-300 group flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-soft flex items-center justify-center mb-4 group-hover:scale-105 transition-transform border border-teal-theme">
                <Award className="w-7 h-7 accent-teal" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold ink-primary mb-1.5">{cert.title}</h3>
              <p className="accent-sky text-sm font-medium mb-1">{cert.issuer}</p>
              {cert.date && (
                <p className="ink-muted font-mono text-xs mb-3">{cert.date}</p>
              )}
              {cert.summary && (
                <p className="ink-secondary text-xs leading-relaxed mb-5">{cert.summary}</p>
              )}

              {cert.status === 'in_progress' ? (
                <span className="mt-auto px-5 py-2 pill-sky rounded-full text-xs font-bold">
                  {lang === 'en' ? 'In Progress' : 'قيد الدراسة'}
                </span>
              ) : cert.fileUrl ? (
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-1.5 min-h-10 px-5 pill-teal pill-teal-interactive rounded-full text-xs font-bold transition-colors"
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  <span>
                    {cert.fileUrl.startsWith('http')
                      ? (lang === 'en' ? 'Verify Credential' : 'التحقق من الشهادة')
                      : (lang === 'en' ? 'View Certificate' : 'عرض الشهادة')}
                  </span>
                </a>
              ) : null}
            </motion.div>
          ))}
        </div>

        {/* Supplementary Certificates (always kept in DOM for SEO & no-JS) */}
        {data.certificates.otherItems?.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-col items-center text-center gap-2 mb-6">
              <button
                type="button"
                onClick={() => setShowOtherCerts((prev) => !prev)}
                aria-expanded={showOtherCerts}
                aria-controls="other-certificates-panel"
                className="other-certs-toggle inline-flex items-center justify-center min-h-11 gap-3 px-6 py-3 glass-panel border-teal-theme hover:border-teal-theme-strong accent-teal-text font-bold text-sm transition-all"
              >
                <FolderOpen size={17} aria-hidden="true" />
                <span>{data.certificates.otherTitle} ({data.certificates.otherItems.length})</span>
                <motion.span animate={{ rotate: showOtherCerts ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={17} aria-hidden="true" />
                </motion.span>
              </button>
              {data.certificates.otherSubtitle && (
                <p className="ink-muted text-xs max-w-xl">{data.certificates.otherSubtitle}</p>
              )}
            </div>

            <div
              id="other-certificates-panel"
              data-collapsed={showOtherCerts ? 'false' : 'true'}
              className="other-certs-panel grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
            >
              {data.certificates.otherItems.map((cert, i) => (
                <div
                  key={i}
                  className="glass-panel p-5 border-subtle-theme hover:border-sky-theme-strong transition-colors flex flex-col items-center text-center"
                >
                  <h4 className="text-base font-bold ink-primary mb-1">{cert.title}</h4>
                  <p className="ink-muted text-xs mb-1">{cert.issuer}</p>
                  {cert.date && <p className="ink-faint font-mono text-xs mb-3">{cert.date}</p>}
                  {cert.fileUrl && (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-1.5 min-h-10 px-4 pill-teal pill-teal-interactive rounded-full text-xs font-semibold transition-colors"
                    >
                      <ExternalLink size={12} aria-hidden="true" />
                      <span>{lang === 'en' ? 'View Certificate' : 'عرض الشهادة'}</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default CertificatesSection;
