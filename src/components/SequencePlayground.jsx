import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Copy, Dna, ExternalLink, RotateCcw, Sparkles, X } from 'lucide-react';
import { analyzeSequence, MAX_DNA_BASES } from '../utils/dna';
import { PHIX174_FASTA } from '../utils/sampleFasta';

const FASTA_TOOLKIT_URL = 'https://github.com/mahmoudm333s7-cmd/fasta-toolkit';
const REVCOMP_PREVIEW_LEN = 180;

const SequencePlayground = ({ lang, isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState('');
  const [minOrf, setMinOrf] = useState(100);
  const [bothStrands, setBothStrands] = useState(true);
  const [geneticCode, setGeneticCode] = useState(1);
  const [gcAmbiguous, setGcAmbiguous] = useState('ignore');
  const [allOrfs, setAllOrfs] = useState(false);
  const [sortBy, setSortBy] = useState('position');
  const [showFullRevcomp, setShowFullRevcomp] = useState(false);

  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const ar = lang === 'ar';

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    const panel = dialogRef.current;
    document.body.style.overflow = 'hidden';

    const getFocusable = () => Array.from(
      panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

    const initialFocus = panel.querySelector('#dna-sequence-input') || getFocusable()[0] || panel;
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
  }, [isOpen]);

  const parsedMinOrf = Number.isFinite(Number(minOrf)) && Number(minOrf) >= 0 ? Math.floor(Number(minOrf)) : 100;

  const result = useMemo(
    () => analyzeSequence(input, {
      minOrf: parsedMinOrf,
      bothStrands,
      geneticCode,
      allOrfs,
      gcAmbiguous,
      sortBy,
    }),
    [input, parsedMinOrf, bothStrands, geneticCode, allOrfs, gcAmbiguous, sortBy]
  );

  const tooLong = result.length > MAX_DNA_BASES;
  const hasError = Boolean(result.error) || result.invalid.length > 0 || tooLong;
  const valid = result.length > 0 && !hasError;

  const copy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(''), 1600);
    } catch {
      setCopied('error');
    }
  };

  if (!isOpen) return null;

  const revcompIsLong = result.reverseComplement.length > REVCOMP_PREVIEW_LEN;
  const revcompDisplayed = showFullRevcomp || !revcompIsLong
    ? result.reverseComplement
    : `${result.reverseComplement.slice(0, REVCOMP_PREVIEW_LEN)}…`;

  const statCards = [
    {
      key: 'length',
      label: ar ? 'الطول' : 'Length',
      value: valid ? `${result.length.toLocaleString('en-US')} bp` : '—',
    },
    {
      key: 'gc',
      label: ar
        ? (gcAmbiguous === 'expected' ? 'نسبة GC (متوقّع)' : 'نسبة GC')
        : (gcAmbiguous === 'expected' ? 'GC% (expected)' : 'GC%'),
      value: valid ? `${result.gc}%` : '—',
    },
    {
      key: 'n',
      label: ar ? 'قواعد N المجهولة' : 'N bases',
      value: valid ? result.nCount.toLocaleString('en-US') : '—',
    },
    {
      key: 'orfs',
      label: ar ? `إطارات ORF (≥${parsedMinOrf})` : `ORFs (≥${parsedMinOrf} nt)`,
      value: valid ? result.orfs.length.toLocaleString('en-US') : '—',
    },
  ];

  return (
    <div
      className="sequence-modal-backdrop print-hidden"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        id="sequence-playground-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sequence-playground-title"
        className="sequence-modal-panel"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Dna className="w-5 h-5 accent-teal shrink-0" aria-hidden="true" />
              <h2 id="sequence-playground-title" className="text-xl sm:text-2xl font-bold ink-primary">
                {ar ? 'مختبر DNA (عرض حي لـ fasta-toolkit)' : 'DNA Playground (fasta-toolkit Live Demo)'}
              </h2>
            </div>
            <p className="text-sm ink-muted leading-relaxed">
              {ar
                ? 'مطابق لسلوك أداة fasta-toolkit: يدعم ترويسات FASTA ورموز IUPAC ونسبة GC والمكمل العكسي وإطارات القراءة المفتوحة (ORFs) على الشريطين بالكامل داخل المتصفح.'
                : 'Matches fasta-toolkit behaviour: supports FASTA headers, IUPAC codes, GC content, reverse complement, and ORFs on both strands entirely in your browser.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="sequence-modal-close shrink-0"
            aria-label={ar ? 'إغلاق النافذة' : 'Close dialog'}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="glass-panel p-5 sm:p-6 border-teal-theme">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <a
              href={FASTA_TOOLKIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono pill-sky pill-sky-interactive px-3 py-1 rounded-full transition-colors"
            >
              <ExternalLink size={12} aria-hidden="true" />
              <span>fasta-toolkit on GitHub</span>
            </a>
            <span className="ms-auto text-[11px] pill-neutral px-2.5 py-1 rounded-full">
              {ar ? 'معالجة محلية · بدون خادم' : 'Client-side · No server'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label htmlFor="dna-sequence-input" className="text-sm font-semibold ink-primary">
              {ar ? 'الصق تسلسل FASTA أو DNA' : 'Paste a FASTA or DNA sequence'}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => { setInput(PHIX174_FASTA); setCopied(''); setShowFullRevcomp(false); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full pill-teal pill-teal-interactive text-xs font-bold transition-colors"
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>{ar ? 'تحميل مثال phiX174' : 'Load phiX174 example'}</span>
              </button>
              <button
                type="button"
                onClick={() => { setInput(''); setCopied(''); setShowFullRevcomp(false); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full surface-subtle ink-secondary text-xs hover:ink-primary transition-colors"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>{ar ? 'مسح' : 'Clear'}</span>
              </button>
            </div>
          </div>

          <textarea
            id="dna-sequence-input"
            value={input}
            onChange={(event) => { setInput(event.target.value); setShowFullRevcomp(false); }}
            placeholder={ar ? '>seq1\nATGCGTACGTTAGCNNN...' : '>seq1\nATGCGTACGTTAGCNNN...'}
            spellCheck="false"
            autoCapitalize="characters"
            className="surface-input w-full min-h-32 rounded-xl p-3.5 font-mono text-xs sm:text-sm leading-relaxed resize-y"
            aria-describedby="dna-input-help"
            aria-invalid={hasError}
          />

          <div id="dna-input-help" className="flex flex-wrap justify-between gap-2 mt-2 text-xs ink-muted">
            <span>
              {ar
                ? 'يقبل ترويسات FASTA (>) ورموز IUPAC (N, R, Y, S, W, K, M, B, D, H, V) وU و-.'
                : 'Accepts FASTA headers (>), IUPAC codes (N, R, Y, S, W, K, M, B, D, H, V), U, and gaps (-).'}
            </span>
            <span className={tooLong ? 'text-rose-400 font-semibold' : 'font-mono tabular-nums'}>
              {result.length.toLocaleString('en-US')} / {MAX_DNA_BASES.toLocaleString('en-US')} bp
            </span>
          </div>

          {/* Options mirroring fasta_tool.py CLI flags */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-subtle-theme text-xs">
            <label className="flex flex-col gap-1 ink-secondary">
              <span>{ar ? 'أقل طول ORF (nt)' : 'Min ORF (nt)'}</span>
              <input
                type="number"
                min="0"
                max="10000"
                step="3"
                value={minOrf}
                onChange={(e) => setMinOrf(e.target.value)}
                className="surface-input rounded-lg px-2.5 py-1.5 font-mono text-xs"
              />
            </label>
            <label className="flex flex-col gap-1 ink-secondary">
              <span>{ar ? 'الشفرة الوراثية' : 'Genetic code'}</span>
              <select
                value={geneticCode}
                onChange={(e) => setGeneticCode(Number(e.target.value))}
                className="surface-input rounded-lg px-2 py-1.5 text-xs"
              >
                <option value={1}>{ar ? '1 (قياسية ATG)' : '1 (Standard ATG)'}</option>
                <option value={11}>{ar ? '11 (بكتيرية)' : '11 (Bacterial)'}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 ink-secondary">
              <span>{ar ? 'الرموز الغامضة في GC' : 'GC IUPAC policy'}</span>
              <select
                value={gcAmbiguous}
                onChange={(e) => setGcAmbiguous(e.target.value)}
                className="surface-input rounded-lg px-2 py-1.5 text-xs"
              >
                <option value="ignore">{ar ? 'تجاهل (ACGT فقط)' : 'Ignore (ACGT only)'}</option>
                <option value="expected">{ar ? 'القيمة المتوقّعة' : 'Expected fraction'}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 ink-secondary">
              <span>{ar ? 'ترتيب ORFs' : 'Sort ORFs'}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="surface-input rounded-lg px-2 py-1.5 text-xs"
              >
                <option value="position">{ar ? 'حسب الموقع' : 'Position'}</option>
                <option value="length">{ar ? 'الأطول أولًا' : 'Length'}</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs ink-secondary">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={bothStrands}
                onChange={(e) => setBothStrands(e.target.checked)}
                className="accent-blue-500"
              />
              <span>{ar ? 'البحث على الشريطين (+ / −)' : 'Search both strands (+ / −)'}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={allOrfs}
                onChange={(e) => setAllOrfs(e.target.checked)}
                className="accent-blue-500"
              />
              <span>{ar ? 'إظهار ORFs المتداخلة (--all-orfs)' : 'Include nested ORFs (--all-orfs)'}</span>
            </label>
          </div>

          {result.error && (
            <p role="alert" className="alert-error rounded-lg p-3 mt-4 text-sm">
              {ar ? 'خطأ في صيغة FASTA: ' : 'FASTA error: '}{result.error}
            </p>
          )}
          {!result.error && result.invalid.length > 0 && (
            <p role="alert" className="alert-error rounded-lg p-3 mt-4 text-sm">
              {ar ? 'رموز غير صالحة: ' : 'Invalid characters: '}{result.invalid.join(', ')}.{' '}
              {ar ? 'الرموز المسموحة: A C G T U N R Y S W K M B D H V -' : 'Allowed: A C G T U N R Y S W K M B D H V -'}
            </p>
          )}
          {tooLong && (
            <p role="alert" className="alert-error rounded-lg p-3 mt-4 text-sm">
              {ar ? 'الحد الأقصى هو 100,000 قاعدة.' : 'Maximum sequence length is 100,000 bases.'}
            </p>
          )}

          {valid && result.name && result.name !== 'sequence' && (
            <div className="mt-4 text-xs font-mono ink-secondary surface-inset rounded-lg px-3.5 py-2 flex flex-wrap gap-2 items-center">
              <span className="font-bold accent-teal-text">{result.name}</span>
              {result.description && <span className="ink-muted truncate">{result.description}</span>}
              {result.records.length > 1 && (
                <span className="ms-auto pill-neutral px-2 py-0.5 rounded">
                  {ar ? `تمت قراءة ${result.records.length} تسلسلات (يُعرض الأول)` : `${result.records.length} records read (showing first)`}
                </span>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4" role="status" aria-live="polite" aria-atomic="true">
            {statCards.map((item) => (
              <div key={item.key} className="surface-inset rounded-xl p-3.5 min-w-0">
                <div className="text-xs ink-muted mb-1.5">{item.label}</div>
                <div className="text-lg sm:text-xl font-bold font-mono ink-primary tabular-nums break-all">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {valid && (
            <div className="surface-inset rounded-xl p-4 mt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold ink-muted">
                  {ar
                    ? `التسلسل المكمل العكسي (5' → 3'، ${result.reverseComplement.length.toLocaleString('en-US')} قاعدة)`
                    : `Reverse complement (5' → 3', ${result.reverseComplement.length.toLocaleString('en-US')} nt)`}
                </span>
                <div className="flex items-center gap-3">
                  {revcompIsLong && (
                    <button
                      type="button"
                      onClick={() => setShowFullRevcomp((prev) => !prev)}
                      className="text-xs accent-sky hover:underline"
                    >
                      {showFullRevcomp ? (ar ? 'اختصار' : 'Collapse') : (ar ? 'عرض الكل' : 'Show full')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => copy(result.reverseComplement, 'sequence')}
                    className="inline-flex items-center gap-1.5 text-xs accent-teal hover:underline"
                  >
                    <Copy size={13} aria-hidden="true" />
                    <span>
                      {copied === 'sequence'
                        ? (ar ? 'تم النسخ' : 'Copied')
                        : copied === 'error'
                          ? (ar ? 'تعذّر النسخ' : 'Copy failed')
                          : (ar ? 'نسخ الكل' : 'Copy full')}
                    </span>
                  </button>
                </div>
              </div>
              <p className="font-mono text-xs leading-6 break-all ink-primary select-text" dir="ltr">
                {revcompDisplayed}
              </p>
            </div>
          )}

          {valid && (
            <div className="surface-inset rounded-xl p-4 mt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold ink-muted">
                  {ar
                    ? `إطارات القراءة المفتوحة (${result.orfs.length} معروضة من أصل ${result.allOrfsCount} متداخلة)`
                    : `Open reading frames (${result.orfs.length} shown, ${result.allOrfsCount} total with nested)`}
                </span>
              </div>
              {result.orfs.length === 0 ? (
                <p className="text-xs ink-muted">
                  {ar ? `لا توجد ORFs بطول ≥ ${parsedMinOrf} قاعدة.` : `No complete ORFs of at least ${parsedMinOrf} nt found.`}
                </p>
              ) : (
                <div className="overflow-x-auto max-h-60 overflow-y-auto" dir="ltr">
                  <table className="w-full text-xs font-mono text-left border-collapse">
                    <thead className="sticky top-0 surface-preview ink-muted border-b border-subtle-theme">
                      <tr>
                        <th className="py-1.5 px-2">{ar ? 'الشريط' : 'strand'}</th>
                        <th className="py-1.5 px-2">{ar ? 'الإطار' : 'frame'}</th>
                        <th className="py-1.5 px-2 text-right">{ar ? 'البداية' : 'start'}</th>
                        <th className="py-1.5 px-2 text-right">{ar ? 'النهاية' : 'end'}</th>
                        <th className="py-1.5 px-2 text-right">nt</th>
                        <th className="py-1.5 px-2 text-right">aa</th>
                        <th className="py-1.5 px-2">{ar ? 'البروتين' : 'protein'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 ink-primary">
                      {result.orfs.map((orf, idx) => (
                        <tr key={`${orf.strand}-${orf.frame}-${orf.start}-${orf.end}-${idx}`}>
                          <td className="py-1.5 px-2">{orf.strand}</td>
                          <td className="py-1.5 px-2">{orf.frame}</td>
                          <td className="py-1.5 px-2 text-right tabular-nums">{orf.start}</td>
                          <td className="py-1.5 px-2 text-right tabular-nums">{orf.end}</td>
                          <td className="py-1.5 px-2 text-right tabular-nums">{orf.lengthNt}</td>
                          <td className="py-1.5 px-2 text-right tabular-nums">{orf.lengthAa}</td>
                          <td className="py-1.5 px-2 whitespace-nowrap ink-secondary">
                            {orf.protein.length > 32 ? `${orf.protein.slice(0, 32)}...` : orf.protein}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          <p className="text-[11px] ink-faint mt-4 leading-relaxed">
            {ar
              ? 'ملاحظة: تتم جميع الحسابات محليًا داخل متصفحك ولا يُرسَل أي تسلسل إلى أي خادم. هذا العارض يطابق خوارزميات fasta-toolkit (مع أن إيجاد ORFs هنا تعليمي وليس بديلًا عن أدوات التنبؤ بالجينات المعتمدة).'
              : 'Note: all calculations run locally in your browser; no sequence data leaves your device. Mirrors fasta-toolkit algorithms (simple ORF finder, not a validated gene caller).'}
          </p>
        </div>
      </section>
    </div>
  );
};

export default SequencePlayground;
