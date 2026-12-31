import ScientificText from './ScientificText';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, FileText, ZoomIn, ZoomOut } from 'lucide-react';

const PreviewModal = ({ item, onClose, ui }) => {
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!item || !dialogRef.current) return undefined;
    setZoomed(Boolean(item.zoomablePlot && window.matchMedia('(max-width: 767px)').matches));
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    const panel = dialogRef.current;
    document.body.style.overflow = 'hidden';

    const getFocusable = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    const initialFocus = panel.querySelector('[data-dialog-close]') || getFocusable()[0] || panel;
    initialFocus.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused?.isConnected && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [item]);

  return (
    <AnimatePresence>
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 print-hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            ref={dialogRef}
            tabIndex={-1}
            className="relative z-10 drawer-panel rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden border border-teal-theme"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-subtle-theme shrink-0">
              <h3 id="preview-title" className="text-base sm:text-lg font-bold ink-primary truncate min-w-0">
                <ScientificText>{item.title}</ScientificText>
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                {item.type === 'image' && (
                  <button type="button" onClick={() => setZoomed((value) => !value)} aria-pressed={zoomed}
                    aria-label={zoomed ? (ui.zoomOut || 'Zoom out') : (ui.zoomIn || 'Zoom in')}
                    title={zoomed ? (ui.zoomOut || 'Zoom out') : (ui.zoomIn || 'Zoom in')}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full pill-teal">
                    {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  </button>
                )}
                <a
                  href={item.url}
                  aria-label={ui.openInNewTab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full pill-sky pill-sky-interactive text-xs font-bold transition-colors"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">{ui.openInNewTab}</span>
                </a>
                <a
                  href={item.url}
                  aria-label={ui.download}
                  download
                  className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
                >
                  <Download size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">{ui.download}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={ui.close}
                  data-dialog-close
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full surface-subtle ink-primary hover:accent-teal transition-colors"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {item.zoomablePlot && zoomed && (
              <p className="px-4 py-2 text-xs ink-muted border-b border-subtle-theme print-hidden">
                {ui.plotPanHint || 'Scroll horizontally to explore the enlarged plot.'}
              </p>
            )}

            {/* Body */}
            <div className={`flex-grow surface-preview overflow-auto p-3 sm:p-5 ${zoomed ? "block" : "flex items-center justify-center"}`}>
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt={item.title}
                  width={item.width || undefined}
                  height={item.height || undefined}
                  decoding="async"
                  className={zoomed ? "block max-w-none w-[900px] h-auto rounded-lg" : "max-w-full max-h-full object-contain rounded-lg"}
                />
              ) : (
                <object
                  data={item.url}
                  type="application/pdf"
                  aria-label={item.title}
                  className="w-full h-full rounded-lg border border-subtle-theme bg-white"
                >
                  {/* Graceful fallback for browsers/webviews without inline PDF rendering */}
                  <div className="w-full h-full flex flex-col items-center justify-center gap-5 p-6 text-center drawer-panel rounded-lg">
                    {item.previewImage ? (
                      <img
                        src={item.previewImage}
                        alt={`${item.title} preview`}
                        width={item.previewWidth || undefined}
                        height={item.previewHeight || undefined}
                        loading="lazy"
                        decoding="async"
                        className="max-h-[55vh] w-auto object-contain rounded-lg border border-subtle-theme"
                      />
                    ) : (
                      <FileText className="w-16 h-16 accent-teal" aria-hidden="true" />
                    )}
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full btn-primary-teal text-sm font-bold"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>{ui.openInNewTab}</span>
                      </a>
                      <a
                        href={item.url}
                        download
                        className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full btn-secondary-sky text-sm font-bold"
                      >
                        <Download size={16} aria-hidden="true" />
                        <span>{ui.download}</span>
                      </a>
                    </div>
                  </div>
                </object>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PreviewModal;
