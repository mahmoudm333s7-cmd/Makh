import React, { useMemo, useState } from 'react';
import { Copy, Dna, RotateCcw } from 'lucide-react';
import SectionHeader from './SectionHeader';

const COMPLEMENT = { A: 'T', T: 'A', C: 'G', G: 'C' };
const MAX_BASES = 100000;

const analyzeSequence = (raw) => {
  const sequence = raw.toUpperCase().replace(/\s+/g, '');
  const invalid = [...new Set(sequence.match(/[^ATCG]/g) || [])];
  if (!sequence) return { sequence, invalid, length: 0, gc: '0.00', reverseComplement: '' };
  if (invalid.length) return { sequence, invalid, length: sequence.length, gc: '—', reverseComplement: '' };
  const gcCount = (sequence.match(/[GC]/g) || []).length;
  const reverseComplement = [...sequence].reverse().map((base) => COMPLEMENT[base]).join('');
  return {
    sequence,
    invalid,
    length: sequence.length,
    gc: ((gcCount / sequence.length) * 100).toFixed(2),
    reverseComplement,
  };
};

const SequencePlayground = ({ lang }) => {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState('');
  const result = useMemo(() => analyzeSequence(input), [input]);
  const ar = lang === 'ar';
  const tooLong = result.length > MAX_BASES;
  const valid = result.length > 0 && result.invalid.length === 0 && !tooLong;

  const copy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(''), 1600);
    } catch {
      setCopied('error');
    }
  };

  return (
    <section id="sequence-playground" className="scroll-mt-28 max-w-6xl mx-auto px-4 w-full">
      <SectionHeader
        title={ar ? 'مختبر تسلسل DNA' : 'Live Sequence Playground'}
        subtitle={ar ? 'أداة صغيرة لتحليل تسلسل DNA مباشرة داخل متصفحك.' : 'A tiny DNA sequence analyzer that runs entirely in your browser.'}
        accent="teal"
        sectionId="sequence-playground"
        lang={lang}
      />
      <div className="glass-panel p-5 sm:p-7 border-teal-theme">
        <div className="flex items-center gap-2 mb-4">
          <Dna className="w-5 h-5 accent-teal" aria-hidden="true" />
          <span className="text-xs font-mono uppercase tracking-wider ink-muted">
            {ar ? 'A / T / C / G فقط' : 'ACGT · client-side analysis'}
          </span>
          <span className="ms-auto text-[11px] pill-neutral px-2.5 py-1 rounded-full">
            {ar ? 'بدون خادم' : 'No server'}
          </span>
        </div>
        <label htmlFor="dna-sequence-input" className="block text-sm font-semibold ink-primary mb-2">
          {ar ? 'الصق تسلسل DNA هنا' : 'Paste a DNA sequence'}
        </label>
        <textarea
          id="dna-sequence-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={ar ? 'مثال: ATGCGTACGTTAGC' : 'Example: ATGCGTACGTTAGC'}
          spellCheck="false"
          autoCapitalize="characters"
          className="surface-input w-full min-h-36 rounded-xl p-4 font-mono text-sm leading-relaxed resize-y"
          aria-describedby="dna-input-help"
        />
        <div id="dna-input-help" className="flex flex-wrap justify-between gap-2 mt-2 text-xs ink-muted">
          <span>{ar ? 'المسافات والأسطر الجديدة يتم تجاهلها.' : 'Whitespace and line breaks are ignored.'}</span>
          <span className={tooLong ? 'text-rose-400' : ''}>{result.length.toLocaleString()} / {MAX_BASES.toLocaleString()} bp</span>
        </div>

        {result.invalid.length > 0 && (
          <p role="alert" className="alert-error rounded-lg p-3 mt-3 text-sm">
            {ar ? 'رموز غير صالحة: ' : 'Invalid characters: '}{result.invalid.join(', ')}. {ar ? 'استخدم A وT وC وG فقط.' : 'Use A, T, C and G only.'}
          </p>
        )}
        {tooLong && (
          <p role="alert" className="alert-error rounded-lg p-3 mt-3 text-sm">
            {ar ? 'الحد الأقصى هو 100,000 قاعدة.' : 'Maximum sequence length is 100,000 bases.'}
          </p>
        )}

        <div className="grid sm:grid-cols-3 gap-3 mt-5">
          {[
            { label: 'Length', value: valid ? result.length.toLocaleString() + ' bp' : '—' },
            { label: 'GC%', value: valid ? result.gc + '%' : '—' },
            { label: 'Reverse Complement', value: valid ? result.reverseComplement.length.toLocaleString() + ' bp' : '—' },
          ].map((item) => (
            <div key={item.label} className="surface-inset rounded-xl p-4 min-w-0">
              <div className="text-xs ink-muted mb-2">{item.label}</div>
              <div className="text-xl font-bold font-mono ink-primary break-all">{item.value}</div>
            </div>
          ))}
        </div>

        {valid && (
          <div className="surface-inset rounded-xl p-4 mt-3">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold ink-muted">{ar ? 'التسلسل المكمل العكسي' : 'Reverse complement sequence'}</span>
              <button type="button" onClick={() => copy(result.reverseComplement, 'sequence')} className="inline-flex items-center gap-1.5 text-xs accent-teal hover:underline">
                <Copy size={13} aria-hidden="true" /> {copied === 'sequence' ? (ar ? 'تم النسخ' : 'Copied') : (ar ? 'نسخ' : 'Copy')}
              </button>
            </div>
            <p className="font-mono text-xs sm:text-sm leading-6 break-all ink-primary select-text">{result.reverseComplement}</p>
          </div>
        )}

        <div className="flex justify-end mt-4">
          <button type="button" onClick={() => { setInput(''); setCopied(''); }} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg surface-subtle ink-secondary text-xs hover:ink-primary transition-colors">
            <RotateCcw size={13} aria-hidden="true" /> {ar ? 'مسح التسلسل' : 'Clear sequence'}
          </button>
        </div>
        <p className="text-[11px] ink-faint mt-4 leading-relaxed">
          {ar ? 'ملاحظة: الأداة تقبل تسلسلات DNA القياسية غير المحتوية على رموز غموض مثل N، ولا ترسل أي بيانات خارج جهازك.' : 'Note: accepts standard unambiguous DNA bases (A/T/C/G); no sequence data leaves your device.'}
        </p>
      </div>
    </section>
  );
};

export default SequencePlayground;
