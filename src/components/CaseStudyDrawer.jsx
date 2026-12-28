import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Sparkles, Layers, ArrowRight } from 'lucide-react';

const CaseStudyDrawer = ({ tool, onClose, lang, repoLabel, demoLabel, ui }) => {
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!tool) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tool, onClose]);

  const cs = tool?.caseStudy;

  return (
    <AnimatePresence>
      {tool && cs && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tool.title}
          className="fixed inset-0 z-[120] flex justify-end print-hidden"
        >
          {/* Separate backdrop scrim so drawer text is always 100% opaque */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl h-full overflow-y-auto drawer-panel border-s border-teal-theme flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 drawer-panel px-6 py-4 border-b border-subtle-theme flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono pill-teal px-2.5 py-0.5 rounded-full mb-2">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>{cs.badge}</span>
                </span>
                <h3 className="text-xl font-bold font-mono ink-primary break-words">{tool.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={ui.close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full surface-subtle ink-primary hover:accent-teal transition-colors shrink-0"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 flex-grow">
              <p className="ink-primary text-sm sm:text-base leading-relaxed">{cs.overview}</p>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={tool.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-10 px-4 rounded-full pill-sky pill-sky-interactive text-xs sm:text-sm font-bold transition-colors"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>{repoLabel}</span>
                </a>
                {tool.demoUrl && (
                  <a
                    href={tool.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-10 px-4 rounded-full btn-primary-teal text-xs sm:text-sm font-bold transition-colors"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>{demoLabel}</span>
                  </a>
                )}
              </div>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs font-mono pill-neutral px-2.5 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Problem */}
              <div className="rounded-2xl p-5 surface-subtle border-subtle-theme">
                <h4 className="text-sm font-bold accent-teal mb-2">{ui.problem}</h4>
                <p className="ink-secondary text-sm leading-relaxed">{cs.problem}</p>
              </div>

              {/* Workflow pipeline */}
              <div>
                <h4 className="text-sm font-bold accent-sky mb-3 flex items-center gap-2">
                  <Layers size={16} aria-hidden="true" />
                  <span>{ui.workflow}</span>
                </h4>
                <ol className="space-y-2.5">
                  {cs.workflow.map((step, i) => (
                    <li key={i} className="rounded-xl p-3.5 surface-subtle border-subtle-theme flex items-start gap-3 text-sm ink-secondary">
                      <span className="w-6 h-6 rounded-full pill-teal flex items-center justify-center shrink-0 text-xs font-bold tabular-nums mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Outputs */}
              <div>
                <h4 className="text-sm font-bold accent-teal mb-2.5">{ui.outputs}</h4>
                <ul className="space-y-2">
                  {cs.outputs.map((out, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm ink-secondary">
                      <CheckCircle2 size={16} className="accent-teal shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verification */}
              <div className="rounded-2xl p-4 border border-teal-theme bg-teal-soft">
                <h4 className="text-xs font-mono font-bold accent-teal-text uppercase tracking-wider mb-1">
                  {ui.verification}
                </h4>
                <p className="text-sm ink-primary leading-relaxed">{cs.verification}</p>
              </div>

              {/* Next steps */}
              <div className="rounded-2xl p-4 border border-sky-theme bg-sky-soft">
                <h4 className="text-xs font-mono font-bold accent-sky-text uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <ArrowRight size={13} className="rtl:rotate-180" aria-hidden="true" />
                  <span>{ui.nextSteps}</span>
                </h4>
                <p className="text-sm ink-secondary leading-relaxed">{cs.nextSteps}</p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyDrawer;
